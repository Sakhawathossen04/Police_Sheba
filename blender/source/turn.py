exec(open('studio.py').read());exec(open('camera.py').read())
out=os.path.abspath('build/spin')
s.render.image_settings.file_format='WEBP';s.render.image_settings.quality=88
for frame in range(3,62,2):
 s.frame_set(frame)
 render('01',648,600,6.31,(0,0,2.225),(0,-16,6.25),14)
 for f in os.listdir(out):
  if f.startswith('01.'):os.replace(out+'/'+f,out+'/turn-%02d.webp'%(frame//2))
