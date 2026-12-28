// The rules of the penalty shoot-out, kept apart from the drawing so they can
// be tested. Units are the canvas's logical pixels (800 x 450).

export const W = 800;
export const H = 450;
export const GOAL = { left: 210, right: 590, top: 118, ground: 292 };
export const SPOT = { x: 400, y: 408 };
export const KICKS = 5;
export const BALL_R = 11;
export const FLIGHT = 0.46; // seconds from boot to goal line

const REACH = { x: 62, y: 48 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** The aiming ring breathes between tight and loose. Its size is your scatter. */
export const ringAt = (t) => 24 - 15 * Math.sin(t * 3.1);

/**
 * Decides one kick. `aim` is where you pointed, `ring` is the scatter radius
 * at that moment, `rnd` is a random source (0 to 1).
 */
export function takeKick(aim, ring, rnd = Math.random) {
    const angle = rnd() * Math.PI * 2;
    const off = Math.sqrt(rnd()) * ring;
    const ball = { x: aim.x + Math.cos(angle) * off, y: Math.min(GOAL.ground - BALL_R, aim.y + Math.sin(angle) * off) };

    // The keeper reads most kicks, late. The nearer the corner, the less he gets to.
    const centre = (GOAL.left + GOAL.right) / 2;
    const reads = rnd() < 0.68;
    const side = reads ? Math.sign(ball.x - centre) || 1 : rnd() < 0.5 ? -1 : 1;
    const wanted = reads ? Math.abs(ball.x - centre) : 60 + rnd() * 90;
    const keeper = {
        x: centre + side * clamp(wanted, 0, 128),
        y: reads ? clamp(ball.y, GOAL.top + 46, GOAL.ground - 34) : GOAL.ground - 70,
    };

    const wide = ball.x < GOAL.left + BALL_R || ball.x > GOAL.right - BALL_R || ball.y < GOAL.top + BALL_R;
    const near = ((ball.x - keeper.x) / REACH.x) ** 2 + ((ball.y - keeper.y) / REACH.y) ** 2 < 1;
    return { ball, keeper, result: wide ? 'wide' : near ? 'saved' : 'goal' };
}

export const VERDICT = { goal: 'Goal.', saved: 'Saved.', wide: 'Wide.' };
