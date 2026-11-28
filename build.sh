set -e
cd "$(dirname "$0")"
npx esbuild src/main.tsx --bundle --minify --loader:.jpg=dataurl --define:process.env.NODE_ENV=\"production\" --external:/fonts/* --external:/icons/* --outdir=dist 2>&1 | grep -E "error|ERROR|Done" 
python3 - <<'PY'
js=open('dist/main.js',encoding='utf8').read().replace('</script','<\\/script')
css=open('dist/main.css',encoding='utf8').read()
h=open('dist/index.html',encoding='utf8').read()
h=h.replace('<link rel="stylesheet" href="main.css">','<style>'+css+'</style>').replace('<script src="main.js"></script>','<script src="/main.js?v='+__import__('hashlib').md5(js.encode()).hexdigest()[:8]+'"></script>')
h=h.replace('مغامرة بايثون | عمر ونبيه','عالم عمر ونبيه').replace('العب مع عمر ونبيه وتعلم بايثون على خريطة مغامرة من ٦ مراحل.','ألعاب وقصص وكود للأطفال مع عمر ونبيه. مجاني ومن غير حسابات.')
open('dist/main.pub.js','w',encoding='utf8').write(open('dist/main.js',encoding='utf8').read())
import os;os.makedirs('single',exist_ok=True);open('single/index.html','w',encoding='utf8').write(h);print(len(h))
PY
