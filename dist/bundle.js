/* @ds-bundle: {"format":4,"namespace":"Graphite","components":[{"name":"AppShell"},{"name":"Page"},{"name":"Reader"},{"name":"SplitView"},{"name":"Grid"},{"name":"Stack"},{"name":"Inline"},{"name":"Surface"},{"name":"Text"},{"name":"Divider"},{"name":"Icon"},{"name":"Button"},{"name":"IconButton"},{"name":"TextField"},{"name":"Textarea"},{"name":"Select"},{"name":"Checkbox"},{"name":"Switch"},{"name":"SegmentedControl"},{"name":"Badge"},{"name":"Banner"},{"name":"Skeleton"},{"name":"EmptyState"},{"name":"Toast"},{"name":"Card"},{"name":"Stat"},{"name":"Sparkline"},{"name":"DataTable"},{"name":"List"},{"name":"Tabs"},{"name":"Menu"},{"name":"Tooltip"},{"name":"Dialog"},{"name":"Drawer"},{"name":"ApprovalBar"},{"name":"Avatar"},{"name":"ScheduleGrid"},{"name":"ChartFrame"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef, useId = React.useId;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  var SP = function (n) { return n == null ? undefined : 'var(--space-' + n + ')'; };

  /* ---------- Icon ---------- */
  var PATHS = {
    check: 'M4 12.5l5 5L20 6.5', x: 'M6 6l12 12M18 6L6 18', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14',
    chevronDown: 'M6 9l6 6 6-6', chevronUp: 'M6 15l6-6 6 6', chevronRight: 'M9 6l6 6-6 6', chevronLeft: 'M15 6l-6 6 6 6',
    search: 'M11 5a6 6 0 100 12 6 6 0 000-12zM20 20l-4.5-4.5', alert: 'M12 4l9 16H3zM12 10v4M12 17h.01',
    info: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v5M12 8h.01', clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
    calendar: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4', user: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 20c0-4 4-6 8-6s8 2 8 6',
    users: 'M9 5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM2.5 19c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5M16 6a3 3 0 010 6M18 14c2 .5 3.5 2 3.5 5',
    mail: 'M3 6h18v12H3zM3 7l9 7 9-7', edit: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3', trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',
    filter: 'M4 5h16l-6 7v7l-4-2v-5z', arrowUp: 'M12 19V5M6 11l6-6 6 6', arrowDown: 'M12 5v14M6 13l6 6 6-6',
    more: 'M5 12h.01M12 12h.01M19 12h.01', menu: 'M4 7h16M4 12h16M4 17h16', download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
    external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6', refresh: 'M20 11a8 8 0 10-2 6M20 5v6h-6', sort: 'M8 9l4-4 4 4M8 15l4 4 4-4',
    send: 'M4 12l16-8-6 16-3-7z', home: 'M4 11l8-7 8 7v9H4zM10 20v-6h4v6', chart: 'M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3',
    file: 'M6 3h8l4 4v14H6zM14 3v4h4', settings: 'M12 9a3 3 0 100 6 3 3 0 000-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1',
    wallet: 'M4 7h15v13H4zM4 7l12-3v3M15 13.5h.01', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z'
  };
  function Icon(p) {
    var s = p.size || 16;
    return h('svg', { width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': p.label ? undefined : true, role: p.label ? 'img' : undefined, 'aria-label': p.label, style: { flex: 'none' } }, h('path', { d: PATHS[p.name] || PATHS.info }));
  }
  Icon.names = Object.keys(PATHS);

  /* ---------- Layout ---------- */
  function Stack(p) {
    var T = p.as || 'div';
    return h(T, { className: cx('g-stack', p.className), style: Object.assign({ gap: SP(p.gap == null ? 4 : p.gap), alignItems: p.align, justifyContent: p.justify }, p.style) }, p.children);
  }
  function Inline(p) {
    var T = p.as || 'div';
    return h(T, { className: cx('g-inline', p.className), style: Object.assign({ gap: SP(p.gap == null ? 3 : p.gap), alignItems: p.align || 'center', justifyContent: p.justify, flexWrap: p.wrap ? 'wrap' : undefined }, p.style) }, p.children);
  }
  function Surface(p) {
    var T = p.as || 'div';
    var level = p.level || 'surface';
    return h(T, { className: cx('g-surface', 'g-s-' + level, p.bordered && 'g-bordered', p.className), style: Object.assign({ padding: SP(p.padding == null ? 4 : p.padding), borderRadius: 'var(--radius-' + (p.radius || 'md') + ')' }, p.style) }, p.children);
  }
  function Text(p) {
    var v = p.variant || 'body';
    var T = p.as || ({ display: 'h1', title: 'h2', heading: 'h3' }[v] || 'span');
    return h(T, { className: cx('g-text', 'g-t-' + v, 'g-tone-' + (p.tone || 'ink'), p.truncate && 'g-trunc', p.className), style: p.align ? { textAlign: p.align } : p.style, id: p.id }, p.children);
  }
  function Divider(p) {
    return h('hr', { className: cx('g-divider', p.vertical ? 'g-divider-v' : 'g-divider-h'), role: 'separator' });
  }

  /* ---------- Buttons ---------- */
  function Button(p) {
    var variant = p.variant || 'secondary';
    return h('button', { type: p.type || 'button', className: cx('g-btn', 'g-btn--' + variant, p.size && 'g-btn--' + p.size, p.full && 'g-btn--full', p.className), disabled: p.disabled || p.loading, onClick: p.onClick, 'aria-busy': p.loading || undefined, title: p.title },
      p.loading ? h('span', { className: 'g-spin', 'aria-hidden': true }) : (p.icon && h(Icon, { name: p.icon })),
      p.children, p.iconRight && h(Icon, { name: p.iconRight }));
  }
  function IconButton(p) {
    return h('button', { type: 'button', className: cx('g-btn', 'g-iconbtn', 'g-btn--' + (p.variant || 'ghost'), p.size && 'g-btn--' + p.size), 'aria-label': p.label, title: p.label, disabled: p.disabled, onClick: p.onClick }, h(Icon, { name: p.icon }));
  }

  /* ---------- Forms ---------- */
  function Field(p) {
    var id = p.id || useId();
    var descId = id + '-d';
    var child = React.isValidElement(p.children) ? React.cloneElement(p.children, { id: id, 'aria-describedby': (p.error || p.hint) ? descId : undefined, 'aria-invalid': p.error ? true : undefined }) : p.children;
    return h('div', { className: 'g-field' },
      p.label && h('label', { htmlFor: id }, p.label, p.optional && h('span', { className: 'g-hint', style: { fontWeight: 400 } }, ' (optional)')),
      child,
      p.error ? h('div', { className: 'g-err', id: descId }, h(Icon, { name: 'alert', size: 12 }), p.error) : (p.hint && h('div', { className: 'g-hint', id: descId }, p.hint)));
  }
  function TextField(p) {
    var label = p.label, hint = p.hint, error = p.error, icon = p.icon, optional = p.optional;
    var rest = Object.assign({}, p); ['label', 'hint', 'error', 'icon', 'optional'].forEach(function (k) { delete rest[k]; });
    var input = h('div', { className: 'g-inwrap' }, icon && h('span', { className: 'g-lead' }, h(Icon, { name: icon })), h('input', Object.assign({ className: cx('g-input', icon && 'g-haslead'), type: 'text' }, rest)));
    return h(Field, { label: label, hint: hint, error: error, optional: optional }, input);
  }
  function Textarea(p) {
    var rest = Object.assign({}, p); ['label', 'hint', 'error', 'optional'].forEach(function (k) { delete rest[k]; });
    return h(Field, { label: p.label, hint: p.hint, error: p.error, optional: p.optional }, h('textarea', Object.assign({ className: 'g-input' }, rest)));
  }
  function Select(p) {
    var rest = Object.assign({}, p); ['label', 'hint', 'error', 'options', 'optional', 'children'].forEach(function (k) { delete rest[k]; });
    var sel = h('div', { className: 'g-inwrap' }, h('select', Object.assign({ className: 'g-input' }, rest), (p.options || []).map(function (o) { return h('option', { key: o.value, value: o.value }, o.label); })), h('span', { className: 'g-trail' }, h(Icon, { name: 'chevronDown' })));
    return h(Field, { label: p.label, hint: p.hint, error: p.error, optional: p.optional }, sel);
  }
  function Checkbox(p) {
    return h('label', { className: 'g-check' }, h('input', { type: 'checkbox', checked: p.checked, defaultChecked: p.defaultChecked, disabled: p.disabled, onChange: p.onChange ? function (e) { p.onChange(e.target.checked); } : undefined }), h('span', { className: 'g-box' }, h(Icon, { name: 'check', size: 12 })), p.label);
  }
  function Switch(p) {
    return h('label', { className: 'g-switch' }, h('input', { type: 'checkbox', role: 'switch', checked: p.checked, defaultChecked: p.defaultChecked, disabled: p.disabled, onChange: p.onChange ? function (e) { p.onChange(e.target.checked); } : undefined }), h('span', { className: 'g-track' }), p.label);
  }
  function SegmentedControl(p) {
    return h('div', { className: cx('g-seg', p.size === 'sm' && 'g-seg--sm'), role: 'group', 'aria-label': p.label }, (p.options || []).map(function (o) {
      return h('button', { key: o.value, type: 'button', 'aria-pressed': o.value === p.value, onClick: function () { p.onChange && p.onChange(o.value); } }, o.icon && h(Icon, { name: o.icon, size: 14 }), o.label);
    }));
  }

  /* ---------- Feedback ---------- */
  var TONE_ICON = { neutral: null, brand: null, success: 'check', warning: 'clock', danger: 'alert', info: 'info' };
  function Badge(p) {
    var tone = p.tone || 'neutral';
    var ic = p.icon === undefined ? TONE_ICON[tone] : p.icon;
    return h('span', { className: cx('g-badge', 'g-badge--' + tone) }, ic ? h(Icon, { name: ic, size: 12 }) : (p.dot && h('span', { className: 'g-dot', style: { background: 'currentColor' } })), p.children);
  }
  function Banner(p) {
    var tone = p.tone || 'info';
    return h('div', { className: cx('g-banner', 'g-banner--' + tone), role: tone === 'danger' ? 'alert' : 'status' },
      h(Icon, { name: TONE_ICON[tone] || 'info', size: 18 }),
      h('div', { className: 'g-bd' }, p.title && h('div', { className: 'g-bt' }, p.title), p.children && h('div', { style: { color: 'var(--ink)' } }, p.children)),
      p.action, p.onDismiss && h(IconButton, { icon: 'x', label: 'Dismiss', size: 'sm', onClick: p.onDismiss }));
  }
  function Skeleton(p) {
    var lines = p.lines || 1;
    var out = [];
    for (var i = 0; i < lines; i++) out.push(h('div', { key: i, className: 'g-skel', style: { height: p.height || 14, width: i === lines - 1 && lines > 1 ? '60%' : (p.width || '100%') } }));
    return h('div', { className: 'g-stack', style: { gap: 8 }, 'aria-hidden': true }, out);
  }
  function EmptyState(p) {
    return h('div', { className: 'g-empty' }, h('div', { className: 'g-eic' }, h(Icon, { name: p.icon || 'file', size: 22 })), h(Text, { variant: 'heading', as: 'div' }, p.title), p.children && h('div', { style: { maxWidth: 360 } }, p.children), p.action && h('div', { style: { marginTop: 'var(--space-2)' } }, p.action));
  }
  function Toast(p) {
    var tone = p.tone || 'neutral';
    return h('div', { className: 'g-toast', role: 'status' }, tone !== 'neutral' && h('span', { className: 'g-tone-' + tone }, h(Icon, { name: TONE_ICON[tone] })), h('span', { style: { flex: 1 } }, p.children), p.action, p.onDismiss && h(IconButton, { icon: 'x', label: 'Dismiss', size: 'sm', onClick: p.onDismiss }));
  }

  /* ---------- Cards, stats ---------- */
  function Card(p) {
    var T = p.onClick ? 'div' : 'section';
    return h(T, { className: cx('g-card', p.raised && 'g-card--raised', p.onClick && 'g-card--clickable', p.className), onClick: p.onClick, tabIndex: p.onClick ? 0 : undefined, style: p.style },
      (p.title || p.actions) && h('div', { className: 'g-card-h' }, h('div', { className: 'g-stack', style: { gap: 2 } }, p.title && h(Text, { variant: 'heading', as: 'h3' }, p.title), p.subtitle && h(Text, { variant: 'caption', tone: 'muted' }, p.subtitle)), p.actions && h('div', { className: 'g-inline', style: { gap: 8 } }, p.actions)),
      h('div', { className: cx('g-card-b', p.flush && 'g-card-b--flush') }, p.children),
      p.footer && h('div', { className: 'g-card-f' }, p.footer));
  }
  function Sparkline(p) {
    var d = p.data || [], w = p.width || 96, ht = p.height || 28;
    if (d.length < 2) return null;
    var min = Math.min.apply(null, d), max = Math.max.apply(null, d), r = max - min || 1;
    var pts = d.map(function (v, i) { return (i / (d.length - 1) * (w - 2) + 1).toFixed(1) + ',' + (ht - 2 - (v - min) / r * (ht - 4)).toFixed(1); }).join(' ');
    var col = { brand: 'var(--chart-1)', success: 'var(--success)', danger: 'var(--danger)', muted: 'var(--chart-5)' }[p.tone || 'brand'];
    return h('svg', { width: w, height: ht, viewBox: '0 0 ' + w + ' ' + ht, role: 'img', 'aria-label': p.label || 'Trend' }, h('polyline', { points: pts, fill: 'none', stroke: col, strokeWidth: 1.75, strokeLinejoin: 'round', strokeLinecap: 'round' }));
  }
  function Stat(p) {
    var dt = p.deltaTone || (p.delta == null ? null : (String(p.delta).trim().charAt(0) === '-' ? 'danger' : 'success'));
    var neg = p.delta != null && String(p.delta).trim().charAt(0) === '-';
    return h('div', { className: 'g-stat' },
      h(Text, { variant: 'caption', tone: 'muted' }, p.label),
      h('div', { className: 'g-inline', style: { alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 } },
        h(Text, { variant: 'figure-lg', as: 'div' }, p.value),
        p.trend && h(Sparkline, { data: p.trend, tone: dt === 'danger' ? 'danger' : 'brand' })),
      (p.delta != null || p.hint) && h('div', { className: 'g-inline', style: { gap: 8 } },
        p.delta != null && h('span', { className: cx('g-delta', 'g-tone-' + dt) }, h(Icon, { name: neg ? 'arrowDown' : 'arrowUp', size: 12 }), String(p.delta).replace(/^[-+]/, '')),
        p.hint && h(Text, { variant: 'caption', tone: 'muted' }, p.hint)));
  }

  /* ---------- Data table ---------- */
  function DataTableCore(p) {
    var cols = p.columns || [], rows = p.rows || [];
    var sort = p.sort || {};
    var rk = p.rowKey || 'id';
    var clickable = !!p.onRowClick;
    if (!rows.length && p.empty) return h('div', { className: 'g-tablewrap' }, p.empty);
    return h('div', { className: 'g-tablewrap', style: p.maxHeight ? { maxHeight: p.maxHeight } : undefined },
      h('table', { className: cx('g-table', p.density === 'compact' && 'g-table--compact') },
        h('thead', null, h('tr', null, cols.map(function (c) {
          var active = sort.key === c.key;
          return h('th', { key: c.key, className: c.numeric ? 'g-num' : undefined, style: c.width ? { width: c.width } : undefined, 'aria-sort': active ? (sort.dir === 'desc' ? 'descending' : 'ascending') : undefined },
            c.sortable && p.onSort ? h('button', { onClick: function () { p.onSort({ key: c.key, dir: active && sort.dir === 'asc' ? 'desc' : 'asc' }); } }, c.header, h(Icon, { name: active ? (sort.dir === 'desc' ? 'arrowDown' : 'arrowUp') : 'sort', size: 12 })) : c.header);
        }))),
        h('tbody', null, rows.map(function (r) {
          var key = r[rk];
          return h('tr', { key: key, tabIndex: clickable ? 0 : undefined, 'aria-selected': p.selectedKey != null ? key === p.selectedKey : undefined, onClick: clickable ? function () { p.onRowClick(r); } : undefined, onKeyDown: clickable ? function (e) { if (e.key === 'Enter') p.onRowClick(r); } : undefined },
            cols.map(function (c) { return h('td', { key: c.key, className: c.numeric ? 'g-num' : undefined }, c.render ? c.render(r) : r[c.key]); }));
        })),
        p.footer && h('tfoot', null, h('tr', null, cols.map(function (c) { return h('td', { key: c.key, className: c.numeric ? 'g-num' : undefined }, p.footer[c.key]); })))));
  }

  function DataTable(p) {
    var table = h(DataTableCore, p);
    if (!p.mobileRow || !(p.rows || []).length) return table;
    var rk = p.rowKey || 'id';
    var items = p.rows.map(function (r) {
      var o = p.mobileRow(r);
      return Object.assign({ id: r[rk], selected: p.selectedKey != null ? r[rk] === p.selectedKey : undefined, onClick: p.onRowClick ? function () { p.onRowClick(r); } : undefined }, o);
    });
    return h('div', { className: 'g-rt-c' }, h('div', { className: 'g-rt-tab' }, table), h('div', { className: 'g-rt-list' }, h(List, { items: items })));
  }

  /* ---------- List ---------- */
  function ListRow(p) {
    var T = p.onClick ? 'button' : 'div';
    return h(T, { className: 'g-row', onClick: p.onClick, 'aria-selected': p.selected || undefined, type: p.onClick ? 'button' : undefined },
      p.leading, h('div', { className: 'g-rb' }, h(Text, { variant: 'body', as: 'div', truncate: true }, p.title), p.meta && h(Text, { variant: 'caption', tone: 'muted', as: 'div', truncate: true }, p.meta)), p.trailing);
  }
  function List(p) {
    return h('div', { className: 'g-list', role: 'list' }, (p.items || []).map(function (it) { return h(ListRow, Object.assign({ key: it.id }, it)); }), p.children);
  }
  List.Row = ListRow;

  /* ---------- Tabs, menu, tooltip ---------- */
  function Tabs(p) {
    return h('div', { className: 'g-tabs', role: 'tablist' }, (p.tabs || []).map(function (t) {
      return h('button', { key: t.id, role: 'tab', className: 'g-tab', 'aria-selected': t.id === p.value, onClick: function () { p.onChange && p.onChange(t.id); } }, t.label, t.count != null && h('span', { className: 'g-count' }, t.count));
    }));
  }
  function Menu(p) {
    var st = useState(false), open = st[0], setOpen = st[1];
    var ref = useRef(null);
    useEffect(function () {
      if (!open) return;
      function away(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
      function esc(e) { if (e.key === 'Escape') setOpen(false); }
      document.addEventListener('mousedown', away); document.addEventListener('keydown', esc);
      return function () { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc); };
    }, [open]);
    var trigger = p.trigger || h(IconButton, { icon: 'more', label: 'More actions' });
    return h('div', { className: 'g-menuwrap', ref: ref },
      React.cloneElement(trigger, { onClick: function () { setOpen(!open); } }),
      open && h('div', { className: cx('g-menu', p.align === 'right' && 'g-menu--right'), role: 'menu' }, (p.items || []).map(function (it) {
        return h('button', { key: it.label, role: 'menuitem', className: cx('g-menu-item', it.danger && 'g-menu-item--danger'), onClick: function () { setOpen(false); it.onSelect && it.onSelect(); } }, it.icon && h(Icon, { name: it.icon }), it.label);
      })));
  }
  function Tooltip(p) {
    return h('span', { className: 'g-tipwrap' }, p.children, h('span', { className: 'g-tip', role: 'tooltip' }, p.label));
  }

  /* ---------- Overlays ---------- */
  function useOverlay(open, onClose) {
    useEffect(function () {
      if (!open) return;
      function esc(e) { if (e.key === 'Escape') onClose && onClose(); }
      document.addEventListener('keydown', esc);
      return function () { document.removeEventListener('keydown', esc); };
    }, [open]);
  }
  function Dialog(p) {
    useOverlay(p.open, p.onClose);
    if (!p.open) return null;
    return h('div', { className: 'g-scrim', onMouseDown: function (e) { if (e.target === e.currentTarget && p.onClose) p.onClose(); } },
      h('div', { className: cx('g-dialog', p.size === 'lg' && 'g-dialog--lg'), role: 'dialog', 'aria-modal': true, 'aria-label': p.title },
        h('div', { className: 'g-ov-h' }, h(Text, { variant: 'title', as: 'h2' }, p.title), h(IconButton, { icon: 'x', label: 'Close', onClick: p.onClose })),
        h('div', { className: 'g-ov-b' }, p.children),
        p.footer && h('div', { className: 'g-ov-f' }, p.footer)));
  }
  function Drawer(p) {
    useOverlay(p.open, p.onClose);
    if (!p.open) return null;
    return h('div', { className: 'g-scrim', onMouseDown: function (e) { if (e.target === e.currentTarget && p.onClose) p.onClose(); } },
      h('aside', { className: cx('g-drawer', p.side === 'left' && 'g-drawer--left'), role: 'dialog', 'aria-modal': true, 'aria-label': p.title },
        h('div', { className: 'g-ov-h' }, h('div', { className: 'g-stack', style: { gap: 2 } }, h(Text, { variant: 'title', as: 'h2' }, p.title), p.subtitle && h(Text, { variant: 'caption', tone: 'muted' }, p.subtitle)), h(IconButton, { icon: 'x', label: 'Close', onClick: p.onClose })),
        h('div', { className: 'g-ov-b' }, p.children),
        p.footer && h('div', { className: 'g-ov-f' }, p.footer)));
  }

  /* ---------- Workflow ---------- */
  function ApprovalBar(p) {
    return h('div', { className: cx('g-approval', p.sticky && 'g-approval--sticky'), role: 'group', 'aria-label': 'Review decision' },
      h('div', { className: 'g-ab' }, h(Text, { variant: 'body', as: 'div' }, p.title || 'Waiting for your approval'), p.meta && h(Text, { variant: 'caption', tone: 'muted', as: 'div' }, p.meta)),
      h('div', { className: 'g-inline', style: { gap: 8 } },
        p.onReject && h(Button, { variant: 'danger', onClick: p.onReject, disabled: p.busy }, p.rejectLabel || 'Reject'),
        p.onEdit && h(Button, { variant: 'secondary', icon: 'edit', onClick: p.onEdit, disabled: p.busy }, p.editLabel || 'Edit'),
        h(Button, { variant: 'primary', icon: 'check', onClick: p.onApprove, loading: p.busy }, p.approveLabel || 'Approve')));
  }
  function Avatar(p) {
    var s = p.size || 32;
    var parts = String(p.name || '?').trim().split(/\s+/);
    var ini = (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
    return h('span', { className: 'g-avatar', style: { width: s, height: s, fontSize: Math.round(s * 0.38) }, title: p.name, role: 'img', 'aria-label': p.name }, ini);
  }

  /* ---------- Schedule grid ---------- */
  var STATES = { available: { label: 'Available', icon: 'check' }, off: { label: 'Off' }, sick: { label: 'Sick', icon: 'alert' }, needs: { label: 'Needs cover', icon: 'clock' }, booked: { label: 'Booked', icon: 'calendar' } };
  function ScheduleGrid(p) {
    var cells = p.cells || {};
    var used = {};
    var table = h('table', null,
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, p.rowLabel || ''), (p.columns || []).map(function (c) { return h('th', { key: c.id, scope: 'col' }, c.label, c.sub && h('div', { style: { fontWeight: 400 } }, c.sub)); }))),
      h('tbody', null, (p.rows || []).map(function (r) {
        return h('tr', { key: r.id }, h('td', null, h('div', { className: 'g-inline', style: { gap: 8 } }, h(Avatar, { name: r.label, size: 24 }), h('div', { className: 'g-stack', style: { gap: 0 } }, h(Text, { variant: 'body' }, r.label), r.sub && h(Text, { variant: 'caption', tone: 'muted' }, r.sub)))),
          (p.columns || []).map(function (c) {
            var cell = (cells[r.id] || {})[c.id] || { state: 'off' };
            var st = STATES[cell.state] || STATES.off;
            used[cell.state] = true;
            var inner = [st.icon && h(Icon, { key: 'i', name: st.icon, size: 12 }), cell.label || st.label];
            var T = p.onCellClick ? 'button' : 'div';
            return h('td', { key: c.id }, h(T, { className: cx('g-cell', 'g-cell--' + (cell.state || 'off')), onClick: p.onCellClick ? function () { p.onCellClick(r, c, cell); } : undefined, type: p.onCellClick ? 'button' : undefined, 'aria-label': r.label + ', ' + c.label + ': ' + (cell.label || st.label) }, inner));
          }));
      })));
    return h('div', { className: 'g-stack', style: { gap: 12 } }, h('div', { className: 'g-sched' }, table),
      p.legend !== false && h('div', { className: 'g-legend' }, Object.keys(STATES).filter(function (k) { return used[k]; }).map(function (k) { return h('span', { key: k, className: 'g-inline', style: { gap: 6 } }, h('span', { className: 'g-dot', style: { background: { available: 'var(--success)', off: 'var(--border-control)', sick: 'var(--danger)', needs: 'var(--warning)', booked: 'var(--brand)' }[k] } }), h(Text, { variant: 'caption', tone: 'muted' }, STATES[k].label)); })));
  }

  /* ---------- Chart frame ---------- */
  function ChartFrame(p) {
    return h('figure', { className: 'g-chart', style: { margin: 0 } },
      h('div', { className: 'g-chart-h' }, h('div', { className: 'g-stack', style: { gap: 2 } }, h(Text, { variant: 'heading', as: 'h3' }, p.title), p.subtitle && h(Text, { variant: 'caption', tone: 'muted' }, p.subtitle)),
        h('div', { className: 'g-inline', style: { gap: 8 } }, p.ranges && h(SegmentedControl, { size: 'sm', label: 'Range', options: p.ranges, value: p.range, onChange: p.onRangeChange }), p.actions)),
      h('div', { className: 'g-chart-w', style: { height: p.height || 240 } }, p.children),
      (p.legend || p.source) && h('div', { className: 'g-chart-f' },
        h('div', { className: 'g-legend' }, (p.legend || []).map(function (l, i) { return h('span', { key: l.label, className: 'g-inline', style: { gap: 6 } }, h('span', { className: 'g-dot', style: { background: 'var(--chart-' + (l.series || i + 1) + ')' } }), h(Text, { variant: 'caption', tone: 'muted' }, l.label)); })),
        p.source && h(Text, { variant: 'caption', tone: 'muted' }, p.source)));
  }


  /* ---------- Responsive layout ---------- */
  function Page(p) {
    return h('div', { className: cx('g-page', 'g-page--' + (p.width || 'default'), p.className), style: p.style }, p.children);
  }
  function Grid(p) {
    return h('div', { className: 'g-grid', style: Object.assign({ '--g-min': (p.min || 240) + 'px', gap: SP(p.gap == null ? 4 : p.gap) }, p.style) }, p.children);
  }
  function Reader(p) {
    return h('div', { className: 'g-rd-c' }, h('div', { className: 'g-reader' },
      h('article', { className: 'g-reader-article' }, p.children),
      p.aside && h('aside', { className: 'g-reader-aside', 'aria-label': p.asideLabel || 'Related' }, p.aside)));
  }
  function SplitView(p) {
    return h('div', { className: 'g-sp-c' }, h('div', { className: cx('g-split', p.showDetail && 'g-split--detail') },
      h('div', { className: 'g-split-list' }, p.list),
      h('div', { className: 'g-split-detail' }, p.onBack && h('div', { className: 'g-split-back' }, h(Button, { variant: 'ghost', icon: 'chevronLeft', onClick: p.onBack }, p.backLabel || 'Back')), p.detail || p.empty)));
  }

  /* ---------- App shell ---------- */
  function AppShell(p) {
    var w = 'g-page--' + (p.width || 'default');
    return h('div', { className: 'g-root g-shell' },
      h('nav', { className: 'g-nav', 'aria-label': 'Primary' }, h('div', { className: 'g-nav-brand' }, p.brand || 'App'),
        (p.nav || []).map(function (n) {
          return h('a', { key: n.id, href: n.href || '#', 'aria-current': n.id === p.active ? 'page' : undefined, onClick: function (e) { if (p.onNavigate) { e.preventDefault(); p.onNavigate(n.id); } } }, h(Icon, { name: n.icon || 'file', size: 18 }), n.label, n.badge != null && h('span', { className: 'g-count', style: { marginLeft: 'auto' } }, n.badge));
        }), h('div', { className: 'g-spacer' }), p.footer),
      h('main', { className: 'g-main' },
        (p.title || p.actions) && h('header', { className: 'g-top' }, h('div', { className: cx('g-page', 'g-top-in', w) }, h('div', { className: 'g-stack', style: { gap: 2 } }, h(Text, { variant: 'title', as: 'h1' }, p.title), p.subtitle && h(Text, { variant: 'caption', tone: 'muted' }, p.subtitle)), h('div', { className: 'g-inline', style: { gap: 8 } }, p.actions))),
        h('div', { className: 'g-content-out' }, h('div', { className: cx('g-page', 'g-content', w) }, p.children))));
  }

  window.Graphite = { Icon: Icon, Stack: Stack, Inline: Inline, Surface: Surface, Text: Text, Divider: Divider, Button: Button, IconButton: IconButton, Field: Field, TextField: TextField, Textarea: Textarea, Select: Select, Checkbox: Checkbox, Switch: Switch, SegmentedControl: SegmentedControl, Badge: Badge, Banner: Banner, Skeleton: Skeleton, EmptyState: EmptyState, Toast: Toast, Card: Card, Stat: Stat, Sparkline: Sparkline, DataTable: DataTable, List: List, ListRow: ListRow, Tabs: Tabs, Menu: Menu, Tooltip: Tooltip, Dialog: Dialog, Drawer: Drawer, ApprovalBar: ApprovalBar, Avatar: Avatar, ScheduleGrid: ScheduleGrid, ChartFrame: ChartFrame, AppShell: AppShell, Page: Page, Reader: Reader, SplitView: SplitView, Grid: Grid };
})();
