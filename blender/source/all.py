exec(open('studio.py').read());exec(open('icons3d.py').read());exec(open('camera.py').read())
for id in ['02','03','04','05','06']:
 render(id,864 if id=='02' else 456,864 if id=='02' else 456,4.26 if id=='05' else 3.98,(0,0,2.5),(0,-16,6.6),38 if id=='02' else 27)
for k,C in sets.items():C.hide_render=C.hide_viewport=k[:2] in ['02','03','04','05','06']
cam.location=(0,-16,6.25);aim(cam,(0,0,2.225));d.ortho_scale=6.31;s.render.resolution_x=1296;s.render.resolution_y=1200;s.cycles.samples=72;s.render.filepath='//frames/crest-'
B.context.preferences.filepaths.save_version=0
O.wm.save_as_mainfile(filepath=os.path.abspath('build/Police_Sheba_Studio.blend'),compress=True)
