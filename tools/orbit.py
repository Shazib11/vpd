import bpy, math, random, sys
from mathutils import Vector, Matrix
a=sys.argv[sys.argv.index('--')+1:]
STAGE=int(a[0]); VIEW=a[1]; W,H,SPP=int(a[2]),int(a[3]),int(a[4]); OUT=a[5]
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; S.render.engine='CYCLES'
def mat(n,c,rough=.6,metal=0,em=None,es=0,bump=0,bs=30,var=0,vs=3):
    m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if em: b.inputs['Emission Color'].default_value=(*em,1); b.inputs['Emission Strength'].default_value=es
    g=nt.nodes.new('ShaderNodeNewGeometry')
    if bump:
        t=nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=bs; t.inputs['Detail'].default_value=6
        bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.03
        nt.links.new(g.outputs['Position'],t.inputs['Vector']); nt.links.new(t.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    if var:
        t=nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=vs; t.inputs['Detail'].default_value=8
        r=nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.3; r.color_ramp.elements[1].position=.7
        r.color_ramp.elements[0].color=(*[x*(1-var) for x in c],1); r.color_ramp.elements[1].color=(*[min(1,x*(1+var)) for x in c],1)
        nt.links.new(g.outputs['Position'],t.inputs['Vector']); nt.links.new(t.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],b.inputs['Base Color'])
    return m
OFF=False; NIGHT=STAGE==4 and not OFF
M=dict(
 white=mat('white',(.78,.77,.73),.55,bump=.08,bs=40,var=.05,vs=.6),
 stone=mat('stone',(.20,.21,.20),.5,bump=.2,bs=14,var=.25,vs=1.4),
 wood=mat('wood',(.30,.13,.055),.45,var=.3,vs=2),
 conc=mat('conc',(.36,.355,.34),.85,bump=.3,bs=18,var=.2,vs=.9),
 brick=mat('brick',(.36,.13,.075),.9,bump=.5,bs=25,var=.25,vs=6),
 metal=mat('metal',(.05,.055,.05),.35,.8),
 steel=mat('steel',(.22,.10,.055),.7,.5),
 bamboo=mat('bamboo',(.45,.32,.13),.7),
 road=mat('road',(.045,.047,.05),.24 if STAGE==4 else .7,bump=.25 if STAGE==4 else .4,bs=60,var=.25,vs=.8),
 pave=mat('pave',(.32,.30,.28),.8,bump=.2,bs=20,var=.12,vs=1.2),
 earth=mat('earth',(.23,.145,.08),1,bump=1,bs=3,var=.35,vs=.7),
 grass=mat('grass',(.075,.13,.028),1,bump=1,bs=9,var=.5,vs=.5),
 leaf=mat('leaf',(.05,.13,.022),.55,var=.5,vs=.6),
 leaf2=mat('leaf2',(.10,.17,.03),.55,var=.4,vs=.8),
 bark=mat('bark',(.10,.07,.045),.95,bump=.6,bs=20),
 rope=mat('rope',(.85,.85,.80),.8),
 flag=mat('flag',(.20,.52,.03),.7),
 frame=mat('frame',(.03,.035,.03),.4,.6),
 net=mat('net',(.03,.30,.13),.9),
 dark=mat('dark',(.035,.045,.05),.12),
)
NB=[mat('nb%d'%i,c,.8,bump=.15,bs=20,var=.12,vs=.5) for i,c in enumerate([(.55,.48,.38),(.50,.52,.50),(.52,.36,.27),(.62,.60,.54),(.36,.42,.40)])]
def lit(n,c,s): return mat(n,(.6,.5,.4),.8,em=c,es=s)
WARM=[lit('w%d'%i,(1,.47+.025*i,.15+.02*i),s) for i,s in enumerate([.35,.6,.9,1.25])] if NIGHT else [mat('w%d'%i,(.10+.03*i,.10+.03*i,.09+.03*i),.9) for i in range(4)]
CUR=lit('cur',(1,.58,.27),.55) if NIGHT else mat('cur',(.62,.60,.55),.9)
SPOT=lit('spot',(1,.70,.38),22 if NIGHT else .0)
gm=bpy.data.materials.new('glass'); gm.use_nodes=True; nt=gm.node_tree; nt.nodes.clear()
o=nt.nodes.new('ShaderNodeOutputMaterial'); mx=nt.nodes.new('ShaderNodeMixShader'); tr=nt.nodes.new('ShaderNodeBsdfTransparent'); gl=nt.nodes.new('ShaderNodeBsdfGlossy'); fr=nt.nodes.new('ShaderNodeFresnel')
fr.inputs[0].default_value=1.33; gl.inputs['Roughness'].default_value=.02; tr.inputs[0].default_value=(.90,.90,.86,1)
nt.links.new(fr.outputs[0],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(gl.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0]); M['glass']=gm
B={}
def box(m,x0,y0,z0,x1,y1,z1):
    mt=M[m] if isinstance(m,str) else m
    v,f=B.setdefault(mt,([],[])); n=len(v)
    v+= [(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
    f+= [tuple(n+i for i in q) for q in ((0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7))]
def bar(m,p,q,r=.03):
    p,q=Vector(p),Vector(q); d=(q-p).normalized(); u=d.orthogonal().normalized()*r; w=d.cross(u)
    v,f=B.setdefault(M[m],([],[])); n=len(v)
    for c in (p,q):
        for i in range(6):
            t=i*math.pi/3; v.append(tuple(c+u*math.cos(t)+w*math.sin(t)))
    f+= [(n+i,n+(i+1)%6,n+6+(i+1)%6,n+6+i) for i in range(6)]
def leaves(m,c,r,n,s=.22,flat=1.0):
    v,f=B.setdefault(M[m],([],[]))
    for _ in range(n):
        d=Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1))).normalized()*r*(random.random()**.35); d.z*=flat
        p=Vector(c)+d; R=Matrix.Rotation(random.random()*6.28,3,'Z')@Matrix.Rotation(random.uniform(-1,1),3,'X'); l=s*random.uniform(.7,1.4)
        k=len(v); v+=[tuple(p+R@Vector(q)) for q in ((0,-l,0),(l*.42,0,l*.1),(0,l,0),(-l*.42,0,l*.1))]; f.append((k,k+1,k+2,k+3))
