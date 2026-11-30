let pratos = JSON.parse(localStorage.getItem('pratos')) || [];
function ehAdmin() {
    return localStorage.getItem('usuario') === 'admin';
}

function salvar() {
    localStorage.setItem('pratos', JSON.stringify(pratos));
    mostrar();
}

function mostrar() {
    const lista = document.getElementById('lista-pratos');
    lista.innerHTML = '';

    if (pratos.length === 0) {
        lista.innerHTML =
            '<p style="text-align:center; color:#888;">Nenhum prato cadastrado</p>';
        return;
    }

    pratos.forEach((prato, index) => {
        lista.innerHTML += `
            <div class="prato-item">
                <img src="${prato.imagem || 'img/placeholder.png'}" alt="${prato.nome}">
                <div class="prato-info">
                    <strong>${prato.nome}</strong><br>
                    <small>${prato.descricao.substring(0, 60)}...</small><br>
                    <strong>R$ ${prato.preco.toFixed(2)}</strong>
                </div>
                <button class="btn-remover" onclick="remover(${index})">Remover</button>
            </div>
        `;
    });
}

function adicionarPrato() {
    if (!ehAdmin()) return;

    const nome = document.getElementById('nome').value.trim();
    const descricao = document.getElementById('descricao').value.trim();
    const preco = parseFloat(document.getElementById('preco').value);
    const imagem = document.getElementById('imagem').value.trim();

    if (!nome || !descricao || isNaN(preco) || preco <= 0) {
        alert('Preencha nome, descrição e preço corretamente!');
        return;
    }

    pratos.push({ nome, descricao, preco, imagem });
    salvar();

    document.getElementById('nome').value = '';
    document.getElementById('descricao').value = '';
    document.getElementById('preco').value = '';
    document.getElementById('imagem').value = '';
    alert('Prato adicionado com sucesso!');
}

function remover(index) {
    if (!ehAdmin()) return;

    if (confirm('Remover este prato do cardápio?')) {
        pratos.splice(index, 1);
        salvar();
    }
}

if (ehAdmin()) {
    mostrar();
} else {
    alert('Esta página é exclusiva para administradores.');
    window.location.replace('login_index.html');
}
