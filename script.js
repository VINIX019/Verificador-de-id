function criarId() {
    const nome = document.getElementById("nome");
    const id = document.getElementById("id");

    const nomeV = nome.value;
    const idV = id.value;

    nome.value = "";
    id.value = "";

    if (nomeV === "") {
        alert("Por favor, digite um nome!");
        return;
    }
    if (idV === "") {
        alert("Por favor, digite um id válido!");
        return;
    }
    const idSalvo = localStorage.getItem("idDoUsuario");
    if (idSalvo && idV === idSalvo) {
        alert(`O ID "${idV}" já está salvo no sistema, por favor digite outro ID!`);
        return;
    }

    localStorage.setItem("nomeDoUsuario", nomeV);
    localStorage.setItem("idDoUsuario", idV);
    alert(`Dados salvos com sucesso!\nNome: ${nomeV}\nID: ${idV}`);

}
function verificar() {
    const verificarId = document.getElementById("verificarId");
    const verificarIdV = verificarId.value;
    const idSalvo = localStorage.getItem("idDoUsuario");

    if (verificarIdV === "") {
        alert("Por favor, digite um ID válido!");
    }

    if (idSalvo && verificarIdV === idSalvo) {
        alert(`O ID "${verificarIdV}" já existe no sistema! (Nome associado: ${localStorage.getItem("nomeDoUsuario")})`);
    } else {
        alert("Não há nenhum ID no sistema");
    }

    verificarId.value = "";

}