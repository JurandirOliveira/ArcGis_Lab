function renderizarServico(servico) {
  const data = servico.data;

  atualizarTexto(".info-item:nth-child(1) strong", data.mapName || data.name || "Não informado");
  atualizarTexto(".info-item:nth-child(2) strong", obterTipoServico(servico.url));
  atualizarTexto(".info-item:nth-child(3) strong", data.serviceDescription || data.description || "Não informado");
  atualizarTexto(".info-item:nth-child(4) strong", data.currentVersion || "Não informado");
  atualizarTexto(".info-item:nth-child(5) strong", data.capabilities || "Não informado");
  atualizarTexto(".info-item:nth-child(6) strong", data.maxRecordCount || "Não informado");
  atualizarTexto(".info-item:nth-child(7) strong", formatarSpatialReference(data.spatialReference));
  atualizarTexto(".info-item:nth-child(8) strong", "Disponível");

  renderizarResumo(data);
  renderizarCamadas(data.layers || []);
  renderizarJson(data);
}

function renderizarResumo(data) {
  const summaryCards = document.querySelectorAll(".summary-card strong");

  summaryCards[0].textContent = data.layers ? data.layers.length : 0;
  summaryCards[1].textContent = "-";
  summaryCards[2].textContent = "-";
  summaryCards[3].textContent = formatarSpatialReference(data.spatialReference);
}

function renderizarCamadas(layers) {
  const layerList = document.querySelector(".layer-list");

  if (!layers.length) {
    layerList.innerHTML = `<p class="empty-state">Nenhuma camada encontrada.</p>`;
    return;
  }

  layerList.innerHTML = layers.map(function (layer, index) {
    return `
      <button class="layer-item ${index === 0 ? "active" : ""}">
        <span class="layer-id">${layer.id}</span>
        <strong>${layer.name}</strong>
        <small>${layer.type || "Layer"}</small>
        <span class="visible">Disponível</span>
      </button>
    `;
  }).join("");

  document.querySelector(".footer-note").textContent = `Total de Camadas: ${layers.length}`;
}

function renderizarJson(data) {
  const code = document.querySelector(".json-card pre code");
  code.textContent = JSON.stringify(data, null, 2);
}

function atualizarTexto(selector, valor) {
  const element = document.querySelector(selector);

  if (element) {
    element.textContent = valor;
  }
}

function obterTipoServico(url) {
  if (url.includes("FeatureServer")) return "FeatureServer";
  if (url.includes("MapServer")) return "MapServer";
  if (url.includes("ImageServer")) return "ImageServer";

  return "Serviço ArcGIS";
}

function formatarSpatialReference(spatialReference) {
  if (!spatialReference) return "Não informado";

  const wkid = spatialReference.wkid || "-";
  const latestWkid = spatialReference.latestWkid || wkid;

  return `${wkid} / ${latestWkid}`;
}

function exibirErro(mensagem) {
  alert(mensagem);
}