"""Builds registry.json for the Simple DS shadcn registry.
Tokens come from the docs site's tokens.css (generated from the DS tokens.json), so they stay in sync."""
import json, re, os, sys
BASE = os.environ.get('REGISTRY_URL', 'https://raw.githubusercontent.com/helloarip/simple-ds-registry/main/public/r')
tok = open(os.path.join(os.path.dirname(__file__), '..', 'registry', 'simple', 'tokens.css')).read().split('\n')
def decls(line):
    body = line[line.index('{') + 1:line.rindex('}')]
    out = {}
    for m in re.finditer(r'--([\w-]+):([^;]+)', body):
        out[m.group(1)] = m.group(2).strip()
    return out
prim = decls(tok[0]); light = decls(tok[1]); dark = decls(tok[2])
light.pop('color-scheme', None); dark.pop('color-scheme', None)
keep = lambda k: not k.startswith('spacing-')          # Tailwind owns the spacing scale
root = {k: v for k, v in prim.items() if keep(k)}
root.update({'font-sans': '"Geist", system-ui, -apple-system, sans-serif', 'font-mono': '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
             'radius-control': 'var(--radius-full)', 'radius-control-inner': 'var(--radius-2xl)', 'radius-container': 'var(--radius-xl)', 'radius-nested': 'var(--radius-lg)'})
root.update(light)
dd = lambda m: {'--' + k: v for k, v in m.items()}
square = {'radius-control': 'var(--radius-md)', 'radius-control-inner': 'var(--radius-sm)', 'radius-container': 'var(--radius-md)', 'radius-nested': 'var(--radius-sm)'}

UI = os.path.join(os.path.dirname(__file__), '..', 'registry', 'simple', 'ui')
meta = json.load(open(os.path.join(os.path.dirname(__file__), 'items.json')))
def scan(name):
    src = open(os.path.join(UI, name + '.tsx')).read()
    npm = sorted({m if not m.startswith('@base-ui') else '@base-ui/react' for m in re.findall(r'from "((?:@base-ui/react|@tabler/icons-react|class-variance-authority)[^"]*)"', src)})
    reg = re.findall(r'from "@/components/ui/([\w-]+)"', src)
    return npm, reg
items = [
 {'name': 'theme', 'type': 'registry:theme', 'title': 'Simple DS theme',
  'description': 'Simple DS tokens: Antigravity IDE greys, the blue accent, radii, shadows, motion and the Geist fonts. Light on :root, dark on .dark and [data-theme="dark"].',
  'cssVars': {'theme': {'font-sans': root['font-sans'], 'font-mono': root['font-mono']}},
  'css': {':root': dd(root), '.dark, [data-theme="dark"]': dd(dark), '[data-shape="square"]': dd(square),
          '@keyframes sds-shimmer': {'to': {'transform': 'translateX(100%)'}},
          '@keyframes sds-progress-slide': {'from': {'left': '-40%'}, 'to': {'left': '100%'}}}},
 {'name': 'utils', 'type': 'registry:lib', 'title': 'cn helper', 'description': 'Merges Tailwind classes (clsx + tailwind-merge).',
  'dependencies': ['clsx', 'tailwind-merge'], 'files': [{'path': 'registry/simple/lib/utils.ts', 'type': 'registry:lib'}]},
]
for n in sorted(f[:-4] for f in os.listdir(UI) if f.endswith('.tsx')):
    d, rd = scan(n)
    m = meta[n]
    items.append({'name': n, 'type': 'registry:ui', 'title': m['title'], 'description': m['description'], 'dependencies': d,
                  'registryDependencies': [f'{BASE}/theme.json', f'{BASE}/utils.json'] + [f'{BASE}/{x}.json' for x in dict.fromkeys(rd)],
                  'files': [{'path': f'registry/simple/ui/{n}.tsx', 'type': 'registry:ui'}]})
reg = {'$schema': 'https://ui.shadcn.com/schema/registry.json', 'name': 'simple-ds', 'homepage': 'https://claude.ai/artifact/EVehacJJ2HRQL1ysQc1tvu', 'items': items}
json.dump(reg, open('/home/claude/registry/registry.json', 'w'), indent=2, ensure_ascii=False)
print(len(items), 'items;', len(root), 'root vars;', len(dark), 'dark vars')
