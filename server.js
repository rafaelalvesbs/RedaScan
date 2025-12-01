const express = require('express');
const multer = require('multer');
const Tesseract = require('tesseract.js');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3000;

// Configuração do multer para upload da imagem
const upload = multer({ dest: 'uploads/' });  // Pasta para armazenar imagens temporárias

// Rota para enviar a imagem e fazer OCR
app.post('/ocr', upload.single('imagem'), (req, res) => {
  const filePath = req.file.path;

  // Usando o Tesseract.js para fazer OCR
  Tesseract.recognize(
    filePath,
    'por',  // Idioma (português neste caso)
    {
      logger: (m) => console.log(m),  // Opcional: Log do progresso
    }
  ).then(({ data: { text } }) => {
    res.json({ text });
  }).catch((error) => {
    console.error(error);
    res.status(500).json({ error: "Erro ao processar a imagem." });
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
