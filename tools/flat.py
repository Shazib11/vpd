# বসার ঘর: একই ক্যামেরায় সকাল ও রাত
import bpy, math, random, sys
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:]; NIGHT=a[0]=='night'; W,H,SPP,OUT=int(a[1]),int(a[2]),int(a[3]),a[4]; SPOTX=a[5] if len(a)>5 else ''
random.seed(4); bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; S.render.engine='CYCLES'
def mat(n,c,r=.6,m=0,em=None,es=0,tex=None,sc=(1,1,1),c2=None,bump=0):
    k=bpy.data.materials.new(n); k.use_nodes=True; nt=k.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m
    if em: b.inputs['Emission Color'].default_value=(*em,1); b.inputs['Emission Strength'].default_value=es
    if tex:
        g=nt.nodes.new('ShaderNodeNewGeometry'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=sc; nt.links.new(g.outputs['Position'],mp.inputs[0])
        t=nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=1; t.inputs['Detail'].default_value=9; t.inputs['Distortion'].default_value=1.6 if tex=='marble' else .3; nt.links.new(mp.outputs[0],t.inputs['Vector'])
        rp=nt.nodes.new('ShaderNodeValToRGB'); e=rp.color_ramp.elements
        if tex=='marble': e[0].position=.46; e[1].position=.53; x=e.new(.495); e[0].color=e[1].color=(*c,1); x.color=(*c2,1)
        else: e[0].position=.3; e[1].position=.7; e[0].color=(*c,1); e[1].color=(*c2,1)
        nt.links.new(t.outputs[0],rp.inputs[0]); nt.links.new(rp.outputs[0],b.inputs['Base Color'])
        if bump: q=nt.nodes.new('ShaderNodeBump'); q.inputs['Strength'].default_value=bump; q.inputs['Distance'].default_value=.01; nt.links.new(t.outputs[0],q.inputs['Height']); nt.links.new(q.outputs[0],b.inputs['Normal'])
    return k
M=dict(wall=mat('wall',(.72,.70,.65),.8),ceil=mat('ceil',(.82,.81,.78),.9),floor=mat('floor',(.74,.72,.68),.12,tex='marble',sc=(.8,1.3,1),c2=(.60,.565,.50)),
 wood=mat('wood',(.20,.085,.035),.38,tex='wood',sc=(9,9,.7),c2=(.32,.15,.065),bump=.15),sofa=mat('sofa',(.035,.13,.085),.95,tex='x',sc=(60,60,60),c2=(.05,.17,.11),bump=.3),
 cush=mat('cush',(.62,.36,.12),.9,tex='x',sc=(80,80,80),c2=(.70,.43,.16),bump=.3),cush2=mat('cush2',(.70,.67,.60),.95,tex='x',sc=(80,80,80),c2=(.76,.73,.67),bump=.3),
 rug=mat('rug',(.55,.52,.45),1,tex='x',sc=(40,40,40),c2=(.66,.63,.56),bump=1),marble=mat('marble',(.05,.12,.09),.08,tex='marble',sc=(1.6,1.6,1.6),c2=(.55,.62,.56)),
 brass=mat('brass',(.72,.47,.18),.22,1),black=mat('black',(.02,.022,.02),.4,.5),leaf=mat('leaf',(.03,.10,.018),.4,tex='x',sc=(5,5,5),c2=(.09,.20,.035)),pot=mat('pot',(.60,.58,.53),.7),
 book=mat('book',(.45,.16,.08),.8),book2=mat('book2',(.09,.19,.20),.8),book3=mat('book3',(.72,.66,.53),.8),paper=mat('paper',(.80,.78,.72),.9),tile=mat('tile',(.40,.38,.34),.6),
 b1=mat('b1',(.55,.48,.38),.8),b2=mat('b2',(.50,.52,.50),.8),b3=mat('b3',(.52,.36,.27),.8),win=mat('win',(.03,.04,.05),.1),
 lamp=mat('lamp',(1,.8,.55),.8,em=(1,.60,.27),es=9 if NIGHT else .6),strip=mat('strip',(1,.8,.6),.8,em=(1,.56,.22),es=14 if NIGHT else 0),
 lit=mat('lit',(1,.8,.6),.8,em=(1,.55,.2),es=2.2 if NIGHT else 0))
c=bpy.data.materials.new('cur'); c.use_nodes=True; nt=c.node_tree; nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); mx=nt.nodes.new('ShaderNodeMixShader'); d=nt.nodes.new('ShaderNodeBsdfDiffuse'); t=nt.nodes.new('ShaderNodeBsdfTranslucent'); d.inputs[0].default_value=t.inputs[0].default_value=(.80,.76,.67,1); mx.inputs[0].default_value=.5; nt.links.new(d.outputs[0],mx.inputs[1]); nt.links.new(t.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0]); M['cur']=c
c=bpy.data.materials.new('gl'); c.use_nodes=True; nt=c.node_tree; nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); mx=nt.nodes.new('ShaderNodeMixShader'); t=nt.nodes.new('ShaderNodeBsdfTransparent'); g=nt.nodes.new('ShaderNodeBsdfGlossy'); f=nt.nodes.new('ShaderNodeFresnel'); f.inputs[0].default_value=1.25; g.inputs['Roughness'].default_value=.0; nt.links.new(f.outputs[0],mx.inputs[0]); nt.links.new(t.outputs[0],mx.inputs[1]); nt.links.new(g.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0]); M['gl']=c
def mesh(m,v,f,bev=0,seg=4,smooth=False,sub=0):
    me=bpy.data.meshes.new('m'); me.from_pydata(v,[],f); me.materials.append(M[m]); o=bpy.data.objects.new('o',me); S.collection.objects.link(o)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg
    if sub: b=o.modifiers.new('s','SUBSURF'); b.levels=b.render_levels=sub
    if smooth or bev: 
        for p in me.polygons: p.use_smooth=smooth
    return o
