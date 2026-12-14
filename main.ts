import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = `LOCK FORMULA (fill once, reuse every shot)
1 ANCHOR white-bg sheet front/side/back/3-4+6 expressions=[REF]. IDENTITY:[name,age,face,eyes,nose,hair+color,skin,proportions]. WARDROBE:[outfit+colors+shoes+prop,never changes]. PALETTE:[5 hex] STYLE:[flat 2D cel,thick outline].
2 SHOT:"[IDENTITY],[WARDROBE],[action+expression],[set],[camera wide/med/close+move],[light],[STYLE],9:16"+[REF] .75-.9,seed[fixed],LoRA/adapter[name,.8]. NEG:"different person,outfit change,extra fingers,warped face,text,flicker".
3 CONTINUITY seed+1/shot;same prop/background;end-frame N=start N+1;cut on motion;face/hair/outfit drift=reject+regenerate.
4 SOUND one voice[age,accent,pitch,150wpm]or clone[ID],same TTS settings;≤2.5 words/s,.3s pauses;VO first→lip-sync,check close-ups;ambience-24dB,music-18dB ducked,SFX on visible action;-14 LUFS.
5 FINISH upscale2x,interpolate24/30fps,deflicker,check hands/face;H.264 1080x1920 12-16Mbps sRGB.
FIX drift→↑ref↓motion;voice→reuse ID;flicker→lock seed;lip→shorten+resync.`;
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
