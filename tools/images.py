# রেন্ডার থেকে সাইট ও অ্যাপের ছবি বানায়: python3 tools/images.py <রেন্ডারের ফোল্ডার>
import sys, os
from PIL import Image
R=sys.argv[1]; W='public/img/'; A='android/app/src/main/res/drawable-nodpi/'
op=lambda n: Image.open(f'{R}/{n}.png').convert('RGB')
for n in ('tall1','tall2','tall3','tall4','tall4off'):
    i=op(n); i.save(W+n+'.webp',quality=80,method=6); i.save(A+n+'.webp',quality=82,method=6)
for n in ('wide1','wide2','wide3','wide4','wide4off'):
    i=op(n); i.save(W+n+'.webp',quality=80,method=6); i.resize((1280,720),3).save(W+n+'-m.webp',quality=78,method=6)
i=op('top1'); i.save(W+'top1.webp',quality=80,method=6); i.save(A+'top1.webp',quality=80,method=6)
