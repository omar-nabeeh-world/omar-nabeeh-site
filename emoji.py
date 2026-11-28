# بينسخ صور Fluent Emoji 3D للإيموجي المستخدمة في الموقع بس إلى public/emoji
# الاستخدام: npm pack @lobehub/fluent-emoji-3d && tar xzf lobehub-fluent-emoji-3d-*.tgz
#            python3 emoji.py package/assets
import os, re, sys, shutil, glob
os.chdir(os.path.dirname(os.path.abspath(__file__)))
src = sys.argv[1] if len(sys.argv) > 1 else 'package/assets'
EMO = lambda c: 0x1F000 <= c <= 0x1FAFF or 0x2600 <= c <= 0x27BF or 0x2B00 <= c <= 0x2BFF or 0x2300 <= c <= 0x23FF or c in (0x2122, 0x2139, 0x3030, 0x303D, 0x2049, 0x203C)
MOD = lambda c: c == 0xFE0F or c == 0x20E3 or 0x1F3FB <= c <= 0x1F3FF
def emojis(text):
    out, i = set(), 0
    while i < len(text):
        c = ord(text[i])
        if EMO(c) and not (0x1F1E6 <= c <= 0x1F1FF):
            seq = [c]; i += 1
            while i < len(text):
                d = ord(text[i])
                if MOD(d): seq.append(d); i += 1
                elif d == 0x200D and i + 1 < len(text): seq += [d, ord(text[i + 1])]; i += 2
                else: break
            out.add(tuple(seq))
        else:
            i += 1
    return out
found = set()
for f in glob.glob('src/*.ts') + glob.glob('src/*.tsx'):
    found |= emojis(open(f, encoding='utf8').read())
key = lambda seq: '-'.join('%x' % c for c in seq if c != 0xFE0F)
os.makedirs('public/emoji', exist_ok=True)
names = {os.path.basename(p)[:-5]: p for p in glob.glob(os.path.join(src, '*.webp'))}
noq = {k.replace('-fe0f', ''): p for k, p in names.items()}
ok, miss = 0, []
for seq in sorted(found):
    k = key(seq)
    p = names.get('-'.join('%x' % c for c in seq)) or noq.get(k)
    if p: shutil.copy(p, 'public/emoji/%s.webp' % k); ok += 1
    else: miss.append(''.join(map(chr, seq)))
open('public/emoji/LICENSE.txt', 'w', encoding='utf8').write('''Fluent Emoji 3D images: Copyright (c) Microsoft Corporation, MIT License.
Source: https://github.com/microsoft/fluentui-emoji (packaged by @lobehub/fluent-emoji-3d, MIT).

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
''')
print('emoji copied:', ok, 'missing:', ' '.join(miss) or 'none')
