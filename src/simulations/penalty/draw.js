import { createLoop, setupCanvas, toLocal } from '../parafootball/canvas';
import { BALL_R, FLIGHT, GOAL, H, ringAt, SPOT, takeKick, W } from './engine';

const SKY = '#0a0e11';
const WALL = '#141a1f';
const STREET = '#1b2329';
const LINE = '#e9f3fe';
const BRICK = '#b35568';
const KIT = '#3178b9';
const SKIN = '#8a5a3c';
const ease = (k) => 1 - (1 - k) ** 3;
const mix = (a, b, k) => a + (b - a) * k;

/** Draws the street and plays kicks. onResult fires when the ball arrives. */
export function createShootout(canvas, { onResult, reduced }) {
    const { ctx, dispose } = setupCanvas(canvas, () => paint(), W, H);
    const aim = { x: 480, y: 190 };
    const held = new Set();
    let clock = 0;
    let kick = null;
    let paused = false;

    const ring = () => (reduced ? 20 : ringAt(clock));

    function street() {
        ctx.fillStyle = SKY;
        ctx.fillRect(0, 0, W, H);
        // Para houses with a few lit windows
        ctx.fillStyle = WALL;
        [[0, 60, 150], [150, 92, 120], [270, 74, 170], [440, 98, 130], [570, 66, 120], [690, 84, 110]].forEach(([x, y, w]) => ctx.fillRect(x, y, w - 4, GOAL.ground - y));
        ctx.fillStyle = '#e3b341';
        [[34, 92], [92, 92], [182, 122], [318, 104], [392, 104], [476, 128], [604, 98], [656, 98], [724, 118]].forEach(([x, y], i) => {
            ctx.globalAlpha = i % 3 ? 0.35 : 0.8;
            ctx.fillRect(x, y, 14, 20);
        });
        ctx.globalAlpha = 1;
        // Bunting between the roofs
        ctx.strokeStyle = '#3a444d';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, 34);
        ctx.quadraticCurveTo(400, 92, 800, 30);
        ctx.stroke();
        for (let i = 1; i < 16; i += 1) {
            const k = i / 16;
            const x = 2 * (1 - k) * k * 400 + k * k * 800;
            const y = (1 - k) ** 2 * 34 + 2 * (1 - k) * k * 92 + k * k * 30;
            ctx.fillStyle = [BRICK, KIT, '#e3b341'][i % 3];
            ctx.beginPath();
            ctx.moveTo(x - 7, y);
            ctx.lineTo(x + 7, y);
            ctx.lineTo(x, y + 14);
            ctx.fill();
        }
        // Street
        ctx.fillStyle = STREET;
        ctx.fillRect(0, GOAL.ground, W, H - GOAL.ground);
        ctx.strokeStyle = 'rgba(233,243,254,0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, GOAL.ground);
        ctx.lineTo(W, GOAL.ground);
        ctx.moveTo(150, GOAL.ground);
        ctx.lineTo(90, 372);
        ctx.lineTo(710, 372);
        ctx.lineTo(650, GOAL.ground);
        ctx.stroke();
    }

    function goal() {
        ctx.strokeStyle = 'rgba(233,243,254,0.13)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = GOAL.left + 20; x < GOAL.right; x += 20) {
            ctx.moveTo(x, GOAL.top);
            ctx.lineTo(x, GOAL.ground);
        }
        for (let y = GOAL.top + 20; y < GOAL.ground; y += 20) {
            ctx.moveTo(GOAL.left, y);
            ctx.lineTo(GOAL.right, y);
        }
        ctx.stroke();
        ctx.strokeStyle = LINE;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(GOAL.left, GOAL.top);
        ctx.lineTo(GOAL.right, GOAL.top);
        ctx.stroke();
        // Brick posts, as in the para
        [GOAL.left - 14, GOAL.right].forEach((x) => {
            for (let y = GOAL.top - 2, i = 0; y < GOAL.ground; y += 14.6, i += 1) {
                ctx.fillStyle = i % 2 ? BRICK : '#9c4a5b';
                ctx.fillRect(x, y, 14, 13);
            }
        });
    }

    function keeper(x, y, lean) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(lean);
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#0a0e11';
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.moveTo(-8, 26);
        ctx.lineTo(-13, 64);
        ctx.moveTo(8, 26);
        ctx.lineTo(13, 64);
        ctx.stroke();
        ctx.strokeStyle = KIT;
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.moveTo(-14, -12);
        ctx.lineTo(-40, -34 + Math.abs(lean) * 12);
        ctx.moveTo(14, -12);
        ctx.lineTo(40, -34 + Math.abs(lean) * 12);
        ctx.stroke();
        ctx.fillStyle = '#e3b341';
        [-42, 42].forEach((gx) => {
            ctx.beginPath();
            ctx.arc(gx, -37 + Math.abs(lean) * 12, 8, 0, 7);
            ctx.fill();
        });
        ctx.fillStyle = KIT;
        ctx.beginPath();
        ctx.roundRect(-19, -20, 38, 50, 9);
        ctx.fill();
        ctx.fillStyle = LINE;
        ctx.font = '700 expanded 20px "Mona Sans Variable", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('1', 0, 12);
        ctx.fillStyle = SKIN;
        ctx.beginPath();
        ctx.arc(0, -36, 14, 0, 7);
        ctx.fill();
        ctx.restore();
    }

    function ball(x, y, r, spin) {
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.beginPath();
        ctx.ellipse(x, Math.max(y + r, GOAL.ground + 4), r, r * 0.3, 0, 0, 7);
        ctx.fill();
        ctx.fillStyle = LINE;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 7);
        ctx.fill();
        ctx.strokeStyle = '#141b23';
        ctx.lineWidth = Math.max(1, r / 7);
        ctx.beginPath();
        ctx.arc(x + Math.cos(spin) * r * 0.2, y + Math.sin(spin) * r * 0.2, r * 0.45, spin, spin + 4.4);
        ctx.stroke();
    }

    function paint() {
        street();
        goal();
        const centre = W / 2;
        if (!kick) {
            keeper(centre + (reduced ? 0 : Math.sin(clock * 2.2) * 12), GOAL.ground - 66, 0);
            const r = ring();
            ctx.strokeStyle = '#e3b341';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(aim.x, aim.y, r, 0, 7);
            ctx.stroke();
            ctx.fillStyle = '#e3b341';
            ctx.beginPath();
            ctx.arc(aim.x, aim.y, 3, 0, 7);
            ctx.fill();
            ball(SPOT.x, SPOT.y, 19, 0.6);
            return;
        }
        const k = Math.min(1, kick.t / FLIGHT);
        const dive = ease(Math.min(1, Math.max(0, (kick.t - 0.1) / (FLIGHT - 0.1))));
        const lean = ((kick.keeper.x - centre) / 128) * 1.1 * dive;
        keeper(mix(centre, kick.keeper.x, dive), mix(GOAL.ground - 66, kick.keeper.y + 10, dive), lean);
        const b = kick.ball;
        const after = Math.max(0, kick.t - FLIGHT);
        let x = mix(SPOT.x, b.x, ease(k));
        let y = mix(SPOT.y, b.y, ease(k)) - Math.sin(k * Math.PI) * 26;
        if (after && kick.result === 'saved') {
            x += (b.x - centre) * 0.5 * after;
            y = Math.min(GOAL.ground + 30, y + 260 * after * after + 40 * after);
        } else if (after && kick.result === 'goal') {
            y = Math.min(GOAL.ground - BALL_R, y + 420 * after * after);
        }
        ball(x, y, mix(19, BALL_R, k), kick.t * 9);
    }

    const loop = createLoop((dt) => {
        if (paused) return;
        clock += dt;
        if (!kick) {
            const v = 300 * dt;
            if (held.has('ArrowLeft')) aim.x -= v;
            if (held.has('ArrowRight')) aim.x += v;
            if (held.has('ArrowUp')) aim.y -= v;
            if (held.has('ArrowDown')) aim.y += v;
            bound();
        } else {
            kick.t += reduced ? FLIGHT : dt;
            if (!kick.told && kick.t >= FLIGHT) {
                kick.told = true;
                onResult(kick.result);
            }
        }
        paint();
    });

    const bound = () => {
        aim.x = Math.max(GOAL.left - 24, Math.min(GOAL.right + 24, aim.x));
        aim.y = Math.max(GOAL.top - 24, Math.min(GOAL.ground - BALL_R, aim.y));
    };
    const point = (e) => {
        Object.assign(aim, toLocal(canvas, e, W, H));
        bound();
    };
    const shoot = () => {
        if (!kick && !paused) kick = { ...takeKick(aim, ring()), t: 0 };
    };

    const onMove = (e) => !kick && point(e);
    const onUp = (e) => {
        if (kick) return;
        point(e);
        shoot();
    };
    const onDown = (e) => {
        if (e.key.startsWith('Arrow')) {
            held.add(e.key);
            e.preventDefault();
        } else if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (!e.repeat) shoot();
        }
    };
    const onKeyUp = (e) => held.delete(e.key);
    const onBlur = () => held.clear();
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('keydown', onDown);
    canvas.addEventListener('keyup', onKeyUp);
    canvas.addEventListener('blur', onBlur);
    loop.start();

    return {
        nextKick() {
            kick = null;
        },
        setPaused(p) {
            paused = p;
        },
        dispose() {
            loop.dispose();
            dispose();
            canvas.removeEventListener('pointermove', onMove);
            canvas.removeEventListener('pointerdown', onMove);
            canvas.removeEventListener('pointerup', onUp);
            canvas.removeEventListener('keydown', onDown);
            canvas.removeEventListener('keyup', onKeyUp);
            canvas.removeEventListener('blur', onBlur);
        },
    };
}
