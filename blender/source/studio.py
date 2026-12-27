import bpy,os,math,sys,random
from mathutils import Vector,Euler
from math import sin,cos,pi,sqrt
B=bpy; O=B.ops
O.wm.read_factory_settings(use_empty=True)
s=B.context.scene
out=os.path.abspath('build');os.makedirs(out,exist_ok=True)
s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=18;s.cycles.use_denoising=False;s.cycles.max_bounces=5;s.cycles.diffuse_bounces=2;s.cycles.glossy_bounces=3
s.cycles.sample_clamp_indirect=3;s.cycles.adaptive_threshold=.018;s.render.film_transparent=True;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
s.world=B.data.worlds.new('Cool gallery');s.world.use_nodes=True
s.world.node_tree.nodes['Background'].inputs[0].default_value=(.4,.55,.62,1)
s.world.node_tree.nodes['Background'].inputs[1].default_value=.46
s.render.resolution_percentage=100
def color(h):
 c=[int(h[i:i+2],16)/255 for i in range(0,6,2)]
 return tuple(((x+.055)/1.055)**2.4 if x>.04045 else x/12.92 for x in c)+(1,)
def mat(n,h,m=.1,r=.32,glow=0):
 a=B.data.materials.new(n);a.diffuse_color=color(h);a.use_nodes=True;p=a.node_tree.nodes.get('Principled BSDF')
 for k,v in [('Base Color',color(h)),('Metallic',m),('Roughness',r),('Coat Weight',.24),('Coat Roughness',.22),('Emission Color',color(h)),('Emission Strength',glow)]:p.inputs[k].default_value=v
 return a
gold=mat('Champagne gold','edb96a',.85,.23);pale=mat('Cut brass','ffe8af',.8,.19);brz=mat('Burnished inset','9c6326',.82,.27)
em=mat('Bengal green • enamel','005742',.55,.25);deep=mat('Malachite','013a34',.55,.3);dk=mat('Midnight metal','052229',.72,.26);side=mat('Deep jade','00453c',.75,.28)
mint=mat('Jade accent','11ce98',.44,.24);led=mat('Light guide','43ffcc',.32,.23,2.3);ivory=mat('Glazed ivory','f8fbef',.25,.23);steel=mat('Sterling silver','d1e3e3',.85,.21);red=mat('Sun disc • carmine','ef143b',.32,.21,.09);ruby=mat('Cherry rim','98031f',.42,.26)
A=None;main=None;sets={}
def group(n):
 global A,main
 A=B.data.collections.new(n);s.collection.children.link(A);sets[n]=A;main=None
def obj(n,d,parent=None):
 o=B.data.objects.new(n,d);A.objects.link(o)
 if parent:o.parent=parent
 return o
def finish(o,M,w=0,smooth=False):
 o.data.materials.append(M)
 if smooth:
  for p in o.data.polygons:p.use_smooth=True
 if w:
  a=o.modifiers.new('Soft machined edges','BEVEL');a.width=w;a.segments=4;a.limit_method='ANGLE';a.harden_normals=True
  b=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');b.keep_sharp=True
 return o
def mesh(n,v,f,M,w=0,P=None,sm=False):
 d=B.data.meshes.new(n);d.from_pydata(v,[],f);d.update()
 return finish(obj(n,d,P or main),M,w,sm)
def poly(n,pts,y,t,M,w=0,P=None):
 if sum(a*d-b*c for (a,b),(c,d) in zip(pts,pts[1:]+pts[:1]))<0:pts=list(reversed(pts))
 l=len(pts)
 v=[(x,y+dy,z) for dy in [-t/2,t/2] for x,z in pts];f=[tuple(range(l)),tuple(reversed(range(l,2*l)))]+[(i,l+i,l+(i+1)%l,(i+1)%l) for i in range(l)]
 return mesh(n,v,f,M,w,P)
