function atualizarRelogio() {
    const agora = new Date();

    document.getElementById("hora").textContent =
        agora.toLocaleTimeString("pt-BR");

    document.getElementById("data").textContent =
        agora.toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
}

setInterval(atualizarRelogio, 1000);
atualizarRelogio();

function calcularIdade() {

    const valor = document.getElementById("nascimento").value;

    if (!valor) return;

    const [ano, mes, dia] = valor.split("-");

    const nascimento = new Date(ano, mes - 1, dia);
    const hoje = new Date();

    let idade = hoje.getFullYear() - nascimento.getFullYear();

    const fezAniversario =
        hoje.getMonth() > nascimento.getMonth() ||
        (hoje.getMonth() === nascimento.getMonth() &&
            hoje.getDate() >= nascimento.getDate());

    if (!fezAniversario) idade--;

    document.getElementById("resultadoIdade").textContent =
        `Idade: ${idade} anos`;

    let aniversario = new Date(
        hoje.getFullYear(),
        nascimento.getMonth(),
        nascimento.getDate()
    );

    if (aniversario < hoje) {
        aniversario.setFullYear(hoje.getFullYear() + 1);
    }

    document.getElementById("proximoAniversario").textContent =
        aniversario.toLocaleDateString("pt-BR");

    atualizarContagem(aniversario);
}

function atualizarContagem(aniversario) {

    function atualizar() {

        let intervaloContagem;

        const agora = new Date();

        const diferenca = aniversario - agora;

        const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
        const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
        const segundos = Math.floor((diferenca / 1000) % 60);

        clearInterval(intervaloContagem);
        document.getElementById("contagem").textContent =
            `${dias} dias, ${horas}h ${minutos}min ${segundos}s`;
            intervaloContagem = setInterval(atualizar, 1000);
    }

    atualizar();
    setInterval(atualizar, 1000);
}

const datasEspeciais = [
    { nome: "Ano Novo", data: "01/01" },
    { nome: "Aniversário do gustavo andré stein scalcon", data: "11/10" },
    { nome: "Independência do Brasil", data: "07/09" },
    { nome: "Natal", data: "25/12" }
];

const lista = document.getElementById("listaDatas");

datasEspeciais.forEach(evento => {

    const item = document.createElement("li");

    item.textContent = `${evento.nome} - ${evento.data}`;

    lista.appendChild(item);

});