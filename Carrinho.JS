let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function verificarCarrinho() {
    if (carrinho.length === 0) {
        alert(
            'O carrinho está vazio. Adicione produtos antes de finalizar o pedido.',
        );
    } else {
        window.location.href = 'finalizar_pedido_index.html';
    }
}

const imagensDosPratos = {
    'Moqueca de Camarão': 'img/prato 1.png',
    'Ceviche de Peixe': 'img/prato 2.png',
    'Risoto de Frutos do Mar': 'img/prato 3.png',
    'Salmão Assado com Ervas': 'img/prato 4.png',
    'Tacos de Peixe Grelhado': 'img/prato 5.png',
    'Polvo Grelhado': 'img/prato 6.png',
    'Sopa de Mariscos': 'img/prato 7.png',
    'Camarão à Milanesa': 'img/prato 8.png',
    'Paella de Frutos do Mar': 'img/prato 9.png',
    'Peixe na Chapa com Molho de Maracujá': 'img/prato 10.png',
};

function adicionar(nome, preco, imagem = imagensDosPratos[nome]) {
    carrinho.push({ nome: nome, preco: preco, imagem: imagem || '' });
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
    window.dispatchEvent(new Event('carrinho-atualizado'));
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
        const imagem =
            carrinho[i].imagem ||
            imagensDosPratos[carrinho[i].nome] ||
            'img/Logo_Beijo_De_Poceidon.png';
        lista.innerHTML +=
            "<li><img class='imagem-pedido' src='" +
            imagem +
            "' alt='" +
            carrinho[i].nome +
            "'><div class='pedido-info'><h3 class='pedido'>" +
            carrinho[i].nome +
            '</h3><p>R$ ' +
            carrinho[i].preco.toFixed(2) +
            "</p></div><button class='botao-remover' onclick='remover(" +
            i +
            ")'>Remover</button></li>";
    }

    document.getElementById('total').innerText =
        'Total: R$ ' + total.toFixed(2);
}

mostrar();
