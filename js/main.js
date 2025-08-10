// Máscara para o campo de telefone
document.getElementById('telefone').addEventListener('input', function (e) {
    let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
    e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
});

// Função para enviar mensagem via WhatsApp
function enviarWhatsapp(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const servico = document.getElementById('servico').value;
    
    // Número do WhatsApp atualizado
    const whatsappNumber = '5563992534933';
    
    // Link do site com a descrição para compartilhar
    const siteDescription = "Isaías & Nivaldo - Pedreiros profissionais em sua região. Construção, reformas e acabamentos com qualidade e dedicação.";
    const siteUrl = "https://isaiasenivaldopedreiros.netlify.app";
    
    // Monta a mensagem com o link do site
    const mensagem = `${siteDescription}\n\n` +
                    `${siteUrl}\n\n` +
                    `Olá Isaías & Nivaldo, me chamo ${nome} e estou interessado em um orçamento. ` +
                    `Meu telefone é ${telefone}. Preciso: ${servico}`;
    
    // Codifica a mensagem para URL
    const mensagemCodificada = encodeURIComponent(mensagem);
    
    // Cria o link do WhatsApp
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${mensagemCodificada}`;
    
    // Abre o WhatsApp em uma nova janela
    window.open(whatsappLink, '_blank');
}

// Animação suave ao rolar para as seções
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Funções do Modal
function abrirModal() {
    document.getElementById('modal-quem-somos').style.display = 'block';
    // Previne o scroll da página quando o modal está aberto
    document.body.style.overflow = 'hidden';
}

function fecharModal() {
    document.getElementById('modal-quem-somos').style.display = 'none';
    // Restaura o scroll da página
    document.body.style.overflow = 'auto';
}

// Fecha o modal se clicar fora dele
window.onclick = function(event) {
    const modal = document.getElementById('modal-quem-somos');
    if (event.target == modal) {
        fecharModal();
    }
} 