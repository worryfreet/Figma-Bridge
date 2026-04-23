function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderPrototypeSidebar(container, graph, selectedScreenId) {
  if (!container) return;
  const screens = Array.isArray(graph && graph.screens) ? graph.screens : [];
  const edges = Array.isArray(graph && graph.edges) ? graph.edges : [];
  const unresolved = edges.filter((edge) => edge && edge.needsReview).length;

  if (!screens.length) {
    container.innerHTML = '<div class="empty">No prototype graph</div>';
    return;
  }

  container.innerHTML = `
    <div class="prototype-summary">
      <div class="summary-item">待确认边：${unresolved}</div>
      <div class="summary-item">Screen 数：${screens.length}</div>
    </div>
    <ul class="prototype-screen-list">
      ${screens.map((screen) => `
        <li class="prototype-screen-item ${screen.id === selectedScreenId ? 'is-selected' : ''}" data-screen-id="${esc(screen.id)}">
          <strong>${esc(screen.name)}</strong>
          <span>${esc(screen.pageName || '')}</span>
        </li>
      `).join('')}
    </ul>
  `;
}

export function renderPrototypeInspector(container, graph, selectedScreenId, selectedEdgeId) {
  if (!container) return;
  const screens = Array.isArray(graph && graph.screens) ? graph.screens : [];
  const edges = Array.isArray(graph && graph.edges)
    ? graph.edges.filter((edge) => edge && edge.fromScreenId === selectedScreenId)
    : [];

  if (!selectedScreenId) {
    container.innerHTML = '<div class="empty">Select a screen</div>';
    return;
  }

  const activeEdge = edges.find((edge) => edge.id === selectedEdgeId) || edges[0] || null;
  const selectedScreen = screens.find((screen) => screen.id === selectedScreenId) || null;

  container.innerHTML = `
    <div class="prototype-inspector-body">
      <div class="prototype-edge-list">
        ${edges.map((edge) => `
          <button class="prototype-edge-item ${edge.id === (activeEdge && activeEdge.id) ? 'is-selected' : ''}" data-edge-id="${esc(edge.id)}">
            <span>${esc(edge.triggerNodeId)}</span>
            <span>${esc(edge.toScreenId)}</span>
            <span>${edge.needsReview ? '待确认' : '已确认'}</span>
          </button>
        `).join('')}
      </div>
      ${activeEdge
        ? renderPrototypeEdgeEditor(activeEdge, screens)
        : renderPrototypeCreateEdge(selectedScreen, screens)}
    </div>
  `;
}

function renderPrototypeEdgeEditor(edge, screens) {
  return `
    <section class="proto-editor">
      <h3>关系编辑</h3>
      <label>目标 Screen</label>
      <select id="proto-target-screen">
        ${screens.map((screen) => `<option value="${esc(screen.id)}" ${screen.id === edge.toScreenId ? 'selected' : ''}>${esc(screen.name)}</option>`).join('')}
      </select>
      <label>过渡类型</label>
      <select id="proto-transition-type">
        ${['instant', 'dissolve', 'slide-left', 'slide-right', 'slide-up', 'slide-down'].map((type) => `<option value="${type}" ${type === edge.transition.type ? 'selected' : ''}>${type}</option>`).join('')}
      </select>
      <button data-action="confirm-edge" data-edge-id="${esc(edge.id)}">确认关系</button>
    </section>
  `;
}

function renderPrototypeCreateEdge(screen, screens) {
  if (!screen) return '<div class="empty">Select a screen</div>';
  return `
    <section class="proto-editor">
      <h3>新建关系</h3>
      <label>源 Screen</label>
      <div class="proto-readonly">${esc(screen.name)}</div>
      <label>目标 Screen</label>
      <select id="proto-target-screen">
        ${screens
          .filter((item) => item.id !== screen.id)
          .map((item) => `<option value="${esc(item.id)}">${esc(item.name)}</option>`)
          .join('')}
      </select>
      <label>过渡类型</label>
      <select id="proto-transition-type">
        ${['instant', 'dissolve', 'slide-left', 'slide-right', 'slide-up', 'slide-down']
          .map((type) => `<option value="${type}">${type}</option>`)
          .join('')}
      </select>
      <button data-action="create-edge" data-screen-id="${esc(screen.id)}">创建关系</button>
    </section>
  `;
}
