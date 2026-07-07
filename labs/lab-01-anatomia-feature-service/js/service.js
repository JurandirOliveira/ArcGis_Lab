async function carregarServico(url) {
  const urlNormalizada = normalizarUrlServico(url);

  const response = await fetch(`${urlNormalizada}?f=pjson`);

  if (!response.ok) {
    throw new Error("Não foi possível carregar o serviço.");
  }

  const data = await response.json();

  return {
    url: urlNormalizada,
    data
  };
}

function normalizarUrlServico(url) {
  return url.trim().replace(/\/$/, "");
}