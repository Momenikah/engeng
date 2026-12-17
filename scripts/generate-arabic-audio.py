import json,urllib.request,subprocess,pathlib,time,os,shutil
import sys
level=int(sys.argv[1])
assert level in (4,5)
project=pathlib.Path(__file__).resolve().parent.parent
root=pathlib.Path(os.environ.get(f'ARABIC{level}_AUDIO_WORK_DIR',str(project/f'data/audio/arabic{level}-work')))
root.mkdir(parents=True,exist_ok=True)
quiz=json.loads((project/f'lib/arabic{level}.ts').read_text().split('= ',1)[1].rstrip(';\n'))
texts=[q['explanation'].split('\n')[0].removeprefix('Naskah audio: ') for q in quiz['questions'] if q['sectionId']=='ar-listening']
parts=[]
(project/f'public/materials/arabic{level}').mkdir(parents=True,exist_ok=True)

def ff(*args):subprocess.run(['ffmpeg','-v','error','-y',*args],check=True)
ff('-f','lavfi','-i','anullsrc=r=24000:cl=mono','-t','2',str(root/'pause.wav'))
ff('-f','lavfi','-i','anullsrc=r=24000:cl=mono','-t','40',str(root/'answer.wav'))
for i,text in enumerate(texts[::4],1):
 p=root/f'{i:02}.mp3';w=root/f'{i:02}.wav'
 if not p.exists():
  print('Generating',i,flush=True)
  req=urllib.request.Request(os.environ.get('VOICESTUDIO_BASE_URL','http://127.0.0.1:3900/v1').rstrip('/')+'/audio/speech',data=json.dumps(dict(model='omnivoice',input=f'التسجيل رقم {i}. '+text,voice='default',language='ar',speed=0.85,response_format='mp3')).encode(),headers={'Content-Type':'application/json',**({'Authorization':'Bearer '+os.environ['VOICESTUDIO_API_KEY']} if os.environ.get('VOICESTUDIO_API_KEY') else {})})
  with urllib.request.urlopen(req,timeout=600) as r:p.write_bytes(r.read())
 ff('-i',str(p),'-ar','24000','-ac','1',str(w))
 parts.extend([w,root/'pause.wav',w,root/'answer.wav'])
 clips=project/f'public/materials/arabic{level}/clips'
 clips.mkdir(parents=True,exist_ok=True)
 shutil.copyfile(p,clips/f'{i:02}.mp3')
 print('Completed',i,flush=True)
(root/'concat.txt').write_text('\n'.join("file '"+str(p)+"'" for p in parts))
ff('-f','concat','-safe','0','-i',str(root/'concat.txt'),'-c:a','libmp3lame','-b:a','96k',str(project/f'public/materials/arabic{level}/listening-a.mp3'))
print('ALL DONE',flush=True)
