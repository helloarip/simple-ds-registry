(function(){
const { useState, useEffect, useLayoutEffect, useRef, useMemo, Fragment } = React;
const h = React.createElement;
const DS = window.SimpleDS;
const D = window.DOCS;
const PAGES = D.pages;
const LIVE = PAGES.filter((p) => p.kind !== "soon");
const NAV = LIVE.filter((p) => !p.hidden && p.kind !== "impl");
const IMPLS = LIVE.filter((p) => p.kind === "impl");
const COMPONENTS = NAV.filter((p) => p.kind !== "doc");
const SOON = PAGES.filter((p) => p.kind === "soon");
const SIDE_GROUPS = D.groups.filter((g) => PAGES.some((p) => p.group === g && !p.hidden && p.kind !== "impl"));
const NAV_TOP = [
  ["Getting started", "hand-stop", "violet", ["Getting started"]],
  ["Base", "components", "blue", SIDE_GROUPS.filter((g) => g !== "Getting started" && g !== "AI agent" && g !== "Charts")],
  ["AI agent", "robot", "green", ["AI agent"]],
  /* Content: data display; its one group (Charts) is listed without a sub-heading */
  ["Content", "components", "violet", SIDE_GROUPS.filter((g) => g === "Charts"), true]
].filter((t) => t[3].length);
const IMPL_GROUPS = D.implGroups.filter((g) => IMPLS.some((p) => p.group === g));
const pageBy = (s) => LIVE.find((x) => x.slug === s);
const Svg = ({ n }) => /* @__PURE__ */ h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: window.SHELL_ICONS[n] || "" } });
function FolderMorph({ open }) {
  return /* @__PURE__ */ h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.25", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", className: "fold-icon" + (open ? " is-open" : "") }, /* @__PURE__ */ h("path", { className: "fd-back", vectorEffect: "non-scaling-stroke", d: "M3.5 17.5V6.2Q3.5 4.5 5.2 4.5H8.6Q9.3 4.5 9.8 5L11.2 6.4H18.8Q20.5 6.4 20.5 8.1V17.5" }), /* @__PURE__ */ h("rect", { className: "fd-front", vectorEffect: "non-scaling-stroke", x: "3.5", y: "8.6", width: "17", height: "10.4", rx: "1.9" }));
}
function initialTheme() {
  const a = document.documentElement.getAttribute("data-theme");
  if (a === "dark" || a === "light") return a;
  try {
    const s = localStorage.getItem("sds-theme");
    if (s) return s;
  } catch (e) {
  }
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function CopyBtn({ text, label = "Copy", className = "" }) {
  const [done, setDone] = useState(false);
  const swapped = useRef(false);
  const go = async () => {
    try {
      await navigator.clipboard.writeText(typeof text === "function" ? text() : text);
      swapped.current = true;
      setDone(true);
      setTimeout(() => setDone(false), 1400);
    } catch (e) {
      DS.toast.error("Copy was blocked by the browser");
    }
  };
  return /* @__PURE__ */ h(DS.Button, { size: "sm", variant: "secondary", className, onClick: go, "aria-label": done ? "Copied" : label, icon: /* @__PURE__ */ h("span", { className: "swap-ico" + (swapped.current ? " is-swapped" : ""), "aria-hidden": "true" }, /* @__PURE__ */ h("span", { className: done ? "" : "is-on" }, /* @__PURE__ */ h(DS.Icons.Copy, null)), /* @__PURE__ */ h("span", { className: done ? "is-on" : "" }, /* @__PURE__ */ h(DS.Icons.Check, null))) }, done ? "Copied" : label);
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const TOK = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|(<\/?)([A-Za-z][\w.]*)|\b(const|let|function|return|import|from|export|if|else|true|false|null|new|await|async|window)\b|([A-Za-z-]+)(?==[{"'])|\b(\d+(?:\.\d+)?)\b/g;
function highlight(code) {
  let out = "", last = 0, m;
  TOK.lastIndex = 0;
  while (m = TOK.exec(code)) {
    out += esc(code.slice(last, m.index));
    if (m[1]) out += `<span class="t-c">${esc(m[1])}</span>`;
    else if (m[2]) out += `<span class="t-s">${esc(m[2])}</span>`;
    else if (m[4]) out += esc(m[3]) + `<span class="t-t">${esc(m[4])}</span>`;
    else if (m[5]) out += `<span class="t-k">${m[5]}</span>`;
    else if (m[6]) out += `<span class="t-a">${m[6]}</span>`;
    else if (m[7]) out += `<span class="t-n">${m[7]}</span>`;
    last = TOK.lastIndex;
  }
  out += esc(code.slice(last));
  return out.split("\n").map((l) => `<span class="l">${l || " "}</span>`).join("");
}
function Code({ code, solo, copy = true }) {
  return /* @__PURE__ */ h("div", { className: "code" + (solo ? " solo" : "") }, copy && /* @__PURE__ */ h("span", { className: "cp" }, /* @__PURE__ */ h(CopyBtn, { text: code })), /* @__PURE__ */ h("pre", null, /* @__PURE__ */ h("code", { dangerouslySetInnerHTML: { __html: highlight(code) } })));
}
class Boundary extends React.Component {
  constructor(p) {
    super(p);
    this.state = { err: null };
  }
  static getDerivedStateFromError(err) {
    return { err };
  }
  render() {
    return this.state.err ? /* @__PURE__ */ h("p", { className: "dx-muted" }, "This preview failed to render: ", String(this.state.err.message)) : this.props.children;
  }
}
const fullCode = (name, code) => `const { ${usedNames(code, name)} } = window.SimpleDS;

${code.trim().startsWith("function") ? code : `export default function Example() {
  return (
${code.split("\n").map((l) => "    " + l).join("\n")}
  );
}`}`;
function usedNames(code, name) {
  const all = ["Popover", "Menu", "Badge", "ProgressBar", "Divider", "EmptyState", "Drawer", "Composer", "MessageActions", "ConversationHeader", "ThoughtProcess", "ThinkingState", "ThinkingMark", "StreamingMessage", "ApprovalRequest", "DraftMessage", "AgentInbox", "AgentRunTimeline", "AgentHandoff", "ContextMeter", "ModelPicker", "RollingNumber", "Input", "Textarea", "Dropdown", "Chip", "Tabs", "Checkbox", "RadioGroup", "Radio", "Switch", "Banner", "Toaster", "Toast", "toast", "Tooltip", "Skeleton", "Spinner", "Button", "IconButton", "Link", "Combobox", "DatePicker", "TimePicker", "ColorPicker", "Slider", "Stepper", "Rating", "EditableText", "FileUpload", "FileMark", "StatusPill", "Pagination", "Breadcrumb", "Table", "Avatar", "AvatarGroup", "Card", "Accordion", "AccordionItem", "Modal", "Sidebar", "SidebarItem", "SidebarSection", "Icons"];
  const set = all.filter((n) => new RegExp("(<|\\b)" + n + "\\b").test(code));
  if (name === "Toast" && !set.includes("Toaster")) set.unshift("Toaster");
  return [...new Set(set)].join(", ");
}
function Specimen({ ex, name, label, big }) {
  const [tab, setTab] = useState("preview");
  const [k, setK] = useState(0);
  const C = ex.C;
  const code = fullCode(name, ex.code);
  return /* @__PURE__ */ h("div", { className: "spec" }, /* @__PURE__ */ h("div", { className: "spec-bar" }, /* @__PURE__ */ h(
    DS.Tabs,
    {
      size: "sm",
      label: (label || name) + " example",
      value: tab,
      onChange: setTab,
      items: [{ value: "preview", label: "Preview" }, { value: "code", label: "Code" }]
    }
  ), /* @__PURE__ */ h("div", { style: { display: "flex", gap: 4, alignItems: "center" } }, /* @__PURE__ */ h(DS.Tooltip, { content: "Reset example" }, /* @__PURE__ */ h(DS.IconButton, { size: "sm", variant: "ghost", label: "Reset example", icon: /* @__PURE__ */ h(DS.Icons.ArrowCounterClockwise, null), onClick: () => setK(k + 1) })), /* @__PURE__ */ h(CopyBtn, { text: code, label: "Copy code" }))), tab === "preview" ? /* @__PURE__ */ h("div", { className: "stage" + (big ? " big" : "") }, /* @__PURE__ */ h("div", { className: "in" }, /* @__PURE__ */ h(Boundary, { key: k }, /* @__PURE__ */ h(C, null)))) : /* @__PURE__ */ h(Code, { code, copy: false }));
}
const isId = (k) => /^[A-Za-z_$][\w$]*$/.test(k);
const isEl = (v) => v && typeof v === "object" && !Array.isArray(v) && v.$el;
function elCode(v, ind = "") {
  const parts = Object.entries(v.props || {}).map(([k, x]) => attr(k, x)).join(" ");
  const open = `<${v.$el}${parts ? " " + parts : ""}`;
  const kids = Array.isArray(v.children) ? v.children : isEl(v.children) ? [v.children] : null;
  if (kids) return `${open}>\n` + kids.map((c) => ind + "  " + elCode(c, ind + "  ")).join("\n") + `\n${ind}</${v.$el}>`;
  return v.children != null ? `${open}>${v.children}</${v.$el}>` : `${open} />`;
}
function lit(v) {
  if (isEl(v)) return elCode(v);
  if (Array.isArray(v) && v.length && v.every(isEl)) return "<>" + v.map(elCode).join("") + "</>";
  if (typeof v === "string") return v.startsWith("$icon:") ? `<Icons.${v.slice(6)} />` : v === "$fn" ? "() => {}" : `'${v.replace(/'/g, "\\'")}'`;
  if (Array.isArray(v)) return "[" + v.map(lit).join(", ") + "]";
  if (v && typeof v === "object") return "{ " + Object.entries(v).map(([k, x]) => (isId(k) ? k : `'${k}'`) + ": " + lit(x)).join(", ") + " }";
  return String(v);
}
function attr(k, v) {
  if (v === true) return k;
  if (typeof v === "string" && !/^\$(icon:|var:|fn$)/.test(v)) return `${k}="${v.replace(/"/g, "&quot;")}"`;
  if (typeof v === "string" && v.startsWith("$icon:")) return `${k}={<Icons.${v.slice(6)} />}`;
  if (typeof v === "string" && v.startsWith("$var:")) return `${k}={${v.slice(5)}}`;
  if (isEl(v)) return `${k}={${elCode(v)}}`;
  if (Array.isArray(v) && v.length && v.every(isEl)) return `${k}={<>${v.map(elCode).join("")}</>}`;
  if (Array.isArray(v) || v && typeof v === "object") {
    const one = `${k}={${lit(v)}}`;
    if (one.length < 60) return one;
    return Array.isArray(v) ? `${k}={[
` + v.map((x) => "    " + lit(x)).join(",\n") + "\n  ]}" : `${k}={${lit(v)}}`;
  }
  return `${k}={${lit(v)}}`;
}
const ShapeCtx = React.createContext("rounded");
const wrapShape = (code, round) => round ? code : `<div data-shape="square">
${code.split("\n").map((l) => "  " + l).join("\n")}
</div>`;
const GROUP_OF = {
  variant: "Appearance",
  size: "Appearance",
  shape: "Appearance",
  rounded: "Appearance",
  type: "Appearance",
  direction: "Appearance",
  appearance: "Appearance",
  status: "Appearance",
  state: "Appearance",
  maxItems: "Appearance",
  lines: "Appearance",
  children: "Content",
  label: "Content",
  options: "Content",
  placeholder: "Content",
  icon: "Content",
  iconRight: "Content",
  description: "Content",
  hint: "Content",
  summary: "Content",
  suffix: "Content",
  maxLength: "Content",
  multiple: "Content",
  onRemove: "Content",
  onClose: "Content"
};
const GROUPS = ["Appearance", "Content", "State"];
function playControls(pl) {
  const text = typeof pl.children === "string" && pl.c !== "Chip" ? [{ p: "children", l: pl.c === "Banner" ? "Message" : "Label", t: "text", d: pl.children }] : [];
  return [...text, ...pl.controls];
}
function playProps(pl, vals) {
  const props = { ...pl.base || {} };
  for (const c of pl.controls) {
    if (c.p === "children" || c.virtual) continue;
    const v = vals[c.p];
    if (c.t === "switch") {
      if ("off" in c) {
        if (!v) props[c.p] = c.off;
        else if (c.on !== void 0) props[c.p] = c.on;
      } else if (v) props[c.p] = c.on;
    } else if (c.t === "text") {
      if (v !== "") props[c.p] = v;
    } else if (v !== c.skip && v !== "") props[c.p] = v;
  }
  return props;
}
function deepLive(v) {
  if (typeof v === "string" && v.startsWith("$icon:")) return live(v);
  if (Array.isArray(v)) return v.map(deepLive);
  if (v && typeof v === "object" && !isEl(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepLive(x)]));
  return v;
}
function live(v, key) {
  if (typeof v === "string" && v.startsWith("$icon:")) {
    const I = DS.Icons[v.slice(6)];
    return I ? /* @__PURE__ */ h(I, null) : null;
  }
  if (v === "$fn") return () => {
  };
  if (isEl(v)) {
    const C = DS[v.$el];
    const pr = Object.fromEntries(Object.entries(v.props || {}).map(([k, x]) => [k, live(x)]));
    const kids = isEl(v.children) || Array.isArray(v.children) ? live(v.children) : v.children;
    return C ? /* @__PURE__ */ h(C, { key, ...pr }, kids) : null;
  }
  if (Array.isArray(v)) return v.map((x, i) => live(x, i));
  if (v && typeof v === "object" && !React.isValidElement(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, live(x)]));
  return v;
}
function playCode(pl, props) {
  const parts = Object.entries(props).map(([k, v]) => attr(k, v));
  const flat = parts.join(" ");
  const open = parts.length === 0 ? `<${pl.c}` : flat.length + pl.c.length < 64 && !flat.includes("\n") ? `<${pl.c} ${flat}` : `<${pl.c}
  ${parts.join("\n  ")}
`;
  return pl.children ? `${open}${open.endsWith("\n") ? "" : ""}>${pl.children}</${pl.c}>` : `${open}${open.endsWith("\n") ? "" : " "}/>`;
}
function Playground({ p }) {
  const pl = p.play;
  const init = () => Object.fromEntries(pl.controls.map((c) => [c.p, c.d]));
  const [vals, setVals] = useState(init);
  const round = React.useContext(ShapeCtx) !== "square";
  const [tab, setTab] = useState("preview");
  const props = playProps(pl, vals);
  const bare = playCode(pl, props);
  const code = round ? bare : `<div data-shape="square">
${bare.split("\n").map((l) => "  " + l).join("\n")}
</div>`;
  const C = DS[pl.c];
  const liveProps = Object.fromEntries(Object.entries(props).map(([k, v]) => [k, live(v)]));
  const full = `const { ${[pl.c, ...code.includes("Icons.") ? ["Icons"] : []].join(", ")} } = window.SimpleDS;

${code}`;
  return /* @__PURE__ */ h("div", { className: "spec" }, /* @__PURE__ */ h("div", { className: "spec-bar" }, /* @__PURE__ */ h(
    DS.Tabs,
    {
      size: "sm",
      label: p.name + " playground",
      value: tab,
      onChange: setTab,
      items: [{ value: "preview", label: "Preview" }, { value: "code", label: "Code" }]
    }
  ), /* @__PURE__ */ h("div", { style: { display: "flex", gap: 4, alignItems: "center" } }, /* @__PURE__ */ h(DS.Tooltip, { content: "Reset controls" }, /* @__PURE__ */ h(DS.IconButton, { size: "sm", variant: "ghost", label: "Reset controls", icon: /* @__PURE__ */ h(DS.Icons.ArrowCounterClockwise, null), onClick: () => setVals(init()) })), /* @__PURE__ */ h(CopyBtn, { text: full, label: "Copy code" }))), /* @__PURE__ */ h("div", { className: "play" }, tab === "preview" ? /* @__PURE__ */ h("div", { className: "stage play__stage" }, /* @__PURE__ */ h("div", { className: "in" + (pl.center ? " is-center" : ""), "data-shape": round ? "rounded" : "square", style: pl.width ? { width: pl.width, maxWidth: "100%" } : null }, /* @__PURE__ */ h(Boundary, { key: JSON.stringify(vals) }, pl.children ? /* @__PURE__ */ h(C, { ...liveProps }, pl.children) : /* @__PURE__ */ h(C, { ...liveProps })))) : /* @__PURE__ */ h("div", { className: "play__code" }, /* @__PURE__ */ h(Code, { code: full, copy: false })), /* @__PURE__ */ h("div", { className: "play__panel", role: "group", "aria-label": "Props" }, pl.controls.filter((c) => c.t === "select").map((c) => /* @__PURE__ */ h(
    DS.Dropdown,
    {
      key: c.p,
      label: c.l,
      size: "sm",
      value: String(vals[c.p]),
      onChange: (v) => {
        const o = c.o.find(([x]) => String(x) === v);
        setVals({ ...vals, [c.p]: o ? o[0] : v });
      },
      options: c.o.map(([v, l]) => ({ value: String(v), label: l }))
    }
  )), /* @__PURE__ */ h("div", { className: "play__switches" }, pl.controls.filter((c) => c.t === "switch").map((c) => /* @__PURE__ */ h(DS.Switch, { key: c.p, size: "sm", label: c.l, checked: !!vals[c.p], onChange: (v) => setVals({ ...vals, [c.p]: v }) }))))));
}
function PropsTable({ iface }) {
  const def = D.ifaces[iface];
  if (!def) return null;
  return /* @__PURE__ */ h("div", { className: "api" }, /* @__PURE__ */ h("h3", { id: "api-" + iface.toLowerCase() }, /* @__PURE__ */ h("code", null, iface), def.ext ? /* @__PURE__ */ h("span", { className: "dx-muted", style: { fontWeight: 400 } }, " \xB7 also takes ", def.ext) : null), /* @__PURE__ */ h("div", { className: "tbl" }, /* @__PURE__ */ h("table", { className: "stack" }, /* @__PURE__ */ h("thead", null, /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h("th", null, "Prop"), /* @__PURE__ */ h("th", null, "Type"), /* @__PURE__ */ h("th", null, "Default"), /* @__PURE__ */ h("th", null, "Description"))), /* @__PURE__ */ h("tbody", null, def.props.map((p) => /* @__PURE__ */ h("tr", { key: p.name }, /* @__PURE__ */ h("td", { className: "p", "data-l": "Prop" }, /* @__PURE__ */ h("code", null, p.name), !p.optional && /* @__PURE__ */ h("sup", { title: "Required" }, "*")), /* @__PURE__ */ h("td", { className: "ty", "data-l": "Type" }, /* @__PURE__ */ h("code", null, p.type)), /* @__PURE__ */ h("td", { className: "df", "data-l": "Default" }, p.def ? /* @__PURE__ */ h("code", null, p.def) : null), /* @__PURE__ */ h("td", { className: "ds", "data-l": "Description" }, p.doc || null)))))));
}
function pageMarkdown(p) {
  let md = `# ${p.name}

${p.desc}

`;
  if (p.simple) md += "## Usage\n\n```jsx\n" + fullCode(p.name, p.simple.code) + "\n```\n\n";
  if (p.hero) md += "## Implementation\n\n```jsx\n" + fullCode(p.name, p.hero.code) + "\n```\n\n";
  if (p.when) md += "## When to use\n\n" + p.when.map((w) => "- " + w).join("\n") + "\n\n## When not to use\n\n" + p.whenNot.map((w) => "- " + w).join("\n") + "\n\n";
  for (const i of p.props || []) {
    const d = D.ifaces[i];
    if (!d) continue;
    md += `## ${i}

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
` + d.props.map((x) => `| ${x.name}${x.optional ? "" : "*"} | \`${x.type.replace(/\|/g, "\\|")}\` | ${x.def || "\u2014"} | ${x.doc || ""} |`).join("\n") + "\n\n";
  }
  if (p.rules) md += "## " + (p.rulesTitle || "Feedback after a click") + "\n\n" + p.rules.map((w) => "- " + w).join("\n") + "\n\n";
  if (p.keyboard && p.keyboard.length) md += "## Keyboard\n\n" + p.keyboard.map(([k, a]) => `- **${k}**: ${a}`).join("\n") + "\n\n";
  if (p.a11y) md += "## Accessibility\n\n" + p.a11y.map((a) => "- " + a).join("\n") + "\n";
  return md;
}
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function sectionsFor(p) {
  if (p.kind === "impl") return [["built-with", "Built with"], ["code", "Code"]];
  const s = [["usage", "Usage"], ["guidance", "When to use"]];
  if (p.examples.length) s.push(["examples", "Examples"], ...p.examples.map((e) => ["ex-" + slugify(e.title), e.title, true]));
  s.push(["api", "API reference"]);
  if (p.keyboard && p.keyboard.length) s.push(["keyboard", "Keyboard"]);
  s.push(["accessibility", "Accessibility"]);
  if (p.motion) s.push(["motion", "Motion"]);
  if (p.related) s.push(["related", "Related"]);
  return s;
}
function ImplPage({ p }) {
  return /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h(Specimen, { ex: p.hero, name: p.name, big: true }), /* @__PURE__ */ h("h2", { id: "built-with" }, "Built with"), /* @__PURE__ */ h("p", { className: "sub" }, "Each piece is a Simple component; open its page for props and rules."), /* @__PURE__ */ h("div", { className: "dx-row" }, p.uses.map((s) => /* @__PURE__ */ h(DS.Chip, { key: s, href: "#" + s }, pageBy(s).name))), /* @__PURE__ */ h("h2", { id: "code" }, "Code"), /* @__PURE__ */ h(Code, { code: fullCode(p.name, p.hero.code), solo: true }));
}
function ComponentPage({ p }) {
  return /* @__PURE__ */ h(Fragment, null, p.play ? /* @__PURE__ */ h(Playground, { p }) : /* @__PURE__ */ h(Specimen, { ex: p.simple || p.hero, name: p.name, big: true }), p.usedIn && /* @__PURE__ */ h("p", { className: "usedin" }, "Used in ", p.usedIn.map((s, i) => /* @__PURE__ */ h(Fragment, { key: s }, i > 0 && ", ", /* @__PURE__ */ h("a", { href: "#" + s }, pageBy(s).name)))), /* @__PURE__ */ h("h2", { id: "usage" }, "Usage"), /* @__PURE__ */ h("p", { className: "sub" }, "Add this code to your file, then use the component. First-time setup is on the ", /* @__PURE__ */ h("a", { href: "#installation" }, "Installation"), " page."), /* @__PURE__ */ h(Code, { code: fullCode(p.name, (p.simple || p.hero).code), solo: true }), p.slug === "toast" && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("p", { className: "sub" }, "Mount ", /* @__PURE__ */ h("code", null, "<Toaster />"), " once near the root. The ", /* @__PURE__ */ h("code", null, "toast"), " function:"), /* @__PURE__ */ h(Code, { code: p.api, solo: true })), /* @__PURE__ */ h("h2", { id: "guidance" }, "When to use"), /* @__PURE__ */ h("div", { className: "dodont" }, /* @__PURE__ */ h("div", { className: "dd" }, /* @__PURE__ */ h("b", null, "Use it for"), /* @__PURE__ */ h("ul", null, p.when.map((w) => /* @__PURE__ */ h("li", { key: w }, w)))), /* @__PURE__ */ h("div", { className: "dd no" }, /* @__PURE__ */ h("b", null, "Not for"), /* @__PURE__ */ h("ul", null, p.whenNot.map((w) => /* @__PURE__ */ h("li", { key: w }, w))))), /* @__PURE__ */ h("h2", { id: "api" }, "API reference"), /* @__PURE__ */ h("p", { className: "sub" }, "Every setting the component accepts. Ones marked ", /* @__PURE__ */ h("span", { style: { color: "var(--color-text-negative)" } }, "*"), " are required."), p.props.map((i) => /* @__PURE__ */ h(PropsTable, { key: i, iface: i })), p.keyboard && p.keyboard.length > 0 && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "keyboard" }, "Keyboard"), /* @__PURE__ */ h("div", { className: "tbl" }, /* @__PURE__ */ h("table", null, /* @__PURE__ */ h("thead", null, /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h("th", null, "Key"), /* @__PURE__ */ h("th", null, "Action"))), /* @__PURE__ */ h("tbody", null, p.keyboard.map(([k, a]) => /* @__PURE__ */ h("tr", { key: k }, /* @__PURE__ */ h("td", { className: "k" }, k.split(" / ").map((x, i) => /* @__PURE__ */ h(Fragment, { key: x }, i > 0 && " ", /* @__PURE__ */ h("kbd", { className: "kbd" }, x)))), /* @__PURE__ */ h("td", null, a))))))), /* @__PURE__ */ h("h2", { id: "accessibility" }, "Accessibility"), /* @__PURE__ */ h("ul", null, p.a11y.map((a) => /* @__PURE__ */ h("li", { key: a }, a))), p.motion && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "motion" }, "Motion"), /* @__PURE__ */ h("p", { className: "sub" }, p.motion)), p.related && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "related" }, "Related"), /* @__PURE__ */ h("div", { className: "dx-row" }, p.related.map((r) => {
    const q = LIVE.find((x) => x.slug === r);
    if (!q) return null;
    return /* @__PURE__ */ h(DS.Chip, { key: r, href: "#" + r }, q.name);
  }))));
}
function plainCode(code) {
  return highlight(code).replace(/<span class="l">([\s\S]*?)<\/span>(?=<span class="l">|$)/g, "$1\n");
}
const ToolsCtx = React.createContext(null);
function TopTools({ children, afterShape }) {
  const t = React.useContext(ToolsCtx);
  if (!t) return null;
  const sq = t.shape === "square", dark = t.theme === "dark";
  return /* @__PURE__ */ h("div", { className: "tools" }, /* @__PURE__ */ h(DS.Tooltip, { content: sq ? "Shape: Square" : "Shape: Rounded", side: "bottom" }, /* @__PURE__ */ h("button", { className: "ico", "aria-label": sq ? "Switch previews to rounded" : "Switch previews to square", "aria-pressed": sq, onClick: () => t.setShape(sq ? "rounded" : "square") }, /* @__PURE__ */ h(Svg, { n: sq ? "square" : "circle" }))), afterShape, /* @__PURE__ */ h(DS.Tooltip, { content: dark ? "Light theme" : "Dark theme", side: "bottom" }, /* @__PURE__ */ h("button", { className: "ico", "aria-label": dark ? "Switch to light theme" : "Switch to dark theme", onClick: () => t.setTheme(dark ? "light" : "dark") }, /* @__PURE__ */ h(Svg, { n: dark ? "moon" : "sun" }))), children);
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const CURSOR_SVG = '<img src="pointer.svg" width="19.15" height="20.06" alt="" draggable="false">';
const PICK = 'button:not([disabled]), input:not([disabled]):not([type=hidden]), textarea:not([disabled]), [role=switch], [role=checkbox], [role=radio], [role=tab], [role=slider], [role=combobox], a[href], [tabindex="0"]';
function visibleIn(root, sel) {
  return [...root.querySelectorAll(sel)].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.height > 4 && getComputedStyle(el).visibility !== "hidden" && !el.closest('[inert],[aria-hidden="true"]');
  });
}
function fire(el, type, x, y, extra) {
  const P = type.startsWith("pointer") && window.PointerEvent ? PointerEvent : MouseEvent;
  el.dispatchEvent(new P(type, { bubbles: true, cancelable: true, composed: true, clientX: x, clientY: y, pointerId: 1, pointerType: "mouse", isPrimary: true, button: 0, buttons: type.endsWith("down") ? 1 : 0, ...extra }));
}
function setNativeValue(el, v) {
  const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, "value").set.call(el, v);
  el.dispatchEvent(new Event("input", { bubbles: true }));
}
async function dragFileFilm(stage, zone, cancelled, cur, reduce) {
  const sr = stage.getBoundingClientRect(), zr = zone.getBoundingClientRect();
  const chip = document.createElement("div");
  chip.className = "sim-file";
  chip.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2z"/><path d="M9 13h6M9 17h6"/></svg><span>Payroll-december.csv</span>';
  cur.appendChild(chip);
  const place = (x2, y2, ms) => {
    cur.style.transitionDuration = (reduce ? 0 : ms) + "ms";
    cur.style.transform = `translate(${x2}px, ${y2}px)`;
  };
  place(sr.right - 60, sr.bottom - 50, 0);
  await wait(30);
  cur.classList.add("is-in", "is-drag");
  await wait(450);
  const file = new File([new Uint8Array(186240)], "Payroll-december.csv", { type: "text/csv" });
  const dt = new DataTransfer();
  dt.items.add(file);
  const drag = (type, x2, y2) => zone.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, clientX: x2, clientY: y2, dataTransfer: dt }));
  const x = zr.left + zr.width / 2, y = zr.top + zr.height / 2;
  place(x, y, 900);
  await wait(reduce ? 60 : 520);
  if (cancelled()) return chip.remove();
  drag("dragenter", x, y);
  for (let i = 0; i < 6 && !cancelled(); i++) {
    drag("dragover", x, y);
    await wait(90);
  }
  await wait(reduce ? 100 : 500);
  if (cancelled()) return chip.remove();
  cur.classList.add("is-down");
  drag("drop", x, y);
  await wait(120);
  cur.classList.remove("is-down", "is-drag");
  chip.classList.add("is-gone");
  await wait(260);
  chip.remove();
  await wait(reduce ? 300 : 3e3);
  if (!cancelled()) {
    place(sr.right - 40, sr.bottom - 40, 600);
    await wait(650);
  }
  cur.classList.remove("is-in");
  await wait(220);
}
function isActiveCtl(el) {
  const on = (n) => el.getAttribute(n) === "true";
  if (on("aria-checked") || on("aria-pressed") || on("aria-selected") || on("aria-expanded")) return true;
  if (el.getAttribute("aria-current") && el.getAttribute("aria-current") !== "false") return true;
  if (el.tagName === "INPUT" && (el.type === "checkbox" || el.type === "radio") && el.checked) return true;
  if (el.getAttribute("data-state") === "open" || el.getAttribute("data-state") === "checked" || el.getAttribute("data-state") === "active") return true;
  if (el.hasAttribute("data-selected") || el.hasAttribute("data-checked") || el.hasAttribute("data-pressed")) return true;
  if (el.getAttribute("aria-disabled") === "true") return true;
  return false;
}
async function playFilm(stage, cancelled) {
  if (!stage) return;
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cur = document.createElement("div");
  cur.id = "sim-cursor";
  cur.className = "sim-cursor";
  cur.innerHTML = CURSOR_SVG;
  document.body.appendChild(cur);
  const noNav = (e) => {
    const l = e.target.closest && e.target.closest("a[href]");
    if (l) e.preventDefault();
  };
  document.addEventListener("click", noNav, true);
  try {
    await filmSteps(stage, cancelled, cur, reduce);
  } finally {
    document.removeEventListener("click", noNav, true);
    cur.remove();
  }
}
async function filmSteps(stage, cancelled, cur, reduce) {
  const zone = stage.querySelector(".pg-upload__zone");
  if (zone) return dragFileFilm(stage, zone, cancelled, cur, reduce);
  const sr = stage.getBoundingClientRect();
  let cx = sr.right - 40, cy = sr.bottom - 40;
  const place = (x, y, ms) => {
    cur.style.transitionDuration = (reduce ? 0 : ms) + "ms";
    cur.style.transform = `translate(${x}px, ${y}px)`;
    cx = x;
    cy = y;
  };
  place(cx, cy, 0);
  await wait(30);
  cur.classList.add("is-in");
  await wait(350);
  const moveTo = async (el) => {
    const r = el.getBoundingClientRect();
    const x = r.left + Math.min(r.width / 2, 28 + r.width / 4), y = r.top + r.height / 2;
    place(x, y, 650);
    await wait(reduce ? 120 : 700);
    if (cancelled()) return null;
    for (const t of ["pointerover", "pointerenter", "mouseover", "mouseenter", "pointermove", "mousemove"]) fire(el, t, x, y);
    el.classList.add("is-hover", "sim-hover");
    return [x, y];
  };
  const leave = (el, x, y) => {
    for (const t of ["pointerout", "pointerleave", "mouseout", "mouseleave"]) fire(el, t, x, y);
    el.classList.remove("is-hover", "sim-hover");
  };
  const click = async (el, x, y) => {
    cur.classList.add("is-down");
    fire(el, "pointerdown", x, y);
    fire(el, "mousedown", x, y);
    if (el.focus) el.focus({ preventScroll: true });
    await wait(150);
    cur.classList.remove("is-down");
    fire(el, "pointerup", x, y);
    fire(el, "mouseup", x, y);
    el.click();
  };
  const type = async (el, text) => {
    setNativeValue(el, "");
    for (const ch of text) {
      if (cancelled()) return;
      setNativeValue(el, el.value + ch);
      await wait(reduce ? 10 : 70);
    }
  };
  const menuTrig = stage.querySelector(".pg-menu-wrap__trigger > *");
  if (menuTrig) {
    /* Menu: hover only — resting on More opens the list, then the cursor glides down the rows (nothing is picked) */
    const at0 = await moveTo(menuTrig);
    if (at0 && !cancelled()) {
      if (menuTrig.getAttribute("aria-expanded") !== "true") menuTrig.click();
      await wait(reduce ? 120 : 420);
      let prev = null, prevAt = null;
      for (const it of [...document.querySelectorAll(".pg-amenu [role=menuitem]:not([aria-disabled=true])")]) {
        if (cancelled()) break;
        const r = it.getBoundingClientRect(), x = r.left + Math.min(r.width / 2, 40), y = r.top + r.height / 2;
        place(x, y, prev ? 360 : 520);
        await wait(reduce ? 80 : prev ? 380 : 540);
        if (cancelled()) break;
        if (prev) leave(prev, ...prevAt); else leave(menuTrig, ...at0);
        for (const t of ["pointerover", "pointerenter", "mouseover", "mouseenter", "pointermove", "mousemove"]) fire(it, t, x, y);
        prev = it; prevAt = [x, y];
        await wait(reduce ? 200 : 520);
      }
      if (prev) leave(prev, ...prevAt);
    }
    await wait(300);
    if (!cancelled()) { place(sr.right - 40, sr.bottom - 40, 600); await wait(650); }
    cur.classList.remove("is-in");
    await wait(220);
    return;
  }
  const chartTargets = [...stage.querySelectorAll(".pg-chart__col")];
  const parts = chartTargets.length ? chartTargets : [...stage.querySelectorAll(".pg-chart__sl, .pg-chart__seg")];
  if (parts.length) {
    let prev = null, prevAt = null;
    for (const el of parts) {
      if (cancelled()) break;
      const r = el.getBoundingClientRect();
      let x = r.left + r.width / 2, y = r.top + r.height / 2;
      if (el.classList.contains("pg-chart__col")) {
        const s2 = el.ownerSVGElement.getBoundingClientRect();
        y = s2.top + s2.height * 0.45;
      }
      if (el.classList.contains("pg-chart__sl")) {
        const b = el.getBBox(), sv = el.ownerSVGElement.getBoundingClientRect(), k = sv.width / 140;
        const ang = Math.atan2(b.y + b.height / 2 - 70, b.x + b.width / 2 - 70);
        x = sv.left + (70 + 49 * Math.cos(ang)) * k;
        y = sv.top + (70 + 49 * Math.sin(ang)) * k;
      }
      place(x, y, prev ? 420 : 650);
      await wait(reduce ? 80 : prev ? 440 : 700);
      if (cancelled()) break;
      if (prev) leave(prev, ...prevAt);
      for (const t of ["pointerover", "pointerenter", "mouseover", "pointermove"]) fire(el, t, x, y);
      prev = el;
      prevAt = [x, y];
      await wait(reduce ? 200 : 560);
    }
    if (prev && prevAt) leave(prev, ...prevAt);
    await wait(400);
    if (!cancelled()) {
      place(sr.right - 40, sr.bottom - 40, 600);
      await wait(650);
    }
    cur.classList.remove("is-in");
    await wait(220);
    return;
  }
  const done = /* @__PURE__ */ new Set();
  const startOn = new Set(visibleIn(stage, PICK).filter(isActiveCtl));
  let last = null;
  for (let step = 0; step < 3 && !cancelled(); step++) {
    const els = visibleIn(stage, PICK).filter((e) => !done.has(e) && !startOn.has(e) && !e.closest(".sim-skip") && !isActiveCtl(e) && (!last || !stage.contains(last) || last.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING));
    const el = els[0];
    if (!el) break;
    done.add(el);
    last = el;
    const at = await moveTo(el);
    if (!at) break;
    await wait(500);
    if (cancelled()) break;
    const tag = el.tagName;
    if (tag === "INPUT" && !/checkbox|radio|range|file|color/.test(el.type) || tag === "TEXTAREA") {
      await click(el, ...at);
      const hint = (el.labels && el.labels[0] && el.labels[0].textContent || el.getAttribute("aria-label") || el.placeholder || "").toLowerCase();
      await type(el, el.type === "search" || /search|find|filter/.test(hint) ? "Invoices" : el.type === "email" || /mail/.test(hint) ? "maya@example.com" : el.type === "number" || /amount|price|qty|seats/.test(hint) ? "24" : /name/.test(hint) ? "Maya Chen" : /password/.test(hint) || el.type === "password" ? "sunrise42" : /message|ask|reply|comment|note|description/.test(hint) || el.tagName === "TEXTAREA" ? "Can you summarise last week?" : "Hello there");
      await wait(700);
    } else {
      await click(el, ...at);
      await wait(600);
      const opts = visibleIn(document, "[role=option]:not([aria-disabled=true]), [role=menuitem]:not([aria-disabled=true]), [role=menuitemradio], [role=menuitemcheckbox]").filter((o) => !o.closest(".wb-props, .side, .wb-head"));
      if (opts.length && !cancelled()) {
        const o = opts[Math.min(1, opts.length - 1)];
        const at2 = await moveTo(o);
        if (!at2) break;
        await wait(350);
        await click(o, ...at2);
        leave(o, ...at2);
        await wait(700);
      } else await wait(1400);
    }
    leave(el, ...at);
    if (stage.querySelector("[aria-busy=true]")) {
      await wait(3200);
      break;
    }
  }
  if (!cancelled()) {
    place(sr.right - 40, sr.bottom - 40, 600);
    await wait(650);
  }
  cur.classList.remove("is-in");
  await wait(220);
}
/* several toggle components in a row (Chip page): each click flips its own selected state */
function ToggleRow({ C, E, props, first }) {
  const [on, setOn] = useState(first ? [E.values[0]] : []);
  const { selected, ...rest } = props;
  return /* @__PURE__ */ h("div", { className: "wb-each", style: { gap: E.gap } }, E.values.map((v) => /* @__PURE__ */ h(C, { key: v, ...rest, selected: on.includes(v), onClick: () => setOn(on.includes(v) ? on.filter((x) => x !== v) : [...on, v]) }, v)));
}
function Workbench({ p, SEQ, idx }) {
  const [view, setView] = useState("preview");
  useEffect(() => {
    setView("preview");
  }, [p.slug]);
  const pl = p.play;
  const ex = p.simple || p.hero;
  const ctrls = pl ? playControls(pl) : [];
  const init = () => Object.fromEntries(ctrls.map((c) => [c.p, c.d]));
  const [vals, setVals] = useState(init);
  const round = React.useContext(ShapeCtx) !== "square";
  const [panel, setPanel] = useState(!(pl && pl.closed));
  const [k, setK] = useState(0);
  const [phase, setPhase] = useState("idle");
  const [tick, setTick] = useState(0);
  const [gone, setGone] = useState([]);
  const [extra, setExtra] = useState([]);
  const sim = !!(pl && pl.simulate);
  useEffect(() => {
    if (!sim) return void 0;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return void 0;
    const t = setInterval(() => setTick((n) => (n + 1) % 40), 120);
    return () => clearInterval(t);
  }, [sim]);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const runDemo = () => {
    if (phase !== "idle") return;
    timers.current.forEach(clearTimeout);
    setPhase("press");
    const at = (ms, ph) => setTimeout(() => setPhase(ph), ms);
    const flow = pl && pl.demoIcon ? pl.demoIcon[vals.icon] || "none" : "submit";
    timers.current = {
      check: () => [at(120, "done"), at(1920, "idle")],
      // Copy: instant, nothing else shows it worked
      "load-check": () => [at(150, "loading"), at(1050, "done"), at(2650, "idle")],
      // Download: takes a moment, then saved
      "load": () => [at(150, "loading"), at(1650, "idle")],
      // Retry, Generate: the result shows elsewhere
      hide: () => [at(120, "gone"), at(1320, "idle")],
      // Close: the thing it closes goes away
      none: () => [at(720, "idle")],
      submit: () => [at(180, "loading"), at(1580, "done"), at(3580, "idle")]
    }[flow]();
  };
  let full, stage, upBusy = false;
  if (pl) {
    let props2 = playProps(pl, vals);
    if (pl.labels) props2 = { label: pl.labels[vals.icon] || "Action", ...props2 };
    if (pl.baseBy) for (const [key, map] of Object.entries(pl.baseBy)) props2 = { ...props2, ...Object.fromEntries(Object.entries(map[vals[key]] || {}).filter(([pk]) => !ctrls.some((c) => c.p === pk && c.t === "switch" && !vals[pk]))) };
    props2 = Object.fromEntries(Object.entries(props2).filter(([, v]) => v !== void 0 && v !== "$none"));
    const kc = ctrls.find((c) => c.p === "children" && c.t === "switch");
    const cbKey = pl.childrenBy && Object.keys(pl.childrenBy)[0];
    const label = cbKey ? pl.childrenBy[cbKey][vals[cbKey]] : kc ? vals.children ? kc.on : kc.off : vals.children !== void 0 ? vals.children : pl.children;
    const tip2 = pl.tooltip ? props2[pl.tooltip] : null;
    const E = pl.each;
    const tAttrs = Object.entries(props2).filter(([k2]) => k2 !== "selected").map(([k2, v2]) => " " + attr(k2, v2)).join("");
    const one = E && E.toggle ? `function Example() {
  const [on, setOn] = React.useState(${JSON.stringify(vals.selected ? [E.values[0]] : []).replace(/"/g, "'")});
  const toggle = (v) => setOn(on.includes(v) ? on.filter((x) => x !== v) : [...on, v]);
  return (
    <div style={{ display: 'flex', gap: ${E.gap} }}>
      {${JSON.stringify(E.values).replace(/"/g, "'").replace(/,/g, ", ")}.map((v) => (
        <${pl.c} key={v}${tAttrs} selected={on.includes(v)} onClick={() => toggle(v)}>{v}</${pl.c}>
      ))}
    </div>
  );
}` : E ? `<div style={{ display: 'flex', gap: ${E.gap} }}>
${E.values.map((v) => "  " + playCode(pl, { [E.p]: v, ...props2 })).join("\n")}
</div>` : playCode({ ...pl, children: isEl(label) ? "\n  " + elCode(label, "  ") + "\n" : label }, props2);
    const bare = tip2 ? `<Tooltip content=${JSON.stringify(tip2)}>
${one.split("\n").map((l) => "  " + l).join("\n")}
</Tooltip>` : one;
    const code2 = wrapShape(bare, round);
    const C = DS[pl.c];
    const liveProps = Object.fromEntries(Object.entries(props2).map(([key, v]) => [key, typeof v === "string" && v.startsWith("$var:") ? deepLive((pl.vars || {})[v.slice(5)]) : live(v)]));
    let kids = isEl(label) || Array.isArray(label) && label.every(isEl) ? live(label) : label;
    if (pl.simulate && pl.c === "FileUpload") {
      const defs = Array.isArray(liveProps.defaultFiles) ? liveProps.defaultFiles : [];
      liveProps.onChange = (next2) => {
        setGone(defs.map((f) => f.name).filter((nm) => !next2.some((x) => x.name === nm)));
        setExtra(next2.filter((x) => !defs.some((f) => f.name === x.name)).map((x) => x.t0 || x.status === "error" ? x : { ...x, t0: Date.now() }));
      };
      const now = Date.now();
      liveProps.files = [...defs.filter((f) => !gone.includes(f.name)).map((f) => {
        if (f.status !== "uploading") return f;
        const pr = Math.min(100, (f.progress || 0) + tick * 1.5);
        return pr >= 100 ? { ...f, status: "done", progress: 100 } : { ...f, progress: pr };
      }), ...extra.map((f) => {
        if (!f.t0) return f;
        const pr = Math.min(100, (now - f.t0) / 26);
        return pr >= 100 ? { ...f, status: "done", progress: 100 } : { ...f, status: "uploading", progress: pr };
      })];
      upBusy = extra.some((f) => f.t0 && now - f.t0 < 2600);
      delete liveProps.defaultFiles;
    }
    if ((pl.demo || pl.demoIcon) && !vals.disabled && !vals.loading) {
      liveProps.onClick = runDemo;
      if (phase === "loading") liveProps.loading = true;
      if (phase === "done") {
        liveProps.icon = /* @__PURE__ */ h(DS.Icons.Check, null);
        if (pl.demo) kids = pl.demo;
      }
      if (phase === "gone") liveProps.className = "wb-gone";
    }
    const decl = Object.entries(pl.vars || {}).filter(([n, v]) => Array.isArray(v) && code2.includes("{" + n + "}")).map(([n, v]) => `const ${n} = [
${v.map((x) => "  " + lit(x)).join(",\n")}
];

`).join("");
    full = `const { ${[.../* @__PURE__ */ new Set([...tip2 ? ["Tooltip"] : [], pl.c, ...[...code2.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]).filter((n) => DS[n] && n !== pl.c && n !== "Icons")]), ...code2.includes("Icons.") ? ["Icons"] : []].join(", ")} } = window.SimpleDS;

${decl}${code2}`;
    stage = /* @__PURE__ */ h("div", { className: "in" + (pl.center ? " is-center" : "") + (upBusy ? " is-up-loading" : ""), "data-shape": round ? "rounded" : "square", style: pl.width ? { width: pl.width, maxWidth: "100%" } : null }, pl.frame ? /* @__PURE__ */ h("div", { className: "wb-frame" }, /* @__PURE__ */ h(Boundary, { key: JSON.stringify(vals) + k }, kids ? /* @__PURE__ */ h(C, { ...liveProps }, kids) : /* @__PURE__ */ h(C, { ...liveProps }))) : /* @__PURE__ */ h(Boundary, { key: JSON.stringify(vals) + k }, E && E.toggle ? /* @__PURE__ */ h(ToggleRow, { C, E, props: liveProps, first: !!vals.selected }) : E ? /* @__PURE__ */ h("div", { className: "wb-each", style: { gap: E.gap } }, E.values.map((v) => /* @__PURE__ */ h(C, { key: v, ...liveProps, ...{ [E.p]: v } }))) : tip2 ? /* @__PURE__ */ h(DS.Tooltip, { content: tip2 }, /* @__PURE__ */ h(C, { ...liveProps })) : kids ? /* @__PURE__ */ h(C, { ...liveProps }, kids) : /* @__PURE__ */ h(C, { ...liveProps })));
  } else {
    const C = ex.C;
    full = fullCode(p.name, ex.code);
    stage = /* @__PURE__ */ h("div", { className: "in", "data-shape": round ? "rounded" : "square" }, /* @__PURE__ */ h(Boundary, { key: k }, /* @__PURE__ */ h(C, null)));
  }
  const reset = () => {
    timers.current.forEach(clearTimeout);
    setPhase("idle");
    setGone([]);
    setExtra([]);
    setVals(init());
    setK(k + 1);
  };
  const [playing, setPlaying] = useState(false);
  const stageRef = useRef(null);
  const run = useRef(0);
  const stopPlay = () => {
    run.current++;
    setPlaying(false);
    const c = document.getElementById("sim-cursor");
    if (c) c.remove();
  };
  const startPlay = () => {
    stopPlay();
    timers.current.forEach(clearTimeout);
    setPhase("idle");
    setView("preview");
    setGone([]);
    setExtra([]);
    setK((n) => n + 1);
    setPlaying(true);
    const id = ++run.current;
    setTimeout(() => playFilm(stageRef.current, () => run.current !== id).then(() => {
      if (run.current === id) stopPlay();
    }), 450);
  };
  useEffect(() => stopPlay, [p.slug]);
  const [codeH, setCodeHRaw] = useState(() => {
    try {
      return +localStorage.getItem("sds-code-h") || 252;
    } catch (e) {
      return 252;
    }
  });
  const setCodeH = (v) => {
    const n = Math.round(Math.max(120, Math.min(720, v)));
    setCodeHRaw(n);
    try {
      localStorage.setItem("sds-code-h", n);
    } catch (e) {
    }
  };
  const dragCode = (e) => {
    e.preventDefault();
    const y0 = e.clientY, h0 = codeH, el = e.currentTarget;
    el.setPointerCapture && el.setPointerCapture(e.pointerId);
    document.documentElement.classList.add("is-resizing");
    const move = (ev) => setCodeH(Math.min(h0 + (y0 - ev.clientY), innerHeight - 260));
    const up = () => {
      document.documentElement.classList.remove("is-resizing");
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
    };
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
  };
  const keyCode = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setCodeH(codeH + 24);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setCodeH(codeH - 24);
    }
  };
  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([full + "\n"], { type: "text/javascript" }));
    a.download = p.slug + ".jsx";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1e3);
  };
  const prev = SEQ && idx > 0 ? SEQ[idx - 1] : null, next = SEQ && idx < SEQ.length - 1 ? SEQ[idx + 1] : null;
  const code = view === "code";
  const props = pl && /* @__PURE__ */ h("div", { className: "wb-props-wrap" + (panel ? " is-open" : "") + (playing ? " is-locked" : ""), "aria-hidden": !panel, inert: panel && !playing ? void 0 : "" }, /* @__PURE__ */ h("div", { className: "wb-props", role: "group", "aria-label": "Props", title: playing ? "Stop the film to change the settings" : void 0 }, GROUPS.map((g) => {
    const cs = ctrls.filter((c) => (c.g || GROUP_OF[c.p] || "State") === g);
    if (!cs.length) return null;
    const set = (key, v) => {
      stopPlay();
      setVals({ ...vals, [key]: v });
    };
    return /* @__PURE__ */ h("div", { className: "wb-group", key: g, role: "group", "aria-label": g }, /* @__PURE__ */ h("p", { className: "wb-group__h" }, g), cs.filter((c) => c.t === "text").map((c) => /* @__PURE__ */ h(DS.Input, { key: c.p, label: c.l, size: "sm", value: vals[c.p], onChange: (e) => set(c.p, e && e.target ? e.target.value : e) })), cs.filter((c) => c.t === "select").map((c) => /* @__PURE__ */ h(
      DS.Dropdown,
      {
        key: c.p,
        label: c.l,
        size: "sm",
        value: String(vals[c.p]),
        onChange: (v) => {
          const o = c.o.find(([x]) => String(x) === v);
          const nv = o ? o[0] : v;
          const next2 = { ...vals, [c.p]: nv };
          stopPlay();
          timers.current.forEach(clearTimeout);
          setPhase("idle");
          setVals(next2);
        },
        options: c.o.map(([v, l]) => ({ value: String(v), label: l }))
      }
    )), cs.some((c) => c.t === "switch") && /* @__PURE__ */ h("div", { className: "wb-switches" }, cs.filter((c) => c.t === "switch").map((c) => /* @__PURE__ */ h(DS.Switch, { key: c.p, size: "sm", label: c.l, checked: !!vals[c.p], onChange: (v) => set(c.p, v) }))));
  })));
  const tip = (label, el) => /* @__PURE__ */ h(DS.Tooltip, { content: label, side: "bottom" }, el);
  return /* @__PURE__ */ h("section", { className: "wb wb--card" + (pl && panel && !code ? " has-props" : "") + (code ? " is-code" : "") + (playing ? " is-playing" : ""), "aria-label": p.name + " preview" }, /* @__PURE__ */ h("div", { className: "wb-head" }, /* @__PURE__ */ h("div", { className: "wb-head__l" }, tip(prev ? "Previous: " + prev.name : "Previous", /* @__PURE__ */ h("button", { className: "ico ico--nav", "aria-label": prev ? "Previous page: " + prev.name : "No previous page", disabled: !prev, onClick: () => {
    if (prev) location.hash = prev.slug;
  } }, /* @__PURE__ */ h(Svg, { n: "chevron-left" }))), tip(next ? "Next: " + next.name : "Next", /* @__PURE__ */ h("button", { className: "ico ico--nav", "aria-label": next ? "Next page: " + next.name : "No next page", disabled: !next, onClick: () => {
    if (next) location.hash = next.slug;
  } }, /* @__PURE__ */ h(Svg, { n: "chevron-right" }))), /* @__PURE__ */ h("h1", { className: "wb-head__t" }, p.name)), /* @__PURE__ */ h(TopTools, { afterShape: tip(code ? "Show preview" : "Show code", /* @__PURE__ */ h("button", { "aria-label": code ? "Show preview" : "Show code", className: "ico ico--toggle", "aria-pressed": code, onClick: () => setView(code ? "preview" : "code") }, /* @__PURE__ */ h(Svg, { n: "code" }))) }, tip(playing ? "Stop" : "Play", /* @__PURE__ */ h("button", { className: "ico" + (playing ? " is-on" : ""), "aria-label": playing ? "Stop the interaction film" : "Play the interaction", "aria-pressed": playing, onClick: () => playing ? stopPlay() : startPlay() }, /* @__PURE__ */ h(Svg, { n: playing ? "pause" : "play" }))), tip("Replay", /* @__PURE__ */ h("button", { className: "ico", "aria-label": "Replay the preview", onClick: () => {
    stopPlay();
    setView("preview");
    reset();
  } }, /* @__PURE__ */ h(Svg, { n: "refresh" }))), pl && tip(panel ? "Hide controls" : "Show controls", /* @__PURE__ */ h("button", { className: "ico", "aria-label": panel ? "Hide controls" : "Show controls", "aria-pressed": panel, disabled: code, onClick: () => setPanel(!panel) }, /* @__PURE__ */ h(Svg, { n: "layout-sidebar-right" }))))), /* @__PURE__ */ h("div", { className: "wb-main" }, code ? /* @__PURE__ */ h("div", { className: "wb-codecard" }, /* @__PURE__ */ h("div", { className: "wb-codehead" }, /* @__PURE__ */ h("span", { className: "wb-codehead__t" }, /* @__PURE__ */ h(Svg, { n: "code" }), "Code"), /* @__PURE__ */ h("span", { className: "wb-codehead__acts" }, /* @__PURE__ */ h(DS.Button, { size: "sm", variant: "secondary", icon: /* @__PURE__ */ h(DS.Icons.Download, null), onClick: download }, "Download code"), /* @__PURE__ */ h(CopyBtn, { text: full, label: "Copy code" }))), /* @__PURE__ */ h("pre", { className: "wb-code" }, /* @__PURE__ */ h("code", { dangerouslySetInnerHTML: { __html: plainCode(full) } }))) : /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("div", { className: "wb-stage" + (playing ? " is-film" : ""), ref: stageRef }, stage), props)));
}
function Checks({ items, no }) {
  const I = no ? DS.Icons.X : DS.Icons.Check;
  return /* @__PURE__ */ h("ul", { className: "ws-checks" + (no ? " is-no" : "") }, items.map((t) => /* @__PURE__ */ h("li", { key: t }, /* @__PURE__ */ h("span", { className: "ws-checks__i" }, /* @__PURE__ */ h(I, { size: 16 })), /* @__PURE__ */ h("span", null, t))));
}
function WsProps({ iface }) {
  const def = D.ifaces[iface];
  if (!def) return null;
  return /* @__PURE__ */ h("div", { className: "ws-api", id: "api-" + iface.toLowerCase() }, /* @__PURE__ */ h("p", { className: "ws-api__name" }, iface, def.ext ? ` \xB7 also takes ${def.ext}` : ""), /* @__PURE__ */ h("dl", { className: "ws-plist" }, def.props.map((x) => /* @__PURE__ */ h("div", { className: "ws-pr", key: x.name }, /* @__PURE__ */ h("dt", null, /* @__PURE__ */ h("code", { className: "ws-pr__n" }, x.name, !x.optional && /* @__PURE__ */ h("sup", { title: "Required" }, "*")), /* @__PURE__ */ h("code", { className: "ws-pr__t" }, x.type)), (x.def || x.doc) && /* @__PURE__ */ h("dd", null, x.def && /* @__PURE__ */ h("span", { className: "ws-pr__d" }, "Default ", /* @__PURE__ */ h("code", null, x.def)), x.doc && /* @__PURE__ */ h("span", { className: "ws-pr__x" }, x.doc))))));
}
function WsPager({ SEQ, idx }) {
  const prev = idx > 0 && SEQ[idx - 1], next = idx < SEQ.length - 1 && SEQ[idx + 1];
  const go = (s) => () => {
    location.hash = s;
  };
  return /* @__PURE__ */ h("nav", { className: "ws-pager", "aria-label": "Pages" }, prev ? /* @__PURE__ */ h("div", { className: "ws-pager__prev" }, /* @__PURE__ */ h("small", null, "Previous"), /* @__PURE__ */ h(DS.Button, { variant: "link", size: "sm", icon: /* @__PURE__ */ h(DS.Icons.ArrowLeft, null), onClick: go(prev.slug) }, prev.name)) : /* @__PURE__ */ h("span", null), next && /* @__PURE__ */ h("div", { className: "ws-pager__next" }, /* @__PURE__ */ h("small", null, "Next"), /* @__PURE__ */ h(DS.Button, { variant: "link", size: "sm", iconRight: /* @__PURE__ */ h(DS.Icons.ArrowRight, null), onClick: go(next.slug) }, next.name)));
}
function WsToc({ p }) {
  const items = [["guidance", "Guidelines"], ["api", "API"], ...p.keyboard && p.keyboard.length ? [["keyboard", "Keyboard"]] : [], ["accessibility", "Accessibility"], ...p.motion ? [["motion", "Motion"]] : []];
  const [cur, setCur] = useState(items[0][0]);
  const ref = useRef(null), lock = useRef(0);
  useEffect(() => {
    const box = ref.current && ref.current.closest(".ws-info");
    if (!box) return void 0;
    const spy = () => {
      if (Date.now() < lock.current) return;
      const top = box.getBoundingClientRect().top + 120;
      let c = items[0][0];
      items.forEach(([id]) => {
        const el = box.querySelector("#" + id);
        if (el && el.getBoundingClientRect().top <= top) c = id;
      });
      if (box.scrollTop + box.clientHeight >= box.scrollHeight - 4) c = items[items.length - 1][0];
      setCur(c);
    };
    spy();
    box.addEventListener("scroll", spy, { passive: true });
    return () => box.removeEventListener("scroll", spy);
  }, [p.slug]);
  const go = (id) => (e) => {
    e.preventDefault();
    setCur(id);
    lock.current = Date.now() + 900;
    const box = ref.current.closest(".ws-info"), el = box.querySelector("#" + id);
    if (el) box.scrollTo({ top: el.offsetTop - 72, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return /* @__PURE__ */ h("nav", { className: "ws-toc", "aria-label": "On this page", ref }, items.map(([id, l]) => /* @__PURE__ */ h("a", { key: id, href: "#" + p.slug, className: "ws-toc__a" + (cur === id ? " is-on" : ""), "aria-current": cur === id ? "true" : void 0, onClick: go(id) }, l)));
}
const SHORT = {
  "input": "A single-line pill field with an optional label, icon and hint.",
  "textarea": "A multi-line text field with a label, hint and optional counter.",
  "dropdown": "A form field that opens a menu for one or more values.",
  "chip": "A small pill for quick filters and chosen values.",
  "checkbox": "A 16px box for turning options on or off.",
  "radio": "Round buttons for one choice from a short list.",
  "switch": "A toggle for a setting that takes effect at once.",
  "tabs": "Switch between views as a segmented control or line tabs.",
  "banner": "An inline callout for errors, warnings, info and success.",
  "toast": "A pill that slides in after an action with a short message.",
  "tooltip": "A small dark pill that names a control on hover or focus.",
  "skeleton": "Grey placeholders with a slow shimmer while content loads.",
  "spinner": "A small ring that turns while something loads.",
  "button": "A pill-shaped button for actions, in four looks.",
  "search-bar": "A text field set up for search.",
  "tool-call": "One row per tool an agent called, with its status.",
  "table": "Rows of records with sortable columns and row selection.",
  "breadcrumbs": "The trail from the top of the app to the current page.",
  "pagination": "Move through long lists a page at a time.",
  "segmented-control": "Two to four options in one pill with a sliding thumb.",
  "combobox": "A text field with a list that filters as you type.",
  "slider": "Drag along a track to pick a number or a range.",
  "stepper": "A number field with \u2212 and + buttons for small changes.",
  "rating-control": "Stars for a score from 1 to 5, with a word per level.",
  "editable-text": "Text that turns into a field for renaming in place.",
  "file-upload": "A drop zone plus the list of picked files.",
  "link": "Underlined text that goes to another page or site.",
  "date-picker": "A field with a month calendar for a date or a range.",
  "time-picker": "A field with a list of times in 12- or 24-hour format.",
  "color-picker": "A colour panel with presets and a custom picker.",
  "modal": "A dialog above the page for a short task or decision.",
  "avatar": "A round picture of a person or agent.",
  "card": "A white panel that groups related content.",
  "sidebar-item": "One sidebar row with an icon, a label and states.",
  "accordion": "Questions that open to their answers, like a FAQ.",
  "thinking-state": "Shows each step an agent takes while it thinks.",
  "thinking-mark": "The animated mark for AI thinking.",
  "approval-request": "Asks a person to approve an agent's action first.",
  "draft-message": "A message an agent drafted, to read, edit and send.",
  "streaming-message": "A chat message that streams in and shows its sources.",
  "agent-run-timeline": "Every step of an agent run, with timing and failures.",
  "agent-handoff": "One agent passing a task and its context to another.",
  "context-meter": "How full the conversation memory is, and what goes first.",
  "model-picker": "Choose a model while seeing its cost and speed.",
  "agent-inbox": "A queue of decisions from agents, waiting for a person.",
  "rolling-number": "A number whose digits roll to their new value.",
  "composer": "The pill field where people ask an agent something.",
  "message-actions": "Copy, download and feedback under an agent's answer.",
  "conversation-header": "The bar above a conversation with an agent.",
  "thought-process": "A one-line link to an agent's reasoning.",
  "popover": "A floating panel opened from a button.",
  "menu": "A list of actions opened from a button.",
  "badge": "A small count or dot on an icon, avatar or tab.",
  "progress-bar": "Shows how far a task has got.",
  "divider": "A 1px line between groups of content.",
  "empty-state": "What a list or panel shows when it is empty.",
  "drawer": "A panel that slides in over a dimmed page.",
  "icon-button": "A round button with only an icon.",
  "text-field": "A single-line pill field with an optional label, icon and hint.",
  "select": "A field for picking one option from a list.",
  "radio-button": "Round buttons for one choice from a short list.",
  "tab": "Switch between views as a segmented control or line tabs.",
  "status-pill": "A small pill that shows the state of a task or run.",
  "chart": "A titled card with a breakdown, line, bar or pie chart."
};
function DcList({ items, no }) {
  return /* @__PURE__ */ h("ul", { className: "dc-list" + (no ? " is-no" : "") }, items.map((w) => /* @__PURE__ */ h("li", { key: w }, /* @__PURE__ */ h(Svg, { n: no ? "x" : "check" }), w)));
}
function DcProps({ iface }) {
  const def = D.ifaces[iface];
  if (!def) return null;
  return /* @__PURE__ */ h("div", { className: "dc-api", id: "api-" + iface.toLowerCase() }, /* @__PURE__ */ h("p", { className: "dc-api__name" }, iface, def.ext ? ` \xB7 also takes ${def.ext}` : ""), /* @__PURE__ */ h("div", { className: "dc-tbl" }, /* @__PURE__ */ h("table", null, /* @__PURE__ */ h("thead", null, /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h("th", null, "Prop"), /* @__PURE__ */ h("th", null, "Type"), /* @__PURE__ */ h("th", null, "Default"), /* @__PURE__ */ h("th", null, "Description"))), /* @__PURE__ */ h("tbody", null, def.props.map((x) => /* @__PURE__ */ h("tr", { key: x.name }, /* @__PURE__ */ h("td", { className: "p", "data-l": "Prop" }, /* @__PURE__ */ h("code", { className: "dc-code" }, x.name), !x.optional && /* @__PURE__ */ h("sup", { title: "Required" }, "*")), /* @__PURE__ */ h("td", { className: "ty", "data-l": "Type" }, /* @__PURE__ */ h("code", null, x.type)), /* @__PURE__ */ h("td", { className: "df", "data-l": "Default" }, x.def ? /* @__PURE__ */ h("code", { className: "dc-code is-val" }, x.def) : /* @__PURE__ */ h("span", { className: "dc-none" }, "\u2014")), /* @__PURE__ */ h("td", { className: "ds", "data-l": "Description" }, x.doc || /* @__PURE__ */ h("span", { className: "dc-none" }, "\u2014"))))))));
}
function DocCard({ p, SEQ, idx }) {
  const prev = idx > 0 && SEQ[idx - 1], next = idx < SEQ.length - 1 && SEQ[idx + 1];
  const kb = p.keyboard && p.keyboard.length > 0;
  return /* @__PURE__ */ h("article", { className: "dc", "aria-label": p.name + " documentation" }, /* @__PURE__ */ h("div", { className: "dc-in" }, /* @__PURE__ */ h("h1", { className: "dc-h1" }, p.name), (SHORT[p.slug] || p.desc) && /* @__PURE__ */ h("p", { className: "dc-lede" }, SHORT[p.slug] || p.desc), /* @__PURE__ */ h("div", { className: "dc-body" }, p.usedIn && /* @__PURE__ */ h("p", { className: "dc-used" }, "Used in ", p.usedIn.map((s, i) => /* @__PURE__ */ h(Fragment, { key: s }, i > 0 && ", ", /* @__PURE__ */ h("a", { href: "#" + s }, pageBy(s).name)))), (p.simple || p.hero) && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "usage", className: "dc-h2 is-lg" }, "Usage"), /* @__PURE__ */ h("p", { className: "dc-p" }, "Add this code to your file, then use the component. First-time setup is on the ", /* @__PURE__ */ h("a", { href: "#installation" }, "Installation"), " page.")), p.when && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "guidance", className: "dc-h2 is-lg" }, "When to use"), /* @__PURE__ */ h("div", { className: "dc-when" }, /* @__PURE__ */ h("p", { className: "dc-cap" }, "Use it for"), /* @__PURE__ */ h(DcList, { items: p.when }), p.whenNot && p.whenNot.length > 0 && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("p", { className: "dc-cap" }, "Not for"), /* @__PURE__ */ h(DcList, { items: p.whenNot, no: true })))), p.props && p.props.length > 0 && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "api", className: "dc-h2" }, "API reference"), /* @__PURE__ */ h("p", { className: "dc-p" }, "Every setting the component accepts. Ones marked ", /* @__PURE__ */ h("span", { className: "dc-req" }, "*"), " are required."), /* @__PURE__ */ h("div", { className: "dc-apis" }, p.props.map((i) => /* @__PURE__ */ h(DcProps, { key: i, iface: i })))), kb && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "keyboard", className: "dc-h2" }, "Keyboard"), /* @__PURE__ */ h("dl", { className: "dc-kb" }, p.keyboard.map(([k, a]) => /* @__PURE__ */ h("div", { key: k }, /* @__PURE__ */ h("dt", null, k.split(" / ").map((x) => /* @__PURE__ */ h("kbd", { key: x, className: "dc-kbd" }, x))), /* @__PURE__ */ h("dd", null, a))))), p.a11y && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "accessibility", className: "dc-h2" }, "Accessibility"), /* @__PURE__ */ h(DcList, { items: p.a11y })), p.motion && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "motion", className: "dc-h2" }, "Motion"), /* @__PURE__ */ h("p", { className: "dc-p" }, p.motion)), p.related && p.related.length > 0 && /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "related", className: "dc-h2" }, "Related"), /* @__PURE__ */ h("div", { className: "dc-rel" }, p.related.map((r) => {
    const q = LIVE.find((x) => x.slug === r);
    return q ? /* @__PURE__ */ h("a", { key: r, className: "dc-chip", href: "#" + r }, q.name) : null;
  }))), /* @__PURE__ */ h("nav", { className: "dc-pager", "aria-label": "Pages" }, prev ? /* @__PURE__ */ h("a", { className: "dc-pg", href: "#" + prev.slug }, /* @__PURE__ */ h("small", null, "Previous"), /* @__PURE__ */ h("span", null, /* @__PURE__ */ h(Svg, { n: "arrow-left" }), prev.name)) : /* @__PURE__ */ h("span", null), next ? /* @__PURE__ */ h("a", { className: "dc-pg is-next", href: "#" + next.slug }, /* @__PURE__ */ h("small", null, "Next"), /* @__PURE__ */ h("span", null, next.name, /* @__PURE__ */ h(Svg, { n: "arrow-right" }))) : /* @__PURE__ */ h("span", null)))));
}
function Workspace({ p, SEQ, idx }) {
  const impl = p.kind === "impl";
  const name = p.component || p.name;
  const imp = impl ? null : `const { ${usedNames((p.simple || p.hero).code, p.name) || name} } = window.SimpleDS;`;
  return /* @__PURE__ */ h("div", { className: "ws" }, /* @__PURE__ */ h(Workbench, { p, SEQ, idx }), /* @__PURE__ */ h(DocCard, { p, SEQ, idx }));
}
const REG = {
  button: ["button"],
  "icon-button": ["icon-button"],
  link: ["link"],
  menu: ["menu"],
  "text-field": ["field", "input"],
  textarea: ["field", "textarea"],
  "search-bar": ["search-bar"],
  select: ["field", "select"],
  combobox: ["field", "combobox"],
  checkbox: ["checkbox"],
  radio: ["radio-group"],
  "radio-button": ["radio-group"],
  switch: ["switch"],
  chip: ["chip"],
  slider: ["slider"],
  stepper: ["stepper"],
  "rating-control": ["rating"],
  "editable-text": ["editable-text"],
  "file-upload": ["file-upload"],
  "date-picker": ["date-picker"],
  "time-picker": ["time-picker"],
  "color-picker": ["color-picker"],
  breadcrumbs: ["breadcrumbs"],
  pagination: ["pagination"],
  tab: ["tabs"],
  tabs: ["tabs"],
  "segmented-control": ["tabs"],
  "sidebar-item": ["sidebar-item"],
  accordion: ["accordion"],
  table: ["table"],
  "status-pill": ["status-pill"],
  avatar: ["avatar"],
  badge: ["badge"],
  card: ["card"],
  divider: ["divider"],
  "empty-state": ["empty-state"],
  banner: ["banner"],
  toast: ["toast"],
  tooltip: ["tooltip"],
  popover: ["popover"],
  modal: ["modal"],
  drawer: ["drawer"],
  "progress-bar": ["progress-bar"],
  spinner: ["spinner"],
  skeleton: ["skeleton"]
};
function CopyIcon({ text }) {
  const [done, setDone] = useState(false);
  const go = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1400);
    } catch (e) {
      DS.toast.error("Copy was blocked by the browser");
    }
  };
  return /* @__PURE__ */ h("button", { type: "button", className: "ws-cmd__cp", "aria-label": done ? "Copied" : "Copy", onClick: go }, /* @__PURE__ */ h(Svg, { n: done ? "check" : "copy" }));
}
function IntroPage() {
  const C = pageBy("payment-settings").hero.C;
  return /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("div", { className: "intro" }, /* @__PURE__ */ h("p", { className: "intro__p" }, "Every preview on these pages is the shipped component, not a picture of it. Switch the theme from the sidebar to see each one in dark, open ", /* @__PURE__ */ h("b", null, "Code"), " to copy the exact source, and read the props straight from the type definitions."), /* @__PURE__ */ h("div", { className: "intro__facts" }, /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("b", null, COMPONENTS.length), /* @__PURE__ */ h("span", null, "Components ready")), /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("b", null, SOON.length), /* @__PURE__ */ h("span", null, "On the way")), /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("b", null, "2"), /* @__PURE__ */ h("span", null, "themes")))), /* @__PURE__ */ h("h2", { id: "components" }, "Components"), /* @__PURE__ */ h("p", { className: "sub" }, "Grouped the same way as the sidebar. Grey cards are planned and not built yet."), SIDE_GROUPS.filter((g) => g !== "Getting started").map((g) => /* @__PURE__ */ h(Fragment, { key: g }, /* @__PURE__ */ h("h3", { id: "g-" + slugify(g) }, g), /* @__PURE__ */ h("div", { className: "cards" }, PAGES.filter((c) => c.group === g && !c.hidden && c.kind !== "doc").map((c) => c.kind === "soon" ? /* @__PURE__ */ h("div", { className: "card soon", key: c.slug, "aria-disabled": "true" }, /* @__PURE__ */ h("div", { className: "thumb" }, /* @__PURE__ */ h("span", null, "Soon")), /* @__PURE__ */ h("div", { className: "meta" }, /* @__PURE__ */ h("b", null, c.name), /* @__PURE__ */ h("span", null, "Not built yet."))) : /* @__PURE__ */ h("a", { className: "card", key: c.slug, href: "#" + c.slug }, /* @__PURE__ */ h("div", { className: "thumb", "aria-hidden": "true", inert: "" }, /* @__PURE__ */ h("div", null, /* @__PURE__ */ h(Boundary, null, c.simple ? /* @__PURE__ */ h(c.simple.C, null) : /* @__PURE__ */ h(c.hero.C, null)))), /* @__PURE__ */ h("div", { className: "meta" }, /* @__PURE__ */ h("b", null, c.name), /* @__PURE__ */ h("span", null, c.desc))))))));
}
const REGISTRY_BASE = "https://raw.githubusercontent.com/helloarip/simple-ds-registry/main/public/r";
const INSTALL_INIT = `# A React project with Tailwind CSS v4 (Vite, Next.js, React Router\u2026)
npx shadcn@latest init`;
const INSTALL_REG = `{
  "registries": {
    "@simple": "${REGISTRY_BASE}/{name}.json"
  }
}`;
const INSTALL_THEME_CMD = `npx shadcn@latest add @simple/theme`;
const INSTALL_FONT = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">`;
const INSTALL_ADD = `npx shadcn@latest add @simple/button @simple/field @simple/input`;
const INSTALL_TSX = `import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function InviteForm() {
  return (
    <form className="flex flex-col gap-4">
      <Field>
        <FieldLabel>Work email</FieldLabel>
        <Input type="email" placeholder="emma@company.com" />
      </Field>
      <Button type="submit">Send invite</Button>
    </form>
  )
}`;
const REG_ITEMS = ["theme", ...Array.from(new Set(Object.values(REG).flat())).sort()];
const INSTALL_HTML = `<!-- 1. Tokens and fonts -->
<link rel="stylesheet" href="tokens.css">

<!-- 2. Component styles -->
<link rel="stylesheet" href="bundle.css">

<!-- 3. React 18, then the bundle -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"><\/script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"><\/script>
<script src="bundle.js"><\/script>`;
const INSTALL_USE = `const { Input, Button, Toaster, toast } = window.SimpleDS;

function App() {
  return (
    <>
      <Toaster />
      <Input label="Work email" placeholder="emma@company.com" />
      <Button onClick={() => toast.success('Invite sent')}>Send invite</Button>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);`;
