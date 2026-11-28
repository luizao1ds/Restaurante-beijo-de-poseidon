// usuario: moises
// senha: 123

let botao = document.getElementById('botao');

botao.onclick = function () {
    let Usuário = document.getElementById('Usuário');
    let Senha = document.getElementById('Senha');
    if (Usuário.value == 'moises' && Senha.value == '123') {
        localStorage.setItem('usuario', Usuário.value);
        window.location.href = 'home_index.html';
    } else {
        alert('Usuário ou Senha incorreto');
    }
};
