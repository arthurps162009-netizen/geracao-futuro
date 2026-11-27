/* =========================================
   GERAÇÃO FUTURO - TESTE VOCACIONAL
   Cada pergunta tem 6 alternativas, uma para cada área.
   Cada resposta soma 1 ponto para a área escolhida.
========================================= */

const AREAS = {
    tecnologia: {
        nome: "Tecnologia e Inovação",
        icone: "💻",
        descricao: "Sua maior afinidade está ligada à criação de soluções, tecnologia, inovação e resolução de problemas.",
        perfil: "Você demonstra interesse por ferramentas, sistemas, inovação e desafios que exigem raciocínio e construção de soluções. Experiências práticas podem ajudar a desenvolver ainda mais esse interesse.",
        sugestoes: ["Programação", "Desenvolvimento de sistemas", "Dados", "Inteligência artificial", "Segurança da informação", "Engenharia", "Inovação"]
    },
    pessoas: {
        nome: "Pessoas e Sociedade",
        icone: "🤝",
        descricao: "Sua maior afinidade está ligada a relações humanas, educação, colaboração e impacto social.",
        perfil: "Você tende a valorizar pessoas, comunicação, cooperação e atividades que possam gerar impacto positivo na vida de outras pessoas.",
        sugestoes: ["Psicologia", "Pedagogia", "Serviço social", "Educação", "Recursos humanos", "Projetos sociais", "Atendimento"]
    },
    criatividade: {
        nome: "Criatividade e Comunicação",
        icone: "🎨",
        descricao: "Sua maior afinidade está ligada à criatividade, expressão, comunicação e desenvolvimento de ideias.",
        perfil: "Você tende a se envolver com ideias, linguagem, estética, conteúdo e diferentes maneiras de comunicar uma mensagem.",
        sugestoes: ["Publicidade", "Design", "Audiovisual", "Jornalismo", "Fotografia", "Marketing", "Produção de conteúdo"]
    },
    negocios: {
        nome: "Negócios e Liderança",
        icone: "📈",
        descricao: "Sua maior afinidade está ligada a estratégia, liderança, organização, empreendedorismo e resultados.",
        perfil: "Você demonstra interesse por objetivos, planejamento, tomada de decisão, organização, liderança e desenvolvimento de projetos.",
        sugestoes: ["Empreendedorismo", "Gestão", "Vendas", "Marketing", "Finanças", "Gestão de projetos", "Estratégia"]
    },
    ciencias: {
        nome: "Ciências e Descoberta",
        icone: "🔬",
        descricao: "Sua maior afinidade está ligada à investigação, pesquisa, análise e descoberta.",
        perfil: "Você demonstra curiosidade investigativa e interesse por entender causas, analisar informações, testar possibilidades e descobrir respostas.",
        sugestoes: ["Biologia", "Química", "Física", "Matemática", "Engenharia", "Pesquisa", "Saúde", "Meio ambiente"]
    },
    estetica: {
        nome: "Estética e Bem-Estar",
        icone: "✨",
        descricao: "Sua maior afinidade está ligada a cuidado, imagem, estética, qualidade de vida e bem-estar.",
        perfil: "Você demonstra interesse por imagem, autocuidado, beleza e atividades relacionadas ao cuidado e ao bem-estar.",
        sugestoes: ["Estética", "Cosmetologia", "Maquiagem", "Cabelo", "Moda", "Bem-estar", "Cuidados pessoais"]
    }
};

