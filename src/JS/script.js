// AOS ANIMATE

AOS.init();


// FUNCIONALIDADE DO CARDÁPIO

let secoes = {
    principal: document.getElementById('secao-principal'),
    hamburguer: document.getElementById('secao-hamburguer'),
    sobremesa: document.getElementById('secao-sobremesa'),
    drinks: document.getElementById('secao-drinks')
};

function mostrarSecao(nome) {

    // Esconde todas as seções
    Object.values(secoes).forEach(secao => {
        secao.style.display = 'none';
    })

    // Mostra a seção escolhida
    secoes[nome].style.display = 'grid';
};

// SCROLL SUAVE

var $doc = $('html, body');
$('a').click(function () {
    $doc.animate({
        scrollTop: $($.attr(this, 'href')).offset().top
    }, 1000);
    return false;
});

