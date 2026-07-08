const appState = {
  servico: null,
  layerSelecionada: null
};

document.addEventListener("DOMContentLoaded", function () {

  const loadButton = document.getElementById("loadServiceBtn");
  const serviceInput = document.getElementById("serviceUrl");

  configurarNavegacao();
  configurarQuery();
  configurarJson();

  loadButton.addEventListener("click", async function () {

    try {

      loadButton.textContent = "Carregando...";
      loadButton.disabled = true;

      const servico = await carregarServico(serviceInput.value);

      appState.servico = servico;
      appState.layerSelecionada = null;

      renderizarServico(servico);

    } catch (error) {

      console.error(error);
      exibirErro("Erro ao carregar serviço.");

    } finally {

      loadButton.textContent = "▶ Carregar Serviço";
      loadButton.disabled = false;

    }
  });

});

function configurarNavegacao() {

  document.querySelectorAll(".menu-item").forEach(function(button){

    button.addEventListener("click", async function(){

      const view = button.dataset.view;

      document.querySelectorAll(".menu-item")
        .forEach(item => item.classList.remove("active"));

      button.classList.add("active");

      document.querySelectorAll(".view")
        .forEach(v => v.classList.remove("active"));

      document
        .getElementById(`view-${view}`)
        .classList.add("active");

      if (
        (view === "layers" || view === "fields")
        && appState.servico
      ) {
        await carregarPrimeiraLayer();
      }

    });

  });

}

async function carregarPrimeiraLayer() {

  const layers = appState.servico.data.layers || [];

  if (!layers.length) return;

  const layer = await carregarLayer(
    appState.servico.url,
    layers[0].id
  );

  appState.layerSelecionada = layer;

  renderizarPaginaCamadas(
    appState.servico,
    layer
  );

  renderizarPaginaFields(layer);

  const resultado = await executarQuery(
    appState.servico.url,
    layer.id,
    "1=1",
    "*",
    true
  );

  renderizarPaginaFeatures(
    layer,
    resultado
  );
}

function configurarQuery(){

  document.addEventListener("click", async function(event){

    if(event.target.id !== "executarQueryBtn") return;

    if(!appState.servico){
      exibirErro("Carregue um serviço primeiro.");
      return;
    }

    try{

      const where = document.getElementById("queryWhere").value;
      const outFields = document.getElementById("queryFields").value;
      const returnGeometry =
        document.getElementById("queryGeometry").checked;

      const resultado = await executarQuery(
        appState.servico.url,
        0,
        where,
        outFields,
        returnGeometry
      );

      renderizarResultadoQuery(resultado);

    }catch(error){

      console.error(error);
      exibirErro(error.message);

    }

  });

}

function configurarJson(){

  document.addEventListener("click", async function(event){

    if(event.target.id !== "copiarJsonBtn") return;

    const json =
      document.getElementById("jsonViewer").textContent;

    await navigator.clipboard.writeText(json);

    event.target.textContent = "Copiado!";

    setTimeout(() => {
      event.target.textContent = "Copiar JSON";
    }, 2000);

  });

}