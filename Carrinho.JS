let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function verificarCarrinho() {
    if (carrinho.length === 0) {
        alert('O carrinho está vazio. Adicione produtos antes de finalizar o pedido.');
    }
      else 
    {
        window.location.href = 'finalizar_pedido_index.html';
    }
}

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
            "<li> <h3 class='pedido'>" +
            carrinho[i].nome +
            ' - R$ ' +
            carrinho[i].preco.toFixed(2) + 
            "</h3> <button class='botao-remover' onclick='remover(" +
            i +
            ")'>Cancelar</button></li>";
    }

    document.getElementById('total').innerText =
        'Total: R$ ' + total.toFixed(2);
}

mostrar();