def box(m,x0,y0,z0,x1,y1,z1,bev=0,seg=4,smooth=False):
    return mesh(m,[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)],[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],bev,seg,smooth)
def cyl(m,x,y,z0,z1,r,r2=None,n=48,bev=0):
    r2=r if r2 is None else r2; v=[(x+r*math.cos(i*2*math.pi/n),y+r*math.sin(i*2*math.pi/n),z0) for i in range(n)]+[(x+r2*math.cos(i*2*math.pi/n),y+r2*math.sin(i*2*math.pi/n),z1) for i in range(n)]
    return mesh(m,v,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))],bev,3)
def cushion(m,x,y,z,w,h,t,rz=0,rx=0):
    o=box(m,-w/2,-t/2,-h/2,w/2,t/2,h/2); b=o.modifiers.new('s','SUBSURF'); b.levels=b.render_levels=3
    at=o.data.attributes.new('crease_edge','FLOAT','EDGE')
    for i,e in enumerate(o.data.edges): at.data[i].value=.62
    for v in o.data.vertices: v.co.y*=1.15
    for p in o.data.polygons: p.use_smooth=True
    o.data.shape_keys if False else None
    for e in o.data.edges: pass
    o.location=(x,y,z); o.rotation_euler=(rx,0,rz)
# room  x -3.8..3.8, y 0 (জানালা) .. -7
BK=-7.5 if not SPOTX else -12.2
box('floor',-3.8,BK,-.1,3.8,0,0); box('ceil',-3.8,BK,2.95,3.8,0,3.05); box('wall',-3.95,BK,0,-3.8,0,3); box('wall',3.8,BK,0,3.95,0,3); box('wall',-3.95,BK-.15,0,3.95,BK,3)
box('ceil',-3.8,-.5,2.72,3.8,-.05,2.95); box('strip',-3.5,-.52,2.76,3.5,-.505,2.80)
for x in (-3.8,-1.9,0,1.9,3.8): box('black',x-.03,-.04,0,x+.03,.04,2.72)
box('black',-3.8,-.04,0,3.8,.04,.05); box('gl',-3.8,-.005,.05,3.8,.005,2.72)
# balcony
box('tile',-4.2,.05,-.12,4.2,2.0,-.02); box('gl',-4.1,1.92,0,4.1,1.93,1.05); box('black',-4.15,1.90,1.05,4.15,1.95,1.10); box('ceil',-4.2,.05,2.75,4.2,2.0,2.9)
def leaves(x,y,z,r,n,s,up=1.0):
    v=[];f=[]
    for _ in range(n):
        t=random.random()*6.28; e=random.uniform(-.2,1.3); L=s*random.uniform(.7,1.3); p=Vector((x+random.gauss(0,r*.35),y+random.gauss(0,r*.35),z+random.uniform(0,r)*up)); d=Vector((math.cos(t)*math.cos(e),math.sin(t)*math.cos(e),math.sin(e)))*L; w=Vector((-math.sin(t),math.cos(t),0))*L*.24; k=len(v); dr=Vector((0,0,-L*.22))
        v+=[tuple(p),tuple(p+d*.5+w),tuple(p+d+dr),tuple(p+d*.5-w)]; f.append((k,k+1,k+2,k+3))
    mesh('leaf',v,f)
