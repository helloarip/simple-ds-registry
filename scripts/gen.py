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

deps = {
 'button': (['@base-ui/react', 'class-variance-authority'], ['spinner']),
 'icon-button': (['@base-ui/react', 'class-variance-authority'], ['button', 'spinner']),
 'spinner': ([], []),
 'field': (['@base-ui/react'], []),
 'input': (['@base-ui/react'], []),
 'textarea': ([], []),
 'checkbox': (['@base-ui/react', '@tabler/icons-react'], []),
 'radio-group': (['@base-ui/react'], []),
 'switch': (['@base-ui/react'], []),
 'select': (['@base-ui/react', '@tabler/icons-react'], []),
 'tabs': (['@base-ui/react'], []),
 'tooltip': (['@base-ui/react'], []),
}
titles = {'button': 'Button', 'icon-button': 'Icon Button', 'spinner': 'Spinner', 'field': 'Field', 'input': 'Input', 'textarea': 'Textarea', 'checkbox': 'Checkbox',
          'radio-group': 'Radio Group', 'switch': 'Switch', 'select': 'Select', 'tabs': 'Tabs', 'tooltip': 'Tooltip'}
desc = {
 'button': 'A pill-shaped button: primary, secondary, ghost or link, in 32 or 40px, with an optional spinner. Built on the Base UI Button primitive.',
 'icon-button': 'A square, icon-only button that needs an accessible label. Built on the Base UI Button primitive.',
 'spinner': 'A 1.25px ring that turns once every 800ms.',
 'field': 'Label, description and error for any form control. Built on Base UI Field.',
 'input': 'A single-line text input, 32, 40 or 48px, with an optional leading icon. Built on Base UI Input.',
 'textarea': 'A multi-line text input that grows from 72px and can be resized vertically.',
 'checkbox': 'A 16px checkbox with a 12px Tabler check. Built on Base UI Checkbox.',
 'radio-group': 'Round 20px radios with an 8px dot, in a column or a row. Built on Base UI Radio Group.',
 'switch': 'A 36×20 (or 28×16) on/off switch. Built on Base UI Switch.',
 'select': 'A field that opens a list to pick one value. Built on Base UI Select.',
 'tabs': 'Segmented or underline tabs with a sliding indicator. Built on Base UI Tabs.',
 'tooltip': 'A short dark label for icon buttons and truncated text. Built on Base UI Tooltip.',
}
items = [
 {'name': 'theme', 'type': 'registry:theme', 'title': 'Simple DS theme',
  'description': 'Simple DS tokens: Antigravity IDE greys, the blue accent, radii, shadows, motion and the Geist fonts. Light on :root, dark on .dark and [data-theme="dark"].',
  'cssVars': {'theme': {'font-sans': root['font-sans'], 'font-mono': root['font-mono']}},
  'css': {':root': dd(root), '.dark, [data-theme="dark"]': dd(dark), '[data-shape="square"]': dd(square)}},
 {'name': 'utils', 'type': 'registry:lib', 'title': 'cn helper', 'description': 'Merges Tailwind classes (clsx + tailwind-merge).',
  'dependencies': ['clsx', 'tailwind-merge'], 'files': [{'path': 'registry/simple/lib/utils.ts', 'type': 'registry:lib'}]},
]
for n, (d, rd) in deps.items():
    items.append({'name': n, 'type': 'registry:ui', 'title': titles[n], 'description': desc[n], 'dependencies': d,
                  'registryDependencies': [f'{BASE}/theme.json', f'{BASE}/utils.json'] + [f'{BASE}/{x}.json' for x in rd],
                  'files': [{'path': f'registry/simple/ui/{n}.tsx', 'type': 'registry:ui'}]})
reg = {'$schema': 'https://ui.shadcn.com/schema/registry.json', 'name': 'simple-ds', 'homepage': 'https://claude.ai/artifact/EVehacJJ2HRQL1ysQc1tvu', 'items': items}
json.dump(reg, open('/home/claude/registry/registry.json', 'w'), indent=2, ensure_ascii=False)
print(len(items), 'items;', len(root), 'root vars;', len(dark), 'dark vars')
