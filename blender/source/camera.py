group('Studio • lighting')
def aim(o,to):o.rotation_euler=(Vector(to)-o.location).to_track_quat('-Z','Y').to_euler()
def light(n,p,energy,col,size,size2,to=(0,0,2.5)):
 d=B.data.lights.new(n,'AREA');d.energy=energy;d.color=col;d.shape='RECTANGLE';d.size=size;d.size_y=size2;o=obj(n,d);o.location=p;aim(o,to)
light('Softbox • key',(-4,-4.5,7),475,(1,.90,.75),4,3)
light('Left rim',(-4,1,4.5),880,(.32,1,.79),2,6)
light('Crown strip',(2,3,7),1150,(1,.84,.51),4,1)
light('White card',(4,-2,4.7),405,(.77,.95,1),1.5,4)
light('Front card',(-1,-6,.8),110,(.8,1,.98),5,.75)
d=B.data.cameras.new('Studio lens');cam=obj('Studio lens',d);s.camera=cam;d.type='ORTHO'
def render(id,w,h,scale,look,eye,samples):
 for k,C in sets.items():C.hide_render=k.split()[0]!=id and not k.startswith('Studio')
 cam.location=eye;aim(cam,look);d.ortho_scale=scale;s.render.resolution_x=w;s.render.resolution_y=h;s.cycles.samples=samples
 s.render.filepath=out+'/'+id+'.png'
 O.render.render(write_still=True)
