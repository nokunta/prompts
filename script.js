class PromptBuilderGame {
    constructor() {
        this.currentStep = 0;
        this.score = 0;
        this.level = 1;
        this.selections = {
            context: null,
            task: null,
            format: null,
            style: null
        };
        
        this.options = {
            context: [
                {
                    id: 'context1',
                    title: 'Opção A',
                    description: 'Sou o João, 35 anos, CEO de uma startup de fintech com 50 funcionários. A nossa empresa desenvolve soluções de pagamento digital para pequenas empresas. Estamos em fase de expansão para o mercado europeu e precisamos de estratégias de crescimento sustentável.',
                    score: 10,
                    quality: 'high'
                },
                {
                    id: 'context2',
                    title: 'Opção B',
                    description: 'Sou a Maria, 28 anos, gestora de marketing digital numa empresa de e-commerce. Trabalho com campanhas de Facebook e Google Ads há 3 anos. A nossa empresa vende produtos de beleza e tem um faturamento mensal de 500.000€.',
                    score: 8,
                    quality: 'high'
                },
                {
                    id: 'context3',
                    title: 'Opção C',
                    description: 'Sou o Pedro, 42 anos, director comercial numa empresa de software. A nossa empresa tem 25 funcionários e trabalhamos principalmente com clientes B2B. Estamos a procurar formas de expandir o nosso mercado.',
                    score: 6,
                    quality: 'medium'
                },
                {
                    id: 'context4',
                    title: 'Opção D',
                    description: 'Sou o Carlos, 38 anos, gestor numa empresa de tecnologia. A nossa empresa tem cerca de 15 funcionários e trabalhamos com desenvolvimento de software. Precisamos de estratégias para crescer.',
                    score: 4,
                    quality: 'medium'
                },
                {
                    id: 'context5',
                    title: 'Opção E',
                    description: 'Sou o António, 40 anos, director executivo de uma empresa de tecnologia. A nossa empresa tem 30 funcionários e desenvolvemos software para empresas. Queremos expandir o nosso negócio.',
                    score: 3,
                    quality: 'low'
                },
                {
                    id: 'context6',
                    title: 'Opção F',
                    description: 'Sou empresário e tenho uma empresa de tecnologia. Preciso de ajuda com estratégias de negócio.',
                    score: 1,
                    quality: 'low'
                },
                {
                    id: 'context7',
                    title: 'Opção G',
                    description: 'Sou o Rui, 45 anos, director de uma empresa de tecnologia. A nossa empresa tem 20 funcionários e desenvolvemos software. Queremos crescer o negócio.',
                    score: 2,
                    quality: 'low'
                },
                {
                    id: 'context8',
                    title: 'Opção H',
                    description: 'Sou gestor numa empresa de tecnologia com 10 funcionários. Desenvolvemos software e precisamos de estratégias de crescimento.',
                    score: 3,
                    quality: 'low'
                }
            ],
            task: [
                {
                    id: 'task1',
                    title: 'Opção A',
                    description: 'Cria um plano de marketing de 90 dias para aumentar as vendas em 30% através de campanhas digitais focadas em clientes B2B. Inclui cronograma, orçamento de 50.000€, KPIs específicos e estratégias para LinkedIn e Google Ads.',
                    score: 10,
                    quality: 'high'
                },
                {
                    id: 'task2',
                    title: 'Opção B',
                    description: 'Desenvolve uma estratégia de vendas para aumentar o faturamento da empresa em 25% no próximo trimestre, focando em novos clientes e retenção.',
                    score: 8,
                    quality: 'high'
                },
                {
                    id: 'task3',
                    title: 'Opção C',
                    description: 'Cria um plano de marketing para aumentar as vendas da empresa. Inclui estratégias para redes sociais e campanhas online.',
                    score: 5,
                    quality: 'medium'
                },
                {
                    id: 'task4',
                    title: 'Opção D',
                    description: 'Desenvolve um plano de marketing digital para aumentar as vendas. Foca em campanhas online e redes sociais.',
                    score: 4,
                    quality: 'medium'
                },
                {
                    id: 'task5',
                    title: 'Opção E',
                    description: 'Cria estratégias de marketing para aumentar as vendas da empresa através de campanhas digitais.',
                    score: 3,
                    quality: 'low'
                },
                {
                    id: 'task6',
                    title: 'Opção F',
                    description: 'Ajuda-me a melhorar as vendas da minha empresa e atrair mais clientes.',
                    score: 1,
                    quality: 'low'
                },
                {
                    id: 'task7',
                    title: 'Opção G',
                    description: 'Cria estratégias de marketing para aumentar as vendas através de campanhas digitais e redes sociais.',
                    score: 2,
                    quality: 'low'
                },
                {
                    id: 'task8',
                    title: 'Opção H',
                    description: 'Desenvolve um plano de marketing para aumentar as vendas da empresa com foco em campanhas online.',
                    score: 3,
                    quality: 'low'
                }
            ],
            format: [
                {
                    id: 'format1',
                    title: 'Opção A',
                    description: 'Apresenta a resposta em formato de relatório executivo com: 1) Resumo Executivo, 2) Análise da Situação Actual, 3) Estratégias Recomendadas, 4) Cronograma de Implementação, 5) Orçamento Detalhado, 6) Métricas de Sucesso. Usa títulos, subtítulos, listas com bullets e tabelas quando apropriado.',
                    score: 10,
                    quality: 'high'
                },
                {
                    id: 'format2',
                    title: 'Opção B',
                    description: 'Organiza a resposta em secções claras com títulos e subtítulos. Inclui uma introdução, desenvolvimento com pontos principais e uma conclusão com próximos passos.',
                    score: 8,
                    quality: 'high'
                },
                {
                    id: 'format3',
                    title: 'Opção C',
                    description: 'Estrutura a resposta com títulos principais e organiza em parágrafos claros. Inclui uma introdução e conclusão.',
                    score: 6,
                    quality: 'medium'
                },
                {
                    id: 'format4',
                    title: 'Opção D',
                    description: 'Organiza a resposta com títulos e subtítulos. Inclui uma introdução, desenvolvimento e conclusão.',
                    score: 4,
                    quality: 'medium'
                },
                {
                    id: 'format5',
                    title: 'Opção E',
                    description: 'Estrutura a resposta com títulos e organiza em parágrafos. Inclui uma introdução.',
                    score: 3,
                    quality: 'low'
                },
                {
                    id: 'format6',
                    title: 'Opção F',
                    description: 'Responde de forma organizada em parágrafos, mas sem estrutura específica.',
                    score: 1,
                    quality: 'low'
                },
                {
                    id: 'format7',
                    title: 'Opção G',
                    description: 'Organiza a resposta com títulos e organiza em parágrafos. Inclui uma introdução.',
                    score: 2,
                    quality: 'low'
                },
                {
                    id: 'format8',
                    title: 'Opção H',
                    description: 'Estrutura a resposta com títulos e organiza em parágrafos claros.',
                    score: 3,
                    quality: 'low'
                }
            ],
            style: [
                {
                    id: 'style1',
                    title: 'Opção A',
                    description: 'Usa linguagem executiva profissional, com termos técnicos apropriados para o contexto empresarial. Sê directo, objectivo e baseado em dados. Inclui insights estratégicos e recomendações acionáveis.',
                    score: 10,
                    quality: 'high'
                },
                {
                    id: 'style2',
                    title: 'Opção B',
                    description: 'Adopta um tom profissional mas acessível, com linguagem clara e organizada. Foca em soluções práticas e explicações compreensíveis para executivos.',
                    score: 8,
                    quality: 'high'
                },
                {
                    id: 'style3',
                    title: 'Opção C',
                    description: 'Usa um tom profissional e formal, com linguagem técnica mas acessível. Sê claro e directo nas explicações.',
                    score: 6,
                    quality: 'medium'
                },
                {
                    id: 'style4',
                    title: 'Opção D',
                    description: 'Usa linguagem profissional e técnica, com tom formal mas acessível. Sê directo e objectivo nas respostas.',
                    score: 4,
                    quality: 'medium'
                },
                {
                    id: 'style5',
                    title: 'Opção E',
                    description: 'Usa um tom profissional e formal, com linguagem clara. Sê directo nas explicações.',
                    score: 3,
                    quality: 'low'
                },
                {
                    id: 'style6',
                    title: 'Opção F',
                    description: 'Usa um tom mais informal e conversacional, como se estivesses a falar com um amigo sobre negócios.',
                    score: 1,
                    quality: 'low'
                },
                {
                    id: 'style7',
                    title: 'Opção G',
                    description: 'Usa linguagem profissional e formal, com tom acessível. Sê claro nas explicações.',
                    score: 2,
                    quality: 'low'
                },
                {
                    id: 'style8',
                    title: 'Opção H',
                    description: 'Usa um tom profissional e formal, com linguagem técnica. Sê directo nas respostas.',
                    score: 3,
                    quality: 'low'
                }
            ]
        };
        
        this.init();
    }
    
    init() {
        this.renderCurrentStep();
        this.setupEventListeners();
        this.updateProgress();
    }
    
    setupEventListeners() {
        document.getElementById('copy-prompt').addEventListener('click', () => this.copyPrompt());
        document.getElementById('new-game').addEventListener('click', () => this.newGame());
    }
    
    renderCurrentStep() {
        const steps = ['context', 'task', 'format', 'style'];
        const currentStepName = steps[this.currentStep];
        
        // Se não há step válido, não fazer nada
        if (!currentStepName) {
            return;
        }
        
        // Esconder todos os steps
        document.querySelectorAll('.step').forEach(step => {
            step.classList.remove('active');
        });
        
        // Mostrar step atual
        const currentStepElement = document.getElementById(`step-${currentStepName}`);
        if (currentStepElement) {
            currentStepElement.classList.add('active');
        }
        
        // Renderizar opções
        this.renderOptions(currentStepName);
    }
    
    renderOptions(stepName) {
        const optionsContainer = document.getElementById(`${stepName}-options`);
        optionsContainer.innerHTML = '';
        
        // Embaralhar as opções e escolher apenas 4 aleatórias
        const shuffledOptions = [...this.options[stepName]].sort(() => Math.random() - 0.5).slice(0, 4);
        
        // Reatribuir títulos A, B, C, D para as opções escolhidas
        const letters = ['A', 'B', 'C', 'D'];
        shuffledOptions.forEach((option, index) => {
            option.title = `Opção ${letters[index]}`;
        });
        
        shuffledOptions.forEach(option => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.innerHTML = `
                <h3>${option.title}</h3>
                <p>${option.description}</p>
            `;
            
            optionElement.addEventListener('click', () => this.selectOption(stepName, option));
            optionsContainer.appendChild(optionElement);
        });
    }
    
    getScoreIcon(score) {
        if (score >= 8) return '';
        if (score >= 6) return '';
        if (score >= 4) return '';
        return '';
    }
    
    selectOption(stepName, option) {
        // Remover seleção anterior
        document.querySelectorAll(`#${stepName}-options .option`).forEach(el => {
            el.classList.remove('selected');
        });
        
        // Adicionar seleção atual
        event.target.closest('.option').classList.add('selected');
        
        // Armazenar seleção
        this.selections[stepName] = option;
        
        // Adicionar pontuação
        this.score += option.score;
        this.updateScore();
        
        // Mostrar feedback visual
        this.showSelectionFeedback(option);
        
        // Avançar para próximo step após delay
        setTimeout(() => {
            this.nextStep();
        }, 1000);
    }
    
    showSelectionFeedback(option) {
        const selectedElement = event.target.closest('.option');
        
        if (option.quality === 'high') {
            selectedElement.classList.add('correct');
        } else if (option.quality === 'low') {
            selectedElement.classList.add('wrong');
        }
        
        // Remover classes após animação
        setTimeout(() => {
            selectedElement.classList.remove('correct', 'wrong');
        }, 1000);
    }
    
    nextStep() {
        this.currentStep++;
        
        if (this.currentStep < 4) {
            this.renderCurrentStep();
            this.updateProgress();
        } else {
            this.showResult();
        }
    }
    
    showResult() {
        // Esconder todos os steps
        document.querySelectorAll('.step').forEach(step => {
            step.classList.remove('active');
        });
        
        // Mostrar step de resultado
        const resultElement = document.getElementById('step-result');
        if (resultElement) {
            resultElement.classList.add('active');
        }
        
        this.generateFinalPrompt();
        this.showFeedback();
        this.updateProgress();
    }
    
    generateFinalPrompt() {
        const context = this.selections.context;
        const task = this.selections.task;
        const format = this.selections.format;
        const style = this.selections.style;
        
        let prompt = '';
        
        // Contexto
        if (context.id === 'context1') {
            prompt += 'É um consultor especializado em estratégias empresariais e crescimento de negócios. Com base no seguinte contexto específico:\n\n';
            prompt += context.description + '\n\n';
        } else if (context.id === 'context2') {
            prompt += 'Considere o seguinte contexto:\n\n';
            prompt += context.description + '\n\n';
        } else if (context.id === 'context3') {
            prompt += 'No contexto de:\n\n';
            prompt += context.description + '\n\n';
        } else {
            prompt += 'Com base no contexto:\n\n';
            prompt += context.description + '\n\n';
        }
        
        // Tarefa
        prompt += 'Tarefa a ser executada:\n';
        prompt += task.description + '\n\n';
        
        // Formato
        if (format.id === 'format1') {
            prompt += 'Formato de resposta:\n';
            prompt += format.description + '\n\n';
        } else if (format.id === 'format2') {
            prompt += 'Formato desejado:\n';
            prompt += format.description + '\n\n';
        } else if (format.id === 'format3') {
            prompt += 'Formato:\n';
            prompt += format.description + '\n\n';
        } else {
            prompt += 'Formato:\n';
            prompt += format.description + '\n\n';
        }
        
        // Estilo
        prompt += 'Estilo e tom da resposta:\n';
        prompt += style.description;
        
        document.getElementById('final-prompt').value = prompt;
    }
    
    showFeedback() {
        const totalScore = this.score;
        const maxScore = 40; // 4 steps × 10 pontos máximo
        const percentage = (totalScore / maxScore) * 100;
        
        let feedback = '';
        let feedbackClass = '';
        
        if (percentage >= 98) {
            feedback = '🎉 Perfeito! Criaste um super prompt de excelência máxima com todas as melhores práticas!';
            feedbackClass = 'excellent';
        } else if (percentage >= 90) {
            feedback = '👍 Excelente! O teu super prompt está muito bem estruturado, mas pode ser ainda melhor.';
            feedbackClass = 'good';
        } else if (percentage >= 80) {
            feedback = '👌 Muito bom! O teu super prompt tem potencial, mas precisa de mais especificidade.';
            feedbackClass = 'average';
        } else if (percentage >= 60) {
            feedback = '🔸 Bom! O teu super prompt está a melhorar, mas ainda precisa de mais trabalho.';
            feedbackClass = 'average';
        } else {
            feedback = '💡 Continua a praticar! Tenta ser mais específico em cada secção do super prompt.';
            feedbackClass = 'poor';
        }
        
        const feedbackElement = document.getElementById('feedback');
        feedbackElement.textContent = feedback;
        feedbackElement.className = `feedback ${feedbackClass}`;
        
        // Atualizar nível
        if (percentage >= 80) {
            this.level = Math.max(this.level, Math.floor(percentage / 20));
        }
        this.updateScore();
    }
    
    updateScore() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('level').textContent = this.level;
    }
    
    updateProgress() {
        const progress = ((this.currentStep + 1) / 5) * 100;
        document.getElementById('progress').style.width = `${progress}%`;
    }
    
    copyPrompt() {
        const promptText = document.getElementById('final-prompt').value;
        navigator.clipboard.writeText(promptText).then(() => {
            const button = document.getElementById('copy-prompt');
            const originalText = button.textContent;
            button.textContent = '✅ Copiado!';
            button.style.background = '#28a745';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '#667eea';
            }, 2000);
        });
    }
    
    newGame() {
        this.currentStep = 0;
        this.score = 0;
        this.level = 1;
        this.selections = {
            context: null,
            task: null,
            format: null,
            style: null
        };
        
        this.updateScore();
        this.renderCurrentStep();
        this.updateProgress();
        
        // Limpar feedback
        document.getElementById('feedback').textContent = '';
        document.getElementById('feedback').className = 'feedback';
    }
}

// Inicializar o jogo quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new PromptBuilderGame();
});
