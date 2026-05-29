// Dados do Quiz
const perguntas = [
    {
        pergunta: "Qual é a principal vantagem da irrigação por gotejamento na estufa de soja?",
        opcoes: [
            "Aumenta a área plantada",
            "Economiza até 90% de água",
            "Elimina a necessidade de luz solar",
            "Dobra a produção imediatamente"
        ],
        correta: 1,
        explicacao: "✅ Correto! A irrigação por gotejamento direciona água diretamente às raízes, reduzindo o desperdício e economizando até 90% de água em comparação com métodos tradicionais."
    },
    {
        pergunta: "O que é Controle Biológico de Pragas?",
        opcoes: [
            "Uso de agrotóxicos mais fortes",
            "Queimar as plantas infectadas",
            "Usar predadores naturais como joaninhas",
            "Plantar soja em outro local"
        ],
        correta: 2,
        explicacao: "✅ Correto! O controle biológico utiliza inimigos naturais das pragas (como joaninhas, fungos e bactérias benéficas), eliminando a necessidade de agrotóxicos químicos."
    },
    {
        pergunta: "Quantas colheitas por ano é possível obter com o cultivo hidropônico em estufa?",
        opcoes: [
            "1 colheita",
            "2 colheitas",
            "3 colheitas",
            "4 colheitas"
        ],
        correta: 2,
        explicacao: "✅ Correto! Com ambiente controlado e hidroponia, é possível realizar até 3 colheitas anuais de soja, contra apenas 1 no cultivo tradicional."
    },
    {
        pergunta: "Qual tecnologia permite monitorar a estufa pelo celular em tempo real?",
        opcoes: [
            "Rádio AM/FM",
            "Sensores IoT (Internet das Coisas)",
            "Televisão digital",
            "Jornais impressos"
        ],
        correta: 1,
        explicacao: "✅ Correto! Sensores IoT conectados à internet enviam dados de umidade, temperatura e nutrientes diretamente para o aplicativo no celular do agricultor."
    },
    {
        pergunta: "Qual ODS (Objetivo de Desenvolvimento Sustentável) está mais diretamente relacionado ao uso eficiente da água na estufa?",
        opcoes: [
            "ODS 1 - Erradicação da pobreza",
            "ODS 5 - Igualdade de gênero",
            "ODS 6 - Água potável e saneamento",
            "ODS 16 - Paz e justiça"
        ],
        correta: 2,
        explicacao: "✅ Correto! O ODS 6 busca garantir disponibilidade e gestão sustentável da água para todos. A economia de 90% de água na estufa contribui diretamente para este objetivo."
    }
];

let perguntaAtual = 0;
let pontuacao = 0;
let quizRespondido = false;

// Função para rolar até uma seção (menu suave)
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Inicializar o quiz
function iniciarQuiz() {
    perguntaAtual = 0;
    pontuacao = 0;
    quizRespondido = false;
    mostrarPergunta();
    atualizarPontuacao();
}

// Mostrar pergunta atual
function mostrarPergunta() {
    if (perguntaAtual < perguntas.length) {
        const pergunta = perguntas[perguntaAtual];
        document.getElementById('pergunta-texto').innerText = pergunta.pergunta;
        
        const opcoesContainer = document.getElementById('opcoes-container');
        opcoesContainer.innerHTML = '';
        
        pergunta.opcoes.forEach((opcao, index) => {
            const botao = document.createElement('button');
            botao.innerText = opcao;
            botao.classList.add('opcao');
            botao.onclick = () => verificarResposta(index);
            opcoesContainer.appendChild(botao);
        });
        
        document.getElementById('resultado-container').style.display = 'none';
        document.getElementById('pergunta-container').style.display = 'block';
    } else {
        finalizarQuiz();
    }
}

// Verificar resposta do usuário
function verificarResposta(resposta) {
    if (quizRespondido) return;
    
    const pergunta = perguntas[perguntaAtual];
    const botoes = document.querySelectorAll('.opcao');
    
    // Marcar a resposta correta e a escolhida
    botoes.forEach((botao, index) => {
        botao.style.pointerEvents = 'none';
        if (index === pergunta.correta) {
            botao.classList.add('correta');
        }
        if (index === resposta && resposta !== pergunta.correta) {
            botao.classList.add('errada');
        }
    });
    
    // Contabilizar pontuação
    if (resposta === pergunta.correta) {
        pontuacao++;
        mostrarMensagemTemporaria("🎉 Correto! " + pergunta.explicacao, "success");
    } else {
        mostrarMensagemTemporaria("❌ " + pergunta.explicacao, "error");
    }
    
    quizRespondido = true;
    atualizarPontuacao();
    
    // Avançar para próxima pergunta após 3 segundos
    setTimeout(() => {
        perguntaAtual++;
        quizRespondido = false;
        mostrarPergunta();
    }, 3000);
}

// Mostrar mensagem temporária
function mostrarMensagemTemporaria(mensagem, tipo) {
    const pontuacaoDiv = document.getElementById('pontuacao');
    pontuacaoDiv.innerHTML = `<div class="mensagem-${tipo}">${mensagem}</div>`;
    setTimeout(() => {
        if (perguntaAtual < perguntas.length) {
            pontuacaoDiv.innerHTML = `Pontuação: ${pontuacao}/${perguntas.length}`;
        }
    }, 3000);
}