def tree(x,y,h,r,m='leaf',n=5200):
    bar('bark',(x,y,0),(x+.15,y,h*.55),.16+.02*h/4)
    for i in range(9):
        t=random.random()*6.28; q=random.uniform(.25,.75)*r; c=(x+math.cos(t)*q,y+math.sin(t)*q,h*random.uniform(.62,.95))
        bar('bark',(x+.1,y,h*.45),c,.05); leaves(m,c,r*.55,n//9,.20)
def palm(x,y,h):
    bar('bark',(x,y,0),(x+.5,y+.2,h),.13); v,f=B.setdefault(M['leaf2'],([],[]))
    for i in range(18):
        t=i*2.4; L=random.uniform(2.4,3.2); el=random.uniform(-.1,.9)
        for j in range(26):
            s=j/26; p=Vector((x+.5+math.cos(t)*L*s,y+.2+math.sin(t)*L*s,h+el*L*s*.9-1.9*s*s*L*.5))
            for sd in (-1,1):
                sdv=Vector((-math.sin(t),math.cos(t),0))*sd*.75*(1-s*.6)+Vector((math.cos(t)*.25,math.sin(t)*.25,-.35)); w=Vector((math.cos(t),math.sin(t),0))*.045
                k=len(v); v+=[tuple(p-w),tuple(p+w),tuple(p+sdv)]; f.append((k,k+1,k+2))
# ---------- site
box('road',-260,-30,-.3,260,-6.5,0)
box('pave',-260,-6.5,-.3,260,-4.4,.14); 
box('grass',-160,-4.4,-.4,80,90,-.02); box('pave',-260,-32.4,-.3,260,-30.0,.14); box('grass',-260,-140,-.4,260,-32.4,.0); [tree(tx,-35.5+rf0.uniform(-1,1),rf0.uniform(5,7),2.0,'leaf',1800) for rf0 in [random.Random(3)] for tx in list(range(-96,-44,11))+list(range(50,100,11))]
for x in range(-252,258,6): box('rope',x,-14.08,.0,x+2.6,-13.94,.012)
FH=3.15; NF=9; X0,X1,Y0,Y1=-8,8,0,14
def neighbour(x0,x1,y0,y1,n,mi,seed,side=True):
    r=random.Random(seed); h=n*3.05+.4; box(NB[mi],x0,y0,0,x1,y1,h); box(NB[mi],x0-.05,y0-.1,h,x1+.05,y1,h+.9)
    box('conc',x0+1,y0+3,h,x0+4.2,y0+6.5,h+3); 
    if r.random()<.8: box(M['dark'],x1-3,y0+3,h+1.2,x1-1.6,y0+4.4,h+2.8)
    k=max(2,int((x1-x0)//3.2)); w=(x1-x0)/k
    for f in range(n):
        z=.4+f*3.05
        box(NB[(mi+3)%5],x0-.12,y0-.12,z+2.85,x1+.12,y0,z+3.0)
        for i in range(k):
            c=x0+w*(i+.5); on=NIGHT and r.random()<.5; mm=r.choice(WARM[:3]) if on else M['dark']
            box('frame',c-.85,y0-.06,z+.75,c+.85,y0+.01,z+2.3); box(mm,c-.76,y0-.075,z+.84,c-.04,y0-.05,z+2.2); box(mm,c+.04,y0-.075,z+.84,c+.76,y0-.05,z+2.2)
            if (i+f+mi)%3==0:
                box(NB[mi],c-1.3,y0-1.2,z-.1,c+1.3,y0,z+.05)
                for q in range(14): box('metal',c-1.28+q*.195,y0-1.18,z,c-1.25+q*.195,y0-1.15,z+1)
                box('metal',c-1.3,y0-1.2,z+1,c+1.3,y0-1.14,z+1.05)
        for sx,nx in ((x0,-1),(x1,1)):
            for j in range(int((y1-y0)//4)):
                c=y0+2+j*4; on=NIGHT and r.random()<.45; mm=r.choice(WARM[:3]) if on else M['dark']
                a,b=sorted((sx,sx+nx*.05)); box(mm,a,c-.7,z+.85,b,c+.7,z+2.2); a,b=sorted((sx,sx+nx*.45)); box(NB[(mi+3)%5],a,c-.9,z+2.28,b,c+.9,z+2.38)
neighbour(-26,-12.5,1,15,6,0,1); neighbour(-44,-29,0,16,5,2,2); neighbour(13.5,27,2.5,16,5,3,3); neighbour(31,45,1,15,7,1,4)
neighbour(-62,-47.5,0,15,7,3,7); neighbour(-80,-66,1,15,5,1,8); neighbour(-99,-84,0,15,6,4,9); neighbour(-122,-104,0,15,8,2,10)
rr=random.Random(5)
for i in range(16):
    x=-75+i*10+rr.uniform(-2,2); neighbour(x,x+rr.uniform(7.5,9.5),rr.uniform(26,36),rr.uniform(42,50),rr.randint(4,9),rr.randint(0,4),20+i)
for x,y,h,r in ((-10.6,-3.2,7,2.3),(11.3,-2.6,6.4,2.1),(-28,-2.5,7,2.4),(29,-2.2,7.5,2.6),(-11,17,9,3),(12,19,9,3),(1,21,10,3.2),(-47,-2,8,2.6)): tree(x,y,h,r,random.choice(['leaf','leaf2']))
palm(-11.6,9,11); palm(12.0,12,12.5); palm(28.9,18,13)
rf=random.Random(77)
for i in range(95):
    x=rf.uniform(-230,230); y=rf.uniform(56,300); neighbour(x,x+rf.uniform(8,13),y,y+10,rf.randint(4,12),rf.randint(0,4),200+i)
box('grass',-1500,-1500,-.9,1500,1500,-.35); box('grass',80,-4.4,-.4,260,90,-.03); box('grass',-260,-4.4,-.4,-160,90,-.03); box('grass',-400,90,-.5,400,600,-.05)
rg=random.Random(99)
for x0,x1 in ((52,250),(-250,-128)): # রাস্তার ধার ধরে আরও ভবন
    x=x0
    while x<x1: q=rg.uniform(11,15); neighbour(x,x+q,rg.uniform(0,2),15,rg.randint(4,8),rg.randint(0,4),700+int(x)); x+=q+2.5
    x=x0
    while x<x1: q=rg.uniform(9,13); neighbour(x,x+q,rg.uniform(26,30),rg.uniform(40,46),rg.randint(4,9),rg.randint(0,4),900+int(x)); x+=q+4
for i in range(110): # দূরের শহর
    x=rg.uniform(-420,420); y=rg.uniform(300,620); h=rg.uniform(12,42); box(NB[rg.randint(0,4)],x,y,-.4,x+rg.uniform(10,22),y+12,h)
for i in range(70): # নদীর পারের মতো দূরের পাশ
    x=rg.uniform(-420,420); y=rg.uniform(-420,-150); neighbour(x,x+rg.uniform(9,14),y,y+11,rg.randint(3,9),rg.randint(0,4),1200+i)
# poles and wires
for x in (-24,14.5,42): bar('conc',(x,-5.0,0),(x,-5.0,8.6),.12); bar('metal',(x-.9,-5,8.1),(x+.9,-5,8.1),.05)
# ---------- plot
PX0,PX1,PY0,PY1=-9.8,9.8,-3.2,16.5
if STAGE<4:
    box('earth',PX0,PY0,-.2,PX1,PY1,.03)
if STAGE==1:
    for _ in range(420):
        x,y=random.uniform(PX0,PX1),random.uniform(PY0,PY1); leaves('leaf2' if random.random()<.6 else 'leaf',(x,y,.08),.28,16,.13,.5)
    pts=[(PX0,PY0),(PX1,PY0),(PX1,PY1),(PX0,PY1)]
    for i in range(4):
        (xa,ya),(xb,yb)=pts[i],pts[(i+1)%4]; n=6
        for k in range(n):
            x,y=xa+(xb-xa)*k/n,ya+(yb-ya)*k/n; bar('rope',(x,y,0),(x,y,1.35),.07)
            v,f=B.setdefault(M['flag'],([],[])); q=len(v); v+=[(x,y,1.95),(x,y,1.5),(x+.62,y+.05,1.72)]; f.append((q,q+1,q+2)); bar('metal',(x,y,1.3),(x,y,1.97),.018)
            x2,y2=xa+(xb-xa)*(k+1)/n,ya+(yb-ya)*(k+1)/n; bar('rope',(x,y,1.2),(x2,y2,1.2),.022); bar('rope',(x,y,.7),(x2,y2,.7),.022)
    # layout lines of the future building
    for q in ((X0,Y0,X1,Y0+.18),(X0,Y1-.18,X1,Y1),(X0,Y0,X0+.18,Y1),(X1-.18,Y0,X1,Y1),(-.09,Y0,.09,Y1)): box('rope',q[0],q[1],.03,q[2],q[3],.06)
CX=[-7.7,-2.7,2.7,7.7]; CY=[.4,4.8,9.2,13.6]
def cols(z0,z1,m='conc',r=.24):
    for x in CX:
        for y in CY: box(m,x-r,y-r,z0,x+r,y+r,z1)
def scaff(z1,front=True):
    n=int(z1/2)+1
    for i in range(9):
        x=X0-.2+i*2.05; bar('bamboo',(x,-1.5,0),(x,-1.5,z1+random.uniform(.2,1)),.05); bar('bamboo',(x,-.6,0),(x,-.6,z1+.4),.05)
    for i in range(8):
        y=-1.5+i*2.2; bar('bamboo',(9.6,y,0),(9.6,y,z1+random.uniform(.2,1)),.05); bar('bamboo',(8.8,y,0),(8.8,y,z1+.4),.05)
    for k in range(1,n):
        z=k*2; bar('bamboo',(X0-.6,-1.5,z),(9.9,-1.5,z),.045); bar('bamboo',(9.6,-1.8,z),(9.6,14.3,z),.045); box('bamboo',X0-.3,-1.45,z-.04,9.6,-.75,z); 
    for k in range(0,n-3,3):
        for i in (0,3,6): bar('bamboo',(X0-.2+i*2.05,-1.55,k*2),(X0+4+i*2.05,-1.55,k*2+6),.04)
if STAGE==2:
    box('conc',X0-.5,Y0-.4,-.1,X1+.5,Y1+.4,.35); cols(.3,3.2); box('conc',X0,Y0,3.0,X1,Y1,3.25)
    for x in CX:
        for y in CY:
            for dx in (-.17,0,.17):
                for dy in (-.17,.17): bar('steel',(x+dx,y+dy,3.2),(x+dx+random.uniform(-.03,.03),y+dy,5.2+random.uniform(0,.3)),.022)
            for z in (3.5,3.8,4.1,4.4,4.7): 
                for p,q in (((-.2,-.2),(.2,-.2)),((.2,-.2),(.2,.2)),((-.2,-.2),(-.2,.2))): bar('steel',(x+p[0],y+p[1],z),(x+q[0],y+q[1],z),.014)
    for x in range(-7,8): 
        for y in range(1,14,1):
            if (x+y)%2: bar('bamboo',(x,y,.35),(x,y,3),.05)
    for i in range(7):
        for j in range(5): box('brick',-9.4+i*.55,-2.6,.03+j*.24,-8.95+i*.55,-1.6,.25+j*.24)
    for i in range(16): bar('steel',(3+i*.05,-2.9+i*.045,.1+.02*(i%3)),(9.4+i*.03,-2.7+i*.045,.1+.02*(i%3)),.03)
    leaves('earth',(-3,-2.4,.1),1.0,10)
if STAGE==3:
    cols(0,NF*FH+.4)
    for f in range(NF+1):
        z=f*FH; box('conc',X0-.05,Y0-1.0*(f>0),z+.15,X1+.05,Y1,z+.42)
        if f and f<7:
            for (x0,x1) in ((-7.4,-4.2),(-2.4,2.4),(5.6,7.4)):
                h=FH-.3 if f<5 else random.choice([1.1,1.7,FH-.3]); box('brick',x0,Y0+.05,z+.42,x1,Y0+.2,z+.42+h*.93)
            for (y0,y1) in ((.7,2.6),(5.1,7),(9.5,11),(12.2,13.3)):
                box('brick',X1-.25,y0,z+.42,X1-.1,y1,z+.42+(FH-.3)*.93)
        for x in (-5.2,-.2,5.2) if f>=6 and f<NF else ():
            for y in (2.5,7,11.5): bar('bamboo',(x,y,z+.4),(x,y,z+FH+.2),.05)
    for x in CX:
        for y in CY:
            for dx in (-.15,.15): 
                for dy in (-.15,.15): bar('steel',(x+dx,y+dy,NF*FH+.4),(x+dx,y+dy,NF*FH+1.7),.024)
    scaff(NF*FH-1)
    v,f=B.setdefault(M['net'],([],[]))
    # tower hoist
    for x,y in ((-9.1,2),(-9.1,3.6),(-10.4,2),(-10.4,3.6)): bar('metal',(x,y,0),(x,y,NF*FH+4),.06)
    for k in range(16): z=k*2; bar('metal',(-9.1,2,z),(-10.4,2,z+2),.035); bar('metal',(-9.1,2,z),(-9.1,3.6,z+2),.035)
if STAGE==4:
    box('pave',PX0,PY0,-.2,PX1,PY1,.05)
    # ground floor lobby
    box('stone',X0,5.2,0,X1,Y1,FH+.2); box('white',X0-.2,Y0-1.4,FH,X1+.2,Y1,FH+.4)
    for x in CX: box('stone',x-.3,.2,0,x+.3,.8,FH)
    for x in CX[3:]:
        for y in CY[1:]: box('stone',x-.3,y-.3,0,x+.3,y+.3,FH)
    box(WARM[2],-2.2,5.1,.1,2.2,5.18,2.8); box('glass',-2.3,4.9,.05,2.3,4.93,2.9)
    for x in (-2.3,-.75,.75,2.3): box('frame',x-.04,4.86,.05,x+.04,4.96,2.9)
    box('wood',-6.9,5.05,.05,-2.7,5.18,3.0); box('wood',2.7,5.05,.05,6.9,5.18,3.0)
    for i in range(24): box('dark',-6.9+i*.175,5.0,.05,-6.87+i*.175,5.06,3.0); box('dark',2.7+i*.175,5.0,.05,2.73+i*.175,5.06,3.0)
    for x in (-6.3,-4.2,-2.1,0,2.1,4.2,6.3):
        for y in (-.6,2.4): box(SPOT,x-.09,y-.09,FH-.03,x+.09,y+.09,FH-.005)
    # boundary wall, planters, gate
    for x0,x1 in ((-9.8,-4.6),(4.6,9.8)):
        box('stone',x0,-3.3,0,x1,-3.0,1.15); box('white',x0-.03,-3.36,1.15,x1+.03,-2.94,1.25); box(SPOT,x0+.2,-3.33,.98,x1-.2,-3.31,1.0) 
        for i in range(12): leaves('leaf2' if i%3 else 'leaf',(x0+.25+i*.43,-2.6,1.05),.42,190,.10)
    box('stone',9.6,-3.0,0,9.8,16.5,1.6); box('stone',-9.8,-3.0,0,-9.6,16.5,1.6)
    for s in (-1,1): box('stone',s*4.6-.35,-3.45,0,s*4.6+.35,-2.85,2.3); box(SPOT,s*4.6-.2,-3.47,1.9,s*4.6+.2,-3.45,1.98)
    rw=random.Random(11)
    def glaz(x0,x1,y,z,h=2.55,n=3):
        m=rw.choice(WARM) if rw.random()<.8 else M['dark']
        box(m,x0+.02,y+1.5,z,x1-.02,y+1.55,z+h); box('white',x0,y+.1,z+h+.02,x1,y+1.6,z+h+.05); box(m,x0+.05,y+.12,z+h,x1-.05,y+1.5,z+h+.015)
        cw=(x1-x0)*rw.uniform(.12,.28)
        for q in range(int(cw/.09)): box(CUR,x0+.05+q*.09,y+.3+.05*(q%2),z,x0+.12+q*.09,y+.34+.05*(q%2),z+h)
        for q in range(int(cw/.09)): box(CUR,x1-.12-q*.09,y+.3+.05*(q%2),z,x1-.05-q*.09,y+.34+.05*(q%2),z+h)
        box('glass',x0,y+.04,z,x1,y+.05,z+h)
        for i in range(n+1): x=x0+(x1-x0)*i/n; box('frame',x-.03,y,z,x+.03,y+.09,z+h)
        box('frame',x0,y,z+h-.06,x1,y+.09,z+h); box('frame',x0,y,z,x1,y+.09,z+.06)
    def rail(x0,x1,y,z,g=True):
        box('glass',x0,y,z+.08,x1,y+.015,z+1.02); box('metal',x0,y-.02,z+1.02,x1,y+.035,z+1.07)
    def plants(x0,x1,y,z):
        box('stone',x0,y,z,x1,y+.35,z+.42)
        n=max(1,int((x1-x0)/.42))
        for i in range(n):
            c=x0+.2+i*(x1-x0-.3)/n; leaves(rw.choice(['leaf','leaf2']),(c,y+.15,z+.62),.33,110,.10); 
            if rw.random()<.5: leaves('leaf2',(c,y-.05,z+.15),.24,60,.08,1.6)
    for f in range(1,NF+1):
        z=f*FH+.35; t=z+FH-.35
        # inner mass
        box('white',X0,3.6,z-.2,X1-.0,Y1,t+.2)
        box('white',X0-.03,Y0+.0,t,X1+.03,Y1-.02,t+.33)  # slab
        box('stone',-.0-1.9,.9,z,1.5,3.7,t)
        # left living + balcony
        dL=1.9 if f%2 else 1.35; dR=1.35 if f%2 else 1.9
        glaz(-7.7,-1.9,1.6,z,n=4); box('white',X0,.0,z,-7.7,3.7,t)
        box('white',X0-.0,-dL,z-.3,-1.7,1.7,z); rail(X0+.05,-1.75,-dL+.08,z); 
        box('glass',X0+.05,-dL+.1,z+.08,X0+.065,0,z+1.02)
        # wood screen in centre
        for q in range(15): box('wood',-1.75+q*.225,-.12,z-.3,-1.66+q*.225,.12,t+.05)
        # right bedroom + balcony, wraps corner
        glaz(1.7,7.55,1.6,z,n=4)
        box('white',1.65,-dR,z-.3,X1+.0,1.7,z); rail(1.7,X1-.05,-dR+.08,z); box('glass',X1-.07,-dR+.1,z+.08,X1-.055,1.6,z+1.02)
        if f%3!=1: plants(X0+.15,-5.2,-dL+.2,z)
        if f%3!=0: plants(5.0,X1-.2,-dR+.2,z)
        if f%2: plants(-3.6,-2,-dL+.2,z)
        for x in (-6.3,-3.4,3.2,6.2): box(SPOT,x-.07,.2,t-.02,x+.07,.34,t-.004)
        # right side windows with hoods
        for (y0,y1) in ((3.9,6.3),(7.6,9.0),(10.3,12.7)):
            m=rw.choice(WARM) if rw.random()<.7 else M['dark']
            box('frame',X1-.02,y0-.06,z+.5,X1+.05,y1+.06,z+2.5); box(m,X1+.04,y0,z+.56,X1+.056,y1,z+2.44); box('glass',X1+.075,y0,z+.56,X1+.08,y1,z+2.44)
            for y in (y0,(y0+y1)/2,y1): box('frame',X1+.05,y-.025,z+.5,X1+.1,y+.025,z+2.5)
            box('white',X1,y0-.2,z+2.5,X1+.34,y1+.2,z+2.62); box('white',X1,y0-.2,z+.36,X1+.35,y1+.2,z+.46)
            for q in (y0-.2,y1+.1): box('white',X1,q,z+.4,X1+.34,q+.1,z+2.5)
        for (y0,y1) in ((3.9,6.3),(7.6,9.0),(10.3,12.7)):
            m=rw.choice(WARM) if rw.random()<.7 else M['dark']
            box('frame',X0-.05,y0-.06,z+.5,X0+.02,y1+.06,z+2.5); box(m,X0-.056,y0,z+.56,X0-.04,y1,z+2.44); box('glass',X0-.08,y0,z+.56,X0-.075,y1,z+2.44)
            for y in (y0,(y0+y1)/2,y1): box('frame',X0-.1,y-.025,z+.5,X0-.05,y+.025,z+2.5)
            box('white',X0-.34,y0-.2,z+2.5,X0,y1+.2,z+2.62); box('white',X0-.35,y0-.2,z+.36,X0,y1+.2,z+.46)
        box('wood',X0-.06,6.7,z-.35,X0,7.2,t+.05); box('wood',X0-.06,9.4,z-.35,X0,9.9,t+.05)
        box('wood',X1,6.7,z-.35,X1+.06,7.2,t+.05); box('wood',X1,9.4,z-.35,X1+.06,9.9,t+.05)
    # two offset white frames that hold the facade
    def fr4(x0,x1,y,z0,z1,w=.42,d=2.2):
        box('white',x0,y,z0,x0+w,y+d,z1); box('white',x1-w,y,z0,x1,y+d,z1); box('white',x0+w,y+.01,z0+.01,x1-w,y+d-.01,z0+w); box('white',x0+w,y+.01,z1-w,x1-w,y+d-.01,z1-.01)
    fr4(X0-.42,-1.55,-2.15,1*FH-.05,6*FH+.3); fr4(1.45,X1+.42,-2.15,4*FH-.05,(NF+1)*FH+.42)
    # roof garden
    R=(NF+1)*FH+.35; box('white',X0,Y0-.0,R,X1,Y0+.2,R+.5); rail(X0,1.4,Y0+.1,R+.35); box('white',X1-.2,Y0,R,X1,Y1,R+1)
    box('stone',-1.9,6,R,3,12,R+3.2); box('white',-2.1,5.8,R+3.2,3.2,12.2,R+3.45)
    for i in range(12): box('wood',-7.6+i*.48,1.2,R+2.7,-7.5+i*.48,5.4,R+2.85)
    for x in (-7.6,-2.3): 
        for y in (1.3,5.2): box('metal',x,y,R,x+.1,y+.1,R+2.7)
    for i in range(16): leaves('leaf' if i%2 else 'leaf2',(-7.7+i*.6,.75,R+.75),.45,170,.12)
    for i in range(5): leaves('leaf',(4.2+i*.75,1,R+1.2),.7,300,.14)
    for x in (-6,-4,-2.6): box(SPOT,x,3,R+2.66,x+.1,3.1,R+2.69)
    # car
for mt,(v,f) in B.items():
    me=bpy.data.meshes.new('m'); me.from_pydata(v,[],f); me.materials.append(mt); ob=bpy.data.objects.new('o',me); S.collection.objects.link(ob)
# ---------- light
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes['Background']
tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); rp=nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'],sp.inputs[0])
nz=nt.nodes.new('ShaderNodeTexNoise'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.6,1.6,7); nt.links.new(tc.outputs['Generated'],mp.inputs[0]); nt.links.new(mp.outputs[0],nz.inputs['Vector']); nz.inputs['Scale'].default_value=1.6; nz.inputs['Detail'].default_value=8; nz.inputs['Roughness'].default_value=.6
SKY={1:([(0,(.95,.74,.52)),(.10,(.86,.80,.70)),(.35,(.42,.60,.74)),(1,(.16,.34,.58))],1.0,(math.radians(74),0,math.radians(62)),4.2,(1,.76,.50),(1.0,.93,.84)),
 2:([(0,(.82,.86,.86)),(.15,(.62,.76,.86)),(.5,(.28,.50,.76)),(1,(.12,.30,.60))],1.0,(math.radians(42),0,math.radians(48)),4.6,(1,.94,.84),(1,1,1)),
 3:([(0,(.98,.80,.55)),(.12,(.84,.79,.70)),(.4,(.38,.56,.74)),(1,(.14,.30,.55))],.95,(math.radians(63),0,math.radians(38)),4.6,(1,.80,.56),(1,.90,.78)),
 4:([(0,(.95,.50,.26)),(.07,(.80,.48,.36)),(.20,(.30,.36,.46)),(.48,(.07,.17,.27)),(1,(.018,.055,.11))],.62,(math.radians(80),0,math.radians(-120)),.0,(1,.6,.4),(.95,.50,.38))}[STAGE]
els=rp.color_ramp.elements
while len(els)<len(SKY[0]): els.new(.5)
for e,(p,c) in zip(els,SKY[0]): e.position=p; e.color=(*c,1)
nt.links.new(sp.outputs[2],rp.inputs[0])
cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.50; cr.color_ramp.elements[1].position=.78; nt.links.new(nz.outputs[0],cr.inputs[0])
mxc=nt.nodes.new('ShaderNodeMixRGB'); mxc.inputs[2].default_value=(*SKY[5],1); nt.links.new(rp.outputs[0],mxc.inputs[1])
ml=nt.nodes.new('ShaderNodeMath'); ml.operation='MULTIPLY'; ml.inputs[1].default_value=.55 if STAGE==4 else .8; nt.links.new(cr.outputs[0],ml.inputs[0]); nt.links.new(ml.outputs[0],mxc.inputs[0])
nt.links.new(mxc.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=SKY[1]
if SKY[3]:
    l=bpy.data.lights.new('sun','SUN'); l.energy=SKY[3]; l.color=SKY[4]; l.angle=.012; o=bpy.data.objects.new('sun',l); o.rotation_euler=SKY[2]; S.collection.objects.link(o)
if STAGE==4:
    for x in (() if OFF else (-24,14.5,42)):
        l=bpy.data.lights.new('st','POINT'); l.energy=260; l.color=(1,.66,.34); l.shadow_soft_size=.2; o=bpy.data.objects.new('st',l); o.location=(x,-6.4,8.0); S.collection.objects.link(o)
    for x in (() if OFF else (-7,-5.6,5.6,7)):
        l=bpy.data.lights.new('up','SPOT'); l.energy=170; l.color=(1,.70,.42); l.spot_size=.9; l.spot_blend=.8; o=bpy.data.objects.new('up',l); o.location=(x,-2.4,.3); o.rotation_euler=(math.radians(176),0,0); S.collection.objects.link(o)
# ---------- camera
c=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',c); S.collection.objects.link(cam); S.camera=cam
V={'wide':((27,-40,3.6),(-10.5,4,16.6),20.5),'tall':((20,-42,3.6),(.6,3,17.6),28),'low':((13.5,-14,1.7),(1.5,1,15),24),'top':((17,-22,44),(0,6.5,0),36)}[VIEW]
cam.location=V[0]; d=Vector(V[1])-Vector(V[0]); cam.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); c.lens=V[2]; c.sensor_fit='HORIZONTAL' if W>H else 'VERTICAL'; c.sensor_width=36; c.sensor_height=36; c.clip_end=500
if VIEW in('wide','tall'): # keep verticals upright
    h=V[1][2]-V[0][2]; D=math.hypot(d.x,d.y); cam.rotation_euler=Vector((d.x,d.y,0)).to_track_quat('-Z','Y').to_euler(); c.shift_y=(h/D)*c.lens/36*.93
S.render.resolution_x=W; S.render.resolution_y=H
C=S.cycles; C.samples=SPP; C.use_denoising=True; C.use_adaptive_sampling=True; C.adaptive_threshold=.04; C.max_bounces=5; C.transparent_max_bounces=10; C.sample_clamp_indirect=5; C.caustics_reflective=False; C.caustics_refractive=False; C.seed=3
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=.75
S.render.use_persistent_data=True; S.render.image_settings.file_format='PNG'; c.shift_y=0; c.lens=23; c.sensor_fit='HORIZONTAL'
N=int(a[6]); lo,hi=int(a[7]),int(a[8])
for n in range(lo,hi):
    t=n/(N-1); az=math.radians(224+98*t); u=abs(2*t-1); u=u*u*(3-2*u); R=52-6*(1-u); p=Vector((1+R*math.cos(az),5+R*math.sin(az),5+27*u)); tg=Vector((0,5,16.5-3*u)); cam.location=p; cam.rotation_euler=(tg-p).to_track_quat('-Z','Y').to_euler(); S.render.filepath=f'{OUT}{n:03d}.png'; bpy.ops.render.render(write_still=True)
