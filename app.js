document.getElementById("enviar").addEventListener("click", () => {
  const input = document.getElementById("imagem");
  if (!input.files[0]) {
    alert("Escolha uma imagem antes de enviar!");
    return;
  }

  const imagem = input.files[0];

  // Usando Tesseract.js para fazer o OCR da imagem
  Tesseract.recognize(
    imagem,
    'por',  // Idioma (pode ser 'eng' para inglês ou outro idioma)
    {
      logger: (m) => console.log(m),  // Opcional: Log do progresso
    }
  ).then(({ data: { text } }) => {
    // Exibe o texto extraído no elemento com id 'resultado'
    document.getElementById("resultado").textContent = text || "Texto não encontrado.";
  }).catch((error) => {
    console.error(error);
    alert("Ocorreu um erro ao processar a imagem.");
  });
});
