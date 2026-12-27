def setup(id,rz=-.42,rx=-.17,ry=0):
 global main
 group(id);main=obj('Object pivot',None);main.location=(0,0,2.5);main.rotation_euler=(rx,ry,rz)
def box(n,x,y,z,w,h,d,r,M,b=.037,P=None):
 a=[]
 for i,(u,v) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
  for k in range(9):
   t=(i+k/8)*pi/2;a.append((u*(w/2-r)+r*cos(t),v*(h/2-r)+r*sin(t)))
 o=poly(n,a,0,d,M,b,P);o.location=(x,y,z);return o
def line(x,y,z,w,h,M):box('Type stroke',x,y,z,w,h,.04,h*.48,M,.009)
def pen(x,y,z):
 p=obj('Fountain pen',None,main);p.location=(x,y,z);p.rotation_euler.y=.61
 for r,z,h,ma in [(.135,.30,1.54,dk),(.145,.95,.16,gold),(.14,.17,.05,pale),(.155,1.09,.21,deep),(.135,1.21,.06,gold),(.13,-.5,.14,gold),(.113,-.69,.28,side),(.112,-.843,.055,pale)]:
  cyl('Pen barrel',(0,0,z),r,h,ma,.016,P=p)
 box('Clip',0,-.142,.79,.066,.63,.055,.025,pale,.015,p)
 poly('Nib',[(0,-1.21),(-.14,-.955),(-.092,-.86),(.092,-.86),(.14,-.955)],0,.075,gold,.013,p)
 tube('Nib split',[(0,-.04,-1.20),(0,-.04,-1.02)],.012,brz,P=p)
setup('02 • General diary',-.44,-.18,-.08)
box('Leather cover',-.17,.21,.03,2.16,2.83,.39,.24,deep,.08)
box('Page block',-.10,.066,.02,2.02,2.72,.36,.19,ivory,.06)
box('Jade front cover',-.17,-.135,.03,2.16,2.83,.19,.24,em,.064)
box('Binding',-1.043,-.222,.03,.215,2.75,.1,.076,deep)
for i in range(5):box('Gold wire',-1.174,-.239,.93-.46*i,.3,.097,.146,.044,pale,.032)
box('Page inset',-.05,-.245,.155,1.44,2.04,.086,.117,ivory,.032)
box('Clip',-.055,-.304,1.066,.83,.30,.14,.105,gold,.035)
for z,w in [(.597,.93),(.323,.78),(.049,.92),(-.22,.55)]:line(-.531+w/2,-.31,z,w,.092,side)
poly('Marker',[(-.66,-1.27),(-.35,-1.27),(-.35,-1.64),(-.51,-1.53),(-.66,-1.64)],-.055,.06,red,.009)
pen(.852,-.74,-.18)
setup('03 • Certificate',.39,-.14,.055)
box('Jade backing',-.01,.16,.02,2.22,2.94,.26,.19,deep,.06)
box('Frame',-.01,-.02,.02,2.17,2.88,.19,.19,gold,.064)
box('White sheet',-.01,-.134,.02,1.98,2.7,.116,.13,ivory)
box('Document title',0,-.211,.821,1.07,.142,.055,.056,em,.02)
for z,w in [(.45,1.44),(.183,1.44),(-.08,.97),(-.67,.52)]:line(-.71+w/2,-.21,z,w,.074,side)
for x in (-.12,.12):
 o=poly('Ribbon',[(-.154,0),(.154,0),(.154,-.91),(0,-.81),(-.154,-.91)],0,.09,red,.02)
 o.location=(.67+x,-.27,-.735);o.rotation_euler.y=-x*2
for i in range(24):
 t=pi*i/12;sph('Seal fluting',(.67+.462*cos(t),-.4,-.625+.462*sin(t)),(.079,.081,.079),gold)
cyl('Seal',(.67,-.415,-.625),.484,.196,gold,.044,True)
cyl('Seal field',(.67,-.536,-.625),.387,.082,em,.027,True)
star(.67,-.625,.295,-.614,pale)
setup('04 • Track',-.52,-.25,.03)
glass=mat('Sea glass','74efd2',.31,.15)
for r,y,t,m in [(1.137,0,.43,deep),(1.097,-.178,.175,gold),(1.017,-.24,.14,em),(.913,-.266,.129,glass)]:
 cyl('Optic',(-.282,y,.361),r,t,m,.042,True)
ring('Lens rim',-.282,-.334,.361,.91,.041,pale,True)
tube('Reflector',[(-.282+.717*cos(t/30),-.339,.361+.717*sin(t/30)) for t in range(51,90)],.049,ivory)
tube('Checked',[(-.707,-.387,.321),(-.382,-.387,.011),(.167,-.387,.626)],.09,deep)
p=obj('Handle',None,main);p.location=(-.282,0,.361);p.rotation_euler.y=-.737
for r,z,h,m in [(.173,-1.26,.42,steel),(.27,-1.49,.18,gold),(.28,-2,.97,em),(.289,-2.45,.15,pale),(.255,-2.547,.119,dk)]:cyl('Grip',(0,0,z),r,h,m,.044,P=p)
setup('05 • Assistance',-.54,-.13,-.13)
for h,z,m in [(.199,.065,deep),(.106,.03,mint),(.049,.24,gold)]:
 tube('Padded headband',[(1.25*cos(t*pi/128),0,1.24*sin(t*pi/128)+z) for t in range(129)],h,m)
for x in [-1,1]:
 box('Hinge',x*1.223,0,-.111,.317,.75,.54,.13,gold,.049)
 for ix,r,h,m in [(1.04,.696,.37,dk),(1.354,.702,.296,em),(1.537,.581,.114,gold),(1.61,.49,.12,deep)]:
  o=cyl('Ear pad',(ix*x,0,-.499),r,h,m,.054);o.rotation_euler=(0,pi/2,0)
tube('Microphone',[(1.4,-.39,-.77),(1.217,-.836,-1.23),(.93,-1.05,-1.34),(.192,-1.36,-1.341)],.065,gold)
box('Microphone capsule',.128,-1.332,-1.341,.68,.31,.41,.136,deep,.06)
setup('06 • Services',-.48,-.265,0)
for x,z,m in [(-.715,.715,em),(.715,.715,gold),(-.715,-.715,mint),(.715,-.715,deep)]:
 a=box('Service module',x,-.24 if m==gold else .07,z,1.243,1.243,.89,.255,m,.114)
 if m==gold:a.rotation_euler.y=.135
