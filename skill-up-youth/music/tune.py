# "Lights On", an original tune written for Skill Up Youth. Run: python tune.py  (needs numpy and ffmpeg)
import numpy as np, subprocess, wave, sys
R=44100; B=60/100; rng=np.random.default_rng(7)
f=lambda m:440*2**((m-69)/12)
def env(n,a,r):
    e=np.ones(n); a=min(n,int(a*R)); r=min(n,int(r*R)); e[:a]*=np.linspace(0,1,a); e[-r:]*=np.linspace(1,0,r)**1.5; return e
def piano(m,d,v=1):
    n=int((d+1.1)*R); t=np.arange(n)/R; w=f(m); s=0
    for k in range(1,10):
        g=w*k*np.sqrt(1+.0004*k*k)
        if g<15000: s=s+np.sin(2*np.pi*g*t+k)*np.exp(-t*(1.1+.75*k)*(w/330)**.4)/k**(1.55-.35*v)
    return s*env(n,.004,1.0)*v*.5
def pluck(m,d,v=1):
    n=int((d+.5)*R); t=np.arange(n)/R; w=f(m)
    return sum(np.sin(2*np.pi*w*k*t)*np.exp(-t*(5+3*k))/k**1.4 for k in(1,2,3,4,6))*env(n,.003,.2)*v*.35
def bell(m,d,v=1):
    n=int((d+2)*R); t=np.arange(n)/R; w=f(m)
    return sum(a*np.sin(2*np.pi*w*k*t)*np.exp(-t*q) for k,a,q in((1,1,1.6),(2.76,.35,3),(5.4,.12,6)))*env(n,.002,.5)*v*.3
def pad(m,d,v=1):
    n=int((d+.7)*R); t=np.arange(n)/R; s=0
    for det in(-.07,.06,.0):
        w=f(m+det)
        for k in range(1,8): s=s+np.sin(2*np.pi*w*k*t+rng.random()*6)/k**2
    return s*env(n,.5,.7)*v*.12
def bass(m,d,v=1):
    n=int((d+.08)*R); t=np.arange(n)/R; w=f(m)
    return (np.sin(2*np.pi*w*t)+.35*np.sin(4*np.pi*w*t)+.12*np.sin(6*np.pi*w*t))*np.exp(-t*.9)*env(n,.008,.08)*v*.42
def hp(x,k=1):
    for _ in range(k): x=np.diff(x,prepend=0)
    return x
def kick(v=1):
    t=np.arange(int(.32*R))/R; return np.sin(2*np.pi*(48*t+5.2*(1-np.exp(-t*28))))*np.exp(-t*11)*v*.75
def clap(v=1):
    n=int(.22*R); t=np.arange(n)/R; x=hp(rng.normal(size=n))
    e=sum(np.where(t>=o,np.exp(-(t-o)*(90 if o<.02 else 24)),0) for o in(0,.011,.022)); return x*e*v*.11
def shake(v=1):
    n=int(.07*R); t=np.arange(n)/R; return hp(rng.normal(size=n),2)*np.sin(np.pi*t/.07)**2*v*.035
CH={'D':(38,(54,57,62)),'A':(37,(52,57,61)),'Bm':(35,(54,59,62)),'G':(43,(55,59,62)),'Em':(40,(55,59,64)),'As':(45,(57,62,64)),'Dend':(38,(54,57,62,66))}
# each melody bar: (start beat, length, midi note)
MEL=[[(0,1.5,69),(1.5,.5,71),(2,1,74),(3,1,66)],[(0,1,64),(1,.5,66),(1.5,1.5,69),(3.5,.5,69)],[(0,1,71),(1,.5,74),(1.5,1,78),(2.5,.5,76),(3,1,74)],[(0,1.5,71),(1.5,.5,69),(2,2,67)],
     [(0,1.5,69),(1.5,.5,71),(2,1,74),(3,1,81)],[(0,1,79),(1,.5,78),(1.5,1.5,76),(3.5,.5,74)],[(0,1,76),(1,.5,78),(1.5,1,79),(2.5,.5,78),(3,1,76)],[(0,1.5,74),(1.5,.5,76),(2,2,76)]]
def make(seq,lead,tail):
    T=int((len(seq)*4*B+tail)*R); dry=np.zeros((T,2)); wet=np.zeros((T,2))
    def put(s,at,p=0,send=.2):
        i=int(at*R); s=s[:max(0,T-i)]; a=np.stack([s*np.sqrt((1-p)/2),s*np.sqrt((1+p)/2)],1); dry[i:i+len(s)]+=a; wet[i:i+len(s)]+=a*send
    for b,(c,mel,lvl) in enumerate(seq):
        t0=b*4*B; lo,tri=CH[c]; end=c=='Dend'
        for i,m in enumerate(tri): put(pad(m,4*B if not end else tail+1,.6+.25*lvl),t0,(i-1)*.5,.5)
        if end:
            for i,m in enumerate((50,57,62,66,69,74)): put(piano(m,3,.75),t0+i*.045,(i-3)*.12,.4)
            put(bass(lo,2.4,.9),t0); put(kick(.9),t0); put(clap(.8),t0,0,.6); put(bell(86,2,.5),t0+.3,.3,.7); put(bell(93,2,.35),t0+.6,-.3,.7); continue
        for i,m in enumerate(tri): put(piano(m,1.6*B,.42),t0+i*.012,(i-1)*.25,.3); put(piano(m,1.4*B,.36),t0+2.5*B+i*.012,(i-1)*.25,.3)
        arp=[tri[0]+12,tri[1]+12,tri[2]+12,tri[1]+12]*2
        if lvl>=1:
            for i,m in enumerate(arp): put(pluck(m,.3,.42 if i%2 else .55),t0+i*B/2,.55 if i%2 else -.55,.4)
            put(bass(lo,1.4*B),t0); put(bass(lo,.45*B,.7),t0+1.5*B); put(bass(lo,1.4*B,.9),t0+2*B)
            for q in(0,2): put(kick(),t0+q*B,0,.03)
            put(kick(.55),t0+1.5*B,0,.03)
        if lvl>=2:
            for q in(1,3): put(clap(),t0+q*B,.05,.5)
            for q in range(8): put(shake(1 if q%2 else .6),t0+q*B/2,.35,.1)
        for s,d,m in MEL[mel] if mel is not None else []:
            put(piano(m,d*B,.95),t0+s*B,0,.35)
            if lvl>=2: put(bell(m+12,d*B,.32),t0+s*B,.2,.5)
    n=int(1.9*R); t=np.arange(n)/R; F=2*T
    for ch in(0,1):
        ir=np.convolve(rng.normal(size=n),np.ones(5)/5,'same')*np.exp(-t*3.4); ir[:int(.012*R)]=0; ir/=np.sqrt((ir**2).sum())
        dry[:,ch]+=np.fft.irfft(np.fft.rfft(wet[:,ch],F)*np.fft.rfft(ir,F),F)[:T]*.75
    k=int(1.2*R); dry[-k:]*=(np.linspace(1,0,k)**1.3)[:,None]
    x=dry/np.abs(dry).max()*1.5; x=np.tanh(x)/np.tanh(1.5)*.86
    return x
def save(x,name):
    with wave.open(name,'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes((x*32767).astype('<i2').tobytes())
save(make([('D',0,1),('G',2,2),('Dend',None,2)],1,3.4),'short.wav')
save(make([('D',None,0),('D',0,1),('A',1,1),('Bm',2,2),('G',3,2),('D',4,2),('A',5,2),('G',6,2),('A',7,2),('Dend',None,2)],1,1.6),'long.wav')
