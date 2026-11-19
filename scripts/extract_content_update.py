"""Export selected complete pages only; source PDFs are never modified.
Physical page numbers are 1-based. New cover exports are also uncropped.
"""
from pathlib import Path
import hashlib,json
import pypdfium2 as pdfium
ROOT=Path(__file__).resolve().parents[1]
manifest=[]
WORK_SLUGS = {'the-watermelon', 'jjeomnet', '9oormthon-univ'}
selections=[('custom-code','Jisu An_Portfolio.pdf',list(range(38,42)),[]),('load','Kia PBV.pdf',[2,4,5,6,7,8,9,11],[]),('the-watermelon','Jisu An_Portfolio.pdf',list(range(5,12)),[6,9]),('jjeomnet','Jisu An_Portfolio.pdf',[12,13,14],[13,14]),('9oormthon-univ','Jisu An_Portfolio.pdf',[15,16,17],[16,17])]
for slug,filename,numbers,previews in selections:
 source=ROOT/'source'/filename; digest=hashlib.sha256(source.read_bytes()).hexdigest(); doc=pdfium.PdfDocument(str(source)); target=ROOT/'public'/('work' if slug in WORK_SLUGS else 'projects')/slug/'pages';target.mkdir(parents=True,exist_ok=True);pages=[]
 for number in numbers:
  page=doc[number-1];w,h=page.get_size();im=page.render(scale=2880/w).to_pil().convert('RGB');path=target/f'page-{number:02}.webp';im.save(path,'WEBP',quality=90,method=6)
  pages.append(dict(src='/'+str(path.relative_to(ROOT/'public')),width=im.width,height=im.height,sourcePage=number))
 if not previews:
  cover=doc[numbers[0]-1].render(scale=1600/doc[numbers[0]-1].get_size()[0]).to_pil().convert('RGB');cover.save(target.parent/'cover.webp','WEBP',quality=90,method=6)
 manifest.append(dict(slug=slug,sourceFile=filename,sourceSha256=digest,pages=pages,previewSourcePages=previews))
 assert hashlib.sha256(source.read_bytes()).hexdigest()==digest
(ROOT/'content/additional-pages.json').write_text(json.dumps(manifest,indent=2)+'\n')
print('Exported',sum(len(s[2]) for s in selections),'uncropped pages; source hashes unchanged.')
