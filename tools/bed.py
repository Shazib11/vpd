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
M=dict(wall=mat('wall',(.72,.70,.65),.8),ceil=mat('ceil',(.82,.81,.78),.9),floor=mat('floor',(.40,.24,.13),.3,tex='wood',sc=(8,.8,1),c2=(.50,.31,.17),bump=.08),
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

# শোবার ঘর: x -2.4..2.4, জানালা ডানে (x=2.4), খাট পেছনের দেয়ালে (y=0)
box('floor',-2.4,-4.6,-.1,2.4,0,0); box('ceil',-2.4,-4.6,2.85,2.4,0,2.95); box('wall',-2.4,0,0,2.4,.12,2.85); box('wall',-2.52,-4.6,0,-2.4,0,2.85); box('wall',-2.4,-4.72,0,2.4,-4.6,2.85)
box('wall',2.4,-4.6,0,2.52,-3.7,2.85); box('wall',2.4,-.6,0,2.52,.0,2.85); box('wall',2.4,-3.7,2.6,2.52,-.6,2.85)
for y in(-3.7,-2.15,-.6): box('black',2.42,y-.03,0,2.50,y+.03,2.6)
box('black',2.42,-3.7,2.56,2.5,-.6,2.6); box('gl',2.455,-3.7,.03,2.465,-.6,2.57)
box('tile',2.55,-4.4,-.12,3.9,.2,-.02); box('gl',3.85,-4.4,0,3.86,.2,1.05); box('black',3.83,-4.4,1.05,3.88,.2,1.1)
def leaves(x,y,z,r,n,s,up=1.0):
    v=[];f=[]
    for _ in range(n):
        t=random.random()*6.28; e=random.uniform(-.2,1.3); L=s*random.uniform(.7,1.3); p=Vector((x+random.gauss(0,r*.35),y+random.gauss(0,r*.35),z+random.uniform(0,r)*up)); d=Vector((math.cos(t)*math.cos(e),math.sin(t)*math.cos(e),math.sin(e)))*L; w=Vector((-math.sin(t),math.cos(t),0))*L*.24; k=len(v); dr=Vector((0,0,-L*.22))
        v+=[tuple(p),tuple(p+d*.5+w),tuple(p+d+dr),tuple(p+d*.5-w)]; f.append((k,k+1,k+2,k+3))
    mesh('leaf',v,f)

for y in(-3.9,-.4): cyl('pot',3.4,y,0,.42,.19,.25); leaves(3.4,y,.45,.55,150,.4)
rr=random.Random(3)
for i in range(46):
    y=rr.uniform(-75,75); x=rr.uniform(24,95); w=rr.uniform(6,10); base=-22; top=rr.uniform(-9,6) if x>45 else rr.uniform(-14,-3)
    box(rr.choice(['b1','b2','b3']),x,y,base,x+w,y+w,top)
    for z in range(int(base)+2,int(top)-1,3):
        for q in range(int(w//2)): box('lit' if rr.random()<.42 else 'win',x-.05,y+.5+q*2,z,x,y+1.6+q*2,z+1.5)
# মাথার দিকের কাঠের প্যানেল
box('wood',-2.0,-.05,0,1.75,0,1.35,.006)
for i in range(31): box('wood',-2.0+i*.125,-.075,0,-1.9+i*.125,-.05,1.35)
box('strip',-2.0,-.045,1.352,1.75,-.02,1.362)
# খাট
box('wood',-1.1,-2.15,.08,.85,-.08,.30,.015); box('cush2',-1.05,-2.1,.28,.80,-.1,.55,.07,5,True)
def quilt():
    n=60;m=40;v=[];f=[]
    for i in range(n+1):
        for j in range(m+1):
            x=-1.12+2.0*i/n; y=-2.18+1.45*j/m; d=max(0,abs(x+.125)-.93); z=.60+.012*math.sin(x*9+y*4)+.010*math.sin(y*13-x*5)+.006*math.sin(x*23)
            if x<-1.05 or x>.80: z=.60-.30*min(1,(abs(x+.125)-.925)/.075)
            if y<-2.10: z=min(z,.60-.30*min(1,(-2.10-y)/.08))
            v.append((x,y,z))
    for i in range(n):
        for j in range(m): a_=i*(m+1)+j; f.append((a_,a_+m+1,a_+m+2,a_+1))
    mesh('sofa',v,f,smooth=True)
quilt(); box('paper',-1.13,-.95,.575,.88,-.70,.625,.02,4,True)
for x,m in((-.62,'paper'),(.36,'paper')): cushion(m,x,-.30,.80,.72,.44,.18,0,-.42)
for x,m in((-.62,'cush'),(.36,'cush')): cushion(m,x,-.50,.78,.46,.40,.14,0,-.5)
cushion('cush2',-.13,-.62,.74,.5,.28,.13,0,-.5)
for x in(-1.62,1.32):
    box('wood',x-.27,-.50,.18,x+.27,-.08,.52,.01); box('black',x-.26,-.505,.345,x+.26,-.5,.35); cyl('brass',x,-.28,.52,.55,.08); cyl('brass',x,-.28,.52,.78,.012); cyl('lamp',x,-.28,.76,1.0,.15,.11)
box('book',1.18,-.42,.52,1.38,-.28,.55); box('book3',1.20,-.41,.55,1.37,-.29,.575)
# ছবি
for x,m1,m2 in((-.65,'cush','book3'),(.40,'book2','cush')): box('brass',x-.36,-.03,1.60,x+.36,0,2.42); box('paper',x-.34,-.035,1.62,x+.34,-.03,2.40); mesh(m1,[(x+.17*math.cos(t*.1),-.037,2.08+.17*math.sin(t*.1)) for t in range(63)],[tuple(range(63))]); box(m2,x-.24,-.039,1.72,x+.10,-.036,1.92)
box('rug',-1.75,-2.75,0,1.55,-1.2,.02,.008)

# আলমারি ও আয়না, টেবিল
for i in range(4): box('wood',-2.4,-4.55+i*.62,.06,-1.82,-3.945+i*.62,2.7,.006); box('brass',-1.815,-4.03+i*.62,1.0,-1.80,-4.015+i*.62,1.5)
box('wood',-1.2,-4.6,.72,.9,-4.12,.77,.008); box('black',-1.15,-4.55,0,-1.11,-4.16,.72); box('black',.82,-4.55,0,.86,-4.16,.72)
mir=mat('mir',(.9,.9,.9),.02,1); M['mir']=mir; cylm=[(-.15+.42*math.cos(t*2*math.pi/64),-4.592,1.55+.42*math.sin(t*2*math.pi/64)) for t in range(64)]; mesh('mir',cylm,[tuple(range(63,-1,-1))]); mesh('brass',[(-.15+.445*math.cos(t*2*math.pi/64),-4.597,1.55+.445*math.sin(t*2*math.pi/64)) for t in range(64)],[tuple(range(63,-1,-1))])
cyl('pot',.55,-4.35,.77,1.0,.05,.08); leaves(.55,-4.35,1.0,.25,60,.25); [box(['book','book2','book3'][q%3],-1.0,-4.45,.77+q*.035,-.75,-4.25,.80+q*.035) for q in range(3)]
def ch(x,y,rz):
    L=[box('cush2',-.24,-.24,.42,.24,.24,.50,.04),box('cush2',-.24,.18,.5,.24,.25,.88,.04)]+[cyl('brass',i,j,0,.43,.014) for i in(-.2,.2) for j in(-.2,.2)]
    for o in L: o.rotation_euler=(0,0,rz); o.location=(x,y,0)
ch(-.15,-3.75,0) if SPOTX=='pano' else None
for y0,y1 in((-4.2,-3.45),(-.85,-.12)):
    v=[];n=80
    for i in range(n+1): y=y0+(y1-y0)*i/n; x=2.22-.05*math.sin(i*.8)-.02*math.sin(i*.33); v+=[(x,y,.01),(x,y,2.62)]
    mesh('cur',v,[(2*i,2*i+2,2*i+3,2*i+1) for i in range(n)],smooth=True)
box('ceil',2.0,-4.6,2.66,2.4,0,2.85); box('strip',1.985,-4.4,2.70,2.0,-.2,2.74)
if NIGHT:
    for x in(-1.3,1.0):
        for y in(-1.4,-3.4): l=bpy.data.lights.new('d','SPOT'); l.energy=26; l.color=(1,.72,.45); l.spot_size=1.5; l.spot_blend=.9; l.shadow_soft_size=.05; o=bpy.data.objects.new('d',l); o.location=(x,y,2.83); S.collection.objects.link(o)
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes['Background']; tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); rp=nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs[2],rp.inputs[0])
R=[(0,(.62,.30,.20)),(.06,(.50,.32,.30)),(.2,(.16,.22,.33)),(.6,(.03,.07,.14)),(1,(.01,.03,.07))] if NIGHT else [(0,(1,.90,.76)),(.1,(.86,.88,.88)),(.35,(.48,.68,.88)),(1,(.18,.40,.75))]
e=rp.color_ramp.elements
while len(e)<len(R): e.new(.5)
for q,(p,cc) in zip(e,R): q.position=p; q.color=(*cc,1)
nt.links.new(rp.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.55 if NIGHT else .95
if not NIGHT:
    l=bpy.data.lights.new('s','SUN'); l.energy=7; l.color=(1,.80,.56); l.angle=.01; o=bpy.data.objects.new('s',l); o.rotation_euler=(0,math.radians(62),math.radians(18)); S.collection.objects.link(o)
l=bpy.data.lights.new('p','AREA'); l.shape='RECTANGLE'; l.size=2.4; l.size_y=3; l.energy=20 if NIGHT else 150; l.color=(.5,.6,.9) if NIGHT else (1,.95,.88); o=bpy.data.objects.new('p',l); o.location=(2.7,-2.15,1.4); o.rotation_euler=(0,math.radians(90),0); o.visible_camera=False; o.visible_glossy=False; S.collection.objects.link(o)
c=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',c); S.collection.objects.link(cam); S.camera=cam; cam.location=(-.55,-4.5,1.5); cam.rotation_euler=(math.radians(84),0,math.radians(-6)); c.lens=17; c.sensor_width=36; c.shift_y=-.02; c.clip_start=.05
if SPOTX=='pano':
    P=(.15,-3.05,1.5)
    cam.location=P; cam.rotation_euler=(math.radians(90),0,0); c.type='PANO'; c.shift_y=0
    try: c.panorama_type='EQUIRECTANGULAR'
    except Exception: c.cycles.panorama_type='EQUIRECTANGULAR'
C=S.cycles; C.samples=SPP; C.use_denoising=True; C.use_adaptive_sampling=True; C.adaptive_threshold=.03; C.max_bounces=8; C.diffuse_bounces=5; C.transparent_max_bounces=12; C.sample_clamp_indirect=4; C.caustics_reflective=False; C.caustics_refractive=False
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.view_settings.exposure=.6 if NIGHT else .3
if SPOTX.startswith('id'):  # রং বদলানোর ছাঁচ: দেয়াল লাল, মেঝে সবুজ, কাঠ নীল, চাদর হলুদ
    for n,m_ in M.items():
        q={'wall':(1,0,0),'floor':(0,1,0),'wood':(0,0,1),'sofa':(1,1,0)}.get(n)
        if n in('gl',): continue
        nt=m_.node_tree; nt.nodes.clear(); o_=nt.nodes.new('ShaderNodeOutputMaterial'); em=nt.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value=(*(q or (0,0,0)),1); nt.links.new(em.outputs[0],o_.inputs[0])
    C.samples=24; C.use_denoising=False; C.max_bounces=2; bg.inputs[1].default_value=0; S.view_settings.view_transform='Raw'; S.view_settings.look='None'; S.view_settings.exposure=0
S.render.resolution_x=W; S.render.resolution_y=H; S.render.image_settings.file_format='PNG'; S.render.filepath=OUT; bpy.ops.render.render(write_still=True)