for x in (-3.5,-2.6,2.4,3.3): cyl('pot',x,1.45,0,.45,.2,.27); leaves(x,1.45,.5,.55,170,.42)
# skyline
rr=random.Random(3)
for i in range(46):
    x=rr.uniform(-75,75); y=rr.uniform(24,95); w=rr.uniform(6,10); h=rr.uniform(-6,7)-24+24; base=-22; top=rr.uniform(-9,6) if y>45 else rr.uniform(-14,-3)
    box(rr.choice(['b1','b2','b3']),x,y,base,x+w,y+w,top)
    for z in range(int(base)+2,int(top)-1,3):
        for q in range(int(w//2)):
            box('lit' if rr.random()<.42 else 'win',x+.5+q*2,y-.05,z,x+1.6+q*2,y,z+1.5)
# left wood slat wall + bench
box('wood',-3.8,-6.6,0,-3.74,-.7,2.95)
for i in range(74): box('wood',-3.74,-6.6+i*.08,.42,-3.70,-6.56+i*.08,2.95)
box('marble',-3.8,-6.6,.0,-3.35,-.9,.42,.01); box('strip',-3.73,-6.5,.425,-3.69,-1,.435)
for i,(y,w,h,m) in enumerate(((-2.0,.9,1.2,'paper'),)): 
    box('brass',-3.70,y-w/2-.02,1.2,-3.67,y+w/2+.02,1.2+h+.04); box('paper',-3.668,y-w/2,1.22,-3.66,y+w/2,1.22+h)
    # বিমূর্ত ছবি: নিজের আঁকা কয়েকটি আকার
    v=[(-3.655,y+.28*math.cos(t*.1),1.95+.28*math.sin(t*.1)) for t in range(63)]; mesh('cush',v,[tuple(range(63))]); box('sofa',-3.657,y-.36,1.36,-3.652,y+.22,1.72); box('book',-3.654,y-.05,1.32,-3.650,y+.38,1.5)
for y,h in ((-4.2,.35),(-4.45,.24)): cyl('pot' if h>.3 else 'brass',-3.55,y,.42,.42+h,.07,.10)
for k in range(5): box(['book','book2','book3'][k%3],-3.70,-5.6,.43+k*.04,-3.42,-5.25-.02*k,.465+k*.04)
# right shelf with lit niches
box('wood',3.35,-6.4,0,3.8,-1.1,2.95)
for r in range(4):
    for q in range(4):
        y0=-6.2+q*1.27; z0=.35+r*.64
        box('wall',3.30,y0,z0,3.345,y0+1.12,z0+.52); box('strip',3.29,y0+.03,z0+.50,3.30,y0+1.09,z0+.515)
        x=random.random(); y=y0+.12
        if (r+q)%3: 
            while y<y0+.75: 
                w=random.uniform(.03,.055); h=random.uniform(.26,.40); box(random.choice(['book','book2','book3','paper']),3.13,y,z0,3.30,y+w,z0+h); y+=w+.004
        else: cyl('brass' if q%2 else 'pot',3.2,y0+.5,z0,z0+.3,.09,.05)
        box('wood',3.10,y0-.08,z0-.03,3.36,y0+1.2,z0)
# rug
box('rug',-2.2,-5.2,0,2.0,-1.5,.02,.008)
# sofa  back to right, faces left? সোফা জানালার সমান্তরাল নয়: L আকার
def sofa():
    box('sofa',.55,-5.0,.12,1.85,-1.5,.42,.05); box('sofa',1.55,-5.0,.3,1.95,-1.5,.86,.09)
    for i in range(3): box('sofa',.55,-4.95+i*1.15,.40,1.6,-3.83+i*1.15,.58,.07)
    for i in range(3): box('sofa',1.35,-4.93+i*1.15,.56,1.66,-3.85+i*1.15,.98,.10)
    box('sofa',.55,-1.62,.12,1.95,-1.3,.66,.07)
    for y in (-4.9,-1.45):
        for x in (.65,1.8): cyl('brass',x,y,0,.13,.02)
sofa()
cushion('cush',1.25,-4.45,.80,.46,.44,.13,1.35,-.25); cushion('cush2',1.22,-3.95,.79,.44,.42,.13,1.75,-.2); cushion('cush',1.25,-1.95,.80,.46,.44,.13,1.75,-.25); cushion('cush2',1.2,-2.4,.78,.42,.40,.13,1.4,-.2)
# lounge chair left
def chair(x,y,rz):
    L=[box('cush2',-.36,-.34,.34,.36,.36,.48,.06),box('cush2',-.36,.26,.40,.36,.42,.92,.07),box('wood',-.42,-.36,.28,-.37,.42,.62,.02),box('wood',.37,-.36,.28,.42,.42,.62,.02)]+[cyl('wood',i,j,0,.3,.018) for i in(-.38,.38) for j in(-.32,.38)]
    for o in L:
        o.rotation_euler=(0,0,rz); o.location=(x,y,0)
chair(-2.0,-2.2,.9); chair(-2.25,-4.1,1.9)
# coffee tables
cyl('marble',-.55,-3.3,.36,.40,.62,.62,72,.008); cyl('brass',-.55,-3.3,0,.36,.05); cyl('brass',-.55,-3.3,0,.02,.32)
cyl('marble',.02,-2.55,.26,.295,.34,.34,64,.008); cyl('brass',.02,-2.55,0,.26,.035); cyl('brass',.02,-2.55,0,.02,.2)
box('book3',-.85,-3.35,.40,-.55,-3.12,.43); box('book2',-.83,-3.33,.43,-.57,-3.14,.455); cyl('pot',-.35,-3.45,.40,.58,.06,.08); leaves(-.35,-3.45,.58,.2,50,.2); cyl('brass',.05,-2.55,.295,.36,.04)
# floor lamp & pendant
cyl('brass',2.35,-1.2,0,.03,.17); cyl('brass',2.35,-1.2,0,1.6,.012); cyl('lamp',2.35,-1.2,1.55,1.88,.21,.15)
for x,y,z in ((-.75,-3.4,2.05),(-.35,-3.1,2.25),(-.55,-3.6,1.85)): cyl('black',x,y,z+.15,2.95,.004); bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,radius=.095,location=(x,y,z)); o=bpy.context.object; o.data.materials.append(M['lamp']); bpy.ops.object.shade_smooth(); cyl('brass',x,y,z+.08,z+.16,.03)
cyl('pot',-3.05,-.75,0,.55,.22,.27); leaves(-3.05,-.75,.6,1.25,230,.55,1)
# curtains
for x0,x1 in ((-3.78,-3.0),(3.0,3.78)):
    v=[];n=90
    for i in range(n+1): x=x0+(x1-x0)*i/n; y=-.24+.055*math.sin(i*.75)+.02*math.sin(i*.31); v+=[(x,y,.01),(x,y*1.0,2.72)]
    mesh('cur',v,[(2*i,2*i+2,2*i+3,2*i+1) for i in range(n)],smooth=True)
if SPOTX:
    box('win',-300,3,-24,300,400,-22)
    # খাবার জায়গা
    box('wood',-1.15,-9.3,.72,1.15,-7.9,.77,.012); [box('black',x-.03,y-.03,0,x+.03,y+.03,.72) for x in(-1.0,1.0) for y in(-9.15,-8.05)]
    def dch(x,y,rz):
        L=[box('cush2',-.23,-.23,.43,.23,.23,.49,.03),box('cush2',-.23,.19,.5,.23,.24,.92,.03)]+[cyl('wood',i,j,0,.44,.016) for i in(-.2,.2) for j in(-.2,.2)]
        for o in L: o.rotation_euler=(0,0,rz); o.location=(x,y,0)
    for x in(-.65,.05,.75): dch(x,-7.62,0); dch(x,-9.58,math.pi)
    cyl('pot',0,-8.6,.77,1.0,.07,.1); leaves(0,-8.6,1.0,.3,80,.28)
    for x in(-.6,.6): cyl('brass',x,-8.6,1.62,1.95,.19,.05); cyl('lamp',x,-8.6,1.615,1.63,.16); cyl('black',x,-8.6,1.95,2.95,.004)
    for x in(-.55,.05,.65):
        for y in(-8.2,-9.0): cyl('paper',x,y,.77,.785,.13)
    # রান্নাঘর: পেছনের দেয়ালে
    box('sofa',-3.8,-12.2,.1,3.8,-11.6,.88); box('marble',-3.8,-12.2,.88,3.8,-11.56,.92,.006); box('marble',-3.8,-12.2,.92,3.8,-12.17,1.5)
    box('wood',-3.8,-12.2,1.5,3.8,-11.85,2.6); box('strip',-3.7,-11.88,1.485,3.7,-11.87,1.498)
    for i in range(12): box('black',-3.8+i*.6333-.004,-11.849,1.5,-3.8+i*.6333+.004,-11.845,2.6); box('black',-3.8+i*.6333-.004,-11.599,.1,-3.8+i*.6333+.004,-11.595,.88); box('brass',-3.6+i*.6333,-11.58,.78,-3.36+i*.6333,-11.565,.795)
    box('black',.9,-12.0,.921,1.55,-11.68,.928); box('black',-1.7,-12.05,.90,-1.0,-11.68,.921); cyl('brass',-1.35,-12.1,.92,1.25,.012); box('brass',-1.36,-12.1,1.24,-1.34,-11.9,1.26)
    for k,(x,m) in enumerate(((2.3,'pot'),(2.5,'brass'),(-2.6,'pot'))): cyl(m,x,-11.95,.92,1.12+.05*k,.05)
    # বাঁ দেয়ালে দরজা, ডানে ছবি
    box('wood',-3.8,-9.2,0,-3.75,-8.2,2.2); box('black',-3.755,-9.24,0,-3.74,-9.2,2.24); box('black',-3.755,-8.2,0,-3.74,-8.16,2.24); box('black',-3.755,-9.24,2.2,-3.74,-8.16,2.24); cyl('brass',-3.7,-8.32,1.0,1.02,.03)
    for y,m1,m2 in((-8.0,'cush','sofa'),(-9.6,'book2','cush2')): box('brass',3.76,y-.42,1.15,3.80,y+.42,2.25); box('paper',3.75,y-.40,1.17,3.76,y+.40,2.23); box(m1,3.745,y-.25,1.3,3.75,y+.1,1.8); box(m2,3.742,y-.1,1.55,3.747,y+.28,2.05)
    if NIGHT:
        for x in(-2.4,0,2.4):
            for y in(-8.0,-10.6): l=bpy.data.lights.new('d2','SPOT'); l.energy=38; l.color=(1,.72,.45); l.spot_size=1.5; l.spot_blend=.9; l.shadow_soft_size=.05; o=bpy.data.objects.new('d2',l); o.location=(x,y,2.93); S.collection.objects.link(o)
# downlights
if NIGHT:
    for x in (-2.4,0,2.4):
        for y in (-1.4,-3.6,-5.8):
            l=bpy.data.lights.new('d','SPOT'); l.energy=38; l.color=(1,.72,.45); l.spot_size=1.5; l.spot_blend=.9; l.shadow_soft_size=.05; o=bpy.data.objects.new('d',l); o.location=(x,y,2.93); S.collection.objects.link(o)
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes['Background']; tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); rp=nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs[2],rp.inputs[0])
R=[(0,(.62,.30,.20)),(.06,(.50,.32,.30)),(.2,(.16,.22,.33)),(.6,(.03,.07,.14)),(1,(.01,.03,.07))] if NIGHT else [(0,(1,.90,.76)),(.1,(.86,.88,.88)),(.35,(.48,.68,.88)),(1,(.18,.40,.75))]
e=rp.color_ramp.elements
while len(e)<len(R): e.new(.5)
for q,(p,cc) in zip(e,R): q.position=p; q.color=(*cc,1)
nt.links.new(rp.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.55 if NIGHT else .95
if not NIGHT:
    l=bpy.data.lights.new('s','SUN'); l.energy=7; l.color=(1,.80,.56); l.angle=.01; o=bpy.data.objects.new('s',l); o.rotation_euler=(math.radians(-70),0,math.radians(-32)); S.collection.objects.link(o)
l=bpy.data.lights.new('p','AREA'); l.shape='RECTANGLE'; l.size=7; l.size_y=2.4; l.energy=20 if NIGHT else 330; l.color=(.5,.6,.9) if NIGHT else (1,.95,.88); o=bpy.data.objects.new('p',l); o.location=(0,.3,1.5); o.rotation_euler=(math.radians(-90),0,0); o.visible_camera=False; o.visible_glossy=False; S.collection.objects.link(o)
c=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',c); S.collection.objects.link(cam); S.camera=cam; cam.location=(-.9,-7.2,1.42); cam.rotation_euler=(math.radians(90),0,math.radians(-7)); c.lens=21; c.sensor_width=36; c.shift_y=-.02; c.clip_start=.05
if SPOTX:
    P={'living':(-.9,-5.3,1.5),'dining':(-1.9,-10.2,1.5),'balcony':(-1.1,1.0,1.5)}[SPOTX]
    cam.location=P; cam.rotation_euler=(math.radians(90),0,0); c.type='PANO'; c.shift_y=0
    try: c.panorama_type='EQUIRECTANGULAR'
    except Exception: c.cycles.panorama_type='EQUIRECTANGULAR'
C=S.cycles; C.samples=SPP; C.use_denoising=True; C.use_adaptive_sampling=True; C.adaptive_threshold=.03; C.max_bounces=8; C.diffuse_bounces=5; C.transparent_max_bounces=12; C.sample_clamp_indirect=4; C.caustics_reflective=False; C.caustics_refractive=False
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=.6 if NIGHT else .45
S.render.resolution_x=W; S.render.resolution_y=H; S.render.image_settings.file_format='PNG'; S.render.filepath=OUT; bpy.ops.render.render(write_still=True)
