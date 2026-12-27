# রেন্ডার থেকে সাইট ও অ্যাপের ছবি বানায়: python3 tools/images.py <রেন্ডারের ফোল্ডার>
import sys, os
from PIL import Image
R=sys.argv[1]; W='public/img/'; A='android/app/src/main/res/drawable-nodpi/'
op=lambda n: Image.open(f'{R}/{n}.png').convert('RGB')
def cut(n,m):  # ভবনের ছবি থেকে আকাশ বাদ
    i=op(n).convert('RGBA'); i.putalpha(Image.open(f'{R}/{m}.png').convert('RGBA').getchannel('A')); return i
for n in ('4','4off'):
    i=cut('tall'+n,'mt'); i.save(W+f'tall{n}.webp',quality=80,alpha_quality=90,method=6); i.save(A+f'tall{n}.webp',quality=82,alpha_quality=90,method=6)
    i=cut('wide'+n,'mw'); i.save(W+f'wide{n}.webp',quality=80,alpha_quality=90,method=6); i.resize((1280,720),3).save(W+f'wide{n}-m.webp',quality=78,alpha_quality=88,method=6)
for s,o in (('sw','sky-wide'),('st','sky-tall')): i=op(s); i.save(W+o+'.webp',quality=72,method=6); i.save(A+'sky.webp',quality=72,method=6) if s=='st' else None
i=op('tall4'); i.save(W+'tall4full.webp',quality=80,method=6); i.save(A+'tall4full.webp',quality=82,method=6); i=op('wide4'); i.save(W+'wide4full.webp',quality=80,method=6); i.resize((1280,720),3).save(W+'wide4full-m.webp',quality=78,method=6)
for n in ('room-day','room-night'): i=op(n); i.save(W+n+'.webp',quality=80,method=6); i.resize((1200,800),3).save(A+n.replace('-','_')+'.webp',quality=80,method=6)
for n in ('tall1','tall2','tall3'):
    i=op(n); i.save(W+n+'.webp',quality=80,method=6); i.save(A+n+'.webp',quality=82,method=6)
for n in ('wide1','wide2','wide3'):
    i=op(n); i.save(W+n+'.webp',quality=80,method=6); i.resize((1280,720),3).save(W+n+'-m.webp',quality=78,method=6)
i=op('top1'); i.save(W+'top1.webp',quality=80,method=6); i.save(A+'top1.webp',quality=80,method=6)
