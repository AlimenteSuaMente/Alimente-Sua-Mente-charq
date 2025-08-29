// Navigation
function showPage(pageId) {
    // Esconde todas as páginas
    document.querySelectorAll('.page').forEach(page => {
        page.style.display = 'none';
        page.classList.remove('active');
    });

    // Mostra a página selecionada
    const page = document.getElementById(pageId);
    if (page) {
        page.style.display = '';
        page.classList.add('active');
    }

    // Atualiza o menu
    document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
    const navLink = document.getElementById('nav-' + pageId);
    if (navLink) navLink.classList.add('active');

    // Scroll para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Menu hamburguer
document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            menuToggle.classList.toggle('active');
        });
    }

    // Efeitos de hover nos cards
    document.querySelectorAll('.card, .problem-card').forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-5px)';
        });
        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Formulário (verifica se existe antes)
document.addEventListener('DOMContentLoaded', function () {
    const pesquisaForm = document.getElementById('pesquisaForm');
    if (pesquisaForm) {
        pesquisaForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this);
            const data = {};
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }

            console.log('Dados da pesquisa:', data);

            // Show loading
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="loading"></span> Enviando...';
            submitBtn.disabled = true;

            // Simulate submission
            setTimeout(() => {
                // Hide form and show success message
                document.getElementById('pesquisaForm').style.display = 'none';
                document.getElementById('successMessage').style.display = 'block';

                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
});

function resetForm() {
    const pesquisaForm = document.getElementById('pesquisaForm');
    const successMessage = document.getElementById('successMessage');
    if (pesquisaForm && successMessage) {
        pesquisaForm.reset();
        pesquisaForm.style.display = 'block';
        successMessage.style.display = 'none';
    }
}

// EmailJS (verifica se existe antes)
function sendEmail(event) {
    event.preventDefault(); // evita o reload do form

    const parms = {
        concentracao: document.querySelector('input[name="concentracao"]:checked')?.value || "",
        cansaco: document.querySelector('input[name="cansaco"]:checked')?.value || "",
        sono_energia: document.querySelector('input[name="sono_energia"]:checked')?.value || "",

        pular_refeicoes: document.querySelector('input[name="pular_refeicoes"]:checked')?.value || "",
        ultraprocessados: document.querySelector('input[name="ultraprocessados"]:checked')?.value || "",
        equilibrada: document.querySelector('input[name="equilibrada"]:checked')?.value || "",

        conhece_neuro: document.querySelector('input[name="conhece_neuro"]:checked')?.value || "",
        deficiencia: document.querySelector('input[name="deficiencia"]:checked')?.value || "",
        interesse: document.querySelector('input[name="interesse"]:checked')?.value || ""
    };

    emailjs.send("service_9c641zo", "template_tfxqytg", parms)
        .then(() => {
            alert("Email enviado com sucesso!");
            document.getElementById("pesquisaForm").reset();
            document.getElementById("successMessage").style.display = "block";
        })
        .catch((error) => {
            alert("Erro ao enviar o email: " + error.text);
        });
}
   function calculateResult() {
            let total = 0;
            let answered = 0;
            for (let i = 1; i <= 10; i++) {
                const radios = document.getElementsByName('q' + i);
                let checked = false;
                for (let radio of radios) {
                    if (radio.checked) {
                        total += parseInt(radio.value);
                        checked = true;
                        break;
                    }
                }
                if (checked) answered++;
            }
            if (answered < 10) {
                alert('Por favor, responda todas as perguntas!');
                return;
            }

            // Faixas: Péssimo (0-7), Alerta (8-15), Caminho Certo (16-23), Ótimo (24-30)
            let faixa, badge, feedback;
            if (total <= 7) {
                faixa = "Péssimo";
                badge = "🚨";
                feedback = "Seus hábitos alimentares estão prejudicando sua mente. Repense sua rotina e busque mudanças!";
            } else if (total <= 15) {
                faixa = "Alerta";
                badge = "⚠️";
                feedback = "Atenção! Você está no caminho, mas precisa melhorar sua alimentação para cuidar do seu cérebro.";
            } else if (total <= 23) {
                faixa = "Caminho Certo";
                badge = "✅";
                feedback = "Muito bem! Seus hábitos já contribuem para a saúde mental, mas sempre dá para evoluir.";
            } else {
                faixa = "Ótimo";
                badge = "🌟";
                feedback = "Parabéns! Sua alimentação é excelente para o desempenho cognitivo e bem-estar mental.";
            }

            document.getElementById('result').style.display = 'block';
            document.getElementById('score-badge').textContent = badge;
            document.getElementById('score-title').textContent = faixa;
            document.getElementById('feedback-text').textContent = feedback;
        }
        function toggleCard(id, btn) {
    // Fecha todos os extra-content
    document.querySelectorAll('.extra-content').forEach(el => {
        if (el.id !== id) {
            el.style.maxHeight = null;
            el.style.opacity = 0;
            el.style.padding = "0 1rem";
        }
    });

    // Seleciona o extra-content do card clicado
    const content = document.getElementById(id);
    if (content.style.maxHeight && content.style.maxHeight !== "0px") {
        // Se já está aberto, fecha
        content.style.maxHeight = null;
        content.style.opacity = 0;
        content.style.padding = "0 1rem";
    } else {
        // Abre o selecionado
        content.style.maxHeight = content.scrollHeight + "px";
        content.style.opacity = 1;
        content.style.padding = "1rem";
    }
}
function toggleExemplo(id) {
    document.querySelectorAll('.exemplo-content').forEach(el => {
        if (el.id === id) {
            el.classList.toggle('open');
        } else {
            el.classList.remove('open');
        }
    });
}