// Atualizar exibição da pontuação
function atualizarPontuacao() {
    const pontuacaoDiv = document.getElementById('pontuacao');
    pontuacaoDiv.innerHTML = `Pontuação: ${pontuacao}/${perguntas.length}`;
}

// Finalizar quiz e mostrar resultado
function finalizarQuiz() {
    const percentual = (pontuacao / perguntas.length) * 100;
    let mensagem = "";
    let emoji = "";
    
    if (percentual === 100) {
        mensagem = "Excelente! Você é um especialista em agricultura sustentável! 🌟";
        emoji = "🏆";
    } else if (percentual >= 80) {
        mensagem = "Muito bom! Você já sabe bastante sobre sustentabilidade no campo! 👍";
        emoji = "🌱";
    } else if (percentual >= 60) {
        mensagem = "Bom trabalho! Continue estudando para se tornar um agricultor sustentável! 📚";
        emoji = "💪";
    } else {
        mensagem = "Que tal revisar o conteúdo do site e tentar novamente? Você consegue! 🚀";
        emoji = "🎯";
    }
    
    document.getElementById('pergunta-container').style.display = 'none';
    document.getElementById('resultado-container').style.display = 'block';
    document.getElementById('resultado-texto').innerHTML = `${emoji} Você acertou ${pontuacao} de ${perguntas.length} perguntas!`;
    document.getElementById('resultado-mensagem').innerHTML = mensagem;
    document.getElementById('pontuacao').innerHTML = "";
}

// Reiniciar quiz
function reiniciarQuiz() {
    iniciarQuiz();
}

// Gráfico com Chart.js
function criarGrafico() {
    const ctx = document.getElementById('graficoComparativo').getContext('2d');
    
    // Verificar se o Chart.js está carregado
    if (typeof Chart !== 'undefined') {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Produtividade', 'Economia de Água', 'Redução de Agrotóxicos', 'Colheitas/Ano'],
                datasets: [
                    {
                        label: 'Cultivo Tradicional',
                        data: [100, 0, 0, 1],
                        backgroundColor: 'rgba(198, 40, 40, 0.7)',
                        borderColor: 'rgba(198, 40, 40, 1)',
                        borderWidth: 1
                    },
                    {
                        label: 'Estufa Sustentável',
                        data: [300, 90, 100, 3],
                        backgroundColor: 'rgba(46, 125, 50, 0.7)',
                        borderColor: 'rgba(46, 125, 50, 1)',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                let value = context.raw;
                                if (context.datasetIndex === 1 && context.dataIndex === 0) {
                                    return `${label}: ${value}% (3x mais)`;
                                }
                                if (context.datasetIndex === 1 && context.dataIndex === 1) {
                                    return `${label}: ${value}% de economia`;
                                }
                                if (context.datasetIndex === 1 && context.dataIndex === 2) {
                                    return `${label}: ${value}% de redução`;
                                }
                                return `${label}: ${value}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Valores (%) / Quantidade'
                        }
                    }
                }
            }
        });
    } else {
        // Fallback caso Chart.js não carregue
        console.log("Chart.js não carregado - usando fallback");
        const canvas = document.getElementById('graficoComparativo');
        if (canvas) {
            canvas.style.display = 'none';
            const fallback = document.createElement('p');
            fallback.textContent = "📊 Gráfico: Estufa tem 300% da produtividade, 90% de economia de água, 100% sem agrotóxicos e 3 colheitas/ano";
            fallback.style.padding = "20px";
            fallback.style.background = "#e8f5e9";
            fallback.style.borderRadius = "10px";
            canvas.parentNode.appendChild(fallback);
        }
    }
}

// Efeito de destaque nos links do menu ao rolar a página
function highlightMenu() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Animação de entrada dos elementos ao rolar
function animarAoRolar() {
    const elementos = document.querySelectorAll('.card, .tech-item, .beneficio-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    elementos.forEach(elemento => {
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(30px)';
        elemento.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(elemento);
    });
}

// Carregar Chart.js dinamicamente
function carregarChartJS() {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
    script.onload = () => {
        criarGrafico();
    };
    document.head.appendChild(script);
}

// Inicializar tudo quando a página carregar
window.onload = () => {
    iniciarQuiz();
    carregarChartJS();
    highlightMenu();
    animarAoRolar();
    
    // Adicionar estilo para links ativos
    const style = document.createElement('style');
    style.textContent = `
        nav ul li a.active {
            color: #ffd700;
            font-weight: bold;
        }
        .mensagem-success {
            background: #a5d6a7;
            color: #1b5e20;
            padding: 10px;
            border-radius: 5px;
            margin-top: 10px;
        }
        .mensagem-error {
            background: #ffcdd2;
            color: #c62828;
            padding: 10px;
            border-radius: 5px;
            margin-top: 10px;
        }
    `;
    document.head.appendChild(style);
};