const PERGUNTAS = [
    {
        texto: "Imagine que você recebeu uma tarde livre para aprender algo novo. O que mais despertaria sua curiosidade?",
        opcoes: [
            ["tecnologia", "Criar um aplicativo ou descobrir como uma nova tecnologia funciona."],
            ["pessoas", "Participar de uma atividade para entender melhor pessoas e relações."],
            ["criatividade", "Produzir um vídeo, desenho, texto ou campanha criativa."],
            ["negocios", "Montar uma ideia de negócio e pensar em como fazê-la crescer."],
            ["ciencias", "Realizar um experimento para investigar uma pergunta."],
            ["estetica", "Aprender uma técnica ligada à beleza, imagem ou bem-estar."]
        ]
    },
    {
        texto: "Em um projeto escolar ou profissional, qual papel chamaria mais sua atenção?",
        opcoes: [
            ["tecnologia", "Resolver a parte digital e encontrar ferramentas para o projeto."],
            ["pessoas", "Organizar a colaboração e ajudar os integrantes."],
            ["criatividade", "Criar a identidade visual e a apresentação."],
            ["negocios", "Definir metas, dividir tarefas e acompanhar resultados."],
            ["ciencias", "Pesquisar fontes, analisar dados e verificar informações."],
            ["estetica", "Pensar na apresentação, imagem e experiência visual."]
        ]
    },
    {
        texto: "Qual tipo de problema você teria mais vontade de resolver?",
        opcoes: [
            ["tecnologia", "Um problema que pudesse ser solucionado com uma ferramenta digital."],
            ["pessoas", "Uma dificuldade que esteja afetando pessoas ou uma comunidade."],
            ["criatividade", "Uma dificuldade de comunicação que precisasse de uma ideia original."],
            ["negocios", "Um problema de organização, estratégia ou desempenho."],
            ["ciencias", "Uma questão que exigisse investigação para descobrir sua causa."],
            ["estetica", "Uma necessidade relacionada a cuidado, imagem ou qualidade de vida."]
        ]
    },
    {
        texto: "Qual ambiente profissional parece mais estimulante para você?",
        opcoes: [
            ["tecnologia", "Um ambiente de inovação, computadores e desenvolvimento de soluções."],
            ["pessoas", "Um ambiente com contato e troca constante com diferentes pessoas."],
            ["criatividade", "Um estúdio, agência ou espaço dedicado à criação."],
            ["negocios", "Uma empresa orientada por metas, estratégia e decisões."],
            ["ciencias", "Um laboratório, centro de pesquisa ou ambiente de investigação."],
            ["estetica", "Um espaço dedicado a beleza, cuidados e bem-estar."]
        ]
    },
    {
        texto: "Quando você encontra algo que ainda não sabe fazer, qual atitude mais combina com você?",
        opcoes: [
            ["tecnologia", "Procurar uma ferramenta, tutorial ou solução tecnológica."],
            ["pessoas", "Conversar com alguém que possa ensinar ou trocar experiências."],
            ["criatividade", "Experimentar uma maneira diferente de fazer."],
            ["negocios", "Criar um plano para aprender e chegar ao resultado."],
            ["ciencias", "Pesquisar, testar possibilidades e entender o motivo."],
            ["estetica", "Buscar referências visuais e técnicas para praticar."]
        ]
    },
    {
        texto: "Qual conquista profissional te daria mais sensação de realização?",
        opcoes: [
            ["tecnologia", "Criar uma solução que facilite a vida de muitas pessoas."],
            ["pessoas", "Perceber que seu trabalho ajudou alguém de forma concreta."],
            ["criatividade", "Criar algo original que seja reconhecido pela qualidade."],
            ["negocios", "Fazer um projeto crescer e alcançar bons resultados."],
            ["ciencias", "Descobrir uma resposta ou produzir um conhecimento novo."],
            ["estetica", "Contribuir para o cuidado, a confiança e o bem-estar de alguém."]
        ]
    },
    {
        texto: "Qual atividade você faria com mais disposição durante um projeto?",
        opcoes: [
            ["tecnologia", "Programar, configurar ferramentas ou desenvolver um sistema."],
            ["pessoas", "Conversar, orientar, ensinar ou apoiar pessoas."],
            ["criatividade", "Escrever, desenhar, editar, fotografar ou produzir conteúdo."],
            ["negocios", "Planejar, negociar, organizar ou liderar."],
            ["ciencias", "Pesquisar, calcular, observar ou realizar testes."],
            ["estetica", "Trabalhar com imagem, beleza, cuidado ou apresentação."]
        ]
    },
    {
        texto: "Se pudesse participar de um projeto de impacto, qual escolheria?",
        opcoes: [
            ["tecnologia", "Desenvolver uma solução tecnológica para um problema real."],
            ["pessoas", "Criar uma iniciativa para melhorar a vida de uma comunidade."],
            ["criatividade", "Produzir uma campanha para conscientizar e mobilizar pessoas."],
            ["negocios", "Estruturar uma organização ou projeto sustentável."],
            ["ciencias", "Investigar um problema e produzir evidências para solucioná-lo."],
            ["estetica", "Criar uma iniciativa voltada à autoestima e qualidade de vida."]
        ]
    },
    {
        texto: "Qual habilidade você mais gostaria de desenvolver para sua carreira?",
        opcoes: [
            ["tecnologia", "Inovar e transformar problemas em soluções tecnológicas."],
            ["pessoas", "Compreender pessoas e construir relações positivas."],
            ["criatividade", "Criar ideias originais e comunicá-las bem."],
            ["negocios", "Liderar, planejar e tomar decisões estratégicas."],
            ["ciencias", "Investigar, analisar e descobrir respostas."],
            ["estetica", "Desenvolver conhecimentos de cuidado, imagem e bem-estar."]
        ]
    },
    {
        texto: "Pensando no futuro, qual pergunta mais despertaria sua curiosidade?",
        opcoes: [
            ["tecnologia", "Quais tecnologias vão mudar a forma como vivemos e trabalhamos?"],
            ["pessoas", "Como podemos melhorar as relações e a vida em sociedade?"],
            ["criatividade", "Quais novas formas de criar e comunicar ainda podemos inventar?"],
            ["negocios", "Como transformar uma boa ideia em um projeto sustentável?"],
            ["ciencias", "O que ainda não sabemos sobre o mundo e podemos descobrir?"],
            ["estetica", "Como novas práticas podem melhorar o cuidado e o bem-estar?"]
        ]
    }
];

const LETRAS = ["A", "B", "C", "D", "E", "F"];

