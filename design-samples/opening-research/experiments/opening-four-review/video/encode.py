from pathlib import Path
import json,subprocess,cv2
from PIL import Image,ImageDraw,ImageFont

root=Path(__file__).parent
ffmpeg='D:/ffmpeg/bin/ffmpeg.exe'
ffprobe='D:/ffmpeg/bin/ffprobe.exe'
font='C:/Windows/Fonts/msyh.ttc'
labels=['金线显影','厚纸装裱 / 白底黑线','破风 + 穿镜']
clips=[]
chapter_start=0
chapters=[]
for n,label in enumerate(labels,1):
 info=json.loads((root/f'raw/v{n}.json').read_text())
 src=root/f'raw/v{n}.webm'
 duration=float(subprocess.check_output([ffprobe,'-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(src)]))
 cap=cv2.VideoCapture(str(src))
 fps=cap.get(cv2.CAP_PROP_FPS)
 first=0
 for frame_index in range(250):
  ok,frame=cap.read()
  if not ok:break
  if cv2.resize(frame,(160,90)).std()>5:
   first=frame_index/fps
   break
 cap.release()
 start=first
 capture_offset=max(0,first-info['load'])
 # Keep the entire opening at its natural speed.
 boundary=info['ready']+.6+capture_offset
 boundary=min(boundary,duration-1)
 factor=max(1,(duration-boundary)/(10.8 if n<3 else 7.3))
 timing=f"[0:v]split=2[a][b];[a]trim=start={start}:end={boundary},setpts=PTS-STARTPTS[a1];[b]trim=start={boundary},setpts=(PTS-STARTPTS)/{factor}[b1];[a1][b1]concat=n=2:v=1:a=0"
 outtime=boundary-start+(duration-boundary)/factor
 # A small editorial label appears briefly, then leaves the original screen clear.
 text=root/f'label{n}.txt'
 text.write_text(f'{n:02d}   {label}',encoding='utf8')
 filtergraph=timing+f",fps=30,format=yuv420p,drawtext=fontfile='C\\:/Windows/Fonts/msyh.ttc':textfile='label{n}.txt':fontsize=27:fontcolor=white:box=1:boxcolor=0x10243B@0.80:boxborderw=13:x=45:y=92:enable='lt(t,3.8)',fade=t=in:st=0:d=0.16,fade=t=out:st={outtime-.24}:d=0.24[v]"
 out=root/f'part{n}.mp4'
 subprocess.run([ffmpeg,'-y','-hide_banner','-loglevel','error','-threads','2','-i',str(src),'-filter_complex_threads','2','-filter_complex',filtergraph,'-map','[v]','-an','-c:v','libx264','-preset','fast','-crf','19','-threads','2','-movflags','+faststart',str(out)],cwd=root,check=True)
 clips.append(out)
 chapters.append((chapter_start,chapter_start+outtime,label))
 chapter_start+=outtime
 # Grab a representative interactive frame for the contact sheet.
 subprocess.run([ffmpeg,'-y','-loglevel','error','-ss',str(boundary+max(0,duration-boundary)*.26),'-i',str(src),'-frames:v','1','-update','1',str(root/f'still{n}.jpg')],check=True)
 print(n,round(outtime,2),'seconds',round(factor,2),'interaction speed',flush=True)
(root/'concat.txt').write_text(''.join(f"file 'part{n}.mp4'\n" for n in range(1,4)),encoding='utf8')
metadata=[';FFMETADATA1','title=CodeRains 三版交互对比']
for a,b,title in chapters:
 metadata+=['[CHAPTER]','TIMEBASE=1/1000',f'START={int(a*1000)}',f'END={int(b*1000)}','title='+title]
(root/'chapters.txt').write_text('\n'.join(metadata)+'\n',encoding='utf8')
subprocess.run([ffmpeg,'-y','-loglevel','error','-f','concat','-safe','0','-i',str(root/'concat.txt'),'-map','0:v:0','-map_chapters','-1','-c','copy','-movflags','+faststart',str(root/'CodeRains-三版交互对比.mp4')],check=True)
canvas=Image.new('RGB',(1440,345),'#e9e9e5')
draw=ImageDraw.Draw(canvas)
typeface=ImageFont.truetype(font,19)
for i,label in enumerate(labels):
 image=Image.open(root/f'still{i+1}.jpg')
 image.thumbnail((480,270))
 canvas.paste(image,(i*480,48))
 draw.text((i*480+18,12),str(i+1)+'  '+label,font=typeface,fill='#29374b')
canvas.save(root/'预览.jpg',quality=94)
print('COMPLETE',round(chapter_start,2),flush=True)
