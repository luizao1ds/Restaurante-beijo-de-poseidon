let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function adicionar(nome, preco) {
    carrinho.push({ nome: nome, preco: preco });
    salvar();
    mostrar();
    alert(nome + ' foi adicionado ao carrinho!');
}

function remover(i) {
    carrinho.splice(i, 1);
    salvar();
    mostrar();
}

function limpar() {
    carrinho = [];
    salvar();
    mostrar();
}

function salvar() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function mostrar() {
    let lista = document.getElementById('lista');

    // se a pagina nao tem a lista (ex: cardapio), nao faz nada
    if (lista == null) {
        return;
    }

    let total = 0;
    lista.innerHTML = '';

    for (let i = 0; i < carrinho.length; i++) {
        total += carrinho[i].preco;
        lista.innerHTML +=
            '<li>' +
            carrinho[i].nome +
            ' - R$ ' +
            carrinho[i].preco.toFixed(2) +
            " <button onclick='remover(" +
            i +
            ")'>X</button></li>";
    }

    document.getElementById('total').innerText =
        'Total: R$ ' + total.toFixed(2);
}

mostrar();
