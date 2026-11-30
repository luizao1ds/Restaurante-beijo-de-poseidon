(() => {
    const chavePratos = 'pratos';
    const chaveMigracao = 'pratosPadraoMigradosV1';

    if (localStorage.getItem(chaveMigracao) === 'true') return;

    const pratosPadrao = [
        {
            id: 'moqueca-camarao',
            nome: 'Moqueca de Camarão',
            descricao:
                'Camarão cozido lentamente em leite de coco, azeite de dendê, pimentões, tomate e coentro. Um prato típico brasileiro, bem cremoso e aromático.',
            preco: 15.0,
            imagem: 'img/prato 1.png',
        },
        {
            id: 'ceviche-peixe',
            nome: 'Ceviche de Peixe',
            descricao:
                'Peixe branco fresco “cozido” no suco de limão, misturado com cebola roxa, coentro, pimenta e milho. Refrescante e levemente picante.',
            preco: 30.0,
            imagem: 'img/prato 2.png',
        },
        {
            id: 'risoto-frutos-mar',
            nome: 'Risoto de Frutos do Mar',
            descricao:
                'Arroz arbóreo cremoso com camarão, mexilhão, lula e um toque de açafrão. Textura macia e sabor do mar bem equilibrado.',
            preco: 15.0,
            imagem: 'img/prato 3.png',
        },
        {
            id: 'salmao-ervas',
            nome: 'Salmão Assado com Ervas',
            descricao:
                'Filé de salmão assado no forno com azeite, alho, limão e ervas frescas (salsinha e endro). Acompanha bem legumes grelhados.',
            preco: 40.0,
            imagem: 'img/prato 4.png',
        },
        {
            id: 'tacos-peixe',
            nome: 'Tacos de Peixe Grelhado',
            descricao:
                'Tortilhas macias recheadas com peixe branco grelhado, repolho roxo, abacate e molho de iogurte com limão. Leve e saboroso.',
            preco: 40.0,
            imagem: 'img/prato 5.png',
        },
        {
            id: 'polvo-grelhado',
            nome: 'Polvo Grelhado',
            descricao:
                'Tentáculos de polvo cozidos e depois grelhados com azeite, alho e pimenta-do-reino. Fica macio por dentro e levemente crocante por fora.',
            preco: 40.0,
            imagem: 'img/prato 6.png',
        },
        {
            id: 'sopa-mariscos',
            nome: 'Sopa de Mariscos',
            descricao:
                'Caldo rico feito com camarão, mexilhão, lula e peixe, temperado com tomate, cebola e ervas. Ideal para dias mais frescos.',
            preco: 40.0,
            imagem: 'img/prato 7.png',
        },
        {
            id: 'camarao-milanesa',
            nome: 'Camarão à Milanesa',
            descricao:
                'Camarões grandes empanados e fritos até ficarem dourados e crocantes. Servidos com limão e um molho tártaro leve.',
            preco: 40.0,
            imagem: 'img/prato 8.png',
        },
        {
            id: 'paella-frutos-mar',
            nome: 'Paella de Frutos do Mar',
            descricao:
                'Arroz espanhol cozido com camarão, mexilhão, lula e pimentões, temperado com açafrão. Tem aquele sabor marcante de frutos do mar.',
            preco: 25.0,
            imagem: 'img/prato 9.png',
        },
    ];

    const pratosSalvos = JSON.parse(localStorage.getItem(chavePratos) || '[]');
    const nomesSalvos = new Set(
        pratosSalvos.map((prato) =>
            (prato.nome || '').trim().toLocaleLowerCase(),
        ),
    );
    const pratosQueFaltam = pratosPadrao.filter(
        (prato) => !nomesSalvos.has(prato.nome.toLocaleLowerCase()),
    );

    localStorage.setItem(
        chavePratos,
        JSON.stringify([...pratosQueFaltam, ...pratosSalvos]),
    );
    localStorage.setItem(chaveMigracao, 'true');
})();
