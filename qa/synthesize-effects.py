# Original procedural sound effects. No external samples.
import math, random, wave, struct, pathlib
root=pathlib.Path(__file__).resolve().parents[1]/'v080'/'audio'/'effects'
sr=22050
def save(name,s):
    peak=max(abs(v) for v in s) or 1
    with wave.open(str(root/(name+'.wav')),'wb') as w:
        w.setparams((1,2,sr,0,'NONE','not compressed'))
        w.writeframes(b''.join(struct.pack('<h',int(10000*v/peak)) for v in s))
rng=random.Random(1401)
n=int(sr*1.35);rain=[0.0]*n
# Soft filtered broadband patter and hundreds of short water-drop transients.
prev=low=0.0
for i in range(n):
    white=rng.uniform(-1,1);low=.92*low+.08*white
    high=white-prev;prev=white
    rain[i]=.16*low+.035*high
for _ in range(175):
    t=rng.randrange(n-700);amp=rng.uniform(.025,.15);f=rng.uniform(700,2400)
    for j in range(650):
        rain[t+j]+=amp*math.exp(-j/100)*(rng.uniform(-1,1)*.75+math.sin(2*math.pi*f*j/sr)*.25)
rain=[v*min(1,i/550,(n-1-i)/1600) for i,v in enumerate(rain)]
save('rain',rain)
rng=random.Random(1402)
n=int(sr*.68);shaker=[0.0]*n
for center in (.09,.30,.51):
    for _ in range(105):
        t=int(sr*(center+rng.uniform(-.045,.07)));amp=rng.uniform(.04,.22);prev=0
        for j in range(110):
            if 0<=t+j<n:
                white=rng.uniform(-1,1);shaker[t+j]+=amp*(white-prev)*math.exp(-j/25);prev=white
save('shaker',shaker)
