// Revision after running/checking the entry: v1 verified with node — 102 code points, under 140.
// Recheck this pass: node reported 102/140 code points, guard passed, title and text unchanged.
// Contest 6 (phone1): phone's funniest excuse for dying at 1% battery; first-person dying-phone voice, dramatic/petty, punchline last.
// Candidates (8):
//   D1 "I didn't die at 1%, I chose to leave. You opened 14 tabs, three were the same menu, and none were a charger. Remember me."
//   D2 "I gave you 1%, a warning, and 400 photos of your cat. You opened TikTok. I'm not dying, I'm resigning."
//   D3 "At 1%, you said 'five more minutes' and opened a video. I spent my final spark on your alarm, and you'll never know why it didn't ring."
//   D4 "I didn't die of 1%; I died of embarrassment. You plugged in the toaster instead. My last act: deleting your 3 a.m. search history."
//   D5 "1% isn't how I died. It's how I left. You had four hours and a charger, and used both on a group chat about soup. Goodbye."
//   D6 "You watched me hit 1%, then turned on Bluetooth 'just in case.' I died doing what I loved: being right."
//   D7 "You said 'hold on' at 1% and opened a 40-minute video. I held on. I held on. I'm gone now, and I've taken your 6:30 alarm with me."
//   D8 "1% was my last straw. You used me as a flashlight to find your phone, then asked me to play a podcast. I'm gone, and I took your alarm."
// Pairwise ranking: D2>D6 (D2 has a full petty scene with 400 cat photos; D6's "being right" is a great button
// but thinner setup), D2>D1 (D2 is tighter and "resigning" is a sharper verdict than "Remember me"), D2>D7
// (D7 repeats "I held on" nicely but the alarm payoff is softer), D6>D1, D1>D7, D7>D4, D4>D5, D5>D3, D3>D8.
// Winner beats 3 named losers: D6 "Bluetooth just in case" (funny, less concrete scene), D1 "14 tabs" (good
// detail, weaker final button), D7 "40-minute video" (relatable, but punchline is a threat not a verdict).
// Beats: 1% warning, 400 cat photos, betrayal via TikTok, and the dying-phone verdict "I'm not dying, I'm resigning."
// Cap check: 102 code points via [...text].length, CAP=140, guard throws if over.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 140;
const text = "I gave you 1%, a warning, and 400 photos of your cat. You opened TikTok. I'm not dying, I'm resigning.";

const len = [...text].length;
if (len > CAP) {
  throw new Error(`phone1 over cap: ${len}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`chars: ${len}/${CAP}`);
console.log(text);