let respostas = new Array(PERGUNTAS.length).fill(null);
let ordens = [];
let atual = 0;

const telaInicio = document.getElementById("tela-inicio");
const telaTeste = document.getElementById("tela-teste");
const telaResultado = document.getElementById("tela-resultado");

const numeroQuestao = document.getElementById("numero-questao");
const porcentagem = document.getElementById("porcentagem");
const progresso = document.getElementById("progresso");
const pergunta = document.getElementById("pergunta");
const opcoes = document.getElementById("opcoes");
const botaoVoltar = document.getElementById("botao-voltar");
const botaoProxima = document.getElementById("botao-proxima");

// Embaralha uma lista (para a mesma área não ficar sempre na mesma letra)
function embaralhar(lista) {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = copia[i];
        copia[i] = copia[j];
        copia[j] = temp;
    }
    return copia;
}

// Sorteia a ordem das alternativas uma vez por teste
// (assim a ordem não muda quando a pessoa volta numa pergunta)
function sortearOrdens() {
    ordens = PERGUNTAS.map(function (q) {
        return embaralhar(q.opcoes);
    });
}

function mostrarTela(tela) {
    [telaInicio, telaTeste, telaResultado].forEach(function (t) {
        t.classList.add("escondida");
    });
    tela.classList.remove("escondida");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function mostrarPergunta() {
    const respondidas = respostas.filter(function (r) { return r !== null; }).length;
    const pct = Math.round((respondidas / PERGUNTAS.length) * 100);

    numeroQuestao.textContent = "Pergunta " + (atual + 1) + " de " + PERGUNTAS.length;
    porcentagem.textContent = pct + "%";
    progresso.style.width = pct + "%";
    pergunta.textContent = PERGUNTAS[atual].texto;

    opcoes.innerHTML = "";
    ordens[atual].forEach(function (opcao, i) {
        const area = opcao[0];
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "opcao";
        botao.setAttribute("aria-pressed", respostas[atual] === area ? "true" : "false");

        const letra = document.createElement("span");
        letra.className = "letra";
        letra.textContent = LETRAS[i];

        const texto = document.createElement("span");
        texto.textContent = opcao[1];

        botao.appendChild(letra);
        botao.appendChild(texto);
        botao.addEventListener("click", function () {
            respostas[atual] = area;
            mostrarPergunta();
        });
        opcoes.appendChild(botao);
    });

    botaoVoltar.disabled = atual === 0;
    botaoProxima.disabled = respostas[atual] === null;
    botaoProxima.textContent = atual === PERGUNTAS.length - 1 ? "Ver resultado" : "Próxima";
}

function mostrarResultado() {
    const pontos = {};
    Object.keys(AREAS).forEach(function (a) { pontos[a] = 0; });
    respostas.forEach(function (r) { if (r) pontos[r]++; });

    const ranking = Object.keys(pontos).sort(function (a, b) {
        return pontos[b] - pontos[a];
    });

    const dados = AREAS[ranking[0]];
    document.getElementById("resultado-emoji").textContent = dados.icone;
    document.getElementById("resultado-area").textContent = dados.nome;
    document.getElementById("resultado-texto").textContent = dados.descricao;
    document.getElementById("resultado-perfil").textContent = dados.perfil;

    const lista = document.getElementById("resultado-carreiras");
    lista.innerHTML = "";
    dados.sugestoes.forEach(function (s) {
        const li = document.createElement("li");
        li.textContent = s;
        lista.appendChild(li);
    });

    const medalhas = ["🥇", "🥈", "🥉"];
    const rank = document.getElementById("ranking");
    rank.innerHTML = "";
    ranking.forEach(function (area, i) {
        const li = document.createElement("li");

        const nome = document.createElement("span");
        nome.textContent = (medalhas[i] || (i + 1) + "º") + " " + AREAS[area].icone + " " + AREAS[area].nome;

        const barra = document.createElement("div");
        barra.className = "ranking-barra";
        const cheio = document.createElement("div");
        cheio.style.width = (pontos[area] / PERGUNTAS.length) * 100 + "%";
        barra.appendChild(cheio);

        const valor = document.createElement("b");
        valor.textContent = pontos[area] + "/" + PERGUNTAS.length;

        li.appendChild(nome);
        li.appendChild(barra);
        li.appendChild(valor);
        rank.appendChild(li);
    });

    mostrarTela(telaResultado);
}

function comecar() {
    respostas = new Array(PERGUNTAS.length).fill(null);
    atual = 0;
    sortearOrdens();
    mostrarPergunta();
    mostrarTela(telaTeste);
}

document.getElementById("botao-comecar").addEventListener("click", comecar);

botaoVoltar.addEventListener("click", function () {
    if (atual > 0) {
        atual--;
        mostrarPergunta();
    }
});

botaoProxima.addEventListener("click", function () {
    if (respostas[atual] === null) return;
    if (atual < PERGUNTAS.length - 1) {
        atual++;
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
});

document.getElementById("botao-refazer").addEventListener("click", function () {
    mostrarTela(telaInicio);
});
