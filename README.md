[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/tukiyatlampu/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/tukiyatlampu/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

# The Hundred-Play Pitch Jam

- Bounty: `u-stephenc98-the-hundred-play-pitch-jam-03cea4bd` ($2)
- Deadline: 8 Des 2026 23:35 WIB
- Entry fee: GRATIS (terverifikasi koordinator via get_entry_fee: `no_entry_fee`)

## Entry terpilih (`entry.txt`, 600 karakter, 107 kata, tepat 4 baris, tanpa trailing newline)

> Name: One Tile Late
> Hook: You build the railway one tile ahead of a train that never brakes, and every wagon it hauls is your next piece of track.
> Core loop: In 90-second runs, lay 3 tiles, route the train through a depot to convert coal into junctions and bridges, then choose which wagon to sacrifice when the line forks.
> Why replay: 12 depot recipes, 40 cargo types, and terrain seeds recombine; derailed trains stay as ruins on that valley's map, unlocking ghost routes, so run 100 is haunted by your first 99 mistakes. Daily valleys share one seed worldwide, so rivals race the same haunted map.

Entry lama (288 byte) DIGANTI: terlalu pendek, replay generik "seeds vary"; kalah judge 74 vs 84.

## Judge (SolAPI gpt-6.1-sol Mode MAX, 5 kandidat termasuk entry lama)

- Skor pemenang: **84/100** — deadline bergerak, pengorbanan wagon, dan wreck persisten menghubungkan keputusan sesaat ke run berikutnya paling konkret.
- Kelemahan pemenang (sudah diperbaiki di entry final): persistensi ruins vs seed belum jelas; kini ditegaskan ruins tinggal di peta valley tersebut + daily seed bersama.

## Checklist

- [x] Tepat 4 baris Name/Hook/Core loop/Why replay; 600/800 karakter; 107/120 kata
- [x] Replayability: 12 resep depot, 40 cargo, seed, ruins persisten, ghost routes, daily valley
- [x] Hook 1 kalimat, core loop 90 detik vivid, buildable kecil, bukan klon
- [x] `main.ts` Node stdlib, output byte-identik `entry.txt`, chmod 0o644
- [x] `.makefun/owner.json` 58 byte; 3 badge live di atas
- [ ] Push GitHub + submit — tugas parent, bukan worker

## Cara jalan

```sh
node main.ts
# atau: MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
