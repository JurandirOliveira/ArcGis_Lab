document.addEventListener("DOMContentLoaded", function () {
  const loadButton = document.getElementById("loadServiceBtn");
  const serviceInput = document.getElementById("serviceUrl");

  loadButton.addEventListener("click", async function () {
    try {
      loadButton.textContent = "Carregando...";
      loadButton.disabled = true;

      const servico = await carregarServico(serviceInput.value);

      renderizarServico(servico);
    } catch (error) {
      console.error(error);
      exibirErro("Erro ao carregar o serviço. Verifique a URL informada.");
    } finally {
      loadButton.textContent = "▶ Carregar Serviço";
      loadButton.disabled = false;
    }
  });
});