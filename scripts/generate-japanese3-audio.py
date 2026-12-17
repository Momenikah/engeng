import json,urllib.request,subprocess,pathlib,time,os,shutil
project=pathlib.Path(__file__).resolve().parent.parent
root=pathlib.Path(os.environ.get('JAPANESE3_AUDIO_WORK_DIR',str(project/'data/audio/japanese3-work')))
root.mkdir(parents=True,exist_ok=True)
quiz=json.loads((project/'lib/japanese3.ts').read_text().split('= ',1)[1].rstrip(';\n'))
texts=[q['explanation'].split('\n')[0].removeprefix('Naskah audio: ') for q in quiz['questions'] if q['sectionId']=='ja-listening']
parts=[]
(project/'public/materials/japanese3').mkdir(parents=True,exist_ok=True)

def ff(*args):subprocess.run(['ffmpeg','-v','error','-y',*args],check=True)
ff('-f','lavfi','-i','anullsrc=r=24000:cl=mono','-t','2',str(root/'pause.wav'))
ff('-f','lavfi','-i','anullsrc=r=24000:cl=mono','-t','40',str(root/'answer.wav'))
for i,text in enumerate(texts[::4],1):
 p=root/f'{i:02}.mp3';w=root/f'{i:02}.wav'
 if not p.exists() and os.getenv('OPEN_JTALK_ROOT'):
  prefix=pathlib.Path(os.environ['OPEN_JTALK_ROOT'])
  voice=prefix/'usr/share/hts-voice/nitech-jp-atr503-m001/nitech_jp_atr503_m001.htsvoice'
  dictionary=prefix/'var/lib/mecab/dic/open-jtalk/naist-jdic'
  env=dict(os.environ,LD_LIBRARY_PATH=str(prefix/'usr/lib/x86_64-linux-gnu'))
  script=f'{i}番。'+text.replace('二泊','にはく').replace('一錠','いちじょう').replace('半年前','はんとしまえ').replace('その間に','そのあいだに').replace('魚は','さかなは')
  subprocess.run([prefix/'usr/bin/open_jtalk','-x',dictionary,'-m',voice,'-r','0.87','-ow',w],input=script+'\n',text=True,check=True,env=env)
  ff('-i',str(w),'-af','loudnorm=I=-18:TP=-2:LRA=7','-ar','24000','-b:a','96k',str(p))
 if not p.exists():
  print('Generating',i,flush=True)
  req=urllib.request.Request(os.environ.get('VOICESTUDIO_BASE_URL','http://127.0.0.1:3900/v1').rstrip('/')+'/audio/speech',data=json.dumps(dict(model='omnivoice',input=f'{i}番。'+text,voice='default',language='ja',speed=0.85,response_format='mp3')).encode(),headers={'Content-Type':'application/json',**({'Authorization':'Bearer '+os.environ['VOICESTUDIO_API_KEY']} if os.environ.get('VOICESTUDIO_API_KEY') else {})})
  with urllib.request.urlopen(req,timeout=600) as r:p.write_bytes(r.read())
 ff('-i',str(p),'-ar','24000','-ac','1',str(w))
 parts.extend([w,root/'pause.wav',w,root/'answer.wav'])
 clips=project/'public/materials/japanese3/clips'
 clips.mkdir(parents=True,exist_ok=True)
 shutil.copyfile(p,clips/f'{i:02}.mp3')
 print('Completed',i,flush=True)
(root/'concat.txt').write_text('\n'.join("file '"+str(p)+"'" for p in parts))
ff('-f','concat','-safe','0','-i',str(root/'concat.txt'),'-c:a','libmp3lame','-b:a','96k',str(project/'public/materials/japanese3/listening-a.mp3'))
print('ALL DONE',flush=True)
