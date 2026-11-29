// usuario: moises
// senha: 123

let botao = document.getElementById('botao');

function voltarAposLogin() {
    const destino = new URLSearchParams(window.location.search).get('voltar');
    return [
        'cardapio_index.html',
        'carrinho_index.html',
        'finalizar_pedido_index.html',
    ].includes(destino)
        ? destino
        : 'home_index.html';
}

botao.onclick = function () {
    let Usuário = document.getElementById('Usuário');
    let Senha = document.getElementById('Senha');
    if (Usuário.value == 'moises' && Senha.value == '123') {
        localStorage.setItem('usuario', Usuário.value);
        window.location.href = voltarAposLogin();
    } else if (Usuário.value == 'admin' && Senha.value == '123') {
        localStorage.setItem('usuario', Usuário.value);
        window.location.href = 'admin_index.html';
    } else if (Usuário.value == '' && Senha.value == '') {
        alert('Preencha os campos de Usuário e Senha');
    } else {
        alert('Usuário ou Senha incorreto');
    }
};
