/* @ds-bundle: {"format":4,"namespace":"SimpleDS","components":[{"name":"Button"},{"name":"IconButton"},{"name":"StatusPill"},{"name":"Input"},{"name":"Textarea"},{"name":"Dropdown"},{"name":"Chip"},{"name":"Tabs"},{"name":"Checkbox"},{"name":"Radio"},{"name":"Switch"},{"name":"Banner"},{"name":"Toast"},{"name":"Tooltip"},{"name":"Skeleton"},{"name":"Spinner"},{"name":"Modal"},{"name":"Card"},{"name":"Avatar"},{"name":"Table"},{"name":"Pagination"},{"name":"Sidebar"},{"name":"SidebarItem"},{"name":"Breadcrumb"},{"name":"ThinkingState"},{"name":"ToolCall"},{"name":"ApprovalRequest"},{"name":"DraftMessage"},{"name":"StreamingMessage"},{"name":"AgentRunTimeline"},{"name":"AgentHandoff"},{"name":"ContextMeter"},{"name":"ModelPicker"},{"name":"AgentInbox"},{"name":"ThinkingMark"}]} */
(function () {
  var h = window.React.createElement;

  /* Icons: Tabler Icons 3.59 (MIT, tabler.io/icons). 24x24 grid, outline, round caps and joins.
     The stroke is drawn 1.25px wide at every size (stroke-width scales with the 24 grid), so 16px and 24px icons match.
     Pass strokeWidth to change it. StarFill is Tabler's filled star. Names stay as before so existing code keeps working. */
  var ICON_PATHS = {"CalendarBlank":["M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12","M16 3v4","M8 3v4","M4 11h16"],"ArrowUpRight":["M17 7l-10 10","M8 7l9 0l0 9"],"NotePencil":["M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1","M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415","M16 5l3 3"],"ChatCircle":["M3 20l1.3 -3.9c-2.324 -3.437 -1.426 -7.872 2.1 -10.374c3.526 -2.501 8.59 -2.296 11.845 .48c3.255 2.777 3.695 7.266 1.029 10.501c-2.666 3.235 -7.615 4.215 -11.574 2.293l-4.7 1"],"StarFill":["M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z"],"PencilSimple":["M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4","M13.5 6.5l4 4"],"UploadSimple":["M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2","M7 9l5 -5l5 5","M12 4l0 12"],"ArrowLeft":["M5 12l14 0","M5 12l6 6","M5 12l6 -6"],"X":["M18 6l-12 12","M6 6l12 12"],"CheckCircle":["M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0","M9 12l2 2l4 -4"],"Clock":["M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0","M12 7v5l3 3"],"WarningCircle":["M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0","M12 8v4","M12 16h.01"],"Warning":["M12 9v4","M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0","M12 16h.01"],"DownloadSimple":["M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2","M7 11l5 5l5 -5","M12 4l0 12"],"ArrowsClockwise":["M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4","M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"],"Copy":["M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666","M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"],"MagnifyingGlass":["M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0","M21 21l-6 -6"],"DotsThree":["M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"],"CaretDown":["M6 9l6 6l6 -6"],"SlidersHorizontal":["M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","M4 6l8 0","M16 6l4 0","M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","M4 12l2 0","M10 12l10 0","M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","M4 18l11 0","M19 18l1 0"],"Bell":["M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6","M9 17v1a3 3 0 0 0 6 0v-1"],"XCircle":["M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0","M10 10l4 4m0 -4l-4 4"],"Check":["M5 12l5 5l10 -10"],"Info":["M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0","M12 9h.01","M11 12h1v4h1"],"Sparkle":["M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6"],"CircleDashed":["M8.56 3.69a9 9 0 0 0 -2.92 1.95","M3.69 8.56a9 9 0 0 0 -.69 3.44","M3.69 15.44a9 9 0 0 0 1.95 2.92","M8.56 20.31a9 9 0 0 0 3.44 .69","M15.44 20.31a9 9 0 0 0 2.92 -1.95","M20.31 15.44a9 9 0 0 0 .69 -3.44","M20.31 8.56a9 9 0 0 0 -1.95 -2.92","M15.44 3.69a9 9 0 0 0 -3.44 -.69"],"HouseSimple":["M5 12l-2 0l9 -9l9 9l-2 0","M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7","M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6"],"Files":["M15 3v4a1 1 0 0 0 1 1h4","M18 17h-7a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h4l5 5v7a2 2 0 0 1 -2 2","M16 17v2a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h2"],"CreditCard":["M3 8a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3l0 -8","M3 10l18 0","M7 15l.01 0","M11 15l2 0"],"Target":["M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0","M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"],"UsersThree":["M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0","M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1","M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0","M17 10h2a2 2 0 0 1 2 2v1","M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0","M3 13v-1a2 2 0 0 1 2 -2h2"],"CalendarPlus":["M12.5 21h-6.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v5","M16 3v4","M8 3v4","M4 11h16","M16 19h6","M19 16v6"],"ArrowLineLeft":["M4 12l10 0","M4 12l4 4","M4 12l4 -4","M20 4l0 16"],"FileText":["M14 3v4a1 1 0 0 0 1 1h4","M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2","M9 9l1 0","M9 13l6 0","M9 17l6 0"],"Equals":["M5 10h14","M5 14h14"],"ArrowLineDown":["M12 20l0 -10","M12 20l4 -4","M12 20l-4 -4","M4 4l16 0"],"ArrowLineUp":["M12 4l0 10","M12 4l4 4","M12 4l-4 4","M4 20l16 0"],"ArrowUp":["M12 5l0 14","M18 11l-6 -6","M6 11l6 -6"],"ArrowDown":["M12 5l0 14","M18 13l-6 6","M6 13l6 6"],"MonitorPlay":["M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9","M16 3l-4 4l-4 -4"],"CaretLeft":["M15 6l-6 6l6 6"],"CaretRight":["M9 6l6 6l-6 6"],"User":["M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0","M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"],"Minus":["M5 12l14 0"],"WarningOctagon":["M3 9.101v5.798c0 .53 .211 1.039 .586 1.415l4.1 4.1c.375 .375 .884 .586 1.415 .586h5.799c.53 0 1.039 -.211 1.414 -.586l4.1 -4.1c.375 -.375 .586 -.884 .586 -1.415v-5.798c0 -.53 -.211 -1.039 -.586 -1.415l-4.1 -4.1c-.375 -.375 -.884 -.586 -1.414 -.586l-5.799 0c-.53 0 -1.039 .211 -1.415 .586l-4.1 4.1c-.375 .375 -.586 .884 -.586 1.415","M12 8v4","M12 16h.01"],"ArrowCounterClockwise":["M19.95 11a8 8 0 1 0 -.5 4m.5 5v-5h-5"],"Wrench":["M7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5"],"Robot":["M6 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -4","M12 2v2","M9 12v9","M15 12v9","M5 16l4 -2","M15 14l4 2","M9 18h6","M10 8v.01","M14 8v.01"],"ArrowRight":["M5 12l14 0","M13 18l6 -6","M13 6l6 6"],"Lightning":["M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11"],"Tray":["M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12","M4 13h3l3 3h4l3 -3h3"],"Globe":["M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0","M3.6 9h16.8","M3.6 15h16.8","M11.5 3a17 17 0 0 0 0 18","M12.5 3a17 17 0 0 1 0 18"],"Brain":["M15.5 13a3.5 3.5 0 0 0 -3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8","M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1 -7 0v-1.8","M17.5 16a3.5 3.5 0 0 0 0 -7h-.5","M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0","M6.5 16a3.5 3.5 0 0 1 0 -7h.5","M5 9.3v-2.8a3.5 3.5 0 0 1 7 0v10"],"ShieldCheck":["M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06","M15 19l2 2l4 -4"],"Timer":["M5 13a7 7 0 1 0 14 0a7 7 0 0 0 -14 0","M14.5 10.5l-2.5 2.5","M17 8l1 -1","M14 3h-4"],"Eye":["M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0","M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"],"EyeSlash":["M10.585 10.587a2 2 0 0 0 2.829 2.828","M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87","M3 3l18 18"],"Lock":["M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6","M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0","M8 11v-4a4 4 0 1 1 8 0v4"],"EyeClosed":["M21 9c-2.4 2.667 -5.4 4 -9 4c-3.6 0 -6.6 -1.333 -9 -4","M3 15l2.5 -3.8","M21 14.976l-2.492 -3.776","M9 17l.5 -4","M15 17l-.5 -4"],"Plus":["M12 5l0 14","M5 12l14 0"],"Receipt":["M5 21v-16a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v16l-3 -2l-2 2l-2 -2l-2 2l-2 -2l-3 2m4 -14h6m-6 4h6m-2 4h2"],"ThumbsUp":["M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"],"ThumbsDown":["M7 13v-8a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v7a1 1 0 0 0 1 1h3a4 4 0 0 1 4 4v1a2 2 0 0 0 4 0v-5h3a2 2 0 0 0 2 -2l-1 -5a2 3 0 0 0 -2 -2h-7a3 3 0 0 0 -3 3"],"ArrowsIn":["M18 10h-4v-4","M20 4l-6 6","M6 14h4v4","M10 14l-6 6"],"Trash":["M4 7l16 0","M10 11l0 6","M14 11l0 6","M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12","M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"],"Code":["M7 8l-4 4l4 4","M17 8l4 4l-4 4","M14 4l-4 16"],"LayoutSidebarRight":["M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12","M15 4l0 16"],"Sun":["M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0","M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"],"Moon":["M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008"],"Circle":["M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"],"HandStop":["M8 13v-7.5a1.5 1.5 0 0 1 3 0v6.5","M11 5.5v-2a1.5 1.5 0 1 1 3 0v8.5","M14 5.5a1.5 1.5 0 0 1 3 0v6.5","M17 7.5a1.5 1.5 0 0 1 3 0v8.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7a69.74 69.74 0 0 1 -.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47"],"Components":["M3 12l3 3l3 -3l-3 -3l-3 3","M15 12l3 3l3 -3l-3 -3l-3 3","M9 6l3 3l3 -3l-3 -3l-3 3","M9 18l3 3l3 -3l-3 -3l-3 3"],"Eyedropper":["M11 7l6 6","M4 16l11.7 -11.7a1 1 0 0 1 1.4 0l2.6 2.6a1 1 0 0 1 0 1.4l-11.7 11.7h-4v-4"],"CloudUpload":["M7 18a4.6 4.4 0 0 1 0 -9a5 4.5 0 0 1 11 2h1a3.5 3.5 0 0 1 0 7h-1","M9 15l3 -3l3 3","M12 12l0 9"],"GripHorizontal":["M4 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","M4 15a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","M11 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","M11 15a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","M18 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0","M18 15a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"]};
  var ICON_FILLED = ["StarFill"];
  function tabler(name) {
    return function (p) {
      var size = (p && p.size) || 20, sw = (p && p.strokeWidth) || 1.25, filled = ICON_FILLED.indexOf(name) >= 0;
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: filled ? 'currentColor' : 'none', stroke: filled ? 'none' : 'currentColor',
        strokeWidth: filled ? undefined : sw * 24 / size, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false', className: p && p.className },
        ICON_PATHS[name].map(function (d, i) { return h('path', { key: i, d: d }); }));
    };
  }

  var Icons = {};
  Object.keys(ICON_PATHS).forEach(function (n) { Icons[n] = tabler(n); });
  /* older names kept so existing code keeps working */
  Icons.Download = Icons.DownloadSimple; Icons.Refresh = Icons.ArrowsClockwise; Icons.Alert = Icons.WarningCircle;

  function cx() {
    return Array.prototype.filter.call(arguments, Boolean).join(' ');
  }

  /* props a component consumes itself; everything else (aria-*, data-*, style, title, pointer and key handlers) passes to the element */
  function passThrough(props, own) {
    var out = {};
    for (var k in props) if (Object.prototype.hasOwnProperty.call(props, k) && own.indexOf(k) === -1) out[k] = props[k];
    return out;
  }
  var BTN_OWN = ['variant', 'size', 'block', 'icon', 'children', 'className', 'type', 'label', 'iconRight', 'loading', 'loadingLabel', 'shape'];
  /* Button. Press: a soft light blooms from the pointer and the pill swells for a beat.
     loading swaps the content for a spinner; any change of content (loading, label, icons)
     morphs the width and fades the new content in. */
  function Button(props) {
    var R = window.React;
    var variant = props.variant || 'primary';
    var size = props.size || 'md';
    var ref = R.useRef(null);
    var prevW = R.useRef(0);
    var swapKey = (props.loading ? 'l' : 'c') + '|' + (typeof props.children === 'string' ? props.children : '') + '|' + !!props.icon + '|' + !!props.iconRight;
    var firstKey = R.useRef(swapKey);
    R.useLayoutEffect(function () {
      var el = ref.current; if (!el) return;
      var w = el.getBoundingClientRect().width;
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (firstKey.current !== swapKey && prevW.current && Math.abs(prevW.current - w) > 0.5 && !props.block && !reduce && el.animate) {
        el.animate([{ width: prevW.current + 'px' }, { width: w + 'px' }], { duration: 320, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' });
      }
      firstKey.current = swapKey; prevW.current = w;
    }, [swapKey]);
    var own = passThrough(props, BTN_OWN);
    var userDown = own.onPointerDown, userClick = own.onClick, userKey = own.onKeyDown, userAnimEnd = own.onAnimationEnd;
    var ps = R.useState(0), pressN = ps[0], setPressN = ps[1];
    var press = function (e) {
      var el = ref.current;
      if (el && variant !== 'link' && !props.loading && !props.disabled) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--press-x', (e.clientX ? e.clientX - r.left : r.width / 2) + 'px');
        el.style.setProperty('--press-y', (e.clientY ? e.clientY - r.top : r.height / 2) + 'px');
        setPressN(0); requestAnimationFrame(function () { setPressN(Date.now()); });
      }
      if (userDown) userDown(e);
    };
    var swapCls = 'pg-btn__swap' + (firstKey.current !== swapKey ? ' is-in' : '');
    var content = props.loading
      ? h('span', { key: 'l', className: swapCls }, h(Spinner, { size: size === 'sm' ? 'sm' : 'md', label: props.loadingLabel || 'Loading' }))
      : h('span', { key: swapKey, className: swapCls },
          props.icon ? h('span', { className: 'pg-btn__icon' }, props.icon) : null,
          h('span', { className: 'pg-btn__label' }, props.children),
          props.iconRight ? h('span', { className: 'pg-btn__icon pg-btn__icon--end' }, props.iconRight) : null);
    return h('button', Object.assign(own, {
      ref: ref,
      type: props.type || 'button',
      'aria-busy': props.loading ? true : undefined,
      onPointerDown: press,
      onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') press(e); if (userKey) userKey(e); },
      onClick: function (e) { if (props.loading) { e.preventDefault(); return; } if (userClick) userClick(e); },
      onAnimationEnd: function (e) { if (e.animationName === 'pg-btn-press') setPressN(0); if (userAnimEnd) userAnimEnd(e); },
      className: cx('pg-btn', 'pg-btn--' + variant, 'pg-btn--' + size, props.shape === 'square' && 'pg-btn--square', props.block && 'pg-btn--block', props.loading && 'is-loading', pressN && 'is-pressed', props.className)
    }), content);
  }

  function IconButton(props) {
    var R = window.React;
    var variant = props.variant || 'secondary';
    var size = props.size || 'md';
    var ref = R.useRef(null);
    var icon = props.icon || h(Icons.ArrowLeft);
    /* the icon swaps in (rotate + scale + fade) whenever its type changes, e.g. Copy -> Check */
    var type = props.loading ? 'loading' : (icon && icon.type) || null;
    var prevType = R.useRef(type), turn = R.useRef(0), shown = R.useRef(null), leaving = R.useRef(null);
    var own = passThrough(props, BTN_OWN);
    var userDown = own.onPointerDown, userClick = own.onClick, userKey = own.onKeyDown, userAnimEnd = own.onAnimationEnd;
    var ps = R.useState(0), pressN = ps[0], setPressN = ps[1];
    var press = function (e) {
      var el = ref.current;
      if (el && !props.loading && !props.disabled) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--press-x', (e.clientX ? e.clientX - r.left : r.width / 2) + 'px');
        el.style.setProperty('--press-y', (e.clientY ? e.clientY - r.top : r.height / 2) + 'px');
        setPressN(0); requestAnimationFrame(function () { setPressN(Date.now()); });
      }
      if (userDown) userDown(e);
    };
    var inner = props.loading ? h(Spinner, { size: size === 'sm' ? 'sm' : 'md', label: props.loadingLabel || 'Loading' }) : icon;
    /* crossfade: the old icon blurs out while the new one blurs in, in the same spot */
    if (prevType.current !== type) { turn.current += 1; prevType.current = type; leaving.current = shown.current; }
    shown.current = inner;
    return h('button', Object.assign(own, {
      ref: ref,
      type: props.type || 'button',
      'aria-label': props.label,
      'aria-busy': props.loading ? true : undefined,
      onPointerDown: press,
      onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') press(e); if (userKey) userKey(e); },
      onClick: function (e) { if (props.loading) { e.preventDefault(); return; } if (userClick) userClick(e); },
      onAnimationEnd: function (e) { if (e.animationName === 'pg-btn-press') setPressN(0); if (userAnimEnd) userAnimEnd(e); },
      className: cx('pg-btn', 'pg-btn--' + variant, 'pg-btn--' + size, 'pg-icon-btn', props.loading && 'is-loading', pressN && 'is-pressed', props.className)
    }), h('span', { className: 'pg-icon-btn__stack' },
      turn.current && leaving.current ? h('span', { key: 'o' + turn.current, className: 'pg-icon-btn__swap is-out', 'aria-hidden': true }, leaving.current) : null,
      h('span', { key: 'i' + turn.current, className: 'pg-icon-btn__swap' + (turn.current ? ' is-in' : '') }, inner)));
  }

  function StatusPill(props) {
    /* Figma names (success, warning) and the older ones (completed, pending) both work */
    var alias = { success: 'completed', warning: 'pending', error: 'alert', danger: 'alert' };
    var status = alias[props.status] || props.status || 'completed';
    var labels = { completed: 'Completed', pending: 'Pending', alert: 'Failed', neutral: 'Draft', info: 'Info', highlight: 'New' };
    var label = props.children || labels[status];
    var iconFor = { completed: Icons.CheckCircle, pending: Icons.WarningCircle, alert: Icons.XCircle, neutral: Icons.CircleDashed, info: Icons.Info, highlight: Icons.Sparkle };
    var icon = props.icon === false ? null : props.icon || h(iconFor[status] || Icons.CheckCircle, { size: 14 });
    return h('span', { className: cx('pg-pill', 'pg-pill--' + status, props.appearance === 'plain' && 'pg-pill--plain', !icon && 'pg-pill--no-icon', props.className) }, icon, h('span', { className: 'pg-pill__label' }, label));
  }

  /* ---------- form helpers ---------- */
  var idSeq = 0;
  function useFieldId(given) {
    var ref = window.React.useRef(null);
    if (!ref.current) { idSeq += 1; ref.current = given || 'pg-f' + idSeq; }
    return ref.current;
  }

  function FieldShell(props, control) {
    var hasError = !!props.error;
    var msg = typeof props.error === 'string' ? props.error : props.hint;
    return h('div', { className: cx('pg-field', props.block !== false && 'pg-field--block', props.fieldClass, props.disabled && 'is-disabled') },
      props.label ? h('label', { className: 'pg-field__label', htmlFor: props.id, id: props.id + '-label' }, props.label,
        props.required ? h('span', { className: 'pg-field__req', 'aria-hidden': true }, ' *') : null) : null,
      control,
      msg ? h('p', { className: cx('pg-field__msg', hasError && 'pg-field__msg--error', !hasError && props.tone && 'pg-field__msg--' + props.tone), id: props.id + '-msg', 'aria-live': props.live ? 'polite' : undefined },
        hasError && props.errorIcon ? h(Icons.WarningCircle, { size: 16, 'aria-hidden': true }) : null,
        h('span', null, msg)) : null
    );
  }

  /* ---------- Input ---------- */
  var STRENGTH = { weak: 25, fair: 50, good: 75, strong: 100 };
  var STRENGTH_LABEL = { weak: 'Weak password', fair: 'Fair password', good: 'Good password', strong: 'Strong password' };
  /* A pill outline that starts at the middle of the left edge and runs clockwise. */
  function pillPath(w, hgt, rad) {
    var x = 0.5, y = 0.5, X = w - 0.5, Y = hgt - 0.5, H = Y - y, r = Math.max(0, Math.min(rad == null ? H / 2 : rad - 0.5, H / 2)), cy = y + H / 2;
    var A = function (ex, ey) { return 'A' + r + ' ' + r + ' 0 0 1 ' + ex + ' ' + ey; };
    return 'M' + x + ' ' + cy + 'V' + (y + r) + A(x + r, y) + 'H' + (X - r) + A(X, y + r) + 'V' + (Y - r) + A(X - r, Y) + 'H' + (x + r) + A(x, Y - r) + 'Z';
  }

  function StrengthRing(props) {
    var R = window.React;
    var box = R.useState(null);
    var ref = R.useRef(null);
    R.useLayoutEffect(function () {
      var el = ref.current && ref.current.parentNode;
      if (!el) return;
      var measure = function () { box[1]({ w: el.offsetWidth, h: el.offsetHeight, r: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0 }); };
      measure();
      if (typeof ResizeObserver === 'undefined') return;
      var ro = new ResizeObserver(measure); ro.observe(el);
      return function () { ro.disconnect(); };
    }, []);
    var pct = STRENGTH[props.strength] || 0;
    return h('svg', { ref: ref, className: 'pg-strength pg-strength--' + props.strength, 'aria-hidden': true,
      width: box[0] ? box[0].w : 0, height: box[0] ? box[0].h : 0 },
      box[0] ? h('path', { d: pillPath(box[0].w, box[0].h, box[0].r), pathLength: 100, style: { strokeDashoffset: 100 - pct } }) : null);
  }
  function Input(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var size = props.size || 'md';
    var isPassword = props.type === 'password';
    var shown = R.useState(false), caps = R.useState(false);
    var canReveal = isPassword && props.reveal !== false;
    var capsOn = isPassword && caps[0] && !props.disabled;
    var strength = isPassword && props.strength && !props.error ? props.strength : null;
    var tone = capsOn ? 'warn' : strength ? (strength === 'weak' ? 'neg' : strength === 'fair' ? 'warn' : 'pos') : null;
    var hint = capsOn ? 'Caps Lock is on' : strength ? (props.strengthLabel || STRENGTH_LABEL[strength]) : props.hint;
    var describedBy = (props.error || hint) ? id + '-msg' : undefined;
    function checkCaps(e) { if (isPassword && e.getModifierState) caps[1](e.getModifierState('CapsLock')); }
    var control = h('div', {
      className: cx('pg-control', 'pg-control--' + size, props.error && 'is-error', props.disabled && 'is-disabled', canReveal && 'has-reveal', strength && 'has-strength', props.className)
    },
      props.icon ? h('span', { className: 'pg-control__icon' }, props.icon) : null,
      h('input', {
        id: id, className: 'pg-control__input', type: isPassword ? (shown[0] ? 'text' : 'password') : (props.type || 'text'),
        placeholder: props.placeholder, value: props.value, defaultValue: props.defaultValue,
        onChange: props.onChange, disabled: props.disabled, required: props.required, name: props.name,
        autoComplete: props.autoComplete || (isPassword ? 'current-password' : undefined),
        onKeyDown: checkCaps, onKeyUp: checkCaps, onBlur: function () { caps[1](false); },
        'aria-invalid': props.error ? true : undefined, 'aria-describedby': describedBy
      }),
      props.suffix ? h('span', { className: 'pg-control__suffix' }, props.suffix) : null,
      canReveal ? h('button', {
        type: 'button', className: 'pg-control__reveal', disabled: props.disabled,
        'aria-label': shown[0] ? 'Hide password' : 'Show password', 'aria-pressed': shown[0], 'aria-controls': id,
        onMouseDown: function (e) { e.preventDefault(); },
        onClick: function () { shown[1](!shown[0]); }
      }, h(shown[0] ? Icons.Eye : Icons.EyeClosed, { size: size === 'sm' ? 16 : 20 })) : null,
      strength ? h(StrengthRing, { strength: strength }) : null
    );
    return FieldShell({ id: id, label: props.label, hint: hint, error: props.error, required: props.required, block: props.block, tone: tone, live: isPassword && (capsOn || strength) }, control);
  }



  /* ---------- Textarea ---------- */
  function Textarea(props) {
    var id = useFieldId(props.id);
    var initial = props.value != null ? props.value : (props.defaultValue || '');
    var countState = window.React.useState(String(initial).length);
    var count = props.value != null ? String(props.value).length : countState[0];
    var describedBy = (props.error || props.hint) ? id + '-msg' : undefined;
    function onChange(e) { countState[1](e.target.value.length); if (props.onChange) props.onChange(e); }
    var control = h('div', {
      className: cx('pg-control', 'pg-control--area', props.error && 'is-error', props.disabled && 'is-disabled', props.className)
    },
      h('textarea', {
        id: id, className: 'pg-control__input pg-control__textarea', rows: props.rows || 4,
        placeholder: props.placeholder, value: props.value, defaultValue: props.defaultValue,
        onChange: onChange, disabled: props.disabled, required: props.required, name: props.name, maxLength: props.maxLength,
        'aria-invalid': props.error ? true : undefined, 'aria-describedby': describedBy
      }),
      props.maxLength ? h('span', { className: 'pg-control__count', 'aria-live': 'polite' }, count + ' / ' + props.maxLength) : null
    );
    return FieldShell({ id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, block: props.block }, control);
  }

  /* ---------- Dropdown ---------- */
  function Dropdown(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var options = props.options || [];
    var multiple = !!props.multiple;
    var variant = props.variant || 'field';
    var size = props.size || 'md';
    var empty = multiple ? [] : null;
    var internal = R.useState(props.defaultValue != null ? props.defaultValue : empty);
    var value = props.value !== undefined ? props.value : internal[0];
    var openState = R.useState(!!props.defaultOpen);
    var open = openState[0];
    var activeState = R.useState(-1);
    var active = activeState[0];
    var rootRef = R.useRef(null);
    var menuRef = R.useRef(null);

    /* The menu floats with position: fixed, so a scrolling or clipped parent (a side panel, a card)
       never grows a scrollbar or cuts it off. It opens below the trigger, or above when there is
       more room there, and follows the trigger on scroll and resize. */
    R.useLayoutEffect(function () {
      if (!open) return undefined;
      function place() {
        var root = rootRef.current, menu = menuRef.current; if (!root || !menu) return;
        var trig = root.firstChild; var r = trig.getBoundingClientRect();
        var gap = variant === 'filter' ? 6 : 8, edge = 8, vh = window.innerHeight, vw = window.innerWidth;
        menu.style.position = 'fixed'; menu.style.maxHeight = '';
        var natural = Math.min(menu.scrollHeight, 280);
        var below = vh - r.bottom - gap - edge, above = r.top - gap - edge;
        var up = below < natural && above > below;
        var room = Math.max(120, up ? above : below);
        var hgt = Math.min(natural, room);
        menu.style.maxHeight = hgt + 'px';
        menu.style.top = (up ? r.top - gap - hgt : r.bottom + gap) + 'px';
        menu.style.bottom = 'auto';
        if (variant !== 'filter') menu.style.minWidth = r.width + 'px';
        var w = menu.offsetWidth;
        menu.style.left = Math.max(edge, Math.min(r.left, vw - w - edge)) + 'px';
        menu.setAttribute('data-side', up ? 'top' : 'bottom');
      }
      place();
      window.addEventListener('scroll', place, true);
      window.addEventListener('resize', place);
      return function () { window.removeEventListener('scroll', place, true); window.removeEventListener('resize', place); };
    }, [open, options.length]);

    function setOpen(next) { if (!props.disabled) openState[1](next); }
    function isSelected(v) { return multiple ? (value || []).indexOf(v) !== -1 : value === v; }
    function commit(next) { if (props.value === undefined) internal[1](next); if (props.onChange) props.onChange(next); }
    function choose(opt) {
      if (opt.disabled) return;
      if (multiple) {
        var list = (value || []).slice();
        var at = list.indexOf(opt.value);
        if (at === -1) list.push(opt.value); else list.splice(at, 1);
        commit(list);
      } else { commit(opt.value); setOpen(false); }
    }

    R.useEffect(function () {
      if (!open) return undefined;
      function onDown(e) { if (rootRef.current && !rootRef.current.contains(e.target)) openState[1](false); }
      document.addEventListener('mousedown', onDown);
      return function () { document.removeEventListener('mousedown', onDown); };
    }, [open]);

    function onKeyDown(e) {
      if (props.disabled) return;
      var k = e.key;
      if (!open && (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ')) {
        e.preventDefault(); setOpen(true);
        var first = options.findIndex(function (o) { return isSelected(o.value); });
        activeState[1](first === -1 ? 0 : first); return;
      }
      if (!open) return;
      if (k === 'Escape' || k === 'Tab') { setOpen(false); return; }
      if (k === 'ArrowDown') { e.preventDefault(); activeState[1](Math.min(options.length - 1, Math.max(-1, active) + 1)); }
      else if (k === 'ArrowUp') { e.preventDefault(); activeState[1](Math.max(0, active - 1)); }
      else if (k === 'Home') { e.preventDefault(); activeState[1](0); }
      else if (k === 'End') { e.preventDefault(); activeState[1](options.length - 1); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (options[active]) choose(options[active]); }
    }

    var picked = options.filter(function (o) { return isSelected(o.value); });
    var text = picked.length === 0 ? (props.placeholder || 'Select') :
      picked.length === 1 ? picked[0].label : picked.length + ' selected';
    var listId = id + '-list';
    var describedBy = (props.error || props.hint) ? id + '-msg' : undefined;

    var trigger = h('button', {
      type: 'button', id: id,
      className: variant === 'filter'
        ? cx('pg-select__filter', open && 'is-open', props.className)
        : cx('pg-control', 'pg-control--' + size, 'pg-select__trigger', open && 'is-open', props.error && 'is-error', props.disabled && 'is-disabled', props.className),
      disabled: props.disabled,
      'aria-haspopup': 'listbox', 'aria-expanded': open, 'aria-controls': listId,
      'aria-labelledby': props.label ? id + '-label ' + id : undefined,
      'aria-activedescendant': open && options[active] ? listId + '-' + active : undefined,
      'aria-invalid': props.error ? true : undefined, 'aria-describedby': describedBy,
      onClick: function () { if (!open) activeState[1](-1); setOpen(!open); }, onKeyDown: onKeyDown
    },
      props.icon ? h('span', { className: 'pg-control__icon' }, props.icon) : null,
      h('span', { className: cx('pg-select__value', picked.length === 0 && 'is-placeholder') }, text),
      h('span', { className: 'pg-select__caret' }, h(Icons.CaretDown, { size: 16 }))
    );

    var menu = open ? h('ul', {
      id: listId, role: 'listbox', className: 'pg-menu', ref: menuRef, 'aria-multiselectable': multiple || undefined
    }, options.map(function (opt, i) {
      var sel = isSelected(opt.value);
      return h('li', {
        key: String(opt.value), id: listId + '-' + i, role: 'option', 'aria-selected': sel, 'aria-disabled': opt.disabled || undefined,
        className: cx('pg-menu__item', i === active && 'is-active', sel && 'is-selected', opt.disabled && 'is-disabled'),
        onMouseEnter: function () { activeState[1](i); },
        onMouseDown: function (e) { e.preventDefault(); },
        onClick: function () { choose(opt); }
      },
        multiple ? h('span', { className: cx('pg-check', sel && 'is-checked'), 'aria-hidden': true }, sel ? h(Icons.Check, { size: 16 }) : null) : null,
        opt.icon ? h('span', { className: 'pg-menu__icon' }, opt.icon) : null,
        h('span', { className: 'pg-menu__label' }, opt.label),
        !multiple && sel ? h('span', { className: 'pg-menu__tick' }, h(Icons.Check, { size: 16 })) : null
      );
    })) : null;

    var control = h('div', { className: cx('pg-select', variant === 'filter' && 'pg-select--filter'), ref: rootRef }, trigger, menu);
    if (variant === 'filter') return control;
    return FieldShell({ id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, block: props.block, errorIcon: true, fieldClass: 'pg-field--select', disabled: props.disabled }, control);
  }

  /* ---------- Combobox ---------- */
  /* A text field with a filtered list: type to narrow the options, arrows to move, Enter to pick.
     Uses the Input control and the Dropdown menu, and floats the menu the same way. */
  function Combobox(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var size = props.size || 'md';
    var options = props.options || [];
    var internal = R.useState(props.defaultValue != null ? props.defaultValue : null);
    var value = props.value !== undefined ? props.value : internal[0];
    var selected = options.filter(function (o) { return o.value === value; })[0] || null;
    var show = function (o) { return o ? (o.prefix ? o.prefix + ' · ' : '') + o.label : ''; };
    var q = R.useState(null), query = q[0], setQuery = q[1];          // null = not typing, show the picked option
    var openState = R.useState(!!props.defaultOpen), open = openState[0];
    var act = R.useState(-1), active = act[0], setActive = act[1];
    var rootRef = R.useRef(null), menuRef = R.useRef(null), inputRef = R.useRef(null);
    var needle = (query || '').trim().toLowerCase();
    var list = needle ? options.filter(function (o) {
      return [o.label, o.prefix, String(o.value), o.description].some(function (t) { return t && String(t).toLowerCase().indexOf(needle) !== -1; });
    }) : options;
    var listId = id + '-list';

    R.useLayoutEffect(function () {
      if (!open) return undefined;
      function place() {
        var root = rootRef.current, menu = menuRef.current; if (!root || !menu) return;
        var r = root.firstChild.getBoundingClientRect(), gap = 8, edge = 8, vh = window.innerHeight, vw = window.innerWidth;
        menu.style.position = 'fixed'; menu.style.maxHeight = '';
        var natural = Math.min(menu.scrollHeight, 296);
        var below = vh - r.bottom - gap - edge, above = r.top - gap - edge;
        var up = below < natural && above > below;
        var hgt = Math.min(natural, Math.max(120, up ? above : below));
        menu.style.maxHeight = hgt + 'px';
        menu.style.top = (up ? r.top - gap - hgt : r.bottom + gap) + 'px';
        menu.style.minWidth = r.width + 'px';
        menu.style.left = Math.max(edge, Math.min(r.left, vw - menu.offsetWidth - edge)) + 'px';
        menu.setAttribute('data-side', up ? 'top' : 'bottom');
      }
      place();
      window.addEventListener('scroll', place, true); window.addEventListener('resize', place);
      return function () { window.removeEventListener('scroll', place, true); window.removeEventListener('resize', place); };
    }, [open, list.length]);

    R.useEffect(function () {
      if (!open) return undefined;
      function onDown(e) { if (rootRef.current && !rootRef.current.contains(e.target)) close(); }
      document.addEventListener('mousedown', onDown);
      return function () { document.removeEventListener('mousedown', onDown); };
    }, [open]);

    R.useEffect(function () {   // keep the active option in view
      var menu = menuRef.current; if (!open || !menu || active < 0) return;
      var el = menu.children[active]; if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    }, [active, open]);

    function openMenu() {
      if (props.disabled) return;
      openState[1](true);
      var at = list.findIndex(function (o) { return o.value === value; });
      setActive(at);
    }
    function close() { openState[1](false); setQuery(null); setActive(-1); }
    function pick(o) {
      if (!o || o.disabled) return;
      if (props.value === undefined) internal[1](o.value);
      if (props.onChange) props.onChange(o.value, o);
      close();
    }
    function step(d) {
      if (!list.length) return;
      var i = active, n = list.length, guard = 0;
      do { i = i < 0 ? (d > 0 ? 0 : n - 1) : (i + d + n) % n; guard++; } while (list[i].disabled && guard <= n);
      setActive(i);
    }
    function onKeyDown(e) {
      var k = e.key;
      if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); if (!open) { openMenu(); return; } step(k === 'ArrowDown' ? 1 : -1); }
      else if (k === 'Enter') { if (open && list[active]) { e.preventDefault(); pick(list[active]); } }
      else if (k === 'Escape') { if (open) { e.preventDefault(); close(); } else if (query) setQuery(null); }
      else if (k === 'Tab') { if (open) close(); }
      else if (k === 'Home' && open) { e.preventDefault(); setActive(0); }
      else if (k === 'End' && open) { e.preventDefault(); setActive(list.length - 1); }
    }
    function marked(text) {
      if (!needle || !text) return text;
      var at = String(text).toLowerCase().indexOf(needle);
      if (at === -1) return text;
      return [String(text).slice(0, at), h('mark', { key: 'm', className: 'pg-combo__match' }, String(text).slice(at, at + needle.length)), String(text).slice(at + needle.length)];
    }

    var describedBy = (props.error || props.hint) ? id + '-msg' : undefined;
    var control = h('div', {
      className: cx('pg-control', 'pg-control--' + size, 'pg-combo__control', open && 'is-open', props.error && 'is-error', props.disabled && 'is-disabled', props.className),
      onMouseDown: function (e) { if (e.target !== inputRef.current && !props.disabled) { e.preventDefault(); inputRef.current && inputRef.current.focus(); open ? close() : openMenu(); } }
    },
      h('span', { className: 'pg-control__icon pg-combo__lead', 'aria-hidden': true }, props.icon || h(Icons.MagnifyingGlass, { size: size === 'sm' ? 16 : 20 })),
      h('input', {
        ref: inputRef, id: id, className: 'pg-control__input', type: 'text', role: 'combobox', autoComplete: 'off', spellCheck: false,
        placeholder: props.placeholder || 'Search', disabled: props.disabled, name: props.name,
        value: query !== null ? query : show(selected),
        'aria-autocomplete': 'list', 'aria-expanded': open, 'aria-controls': listId,
        'aria-activedescendant': open && list[active] ? listId + '-' + active : undefined,
        'aria-invalid': props.error ? true : undefined, 'aria-describedby': describedBy,
        onChange: function (e) { setQuery(e.target.value); if (!open) openState[1](true); setActive(e.target.value ? 0 : -1); },
        onFocus: function (e) { if (props.openOnFocus !== false) openMenu(); try { e.target.select(); } catch (x) {} },
        onClick: function () { if (!open) openMenu(); },
        onKeyDown: onKeyDown
      }),
      h('span', { className: 'pg-select__caret pg-combo__caret', 'aria-hidden': true }, h(Icons.CaretDown, { size: 16 }))
    );

    var menu = open ? h('ul', { id: listId, role: 'listbox', className: 'pg-menu pg-combo__menu', ref: menuRef, 'aria-label': props.label || 'Options' },
      list.length ? list.map(function (o, i) {
        var sel = o.value === value;
        return h('li', {
          key: String(o.value), id: listId + '-' + i, role: 'option', 'aria-selected': sel, 'aria-disabled': o.disabled || undefined,
          className: cx('pg-menu__item', 'pg-combo__item', i === active && 'is-active', sel && 'is-selected', o.disabled && 'is-disabled'),
          onMouseEnter: function () { if (!o.disabled) setActive(i); },
          onMouseDown: function (e) { e.preventDefault(); },
          onClick: function () { pick(o); }
        },
          o.icon ? h('span', { className: 'pg-menu__icon' }, o.icon) : null,
          o.prefix ? h('span', { className: 'pg-combo__prefix' }, marked(o.prefix)) : null,
          h('span', { className: 'pg-menu__label' }, marked(o.label)),
          o.suffix ? h('span', { className: 'pg-combo__suffix' }, o.suffix) : null,
          sel ? h('span', { className: 'pg-menu__tick' }, h(Icons.Check, { size: 16 })) : null);
      }) : h('li', { className: 'pg-combo__empty', role: 'presentation' }, props.emptyText ? props.emptyText(query) : 'No results for “' + query + '”')
    ) : null;

    var live = open ? h('span', { className: 'pg-sr-only', 'aria-live': 'polite' }, list.length ? list.length + (list.length === 1 ? ' result' : ' results') : 'No results') : null;
    var root = h('div', { className: 'pg-select pg-combo', ref: rootRef }, control, menu, live);
    return FieldShell({ id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, block: props.block, errorIcon: true, fieldClass: 'pg-field--select', disabled: props.disabled }, root);
  }

  /* ---------- Pickers: shared popover ---------- */
  /* Floats a panel under (or above) a trigger with position: fixed, follows scroll and resize,
     and closes on a press outside. Same behaviour as the Dropdown menu. */
  function usePopover(open, rootRef, panelRef, onClose, deps) {
    var R = window.React;
    R.useLayoutEffect(function () {
      if (!open) return undefined;
      function place() {
        var root = rootRef.current, panel = panelRef.current; if (!root || !panel) return;
        var r = root.firstChild.getBoundingClientRect(), gap = 8, edge = 8, vh = window.innerHeight, vw = window.innerWidth;
        panel.style.position = 'fixed';
        if (panel.getAttribute('data-match') === 'width') panel.style.minWidth = r.width + 'px';
        var hgt = panel.offsetHeight;
        var below = vh - r.bottom - gap - edge, above = r.top - gap - edge;
        var up = below < hgt && above > below;
        panel.style.top = Math.max(edge, up ? r.top - gap - hgt : r.bottom + gap) + 'px';
        panel.style.left = Math.max(edge, Math.min(r.left, vw - panel.offsetWidth - edge)) + 'px';
        panel.setAttribute('data-side', up ? 'top' : 'bottom');
      }
      place();
      window.addEventListener('scroll', place, true); window.addEventListener('resize', place);
      return function () { window.removeEventListener('scroll', place, true); window.removeEventListener('resize', place); };
    }, [open].concat(deps || []));
    R.useEffect(function () {
      if (!open) return undefined;
      function onDown(e) { if (rootRef.current && !rootRef.current.contains(e.target)) onClose(); }
      document.addEventListener('mousedown', onDown);
      return function () { document.removeEventListener('mousedown', onDown); };
    }, [open]);
  }
  function pickerTrigger(o) {
    return h('button', {
      type: 'button', id: o.id, ref: o.ref,
      className: cx('pg-control', 'pg-control--' + o.size, 'pg-select__trigger', 'pg-picker__trigger', o.open && 'is-open', o.error && 'is-error', o.disabled && 'is-disabled'),
      disabled: o.disabled, 'aria-haspopup': o.popup || 'dialog', 'aria-expanded': o.open, 'aria-controls': o.open ? o.id + '-panel' : undefined,
      'aria-labelledby': o.label ? o.id + '-label ' + o.id : undefined, 'aria-label': o.label ? undefined : o.ariaLabel,
      'aria-invalid': o.error ? true : undefined, 'aria-describedby': o.describedBy,
      onClick: o.onClick, onKeyDown: o.onKeyDown
    },
      h('span', { className: 'pg-control__icon pg-picker__lead', 'aria-hidden': true }, o.lead),
      h('span', { className: cx('pg-select__value', !o.text && 'is-placeholder', o.mono && 'pg-picker__mono') }, o.text || o.placeholder),
      h('span', { className: 'pg-select__caret' }, h(Icons.CaretDown, { size: 16 })));
  }
  function pickerField(props, id, root, cls) {
    return FieldShell({ id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, block: props.block, errorIcon: true, fieldClass: 'pg-field--select ' + cls, disabled: props.disabled }, root);
  }

  /* ---------- Date Picker ---------- */
  /* A field that opens a month calendar. Values are ISO dates ("2026-12-11"); range takes [start, end]. */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function isoOf(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dateOf(s) { if (!s) return null; var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function addMonths(d, n) { var t = new Date(d.getFullYear(), d.getMonth() + n, 1); var last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate(); return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), last)); }
  function shortDate(d, year) { return MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getDate() + (year ? ', ' + d.getFullYear() : ''); }
  function DatePicker(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var size = props.size || 'md';
    var range = !!props.range;
    var weekStart = props.weekStartsOn == null ? 0 : props.weekStartsOn;
    var internal = R.useState(props.defaultValue != null ? props.defaultValue : (range ? [] : null));
    var value = props.value !== undefined ? props.value : internal[0];
    var picked = (Array.isArray(value) ? value : (value ? [value] : [])).filter(Boolean); if (!range) picked = picked.slice(0, 1);
    var today = props.today ? dateOf(props.today) : new Date(); today = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    var openS = R.useState(!!props.defaultOpen), open = openS[0];
    var focusS = R.useState(dateOf(picked[0]) || today), focus = focusS[0], setFocus = focusS[1];
    var dirS = R.useState(0), dir = dirS[0];
    var anchorS = R.useState(null), anchor = anchorS[0], setAnchor = anchorS[1];   // range: the first click
    /* how many months sit side by side (Airbnb-style): 2 for a range by default; 1 on narrow screens */
    var wantN = props.months || (range ? 2 : 1);
    var nMonths = wantN > 1 && typeof window !== 'undefined' && window.innerWidth < 720 ? 1 : Math.max(1, Math.min(2, wantN));
    var monthOf = function (d) { return new Date(d.getFullYear(), d.getMonth(), 1); };
    var viewS = R.useState(monthOf(dateOf(picked[0]) || today)), view = viewS[0], setView = viewS[1];
    var hoverS = R.useState(null), hover = hoverS[0], setHover = hoverS[1];
    var rootRef = R.useRef(null), panelRef = R.useRef(null), trigRef = R.useRef(null), gridRef = R.useRef(null);
    var min = dateOf(props.min), max = dateOf(props.max);
    if (props.disablePast && (!min || min < today)) min = today;
    function blocked(d) { return (min && d < min) || (max && d > max) || (props.isDateDisabled && props.isDateDisabled(isoOf(d))); }
    function close(refocus) { openS[1](false); setAnchor(null); setHover(null); if (refocus && trigRef.current) trigRef.current.focus(); }
    usePopover(open, rootRef, panelRef, function () { close(false); }, [view.getTime()]);
    function show() { if (props.disabled) return; var f0 = dateOf(picked[0]) || (min && today < min ? min : today); setFocus(f0); setView(monthOf(f0)); dirS[1](0); openS[1](true); }
    R.useEffect(function () {   // keep keyboard focus on the focused day
      if (!open || !gridRef.current) return;
      var b = gridRef.current.querySelector('[data-day="' + isoOf(focus) + '"]'); if (b) b.focus({ preventScroll: true });
    }, [open, focus.getTime()]);
    function commit(next) { if (props.value === undefined) internal[1](next); if (props.onChange) props.onChange(next); }
    function choose(d) {
      if (blocked(d)) return;
      var iso = isoOf(d);
      if (!range) { commit(iso); close(true); return; }
      if (!anchor) { setAnchor(iso); commit([iso]); return; }
      var a = anchor, b = iso; if (b < a) { var t = a; a = b; b = t; }
      commit([a, b]); close(true);
    }
    function shown(d) { var m = monthOf(d); return m >= view && m <= addMonths(view, nMonths - 1); }
    function move(d) {
      if (!shown(d)) { var nv = d < view ? monthOf(d) : addMonths(monthOf(d), -(nMonths - 1)); dirS[1](nv > view ? 1 : -1); setView(nv); }
      setFocus(d); if (anchor) setHover(isoOf(d));
    }
    function page(n) {
      var nv = addMonths(view, n); dirS[1](n); setView(nv);
      var lastM = addMonths(nv, nMonths - 1);
      if (monthOf(focus) < nv || monthOf(focus) > lastM) setFocus(n > 0 ? nv : new Date(lastM.getFullYear(), lastM.getMonth() + 1, 0));
    }
    function onGridKey(e) {
      var k = e.key, d = null;
      if (k === 'ArrowLeft') d = addDays(focus, -1); else if (k === 'ArrowRight') d = addDays(focus, 1);
      else if (k === 'ArrowUp') d = addDays(focus, -7); else if (k === 'ArrowDown') d = addDays(focus, 7);
      else if (k === 'PageUp') d = addMonths(focus, e.shiftKey ? -12 : -1); else if (k === 'PageDown') d = addMonths(focus, e.shiftKey ? 12 : 1);
      else if (k === 'Home') d = addDays(focus, -((focus.getDay() - weekStart + 7) % 7));
      else if (k === 'End') d = addDays(focus, 6 - ((focus.getDay() - weekStart + 7) % 7));
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); choose(focus); return; }
      else if (k === 'Escape') { e.preventDefault(); close(true); return; }
      if (d) { e.preventDefault(); move(d); }
    }
    function onTrigKey(e) { if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); show(); } }

    var lo = picked[0] || null, hi = range ? (picked[1] || (anchor && hover ? hover : null)) : null;
    if (lo && hi && hi < lo) { var sw = lo; lo = hi; hi = sw; }
    var todayIso = isoOf(today), focusIso = isoOf(focus);
    var heads = [];
    for (var i = 0; i < 7; i++) { var dn = DAYS[(weekStart + i) % 7]; heads.push(h('th', { key: dn, scope: 'col', abbr: dn, className: 'pg-cal__wd' }, dn.slice(0, 2))); }
    /* one month: days of other months are left blank, like Airbnb; the range band is rounded where a row or the month starts or ends */
    function monthTable(m) {
      var first = m, last = new Date(m.getFullYear(), m.getMonth() + 1, 0);
      var lead = (first.getDay() - weekStart + 7) % 7, total = lead + last.getDate(), weeks = Math.ceil(total / 7);
      var rows = [];
      for (var w = 0; w < weeks; w++) {
        var cells = [];
        for (var c = 0; c < 7; c++) {
          var k = w * 7 + c - lead + 1;
          if (k < 1 || k > last.getDate()) { cells.push(h('td', { key: 'x' + w + c, role: 'gridcell', className: 'pg-cal__cell is-empty' })); continue; }
          var d = new Date(m.getFullYear(), m.getMonth(), k), iso = isoOf(d), dis = blocked(d);
          var isEnd = iso === lo || iso === hi, both = range && lo && hi && lo !== hi, inside = both && iso > lo && iso < hi;
          var rowStart = c === 0 || k === 1, rowEnd = c === 6 || k === last.getDate();
          cells.push(h('td', { key: iso, role: 'gridcell', className: cx('pg-cal__cell', inside && 'is-between', both && iso === lo && 'is-start', both && iso === hi && 'is-end', rowStart && 'is-row-start', rowEnd && 'is-row-end'), 'aria-selected': isEnd || inside ? true : undefined },
            h('button', {
              type: 'button', tabIndex: iso === focusIso ? 0 : -1, 'data-day': iso, disabled: dis,
              'aria-label': DAYS[d.getDay()] + ', ' + MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear() + (iso === todayIso ? ' (today)' : ''),
              'aria-pressed': isEnd || undefined, 'aria-current': iso === todayIso ? 'date' : undefined,
              className: cx('pg-cal__day', isEnd && 'is-selected', iso === todayIso && 'is-today'),
              onClick: (function (dd) { return function () { setFocus(dd); choose(dd); }; })(d),
              onMouseEnter: (function (ii) { return function () { if (anchor) setHover(ii); }; })(iso)
            }, d.getDate())));
        }
        rows.push(h('tr', { key: w }, cells));
      }
      var t = MONTHS[m.getMonth()] + ' ' + m.getFullYear();
      return h('div', { key: t, className: cx('pg-cal__month', dir > 0 && 'is-next', dir < 0 && 'is-prev') },
        h('div', { className: 'pg-cal__title', 'aria-live': 'polite' }, t),
        h('table', { role: 'grid', className: 'pg-cal__grid', 'aria-label': t },
          h('thead', null, h('tr', null, heads)),
          h('tbody', { className: 'pg-cal__body' }, rows)));
    }
    var months = []; for (var mi = 0; mi < nMonths; mi++) months.push(addMonths(view, mi));
    var lastView = months[months.length - 1];
    var title = MONTHS[view.getMonth()] + ' ' + view.getFullYear() + (nMonths > 1 ? ' – ' + MONTHS[lastView.getMonth()] + ' ' + lastView.getFullYear() : '');
    var prevOff = !!(min && view <= monthOf(min)), nextOff = !!(max && lastView >= monthOf(max));
    var nav = function (n, label, icon, off) { return h('button', { type: 'button', className: cx('pg-btn pg-btn--ghost pg-btn--sm pg-icon-btn pg-cal__nav', n < 0 ? 'pg-cal__nav--prev' : 'pg-cal__nav--next'), 'aria-label': label, disabled: off, onClick: function () { page(n); } }, h(icon, { size: 16 })); };
    var panel = open ? h('div', { id: id + '-panel', ref: panelRef, role: 'dialog', 'aria-modal': false, 'aria-label': (props.label || 'Choose date') + ', ' + title, className: cx('pg-popover pg-cal', nMonths > 1 && 'pg-cal--two') },
      nav(-1, 'Previous month', Icons.CaretLeft, prevOff),
      nav(1, 'Next month', Icons.CaretRight, nextOff),
      h('div', { className: 'pg-cal__months', ref: gridRef, onKeyDown: onGridKey, onMouseLeave: function () { if (anchor) setHover(null); } }, months.map(monthTable)),
      range ? h('div', { className: 'pg-cal__foot' },
        h('span', null, anchor ? 'Pick an end date' : 'Pick a start date'),
        picked.length ? h('button', { type: 'button', className: 'pg-cal__clear', onClick: function () { setAnchor(null); setHover(null); commit([]); } }, 'Clear dates') : null) : null
    ) : null;

    var text = '';
    if (range && picked[0]) { var a0 = dateOf(picked[0]), b0 = dateOf(picked[1]); text = b0 ? (a0.getFullYear() === b0.getFullYear() ? shortDate(a0) : shortDate(a0, true)) + ' – ' + shortDate(b0, true) : shortDate(a0, true) + ' – …'; }
    else if (!range && picked[0]) text = shortDate(dateOf(picked[0]), true);
    var root = h('div', { className: 'pg-select pg-picker', ref: rootRef },
      pickerTrigger({ id: id, ref: trigRef, size: size, open: open, error: props.error, disabled: props.disabled, label: props.label, ariaLabel: props['aria-label'] || 'Date',
        describedBy: (props.error || props.hint) ? id + '-msg' : undefined, text: text, placeholder: props.placeholder || (range ? 'Select dates' : 'Select date'),
        lead: h(Icons.CalendarBlank, { size: size === 'sm' ? 16 : 20 }), onClick: function () { open ? close(false) : show(); }, onKeyDown: onTrigKey }),
      panel);
    return pickerField(props, id, root, 'pg-field--date');
  }

  /* ---------- Time Picker ---------- */
  /* A field with a list of times every `step` minutes. Values are 24-hour "HH:mm". */
  function timeLabel(v, fmt) {
    var p = v.split(':'), hh = +p[0], mm = p[1];
    if (fmt === '24h') return ('0' + hh).slice(-2) + ':' + mm;
    return ((hh + 11) % 12 + 1) + ':' + mm + ' ' + (hh < 12 ? 'AM' : 'PM');
  }
  function TimePicker(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var size = props.size || 'md', fmt = props.format || '12h', step = props.step || 15;
    var toMin = function (s) { var p = String(s).split(':'); return +p[0] * 60 + +p[1]; };
    var lo = props.min ? toMin(props.min) : 0, hi = props.max ? toMin(props.max) : 24 * 60 - 1;
    var times = [];
    for (var m = lo; m <= hi; m += step) times.push(('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2));
    var internal = R.useState(props.defaultValue != null ? props.defaultValue : null);
    var value = props.value !== undefined ? props.value : internal[0];
    var openS = R.useState(!!props.defaultOpen), open = openS[0];
    var actS = R.useState(-1), active = actS[0], setActive = actS[1];
    var typed = R.useRef({ s: '', t: 0 });
    var rootRef = R.useRef(null), panelRef = R.useRef(null), trigRef = R.useRef(null);
    var listId = id + '-panel';
    function close(refocus) { openS[1](false); if (refocus && trigRef.current) trigRef.current.focus(); }
    usePopover(open, rootRef, panelRef, function () { close(false); }, []);
    function nearest() {
      var at = times.indexOf(value); if (at !== -1) return at;
      var now = props.now ? toMin(props.now) : new Date().getHours() * 60 + new Date().getMinutes(), best = 0;
      times.forEach(function (t, i) { if (Math.abs(toMin(t) - now) < Math.abs(toMin(times[best]) - now)) best = i; });
      return best;
    }
    function show() { if (props.disabled) return; setActive(nearest()); openS[1](true); }
    R.useLayoutEffect(function () {   // open on the picked (or nearest) time, centred in the list
      var p = panelRef.current; if (!open || !p || active < 0) return;
      var el = p.children[active]; if (!el) return;
      if (!p.dataset.ready) { p.scrollTop = el.offsetTop - p.clientHeight / 2 + el.offsetHeight / 2; p.dataset.ready = '1'; }
      else if (el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    }, [open, active]);
    function pick(t) { if (props.value === undefined) internal[1](t); if (props.onChange) props.onChange(t); close(true); }
    function onKeyDown(e) {
      var k = e.key;
      if (!open) { if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') { e.preventDefault(); show(); } return; }
      if (k === 'Escape') { e.preventDefault(); close(true); }
      else if (k === 'Tab') close(false);
      else if (k === 'ArrowDown') { e.preventDefault(); setActive(Math.min(times.length - 1, active + 1)); }
      else if (k === 'ArrowUp') { e.preventDefault(); setActive(Math.max(0, active - 1)); }
      else if (k === 'PageDown') { e.preventDefault(); setActive(Math.min(times.length - 1, active + Math.round(60 / step))); }
      else if (k === 'PageUp') { e.preventDefault(); setActive(Math.max(0, active - Math.round(60 / step))); }
      else if (k === 'Home') { e.preventDefault(); setActive(0); }
      else if (k === 'End') { e.preventDefault(); setActive(times.length - 1); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); if (times[active]) pick(times[active]); }
      else if (/^[0-9:apm ]$/i.test(k)) {   // type-ahead: "9", "93", "9:3", "14"
        var now = Date.now(), tb = typed.current; tb.s = (now - tb.t > 800 ? '' : tb.s) + k.toLowerCase(); tb.t = now;
        var q = tb.s.replace(/\s/g, '');
        var at = times.findIndex(function (t) { var l = timeLabel(t, fmt).toLowerCase().replace(/\s/g, ''); return l.indexOf(q) === 0 || l.replace(':', '').indexOf(q.replace(':', '')) === 0; });
        if (at !== -1) setActive(at);
      }
    }
    var panel = open ? h('ul', { id: listId, ref: panelRef, role: 'listbox', 'aria-label': props.label || 'Time', className: 'pg-menu pg-popover pg-time__list', 'data-match': 'width' },
      times.map(function (t, i) {
        var sel = t === value;
        return h('li', { key: t, id: listId + '-' + i, role: 'option', 'aria-selected': sel,
          className: cx('pg-menu__item', 'pg-time__item', i === active && 'is-active', sel && 'is-selected'),
          onMouseEnter: function () { setActive(i); }, onMouseDown: function (e) { e.preventDefault(); }, onClick: function () { pick(t); } },
          h('span', { className: 'pg-menu__label' }, timeLabel(t, fmt)),
          sel ? h('span', { className: 'pg-menu__tick' }, h(Icons.Check, { size: 16 })) : null);
      })) : null;
    var trig = pickerTrigger({ id: id, ref: trigRef, size: size, open: open, error: props.error, disabled: props.disabled, label: props.label, ariaLabel: props['aria-label'] || 'Time', popup: 'listbox',
      describedBy: (props.error || props.hint) ? id + '-msg' : undefined, text: value ? timeLabel(value, fmt) : '', placeholder: props.placeholder || 'Select time',
      lead: h(Icons.Clock, { size: size === 'sm' ? 16 : 20 }), onClick: function () { open ? close(false) : show(); }, onKeyDown: onKeyDown });
    trig = R.cloneElement(trig, { 'aria-activedescendant': open && times[active] ? listId + '-' + active : undefined });
    return pickerField(props, id, h('div', { className: 'pg-select pg-picker', ref: rootRef }, trig, panel), 'pg-field--time');
  }

  /* ---------- Color Picker ---------- */
  /* A colour panel (no field): Preset / Custom tabs. Values are hex strings ("#313131"). */
  /* Figma Color Picker 287:235: 8 rows × 8 from the system primitives. Neutral (white → black), then
     red, amber, green, teal, blue, violet and pink, steps 100 → 800, light to dark. */
  var COLOR_PRESETS = [
    ['#FFFFFF', '#F8F8F8', '#D2D2D2', '#A8A8A8', '#6E6E6E', '#3b3b3b', '#313131', '#000000'],
    ['#FFE4E2', '#FECDCA', '#FFAAA6', '#FF716F', '#E64249', '#C52A35', '#A21926', '#790C19'],
    ['#FEE7CB', '#FED29C', '#FAB556', '#DE920B', '#B67702', '#976204', '#794E01', '#593802'],
    ['#D4F6D4', '#B6EBB7', '#8DDA90', '#60BD67', '#3F9D49', '#2A8335', '#1A6A25', '#0E4D18'],
    ['#BFF8F4', '#92EEE8', '#3FDED6', '#00C0B8', '#009D97', '#00837D', '#006965', '#004D49'],
    ['#E1ECFF', '#C9DBFE', '#A6C4FF', '#6B9DFB', '#3279F9', '#245DB2', '#1A4FB5', '#193A81'],
    ['#EBE8FE', '#DAD5FE', '#C3BAFE', '#A691FE', '#8A68F3', '#7351D2', '#5C3DAD', '#432A82'],
    ['#FEE3E8', '#FFCBD5', '#FEA7BA', '#F97096', '#D65078', '#B73B61', '#952A4D', '#6F1B37']];
  var PRESET_NAMES = [['White', 'Grey 50', 'Grey 200', 'Grey 300', 'Grey 400', 'Grey 600', 'Charcoal', 'Black'], 'Red', 'Amber', 'Green', 'Teal', 'Blue', 'Violet', 'Pink'];
  function hexOk(s) { return /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(s).trim()); }
  function normHex(s) { s = String(s).trim().replace('#', ''); if (s.length === 3) s = s.split('').map(function (c) { return c + c; }).join(''); return '#' + s.toUpperCase(); }
  function hexToHsv(hex) {
    hex = normHex(hex); var r = parseInt(hex.substr(1, 2), 16) / 255, g = parseInt(hex.substr(3, 2), 16) / 255, b = parseInt(hex.substr(5, 2), 16) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, hh = 0;
    if (d) { hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh *= 60; if (hh < 0) hh += 360; }
    return { h: hh, s: mx ? d / mx : 0, v: mx };
  }
  function hsvToHex(c) {
    var f = function (n) { var k = (n + c.h / 60) % 6; return c.v - c.v * c.s * Math.max(0, Math.min(k, 4 - k, 1)); };
    return '#' + [f(5), f(3), f(1)].map(function (x) { return ('0' + Math.round(x * 255).toString(16)).slice(-2); }).join('').toUpperCase();
  }
  function ColorPicker(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var rows = props.swatches ? (Array.isArray(props.swatches[0]) ? props.swatches : [props.swatches]) : COLOR_PRESETS;
    var presets = [].concat.apply([], rows);
    var tabS = R.useState(props.defaultTab || (presets.length ? 'preset' : 'custom')), tab = presets.length ? tabS[0] : 'custom', setTab = tabS[1];
    R.useEffect(function () { if (props.defaultTab) setTab(props.defaultTab); }, [props.defaultTab]);
    var canPick = typeof window !== 'undefined' && 'EyeDropper' in window;
    var internal = R.useState(normHex(props.defaultValue != null ? props.defaultValue : '#313131'));
    var value = props.value !== undefined ? (props.value ? normHex(props.value) : null) : internal[0];
    var hsvS = R.useState(hexToHsv(value || '#313131')), hsv = hsvS[0], setHsv = hsvS[1];
    var draftS = R.useState(value || ''), draft = draftS[0], setDraft = draftS[1];
    var dragS = R.useState(null), drag = dragS[0], setDrag = dragS[1];
    var areaRef = R.useRef(null), hueRef = R.useRef(null), last = R.useRef(value);
    // a controlled value set from outside moves the thumbs and the hex field
    R.useEffect(function () { if (value && value !== last.current) { last.current = value; setHsv(hexToHsv(value)); setDraft(value); } }, [value]);
    function pickFromScreen() {
      if (!canPick || props.disabled) return;
      new window.EyeDropper().open().then(function (r) { if (r && r.sRGBHex) commit(r.sRGBHex); }).catch(function () {});
    }
    function commit(hex, keepHsv) {
      hex = normHex(hex); last.current = hex;
      if (!keepHsv) setHsv(hexToHsv(hex));
      setDraft(hex);
      if (props.value === undefined) internal[1](hex);
      if (props.onChange) props.onChange(hex);
    }
    function setFrom(next) { setHsv(next); commit(hsvToHex(next), true); }
    function areaAt(e) {
      var r = areaRef.current.getBoundingClientRect();
      setFrom({ h: hsv.h, s: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), v: Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height)) });
    }
    function hueAt(e) { var r = hueRef.current.getBoundingClientRect(); setFrom({ h: Math.max(0, Math.min(359.9, (e.clientX - r.left) / r.width * 360)), s: hsv.s, v: hsv.v }); }
    function startDrag(kind, fn) {
      return function (e) {
        if (e.button !== 0 || props.disabled) return; e.preventDefault(); var th = e.currentTarget.querySelector('.pg-color__thumb'); if (th) th.focus({ preventScroll: true });
        e.currentTarget.setPointerCapture && e.currentTarget.setPointerCapture(e.pointerId); setDrag(kind); fn(e);
      };
    }
    function onAreaKey(e) {
      var st = e.shiftKey ? 0.1 : 0.01, s = hsv.s, v = hsv.v;
      if (e.key === 'ArrowLeft') s -= st; else if (e.key === 'ArrowRight') s += st; else if (e.key === 'ArrowUp') v += st; else if (e.key === 'ArrowDown') v -= st; else return;
      e.preventDefault(); setFrom({ h: hsv.h, s: Math.max(0, Math.min(1, s)), v: Math.max(0, Math.min(1, v)) });
    }
    function onHueKey(e) {
      var st = e.shiftKey ? 10 : 1, hh = hsv.h;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') hh -= st; else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') hh += st;
      else if (e.key === 'Home') hh = 0; else if (e.key === 'End') hh = 359; else return;
      e.preventDefault(); setFrom({ h: (hh + 360) % 360, s: hsv.s, v: hsv.v });
    }
    // arrow keys move between swatches in the 8-column grid (one tab stop: the picked swatch)
    function onGridKey(e) {
      var btns = [].slice.call(e.currentTarget.querySelectorAll('.pg-color__swatch')), i = btns.indexOf(document.activeElement), n = btns.length, cols = (rows[0] || []).length || 8, j = i;
      if (i < 0) return;
      if (e.key === 'ArrowRight') j = Math.min(n - 1, i + 1); else if (e.key === 'ArrowLeft') j = Math.max(0, i - 1);
      else if (e.key === 'ArrowDown') j = Math.min(n - 1, i + cols); else if (e.key === 'ArrowUp') j = Math.max(0, i - cols);
      else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = n - 1; else return;
      e.preventDefault(); btns[j].focus();
    }
    function applyDraft() { if (hexOk(draft)) commit(draft); else setDraft(value || ''); }
    var cur = hsvToHex(hsv), pure = hsvToHex({ h: hsv.h, s: 1, v: 1 });
    var hexId = id + '-hex', dis = !!props.disabled;
    var custom = [
      h('div', { key: 'area', ref: areaRef, className: cx('pg-color__area', drag === 'area' && 'is-dragging'), style: { backgroundColor: pure },
        onPointerDown: startDrag('area', areaAt), onPointerMove: function (e) { if (drag === 'area') areaAt(e); }, onPointerUp: function () { setDrag(null); } },
        h('span', { tabIndex: dis ? -1 : 0, role: 'slider', 'aria-label': 'Saturation and brightness', 'aria-valuetext': 'Saturation ' + Math.round(hsv.s * 100) + '%, brightness ' + Math.round(hsv.v * 100) + '%',
          'aria-valuenow': Math.round(hsv.s * 100), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-disabled': dis || undefined,
          className: 'pg-color__thumb', style: { left: hsv.s * 100 + '%', top: (1 - hsv.v) * 100 + '%', backgroundColor: cur }, onKeyDown: onAreaKey })),
      h('div', { key: 'hue', ref: hueRef, className: cx('pg-color__hue', drag === 'hue' && 'is-dragging'),
        onPointerDown: startDrag('hue', hueAt), onPointerMove: function (e) { if (drag === 'hue') hueAt(e); }, onPointerUp: function () { setDrag(null); } },
        h('span', { tabIndex: dis ? -1 : 0, role: 'slider', 'aria-label': 'Hue', 'aria-valuemin': 0, 'aria-valuemax': 359, 'aria-valuenow': Math.round(hsv.h), 'aria-disabled': dis || undefined,
          className: 'pg-color__thumb pg-color__thumb--hue', style: { left: hsv.h / 360 * 100 + '%', backgroundColor: pure }, onKeyDown: onHueKey })),
      h('div', { key: 'row', className: 'pg-color__row' },
        h('span', { className: 'pg-color__chip', style: { backgroundColor: cur }, 'aria-hidden': true }),
        h('span', { className: 'pg-color__hexwrap' },
          h('label', { className: 'pg-sr-only', htmlFor: hexId }, 'Hex code'),
          h('input', { id: hexId, className: 'pg-color__hex', value: draft, maxLength: 7, spellCheck: false, autoComplete: 'off', disabled: dis, 'aria-invalid': draft && !hexOk(draft) ? true : undefined,
            onChange: function (e) { setDraft(e.target.value); if (hexOk(e.target.value) && e.target.value.replace('#', '').length === 6) commit(e.target.value); },
            onBlur: applyDraft, onKeyDown: function (e) { if (e.key === 'Enter') { e.preventDefault(); applyDraft(); } } }),
          h('span', { className: 'pg-color__fmt', 'aria-hidden': true }, 'HEX')),
        h('button', { type: 'button', className: 'pg-color__pick', 'aria-label': 'Pick a color from the screen', disabled: dis || !canPick, title: canPick ? undefined : 'Not supported in this browser', onClick: pickFromScreen },
          h(Icons.Eyedropper, { size: 16 })))
    ];
    var selIdx = presets.findIndex(function (p) { return value && normHex(p) === value; });
    var grid = h('div', { className: 'pg-color__swatches', role: 'group', 'aria-label': 'Preset colors', onKeyDown: onGridKey }, rows.map(function (row, ri) {
      return row.map(function (p, ci) {
        var k = ri * (rows[0] || row).length + ci, sel = value && normHex(p) === value;
        var nmRow = PRESET_NAMES[ri], name = Array.isArray(nmRow) ? nmRow[ci] : (nmRow ? nmRow + ' ' + (ci + 1) * 100 : '');
        var light = hexToHsv(p).v > 0.75 && hexToHsv(p).s < 0.35;
        return h('button', { key: ri + '-' + ci, type: 'button', disabled: dis, tabIndex: k === (selIdx < 0 ? 0 : selIdx) ? 0 : -1,
          className: cx('pg-color__swatch', sel && 'is-selected', light && 'is-light'), style: { backgroundColor: p },
          'aria-label': (name ? name + ', ' : '') + normHex(p), 'aria-pressed': !!sel, onClick: function () { commit(p); } },
          sel ? h(Icons.Check, { size: 14 }) : null);
      });
    }));
    return h('div', { id: props.id, role: 'group', 'aria-label': props['aria-label'] || props.label || 'Color', 'aria-disabled': dis || undefined,
      className: cx('pg-color', 'is-' + tab, dis && 'is-disabled', props.className), style: props.style },
      presets.length ? h('div', { className: 'pg-color__tabs' }, h(Tabs, { block: true, size: 'sm', label: 'Color source', value: tab, onChange: function (v) { setTab(v); if (v === 'custom' && value) setHsv(hexToHsv(value)); },
        items: [{ value: 'preset', label: 'Preset' }, { value: 'custom', label: 'Custom' }] })) : null,
      h('div', { key: tab, className: 'pg-color__pane' }, tab === 'preset' ? grid : custom));
  }

  /* ---------- Slider ---------- */
  /* One thumb (a number) or two (a range [low, high]). Drag a thumb or click the track; arrows step, Page keys jump, Home/End go to the ends. */
  function Slider(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var min = props.min != null ? props.min : 0, max = props.max != null ? props.max : 100, step = props.step || 1;
    var gapMin = props.minDistance != null ? props.minDistance : 0;
    var isRange = Array.isArray(props.value !== undefined ? props.value : props.defaultValue);
    var start = props.defaultValue != null ? props.defaultValue : (isRange ? [min, max] : min);
    var internal = R.useState(start);
    var raw = props.value !== undefined ? props.value : internal[0];
    var vals = isRange ? raw.slice() : [raw];
    var animated = props.animated !== false;
    var trackRef = R.useRef(null), drag = R.useRef(null);
    var dragging = R.useState(-1), setDragging = dragging[1];
    /* liquid thumb: the knob stretches along the direction it moves, by how fast it moves, then springs back round */
    var blobs = R.useRef([]), goo = R.useRef({ s: [], t: [], raf: 0, x: null, at: 0 });
    function wobble(i, amt) {
      if (!animated || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      var g = goo.current; g.t[i] = Math.max(g.t[i] || 0, Math.min(0.4, amt)); g.s[i] = g.s[i] || 0;
      if (g.raf) return;
      (function tick() {
        var live = false;
        for (var k = 0; k < g.t.length; k++) {
          if (g.t[k] == null) continue;
          g.s[k] += (g.t[k] - g.s[k]) * 0.35; g.t[k] *= 0.84;
          if (g.s[k] < 0.002 && g.t[k] < 0.002) { g.s[k] = 0; g.t[k] = 0; } else live = true;
          var el = blobs.current[k]; if (el) el.style.transform = g.s[k] ? 'scale(' + (1 + g.s[k]).toFixed(3) + ',' + (1 - g.s[k] * 0.55).toFixed(3) + ')' : '';
        }
        g.raf = live ? requestAnimationFrame(tick) : 0;
      })();
    }
    R.useEffect(function () { return function () { cancelAnimationFrame(goo.current.raf); }; }, []);
    var fmt = function (v) {
      if (props.format) return props.format(v);
      var n = Number(v).toLocaleString('en-US', { maximumFractionDigits: (String(step).split('.')[1] || '').length });
      return (props.prefix || '') + n + (props.suffix || '');
    };
    var pct = function (v) { return max === min ? 0 : ((v - min) / (max - min)) * 100; };
    function snap(v) { var s = Math.round((v - min) / step) * step + min; var d = (String(step).split('.')[1] || '').length; return Math.min(max, Math.max(min, Number(s.toFixed(d)))); }
    function commit(next) {
      var out = isRange ? next : next[0];
      if (props.value === undefined) internal[1](out);
      if (props.onChange) props.onChange(out);
    }
    function setAt(i, v) {
      v = snap(v);
      var next = vals.slice();
      if (isRange) { if (i > 0) v = Math.max(v, next[i - 1] + gapMin); if (i < next.length - 1) v = Math.min(v, next[i + 1] - gapMin); }
      if (next[i] === v) return;
      next[i] = v; commit(next);
    }
    function valueAt(clientX) {
      var r = trackRef.current.getBoundingClientRect();
      return min + Math.min(1, Math.max(0, (clientX - r.left) / r.width)) * (max - min);
    }
    function onDown(e) {
      if (props.disabled || e.button > 0) return;
      var v = valueAt(e.clientX);
      var i = 0;
      if (isRange) { var best = Infinity; vals.forEach(function (x, k) { var d = Math.abs(v - x); if (d < best || (d === best && v > x)) { best = d; i = k; } }); }
      drag.current = i; setDragging(i);
      wobble(i, Math.min(0.3, Math.abs(pct(v) - pct(vals[i])) / 100));
      setAt(i, v);
      var thumb = trackRef.current.parentNode.querySelectorAll('.pg-slider__thumb')[i]; if (thumb) thumb.focus({ focusVisible: false, preventScroll: true });
      e.preventDefault();
      var g = goo.current; g.x = e.clientX; g.at = performance.now();
      function move(ev) {
        if (drag.current == null) return;
        var now = performance.now(), dt = Math.max(8, now - g.at), vel = Math.abs(ev.clientX - g.x) / dt;
        g.x = ev.clientX; g.at = now; wobble(drag.current, vel * 0.4);
        setAt(drag.current, valueAt(ev.clientX));
      }
      function up() { drag.current = null; setDragging(-1); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); }
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    }
    function onKey(i, e) {
      var big = props.pageStep || Math.max(step, (max - min) / 10), v = vals[i], k = e.key;
      if (k === 'ArrowRight' || k === 'ArrowUp') v += step;
      else if (k === 'ArrowLeft' || k === 'ArrowDown') v -= step;
      else if (k === 'PageUp') v += big; else if (k === 'PageDown') v -= big;
      else if (k === 'Home') v = isRange && i > 0 ? vals[i - 1] + gapMin : min;
      else if (k === 'End') v = isRange && i < vals.length - 1 ? vals[i + 1] - gapMin : max;
      else return;
      e.preventDefault(); wobble(i, 0.12); setAt(i, v);
    }
    var lo = isRange ? pct(vals[0]) : 0, hi = pct(vals[vals.length - 1]);
    var names = props.thumbLabels || (vals.length === 2 ? ['Minimum', 'Maximum'] : isRange ? vals.map(function (x, k) { return 'Value ' + (k + 1); }) : [props.label || 'Value']);
    var shown = vals.length === 2 ? fmt(vals[0]) + ' – ' + fmt(vals[1]) : vals.map(fmt).join(', ');
    var ticks = props.ticks && (max - min) / step <= 100 ? Array.from({ length: Math.round((max - min) / step) + 1 }, function (x, k) { return min + k * step; }) : null;
    return h('div', { className: cx('pg-slider', isRange && 'pg-slider--range', !animated && 'pg-slider--static', props.disabled && 'is-disabled', dragging[0] >= 0 && 'is-dragging', props.className), role: isRange ? 'group' : undefined, 'aria-labelledby': props.label ? id + '-label' : undefined },
      (props.label || props.showValue !== false) ? h('div', { className: 'pg-slider__head' },
        props.label ? h('span', { className: 'pg-slider__label', id: id + '-label' }, props.label) : h('span'),
        props.showValue !== false ? h('span', { className: 'pg-slider__value', 'aria-hidden': true }, shown) : null) : null,
      h('div', { className: 'pg-slider__area', onPointerDown: onDown },
        h('div', { className: 'pg-slider__track', ref: trackRef },
          h('div', { className: 'pg-slider__fill', style: { left: lo + '%', width: (hi - lo) + '%' } }),
          ticks ? h('div', { className: 'pg-slider__ticks', 'aria-hidden': true }, ticks.map(function (t) { var p = pct(t); return h('span', { key: t, className: cx('pg-slider__tick', p > lo && p < hi && 'is-in'), style: { left: p + '%' } }); })) : null),
        vals.map(function (v, i) {
          return h('span', {
            key: i, className: cx('pg-slider__thumb', dragging[0] === i && 'is-active'), style: { left: pct(v) + '%' },
            role: 'slider', tabIndex: props.disabled ? -1 : 0,
            'aria-label': props.label ? (isRange ? props.label + ' ' + names[i].toLowerCase() : props.label) : names[i],
            'aria-valuemin': isRange && i > 0 ? vals[i - 1] + gapMin : min, 'aria-valuemax': isRange && i < vals.length - 1 ? vals[i + 1] - gapMin : max,
            'aria-valuenow': v, 'aria-valuetext': fmt(v), 'aria-disabled': props.disabled || undefined,
            'aria-orientation': 'horizontal',
            onKeyDown: function (e) { if (!props.disabled) onKey(i, e); }
          }, h('span', { className: 'pg-slider__blob', 'aria-hidden': true, ref: function (el) { blobs.current[i] = el; } }));
        })),
      props.showMinMax !== false ? h('div', { className: 'pg-slider__ends', 'aria-hidden': true }, h('span', null, fmt(min)), h('span', null, fmt(max))) : null,
      props.hint ? h('p', { className: 'pg-slider__hint' }, props.hint) : null,
      props.name ? (vals.length === 2 ? [h('input', { key: 'a', type: 'hidden', name: props.name + '[min]', value: vals[0] }), h('input', { key: 'b', type: 'hidden', name: props.name + '[max]', value: vals[1] })] : isRange ? vals.map(function (x, k) { return h('input', { key: k, type: 'hidden', name: props.name + '[' + k + ']', value: x }); }) : h('input', { type: 'hidden', name: props.name, value: vals[0] })) : null
    );
  }

  /* ---------- Stepper ---------- */
  /* A number field with − and + buttons. Type a number, press the buttons (hold to repeat), or use the arrow keys. */
  function Stepper(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var size = props.size || 'md';
    var min = props.min != null ? props.min : -Infinity, max = props.max != null ? props.max : Infinity, step = props.step || 1;
    var dec = (String(step).split('.')[1] || '').length;
    var internal = R.useState(props.defaultValue != null ? props.defaultValue : (isFinite(min) ? min : 0));
    var value = props.value !== undefined ? props.value : internal[0];
    var draft = R.useState(null), text = draft[0], setText = draft[1];
    var timer = R.useRef(null), valRef = R.useRef(value), inputRef = R.useRef(null), seen = R.useRef(value);
    valRef.current = value;
    /* the number rolls in from the direction it moved (up for +, down for −) */
    R.useLayoutEffect(function () {
      var el = inputRef.current, from = seen.current; seen.current = value;
      if (!el || from === value || !el.animate) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var dir = value > from ? 1 : -1;
      el.animate([{ transform: 'translateY(' + (dir * 8) + 'px)', opacity: 0, filter: 'blur(2px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }], { duration: 240, easing: 'cubic-bezier(.32,.72,0,1)' });
    }, [value]);
    var clamp = function (v) { return Math.min(max, Math.max(min, Number(Number(v).toFixed(dec)))); };
    function commit(v, dir) {
      v = clamp(v);
      if (v === valRef.current) return false;
      valRef.current = v;
      if (props.value === undefined) internal[1](v);
      if (props.onChange) props.onChange(v);
      return true;
    }
    function nudge(dir, mult) { return commit(valRef.current + dir * step * (mult || 1), dir); }
    function stopRepeat() { clearTimeout(timer.current); timer.current = null; }
    function startRepeat(dir) {
      if (props.disabled) return;
      nudge(dir);
      var delay = 400;
      (function loop() { timer.current = setTimeout(function () { if (nudge(dir)) { delay = Math.max(50, delay * 0.8); loop(); } }, delay); })();
    }
    R.useEffect(function () { return stopRepeat; }, []);
    function onKey(e) {
      var k = e.key;
      if (k === 'ArrowUp') nudge(1); else if (k === 'ArrowDown') nudge(-1);
      else if (k === 'PageUp') nudge(1, 10); else if (k === 'PageDown') nudge(-1, 10);
      else if (k === 'Home' && isFinite(min)) commit(min, -1); else if (k === 'End' && isFinite(max)) commit(max, 1);
      else if (k === 'Enter') { e.currentTarget.blur(); return; }
      else return;
      e.preventDefault(); setText(null);
    }
    function onBlur() {
      if (text !== null) { var n = parseFloat(String(text).replace(/[^0-9.\-]/g, '')); if (!isNaN(n)) commit(Math.round(n / step) * step); setText(null); }
    }
    var fmt = function (v) { return props.format ? props.format(v) : Number(v).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); };
    var btn = function (dir) {
      var off = props.disabled || (dir < 0 ? value <= min : value >= max);
      return h('button', {
        type: 'button', tabIndex: -1, className: 'pg-stepper__btn pg-stepper__btn--' + (dir < 0 ? 'dec' : 'inc'), disabled: off,
        'aria-label': (dir < 0 ? 'Decrease ' : 'Increase ') + (props.label || 'value').toLowerCase(), 'aria-controls': id,
        onPointerDown: function (e) { if (e.button > 0) return; e.preventDefault(); startRepeat(dir); },
        onPointerUp: stopRepeat, onPointerLeave: stopRepeat, onPointerCancel: stopRepeat,
        onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nudge(dir); } }
      }, h(dir < 0 ? Icons.Minus : Icons.Plus, { size: size === 'sm' ? 14 : 16 }));
    };
    var describedBy = (props.error || props.hint) ? id + '-msg' : undefined;
    var control = h('div', { className: cx('pg-control', 'pg-control--' + size, 'pg-stepper', props.error && 'is-error', props.disabled && 'is-disabled', props.block && 'pg-stepper--block', props.className) },
      btn(-1),
      h('span', { className: 'pg-stepper__field' },
        props.prefix ? h('span', { className: 'pg-stepper__affix' }, props.prefix) : null,
        h('input', {
          ref: inputRef, id: id, className: 'pg-control__input pg-stepper__input', type: 'text', inputMode: dec ? 'decimal' : 'numeric', role: 'spinbutton', autoComplete: 'off',
          value: text !== null ? text : fmt(value), disabled: props.disabled, name: props.name,
          'aria-valuenow': value, 'aria-valuemin': isFinite(min) ? min : undefined, 'aria-valuemax': isFinite(max) ? max : undefined,
          'aria-valuetext': (props.prefix || '') + fmt(value) + (props.suffix ? ' ' + props.suffix : ''),
          'aria-invalid': props.error ? true : undefined, 'aria-describedby': describedBy,
          style: { width: Math.max(2, String(text !== null ? text : fmt(value)).length) + 1 + 'ch' },
          onChange: function (e) { setText(e.target.value); }, onKeyDown: onKey, onBlur: onBlur,
          onFocus: function (e) { try { e.target.select(); } catch (x) {} }
        }),
        props.suffix ? h('span', { className: 'pg-stepper__affix' }, props.suffix) : null),
      btn(1));
    return FieldShell({ id: id, label: props.label, hint: props.hint, error: props.error, required: props.required, block: props.block !== undefined ? props.block : false, errorIcon: true, fieldClass: 'pg-field--stepper', disabled: props.disabled }, control);
  }

  /* ---------- Rating ---------- */
  /* Stars from 1 to max. Hover previews, click picks, clicking the same star again clears (allowClear).
     Works as a radio group: arrows move, Home/End jump. readOnly shows a score, halves included. */
  function Rating(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var max = props.max || 5, size = props.size || 'md';
    var internal = R.useState(props.defaultValue != null ? props.defaultValue : 0);
    var value = props.value !== undefined ? props.value : internal[0];
    var hov = R.useState(0), hover = hov[0], setHover = hov[1];
    var labels = props.labels || ['Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
    var ro = props.readOnly, off = props.disabled;
    function pick(v) {
      if (ro || off) return;
      if (v === value && props.allowClear !== false) v = 0;
      if (props.value === undefined) internal[1](v);
      if (props.onChange) props.onChange(v);
    }
    var shown = hover || value;
    var px = size === 'sm' ? 16 : size === 'lg' ? 32 : 24;
    var stars = [];
    for (var i = 1; i <= max; i++) (function (n) {
      var fill = shown >= n ? 1 : shown >= n - 0.5 ? 0.5 : 0;
      var star = h('span', { className: 'pg-rating__glyph', 'aria-hidden': true },
        h(Icons.StarFill, { size: px }),
        fill ? h('span', { className: 'pg-rating__on', style: { width: fill * 100 + '%' } }, h(Icons.StarFill, { size: px })) : null);
      if (ro) { stars.push(h('span', { key: n, className: 'pg-rating__star' }, star)); return; }
      stars.push(h('button', {
        key: n, type: 'button', role: 'radio', 'aria-checked': value === n, 'aria-label': n + (n === 1 ? ' star' : ' stars') + (labels[n - 1] && max === 5 ? ', ' + labels[n - 1] : ''),
        tabIndex: off ? -1 : (value ? (value === n ? 0 : -1) : (n === 1 ? 0 : -1)), disabled: off,
        className: cx('pg-rating__star', shown >= n && 'is-on', hover && hover >= n && 'is-preview'),
        onMouseEnter: function () { setHover(n); }, onFocus: function () {},
        onClick: function () { pick(n); },
        onKeyDown: function (e) {
          var k = e.key, to = null;
          if (k === 'ArrowRight' || k === 'ArrowUp') to = Math.min(max, (value || 0) + 1);
          else if (k === 'ArrowLeft' || k === 'ArrowDown') to = Math.max(props.allowClear === false ? 1 : 0, (value || 0) - 1);
          else if (k === 'Home') to = 1; else if (k === 'End') to = max;
          else if (k === ' ' || k === 'Enter') { e.preventDefault(); pick(n); return; }
          if (to == null) return;
          e.preventDefault();
          if (props.value === undefined) internal[1](to);
          if (props.onChange) props.onChange(to);
          var row = e.currentTarget.parentNode; var b = row && row.children[Math.max(0, to - 1)]; if (b) b.focus();
        }
      }, star));
    })(i);
    var caption = props.showValue === false ? null : ro ? Number(value).toFixed(1) + (props.count != null ? ' (' + props.count + ')' : '') : (shown ? labels[shown - 1] || shown + '/' + max : (props.placeholder || 'No rating'));
    return h('div', { className: cx('pg-rating', 'pg-rating--' + size, ro && 'is-readonly', off && 'is-disabled', props.className) },
      props.label ? h('span', { className: 'pg-field__label', id: id + '-label' }, props.label) : null,
      h('div', { className: 'pg-rating__row' },
        h('div', {
          className: 'pg-rating__stars', role: ro ? 'img' : 'radiogroup',
          'aria-label': ro ? 'Rated ' + value + ' out of ' + max : undefined, 'aria-labelledby': !ro && props.label ? id + '-label' : undefined,
          onMouseLeave: function () { setHover(0); }
        }, stars),
        caption != null ? h('span', { className: cx('pg-rating__caption', !shown && !ro && 'is-empty'), 'aria-hidden': true }, caption) : null),
      props.name ? h('input', { type: 'hidden', name: props.name, value: value }) : null);
  }

  /* ---------- EditableText ---------- */
  /* Text that turns into a field when clicked (or Enter / F2). Enter or leaving saves, Escape cancels. */
  function EditableText(props) {
    var R = window.React;
    var size = props.size || 'md';
    var internal = R.useState(props.defaultValue != null ? props.defaultValue : '');
    var value = props.value !== undefined ? props.value : internal[0];
    var ed = R.useState(!!props.defaultEditing), editing = ed[0], setEditing = ed[1];
    var dr = R.useState(value), draft = dr[0], setDraft = dr[1];
    var inputRef = R.useRef(null), viewRef = R.useRef(null), skipBlur = R.useRef(false);
    var justSaved = R.useState(0);
    R.useEffect(function () { if (editing && inputRef.current) { inputRef.current.focus(); inputRef.current.select(); } }, [editing]);
    function start() { if (props.disabled) return; setDraft(value); setEditing(true); }
    function finish(save) {
      var next = String(draft);
      if (save && props.required && !next.trim()) save = false;
      if (save && next !== value) {
        if (props.value === undefined) internal[1](next);
        if (props.onChange) props.onChange(next);
        justSaved[1](justSaved[0] + 1);
      }
      setEditing(false);
      setTimeout(function () { if (viewRef.current) viewRef.current.focus(); }, 0);
    }
    var label = props.label || 'Text';
    if (editing) {
      return h('span', { className: cx('pg-editable', 'pg-editable--' + size, 'is-editing', props.block && 'pg-editable--block', props.className) },
        h('input', {
          ref: inputRef, className: 'pg-editable__input', value: draft, maxLength: props.maxLength, placeholder: props.placeholder,
          'aria-label': label, size: Math.max(4, String(draft || props.placeholder || '').length + 1),
          onChange: function (e) { setDraft(e.target.value); },
          onKeyDown: function (e) {
            if (e.key === 'Enter') { e.preventDefault(); skipBlur.current = true; finish(true); }
            else if (e.key === 'Escape') { e.preventDefault(); skipBlur.current = true; finish(false); }
          },
          onBlur: function () { if (skipBlur.current) { skipBlur.current = false; return; } finish(props.saveOnBlur !== false); }
        }),
        h('span', { className: 'pg-editable__actions' },
          h('button', { type: 'button', className: 'pg-editable__act', 'aria-label': 'Save', onMouseDown: function (e) { e.preventDefault(); }, onClick: function () { skipBlur.current = true; finish(true); } }, h(Icons.Check, { size: 14 })),
          h('button', { type: 'button', className: 'pg-editable__act', 'aria-label': 'Cancel', onMouseDown: function (e) { e.preventDefault(); }, onClick: function () { skipBlur.current = true; finish(false); } }, h(Icons.X, { size: 14 }))));
    }
    var empty = !value;
    return h('span', {
      ref: viewRef, role: 'button', tabIndex: props.disabled ? -1 : 0, 'aria-disabled': props.disabled || undefined,
      'aria-label': (empty ? label + ', empty' : label + ': ' + value) + '. Press Enter to edit',
      className: cx('pg-editable', 'pg-editable--' + size, empty && 'is-empty', props.disabled && 'is-disabled', props.block && 'pg-editable--block', props.className),
      onClick: start,
      onKeyDown: function (e) { if (e.key === 'Enter' || e.key === 'F2' || e.key === ' ') { e.preventDefault(); start(); } }
    },
      h('span', { key: justSaved[0], className: cx('pg-editable__text', justSaved[0] && 'is-saved') }, empty ? (props.placeholder || 'Add text') : value),
      props.disabled ? null : h('span', { className: 'pg-editable__pen', 'aria-hidden': true }, h(Icons.PencilSimple, { size: size === 'lg' ? 18 : 14 })));
  }

  /* ---------- FileUpload ---------- */
  /* A drop zone plus the list of picked files. Drag files on it, or click / press Enter to browse.
     Checks type (accept) and size (maxSize) and lists rejected files with the reason. Upload progress comes from you via `files`. */
  /* File type mark (Figma "File" component 265:744): a white page with a folded corner (border-strong)
     and the type on a coloured label. PDF pink-500, DOC blue-500, CSV green-400. */
  var FILE_KINDS = { pdf: ['PDF', 'var(--pink-500, #d65078)'], csv: ['CSV', 'var(--green-400, #60bd67)'], xls: ['XLS', 'var(--green-400, #60bd67)'], xlsx: ['XLS', 'var(--green-400, #60bd67)'],
    doc: ['DOC', 'var(--blue-500, #3279f9)'], docx: ['DOC', 'var(--blue-500, #3279f9)'], txt: ['TXT', 'var(--blue-500, #3279f9)'],
    png: ['IMG', 'var(--violet-500, #8a68f3)'], jpg: ['IMG', 'var(--violet-500, #8a68f3)'], jpeg: ['IMG', 'var(--violet-500, #8a68f3)'], gif: ['IMG', 'var(--violet-500, #8a68f3)'], svg: ['SVG', 'var(--violet-500, #8a68f3)'],
    zip: ['ZIP', 'var(--amber-400, #de920b)'] };
  function fileKind(name) {
    var ext = String(name || '').split('.').pop().toLowerCase();
    return FILE_KINDS[ext] || [ext && ext !== String(name || '').toLowerCase() ? ext.slice(0, 4).toUpperCase() : 'FILE', 'var(--neutral-400, #6e6e6e)'];
  }
  function FileMark(props) {
    var k = fileKind(props.name), s = props.size || 36;
    return h('svg', { className: 'pg-filemark', viewBox: '0 0 40 40', width: s, height: s, 'aria-hidden': true, focusable: 'false' },
      h('path', { d: 'M10.75 6A3.25 3.25 0 0 1 14 2.75h11.18L35.25 14v20A3.25 3.25 0 0 1 32 37.25H14A3.25 3.25 0 0 1 10.75 34Z', fill: 'var(--color-bg-default, #fff)', stroke: 'var(--color-border-strong, #d2d2d2)', strokeWidth: 1.5 }),
      h('path', { d: 'M35 14H28a3 3 0 0 1-3-3V3', fill: 'none', stroke: 'var(--color-border-strong, #d2d2d2)', strokeWidth: 1.5, strokeLinecap: 'round' }),
      h('rect', { x: 4, y: 19.5, width: 26, height: 14, rx: 4, fill: k[1] }),
      h('text', { x: 17, y: 29.4, textAnchor: 'middle', fill: '#fff', fontSize: k[0].length > 3 ? 6.5 : 8, fontWeight: 500 }, k[0]));
  }

  function fileSize(b) { if (b == null) return ''; if (b < 1024) return b + ' B'; if (b < 1048576) return Math.round(b / 102.4) / 10 + ' KB'; return Math.round(b / 104857.6) / 10 + ' MB'; }
  function FileUpload(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var internal = R.useState(props.defaultFiles || []);
    var files = props.files !== undefined ? props.files : internal[0];
    var over = R.useState(false), inputRef = R.useRef(null), depth = R.useRef(0);
    function accepts(f) {
      if (!props.accept) return true;
      var name = (f.name || '').toLowerCase(), type = f.type || '';
      return props.accept.split(',').some(function (a) {
        a = a.trim().toLowerCase(); if (!a) return false;
        if (a[0] === '.') return name.slice(-a.length) === a;
        if (a.slice(-2) === '/*') return type.indexOf(a.slice(0, -1)) === 0;
        return type === a;
      });
    }
    function add(list) {
      if (props.disabled) return;
      var picked = Array.prototype.slice.call(list || []);
      if (!props.multiple) picked = picked.slice(0, 1);
      var made = picked.map(function (f, i) {
        var err = !accepts(f) ? 'This file type is not allowed' : props.maxSize && f.size > props.maxSize ? 'Larger than ' + fileSize(props.maxSize) : null;
        return { id: Date.now() + '-' + i + '-' + f.name, name: f.name, size: f.size, file: f, status: err ? 'error' : 'done', error: err || undefined };
      });
      var next = props.multiple ? files.concat(made) : made;
      if (props.files === undefined) internal[1](next);
      if (props.onFiles) props.onFiles(made.filter(function (x) { return x.status !== 'error'; }).map(function (x) { return x.file; }), made);
      if (props.onChange) props.onChange(next);
    }
    function remove(f) {
      var next = files.filter(function (x) { return x !== f && (f.id == null || x.id !== f.id); });
      if (props.files === undefined) internal[1](next);
      if (props.onRemove) props.onRemove(f);
      if (props.onChange) props.onChange(next);
    }
    var describedBy = id + '-hint';
    var zone = h('div', {
      className: cx('pg-upload__zone', over[0] && 'is-over', props.disabled && 'is-disabled'),
      role: 'button', tabIndex: props.disabled ? -1 : 0, 'aria-disabled': props.disabled || undefined,
      'aria-label': (props.label || 'Upload files') + '. Drop files here or press Enter to browse', 'aria-describedby': describedBy,
      onClick: function () { if (!props.disabled && inputRef.current) inputRef.current.click(); },
      onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!props.disabled && inputRef.current) inputRef.current.click(); } },
      onDragEnter: function (e) { e.preventDefault(); depth.current++; if (!props.disabled) over[1](true); },
      onDragOver: function (e) { e.preventDefault(); },
      onDragLeave: function () { depth.current = Math.max(0, depth.current - 1); if (!depth.current) over[1](false); },
      onDrop: function (e) { e.preventDefault(); depth.current = 0; over[1](false); add(e.dataTransfer && e.dataTransfer.files); }
    },
      h('span', { className: 'pg-upload__icon', 'aria-hidden': true }, h(Icons.CloudUpload, { size: 32 })),
      h('span', { className: 'pg-upload__title' }, over[0] ? 'Drop to upload' : h(R.Fragment, null, 'Drop files here or ', h('span', { className: 'pg-upload__browse' }, 'browse'))),
      h('span', { className: 'pg-upload__hint', id: describedBy }, props.hint || (props.multiple ? 'Add one or more files' : 'Add one file')),
      h('input', { ref: inputRef, type: 'file', className: 'pg-sr-only', tabIndex: -1, 'aria-hidden': true, accept: props.accept, multiple: !!props.multiple, disabled: props.disabled, name: props.name,
        onChange: function (e) { add(e.target.files); e.target.value = ''; } }));
    var list = files.length ? h('ul', { className: 'pg-upload__list', 'aria-label': 'Files' }, files.map(function (f) {
      var st = f.status || 'done';
      var sub = st === 'error' ? f.error || 'Upload failed'
        : st === 'uploading' ? h(R.Fragment, null, fileSize(f.size) + ' · ' + Math.round(f.progress || 0) + '% · Uploading',
            h('span', { className: 'pg-upload__dots', 'aria-hidden': true }, h('i', null, '.'), h('i', null, '.'), h('i', null, '.')))
        : fileSize(f.size) + ' · Completed';
      return h('li', { key: f.id || f.name, className: cx('pg-upload__file', 'is-' + st) },
        h('span', { className: 'pg-upload__row' },
          h('span', { className: 'pg-upload__ficon', 'aria-hidden': true }, h(FileMark, { name: f.name })),
          h('span', { className: 'pg-upload__meta' },
            h('span', { className: 'pg-upload__name' }, f.name),
            h('span', { className: 'pg-upload__sub' }, sub)),
          h('button', { type: 'button', className: 'pg-upload__remove', 'aria-label': (st === 'uploading' ? 'Cancel ' : 'Remove ') + f.name, onClick: function () { remove(f); } }, h(Icons.X, { size: 14 }))),
        st === 'uploading' ? h('span', { className: 'pg-upload__bar', role: 'progressbar', 'aria-label': 'Uploading ' + f.name, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(f.progress || 0) },
          h('span', { style: { width: Math.max(2, Math.min(100, f.progress || 0)) + '%' } })) : null);
    })) : null;
    return h('div', { className: cx('pg-upload', files.length && 'has-files', props.disabled && 'is-disabled', props.className) },
      props.label ? h('span', { className: 'pg-field__label' }, props.label) : null, zone, list,
      h('span', { className: 'pg-sr-only', 'aria-live': 'polite' }, files.length ? files.length + (files.length === 1 ? ' file' : ' files') : ''));
  }

  /* ---------- Chip ---------- */
  function Chip(props) {
    var size = props.size || 'md';
    var cls = cx('pg-chip', 'pg-chip--' + size, props.selected && 'is-selected', props.disabled && 'is-disabled', props.className);
    var lead = props.selected ? h('span', { className: 'pg-chip__check' }, h(Icons.Check, { size: 16 }))
      : props.icon ? h('span', { className: 'pg-chip__icon' }, props.icon) : null;
    if (props.onRemove) {
      return h('span', { className: cls },
        lead, h('span', { className: 'pg-chip__label' }, props.children),
        h('button', {
          type: 'button', className: 'pg-chip__remove', disabled: props.disabled,
          'aria-label': 'Remove ' + (typeof props.children === 'string' ? props.children : ''), onClick: props.onRemove
        }, h(Icons.X, { size: 14 }))
      );
    }
    if (props.href) {
      return h('a', { className: cls, href: props.href, target: props.target, rel: props.target === '_blank' ? 'noreferrer' : undefined, title: props.title, style: props.style },
        lead, h('span', { className: 'pg-chip__label' }, props.children));
    }
    return h('button', {
      type: 'button', className: cls, disabled: props.disabled, title: props.title, style: props.style,
      'aria-pressed': props.onClick ? !!props.selected : undefined, onClick: props.onClick
    }, lead, h('span', { className: 'pg-chip__label' }, props.children));
  }

  /* ---------- Tabs (segmented or line), with a sliding indicator ---------- */
  function Tabs(props) {
    var R = window.React;
    var items = props.items || [];
    var variant = props.variant || 'segmented';
    var size = props.size || 'md';
    var first = items.length ? items[0].value : null;
    var internal = R.useState(props.defaultValue !== undefined ? props.defaultValue : first);
    var value = props.value !== undefined ? props.value : internal[0];
    var refs = R.useRef([]);
    var listRef = R.useRef(null);
    var ind = R.useState(null);
    var ready = R.useState(false);
    var activeIndex = items.findIndex(function (it) { return it.value === value; });

    function measure() {
      var el = refs.current[activeIndex];
      if (!el) { ind[1](null); return; }
      ind[1]({ x: el.offsetLeft, w: el.offsetWidth });
    }
    R.useLayoutEffect(measure, [activeIndex, variant, size, items.length]);
    R.useEffect(function () {
      var raf = window.requestAnimationFrame(function () { ready[1](true); });
      var ro = window.ResizeObserver ? new window.ResizeObserver(function () { measure(); }) : null;
      if (ro && listRef.current) ro.observe(listRef.current);
      return function () { window.cancelAnimationFrame(raf); if (ro) ro.disconnect(); };
    }, [activeIndex]);

    function select(v) { if (props.value === undefined) internal[1](v); if (props.onChange) props.onChange(v); }
    function onKeyDown(e, i) {
      var enabled = items.map(function (it, n) { return it.disabled ? -1 : n; }).filter(function (n) { return n !== -1; });
      var pos = enabled.indexOf(i), next = null;
      if (e.key === 'ArrowRight') next = enabled[(pos + 1) % enabled.length];
      else if (e.key === 'ArrowLeft') next = enabled[(pos - 1 + enabled.length) % enabled.length];
      else if (e.key === 'Home') next = enabled[0];
      else if (e.key === 'End') next = enabled[enabled.length - 1];
      if (next == null) return;
      e.preventDefault(); select(items[next].value);
      if (refs.current[next]) refs.current[next].focus();
    }
    var indicator = ind[0] ? h('span', {
      className: cx('pg-tabs__indicator', ready[0] && 'is-ready'), 'aria-hidden': true,
      style: { width: ind[0].w + 'px', transform: 'translateX(' + ind[0].x + 'px)' }
    }) : null;
    return h('div', {
      role: 'tablist', 'aria-label': props.label, ref: listRef,
      className: cx('pg-tabs', 'pg-tabs--' + variant, 'pg-tabs--' + size, props.block && 'pg-tabs--block', props.className)
    }, indicator, items.map(function (it, i) {
      var on = it.value === value;
      return h('button', {
        key: String(it.value), type: 'button', role: 'tab', 'aria-selected': on, tabIndex: on ? 0 : -1,
        disabled: it.disabled, ref: function (el) { refs.current[i] = el; },
        className: cx('pg-tabs__tab', on && 'is-active'),
        onClick: function () { select(it.value); }, onKeyDown: function (e) { onKeyDown(e, i); }
      },
        it.icon ? h('span', { className: 'pg-tabs__icon' }, it.icon) : null,
        h('span', null, it.label),
        it.count != null ? h('span', { className: 'pg-tabs__count' }, it.count) : null
      );
    }));
  }

  /* ---------- shared: controlled-or-uncontrolled value ---------- */
  function useControlled(value, defaultValue) {
    var s = window.React.useState(defaultValue);
    var controlled = value !== undefined;
    return [controlled ? value : s[0], function (v) { if (!controlled) s[1](v); }];
  }

  /* ---------- Checkbox ---------- */
  function Checkbox(props) {
    var id = useFieldId(props.id);
    var st = useControlled(props.checked, !!props.defaultChecked);
    var checked = st[0];
    var ref = window.React.useRef(null);
    window.React.useEffect(function () { if (ref.current) ref.current.indeterminate = !!props.indeterminate; }, [props.indeterminate]);
    var mark = props.indeterminate ? h(Icons.Minus, { size: 12 }) : checked ? h(Icons.Check, { size: 12 }) : null;
    return h('label', { className: cx('pg-choice', 'pg-choice--checkbox', props.rounded && 'pg-choice--rounded', props.disabled && 'is-disabled', props.className), htmlFor: id },
      h('span', { className: 'pg-choice__control' },
        h('input', {
          ref: ref, id: id, type: 'checkbox', className: 'pg-choice__input', name: props.name, value: props.value,
          checked: checked, disabled: props.disabled, 'aria-describedby': props.description ? id + '-desc' : undefined,
          onChange: function (e) { st[1](e.target.checked); if (props.onChange) props.onChange(e.target.checked, e); }
        }),
        h('span', { className: cx('pg-check', (checked || props.indeterminate) && 'is-checked', props.indeterminate && 'is-mixed'), 'aria-hidden': true }, mark ? h('span', { key: props.indeterminate ? 'm' : 'c', className: 'pg-check__mark' }, mark) : null)
      ),
      (props.label || props.description) ? h('span', { className: 'pg-choice__text' },
        props.label ? h('span', { className: 'pg-choice__label' }, props.label) : null,
        props.description ? h('span', { className: 'pg-choice__desc', id: id + '-desc' }, props.description) : null
      ) : null
    );
  }

  /* ---------- Radio and RadioGroup ---------- */
  function Radio(props) {
    var id = useFieldId(props.id);
    return h('label', { className: cx('pg-choice', 'pg-choice--radio', props.disabled && 'is-disabled', props.className), htmlFor: id },
      h('span', { className: 'pg-choice__control' },
        h('input', {
          id: id, type: 'radio', className: 'pg-choice__input', name: props.name, value: props.value,
          checked: props.checked, defaultChecked: props.defaultChecked, disabled: props.disabled,
          'aria-describedby': props.description ? id + '-desc' : undefined,
          onChange: function (e) { if (props.onChange) props.onChange(props.value, e); }
        }),
        h('span', { className: cx('pg-radio', props.checked && 'is-checked'), 'aria-hidden': true })
      ),
      (props.label || props.description) ? h('span', { className: 'pg-choice__text' },
        props.label ? h('span', { className: 'pg-choice__label' }, props.label) : null,
        props.description ? h('span', { className: 'pg-choice__desc', id: id + '-desc' }, props.description) : null
      ) : null
    );
  }

  function RadioGroup(props) {
    var name = useFieldId(props.name);
    var st = useControlled(props.value, props.defaultValue);
    return h('div', {
      role: 'radiogroup', 'aria-label': props.label,
      className: cx('pg-choice-group', props.direction === 'row' && 'pg-choice-group--row', props.className)
    },
      props.label ? h('span', { className: 'pg-field__label' }, props.label) : null,
      h('div', { className: 'pg-choice-group__items' }, (props.options || []).map(function (o) {
        return h(Radio, {
          key: o.value, name: name, value: o.value, label: o.label, description: o.description,
          disabled: props.disabled || o.disabled, checked: st[0] === o.value,
          onChange: function (v) { st[1](v); if (props.onChange) props.onChange(v); }
        });
      }))
    );
  }

  /* ---------- Switch ---------- */
  function Switch(props) {
    var id = useFieldId(props.id);
    var st = useControlled(props.checked, !!props.defaultChecked);
    var size = props.size || 'md';
    return h('label', { className: cx('pg-choice', 'pg-choice--switch', props.disabled && 'is-disabled', props.className), htmlFor: id },
      h('span', { className: 'pg-choice__control' },
        h('input', {
          id: id, type: 'checkbox', role: 'switch', className: 'pg-choice__input', name: props.name,
          checked: st[0], disabled: props.disabled, 'aria-checked': st[0],
          'aria-describedby': props.description ? id + '-desc' : undefined,
          onChange: function (e) { st[1](e.target.checked); if (props.onChange) props.onChange(e.target.checked, e); }
        }),
        h('span', { className: cx('pg-switch', 'pg-switch--' + size, st[0] && 'is-checked'), 'aria-hidden': true },
          h('span', { className: 'pg-switch__thumb' }))
      ),
      (props.label || props.description) ? h('span', { className: 'pg-choice__text' },
        props.label ? h('span', { className: 'pg-choice__label' }, props.label) : null,
        props.description ? h('span', { className: 'pg-choice__desc', id: id + '-desc' }, props.description) : null
      ) : null
    );
  }

  /* ---------- Banner / Alert: a callout with a shape-coded mark ---------- */
  var STATUS_ICON = { success: 'CheckCircle', warning: 'WarningCircle', alert: 'XCircle', info: 'Info', neutral: 'Info', highlight: 'Sparkle' };
  var TONE_ALIAS = { error: 'alert', danger: 'alert' };
  /* Tabler marks; each tone keeps its own outline, so meaning never depends on colour alone */
  var TONE_MARK = { alert: 'WarningOctagon', warning: 'Warning', info: 'Info', success: 'CheckCircle' };
  function AlertMark(props) {
    var tone = TONE_ALIAS[props.tone] || props.tone || 'warning';
    if (!TONE_MARK[tone]) tone = 'warning';
    return h('span', { className: cx('pg-alert-mark', 'pg-alert-mark--' + tone, props.className), 'aria-hidden': true },
      h(Icons[TONE_MARK[tone] || 'Warning'], { size: props.size || 20 }));
  }

  var TONE_LABEL = { alert: 'Error', warning: 'Warning', success: 'Success', info: 'Info' };
  function Banner(props) {
    var R = window.React;
    var tone = TONE_ALIAS[props.status || props.variant] || props.status || props.variant || 'warning';
    if (!TONE_MARK[tone]) tone = 'warning';
    var ls = R.useState(false), leaving = ls[0];
    var onClose = props.onClose;
    function close() {
      if (leaving) return;
      ls[1](true);
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(function () { if (onClose) onClose(); }, reduce ? 0 : 220);
    }
    return h('div', { className: cx('pg-alert-shell', leaving && 'is-leaving') },
      h('div', { className: 'pg-alert-shell__inner' },
        h('div', {
          role: tone === 'alert' || tone === 'warning' ? 'alert' : 'status',
          'data-slot': 'alert',
          className: cx('pg-alert', 'pg-alert--' + tone, 'pg-alert--' + (props.appearance || 'subtle'), props.className)
        },
          h('span', { className: 'pg-alert__mark', 'data-slot': 'alert-mark' }, props.icon || h(AlertMark, { tone: tone })),
          h('div', { className: 'pg-alert__body' },
            h('span', { className: 'pg-sr-only' }, TONE_LABEL[tone] + ': '),
            props.title ? h('p', { className: 'pg-alert__title', 'data-slot': 'alert-title' }, props.title) : null,
            props.children ? h('div', { className: 'pg-alert__desc', 'data-slot': 'alert-description' }, props.children) : null,
            props.action ? h('div', { className: 'pg-alert__actions', 'data-slot': 'alert-action' }, props.action) : null
          ),
          onClose ? h('button', { type: 'button', className: 'pg-alert__close', 'aria-label': 'Dismiss', onClick: close }, h(Icons.X, { size: 16 })) : null
        )));
  }

  /* ---------- Toast: stacked pills with an imperative toast() API ---------- */
  /* Figma Toast 27:215: every state icon is 20px. Loading is a turning CircleDashed in text-info; Undone a Check in text-secondary. */
  var TOAST_ICON = { success: 'CheckCircle', error: 'XCircle', warning: 'WarningCircle', info: 'Info', loading: 'CircleDashed', pending: 'CircleDashed', undone: 'Check' };
  function toastIcon(state) {
    var name = TOAST_ICON[state];
    if (!name) return null;
    var icon = h(Icons[name], { size: 20 });
    return state === 'loading' || state === 'pending' ? h('span', { className: 'pg-toast__spin', role: 'img', 'aria-label': 'Loading' }, icon) : icon;
  }
  /* blur-to-sharp reveal, word by word */
  function revealText(text) {
    if (typeof text !== 'string') return text;
    return text.split(/(\s+)/).map(function (w, i) {
      if (/^\s+$/.test(w)) return w;
      return h('span', { key: i, className: 'pg-toast__word', style: { animationDelay: (0.04 + (i / 2) * 0.02).toFixed(2) + 's' } }, w);
    });
  }

  /** The pill itself. Used by Toaster; also usable on its own for static layouts. */
  function Toast(props) {
    var state = props.state;
    var icon = props.icon || toastIcon(state);
    var action = props.action;
    var actionNode = action && action.label
      ? h('button', { type: 'button', className: 'pg-toast__action', onClick: function (e) { if (action.run) action.run(e); if (props.onAction) props.onAction(); } }, action.label)
      : action || null;
    return h('div', {
      className: cx('pg-toast', state && 'pg-toast--' + (state === 'pending' ? 'loading' : state), icon && 'has-icon', actionNode && 'has-action', props.description && 'has-desc', props.className),
      style: props.style
    },
      icon ? h('span', { key: 'i-' + state, className: 'pg-toast__icon' }, icon) : null,
      h('p', { key: 'm-' + props.message, className: 'pg-toast__msg' }, props.reveal === false ? props.message : revealText(props.message)),
      actionNode ? h('span', { className: 'pg-toast__act' }, actionNode) : null,
      props.description ? h('p', { key: 'd-' + props.description, className: 'pg-toast__desc' }, props.reveal === false ? props.description : revealText(props.description)) : null,
      props.countdown ? h('span', { key: 't-' + props.countdownKey, className: 'pg-toast__timer', 'aria-hidden': true, style: { animationDuration: props.countdown + 'ms', animationPlayState: props.paused ? 'paused' : 'running' } }) : null
    );
  }

  /* store shared by toast() and <Toaster> */
  var toastStore = { list: [], subs: [], seq: 0 };
  function toastEmit() { var l = toastStore.list.slice(); toastStore.subs.forEach(function (f) { f(l); }); }
  function toastNorm(m) { return typeof m === 'string' || m == null || window.React.isValidElement(m) ? { message: m } : m; }
  function toast(message, opts) {
    var o = Object.assign({}, toastNorm(message), opts || {});
    var id = o.id || 'toast-' + (++toastStore.seq);
    var item = {
      id: id, message: o.message, description: o.description, state: o.state, action: o.action,
      lifetime: o.lifetime, countdown: !!o.countdown, rev: (++toastStore.seq), closing: null
    };
    var i = toastStore.list.findIndex(function (t) { return t.id === id; });
    if (i >= 0) toastStore.list[i] = item; else toastStore.list.unshift(item);
    toastEmit();
    return id;
  }
  ['success', 'error', 'warning', 'info'].forEach(function (s) {
    toast[s] = function (m, o) { return toast(m, Object.assign({ state: s }, o)); };
  });
  toast.loading = function (m, o) { return toast(m, Object.assign({ state: 'loading' }, o)); };
  toast.dismiss = function (id, how) {
    var ids = id ? [id] : toastStore.list.map(function (t) { return t.id; });
    var changed = false;
    toastStore.list = toastStore.list.map(function (t) {
      if (ids.indexOf(t.id) === -1 || t.closing) return t;
      changed = true;
      return Object.assign({}, t, { closing: how || 'fade' });
    });
    if (!changed) return;
    toastEmit();
    setTimeout(function () {
      toastStore.list = toastStore.list.filter(function (t) { return ids.indexOf(t.id) === -1 || !t.closing; });
      toastEmit();
    }, how === 'swipe' ? 260 : 200);
  };
  /** An action that already happened, with a few seconds to take it back. */
  toast.undo = function (message, opts) {
    opts = opts || {};
    var id = opts.id || 'toast-' + (++toastStore.seq);
    return toast(message, {
      id: id, description: opts.description, lifetime: opts.duration || 5000, countdown: true,
      action: { label: opts.undoLabel || 'Undo', keepOpen: true, run: function () {
        if (opts.onUndo) opts.onUndo();
        toast(opts.undoneLabel || 'Undone', { id: id, state: 'undone', lifetime: 2000 });
      } }
    });
  };
  toast.promise = function (promise, msgs) {
    var id = toast(Object.assign(toastNorm(msgs.loading), { state: 'pending' }));
    function pick(m, v) { return toastNorm(typeof m === 'function' ? m(v) : m); }
    Promise.resolve(promise).then(
      function (v) { toast(Object.assign(pick(msgs.success, v), { id: id, state: 'success' })); },
      function (e) { toast(Object.assign(pick(msgs.error, e), { id: id, state: 'error' })); });
    return promise;
  };

  function toastLifetime(t) {
    if (t.state === 'pending') return 0;
    if (t.lifetime !== undefined) return t.lifetime;
    return t.action ? 6000 : t.description ? 4000 : 2400;
  }

  function ToastItem(props) {
    var R = window.React;
    var t = props.toast;
    var el = R.useRef(null);
    var remaining = R.useRef(0);
    var drag = R.useRef(null);
    var ds = R.useState(0), dx = ds[0], setDx = ds[1];
    var onHeight = props.onHeight;

    R.useLayoutEffect(function () {
      var node = el.current && el.current.firstChild;
      if (!node) return undefined;
      function measure() { onHeight(t.id, node.offsetHeight, node.offsetWidth); }
      measure();
      if (!window.ResizeObserver) return undefined;
      var ro = new ResizeObserver(measure);
      ro.observe(node);
      return function () { ro.disconnect(); };
    }, [t.id, onHeight]);

    /* timer: restarts when the toast is updated (e.g. pending -> success), pauses while read */
    R.useEffect(function () { remaining.current = toastLifetime(t); }, [t.rev]);
    R.useEffect(function () {
      if (props.paused || t.closing || !remaining.current) return undefined;
      var start = Date.now();
      var timer = setTimeout(function () { toast.dismiss(t.id); }, remaining.current);
      return function () { clearTimeout(timer); remaining.current = Math.max(0, remaining.current - (Date.now() - start)); };
    }, [props.paused, t.rev, t.closing]);

    function down(e) {
      if (!props.front || t.closing || e.button > 0 || (e.target.closest && e.target.closest('button'))) return;
      drag.current = { x: e.clientX, t: performance.now(), lastX: e.clientX, lastT: performance.now(), v: 0 };
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    function move(e) {
      var d = drag.current;
      if (!d) return;
      var now = performance.now();
      if (now > d.lastT) d.v = (e.clientX - d.lastX) / ((now - d.lastT) / 1000);
      d.lastX = e.clientX; d.lastT = now;
      setDx((e.clientX - d.x) * 0.6);
    }
    function up(e) {
      var d = drag.current;
      if (!d) return;
      drag.current = null;
      var moved = (e.clientX - d.x);
      if (Math.abs(moved) > 44 || Math.abs(d.v) > 380) {
        setDx(moved * 0.6 + (moved < 0 ? -24 : 24));
        toast.dismiss(t.id, 'swipe');
      } else setDx(0);
    }

    var style = props.style;
    return h('li', {
      className: cx('pg-toaster__item', props.front && 'is-front', t.closing && 'is-closing', t.closing === 'swipe' && 'is-swiped', props.hidden && 'is-hidden'),
      style: style, 'aria-hidden': props.hidden || undefined
    },
      h('div', {
        ref: el, className: 'pg-toaster__card',
        style: { transform: dx ? 'translateX(' + dx + 'px)' : undefined, transition: drag.current ? 'none' : undefined, height: props.forceSize && props.forceSize.h, width: props.forceSize && props.forceSize.w },
        onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up
      },
        h(Toast, {
          state: t.state, message: t.message, description: t.description, action: t.action,
          countdown: t.countdown && !t.closing ? toastLifetime(t) : 0, countdownKey: t.rev, paused: props.paused,
          onAction: function () { if (!(t.action && t.action.keepOpen)) toast.dismiss(t.id); }
        })
      )
    );
  }

  /** Mount once per app. Shows toasts made with SimpleDS.toast(). */
  function Toaster(props) {
    var R = window.React;
    var position = props.position || 'top-center';
    var top = position.indexOf('top') === 0;
    var ls = R.useState(toastStore.list.slice()), list = ls[0];
    var hs = R.useState({}), heights = hs[0], setHeights = hs[1];
    var es = R.useState(false), expanded = es[0], setExpanded = es[1];
    var vs = R.useState(typeof document !== 'undefined' && document.hidden), hidden = vs[0];

    R.useEffect(function () {
      toastStore.subs.push(ls[1]);
      ls[1](toastStore.list.slice());
      function vis() { vs[1](document.hidden); }
      document.addEventListener('visibilitychange', vis);
      return function () {
        toastStore.subs = toastStore.subs.filter(function (f) { return f !== ls[1]; });
        document.removeEventListener('visibilitychange', vis);
      };
    }, []);
    R.useEffect(function () { if (!list.length) setExpanded(false); }, [list.length]);
    /* mouseleave does not fire when the hovered toast is removed, so check the pointer directly */
    var secRef = R.useRef(null);
    R.useEffect(function () {
      if (!expanded) return undefined;
      function check(e) {
        var sec = secRef.current;
        if (sec && !sec.contains(e.target) && !sec.contains(document.activeElement)) setExpanded(false);
      }
      document.addEventListener('pointermove', check);
      document.addEventListener('pointerdown', check);
      return function () { document.removeEventListener('pointermove', check); document.removeEventListener('pointerdown', check); };
    }, [expanded]);
    var onHeight = R.useCallback(function (id, px, w) {
      setHeights(function (m) { var o = m[id]; if (o && o.h === px && o.w === w) return m; var n = Object.assign({}, m); n[id] = { h: px, w: w }; return n; });
    }, []);
    function hOf(id) { return (heights[id] && heights[id].h) || 36; }

    var live = list.filter(function (t) { return !t.closing; });
    var frontH = live.length ? hOf(live[0].id) : 36;
    var frontSize = live.length && heights[live[0].id];
    var dir = top ? 1 : -1;
    var offset = 0, liveIdx = 0;
    var items = list.map(function (t) {
      var i = t.closing ? Math.max(0, liveIdx - 1) : liveIdx++;
      var y, scale, opacity, forceSize;
      if (expanded) {
        y = offset; scale = 1; opacity = 1;
        if (!t.closing) offset += hOf(t.id) + 8;
      } else {
        y = i * 10; scale = 1 - i * 0.03; opacity = i < 3 ? 1 - i * 0.15 : 0;
        if (i > 0 && frontSize) forceSize = frontSize;
      }
      return h(ToastItem, {
        key: t.id, toast: t, front: i === 0 && !t.closing, hidden: !expanded && i >= 3,
        paused: expanded || hidden, onHeight: onHeight, forceSize: forceSize,
        style: {
          zIndex: 100 - i,
          transform: 'translateY(' + (dir * y) + 'px) scale(' + scale + ')',
          opacity: t.closing ? undefined : opacity
        }
      });
    });
    var stackH = expanded ? Math.max(0, offset - 8) : frontH + Math.min(Math.max(live.length - 1, 0), 2) * 10;

    return h('section', {
      ref: secRef, 'aria-label': 'Notifications', 'aria-live': 'polite',
      className: cx('pg-toaster', 'pg-toaster--' + position, expanded && 'is-expanded', props.className),
      onMouseEnter: function () { if (list.length) setExpanded(true); },
      onMouseLeave: function () { setExpanded(false); },
      onFocus: function () { setExpanded(true); },
      onBlur: function (e) { if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false); },
      onPointerDown: function (e) { if (e.pointerType !== 'mouse') setExpanded(true); },
      onKeyDown: function (e) { if (e.key === 'Escape' && live.length) toast.dismiss(live[0].id); }
    }, h('ol', { style: { height: list.length ? stackH : 0 } }, items));
  }

  /* ---------- Tooltip ---------- */
  function Tooltip(props) {
    var id = useFieldId(props.id);
    var s = window.React.useState(!!props.defaultOpen);
    var timer = window.React.useRef(null);
    var delay = props.delay === undefined ? 300 : props.delay;
    function show() { clearTimeout(timer.current); timer.current = setTimeout(function () { s[1](true); }, delay); }
    function hide() { clearTimeout(timer.current); s[1](false); }
    window.React.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
    var child = window.React.Children.only(props.children);
    var trigger = window.React.cloneElement(child, { 'aria-describedby': s[0] ? id : undefined });
    return h('span', {
      className: cx('pg-tooltip-wrap', props.className),
      onMouseEnter: show, onMouseLeave: hide, onFocus: function () { clearTimeout(timer.current); s[1](true); }, onBlur: hide,
      onKeyDown: function (e) { if (e.key === 'Escape') hide(); }
    },
      trigger,
      h('span', { role: 'tooltip', id: id, className: cx('pg-tooltip', 'pg-tooltip--' + (props.side || 'top'), s[0] && 'is-open') }, props.content)
    );
  }

  /* ---------- Skeleton and Spinner ---------- */
  function Skeleton(props) {
    var variant = props.variant || 'text';
    var lines = variant === 'text' ? (props.lines || 1) : 1;
    function bar(i) {
      var last = lines > 1 && i === lines - 1;
      return h('span', {
        key: i, 'aria-hidden': true, className: cx('pg-skeleton', 'pg-skeleton--' + variant, props.className),
        style: { width: last ? '60%' : props.width, height: props.height, borderRadius: props.radius }
      });
    }
    if (lines === 1) return bar(0);
    var out = [];
    for (var i = 0; i < lines; i++) out.push(bar(i));
    return h('span', { className: 'pg-skeleton-lines', 'aria-hidden': true }, out);
  }

  function Spinner(props) {
    var px = { sm: 16, md: 20, lg: 24 }[props.size || 'md'] || 20;
    return h('span', { role: 'status', 'aria-label': props.label || 'Loading', className: cx('pg-spinner', props.className), style: { width: px, height: px, color: props.color } },
      h('svg', { width: px, height: px, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 12, cy: 12, r: 9.5, stroke: 'currentColor', strokeOpacity: 0.16, strokeWidth: 3 }),
        h('path', { d: 'M12 2.5a9.5 9.5 0 0 1 9.5 9.5', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round' })
      )
    );
  }

  /* ---------- Modal (dialog) ---------- */
  function Modal(props) {
    var id = useFieldId(props.id);
    var panel = window.React.useRef(null);
    var onClose = props.onClose;
    var closeRef = window.React.useRef(onClose);
    closeRef.current = onClose;
    window.React.useEffect(function () {
      if (!props.open || props.inline) return undefined;
      var prev = document.activeElement;
      var prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      var node = panel.current;
      var first = node && node.querySelector('[data-autofocus], input, textarea, select, button:not(.pg-modal__close), [href]');
      (first || node).focus();
      function onKey(e) {
        if (e.key === 'Escape' && closeRef.current) { e.stopPropagation(); closeRef.current(); }
        if (e.key === 'Tab' && node) {
          var f = node.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])');
          if (!f.length) return;
          var a = f[0], z = f[f.length - 1];
          if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
          else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
        }
      }
      document.addEventListener('keydown', onKey);
      return function () {
        document.removeEventListener('keydown', onKey);
        document.body.style.overflow = prevOverflow;
        if (prev && prev.focus) prev.focus();
      };
    }, [props.open]);
    if (!props.open) return null;
    var drawer = props._drawer;
    var tree = h('div', { className: cx('pg-modal', drawer && 'pg-modal--drawer pg-modal--' + drawer), onMouseDown: function (e) { if (e.target === e.currentTarget && onClose && props.dismissible !== false) onClose(); } },
      h('div', {
        ref: panel, role: props.role || 'dialog', 'aria-modal': true, tabIndex: -1,
        'aria-labelledby': props.title ? id + '-title' : undefined, 'aria-describedby': props.description ? id + '-desc' : undefined,
        className: cx('pg-modal__panel', drawer ? 'pg-drawer pg-drawer--' + drawer + ' pg-drawer--' + (props.size || 'md') : 'pg-modal__panel--' + (props.size || 'md'), props.className), style: drawer && props.width ? { width: props.width } : undefined
      },
        h('div', { className: 'pg-modal__head' },
          h('div', { className: 'pg-modal__heading' },
            props.title ? h('h2', { className: 'pg-modal__title', id: id + '-title' }, props.title) : null,
            props.description ? h('p', { className: 'pg-modal__desc', id: id + '-desc' }, props.description) : null
          ),
          onClose ? h('button', { type: 'button', className: 'pg-modal__close', 'aria-label': 'Close', onClick: onClose }, h(Icons.X, { size: 20 })) : null
        ),
        props.children ? h('div', { className: 'pg-modal__body' }, props.children) : null,
        props.footer ? h('div', { className: 'pg-modal__foot' }, props.footer) : null
      )
    );
    if (props.inline) return tree.props.children;   /* inline: just the panel, in place (docs, previews, a dialog built into a page) */
    var RD = window.ReactDOM;
    return RD && RD.createPortal ? RD.createPortal(tree, document.body) : tree;
  }

  /* ---------- Drawer ---------- */
  /* A panel that slides in from the side (right by default, left, or bottom) over a dimmed page. Same head, body and footer as Modal.
     Width sm 320, md 400, lg 560; bottom is full width with top corners rounded. */
  function Drawer(props) { return h(Modal, Object.assign({}, props, { _drawer: props.side || 'right' })); }

  /* ---------- Card ---------- */
  function Card(props) {
    var hasHead = props.title || props.description || props.action;
    return h(props.as || 'section', Object.assign(passThrough(props, ['as', 'padding', 'className', 'title', 'description', 'action', 'children', 'footer', 'note', 'noteTone', 'noteAction']), { className: cx('pg-card', 'pg-card--pad-' + (props.padding || 'md'), props.className) }),
      hasHead ? h('div', { className: 'pg-card__head' },
        h('div', { className: 'pg-card__heading' },
          props.title ? h('h3', { className: 'pg-card__title' }, props.title) : null,
          props.description ? h('p', { className: 'pg-card__desc' }, props.description) : null
        ),
        props.action ? h('div', { className: 'pg-card__action' }, props.action) : null
      ) : null,
      props.children !== undefined ? h('div', { className: 'pg-card__body' }, props.children) : null,
      props.footer ? h('div', { className: 'pg-card__foot' }, props.footer) : null
    );
  }
  /* Card with a note band under it, as in a stat card: the white card sits on a soft tinted tray */
  var CardBase = Card;
  Card = function (props) {
    if (!props.note) return CardBase(props);
    var inner = Object.assign({}, props, { note: undefined, noteTone: undefined, noteAction: undefined, className: cx(props.className, 'pg-card--on-tray') });
    return h('div', { className: cx('pg-card-tray', 'pg-card-tray--' + (props.noteTone || 'neutral')) },
      h(CardBase, inner),
      h('div', { className: 'pg-card-tray__note' }, h('span', null, props.note), props.noteAction ? h('span', { className: 'pg-card-tray__action' }, props.noteAction) : null));
  };

  /* ---------- Avatar ---------- */
  function initialsOf(name) {
    if (!name) return '';
    var parts = String(name).trim().split(/\s+/);
    return ((parts[0] || '')[0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
  }
  var AVATAR_PX = { xs: 24, sm: 32, md: 40, lg: 48 };
  function Avatar(props) {
    var size = props.size || 'md';
    var s = window.React.useState(false);
    var failed = s[0];
    var px = AVATAR_PX[size] || 40;
    var content = props.src && !failed
      ? h('img', { src: props.src, alt: '', onError: function () { s[1](true); } })
      : props.name ? h('span', { className: 'pg-avatar__initials' }, initialsOf(props.name))
      : h(Icons.User, { size: Math.round(px * 0.5) });
    return h('span', {
      role: 'img', 'aria-label': props.name || 'Avatar',
      className: cx('pg-avatar', 'pg-avatar--' + size, props.className)
    }, content, props.status ? h('span', { className: 'pg-avatar__dot pg-avatar__dot--' + props.status, 'aria-hidden': true }) : null);
  }

  function AvatarGroup(props) {
    var items = window.React.Children.toArray(props.children);
    var max = props.max || items.length;
    var extra = items.length - max;
    return h('span', { className: cx('pg-avatar-group', props.className) },
      items.slice(0, max).map(function (c) { return window.React.cloneElement(c, { size: props.size || c.props.size }); }),
      extra > 0 ? h('span', { className: 'pg-avatar pg-avatar--' + (props.size || 'md') + ' pg-avatar--more', 'aria-label': extra + ' more' }, '+' + extra) : null
    );
  }

  /* ---------- Table ---------- */
  function Table(props) {
    var R = window.React;
    var cols = props.columns || [];
    var s = R.useState(props.defaultSort || null); /* { key, dir: 'asc' | 'desc' } */
    var sort = s[0];
    var selState = useControlled(props.selected, props.defaultSelected || []);
    var selected = selState[0] || [];
    var scrolled = R.useState(false);
    var rows = props.rows || [];
    if (sort) {
      var col = cols.filter(function (c) { return c.key === sort.key; })[0];
      if (col) {
        var get = col.sortValue || function (r) { return r[col.key]; };
        rows = rows.slice().sort(function (a, b) {
          var x = get(a), y = get(b);
          var r = x < y ? -1 : x > y ? 1 : 0;
          return sort.dir === 'desc' ? -r : r;
        });
      }
    }
    function keyOf(r, i) { return props.rowKey ? (typeof props.rowKey === 'function' ? props.rowKey(r) : r[props.rowKey]) : i; }
    function toggle(c) {
      var next = !sort || sort.key !== c.key ? { key: c.key, dir: 'asc' } : sort.dir === 'asc' ? { key: c.key, dir: 'desc' } : null;
      s[1](next);
    }
    function setSel(next) { selState[1](next); if (props.onSelectionChange) props.onSelectionChange(next); }
    var keys = rows.map(keyOf);
    var nSel = keys.filter(function (k) { return selected.indexOf(k) > -1; }).length;
    var allOn = keys.length > 0 && nSel === keys.length, someOn = nSel > 0 && !allOn;
    /* sticky offsets: the selection column, then every leading column with pin: 'left' */
    var CHECK_W = 40, left = props.selectable ? CHECK_W : 0, pins = {}, lastPin = null;
    cols.forEach(function (c) { if (c.pin === 'left') { pins[c.key] = left; left += typeof c.width === 'number' ? c.width : 160; lastPin = c.key; } });
    if (!lastPin && props.selectable && cols.some(function (c) { return c.pin === 'left'; }) === false) lastPin = null;
    function cellStyle(c) {
      var st = { width: c.width, minWidth: c.pin === 'left' ? c.width : undefined, textAlign: c.align || 'left' };
      if (c.key in pins) st.left = pins[c.key];
      return st;
    }
    function cellClass(c) { return cx(c.key in pins && 'is-pinned', c.key === lastPin && 'is-pin-edge', c.divider === false && 'no-divider'); }
    var checkHead = props.selectable ? h('th', { key: '__sel', scope: 'col', className: 'pg-table__check is-pinned' + (lastPin ? '' : ' is-pin-edge'), style: { left: 0 } },
      h(Checkbox, { label: h('span', { className: 'pg-sr-only' }, 'Select all rows'), checked: allOn, indeterminate: someOn,
        onChange: function (v) { setSel(v ? Array.from(new Set(selected.concat(keys))) : selected.filter(function (k) { return keys.indexOf(k) < 0; })); } })) : null;
    var head = h('thead', null, h('tr', null, checkHead, cols.map(function (c) {
      var active = sort && sort.key === c.key;
      var label = c.sortable
        ? h('button', { type: 'button', className: 'pg-table__sort', onClick: function () { toggle(c); } },
            c.header,
            h('span', { className: cx('pg-table__sort-icon', active && 'is-active') }, h(active && sort.dir === 'desc' ? Icons.ArrowDown : Icons.ArrowUp, { size: 14 })))
        : c.header;
      return h('th', {
        key: c.key, scope: 'col', className: cellClass(c), style: cellStyle(c),
        'aria-sort': c.sortable ? (active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none') : undefined
      }, label);
    })));
    var span = cols.length + (props.selectable ? 1 : 0);
    var body = h('tbody', null, rows.length ? rows.map(function (r, i) {
      var k = keyOf(r, i), on = selected.indexOf(k) > -1;
      return h('tr', {
        key: k, className: cx(props.onRowClick && 'is-clickable', on && 'is-selected'), 'aria-selected': props.selectable ? on : undefined,
        tabIndex: props.onRowClick ? 0 : undefined,
        onClick: props.onRowClick ? function () { props.onRowClick(r); } : undefined,
        onKeyDown: props.onRowClick ? function (e) { if (e.key === 'Enter') props.onRowClick(r); } : undefined
      }, props.selectable ? h('td', { key: '__sel', className: 'pg-table__check is-pinned' + (lastPin ? '' : ' is-pin-edge'), style: { left: 0 }, onClick: function (e) { e.stopPropagation(); } },
          h(Checkbox, { label: h('span', { className: 'pg-sr-only' }, 'Select row'), checked: on,
            onChange: function (v) { setSel(v ? selected.concat([k]) : selected.filter(function (x) { return x !== k; })); } })) : null,
        cols.map(function (c) {
          return h('td', { key: c.key, className: cellClass(c), style: cellStyle(c) }, c.render ? c.render(r) : r[c.key]);
        }));
    }) : h('tr', null, h('td', { colSpan: span, className: 'pg-table__empty' }, props.empty || 'No results')));
    var footer = typeof props.footer === 'function' ? props.footer({ selected: selected }) : props.footer;
    return h('div', { className: cx('pg-table-wrap', scrolled[0] && 'is-scrolled', props.className) },
      h('div', { className: 'pg-table-scroll', onScroll: function (e) { var on = e.currentTarget.scrollLeft > 0; if (on !== scrolled[0]) scrolled[1](on); } },
        h('table', { className: cx('pg-table', 'pg-table--' + (props.density || 'md'), props.selectable && 'is-selectable'), style: props.minWidth ? { minWidth: props.minWidth } : undefined },
          props.caption ? h('caption', { className: 'pg-sr-only' }, props.caption) : null, head, body)),
      footer ? h('div', { className: 'pg-table__foot' }, footer) : null
    );
  }


  /* ---------- Pagination ---------- */
  function pageList(page, count) {
    if (count <= 7) { var a = []; for (var i = 1; i <= count; i++) a.push(i); return a; }
    var out = [1];
    var lo = Math.max(2, page - 1), hi = Math.min(count - 1, page + 1);
    if (page <= 3) { lo = 2; hi = 4; }
    if (page >= count - 2) { lo = count - 3; hi = count - 1; }
    if (lo > 2) out.push('gap-l');
    for (var p = lo; p <= hi; p++) out.push(p);
    if (hi < count - 1) out.push('gap-r');
    out.push(count);
    return out;
  }
  function Pagination(props) {
    var total = props.total || 0;
    var size = props.pageSize || 10;
    var count = Math.max(1, Math.ceil(total / size));
    var st = useControlled(props.page, props.defaultPage || 1);
    var page = Math.min(Math.max(1, st[0]), count);
    function go(p) { if (p < 1 || p > count || p === page) return; st[1](p); if (props.onChange) props.onChange(p); }
    var from = total ? (page - 1) * size + 1 : 0, to = Math.min(total, page * size);
    var prev = h('button', { type: 'button', className: 'pg-page-btn pg-page-btn--icon', 'aria-label': 'Previous page', disabled: page <= 1, onClick: function () { go(page - 1); } }, h(Icons.CaretLeft, { size: 16 }));
    var next = h('button', { type: 'button', className: 'pg-page-btn pg-page-btn--icon', 'aria-label': 'Next page', disabled: page >= count, onClick: function () { go(page + 1); } }, h(Icons.CaretRight, { size: 16 }));
    if ((props.variant || 'compact') === 'compact') {
      return h('nav', { 'aria-label': 'Pagination', className: cx('pg-pagination', 'pg-pagination--compact', props.className) },
        h('span', { className: 'pg-pagination__info', 'aria-live': 'polite' },
          h('span', null, 'Showing'), h('strong', null, from + '\u2013' + to), h('span', null, 'of'), h('strong', null, total)),
        h('span', { className: 'pg-pagination__controls' }, prev, next));
    }
    return h('nav', { 'aria-label': 'Pagination', className: cx('pg-pagination', 'pg-pagination--pages', props.className) },
      h('span', { className: 'pg-pagination__controls' }, prev,
        pageList(page, count).map(function (p) {
          if (typeof p === 'string') return h('span', { key: p, className: 'pg-page-gap', 'aria-hidden': true }, '\u2026');
          return h('button', {
            key: p, type: 'button', className: cx('pg-page-btn', p === page && 'is-current'),
            'aria-current': p === page ? 'page' : undefined, 'aria-label': 'Page ' + p, onClick: function () { go(p); }
          }, p);
        }), next));
  }

  /* ---------- Sidebar ---------- */
  /* The app sidebar menu (Figma 643:6722): a nav of Sidebar Sections and Sidebar Items */
  function Sidebar(props) {
    return h('nav', { className: cx('pg-sidebar', props.className), 'aria-label': props['aria-label'] || 'Main', style: props.width ? { width: props.width } : undefined }, props.children);
  }
  function SidebarSection(props) {
    return h('div', { className: cx('pg-side-section', props.className) },
      props.label ? h('p', { className: 'pg-side-section__label' }, props.label) : null,
      h('div', { className: 'pg-side-section__items' }, props.children));
  }
  function SidebarItem(props) {
    var tag = props.href && !props.disabled ? 'a' : 'button';
    return h(tag, {
      href: tag === 'a' ? props.href : undefined, type: tag === 'button' ? 'button' : undefined,
      disabled: tag === 'button' ? props.disabled : undefined,
      'aria-current': props.active ? 'page' : undefined,
      className: cx('pg-side-item', props.active && 'is-active', props.disabled && 'is-disabled', props.className),
      onClick: props.onClick
    },
      props.icon ? h('span', { className: 'pg-side-item__icon' }, props.icon) : null,
      h('span', { className: 'pg-side-item__label' }, props.children),
      props.count !== undefined ? h('span', { className: 'pg-side-item__count' }, props.count) : null
    );
  }

  /* ---------- Breadcrumb ---------- */
  function Breadcrumb(props) {
    var items = props.items || [];
    var max = props.maxItems;
    var shown = items.map(function (it, i) { return { it: it, i: i }; });
    if (max && items.length > max) {
      shown = [shown[0], { gap: true }].concat(shown.slice(items.length - (max - 1)));
    }
    return h('nav', { 'aria-label': 'Breadcrumb', className: cx('pg-breadcrumb', props.className) },
      h('ol', null, shown.map(function (s, k) {
        var sep = k > 0 ? h('span', { className: 'pg-breadcrumb__sep', 'aria-hidden': true }, h(Icons.CaretRight, { size: 14 })) : null;
        if (s.gap) return h('li', { key: 'gap' }, sep, h('span', { className: 'pg-breadcrumb__gap' }, '\u2026'));
        var last = s.i === items.length - 1;
        var it = s.it;
        var node = last
          ? h('span', { className: 'pg-breadcrumb__current', 'aria-current': 'page' }, it.label)
          : it.href ? h('a', { className: 'pg-breadcrumb__link', href: it.href, onClick: it.onClick }, it.label)
          : h('button', { type: 'button', className: 'pg-breadcrumb__link', onClick: it.onClick }, it.label);
        return h('li', { key: s.i }, sep, node);
      }))
    );
  }

  /* ---------- ThinkingMark: one dot opens into four, lines run out and back to the centre ---------- */
  function ThinkingMark(props) {
    var size = props.size || 20;
    var reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dur = '1.6s';
    var arms = [45, 135, 225, 315].map(function (deg, i) {
      var begin = (i * 0.08).toFixed(2) + 's';
      var spline = { calcMode: 'spline', keyTimes: '0;0.4;0.6;1', keySplines: '0.32 0.72 0 1;0 0 1 1;0.32 0 0.67 0' };
      return h('g', { key: deg, transform: 'rotate(' + deg + ')' },
        h('line', { x1: 0, y1: 0, x2: reduce ? 6 : 0, y2: 0, stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeOpacity: 0.45 },
          reduce ? null : h('animate', Object.assign({ attributeName: 'x2', values: '0;6.5;6.5;0', dur: dur, begin: begin, repeatCount: 'indefinite' }, spline))),
        h('circle', { cx: reduce ? 6 : 0, cy: 0, r: 1.7, fill: 'currentColor' },
          reduce ? null : h('animate', Object.assign({ attributeName: 'cx', values: '0;6.5;6.5;0', dur: dur, begin: begin, repeatCount: 'indefinite' }, spline))));
    });
    return h('span', { className: cx('pg-thinking-mark', props.className), role: props.label ? 'img' : undefined, 'aria-label': props.label, 'aria-hidden': props.label ? undefined : true, style: { color: props.color } },
      h('svg', { width: size, height: size, viewBox: '-10 -10 20 20' },
        h('g', null,
          reduce ? null : h('animateTransform', { attributeName: 'transform', type: 'rotate', values: '0;0;90', keyTimes: '0;0.6;1', dur: dur, repeatCount: 'indefinite' }),
          arms,
          h('circle', { cx: 0, cy: 0, r: 2.2, fill: 'currentColor' },
            reduce ? null : h('animate', { attributeName: 'r', values: '2.2;1.4;1.4;2.2', keyTimes: '0;0.4;0.6;1', dur: dur, repeatCount: 'indefinite' })))));
  }

  /* ======================================================================
     AI agent components: built from Card, Button, Avatar, StatusPill, Chip and Spinner
     ====================================================================== */
  function fmtDuration(ms) {
    if (ms == null) return '';
    if (ms < 1000) return Math.round(ms) + 'ms';
    var s = ms / 1000;
    if (s < 60) return (s < 10 ? s.toFixed(1) : Math.round(s)) + 's';
    return Math.floor(s / 60) + 'm ' + Math.round(s % 60) + 's';
  }
  function fmtTokens(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 ? 1 : 0) + 'M';
    if (n >= 1000) return Math.round(n / 1000) + 'k';
    return String(n);
  }
  /** An agent is shown with the same round Avatar as people. */
  function AgentBadge(props) {
    var a = props.agent || {};
    return h(Avatar, { name: a.name, src: a.avatar, size: props.size || 'sm', className: props.className });
  }
  /* collapsible region that animates its height */
  function Collapse(props) {
    return h('div', { className: cx('pg-collapse', props.open && 'is-open'), 'aria-hidden': !props.open || undefined, id: props.id },
      h('div', { className: 'pg-collapse__inner' }, props.children));
  }

  /* ---------- Overlay helpers: close on outside click and Escape, return focus ---------- */
  function useDismiss(open, rootRef, close) {
    var R = window.React;
    var closeRef = R.useRef(close); closeRef.current = close;
    R.useEffect(function () {
      if (!open) return undefined;
      function down(e) { if (rootRef.current && !rootRef.current.contains(e.target)) closeRef.current(false); }
      function key(e) { if (e.key === 'Escape') { e.stopPropagation(); closeRef.current(true); } }
      document.addEventListener('mousedown', down); document.addEventListener('keydown', key);
      return function () { document.removeEventListener('mousedown', down); document.removeEventListener('keydown', key); };
    }, [open]);
  }

  /* ---------- Popover ---------- */
  /* A floating panel opened from a trigger (its child). bg-default, 1px border-subtle, radius-container, Shadow/400, 16px padding.
     side bottom (default) or top; align start (default), center or end; 8px from the trigger. */
  function Popover(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var st = useControlled(props.open, !!props.defaultOpen), open = st[0];
    var root = R.useRef(null), panel = R.useRef(null);
    function set(v) { st[1](v); if (props.onOpenChange) props.onOpenChange(v); }
    useDismiss(open && !props.inline, root, function (viaKey) { set(false); if (viaKey) { var t = root.current && root.current.querySelector('.pg-popover__trigger > *'); if (t && t.focus) t.focus(); } });
    R.useEffect(function () {
      if (!open || props.inline || !panel.current) return;
      var f = panel.current.querySelector('[data-autofocus], input, textarea, select, button, [href], [tabindex]:not([tabindex="-1"])');
      (f || panel.current).focus({ preventScroll: true });
    }, [open]);
    var side = props.side || 'bottom', align = props.align || 'start';
    var body = h('div', { ref: panel, id: id, role: 'dialog', tabIndex: -1, 'aria-label': props.title ? undefined : props['aria-label'], 'aria-labelledby': props.title ? id + '-t' : undefined,
      className: cx('pg-popover', 'pg-popover--' + side, 'pg-popover--' + align, props.padding === 'none' && 'pg-popover--flush', props.inline && 'pg-popover--inline', props.className),
      style: Object.assign({ width: props.width }, props.style), 'data-side': side },
      props.title ? h('div', { className: 'pg-popover__title', id: id + '-t' }, props.title) : null,
      props.content);
    if (props.inline) return body;
    var child = props.children ? R.Children.only(props.children) : null;
    var trigger = child ? R.cloneElement(child, { 'aria-expanded': open, 'aria-haspopup': 'dialog', 'aria-controls': open ? id : undefined,
      onClick: function (e) { if (child.props.onClick) child.props.onClick(e); set(!open); } }) : null;
    return h('span', { ref: root, className: 'pg-popover-wrap' }, h('span', { className: 'pg-popover__trigger' }, trigger), open ? body : null);
  }

  /* ---------- Menu ---------- */
  /* An action menu: items run something (Edit, Duplicate, Delete). Rows 40px, 14/20 medium text-secondary, 20px icons in text-tertiary,
     shortcuts in text-muted; danger rows text-negative; dividers 1px border-subtle; group labels 12/16 text-tertiary. */
  function Menu(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var st = useControlled(props.open, !!props.defaultOpen), open = st[0] || !!props.inline;
    var root = R.useRef(null), list = R.useRef(null);
    var ac = R.useState(-1), active = ac[0], setActive = ac[1];
    var typed = R.useRef({ s: '', t: 0 });
    var items = props.items || [];
    var acts = []; items.forEach(function (it, i) { if (!it.type && !it.disabled) acts.push(i); });
    function set(v) { st[1](v); if (props.onOpenChange) props.onOpenChange(v); if (!v) setActive(-1); }
    function focusTrigger() { var t = root.current && root.current.querySelector('.pg-menu-wrap__trigger > *'); if (t && t.focus) t.focus(); }
    useDismiss(open && !props.inline, root, function (viaKey) { set(false); if (viaKey) focusTrigger(); });
    R.useEffect(function () { if (open && !props.inline && list.current) { list.current.focus({ preventScroll: true }); setActive(acts.length ? acts[0] : -1); } }, [st[0]]);
    function run(i) { var it = items[i]; if (!it || it.type || it.disabled) return; if (it.onSelect) it.onSelect(); if (props.onSelect) props.onSelect(it.value != null ? it.value : it.label, it); if (!props.inline) { set(false); focusTrigger(); } }
    function onKey(e) {
      var p = acts.indexOf(active), n;
      if (e.key === 'ArrowDown') n = acts[(p + 1) % acts.length]; else if (e.key === 'ArrowUp') n = acts[(p - 1 + acts.length) % acts.length];
      else if (e.key === 'Home') n = acts[0]; else if (e.key === 'End') n = acts[acts.length - 1];
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); run(active); return; }
      else if (e.key === 'Tab') { if (!props.inline) set(false); return; }
      else if (e.key.length === 1 && /\S/.test(e.key)) {
        var now = Date.now(), tq = typed.current; tq.s = (now - tq.t > 600 ? '' : tq.s) + e.key.toLowerCase(); tq.t = now;
        var hit = acts.filter(function (i) { return String(items[i].label).toLowerCase().indexOf(tq.s) === 0; })[0]; if (hit != null) setActive(hit); return;
      } else return;
      e.preventDefault(); setActive(n);
    }
    var menu = h('div', { ref: list, id: id, role: 'menu', tabIndex: 0, 'aria-label': props['aria-label'], 'aria-activedescendant': active >= 0 ? id + '-' + active : undefined,
      className: cx('pg-amenu', 'pg-amenu--' + (props.align || 'start'), props.side === 'top' && 'pg-amenu--top', props.inline && 'pg-amenu--inline', props.className), style: { minWidth: props.width },
      onKeyDown: onKey, onMouseLeave: function () { setActive(-1); } },
      items.map(function (it, i) {
        if (it.type === 'divider') return h('div', { key: i, role: 'separator', className: 'pg-amenu__divider' });
        if (it.type === 'label') return h('div', { key: i, role: 'presentation', className: 'pg-amenu__label' }, it.label);
        return h('div', { key: i, id: id + '-' + i, role: 'menuitem', 'aria-disabled': it.disabled || undefined,
          className: cx('pg-amenu__item', i === active && 'is-active', it.tone === 'danger' && 'is-danger', it.disabled && 'is-disabled'),
          onMouseEnter: function () { if (!it.disabled) setActive(i); }, onMouseDown: function (e) { e.preventDefault(); }, onClick: function () { run(i); } },
          it.icon ? h('span', { className: 'pg-amenu__icon', 'aria-hidden': true }, it.icon) : null,
          h('span', { className: 'pg-amenu__text' }, it.label),
          it.shortcut ? h('kbd', { className: 'pg-amenu__kbd' }, it.shortcut) : null);
      }));
    if (props.inline) return menu;
    var child = props.children ? R.Children.only(props.children) : null;
    var trigger = child ? R.cloneElement(child, { 'aria-haspopup': 'menu', 'aria-expanded': open, 'aria-controls': open ? id : undefined,
      onClick: function (e) { if (child.props.onClick) child.props.onClick(e); set(!open); },
      onKeyDown: function (e) { if (child.props.onKeyDown) child.props.onKeyDown(e); if (e.key === 'ArrowDown' && !open) { e.preventDefault(); set(true); } } }) : null;
    return h('span', { ref: root, className: 'pg-menu-wrap' }, h('span', { className: 'pg-menu-wrap__trigger' }, trigger), open ? menu : null);
  }

  /* ---------- Badge ---------- */
  /* A count or a dot. 18px pill, 12/16 medium tabular. neutral: bg-neutral-subtle + text-secondary; brand: bg-brand + bg-default;
     negative: border-negative-strong + white. Wrapping a child pins it to the top-right with a 2px bg-default ring. */
  function Badge(props) {
    var tone = props.tone || 'negative';
    var n = props.count, max = props.max || 99;
    var hidden = !props.dot && (n == null || (n === 0 && !props.showZero));
    var text = props.dot ? null : (typeof n === 'number' && n > max ? max + '+' : n);
    var label = props['aria-label'] || (props.dot ? 'New' : (typeof n === 'number' ? n + (n > max ? '+' : '') : n));
    var badge = hidden ? null : h('span', { className: cx('pg-badge', 'pg-badge--' + tone, props.dot && 'pg-badge--dot', props.children && 'pg-badge--pinned', !props.children && props.className), role: props.children ? undefined : 'status', 'aria-label': props.children ? undefined : label, key: props.dot ? 'd' : String(text) }, text);
    if (!props.children) return badge || h('span', { className: 'pg-badge-empty', hidden: true });
    return h('span', { className: cx('pg-badge-anchor', props.shape === 'circle' && 'pg-badge-anchor--circle', props.className) }, props.children, badge,
      badge ? h('span', { className: 'pg-sr-only' }, ', ' + label) : null);
  }

  /* ---------- ProgressBar ---------- */
  /* A track in bg-hover with a fill in bg-brand (positive-strong when done, negative-strong on error). sm 4px, md 8px.
     Label Label/S text-secondary on the left, value Body/S tabular text-tertiary on the right. No value: indeterminate. */
  function ProgressBar(props) {
    var id = useFieldId(props.id);
    var max = props.max || 100, ind = props.value == null;
    var v = ind ? 0 : Math.max(0, Math.min(max, props.value)), pct = (v / max) * 100;
    var tone = props.tone || (pct >= 100 && props.autoSuccess !== false && !ind ? 'success' : 'default');
    var valueText = props.valueText || (ind ? undefined : Math.round(pct) + '%');
    return h('div', { className: cx('pg-progress', 'pg-progress--' + (props.size || 'md'), 'pg-progress--' + tone, ind && 'is-indeterminate', props.className), style: props.style },
      props.label || (props.showValue && !ind) ? h('div', { className: 'pg-progress__head' },
        props.label ? h('span', { className: 'pg-progress__label', id: id + '-l' }, props.label) : h('span'),
        props.showValue && !ind ? h('span', { className: 'pg-progress__value' }, valueText) : null) : null,
      h('div', { className: 'pg-progress__track', role: 'progressbar', 'aria-labelledby': props.label ? id + '-l' : undefined, 'aria-label': props.label ? undefined : (props['aria-label'] || 'Progress'),
        'aria-valuemin': ind ? undefined : 0, 'aria-valuemax': ind ? undefined : max, 'aria-valuenow': ind ? undefined : v, 'aria-valuetext': ind ? undefined : valueText },
        h('span', { className: 'pg-progress__fill', style: ind ? undefined : { width: pct + '%' } })),
      props.hint ? h('div', { className: 'pg-progress__hint' }, props.hint) : null);
  }

  /* ---------- Divider ---------- */
  /* 1px border-subtle. Horizontal with an optional centred label (12/16 text-tertiary, 12px gaps), or vertical (full height of its row). */
  function Divider(props) {
    var vertical = props.orientation === 'vertical';
    var sp = props.spacing != null ? props.spacing : 0;
    var style = Object.assign(vertical ? { marginLeft: sp, marginRight: sp } : { marginTop: sp, marginBottom: sp }, props.style);
    if (props.label && !vertical) return h('div', { role: 'separator', className: cx('pg-divider', 'pg-divider--label', props.className), style: style }, h('span', { className: 'pg-divider__text' }, props.label));
    return h('div', { role: 'separator', 'aria-orientation': vertical ? 'vertical' : undefined, className: cx('pg-divider', vertical ? 'pg-divider--vertical' : 'pg-divider--horizontal', props.className), style: style });
  }

  /* ---------- EmptyState ---------- */
  /* Centred: a 48px bg-subtle circle with a 24px icon in text-tertiary, title Label/L text-primary, description Body/S text-tertiary,
     then actions 8px apart, 16px below. sm: 40px circle, Label/M title. */
  function EmptyState(props) {
    var size = props.size || 'md';
    var tone = props.tone || 'neutral';
    var icon = props.icon === undefined ? h(Icons.Tray, { size: size === 'sm' ? 20 : 24 }) : props.icon;
    return h('div', { className: cx('pg-empty', 'pg-empty--' + size, props.className), style: props.style },
      icon ? h('span', { className: cx('pg-empty__icon', 'pg-empty__icon--' + tone), 'aria-hidden': true }, icon) : null,
      h('div', { className: 'pg-empty__text' },
        props.title ? h('p', { className: 'pg-empty__title' }, props.title) : null,
        props.description ? h('p', { className: 'pg-empty__desc' }, props.description) : null),
      props.actions ? h('div', { className: 'pg-empty__actions' }, props.actions) : null);
  }

  /* ---------- Conversation pieces (Figma AI agent: Composer, Message actions, Conversation header, Thought process) ---------- */
  /* round 32px icon button used by these pieces: icon in a muted colour, bg-hover on hover */
  function ChatIconButton(props) {
    var btn = h('button', { type: 'button', className: cx('pg-chat-btn', props.pressed && 'is-pressed', props.className), 'aria-label': props.label,
      'aria-pressed': props.pressed === undefined ? undefined : !!props.pressed, disabled: props.disabled, onClick: props.onClick }, props.icon);
    return props.tooltip === false ? btn : h(Tooltip, { content: props.tooltipText || props.label }, btn);
  }

  /* Composer: a pill field where people ask an agent something.
     Idle: muted send. Typing: black send. Running: a stop square, placeholder "Esc to cancel". */
  function Composer(props) {
    var R = window.React;
    var st = useControlled(props.value, props.defaultValue || ''), text = st[0];
    var ref = R.useRef(null);
    var ml = R.useState(false), multi = ml[0];
    var running = !!props.running, can = text.trim().length > 0 && !props.disabled && !running;
    R.useLayoutEffect(function () {
      var t = ref.current; if (!t) return;
      t.style.height = 'auto'; var max = 24 * (props.maxRows || 6);
      t.style.height = Math.min(t.scrollHeight, max) + 'px'; t.style.overflowY = t.scrollHeight > max ? 'auto' : 'hidden';
      ml[1](t.scrollHeight > 30);
    }, [text]);
    function set(v) { st[1](v); if (props.onChange) props.onChange(v); }
    function submit() { if (!can) return; if (props.onSubmit) props.onSubmit(text.trim()); if (props.clearOnSubmit !== false) set(''); }
    function onKey(e) {
      if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit(); }
      else if (e.key === 'Escape' && running && props.onStop) { e.preventDefault(); props.onStop(); }
    }
    var send = running
      ? h(Tooltip, { content: 'Stop' }, h('button', { type: 'button', className: 'pg-composer__send pg-composer__send--stop', 'aria-label': props.stopLabel || 'Stop', onClick: props.onStop },
          h('span', { className: 'pg-composer__square', 'aria-hidden': true })))
      : h('button', { type: 'button', className: cx('pg-composer__send', can && 'is-ready'), 'aria-label': props.sendLabel || 'Send', disabled: !can, onClick: submit }, h(Icons.ArrowUp, { size: 20 }));
    return h('div', { className: cx('pg-composer', multi && 'is-multiline', running && 'is-running', props.disabled && 'is-disabled', props.className), style: props.style,
      onClick: function (e) { if (e.target === e.currentTarget && ref.current) ref.current.focus(); } },
      props.onAttach !== null ? h(ChatIconButton, { className: 'pg-composer__attach', label: props.attachLabel || 'Add files', icon: h(Icons.Plus, { size: 20 }), disabled: props.disabled || running, onClick: props.onAttach }) : null,
      h('textarea', { ref: ref, rows: 1, className: 'pg-composer__input', value: text, disabled: props.disabled, 'aria-label': props['aria-label'] || 'Message',
        placeholder: running ? (props.runningPlaceholder || 'Esc to cancel') : (props.placeholder || 'Ask a question or give a command'),
        onChange: function (e) { set(e.target.value); }, onKeyDown: onKey, autoFocus: props.autoFocus }),
      send);
  }

  /* MessageActions: Copy, Download, Good, Bad under an agent's answer, then who and when. */
  function MessageActions(props) {
    var R = window.React;
    var fb = useControlled(props.feedback, props.defaultFeedback || null);
    var cs = R.useState(false), copied = cs[0];
    var t = R.useRef(null);
    var swapped = R.useRef(false); /* the icon cross-fades only after the first copy, never on mount */
    R.useEffect(function () { return function () { clearTimeout(t.current); }; }, []);
    function copy() {
      var done = function () { swapped.current = true; cs[1](true); clearTimeout(t.current); t.current = setTimeout(function () { cs[1](false); }, 1600); };
      if (props.onCopy) props.onCopy();
      if (props.text != null && navigator.clipboard) navigator.clipboard.writeText(String(props.text)).then(done, done); else done();
    }
    function vote(v) { var next = fb[0] === v ? null : v; fb[1](next); if (props.onFeedback) props.onFeedback(next); }
    var hide = props.hide || [];
    return h('div', { className: cx('pg-msg-actions', props.className), role: 'group', 'aria-label': props['aria-label'] || 'Message actions' },
      hide.indexOf('copy') < 0 ? h(ChatIconButton, { label: copied ? 'Copied' : 'Copy', icon: h('span', { className: cx(swapped.current ? 'pg-swap-icon' : 'pg-swap-icon--still', copied && 'is-on'), key: copied ? 'c' : 'p' }, h(copied ? Icons.Check : Icons.Copy, { size: 18 })), onClick: copy }) : null,
      hide.indexOf('download') < 0 && props.onDownload !== null ? h(ChatIconButton, { label: 'Download', icon: h(Icons.DownloadSimple, { size: 18 }), onClick: props.onDownload }) : null,
      hide.indexOf('feedback') < 0 ? h(ChatIconButton, { label: 'Good response', pressed: fb[0] === 'good', icon: h(Icons.ThumbsUp, { size: 18 }), onClick: function () { vote('good'); } }) : null,
      hide.indexOf('feedback') < 0 ? h(ChatIconButton, { label: 'Bad response', pressed: fb[0] === 'bad', icon: h(Icons.ThumbsDown, { size: 18 }), onClick: function () { vote('bad'); } }) : null,
      props.meta ? h('span', { className: 'pg-msg-actions__meta' }, props.meta) : null,
      h('span', { className: 'pg-sr-only', 'aria-live': 'polite' }, copied ? 'Copied' : ''));
  }

  /* ConversationHeader: back, the conversation title (opens a menu when onTitleClick is set), a badge, New and Collapse. */
  function ConversationHeader(props) {
    var titleInner = [h('span', { key: 't', className: 'pg-conv-head__title-text' }, props.title), props.onTitleClick ? h('span', { key: 'c', className: 'pg-conv-head__caret', 'aria-hidden': true }, h(Icons.CaretDown, { size: 16 })) : null];
    return h('header', { className: cx('pg-conv-head', props.className), style: props.style },
      props.onBack ? h(ChatIconButton, { className: 'pg-conv-head__btn', label: props.backLabel || 'Back', icon: h(Icons.CaretLeft, { size: 20 }), onClick: props.onBack }) : null,
      props.onTitleClick
        ? h('button', { type: 'button', className: 'pg-conv-head__title', 'aria-haspopup': 'menu', onClick: props.onTitleClick }, titleInner)
        : h('h2', { className: 'pg-conv-head__title' }, titleInner),
      h('span', { className: 'pg-conv-head__spacer' }),
      props.badge ? h(StatusPill, { status: 'neutral', icon: false, className: 'pg-conv-head__badge' }, props.badge) : null,
      props.actions || null,
      props.onNew ? h(ChatIconButton, { className: 'pg-conv-head__btn', label: props.newLabel || 'New conversation', icon: h(Icons.Plus, { size: 20 }), onClick: props.onNew }) : null,
      props.onCollapse ? h(ChatIconButton, { className: 'pg-conv-head__btn', label: props.collapseLabel || 'Collapse', icon: h(Icons.ArrowsIn, { size: 20 }), onClick: props.onCollapse }) : null);
  }

  /* ThoughtProcess: a one-line link to the agent's reasoning. Working: the label shimmers. Done: "Thought process ›" opens the steps. */
  function ThoughtProcess(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var working = props.status === 'working';
    var os = useControlled(props.open, !!props.defaultOpen), open = os[0] && !working;
    var label = props.label || (working ? 'Thinking' : 'Thought process');
    function toggle() { var n = !os[0]; os[1](n); if (props.onOpenChange) props.onOpenChange(n); }
    var has = props.children != null && props.children !== false;
    return h('div', { className: cx('pg-thought', working ? 'is-working' : 'is-done', open && 'is-open', props.className) },
      working
        ? h('span', { className: 'pg-thought__row', role: 'status', 'aria-live': 'polite' }, h('span', { className: 'pg-thought__label' }, label))
        : h('button', { type: 'button', className: 'pg-thought__row', 'aria-expanded': has ? open : undefined, 'aria-controls': has ? id : undefined, onClick: has || props.onOpenChange ? toggle : undefined },
            h('span', { className: 'pg-thought__label' }, label), h('span', { className: 'pg-thought__caret', 'aria-hidden': true }, h(Icons.CaretRight, { size: 16 }))),
      has && !working ? h('div', { id: id, className: cx('pg-collapse', open && 'is-open'), 'aria-hidden': !open || undefined },
        h('div', { className: 'pg-collapse__inner' }, h('div', { className: 'pg-thought__body' }, props.children))) : null);
  }

  /* ---------- Accordion ---------- */
  /* FAQ-style list: each row is a question that opens to its answer. Pass items, or AccordionItem children.
     type 'single' keeps one row open (default), 'multiple' lets several stay open. */
  function AccordionItem() { return null; }
  function Accordion(props) {
    var R = window.React;
    var baseId = useFieldId(props.id);
    var multiple = props.type === 'multiple';
    var items = props.items || R.Children.toArray(props.children).filter(function (c) { return c && c.props; }).map(function (c, i) {
      return { value: c.props.value != null ? c.props.value : String(i), title: c.props.title, content: c.props.children != null ? c.props.children : c.props.content, disabled: c.props.disabled };
    });
    items = items.map(function (it, i) { return Object.assign({}, it, { value: it.value != null ? String(it.value) : String(i) }); });
    function toList(v) { return v == null ? [] : Array.isArray(v) ? v.map(String) : [String(v)]; }
    var internal = R.useState(toList(props.defaultValue)), openList = props.value !== undefined ? toList(props.value) : internal[0];
    function toggle(v) {
      var isOpen = openList.indexOf(v) >= 0;
      var next = multiple ? (isOpen ? openList.filter(function (x) { return x !== v; }) : openList.concat(v)) : (isOpen && props.collapsible !== false ? [] : [v]);
      if (props.value === undefined) internal[1](next);
      if (props.onChange) props.onChange(multiple ? next : (next[0] != null ? next[0] : null));
    }
    function onKey(e) {
      var heads = [].slice.call(e.currentTarget.querySelectorAll('.pg-acc__head:not(:disabled)')), i = heads.indexOf(document.activeElement), j;
      if (i < 0) return;
      if (e.key === 'ArrowDown') j = (i + 1) % heads.length; else if (e.key === 'ArrowUp') j = (i - 1 + heads.length) % heads.length;
      else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = heads.length - 1; else return;
      e.preventDefault(); heads[j].focus();
    }
    var Hd = 'h' + (props.headingLevel || 3);
    return h('div', { className: cx('pg-acc', 'pg-acc--' + (props.variant || 'line'), props.className), style: props.style, onKeyDown: onKey },
      items.map(function (it, i) {
        var open = openList.indexOf(it.value) >= 0, hid = baseId + '-h' + i, pid = baseId + '-p' + i;
        return h('div', { key: it.value, className: cx('pg-acc__item', open && 'is-open', it.disabled && 'is-disabled') },
          h(Hd, { className: 'pg-acc__heading' },
            h('button', { type: 'button', id: hid, className: 'pg-acc__head', 'aria-expanded': open, 'aria-controls': pid, disabled: !!it.disabled,
              onClick: function () { toggle(it.value); } },
              h('span', { className: 'pg-acc__title' }, it.title),
              h('span', { className: 'pg-acc__icon', 'aria-hidden': true }, h('span', null), h('span', null)))),
          h('div', { id: pid, role: 'region', 'aria-labelledby': hid, className: cx('pg-collapse', open && 'is-open'), 'aria-hidden': !open || undefined, inert: open ? undefined : '' },
            h('div', { className: 'pg-collapse__inner' }, h('div', { className: 'pg-acc__body' }, it.content))));
      }));
  }

  /* ---------- ThinkingState ---------- */
  function ThinkingState(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var done = props.status === 'done';
    var os = R.useState(props.defaultOpen !== undefined ? props.defaultOpen : !done), open = os[0];
    R.useEffect(function () { if (done && props.autoCollapse !== false) os[1](false); }, [done]);
    var steps = props.steps || [];
    var label = done ? (props.doneLabel || ('Thought for ' + fmtDuration(props.duration || 0))) : (props.label || 'Thinking');
    var indicator = done ? h(Icons.Brain, { size: 16 }) : h(ThinkingMark, { size: 18 });
    return h('div', { className: cx('pg-think', done ? 'is-done' : 'is-thinking', props.className) },
      h(Button, {
        variant: 'ghost', size: 'sm', className: 'pg-think__head', icon: indicator,
        'aria-expanded': steps.length ? open : undefined, 'aria-controls': steps.length ? id : undefined,
        onClick: function () { if (steps.length) os[1](!open); }
      },
        h('span', { className: 'pg-think__label', 'aria-live': 'polite' }, label),
        steps.length ? h('span', { className: 'pg-think__caret' }, h(Icons.CaretDown, { size: 14 })) : null),
      steps.length ? h(Collapse, { open: open, id: id },
        h('ol', { className: 'pg-think__steps' }, steps.map(function (s, i) {
          var st = s.status || (done ? 'done' : i === steps.length - 1 ? 'active' : 'done');
          return h('li', { key: s.id || i, className: 'pg-think__step is-' + st },
            s.icon ? h('span', { className: 'pg-think__icon is-' + (s.tone || 'neutral'), 'aria-hidden': true }, s.icon)
              : h('span', { className: 'pg-think__marker', 'aria-hidden': true }, st === 'done' ? h(Icons.Check, { size: 10 }) : null),
            h('span', { className: 'pg-think__text' }, s.label, s.detail ? h('span', { className: 'pg-think__detail' }, s.detail) : null));
        }))) : null
    );
  }

  /* ---------- ToolCall ---------- */
  function codeText(v) { return typeof v === 'string' ? v : JSON.stringify(v, null, 2); }
  function ToolCall(props) {
    var R = window.React;
    var id = useFieldId(props.id);
    var status = props.status || 'running';
    var os = R.useState(!!props.defaultOpen), open = os[0];
    var statusNode = status === 'running'
      ? h(StatusPill, { status: 'neutral', appearance: 'plain', icon: h('span', { className: 'pg-tool__think', role: 'status', 'aria-label': 'Running' }, h(ThinkingMark, { size: 14, color: 'var(--color-text-neutral)' })) }, 'Running')
      : status === 'error' ? h(StatusPill, { status: 'alert' }, 'Failed')
      : h(StatusPill, { status: 'completed' }, props.duration != null ? fmtDuration(props.duration) : 'Done');
    var hasBody = props.input !== undefined || props.output !== undefined || props.error;
    return h('div', { className: cx('pg-tool', 'is-' + status, open && 'is-open', props.className) },
      h('button', { type: 'button', className: 'pg-tool__head', 'aria-expanded': hasBody ? open : undefined, 'aria-controls': hasBody ? id : undefined, disabled: !hasBody, onClick: function () { os[1](!open); } },
        h('span', { className: 'pg-tool__icon is-' + (props.tone || 'neutral') }, props.icon || h(Icons.Wrench, { size: 20 })),
        h('span', { className: 'pg-tool__title' },
          h('span', { className: 'pg-tool__name' }, props.name),
          props.summary ? h('span', { className: 'pg-tool__summary' }, props.summary) : null),
        h('span', { className: 'pg-tool__status', 'aria-live': 'polite' }, statusNode),
        hasBody ? h('span', { className: 'pg-tool__caret' }, h(Icons.CaretDown, { size: 14 })) : null
      ),
      hasBody ? h(Collapse, { open: open, id: id },
        h('div', { className: 'pg-tool__body' },
          props.input !== undefined ? h('div', { className: 'pg-tool__section' }, h('span', { className: 'pg-tool__label' }, 'Input'), h('pre', { className: 'pg-code' }, codeText(props.input))) : null,
          props.error ? h('div', { className: 'pg-tool__section' }, h('span', { className: 'pg-tool__label' }, 'Error'), h('pre', { className: 'pg-code pg-code--error' }, codeText(props.error)))
            : props.output !== undefined ? h('div', { className: 'pg-tool__section' }, h('span', { className: 'pg-tool__label' }, 'Output'), h('pre', { className: 'pg-code' }, codeText(props.output))) : null
        )) : null
    );
  }

  /* ---------- ApprovalRequest: tray + white card, full-width actions ----------
     status: pending → approved, or processing → done (a failed run returns to pending with the error); rejected.
     Draft-message mode (props.message): pending → editing → sent, or discarded. */
  var RISK = { low: ['completed', 'Low risk'], medium: ['pending', 'Medium risk'], high: ['alert', 'High risk'] };
  function ApprovalRequest(props) {
    var R = window.React;
    var msg = props.message || null;
    var hold = props.hold !== undefined ? props.hold : props.risk === 'high';
    var holdMs = props.holdMs || 800;
    var ss = useControlled(props.status, 'pending'), status = ss[0];
    var hs = R.useState(false), holding = hs[0];
    var es = R.useState(null), err = es[0];
    var ds = R.useState(msg ? msg.body : ''), draft = ds[0];
    var timer = R.useRef(null), undoT = R.useRef(null);
    R.useEffect(function () { return function () { clearTimeout(timer.current); clearTimeout(undoT.current); }; }, []);
    function set(s) { ss[1](s); if (props.onStatusChange) props.onStatusChange(s); }
    function run() {
      es[1](null);
      var res = props.onApprove ? props.onApprove(msg ? draft : undefined) : null;
      if (res && typeof res.then === 'function') {
        set('processing');
        res.then(function () { es[1](null); set(msg ? 'sent' : 'done'); }, function (e) { es[1](props.errorText || (e && e.message) || 'Something went wrong. Nothing was changed.'); set(msg ? 'editing' : 'pending'); });
      } else set(msg ? 'sent' : 'approved');
    }
    function startHold() {
      if (status !== 'pending' || holding) return;
      hs[1](true);
      timer.current = setTimeout(function () { hs[1](false); run(); }, holdMs);
    }
    function cancelHold() { clearTimeout(timer.current); hs[1](false); }
    var agent = props.agent || {};
    var risk = RISK[props.risk];
    var pill = {
      pending: risk ? [risk[0], risk[1], !!msg] : null,
      editing: ['info', 'Editing', true],
      approved: ['completed', 'Approved', true],
      processing: ['info', props.processingPill || 'Processing', true],
      done: ['completed', props.doneLabel || 'Done', true],
      sent: ['completed', 'Sent', true],
      rejected: ['neutral', 'Rejected', true],
      discarded: ['neutral', 'Discarded', true]
    }[status];
    var rows = (msg ? [{ label: 'To', value: msg.to }, { label: 'Subject', value: msg.subject }] : (props.details || [])).filter(function (d) { return d && d.value != null; });
    if (status === 'done' && props.doneDetail) rows = rows.concat([props.doneDetail]);
    var dim = status === 'discarded';

    function result(icon, text, tone, extra) {
      return h('div', { className: cx('pg-approval__result', tone && 'is-' + tone), role: 'status' }, h('span', { className: 'pg-approval__result-text' }, icon, h('span', null, text)), extra || null);
    }
    var approveBtn = h(Button, {
      key: 'a', block: true, className: cx(hold && 'pg-hold', holding && 'is-holding'), style: hold ? { '--hold': holdMs + 'ms' } : undefined,
      onClick: hold ? undefined : run,
      onPointerDown: hold ? function (e) { if (e.button === 0) startHold(); } : undefined,
      onPointerUp: hold ? cancelHold : undefined, onPointerLeave: hold ? cancelHold : undefined, onPointerCancel: hold ? cancelHold : undefined,
      onKeyDown: hold ? function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); startHold(); } } : undefined,
      onKeyUp: hold ? function (e) { if (e.key === ' ' || e.key === 'Enter') cancelHold(); } : undefined,
      onContextMenu: hold ? function (e) { e.preventDefault(); } : undefined
    }, props.approveLabel || (msg ? 'Send reply' : hold ? 'Hold to approve' : 'Approve'));

    var foot;
    if (status === 'pending') {
      foot = [approveBtn, msg
        ? h(Button, { key: 'e', variant: 'ghost', block: true, onClick: function () { set('editing'); } }, props.editLabel || 'Edit draft')
        : h(Button, { key: 'r', variant: 'ghost', block: true, onClick: function () { set('rejected'); if (props.onReject) props.onReject(); } }, props.rejectLabel || 'Reject')];
    } else if (status === 'editing') {
      foot = [h(Button, { key: 's', block: true, disabled: !draft.trim(), onClick: run }, props.sendEditedLabel || 'Send edited reply'),
        h(Button, { key: 'd', variant: 'ghost', block: true, onClick: function () { ds[1](msg.body); set('pending'); } }, 'Discard edits')];
    } else if (status === 'approved') foot = result(h(Icons.Check, { size: 20 }), props.approvedNote || 'Approved');
    else if (status === 'processing') foot = result(h(Spinner, { size: 'sm', color: 'currentColor', label: 'Working' }), props.processingLabel || (msg ? 'Sending…' : 'Working on it…'), 'muted');
    else if (status === 'done') foot = props.doneAction
      ? h('div', { className: 'pg-approval__result' }, h(Button, { variant: 'link', icon: props.doneAction.icon, onClick: props.doneAction.onClick }, props.doneAction.label))
      : result(h(Icons.CheckCircle, { size: 20 }), props.doneNote || 'Done', 'positive');
    else if (status === 'sent') foot = result(h(Icons.CheckCircle, { size: 16 }), props.sentNote || 'Sent just now', 'positive',
      props.onUndo ? h(Button, { variant: 'secondary', size: 'sm', onClick: function () { props.onUndo(); set('pending'); } }, 'Undo send') : null);
    else if (status === 'rejected') foot = result(h(Icons.X, { size: 20 }), props.rejectedNote || 'Rejected');
    else if (status === 'discarded') foot = result(h(Icons.XCircle, { size: 16 }), props.discardedNote || 'Discarded. The agent won’t send this reply.', 'muted');

    var failText = (status === 'pending' || status === 'editing') ? err : null;
    return h('div', { role: 'group', 'aria-label': typeof props.title === 'string' ? props.title : undefined, className: cx('pg-approval', 'is-' + status, props.className) },
      h('div', { className: 'pg-approval__head' },
        h('div', { className: 'pg-approval__heading' },
          h('p', { className: 'pg-approval__eyebrow' }, (agent.name || 'Agent') + (msg ? ' wants to send' : ' wants to')),
          h('p', { className: 'pg-approval__title' }, props.title)),
        pill ? h(StatusPill, { key: status, status: pill[0], appearance: pill[2] ? 'plain' : undefined, className: 'pg-approval__pill' }, pill[1]) : null),
      h('div', { className: cx('pg-approval__card', dim && 'is-dim') },
        props.description ? h('p', { className: 'pg-approval__desc' }, props.description) : null,
        rows.length ? h('dl', { className: 'pg-approval__details' }, rows.map(function (d, i) {
          return h('div', { key: i, className: 'pg-approval__row' }, h('dt', null, d.label), h('dd', null, d.value));
        })) : null,
        msg ? h('hr', { className: 'pg-approval__rule' }) : null,
        msg ? (status === 'editing'
          ? h('div', { className: 'pg-approval__edit' },
              h('textarea', { className: 'pg-approval__field', value: draft, maxLength: msg.maxLength || 1000, rows: 5, 'aria-label': 'Message', autoFocus: props.status === undefined, onChange: function (e) { ds[1](e.target.value); } }),
              h('div', { className: 'pg-approval__hint' }, h('span', null, draft !== msg.body ? 'You edited the agent’s draft' : 'Edit the draft before it goes out'), h('span', null, draft.length + ' / ' + (msg.maxLength || 1000).toLocaleString('en-US'))))
          : h('p', { className: 'pg-approval__body' }, draft)) : null),
      failText ? h('p', { className: 'pg-approval__error', role: 'alert' }, h(Icons.WarningCircle, { size: 16 }), h('span', null, failText)) : null,
      h('div', { className: 'pg-approval__foot' }, foot)
    );
  }

  /* ---------- DraftMessage: an ApprovalRequest for an email or reply the agent drafted ---------- */
  function DraftMessage(props) {
    var rest = Object.assign({}, props, { message: { to: props.to, subject: props.subject, body: props.body || '', maxLength: props.maxLength } });
    delete rest.to; delete rest.subject; delete rest.body; delete rest.maxLength;
    return h(ApprovalRequest, rest);
  }

  /* ---------- StreamingMessage ---------- */
  function StreamingMessage(props) {
    var role = props.role || 'assistant';
    if (role === 'user') {
      return h('div', { className: cx('pg-msg', 'pg-msg--user', props.className) }, h('div', { className: 'pg-msg__bubble' }, props.text || props.children));
    }
    var text = props.text || '';
    var parts = text.split(/(\s+)/);
    var sources = props.sources || [];
    return h('div', { className: cx('pg-msg', 'pg-msg--assistant', props.streaming && 'is-streaming', props.className), 'aria-busy': props.streaming || undefined },
      props.agent ? h('div', { className: 'pg-msg__who' }, h(AgentBadge, { agent: props.agent, size: 'xs' }), h('span', null, props.agent.name)) : null,
      h('p', { className: 'pg-msg__text' },
        parts.map(function (w, i) { return /^\s+$/.test(w) ? w : h('span', { key: i, className: 'pg-msg__word' }, w); }),
        props.streaming ? h('span', { className: 'pg-msg__caret', 'aria-hidden': true }) : null),
      !props.streaming && sources.length ? h('div', { className: 'pg-msg__sources' }, sources.map(function (s, i) {
        return h(Chip, {
          key: i, size: 'sm', href: s.url, target: s.url ? '_blank' : undefined, title: s.title,
          className: 'pg-source', style: { animationDelay: (i * 60) + 'ms' },
          icon: h('span', { className: 'pg-source__num' }, i + 1)
        }, s.domain || s.title);
      })) : null
    );
  }

  /* ---------- AgentRunTimeline ---------- */
  var RUN_ICON = { done: 'CheckCircle', failed: 'XCircle', skipped: 'Minus', pending: 'CircleDashed' };
  function AgentRunTimeline(props) {
    var steps = props.steps || [];
    var total = props.total || steps.reduce(function (m, s) { return Math.max(m, (s.start || 0) + (s.duration || 0)); }, 0) || 1;
    var failed = steps.filter(function (s) { return s.status === 'failed'; }).length;
    var running = steps.some(function (s) { return s.status === 'running'; });
    var pill = running ? h(StatusPill, { status: 'info', icon: h(Spinner, { size: 'sm', color: 'currentColor' }) }, 'Running')
      : failed ? h(StatusPill, { status: 'alert' }, failed + ' failed') : h(StatusPill, { status: 'completed' }, 'Completed');
    return h(Card, {
      padding: 'sm', className: cx('pg-run', props.className),
      title: props.title || 'Run', description: steps.length + ' steps · ' + fmtDuration(total), action: pill
    },
      h('ol', { className: 'pg-run__rows' }, steps.map(function (s, i) {
        var st = s.status || 'done';
        var left = ((s.start || 0) / total) * 100, width = Math.max(((s.duration || 0) / total) * 100, 0.8);
        var delay = Math.round(((s.start || 0) / total) * 600) + 'ms';
        return h('li', { key: s.id || i, className: 'pg-run__row is-' + st, style: { '--d': delay } },
          h('span', { className: 'pg-run__icon' }, st === 'running' ? h(Spinner, { size: 'sm', label: 'Running' }) : h(Icons[RUN_ICON[st]] || Icons.CircleDashed, { size: 16 })),
          h('span', { className: 'pg-run__label' }, h('span', { className: 'pg-run__name' }, s.label), s.detail ? h('span', { className: 'pg-run__detail' }, s.detail) : null),
          h('span', { className: 'pg-run__track', 'aria-hidden': true }, h('span', { className: 'pg-run__bar', style: { left: left + '%', width: width + '%' } })),
          h('span', { className: 'pg-run__dur' }, st === 'pending' ? '—' : fmtDuration(s.duration)));
      }))
    );
  }

  /* ---------- AgentHandoff ---------- */
  function AgentHandoff(props) {
    var status = props.status || 'transferring';
    function side(a, cls, mark) {
      a = a || {};
      return h('div', { className: 'pg-handoff__agent ' + cls },
        h('span', { className: 'pg-handoff__badge' }, h(AgentBadge, { agent: a, size: 'md' }), mark),
        h('span', { className: 'pg-handoff__who' }, h('span', { className: 'pg-handoff__name' }, a.name), a.role ? h('span', { className: 'pg-handoff__role' }, a.role) : null));
    }
    return h(Card, { padding: 'sm', as: 'div', role: 'status', className: cx('pg-handoff', 'is-' + status, props.className) },
      h('div', { className: 'pg-handoff__lane' },
        side(props.from, 'is-from'),
        h('div', { className: 'pg-handoff__wire', 'aria-hidden': true },
          h('span', { className: 'pg-handoff__line' }),
          h('span', { className: 'pg-handoff__packet' }, h(Icons.FileText, { size: 12 }))),
        side(props.to, 'is-to', status === 'done' ? h('span', { className: 'pg-handoff__check' }, h(Icons.Check, { size: 10 })) : null)),
      h('p', { className: 'pg-sr-only' }, status === 'done' ? (props.to && props.to.name) + ' has the task.' : 'Handing off to ' + (props.to && props.to.name) + '.'),
      (props.summary || (props.context && props.context.length)) ? h('div', { key: status === 'pending' ? 'p' : 'c', className: 'pg-handoff__ctx' },
        h('p', { className: 'pg-handoff__ctx-title' }, status === 'done' ? 'Context handed over' : 'Passing context'),
        props.summary ? h('p', { className: 'pg-handoff__summary' }, props.summary) : null,
        props.context && props.context.length ? h('dl', { className: 'pg-handoff__list' }, props.context.map(function (c, i) {
          return h('div', { key: i }, h('dt', null, c.label), h('dd', null, c.value));
        })) : null) : null
    );
  }

  /* ---------- ContextMeter ---------- */
  function ContextMeter(props) {
    var limit = props.limit || 200000;
    var segs = props.segments || [];
    var used = props.used != null ? props.used : segs.reduce(function (n, s) { return n + (s.tokens || 0); }, 0);
    var pct = Math.min(100, (used / limit) * 100);
    var level = pct >= 95 ? 'alert' : pct >= (props.warnAt || 80) ? 'warning' : 'ok';
    var forgetAt = (props.forgetAt || 0.9) * limit;
    var overflow = used - forgetAt;
    var items = props.items || [];
    var acc = 0;
    var marked = items.map(function (it) {
      var drop = overflow > 0 && acc < overflow;
      acc += it.tokens || 0;
      return Object.assign({}, it, { drop: drop });
    });
    var value = h('p', { className: 'pg-ctx__value' }, h('strong', null, Math.round(pct) + '%'), ' · ' + fmtTokens(used) + ' / ' + fmtTokens(limit));
    return h(Card, { padding: 'sm', className: cx('pg-ctx', 'is-' + level, props.className), title: props.label || 'Context window', action: value },
      h('div', { className: 'pg-ctx__bar', role: 'meter', 'aria-valuemin': 0, 'aria-valuemax': limit, 'aria-valuenow': used, 'aria-label': props.label || 'Context window' },
        segs.map(function (s, i) {
          return h('span', { key: s.label, className: 'pg-ctx__seg is-' + (s.tone || 'chat'), style: { width: ((s.tokens / limit) * 100) + '%', transitionDelay: (i * 60) + 'ms' }, title: s.label + ': ' + fmtTokens(s.tokens) });
        }),
        h('span', { className: 'pg-ctx__limit', style: { left: (forgetAt / limit) * 100 + '%' }, title: 'Older content is dropped past this point' })),
      segs.length ? h('ul', { className: 'pg-ctx__legend' }, segs.map(function (s) {
        return h('li', { key: s.label }, h('i', { className: 'is-' + (s.tone || 'chat') }), s.label, h('span', null, fmtTokens(s.tokens)));
      })) : null,
      marked.length ? h('div', { className: 'pg-ctx__items' },
        h('p', { className: 'pg-ctx__sub' }, overflow > 0 ? 'Will be forgotten first' : 'Oldest in context'),
        h('ul', null, marked.map(function (it, i) {
          return h('li', { key: it.id || i, className: it.drop ? 'is-dropping' : undefined },
            h('span', { className: 'pg-ctx__item-label' }, it.label), h('span', { className: 'pg-ctx__item-tokens' }, fmtTokens(it.tokens || 0)));
        }))) : null
    );
  }

  /* ---------- RollingNumber + ModelPicker ---------- */
  function RollingNumber(props) {
    var str = String(props.value);
    var chars = str.split('');
    return h('span', { className: cx('pg-roll', props.className), 'aria-label': str },
      chars.map(function (c, i) {
        var key = chars.length - i; /* keyed from the right so columns stay put */
        if (!/[0-9]/.test(c)) return h('span', { key: 'c' + key, className: 'pg-roll__char', 'aria-hidden': true }, c);
        return h('span', { key: 'd' + key, className: 'pg-roll__digit', 'aria-hidden': true },
          h('span', { className: 'pg-roll__col', style: { transform: 'translateY(' + (-Number(c) * 10) + '%)' } },
            '0123456789'.split('').map(function (d) { return h('span', { key: d }, d); })));
      }));
  }
  function ModelPicker(props) {
    var models = props.models || [];
    var st = useControlled(props.value, props.defaultValue || (models[0] && models[0].id));
    var name = useFieldId(props.name);
    var cur = models.filter(function (m) { return m.id === st[0]; })[0] || models[0] || {};
    var est = props.estimate || { inputTokens: 20000, outputTokens: 2000 };
    var cost = cur.cost != null ? cur.cost : ((est.inputTokens * (cur.inputPrice || 0)) + (est.outputTokens * (cur.outputPrice || 0))) / 1e6;
    var costStr = '$' + (cost < 1 ? cost.toFixed(3) : cost.toFixed(2));
    return h('div', { className: cx('pg-models', props.className) },
      h('div', { role: 'radiogroup', 'aria-label': props.label || 'Model', className: 'pg-models__list' }, models.map(function (m) {
        var on = m.id === cur.id;
        return h('label', { key: m.id, className: cx('pg-model', on && 'is-selected') },
          h('span', { className: 'pg-choice__control' },
            h('input', { type: 'radio', className: 'pg-choice__input', name: name, value: m.id, checked: on, onChange: function () { st[1](m.id); if (props.onChange) props.onChange(m.id); } }),
            h('span', { className: cx('pg-radio', on && 'is-checked'), 'aria-hidden': true })),
          h('span', { className: 'pg-model__main' },
            h('span', { className: 'pg-model__name' }, m.name, m.badge ? h(StatusPill, { status: 'highlight' }, m.badge) : null),
            m.description ? h('span', { className: 'pg-model__desc' }, m.description) : null),
          h('span', { className: 'pg-model__meta' },
            h('span', { className: 'pg-model__speed', title: 'Speed', 'aria-label': 'Speed ' + (m.speed || 1) + ' of 3' },
              [1, 2, 3].map(function (n) { return h('span', { key: n, className: n <= (m.speed || 1) ? 'is-on' : undefined }, h(Icons.Lightning, { size: 12 })); })),
            m.inputPrice != null ? h('span', { className: 'pg-model__price', title: 'Price per 1M input / output tokens' }, '$' + m.inputPrice + ' in · $' + m.outputPrice + ' out') : null));
      })),
      h('div', { className: 'pg-models__estimate', 'aria-live': 'polite' },
        h('span', { className: 'pg-models__est-label' }, props.estimateLabel || 'Estimated cost per run'),
        h('span', { className: 'pg-models__est-value' }, h(RollingNumber, { value: costStr }),
          cur.latency ? h('span', { className: 'pg-models__latency' }, h(Icons.Timer, { size: 14 }), '≈ ' + cur.latency) : null))
    );
  }

  /* ---------- AgentInbox ---------- */
  function InboxCard(props) {
    var R = window.React;
    var it = props.item;
    var ds = R.useState(0), dx = ds[0];
    var drag = R.useRef(null);
    var leaving = props.leaving;
    function down(e) {
      if (leaving || e.button > 0 || (e.target.closest && e.target.closest('button'))) return;
      drag.current = { x: e.clientX, lx: e.clientX, lt: performance.now(), v: 0 };
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    function move(e) {
      var d = drag.current; if (!d) return;
      var now = performance.now();
      if (now > d.lt) d.v = (e.clientX - d.lx) / ((now - d.lt) / 1000);
      d.lx = e.clientX; d.lt = now;
      ds[1](e.clientX - d.x);
    }
    function up(e) {
      var d = drag.current; if (!d) return;
      drag.current = null;
      var m = e.clientX - d.x;
      if (m > 96 || d.v > 600) props.onDecide('approve');
      else if (m < -96 || d.v < -600) props.onDecide('reject');
      else ds[1](0);
    }
    var x = leaving === 'approve' ? '110%' : leaving === 'reject' ? '-110%' : dx + 'px';
    var dir = dx > 24 ? 'approve' : dx < -24 ? 'reject' : null;
    return h('li', { className: cx('pg-inbox__item', leaving && 'is-leaving') },
      h('div', { className: 'pg-inbox__inner' },
        h('div', { className: cx('pg-inbox__under', 'is-' + (leaving || dir || 'idle')), 'aria-hidden': true },
          h('span', { className: 'pg-inbox__hint is-approve' }, h(Icons.Check, { size: 16 }), 'Approve'),
          h('span', { className: 'pg-inbox__hint is-reject' }, 'Reject', h(Icons.X, { size: 16 }))),
        h(Card, {
          padding: 'sm', as: 'div', className: 'pg-inbox__card',
          style: { transform: 'translateX(' + x + ')', transition: drag.current ? 'none' : undefined },
          onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up
        },
          h('div', { className: 'pg-inbox__top' },
            h(AgentBadge, { agent: it.agent, size: 'xs' }),
            h('span', { className: 'pg-inbox__agent' }, (it.agent && it.agent.name) || 'Agent'),
            it.kind ? h(StatusPill, { status: 'neutral', icon: false }, it.kind) : null,
            it.time ? h('span', { className: 'pg-inbox__time' }, it.time) : null),
          h('p', { className: 'pg-inbox__title' }, it.title),
          it.description ? h('p', { className: 'pg-inbox__desc' }, it.description) : null,
          h('div', { className: 'pg-inbox__actions' },
            it.meta ? h('span', { className: 'pg-inbox__meta' }, it.meta) : null,
            h(Button, { size: 'sm', variant: 'secondary', onClick: function () { props.onDecide('reject'); } }, 'Reject'),
            h(Button, { size: 'sm', onClick: function () { props.onDecide('approve'); } }, 'Approve')))
      ));
  }
  function AgentInbox(props) {
    var R = window.React;
    var ls = R.useState({}), leaving = ls[0];
    var gs = R.useState({}), gone = gs[0];
    var items = (props.items || []).filter(function (it) { return !gone[it.id]; });
    var pending = items.filter(function (it) { return !leaving[it.id]; }).length;
    function decide(it, d) {
      if (leaving[it.id]) return;
      ls[1](function (m) { var n = Object.assign({}, m); n[it.id] = d; return n; });
      setTimeout(function () {
        gs[1](function (m) { var n = Object.assign({}, m); n[it.id] = true; return n; });
        if (d === 'approve' && props.onApprove) props.onApprove(it.id, it);
        if (d === 'reject' && props.onReject) props.onReject(it.id, it);
      }, 420);
    }
    return h('section', { className: cx('pg-inbox', props.className), 'aria-label': props.title || 'Agent inbox' },
      h('div', { className: 'pg-inbox__head' },
        h('p', { className: 'pg-inbox__heading' }, h(Icons.Tray, { size: 20 }), props.title || 'Inbox'),
        h('span', { className: 'pg-tabs__count', 'aria-label': pending + ' waiting' }, pending),
        h('span', { className: 'pg-inbox__tip' }, 'Swipe right to approve, left to reject')),
      items.length ? h('ul', { className: 'pg-inbox__list' }, items.map(function (it) {
        return h(InboxCard, { key: it.id, item: it, leaving: leaving[it.id], onDecide: function (d) { decide(it, d); } });
      })) : h('div', { className: 'pg-inbox__empty', role: 'status' }, h(Icons.CheckCircle, { size: 24 }), h('p', { className: 'pg-inbox__empty-title' }, props.emptyLabel || 'All caught up'), h('p', { className: 'pg-inbox__empty-desc' }, props.emptyDescription || 'New requests from your agents will show up here.'))
    );
  }

  /* Link: underlined text that goes somewhere. external opens a new tab and shows an arrow. */
  var LINK_OWN = ['size', 'external', 'disabled', 'children', 'className', 'href', 'target', 'rel'];
  function Link(props) {
    var size = props.size || 'md';
    var own = passThrough(props, LINK_OWN);
    var ext = !!props.external;
    var attrs = props.disabled
      ? { role: 'link', 'aria-disabled': true }
      : { href: props.href || '#', target: ext ? '_blank' : props.target, rel: ext ? 'noopener noreferrer' : props.rel };
    return h('a', Object.assign(own, attrs, {
      className: cx('pg-link', 'pg-link--' + size, ext && 'pg-link--external', props.disabled && 'is-disabled', props.className)
    }),
      h('span', { className: 'pg-link__label' }, props.children),
      ext ? h('span', { className: 'pg-link__icon', 'aria-hidden': true }, h(Icons.ArrowUpRight)) : null,
      ext ? h('span', { className: 'pg-sr-only' }, ' (opens in a new tab)') : null);
  }


  /* ---------- Chart (Figma 562:4519): a titled card with a breakdown bar, line, bar or pie chart ----------
     Colours come in pairs (a 400 fill with a 500 edge), so a series reads on white and in dark mode.
     Breakdown, bar and pie fills carry the Figma hatch: thin white stripes at 30%. */
  var CHART_TONES = {
    blue: { fill: 'var(--blue-400)', edge: 'var(--blue-500)', halo: 'var(--blue-100)' },
    violet: { fill: 'var(--violet-400)', edge: 'var(--violet-500)', halo: 'var(--violet-100)' },
    lavender: { fill: 'var(--violet-100)', edge: 'var(--violet-200)', halo: 'var(--violet-50)' },
    sky: { fill: 'var(--blue-200)', edge: 'var(--blue-300)', halo: 'var(--blue-50)' },
    neutral: { fill: 'var(--neutral-200)', edge: 'var(--neutral-300)', halo: 'var(--neutral-100)' }
  };
  var CHART_ORDER = ['blue', 'violet', 'lavender', 'sky', 'neutral'];
  function chartTone(item, i) { return CHART_TONES[item && item.tone] || CHART_TONES[CHART_ORDER[i % CHART_ORDER.length]]; }
  function niceMax(v) {
    if (v <= 0) return 4;
    var steps = [1, 2, 2.5, 5, 10], mag = Math.pow(10, Math.floor(Math.log(v) / Math.LN10));
    for (var i = 0; i < steps.length; i++) { var m = steps[i] * mag; if (m * 5 >= v) return m * 5; }
    return 10 * mag * 5;
  }
  function useChartIn() {
    var R = window.React, s = R.useState(false);
    R.useEffect(function () {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) { s[1](true); return undefined; }
      var r = requestAnimationFrame(function () { requestAnimationFrame(function () { s[1](true); }); });
      return function () { cancelAnimationFrame(r); };
    }, []);
    return s[0];
  }
  function ChartKey(props) {
    var t = props.tone;
    return h('span', { className: 'pg-chart__dot', style: { width: props.size, height: props.size, background: t.fill, borderColor: t.edge }, 'aria-hidden': true });
  }
  /* breakdown: big total, a split bar and one row per part */
  function ChartBreakdown(props) {
    /* no entrance animation: the split bar is drawn at its final widths */
    var data = props.data || [], hv = window.React.useState(null), pin = window.React.useState(null);
    var cur = hv[0] != null ? hv[0] : pin[0];
    var on = function (i) { return {
      onPointerEnter: function (e) { if (e.pointerType !== 'touch') hv[1](i); },
      onPointerLeave: function () { hv[1](null); },
      onClick: function () { pin[1](pin[0] === i ? null : i); } }; };
    var dim = function (i) { return cur != null && cur !== i ? ' is-dim' : ''; };
    var sum = data.reduce(function (a, d) { return a + (+d.value || 0); }, 0);
    var total = props.total != null ? props.total : sum;
    return h(window.React.Fragment, null,
      h('div', { className: 'pg-chart__total' },
        h('p', { className: 'pg-chart__big' }, props.format ? props.format(total) : total),
        h('p', { className: 'pg-chart__sub' }, props.totalLabel || 'Total'),
        h('div', { className: 'pg-chart__split', role: 'img', 'aria-label': data.map(function (d) { return d.label + ' ' + d.value; }).join(', ') },
          data.map(function (d, i) {
            var t = chartTone(d, i), w = sum ? (d.value / sum) * 100 : 0;
            return w > 0 ? h('span', Object.assign({ key: d.label, 'data-part': i, className: 'pg-chart__seg pg-chart__hatch' + dim(i) }, on(i), { style: { flexGrow: d.value, flexBasis: 0, background: t.fill, borderColor: t.edge } })) : null;
          }))),
      h('ul', { className: 'pg-chart__rows' }, data.map(function (d, i) {
        return h('li', Object.assign({ key: d.label, 'data-part': i, className: 'pg-chart__row' + dim(i) }, on(i)),
          h('span', { className: 'pg-chart__key' }, h(ChartKey, { tone: chartTone(d, i), size: 12 }), d.label),
          h('span', { className: 'pg-chart__val' }, props.format ? props.format(d.value) : d.value));
      })));
  }
  /* pie (Figma 563:505): a donut of solid fills with a 2px inner edge, the total alone in the middle,
     and a dark tooltip naming the part on hover (tap on touch); rows as in breakdown */
  function ChartPie(props) {
    var R0 = window.React, data = props.data || [], shown = useChartIn(), hv = R0.useState(null), pin = R0.useState(null);
    var cur = hv[0] != null ? hv[0] : pin[0];
    var on = function (i) { return {
      onPointerEnter: function (e) { if (e.pointerType !== 'touch') hv[1](i); },
      onPointerLeave: function () { hv[1](null); },
      onClick: function () { pin[1](pin[0] === i ? null : i); } }; };
    /* like breakdown: the chosen part stays, the others dim; plus the tooltip */
    var dim = function (i) { return cur != null && cur !== i ? ' is-dim' : ''; };
    var sum = data.reduce(function (a, d) { return a + (+d.value || 0); }, 0) || 1;
    var total = props.total != null ? props.total : data.reduce(function (a, d) { return a + (+d.value || 0); }, 0);
    var R = 60, r = 38, C = 70, gap = data.length > 1 ? 0.035 : 0, a0 = -Math.PI / 2;
    var P = function (rad, ang) { return [C + rad * Math.cos(ang), C + rad * Math.sin(ang)]; };
    var arc = function (s, e) {
      var p = function (rad, ang) { var q = P(rad, ang); return q[0].toFixed(2) + ' ' + q[1].toFixed(2); };
      var big = e - s > Math.PI ? 1 : 0;
      return 'M' + p(R, s) + 'A' + R + ' ' + R + ' 0 ' + big + ' 1 ' + p(R, e) + 'L' + p(r, e) + 'A' + r + ' ' + r + ' 0 ' + big + ' 0 ' + p(r, s) + 'Z';
    };
    var uid = R0.useMemo(function () { idSeq += 1; return 'pg-pie-' + idSeq; }, []);
    var mids = [];
    var at = a0, segs = data.map(function (d, i) {
      var span = (d.value / sum) * Math.PI * 2, s = at + gap / 2, e = at + span - gap / 2; at += span;
      mids[i] = P(R, (s + e) / 2);
      if (!(e > s)) return null;
      var t = chartTone(d, i), dd = arc(s, e);
      return h('g', Object.assign({ key: d.label, 'data-part': i, className: 'pg-chart__sl' + dim(i) }, on(i)),
        h('clipPath', { id: uid + '-' + i }, h('path', { d: dd })),
        h('path', { d: dd, fill: t.fill, stroke: t.edge, strokeWidth: 2, clipPath: 'url(#' + uid + '-' + i + ')', className: 'pg-chart__slice' }));
    });
    var tip = cur != null && data[cur] && mids[cur] ? mids[cur] : null;
    return h(R0.Fragment, null,
      h('div', { className: 'pg-chart__pie' },
        h('svg', { width: 140, height: 140, viewBox: '0 0 140 140', role: 'img', 'aria-label': (props.totalLabel ? props.totalLabel + ' ' + total + ': ' : '') + data.map(function (d) { return d.label + ' ' + d.value; }).join(', '), className: shown ? 'is-in' : '' },
          h('g', { className: 'pg-chart__pie-g' }, segs)),
        h('div', { className: 'pg-chart__pie-mid' },
          h('p', { className: 'pg-chart__pie-big' }, props.format ? props.format(total) : total)),
        tip ? h('div', { className: 'pg-chart__tip', role: 'tooltip', style: { left: tip[0], top: tip[1] } }, data[cur].label) : null),
      h('ul', { className: 'pg-chart__rows' }, data.map(function (d, i) {
        return h('li', Object.assign({ key: d.label, 'data-part': i, className: 'pg-chart__row' + dim(i) }, on(i)),
          h('span', { className: 'pg-chart__key' }, h(ChartKey, { tone: chartTone(d, i), size: 12 }), d.label),
          h('span', { className: 'pg-chart__val' }, props.format ? props.format(d.value) : d.value));
      })));
  }
  /* line and bar share the plot: y labels and dashed rules on the left, day labels under it,
     a dashed marker on the highlighted column with a value pill; hover or focus moves it */
  function ChartPlot(props) {
    var R = window.React, kind = props.kind;
    var labels = props.labels || [], series = props.series || [], n = labels.length;
    var all = []; series.forEach(function (s) { (s.values || []).forEach(function (v) { all.push(+v || 0); }); });
    var max = props.max || niceMax(Math.max.apply(null, all.concat([0])));
    var ticks = props.ticks || 5, W = 312, H = 176, top = 8, bottom = 148, x0 = 22, x1 = 310;
    var px0 = 36, px1 = 296;
    var X = function (i) { return n <= 1 ? (px0 + px1) / 2 : px0 + ((px1 - px0) * i) / (n - 1); };
    var Y = function (v) { return bottom - ((bottom - top) * Math.min(v, max)) / max; };
    var dflt = props.highlight != null ? props.highlight : n - 1;
    var hv = R.useState(null), hi = hv[0] != null ? hv[0] : dflt;
    var shown = useChartIn();
    var hatchId = R.useMemo(function () { idSeq += 1; return 'pg-hatch-' + idSeq; }, []);
    var focus = props.focusSeries != null ? props.focusSeries : series.length - 1;
    var fs = series[focus] || series[0] || { values: [] };
    var fv = (fs.values || [])[hi];
    var pillText = props.pillLabel ? props.pillLabel(hi) : labels[hi];
    var grid = [];
    for (var t = 0; t <= ticks; t++) {
      var v = (max / ticks) * t, y = Y(v);
      grid.push(h('line', { key: 'g' + t, x1: x0, x2: x1, y1: y + 0.5, y2: y + 0.5, className: 'pg-chart__rule' }));
      grid.push(h('text', { key: 't' + t, x: 16, y: y + 4, textAnchor: 'end', className: 'pg-chart__tick' }, props.formatTick ? props.formatTick(v) : +v.toFixed(2)));
    }
    var xs = labels.map(function (l, i) { return h('text', { key: 'x' + i, x: X(i), y: 170, textAnchor: 'middle', className: cx('pg-chart__tick', i === hi && 'is-on') }, l); });
    var marks;
    if (kind === 'bar') {
      var k = series.length || 1, bw = 8, bg = 2, gw = k * bw + (k - 1) * bg;
      marks = series.map(function (s, si) {
        var tn = chartTone(s, si);
        return h('g', { key: s.name || si }, (s.values || []).map(function (v, i) {
          var x = X(i) - gw / 2 + si * (bw + bg), y = Y(+v || 0), hgt = Math.max(0, bottom - y);
          var geo = { x: x + 0.5, y: shown ? y + 0.5 : bottom, width: bw - 1, height: shown ? Math.max(0, hgt - 0.5) : 0, rx: (bw - 1) / 2, style: { transitionDelay: i * 40 + 'ms' } };
          return h('g', { key: i, className: cx('pg-chart__barg', i !== hi && hv[0] != null && 'is-dim') },
            h('rect', Object.assign({ fill: tn.fill, stroke: tn.edge, strokeWidth: 1, className: 'pg-chart__bar' }, geo)),
            h('rect', Object.assign({ fill: 'url(#' + hatchId + ')', className: 'pg-chart__bar', style: Object.assign({ pointerEvents: 'none' }, geo.style) }, { x: geo.x, y: geo.y, width: geo.width, height: geo.height, rx: geo.rx })));
        }));
      });
    } else {
      marks = series.map(function (s, si) {
        var tn = chartTone(s, si);
        var d = (s.values || []).map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(2) + ' ' + Y(+v || 0).toFixed(2); }).join('');
        return h('path', { key: s.name || si, d: d, fill: 'none', stroke: tn.fill, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1, className: cx('pg-chart__line', shown && 'is-in'), style: { transitionDelay: si * 120 + 'ms' } });
      });
    }
    var hx = X(hi), hy = fv != null ? Y(+fv || 0) : top, ftone = chartTone(fs, focus);
    var pillW = 16 + (String(pillText).length * 6.2) + 8 + String(fv).length * 7;
    var pillX = hx - 14 - pillW < 0 ? hx + 14 : hx - 14 - pillW, pillY = Math.max(0, hy - 12);
    var cols = labels.map(function (l, i) {
      var cw = n > 1 ? (px1 - px0) / (n - 1) : px1 - px0;
      return h('rect', { key: 'c' + i, x: X(i) - cw / 2, y: 0, width: cw, height: H, fill: 'transparent', className: 'pg-chart__col',
        onPointerEnter: function () { hv[1](i); }, onPointerLeave: function () { hv[1](null); } });
    });
    return h('div', { className: 'pg-chart__plot', style: { position: 'relative' } },
      h('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, className: 'pg-chart__svg', role: 'img',
        'aria-label': series.map(function (s) { return s.name + ': ' + labels.map(function (l, i) { return l + ' ' + (s.values || [])[i]; }).join(', '); }).join('. ') },
        h('defs', null, h('pattern', { id: hatchId, width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(30)' }, h('rect', { width: 2.4, height: 6, fill: 'rgba(255,255,255,.3)' }))),
        grid, xs,
        h('line', { x1: hx + 0.5, x2: hx + 0.5, y1: top, y2: bottom + 1, className: 'pg-chart__mark' }),
        marks,
        kind !== 'bar' && fv != null ? h('g', { className: 'pg-chart__point' },
          h('circle', { cx: hx, cy: hy, r: 10, fill: ftone.halo }),
          h('circle', { cx: hx, cy: hy, r: 4.5, fill: 'var(--color-bg-default)', stroke: ftone.edge, strokeWidth: 3 })) : null,
        cols),
      fv != null ? h('div', { className: 'pg-chart__pill', 'aria-live': 'polite', style: { left: (pillX / W) * 100 + '%', top: (pillY / H) * 100 + '%' } },
        h('span', null, pillText), h('b', null, props.format ? props.format(fv) : fv)) : null);
  }
  function Chart(props) {
    var type = props.type || 'breakdown';
    var legend = (type === 'line' || type === 'bar') && props.legend !== false && (props.series || []).length > 0;
    var body = type === 'line' || type === 'bar' ? h(ChartPlot, Object.assign({}, props, { kind: type }))
      : type === 'pie' ? h(ChartPie, props) : h(ChartBreakdown, props);
    return h('section', { className: cx('pg-chart', 'pg-chart--' + type, props.className), style: props.width ? { width: props.width } : null, 'aria-label': props.title || undefined },
      props.title ? h('header', { className: 'pg-chart__title' }, h('h3', null, props.title), props.action || null) : null,
      h('div', { className: 'pg-chart__body' }, body,
        legend ? h('ul', { className: 'pg-chart__legend' }, props.series.map(function (s, i) {
          return h('li', { key: s.name || i }, h(ChartKey, { tone: chartTone(s, i), size: 8 }), s.name);
        })) : null));
  }

  window.SimpleDS = { Button: Button, IconButton: IconButton, Link: Link, StatusPill: StatusPill, Input: Input, Textarea: Textarea, Dropdown: Dropdown, Combobox: Combobox, DatePicker: DatePicker, TimePicker: TimePicker, ColorPicker: ColorPicker, Slider: Slider, Stepper: Stepper, Rating: Rating, EditableText: EditableText, FileUpload: FileUpload, FileMark: FileMark, Chip: Chip, Tabs: Tabs, Checkbox: Checkbox, Radio: Radio, RadioGroup: RadioGroup, Switch: Switch, Banner: Banner, Alert: Banner, AlertMark: AlertMark, Toast: Toast, Toaster: Toaster, toast: toast, Tooltip: Tooltip, Skeleton: Skeleton, Spinner: Spinner, Modal: Modal, Card: Card, Avatar: Avatar, AvatarGroup: AvatarGroup, Table: Table, Pagination: Pagination, Sidebar: Sidebar, SidebarSection: SidebarSection, SidebarItem: SidebarItem, Breadcrumb: Breadcrumb, Accordion: Accordion, AccordionItem: AccordionItem, Popover: Popover, Menu: Menu, Badge: Badge, ProgressBar: ProgressBar, Divider: Divider, EmptyState: EmptyState, Drawer: Drawer, Composer: Composer, MessageActions: MessageActions, ConversationHeader: ConversationHeader, ThoughtProcess: ThoughtProcess, ThinkingState: ThinkingState, ToolCall: ToolCall, ApprovalRequest: ApprovalRequest, DraftMessage: DraftMessage, StreamingMessage: StreamingMessage, AgentRunTimeline: AgentRunTimeline, AgentHandoff: AgentHandoff, ContextMeter: ContextMeter, ModelPicker: ModelPicker, AgentInbox: AgentInbox, AgentBadge: AgentBadge, ThinkingMark: ThinkingMark, RollingNumber: RollingNumber, Chart: Chart, Icons: Icons };
  /* older name, kept so existing code keeps working */
  window.PlaygroundDS = window.SimpleDS;
})();
