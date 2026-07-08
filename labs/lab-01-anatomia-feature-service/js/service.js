async function carregarServico(url) {
  const urlNormalizada = normalizarUrlServico(url);

  const response = await fetch(`${urlNormalizada}?f=pjson`);

  if (!response.ok) {
    throw new Error("Não foi possível carregar o serviço.");
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error.message || "Erro retornado pelo serviço ArcGIS.");
  }

  return {
    url: urlNormalizada,
    data
  };
}

async function carregarLayer(serviceUrl, layerId) {
  const urlNormalizada = normalizarUrlServico(serviceUrl);

  const response = await fetch(`${urlNormalizada}/${layerId}?f=pjson`);

  if (!response.ok) {
    throw new Error("Não foi possível carregar a camada.");
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error.message || "Erro retornado pela camada.");
  }

  return data;
}

async function executarQuery(
  serviceUrl,
  layerId,
  where = "1=1",
  outFields = "*",
  returnGeometry = true
) {

  const urlNormalizada = normalizarUrlServico(serviceUrl);

  const params = new URLSearchParams({
    where,
    outFields,
    returnGeometry,
    f: "pjson"
  });

  const response = await fetch(
    `${urlNormalizada}/${layerId}/query?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Erro ao executar query.");
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error.message || "Erro retornado pela query.");
  }

  return data;
}

function normalizarUrlServico(url) {
  return url
    .trim()
    .replace(/\?f=pjson$/i, "")
    .replace(/\/$/, "");
}