def tube(n,pts,r,M,closed=False,P=None):
 d=B.data.curves.new(n,'CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=3;d.use_fill_caps=True
 k=d.splines.new('POLY');k.points.add(len(pts)-1)
 for a,p in zip(k.points,pts):a.co=(*p,1)
 k.use_cyclic_u=closed;d.materials.append(M)
 return obj(n,d,P or main)
def cyl(n,xyz,r,h,M,w=.015,front=False,P=None,N=96):
 pts=[(r*cos(2*pi*i/N),r*sin(2*pi*i/N)) for i in range(N)]
 o=poly(n,pts,0,h,M,w,P);o.location=xyz
 if not front:o.rotation_euler.x=pi/2
 return o
def sph(n,xyz,sc,M,P=None):
 u=24;v=14
 vs=[(cos(2*pi*i/u)*sin(pi*j/v)*sc[0],sin(2*pi*i/u)*sin(pi*j/v)*sc[1],cos(pi*j/v)*sc[2]) for j in range(v+1) for i in range(u)]
 fs=[(j*u+i,j*u+(i+1)%u,(j+1)*u+(i+1)%u,(j+1)*u+i) for j in range(v) for i in range(u)]
 o=mesh(n,vs,[tuple(reversed(t)) for t in fs],M,0,P,True);o.location=xyz;return o
def ring(n,x,y,z,r,b,M,front=False,P=None):
 return tube(n,[(x+r*cos(i*pi/64),y+(0 if front else r*sin(i*pi/64)),z+(r*sin(i*pi/64) if front else 0)) for i in range(128)],b,M,True,P)
def crest(k):
 a=[(0,1.92)]
 def add(p,q,r,count=22):
  x=a[-1]
  for j in range(1,count+1):
   t=j/count;u=1-t
   a.append(tuple(x[i]*u**3+3*p[i]*t*u*u+3*q[i]*t*t*u+r[i]*t**3 for i in range(2)))
 add((.45,1.68),(1.12,1.57),(1.72,1.5))
 add((1.69,-.12),(1.91,-1.03),(0,-2.03),48)
 return [(x*k,z*k) for x,z in a+[(-x,z)for x,z in a[-2:0:-1]]]
def star(x,z,r,Y=-.49,M=pale):
 pts=[(x+r*(1 if i%2==0 else .462)*sin(i*pi/5),z+r*(1 if i%2==0 else .462)*cos(i*pi/5)) for i in range(10)]
 return poly('Five-point star',pts,Y,.069,M,.012)
group('01 • Guardian')
# low presentation plinth and radial etched scale
for k,(r,z,h,m) in enumerate([(2.57,.02,.22,dk),(2.48,.14,.065,gold),(2.41,.22,.15,side),(2.33,.31,.06,dk),(2.23,.395,.13,deep),(2.03,.465,.035,dk),(1.63,.485,.034,side)]):
 cyl('Turned platform %02d'%k,(0,0,z),r,h,m,min(.035,h*.42),N=192)
for r,z,b,M in [(2.48,.115,.018,pale),(2.40,.225,.018,led),(2.21,.434,.023,gold),(2.05,.463,.013,pale),(1.62,.5,.011,mint),(1.53,.504,.014,led),(1.43,.504,.007,mint),(1.22,.504,.006,gold),(.97,.504,.005,mint)]:
 ring('Inlaid ring',0,0,z,r,b,M)
for j in range(120):
 a=j*pi/60;r=1.79 if j%5==0 else 1.878
 tube('Etched index',[(t*sin(a),t*cos(a),.487) for t in (r,1.96)],.009 if j%5==0 else .005,gold if j%5==0 else steel)
main=obj('Crest • turn here',None);main.location=(0,0,2.955);main.rotation_euler=(-.215,.04,-.40)
for name,k,y,h,M,w in [('Rear casing',1,.028,.44,dk,.082),('Rear bevel',1.002,.126,.072,gold,.022),('Outer rail',1.011,-.166,.126,gold,.042),('Polished edge',.985,-.242,.05,pale,.019),('Inner wall',.961,-.270,.09,brz,.02),('Raised band',.95,-.286,.102,deep,.026),('Inner border',.887,-.342,.045,gold,.014),('Jade face',.869,-.367,.052,em,.014)]:
 poly(name,crest(k),y,h,M,w)
for k,y,M,r in [(.989,-.261,pale,.014),(.93,-.34,gold,.009),(.902,-.34,mint,.006),(.873,-.395,pale,.012),(.835,-.395,gold,.006)]:
 tube('Engraved line',[(x,y,z) for x,z in crest(k)],r,M,True)
for j in range(96):
 a=2*pi*j/96
 r=1.03 if j%3 else 1.12
 tube('Sunburst',[ (sin(a)*v,-.396,.22+cos(a)*v) for v in (.65,r)],.0038,side)
for x,z in [(-1.57,1.335),(1.57,1.335),(0,-1.831),(0,1.7),(-1.48,-.34),(1.48,-.34)]:
 sph('Gold stud',(x,-.353,z),(.042,.024,.042),pale)
for r,y,t,M in [(.625,-.412,.034,brz),(.611,-.437,.042,pale),(.576,-.464,.047,ruby),(.563,-.49,.05,red)]:cyl('Rising sun',(0,y,.453),r,t,M,.016,True)
for x in [-1,1]:
 for i in range(7):
  a=.90-.173*i;b=.108*i;X=.164+.085*i
  p=[(x*b,a),(x*X,-.57),(x*(b+.022),-.57)]
  poly('Memorial • folded plane',p,-.524+i*.002,.11,ivory if x==-1 else steel,.009)
  poly('Memorial • glint',[(x*b,a),(x*X,-.57),(x*(X+.027),-.57)],-.541,.034,pale,.003)
poly('Memorial • central spire',[(0,.955),(-.115,-.57),(.115,-.57)],-.567,.065,ivory,.009)
for i in range(2):
 x=.83+i*.07;z=-.63-.095*i;poly('Memorial • stair',[(-x,z),(x,z),(x+.05,z-.06),(-x-.05,z-.06)],-.502,.1,pale if i else ivory,.009)
for X in [-1,1]:
 def branch(t):return Vector((X*(.11+1.19*sin(1.59*t)), -1.339+2.155*t**1.38))
 tube('Laurel stem',[(branch(t/50)[0],-.462,branch(t/50)[1]) for t in range(51)],.018,gold)
 for i in range(12):
  for j in [-1,1]:
   t=.07+i*.077
   base=branch(t);D=(branch(t+.02)-base).normalized();N=Vector((-D.y,D.x))
   e=base+D*(.24+.037*sin(3*t))+N*j*.145;v=[(base.x,-.457,base.y)]
   c=(base+e)*.5;R=Vector((-(e-base).y,(e-base).x)).normalized()
   for pt in [c+.057*R,e,c-.057*R]:v.append((pt.x,-.481,pt.y))
   v.append((c.x,-.553,c.y))
   mesh('Chased laurel leaf',v,[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],pale if j==1 else gold)
for a in [-1,0,1]:star(a*.35,1.25-abs(a)*.055,.153 if a==0 else .099)
star(0,-1.105,.137);star(.32,-1.02,.07);star(-.32,-1.02,.07)
# IK-free slow tilt available on crest
for f,a in [(1,-.40),(61,.28),(121,-.40)]:
 main.rotation_euler.z=a;main.keyframe_insert('rotation_euler',frame=f)
s.frame_end=120;s.render.fps=24;s.frame_set(1)
