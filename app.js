document.getElementById("enviar").addEventListener("click", async () => {
    const input = document.getElementById("imagem");

    if (!input.files[0]) {
        alert("Escolha uma imagem antes de enviar!");
        return;
    }

    const formData = new FormData();
    formData.append("imagem", input.files[0]);

    try {
        const response = await fetch("http://localhost:3000/redacao", {
            method: "POST",
            body: formData
        });

        if (!response.ok) throw new Error("Erro ao enviar a redação.");

        const data = await response.json();
        document.getElementById("resultado").textContent = JSON.stringify(data, null, 2);

    } catch (error) {
        console.error(error);
        alert("Ocorreu um erro. Verifique se o back-end está rodando.");
    }
});
