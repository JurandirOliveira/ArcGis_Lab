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
    document.querySelector(".footer-note").textContent = "Total de Camadas: 0";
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

function renderizarPaginaCamadas(servico, layerData) {
  const layers = servico.data.layers || [];
  const container = document.getElementById("layerConceptContent");

  container.innerHTML = `
    <h4>Camadas reais do serviço carregado</h4>

    <div class="layer-real-list">
      ${layers.map(function (layer) {
        return `
          <div class="layer-real-item">
            <strong>Layer ${layer.id}</strong>
            <span>${layer.name}</span>
            <small>${layer.type || "Layer"} · ${layer.geometryType || "Geometria não informada"}</small>
          </div>
        `;
      }).join("")}
    </div>

    <h4>Detalhes da Layer 0</h4>

    <div class="details-grid">
      <div>
        <span>Nome</span>
        <strong>${layerData.name || "Não informado"}</strong>
      </div>

      <div>
        <span>ID</span>
        <strong>${layerData.id ?? "Não informado"}</strong>
      </div>

      <div>
        <span>Tipo</span>
        <strong>${layerData.type || "Não informado"}</strong>
      </div>

      <div>
        <span>Geometry Type</span>
        <strong>${layerData.geometryType || "Não informado"}</strong>
      </div>

      <div>
        <span>Object ID Field</span>
        <strong>${layerData.objectIdField || "Não informado"}</strong>
      </div>

      <div>
        <span>Display Field</span>
        <strong>${layerData.displayField || "Não informado"}</strong>
      </div>

      <div>
        <span>Capabilities</span>
        <strong>${layerData.capabilities || "Não informado"}</strong>
      </div>

      <div>
        <span>Spatial Reference</span>
        <strong>${formatarSpatialReference(layerData.spatialReference)}</strong>
      </div>
    </div>

    <h4>JSON resumido da camada</h4>

    <pre><code>${JSON.stringify({
      id: layerData.id,
      name: layerData.name,
      type: layerData.type,
      geometryType: layerData.geometryType,
      objectIdField: layerData.objectIdField,
      displayField: layerData.displayField,
      capabilities: layerData.capabilities,
      fields: layerData.fields
    }, null, 2)}</code></pre>
  `;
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


function renderizarResultadoQuery(resultado){

  const container =
    document.getElementById("queryResult");

  const quantidade =
    resultado.features
      ? resultado.features.length
      : 0;

  const primeiraFeature =
    quantidade > 0
      ? resultado.features[0]
      : null;

  container.innerHTML = `
    <h4>${quantidade} feature(s) encontrada(s)</h4>

    ${
      primeiraFeature
        ? `
          <h4>Primeira Feature</h4>

          <pre>
${JSON.stringify(primeiraFeature,null,2)}
          </pre>
        `
        : "<p>Nenhum resultado encontrado.</p>"
    }
  `;
}
function renderizarPaginaFields(layer) {

  const container = document.getElementById("fieldsContent");

  const fields = layer.fields || [];

  container.innerHTML = `
    <h4>Fields encontrados na Layer</h4>

    <table class="fields-table">
      <thead>
        <tr>
          <th>Field</th>
          <th>Alias</th>
          <th>Tipo ArcGIS</th>
          <th>Equivalente SQL</th>
          <th>Tamanho</th>
        </tr>
      </thead>

      <tbody>

        ${fields.map(field => `
          <tr>
            <td>${field.name}</td>
            <td>${field.alias || "-"}</td>
            <td>${field.type}</td>
            <td>${obterTipoSql(field.type)}</td>
            <td>${field.length || "-"}</td>
          </tr>
        `).join("")}

      </tbody>
    </table>
  `;
}

function obterTipoSql(tipoArcgis){

  const mapa = {
    esriFieldTypeOID: "INTEGER PRIMARY KEY",
    esriFieldTypeString: "VARCHAR",
    esriFieldTypeInteger: "INTEGER",
    esriFieldTypeSmallInteger: "SMALLINT",
    esriFieldTypeDouble: "DOUBLE",
    esriFieldTypeDate: "DATE",
    esriFieldTypeGUID: "UUID",
    esriFieldTypeGlobalID: "UUID"
  };

  return mapa[tipoArcgis] || "Desconhecido";
}

function renderizarPaginaFeatures(layer, resultado) {

  const container =
    document.getElementById("featuresContent");

  const quantidade =
    resultado.features
      ? resultado.features.length
      : 0;

  const primeiraFeature =
    quantidade > 0
      ? resultado.features[0]
      : null;

  if (!primeiraFeature) {

    container.innerHTML = `
      <p>Nenhuma feature encontrada.</p>
    `;

    return;
  }

  const atributosHtml =
    Object.entries(
      primeiraFeature.attributes
    )
    .map(([campo, valor]) => `
      <tr>
        <td>${campo}</td>
        <td>${valor ?? "-"}</td>
      </tr>
    `)
    .join("");

  const geometria =
    JSON.stringify(
      primeiraFeature.geometry,
      null,
      2
    );

  container.innerHTML = `
    <div class="feature-summary">

      <div class="summary-card">
        <strong>${quantidade}</strong>
        <span>Features encontradas</span>
      </div>

      <div class="summary-card">
        <strong>${layer.geometryType}</strong>
        <span>Geometry Type</span>
      </div>

      <div class="summary-card">
        <strong>${layer.objectIdField}</strong>
        <span>Object ID Field</span>
      </div>

      <div class="summary-card">
        <strong>${layer.displayField || "-"}</strong>
        <span>Display Field</span>
      </div>

    </div>

    <h4>Primeira Feature retornada</h4>

    <table class="fields-table">
      <thead>
        <tr>
          <th>Campo</th>
          <th>Valor</th>
        </tr>
      </thead>

      <tbody>
        ${atributosHtml}
      </tbody>
    </table>

    <h4>Geometry</h4>

    <pre>${geometria}</pre>
  `;
}

function renderizarPaginaJson(servico){

  const json =
    JSON.stringify(
      servico.data,
      null,
      2
    );

  document.getElementById(
    "jsonViewer"
  ).textContent = json;

  document.getElementById(
    "jsonServiceType"
  ).textContent = obterTipoServico(
    servico.url
  );

  document.getElementById(
    "jsonSize"
  ).textContent =
    `${json.length.toLocaleString()} caracteres`;

}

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
  renderizarPaginaJson(servico);
}