const INSTALL_THEME = `<!-- Light is the default. Dark follows the OS unless you pin it: -->
<html data-theme="dark">

<!-- Pills and 16px cards by default. For 8px corners: -->
<html data-shape="square">   <!-- or on any wrapper element -->

/* Tokens are plain CSS variables, so your own styles can use them too */
.panel {
  background: var(--color-bg-default);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-2xl);
  padding: var(--spacing-6);
  transition: box-shadow var(--duration-fast) var(--ease-standard);
}`;
function InstallPage() {
  return /* @__PURE__ */ h(Fragment, null, /* @__PURE__ */ h("h2", { id: "shadcn", className: "steps-h" }, "With the shadcn CLI"), /* @__PURE__ */ h("p", { className: "sub" }, "Like shadcn/ui, each component is a TSX file built on ", /* @__PURE__ */ h("a", { href: "https://base-ui.com" }, "Base UI"), " and styled with Tailwind classes that read Simple DS tokens. The CLI copies it into your project with its dependencies."), /* @__PURE__ */ h("ol", { className: "steps" }, /* @__PURE__ */ h("li", null, /* @__PURE__ */ h("h3", { id: "init" }, "Set up shadcn"), /* @__PURE__ */ h("p", { className: "sub" }, "Skip this if your project already has a ", /* @__PURE__ */ h("code", null, "components.json"), "."), /* @__PURE__ */ h(Code, { code: INSTALL_INIT, solo: true })), /* @__PURE__ */ h("li", null, /* @__PURE__ */ h("h3", { id: "registry" }, "Add the Simple DS registry"), /* @__PURE__ */ h("p", { className: "sub" }, "In ", /* @__PURE__ */ h("code", null, "components.json"), ", so ", /* @__PURE__ */ h("code", null, "@simple/\u2026"), " resolves to this registry."), /* @__PURE__ */ h(Code, { code: INSTALL_REG, solo: true })), /* @__PURE__ */ h("li", null, /* @__PURE__ */ h("h3", { id: "theme-tokens" }, "Add the theme"), /* @__PURE__ */ h("p", { className: "sub" }, "Writes the tokens into your CSS: light on ", /* @__PURE__ */ h("code", null, ":root"), ", dark on ", /* @__PURE__ */ h("code", null, ".dark"), " and ", /* @__PURE__ */ h("code", null, '[data-theme="dark"]'), ", 8px corners on ", /* @__PURE__ */ h("code", null, '[data-shape="square"]'), "."), /* @__PURE__ */ h(Code, { code: INSTALL_THEME_CMD, solo: true })), /* @__PURE__ */ h("li", null, /* @__PURE__ */ h("h3", { id: "font" }, "Load Geist"), /* @__PURE__ */ h("p", { className: "sub" }, "In the ", /* @__PURE__ */ h("code", null, "<head>"), " of your HTML (or with ", /* @__PURE__ */ h("code", null, "next/font"), ")."), /* @__PURE__ */ h(Code, { code: INSTALL_FONT, solo: true })), /* @__PURE__ */ h("li", null, /* @__PURE__ */ h("h3", { id: "add" }, "Add components"), /* @__PURE__ */ h("p", { className: "sub" }, "Each page shows its own command. Every Base component is in the registry (", REG_ITEMS.length - 1, " items: ", REG_ITEMS.slice(1).map((n, i) => /* @__PURE__ */ h(Fragment, { key: n }, i ? ", " : "", /* @__PURE__ */ h("code", null, n))), "). The AI agent components come next; until then use the bundle below."), /* @__PURE__ */ h(Code, { code: INSTALL_ADD, solo: true }), /* @__PURE__ */ h(Code, { code: INSTALL_TSX, solo: true }))), /* @__PURE__ */ h("h2", { id: "bundle", className: "steps-h" }, "Without a build step"), /* @__PURE__ */ h("p", { className: "sub" }, "Every component, as one bundle on ", /* @__PURE__ */ h("code", null, "window.SimpleDS"), ". React 18 is the only dependency."), /* @__PURE__ */ h("ol", { className: "steps" }, /* @__PURE__ */ h("li", null, /* @__PURE__ */ h("h3", { id: "load" }, "Load the files"), /* @__PURE__ */ h("p", { className: "sub" }, "Four files: tokens, the stylesheet, React, and the bundle. Geist and Geist Mono load from Google Fonts through the stylesheet."), /* @__PURE__ */ h(Code, { code: INSTALL_HTML, solo: true })), /* @__PURE__ */ h("li", null, /* @__PURE__ */ h("h3", { id: "use" }, "Use a component"), /* @__PURE__ */ h("p", { className: "sub" }, "Everything lives on ", /* @__PURE__ */ h("code", null, "window.SimpleDS"), ", including ", /* @__PURE__ */ h("code", null, "Icons"), " (Tabler, 1.25px stroke) and the ", /* @__PURE__ */ h("code", null, "toast"), " function. TypeScript users get ", /* @__PURE__ */ h("code", null, "index.d.ts"), "."), /* @__PURE__ */ h(Code, { code: INSTALL_USE, solo: true })), /* @__PURE__ */ h("li", null, /* @__PURE__ */ h("h3", { id: "theme" }, "Theme it"), /* @__PURE__ */ h("p", { className: "sub" }, "Semantic colour tokens switch between light and dark with ", /* @__PURE__ */ h("code", null, "data-theme"), ". Spacing, radius and motion tokens are the same in both."), /* @__PURE__ */ h(Code, { code: INSTALL_THEME, solo: true }))));
}
const docSections = { introduction: [["components", "Components"], ...SIDE_GROUPS.filter((g) => g !== "Getting started").map((g) => ["g-" + slugify(g), g, true])], installation: [["load", "Load the files"], ["use", "Use a component"], ["theme", "Theme it"]] };
function Palette({ onClose }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const ref = useRef();
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return LIVE.filter((p) => !t || p.name.toLowerCase().includes(t) || p.desc.toLowerCase().includes(t) || p.group.toLowerCase().includes(t)).sort((a, b) => (t && b.name.toLowerCase().startsWith(t)) - (t && a.name.toLowerCase().startsWith(t)));
  }, [q]);
  useEffect(() => {
    ref.current && ref.current.focus();
  }, []);
  useEffect(() => setI(0), [q]);
  const go = (p) => {
    location.hash = p.slug;
    onClose();
  };
  const key = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setI(Math.min(i + 1, list.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setI(Math.max(i - 1, 0));
    } else if (e.key === "Enter" && list[i]) go(list[i]);
    else if (e.key === "Escape") onClose();
  };
  useEffect(() => {
    const el = document.getElementById("pal-o-" + i);
    el && el.scrollIntoView({ block: "nearest" });
  }, [i]);
  let lastGroup = "";
  return /* @__PURE__ */ h("div", { className: "pal-bg", onMouseDown: (e) => e.target === e.currentTarget && onClose() }, /* @__PURE__ */ h("div", { className: "pal", role: "dialog", "aria-modal": "true", "aria-label": "Search the docs" }, /* @__PURE__ */ h("div", { className: "pal-in" }, /* @__PURE__ */ h(Svg, { n: "magnifying-glass" }), /* @__PURE__ */ h("input", { ref, value: q, onChange: (e) => setQ(e.target.value), onKeyDown: key, placeholder: "Search components", role: "combobox", "aria-expanded": "true", "aria-controls": "pal-list", "aria-activedescendant": "pal-o-" + i }), /* @__PURE__ */ h("span", { className: "kbd" }, "Esc")), list.length === 0 ? /* @__PURE__ */ h("div", { className: "empty" }, "Nothing matches \u201C", q, "\u201D.") : /* @__PURE__ */ h("ul", { id: "pal-list", role: "listbox" }, list.map((p, n) => {
    const head = p.group !== lastGroup && !q;
    lastGroup = p.group;
    return /* @__PURE__ */ h(Fragment, { key: p.slug }, head && /* @__PURE__ */ h("li", { className: "g", role: "presentation" }, p.group), /* @__PURE__ */ h("li", { id: "pal-o-" + n, className: "o", role: "option", "aria-selected": n === i, onMouseMove: () => setI(n), onClick: () => go(p) }, /* @__PURE__ */ h("b", { style: { fontWeight: 500 } }, p.name), /* @__PURE__ */ h("span", null, p.desc)));
  }))));
}
function useHash() {
  const read = () => {
    const s = location.hash.slice(1);
    return LIVE.find((p) => p.slug === s) ? s : "introduction";
  };
  const [h2, setH] = useState(read);
  useEffect(() => {
    const f = () => setH(read());
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  return h2;
}
function Toc({ items, slug }) {
  const [on, setOn] = useState(items[0] && items[0][0]);
  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) {
        setOn(e.target.id);
        break;
      }
    }, { rootMargin: "-80px 0px -70% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [slug]);
  const jump = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    el && el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    setOn(id);
  };
  return /* @__PURE__ */ h("nav", { className: "toc", "aria-label": "On this page" }, /* @__PURE__ */ h("b", null, "On this page"), items.map(([id, label, sub]) => /* @__PURE__ */ h("a", { key: id, href: "#" + slug, onClick: (e) => jump(e, id), className: on === id ? "on" : "", style: sub ? { paddingLeft: 24 } : null }, label)));
}
function App() {
  const slug = useHash();
  const [theme, setTheme] = useState(initialTheme);
  const [shape, setShapeRaw] = useState(() => {
    try {
      return localStorage.getItem("simple-shape") || "rounded";
    } catch (e) {
      return "rounded";
    }
  });
  const setShape = (v) => {
    setShapeRaw(v);
    try {
      localStorage.setItem("simple-shape", v);
    } catch (e) {
    }
  };
  const shapeBtn = (side) => /* @__PURE__ */ h(DS.Tooltip, { content: shape === "square" ? "Shape: Square" : "Shape: Rounded", side }, /* @__PURE__ */ h("button", { className: "ico", "aria-label": shape === "square" ? "Switch previews to rounded" : "Switch previews to square", "aria-pressed": shape === "square", onClick: () => setShape(shape === "square" ? "rounded" : "square") }, /* @__PURE__ */ h(Svg, { n: shape === "square" ? "square" : "circle" })));
  const [pal, setPal] = useState(false);
  const [nav, setNav] = useState(false);
  const p = LIVE.find((x) => x.slug === slug);
  const SEQ = p.hidden ? LIVE.filter((x) => x.hidden) : p.kind === "impl" ? IMPLS : NAV;
  const idx = SEQ.indexOf(p);
  const [tab, setTab] = useState(p.kind === "impl" ? "impl" : "components");
  useEffect(() => {
    setTab(p.kind === "impl" ? "impl" : p.hidden ? tab : "components");
  }, [slug]);
  const [openG, setOpenG] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sds-nav")) || {};
    } catch (e) {
      return {};
    }
  });
  const isOpen = (g) => openG[g] !== false;
  const toggle = (g) => setOpenG((o) => {
    const n = { ...o, [g]: !(o[g] !== false) };
    try {
      localStorage.setItem("sds-nav", JSON.stringify(n));
    } catch (e) {
    }
    return n;
  });
  useEffect(() => {
    const k = (p.kind === "impl" ? "impl" : "components") + p.group;
    if (openG[k] === false) setOpenG((o) => ({ ...o, [k]: true }));
  }, [slug]);
  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-theme") !== theme) {
      const st = document.createElement("style");
      st.textContent = "*,*::before,*::after{transition:none!important}";
      document.head.appendChild(st);
      root.setAttribute("data-theme", theme);
      void document.body.offsetHeight;
      requestAnimationFrame(() => requestAnimationFrame(() => st.remove()));
    }
    try {
      localStorage.setItem("sds-theme", theme);
    } catch (e) {
    }
  }, [theme]);
  useEffect(() => {
    scrollTo(0, 0);
    setNav(false);
    document.title = p.name + " \xB7 Simple DS";
  }, [slug]);
  useEffect(() => {
    const k = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPal((v) => !v);
      } else if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        setPal(true);
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  const sideRef = useRef();
  const topOf = (pg) => {
    if (!pg) return null;
    if (pg.kind === "impl") return "implSections";
    const t = NAV_TOP.find(([, , , subs]) => subs.includes(pg.group));
    return t ? "components" + t[0] : null;
  };
  const [closed, setClosed] = useState(() => {
    const o = {};
    NAV_TOP.forEach(([top]) => {
      if (top !== "Getting started") o["components" + top] = true;
    });
    const k = topOf(p);
    if (k) o[k] = false;
    return o;
  });
  useEffect(() => {
    const k = topOf(p);
    if (k && closed[k]) setClosed((c) => ({ ...c, [k]: false }));
  }, [slug]);
  const prevSlug = useRef(slug);
  useLayoutEffect(() => {
    const aside = sideRef.current, prev = prevSlug.current;
    prevSlug.current = slug;
    if (!aside || !prev || prev === slug || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = aside.querySelector('.ns a[href="#' + slug + '"]'), from = aside.querySelector('.ns a[href="#' + prev + '"]');
    if (!to || !from || to.closest(".is-shut") || from.closest(".is-shut")) return;
    const ar = aside.getBoundingClientRect(), r1 = from.getBoundingClientRect(), r2 = to.getBoundingClientRect();
    const y1 = r1.top + r1.height / 2, y2 = r2.top + r2.height / 2, dy = y1 - y2;
    if (Math.abs(dy) < 1) return;
    aside.querySelectorAll(".side-ind").forEach((d) => d.remove());
    aside.querySelectorAll("a.is-landing").forEach((a) => a.classList.remove("is-landing"));
    const dot = document.createElement("span");
    dot.className = "side-ind";
    dot.setAttribute("aria-hidden", "true");
    dot.style.left = r2.left - ar.left + aside.scrollLeft + "px";
    dot.style.top = y2 - ar.top + aside.scrollTop - 3 + "px";
    aside.appendChild(dot);
    to.classList.add("is-landing");
    const ms = Math.min(420, 240 + Math.abs(dy) * 0.12);
    const anim = dot.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "translateY(0)" }], { duration: ms, easing: "cubic-bezier(.22,1,.36,1)" });
    const done = () => {
      dot.remove();
      to.classList.remove("is-landing");
    };
    anim.onfinish = done;
    anim.oncancel = done;
  }, [slug]);
  const toc = p.kind === "doc" ? docSections[p.slug] : sectionsFor(p);
  return /* @__PURE__ */ h(ShapeCtx.Provider, { value: shape }, /* @__PURE__ */ h(ToolsCtx.Provider, { value: { shape, setShape, theme, setTheme } }, /* @__PURE__ */ h("header", { className: "top", "aria-label": "Site" }, /* @__PURE__ */ h("button", { className: "ico menu", "aria-label": "Open navigation", "aria-expanded": nav, onClick: () => setNav(!nav) }, /* @__PURE__ */ h(Svg, { n: nav ? "x" : "list" })), /* @__PURE__ */ h("a", { className: "brand", href: "#introduction" }, /* @__PURE__ */ h("img", { src: "logo.png", alt: "", width: "20", height: "20" }), "Forui"), /* @__PURE__ */ h("span", { className: "sp" }), /* @__PURE__ */ h("button", { className: "search", onClick: () => setPal(true), "aria-label": "Search components" }, /* @__PURE__ */ h(Svg, { n: "magnifying-glass" }), /* @__PURE__ */ h("span", null, "Search components"), /* @__PURE__ */ h("kbd", { className: "kbd" }, "\u2318K")), shapeBtn("left"), /* @__PURE__ */ h(DS.Tooltip, { content: theme === "dark" ? "Light theme" : "Dark theme", side: "left" }, /* @__PURE__ */ h("button", { className: "ico", "aria-label": theme === "dark" ? "Switch to light theme" : "Switch to dark theme", onClick: () => setTheme(theme === "dark" ? "light" : "dark") }, /* @__PURE__ */ h(Svg, { n: theme === "dark" ? "moon" : "sun" })))), /* @__PURE__ */ h("div", { className: "frame" }, nav && /* @__PURE__ */ h("div", { className: "scrim", onClick: () => setNav(false) }), /* @__PURE__ */ h("aside", { ref: sideRef, className: "side" + (nav ? " open" : ""), "aria-label": "Docs" }, /* @__PURE__ */ h("div", { className: "side-head" }, /* @__PURE__ */ h("a", { className: "brand", href: "#introduction" }, /* @__PURE__ */ h("img", { src: "logo.png", alt: "", width: "20", height: "20" }), "Forui")), /* @__PURE__ */ h("div", { className: "side-tabs" }, /* @__PURE__ */ h(
    DS.Tabs,
    {
      size: "sm",
      block: true,
      label: "Docs section",
      value: tab,
      onChange: setTab,
      items: [{ value: "components", label: "Base" }, { value: "impl", label: "Sections" }]
    }
  )), /* @__PURE__ */ h("button", { className: "side-search", onClick: () => setPal(true), "aria-label": "Search components" }, /* @__PURE__ */ h(Svg, { n: "magnifying-glass" }), /* @__PURE__ */ h("span", null, "Search..."), /* @__PURE__ */ h("span", { className: "side-search__k", "aria-hidden": "true" }, /* @__PURE__ */ h("kbd", null, "\u2318"), /* @__PURE__ */ h("kbd", null, "K"))), (tab === "impl" ? [["Sections", "components", "blue", IMPL_GROUPS]] : NAV_TOP).map(([top, icon, tone, subs, flat]) => {
    const fold = top !== "Getting started";
    const shut = fold && !!closed[tab + top];
    return /* @__PURE__ */ h("div", { key: tab + top, className: "ns" + (fold ? " ns--fold" : "") + (shut ? " is-shut" : ""), role: "group", "aria-labelledby": "nav-" + slugify(top) }, fold ? /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: "ns-h ns-h--btn",
        id: "nav-" + slugify(top),
        "aria-expanded": !shut,
        "aria-controls": "nav-body-" + slugify(top),
        onClick: () => setClosed({ ...closed, [tab + top]: !shut })
      },
      /* @__PURE__ */ h("span", { className: "ns-h__f", "aria-hidden": "true" }, /* @__PURE__ */ h(FolderMorph, { open: !shut })),
      top
    ) : /* @__PURE__ */ h("div", { className: "ns-h", id: "nav-" + slugify(top) }, /* @__PURE__ */ h("span", { className: "ns-h__i is-" + tone }, /* @__PURE__ */ h(Svg, { n: icon })), top), /* @__PURE__ */ h("div", { className: "ns-body", id: "nav-body-" + slugify(top), inert: shut ? "" : void 0 }, /* @__PURE__ */ h("div", { className: "ns-body__in" }, subs.map((g, gi) => {
      const items = PAGES.filter((x) => x.group === g && !x.hidden && (tab === "impl" ? x.kind === "impl" : x.kind !== "impl"));
      const sub = !flat && (subs.length > 1 || g !== top);
      return /* @__PURE__ */ h("div", { key: g, className: "ng", style: { "--i": Math.min(gi, 6) }, role: sub ? "group" : void 0, "aria-label": sub ? g : void 0 }, sub && /* @__PURE__ */ h("div", { className: "ng-h" }, g), items.map((x) => x.kind === "soon" ? /* @__PURE__ */ h("span", { key: x.slug, className: "soon", "aria-disabled": "true" }, x.name, /* @__PURE__ */ h("em", null, "Soon")) : /* @__PURE__ */ h("a", { key: x.slug, href: "#" + x.slug, "aria-current": x.slug === slug ? "page" : void 0 }, x.name)));
    }))));
  })), p.kind === "doc" ? /* @__PURE__ */ h("div", { className: "main" }, /* @__PURE__ */ h("div", { className: "doc-bar" }, /* @__PURE__ */ h(TopTools, null)), /* @__PURE__ */ h("article", { className: "doc", key: slug }, /* @__PURE__ */ h("h1", null, p.name), /* @__PURE__ */ h("p", { className: "lede" }, p.desc), p.slug === "introduction" ? /* @__PURE__ */ h(IntroPage, null) : /* @__PURE__ */ h(InstallPage, null), /* @__PURE__ */ h("nav", { className: "pager", "aria-label": "Pages" }, idx > 0 && /* @__PURE__ */ h("a", { href: "#" + SEQ[idx - 1].slug }, /* @__PURE__ */ h("small", null, "Previous"), /* @__PURE__ */ h("b", null, SEQ[idx - 1].name)), idx < SEQ.length - 1 && /* @__PURE__ */ h("a", { className: "nx", href: "#" + SEQ[idx + 1].slug }, /* @__PURE__ */ h("small", null, "Next"), /* @__PURE__ */ h("b", null, SEQ[idx + 1].name))))) : /* @__PURE__ */ h(Workspace, { p, SEQ, idx, key: slug })), /* @__PURE__ */ h(DS.Toaster, { position: "bottom-end" }), pal && /* @__PURE__ */ h(Palette, { onClose: () => setPal(false) })));
}
(function() {
  function edge(el) {
    if (!el || !el.classList || !el.classList.contains("ws-info")) return;
    var top = el.scrollTop, max = el.scrollHeight - el.clientHeight;
    el.toggleAttribute("data-up", top > 4);
    el.toggleAttribute("data-down", max - top > 4);
  }
  document.addEventListener("scroll", function(e) {
    edge(e.target);
  }, true);
  function all() {
    document.querySelectorAll(".ws-info").forEach(edge);
  }
  new MutationObserver(function() {
    requestAnimationFrame(all);
  }).observe(document.getElementById("root"), { childList: true, subtree: true });
  window.addEventListener("resize", all);
})();
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ h(App, null));

})();
