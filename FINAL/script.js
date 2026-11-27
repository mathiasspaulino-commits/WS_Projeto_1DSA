
// ELEMENTOS DO SITE

const modal = document.getElementById('modal');


// ABRIR JANELA DE OFERTAS

function openModal() {
    modal.style.display = 'flex';
}


// FECHAR JANELA DE OFERTAS

function closeModal() {
    modal.style.display = 'none';
}


// PREENCHER PRODUTO AUTOMATICAMENTE

function offer(name) {

    document.getElementById('product').value = name;

    openModal();

}


// PESQUISAR PRODUTOS

document.getElementById('search').addEventListener('input', function() {

    const value = this.value.toLowerCase();

    document.querySelectorAll('.product-card').forEach(card => {

        card.style.display = card.dataset.name.includes(value)
            ? ''
            : 'none';

    });

});


// ENVIAR FORMULÁRIO

document.getElementById('offerForm').addEventListener('submit', function(e) {

    e.preventDefault();

    alert(
        'Oferta preenchida! Para receber os envios, é necessário conectar o formulário a um sistema de cadastro.'
    );

    this.reset();

    closeModal();

});


// FECHAR MODAL AO CLICAR FORA

window.addEventListener('click', function(e) {

    if (e.target === modal) {

        closeModal();

    }

});
