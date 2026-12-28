import { soundStore } from './stores';

// A key click, made from 35 ms of noise. No audio file, and off until asked for.
let ctx = null;

export function clickSound() {
    if (soundStore.get() !== 'on') return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    ctx ??= new Audio();
    if (ctx.state === 'suspended') ctx.resume();
    const length = Math.floor(ctx.sampleRate * 0.035);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 5;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = buffer;
    filter.type = 'bandpass';
    filter.frequency.value = 1500 + Math.random() * 700; // no two keys sound the same
    gain.gain.value = 0.5;
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start();
}
