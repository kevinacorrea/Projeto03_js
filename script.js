let concessionaria = [];
let lista = document.getElementById("lista");
document.getElementById('btnSalvar').addEventListener('click', salvarVeiculo);

function salvarVeiculo() {
    let veiculoInput = document.getElementById('veiculo').value;
    let descricao = prompt("Adicione uma descrição");
    let anoInput = prompt("Digite o ano");
    let ano = Number(anoInput);

    if (veiculoInput === "" || descricao === "" || isNaN(ano) || anoInput === null || anoInput === "") {
        alert("Preencha todos os campos corretamente! O ano deve ser um número.");

        document.getElementById('veiculo').focus()
        return;
    }

    let automovel = {
        veiculo: veiculoInput,
        descricao: descricao,
        ano: parseInt(ano),
    };

    concessionaria.push(automovel);
    alert("Veículo salvo com sucesso!");
    document.getElementById('veiculo').focus()
    listar();
}

function listar() {
    lista.innerHTML = "";

    concessionaria.forEach(function(carro, index) {
        lista.innerHTML += 
            "Veículo: " + carro.veiculo +
            " | Ano: " + carro.ano +
            " | Descrição: " + carro.descricao +
            " <button onclick='editarVeiculo(" + index + ")'>Editar</button>" +
            " <button onclick='deletarVeiculo(" + index + ")'>Deletar</button>" +
            "<br>";
    });
}

function deletarVeiculo(index) {
    concessionaria.splice(index, 1);
    listar();
}

function editarVeiculo(index) {
    let carro = concessionaria[index];

    let novoNome = prompt("Editar veículo:", carro.veiculo);
    let novaDescricao = prompt("Editar descrição:", carro.descricao);
    let novoAno = prompt("Editar ano:", carro.ano);

    if (novoNome && novaDescricao && !isNaN(novoAno)) {
        concessionaria[index] = {
            veiculo: novoNome,
            descricao: novaDescricao,
            ano: Number(novoAno)
        };
        listar();
    } else {
        alert("Dados inválidos!");
    }
}
    


