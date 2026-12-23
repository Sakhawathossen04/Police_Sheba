import os,sys,traceback
from playwright.sync_api import sync_playwright
from pathlib import Path
base=(Path(__file__).resolve().parents[1]/'public'/'index.html').as_uri()
log=[];errors=[]
def ok(name,b=True):
 log.append([name,'PASS' if b else 'FAIL'])
 if not b:print('FAIL:',name)
def act(name,val=None,inmodal=False):
 return ('dialog ' if inmodal else '#root ')+'[data-action="'+name+'"]'+('' if val is None else '[data-arg="'+str(val)+'"]')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('BROWSER_BIN'))
 a=b.new_page(reduced_motion='reduce',viewport={'width':1440,'height':920});a.set_default_timeout(12000)
 a.on('pageerror',lambda e: errors.append(str(e)[:150]))
 a.on('request',lambda r: errors.append('unexpected network '+r.url[:70]) if r.url.startswith('http') else None)
 L=a.locator
 def c(sel):L(sel).first.click()
 def text(sel):return L(sel).first.inner_text()
 def go(k):
  a.evaluate('(v)=>{location.hash=v}',k);a.wait_for_timeout(70)
 def close():c('dialog [data-action=close]')
 def clicks(n,v=None):c(act(n,v))
 try:
  a.goto(base+'#home');a.evaluate('document.fonts.ready')
  for i in range(4):
   clicks('group',i);ok('home tile '+str(i+1),L('dialog[open] .sheetgrid .mlink').count()>=4);close()
  c('.tile.last');a.wait_for_timeout(90);ok('all tile',L('.catalog').count()==1)
  for i in range(-1,7):
   clicks('cat',i);ok('category '+str(i),L('.card').count()>0)
  clicks('reset')
  for i in range(5):
   clicks('who',i);ok('audience '+str(i),L('.card').count()>0)
  clicks('reset');L('input[name=q]').fill('নেইxyz');ok('no result',L('.empty').count()==1);clicks('reset')
  go('home');clicks('star','gd');clicks('saved');ok('saved',L('dialog a[href="#gd"]').count()==1);close();a.reload();ok('bookmark persistence',L('.liked').count()==1);clicks('star','gd')
  for i in range(4):
   clicks('scene',i);ok('scene '+str(i),L('.scene').nth(i).evaluate('e=>e.classList.contains("on")'))
  clicks('slide',1);clicks('slide',-1);clicks('pause');clicks('pause');ok('prev next play pause',a.evaluate('paused&&slide===3'))
  L('input[name=q]').fill('জিডি');ok('Bengali suggestions',L('.results a[href="#gd"]').count()>0);c('.results a[href="#gd"]');a.wait_for_timeout(120)
  for i in [1,2,0]:
   c('.option:nth-of-type('+str(i+1)+')');ok('GD type '+str(i),L('.option input:checked').count()==1)
  c('.wizard button.primary');c('.wizard button.primary');ok('required fields',a.evaluate('step===2'))
  clicks('sample');L('.wizard input[type=file]').set_input_files({'name':'example.txt','mimeType':'text/plain','buffer':b'xx'});ok('attachment type rejection',a.evaluate('file===""') and 'PDF' in text('#fileinfo'))
  L('.wizard input[type=file]').set_input_files({'name':'example.png','mimeType':'image/png','buffer':b'test'});ok('mock attachment',a.evaluate('file==="example.png"'));clicks('removefile');c('.wizard button.primary');clicks('back');ok('back retains data',len(L('textarea').input_value())>0)
  c('.wizard button.primary');c('.wizard button.primary');ok('consent required',a.evaluate('step===3'));c('.agree input');c('.wizard button.primary');ok('receipt',text('.receipt b').startswith('DEMO-'))
  c('.receipt a');a.wait_for_timeout(100);c('[data-form=track] .primary');ok('track valid',len(text('#progress'))>0);L('[name=code]').fill('UNLISTED');c('[data-form=track] .primary');ok('track invalid',L('#progress [role=alert]').count()==1)
  go('station')
  for i in range(8):
   L('#area').select_option(str(i));ok('division '+str(i),L('.location a').count()==2)
  clicks('urgent');c('dialog [data-action=call]');ok('dial confirmation only',L('dialog a[href="tel:999"]').count()==1);close()
  clicks('menu');ok('drawer',L('dialog .menuitems a').count()>=10);a.keyboard.press('Escape');ok('escape',L('dialog[open]').count()==0)
  clicks('access');c('[data-pref=contrast]');c('[data-pref=big]');c('[data-pref=simple]');c('[data-action=apply]');ok('display options',a.evaluate('contrast&&big&&simple'));clicks('access')
  for k in ['contrast','big','simple']:c('[data-pref='+k+']')
  c('dialog [data-action=apply]')
  go('media');clicks('filterstory','events');ok('stories',L('.story').count()==2);clicks('article',3);close()
  go('gallery');clicks('photo',0);c('dialog [data-action=photo][data-arg="1"]');ok('lightbox',L('dialog img').get_attribute('src').endswith('memorial.webp'));close()
  clicks('feedback');c('dialog [data-action=rate]');ok('feedback',L('dialog [data-action=close]').count()==2);close()
  go('faq');c('summary');ok('accordion',L('details[open]').count()==1)
  go('data')
  with a.expect_download() as d: clicks('csv')
  ok('CSV',d.value.suggested_filename.endswith('.csv'))
  go('home');clicks('lang');ok('language',L('html').get_attribute('lang')=='en');clicks('lang')
  a.set_viewport_size(dict(width=390,height=844));c('.mobilebar [data-action=assistant]');ok('mobile assistant',L('dialog[open] a').count()>=4);close()
  c('.mobilebar a[href="#station"]');a.wait_for_timeout(120);ok('mobile navigation',L('#area').count()==1)
  for w in [320,390,768,1024,1440]:
   a.set_viewport_size(dict(width=w,height=880))
   for lang in [False,True]:
    res=a.evaluate('''lang=>{en=lang;let pages=[...new Set([...Object.keys(labels),...services.map(s=>s.id)])];return pages.map(k=>{history.replaceState(null,'','#'+k);render();return [k,document.body.scrollWidth,!!document.querySelector('main h1'),[...document.querySelectorAll('a[href^="#"]')].every(x=>x.id==='skip'||pages.includes(x.hash.slice(1)))]})}''',lang)
    for k,wide,h,valid in res:ok(f'width={w} en={lang} route={k} heading internal-links overflow({wide})',wide<=w+1 and h and valid)
    print(w,lang,len(res))
 except Exception as e:traceback.print_exc();errors.append(str(e)[:450])
 finally:
  print('Total',len(log),'failed',sum(b=='FAIL' for k,b in log),'errors',errors[:4])
  for name,res in log:
   if res=='FAIL':print(name,file=sys.stderr)
  if errors or len(log)!=528 or any(r!='PASS' for _,r in log):sys.exit(1)
  a.set_viewport_size(dict(width=390,height=844))
  go('services')
  ids=a.evaluate('services.map(s=>s.id)')
  assert len(ids)==33
  for k in ids:
   a.locator('.card a[href="#'+k+'"]').first.click()
   a.wait_for_function('k=>location.hash==="#"+k && document.querySelector("h1")?.textContent===label(k)',arg=k,timeout=7000)
   go('services')
  print('Mobile links verified',len(ids))
  b.close()
  if errors:raise RuntimeError(errors)
