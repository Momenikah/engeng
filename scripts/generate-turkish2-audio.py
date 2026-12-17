import json,urllib.request,subprocess,pathlib,time,os,shutil
project=pathlib.Path(__file__).resolve().parent.parent
root=pathlib.Path(os.environ.get('TURKISH2_AUDIO_WORK_DIR',str(project/'data/audio/turkish2-work')))
model = os.getenv('TURKISH_PIPER_MODEL')
if model:
 import wave
 from piper_tts import PiperVoice, SynthesisConfig
 voice = PiperVoice.load(model)
 root = root / 'piper'
root.mkdir(parents=True,exist_ok=True)
quiz=json.loads((project/'lib/turkish2.ts').read_text().split('= ',1)[1].rstrip(';\n'))
texts=[q['explanation'].split('\n')[0].removeprefix('Naskah audio: ') for q in quiz['questions'] if q['sectionId']=='tr-listening']
parts=[]
(project/'public/materials/turkish2').mkdir(parents=True,exist_ok=True)

def ff(*args):subprocess.run(['ffmpeg','-v','error','-y',*args],check=True)
ff('-f','lavfi','-i','anullsrc=r=24000:cl=mono','-t','2',str(root/'pause.wav'))
ff('-f','lavfi','-i','anullsrc=r=24000:cl=mono','-t','40',str(root/'answer.wav'))
for i,text in enumerate(texts[::4],1):
 p=root/f'{i:02}.mp3';w=root/f'{i:02}.wav'
 if model:
  with wave.open(str(w), 'wb') as out:
   voice.synthesize_wav(f'{["Bir","İki","Üç","Dört","Beş"][i-1]}. '+text.replace('’', "'"), out, syn_config=SynthesisConfig(length_scale=1.22))
  ff('-i',str(w),'-b:a','128k',str(p))
 elif not p.exists():
  print('Generating',i,flush=True)
  req=urllib.request.Request(os.environ.get('VOICESTUDIO_BASE_URL','http://127.0.0.1:3900/v1').rstrip('/')+'/audio/speech',data=json.dumps(dict(model='omnivoice',input=f'Numara {i}. '+text,voice='default',language="tr",speed=0.85,response_format='mp3')).encode(),headers={'Content-Type':'application/json',**({'Authorization':'Bearer '+os.environ['VOICESTUDIO_API_KEY']} if os.environ.get('VOICESTUDIO_API_KEY') else {})})
  with urllib.request.urlopen(req,timeout=600) as r:p.write_bytes(r.read())
 ff('-i',str(p),'-ar','24000','-ac','1',str(w))
 parts.extend([w,root/'pause.wav',w,root/'answer.wav'])
 clips=project/'public/materials/turkish2/clips'
 clips.mkdir(parents=True,exist_ok=True)
 shutil.copyfile(p,clips/f'{i:02}.mp3')
 print('Completed',i,flush=True)
(root/'concat.txt').write_text('\n'.join("file '"+str(p)+"'" for p in parts))
ff('-f','concat','-safe','0','-i',str(root/'concat.txt'),'-c:a','libmp3lame','-b:a','96k',str(project/'public/materials/turkish2/listening-a.mp3'))
print('ALL DONE',flush=True)
