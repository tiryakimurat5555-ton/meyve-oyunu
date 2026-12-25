cd /tmp/sa/r/optimized/tflite
run(){ .venv/bin/python scripts/sa3_tflite.py --dit medium --decoder same-l --prompt "$3" --seconds $4 --seed $2 --out /tmp/sa/o2/$1_$2.wav >/tmp/sa/log 2>&1 || tail -5 /tmp/sa/log; }
mkdir -p /tmp/sa/o2
for s in 11 12 13 14 15 16; do
run buzA $s "A thick block of ice breaks with a solid crack, followed by a soft resonant crystal chime, warm and rich, puzzle game sound effect" 2
run buzB $s "Glass shatter, single impact, bright resonant crystal shards falling, short reverb, foley" 2
run bombaA $s "Big cinematic impact boom with crystal glass shatter layered on top and sparkling debris, short reverb tail, game sound effect" 2.5
run takasA $s "Fast smooth whoosh, short air swish, sound effect" 1
done
