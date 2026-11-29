let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
let usuario = localStorage.getItem('usuario');

// se a pessoa nao fez login, volta pra pagina de login
if (usuario == null) {
    alert('Faça login antes de finalizar o pedido!');
    window.location.href =
        'login_index.html?voltar=finalizar_pedido_index.html';
}

function mostrarResumo() {
    let lista = document.getElementById('resumo');
    let total = 0;
    lista.innerHTML = '';

    for (let i = 0; i < carrinho.length; i++) {
        total += carrinho[i].preco;
        lista.innerHTML +=
            '<li>' +
            carrinho[i].nome +
            ' - R$ ' +
            carrinho[i].preco.toFixed(2) +
            '</li>';
    }

    document.getElementById('cliente').innerText =
        'Nome do cliente: ' + usuario;
    document.getElementById('total').innerText =
        'Total: R$ ' + total.toFixed(2);
}

function confirmar() {
    let endereco = document.getElementById('endereco').value;

    if (carrinho.length == 0) {
        alert('Seu carrinho está vazio!');
        window.location.href = 'cardapio_index.html';
        return;
    }

    if (endereco == '') {
        alert('Digite seu endereço antes de confirmar!');
        return;
    }

    alert(
        'Obrigado, ' +
            usuario +
            '! Seu pedido foi realizado.\nEntrega em: ' +
            endereco,
    );
    localStorage.removeItem('carrinho');
    window.location.href = 'home_index.html';
}

mostrarResumo();
