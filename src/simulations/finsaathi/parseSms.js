// FinSaathi's SMS rules, ported from backend/src/services/smsParser.ts.
// Same patterns, same order, same confidence arithmetic. Categories are left
// out. The LLM fallback isn't: this page shows a recorded reply for it.

const OTP = /\b(otp|one[\s-]*time\s*password|verification\s*code|do\s*not\s*share)\b/i;
const PROMO = /\b(cashback|offer|congrat|win\b|winner|reward|voucher|coupon|apply\s*now|pre-?approved|limited\s*period)\b/i;
const NOT_COMPLETED =
    /\b(is\s*due|due\s*on|due\s*date|overdue|pay\s*now|will\s*be\s*(?:debited|deducted|credited)|to\s*be\s*(?:debited|deducted)|scheduled|requested|request\s*(?:from|of|for)|collect\s*request|declined|failed|unsuccessful|not\s*processed|reversed\s*due|insufficient)\b/i;
const DEBIT = /\b(debited|debit\s+(?:by|of|for)|withdrawn|spent|paid|sent|purchase|deducted)\b/i;
const CREDIT = /\b(credited|credit\s+(?:by|of|for)|has\s+a\s+credit|received|deposited|refund(?:ed)?)\b/i;
const CURRENCY = /(?:Rs\.?|INR|₹)\s*([\d,]+(?:\.\d{1,2})?)/i;
const BARE = /\b(?:debited|credited|debit|credit)\s+(?:by|for|with|of)\s+([\d,]+\.\d{2})\b/i;
const BALANCE = /(?:Avl\.?\s*Bal(?:ance)?|Available\s*Bal(?:ance)?|Bal(?:ance)?)\s*(?:is|:|-)?\s*(?:Rs\.?|INR|₹)?\s*([\d,]+(?:\.\d{1,2})?)/i;
const ACCOUNT = /(?:A\/c|Acct?|Account|AC|Card)\s*(?:no\.?\s*)?(?:ending\s*)?[xX*.\s]*(\d{3,6})\b/i;
const VPA = /\b([a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,})\b/;

const NAME = "([A-Za-z][A-Za-z0-9&'._\\- ]{1,40}?)";
const END =
    '(?=\\s+on\\b|\\s+ref\\b|\\s+refno\\b|\\s+upi\\b|\\s+via\\b|\\s+avl\\b|\\s+bal\\b|\\s+not\\b|\\s+if\\b|\\s+using\\b|\\s*[.;,\\n(]|\\s*-\\s*[A-Z]{2,}|\\s*$)';
const DEBIT_TO = [
    new RegExp(`\\b(?:trf|transfer(?:red)?)\\s+to\\s+${NAME}${END}`, 'i'),
    /UPI\/(?:P2M|P2A|P2P)\/\d+\/([A-Za-z][A-Za-z0-9&'._\- ]{1,40})/i,
    new RegExp(`;\\s*${NAME}\\s+credited`, 'i'),
    new RegExp(`\\bat\\s+${NAME}${END}`, 'i'),
    new RegExp(`\\b(?:to|towards)\\s+(?:VPA\\s+)?${NAME}${END}`, 'i'),
    new RegExp(`\\bfor\\s+${NAME}${END}`, 'i'),
];
const CREDIT_FROM = [
    new RegExp(`\\b(?:NEFT|IMPS|RTGS)\\s*(?:Cr)?\\s*[-:/]?\\s*${NAME}${END}`, 'i'),
    new RegExp(`\\bfrom\\s+(?:VPA\\s+)?${NAME}${END}`, 'i'),
    new RegExp(`\\bby\\s+${NAME}${END}`, 'i'),
];
const STOP = /^(rs|inr|your|you|the|a\/c|ac|acct|account|bank|card|upi|ref|refno|call|sms|block|avoid|date|transfer|a|an|hdfc bank|axis bank|icici bank|kotak bank|sbi)$/i;

const num = (s) => parseFloat(s.replace(/,/g, ''));

function cleanName(raw) {
    if (!raw) return null;
    const name = raw.replace(/\s+/g, ' ').trim().replace(/[.\-_,;]+$/, '').trim();
    if (name.length < 2 || STOP.test(name) || /^(?:a\/c|acct?|account|ac)\b/i.test(name) || /^(?:rs|inr)\b/i.test(name) || /\d{5,}/.test(name)) return null;
    return name.slice(0, 50);
}

/** { outcome: 'parsed' | 'rejected' | 'fallback', why, fields } */
export function readSms(sms) {
    const text = sms.trim();
    if (text.length < 10) return { outcome: 'rejected', why: 'Too short to be a bank message.' };
    if (OTP.test(text)) return { outcome: 'rejected', why: 'It is a one-time password. These never go to the LLM, which might invent a transaction from them.' };
    if (NOT_COMPLETED.test(text)) return { outcome: 'rejected', why: 'The payment is due, scheduled or failed, so no money has moved.' };
    const debit = text.match(DEBIT);
    const credit = text.match(CREDIT);
    if (!debit && !credit) return { outcome: 'rejected', why: 'Nothing in it says money moved.' };
    if (PROMO.test(text) && !/\b(a\/c|acct?|account|card|upi)\b/i.test(text)) return { outcome: 'rejected', why: 'It reads like a promotion.' };

    const type = debit && credit ? (debit.index <= credit.index ? 'EXPENSE' : 'INCOME') : debit ? 'EXPENSE' : 'INCOME';
    // Take the balance out first, so it is never mistaken for the amount
    const rest = text.replace(BALANCE, ' ');
    const withCurrency = rest.match(CURRENCY);
    const amount = withCurrency ?? rest.match(BARE);
    if (!amount || !(num(amount[1]) > 0)) return { outcome: 'fallback', why: 'Money moved, but no rule can read the amount.' };

    let merchant = 'Unknown';
    if (/\batm\b/i.test(text) && /withdraw/i.test(text)) merchant = 'ATM';
    else merchant = (type === 'EXPENSE' ? DEBIT_TO : CREDIT_FROM).map((p) => cleanName(text.match(p)?.[1])).find(Boolean) ?? text.match(VPA)?.[1] ?? 'Unknown';

    let confidence = 0.9;
    if (merchant === 'Unknown') confidence -= 0.15;
    if (!withCurrency) confidence -= 0.1;
    if (debit && credit) confidence -= 0.05;

    const account = text.match(ACCOUNT);
    const balance = text.match(BALANCE);
    return {
        outcome: 'parsed',
        why: debit && credit ? 'It says both debited and credited. The first keyword wins.' : null,
        fields: { type, amount: num(amount[1]), merchant, account: account ? `XX${account[1].slice(-4)}` : 'Unknown', balance: balance ? num(balance[1]) : null, confidence: Math.round(confidence * 100) / 100 },
    };
}
