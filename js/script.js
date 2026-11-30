// Dados do quiz: cada área do ENEM contém exatamente 5 questões.
const questionBank = {
  'Linguagens e Códigos': [
    {
      question: 'Em diferentes regiões do Brasil, um mesmo alimento recebe nomes distintos — como mandioca, aipim ou macaxeira — sem que isso comprometa a comunicação entre os falantes. Do mesmo modo, expressões típicas de comunidades digitais jovens convivem com registros mais formais em ambientes acadêmicos e profissionais. A sociolinguística demonstra que essas diferenças não representam falhas no domínio do idioma, mas formas legítimas de adaptação comunicativa. O fenômeno linguístico abordado no texto evidencia que a diversidade de usos da língua portuguesa no Brasil reflete',
      options: ['A) o empobrecimento gradual da norma-padrão diante do avanço das mídias digitais.', 'B) a necessidade de unificar o vocabulário nacional para evitar ambiguidades regionais.', 'C) a identidade cultural e histórica dos grupos sociais, sem hierarquia entre as variantes.', 'D) o distanciamento definitivo entre a modalidade oral e os registros escritos formais.', 'E) a substituição das expressões tradicionais por estrangeirismos tecnológicos.'],
      answer: 2,
      explanation: 'A resposta correta é C, porque a sociolinguística entende que as variedades linguísticas expressam identidades culturais e históricas, sem hierarquia entre variantes.'
    },
    {
      question: '"Doe sangue, compartilhe vida. Uma única doação pode ajudar até quatro pessoas que aguardam por cirurgias ou tratamentos de emergência. Procure o hemocentro mais próximo da sua cidade, leve um documento oficial com foto e faça parte dessa corrente solidária hoje mesmo." Na construção desse texto de campanha institucional, predomina a função conativa (ou apelativa) da linguagem, evidenciada pelo emprego de',
      options: ['A) adjetivos subjetivos que expressam exclusivamente as emoções do emissor.', 'B) verbos no modo imperativo para persuadir o interlocutor a adotar uma atitude.', 'C) termos técnicos da área médica para comprovar a eficácia das transfusões.', 'D) explicações metalinguísticas sobre o funcionamento dos bancos de sangue.', 'E) rimas e recursos sonoros voltados ao entretenimento estético do leitor.'],
      answer: 1,
      explanation: 'A resposta correta é B, porque o texto usa verbos no imperativo (“procure”, “leve”, “faça”) para convencer o leitor a agir.'
    },
    {
      question: 'As plataformas digitais utilizam sistemas de recomendação baseados em algoritmos que registram curtidas, tempo de visualização e compartilhamentos de cada usuário. Embora essa tecnologia facilite o encontro de conteúdos alinhados aos interesses individuais, pesquisadores apontam a formação das chamadas "bolhas informacionais", ambientes virtuais nos quais o indivíduo passa a ter contato quase exclusivo com opiniões semelhantes às suas. De acordo com a análise apresentada, o funcionamento desses algoritmos impacta a formação crítica dos leitores ao',
      options: ['A) eliminar a circulação de notícias falsas nos ambientes virtuais contemporâneos.', 'B) garantir o acesso igualitário a fontes científicas e jornalísticas diversificadas.', 'C) estimular o debate plural entre grupos com posicionamentos políticos opostos.', 'D) restringir o contato com perspectivas divergentes por meio da filtragem de conteúdo.', 'E) substituir a leitura interpretativa pela memorização automática de dados.'],
      answer: 3,
      explanation: 'A resposta correta é D, porque os algoritmos filtram conteúdos parecidos e reduzem a exposição a opiniões divergentes, limitando a formação crítica.'
    },
    {
      question: 'Na década de 1920, jovens artistas e escritores brasileiros promoveram um movimento de renovação estética que questionava o academicismo vigente até então. Em vez de imitar modelos europeus clássicos ou buscar uma linguagem excessivamente rebuscada, esses autores passaram a incorporar o falar cotidiano, o humor e elementos da cultura popular urbana e rural em suas produções literárias. A proposta estética descrita no texto caracterizou-se pela',
      options: ['A) valorização da linguagem coloquial e de temas nacionais em oposição ao rigor formal.', 'B) defesa do retorno aos padrões métricos e mitológicos da Antiguidade Clássica.', 'C) submissão da criação artística às regras gramaticais conservadoras do século XIX.', 'D) exclusão de referências ao cotidiano brasileiro em favor de cenários idealizados.', 'E) priorização da arte pela arte, desvinculada de qualquer transformação social.'],
      answer: 0,
      explanation: 'A resposta correta é A, porque o Modernismo valorizou a linguagem coloquial, temas nacionais e ruptura com o academicismo formal.'
    },
    {
      question: 'Durante décadas, intervenções visuais realizadas em muros e viadutos das grandes metrópoles foram tratadas exclusivamente como degradação do patrimônio. Com o passar do tempo, o grafite consolidou técnicas próprias, conquistou espaços em galerias e passou a ser reconhecido como expressão legítima da cultura urbana, dialogando diretamente com questões sociais das periferias. A trajetória descrita no texto demonstra que as manifestações artísticas urbanas contemporâneas',
      options: ['A) dependem da autorização prévia de museus tradicionais para adquirir valor estético.', 'B) reproduzem padrões elitistas de consumo cultural típicos dos centros comerciais.', 'C) eliminam as desigualdades socioespaciais existentes entre o centro e a periferia.', 'D) restringem seu alcance comunicativo aos artistas que dominam técnicas acadêmicas.', 'E) ressignificam o espaço público ao transformar estruturas urbanas em suportes de identidade.'],
      answer: 4,
      explanation: 'A resposta correta é E, porque o grafite transforma o espaço urbano em suporte de expressão cultural e identidade, ressignificando a cidade.'
    }
  ],
  Matemática: [
    {
      question: 'Uma loja de informática anunciou um computador portátil pelo preço de R$ 4.000,00. Durante uma campanha promocional de fim de semana, o produto recebeu um desconto de 15% sobre o valor anunciado. Na semana seguinte, devido ao reajuste nos custos de reposição de estoque, o valor promocional sofreu um acréscimo de 10%. Após essas duas alterações percentuais sucessivas, o preço final do computador passou a ser de',
      options: ['A) R$ 3.600,00.', 'B) R$ 3.700,00.', 'C) R$ 3.740,00.', 'D) R$ 3.800,00.', 'E) R$ 3.960,00.'],
      answer: 2,
      explanation: 'A resposta correta é C. Primeiro, 15% de 4000 é 600, então o preço com desconto é 3400. Depois, 10% de 3400 é 340, então 3400 + 340 = 3740. O valor final é R$ 3.740,00.'
    },
    {
      question: 'Uma cooperativa agrícola armazena grãos de milho em silos metálicos com formato de cilindros circulares retos. Um desses silos possui raio interno da base igual a 3 m e altura útil de 10 m. Utilize π ≈ 3,1 para o cálculo. A capacidade máxima de armazenamento desse silo, em metros cúbicos, é igual a',
      options: ['A) 279.', 'B) 285.', 'C) 310.', 'D) 558.', 'E) 930.'],
      answer: 0,
      explanation: 'A resposta correta é A. O volume do cilindro é V = πr²h = 3,1 × 3² × 10 = 3,1 × 9 × 10 = 279 m³.'
    },
    {
      question: 'Em um processo seletivo técnico, a nota final de cada candidato é calculada pela média aritmética ponderada de três avaliações: Redação (peso 3), Conhecimentos Gerais (peso 2) e Conhecimentos Específicos (peso 5). Um candidato obteve nota 8,0 em Redação, 7,0 em Conhecimentos Gerais e 8,6 em Conhecimentos Específicos. A nota final alcançada por esse candidato no processo seletivo foi',
      options: ['A) 7,8.', 'B) 7,9.', 'C) 8,0.', 'D) 8,1.', 'E) 8,3.'],
      answer: 3,
      explanation: 'A resposta correta é D. Calculamos a média ponderada: (8×3 + 7×2 + 8,6×5) / (3 + 2 + 5) = (24 + 14 + 43) / 10 = 81 / 10 = 8,1.'
    },
    {
      question: 'Um serviço de transporte por aplicativo cobra uma taxa fixa inicial de R$ 4,50 por corrida, acrescida de R$ 2,20 por quilômetro percorrido. Ao finalizar um trajeto utilizando esse aplicativo, um passageiro pagou o valor total de R$ 30,90. A distância percorrida pelo passageiro nessa corrida, em quilômetros, foi igual a',
      options: ['A) 11.', 'B) 12.', 'C) 13.', 'D) 14.', 'E) 15.'],
      answer: 1,
      explanation: 'A resposta correta é B. Subtraindo a taxa fixa: 30,90 − 4,50 = 26,40. Dividindo pelo valor por quilômetro: 26,40 ÷ 2,20 = 12. Portanto, a distância foi de 12 km.'
    },
    {
      question: 'Uma urna opaca contém 20 bolas idênticas em tamanho e massa, numeradas sequencialmente de 1 a 20. Retirando-se aleatoriamente uma única bola dessa urna, deseja-se determinar a chance de o número sorteado ser um múltiplo de 3 ou um múltiplo de 5. A probabilidade de a bola retirada apresentar um número múltiplo de 3 ou de 5 é de',
      options: ['A) 25%.', 'B) 30%.', 'C) 35%.', 'D) 40%.', 'E) 45%.'],
      answer: 4,
      explanation: 'A resposta correta é E. Os múltiplos de 3 até 20 são 3, 6, 9, 12, 15, 18 (6 números). Os múltiplos de 5 são 5, 10, 15, 20 (4 números). O número 15 aparece em ambos, então há 9 números distintos. 9/20 = 45%.'
    }
  ],
  'Ciências Humanas': [
    {
      question: 'A independência do Brasil, em 1822, pode ser compreendida como um processo histórico marcado pela disputa entre interesses locais e a manutenção da estrutura política colonial. Nesse contexto, a ruptura com o domínio português foi influenciada, principalmente, por',
      options: ['A) a pressão direta das elites brasileiras, que desejavam autonomia política e econômica.', 'B) a conquista do território por exércitos europeus aliados ao Brasil.', 'C) o fim imediato da escravidão no território nacional.', 'D) a transferência da Corte portuguesa para o Rio de Janeiro em 1808.', 'E) a criação de assembleias populares que eliminaram qualquer forma de monarquia.'],
      answer: 0,
      explanation: 'A resposta correta é A, porque as elites brasileiras buscavam autonomia política e econômica e, ao longo do processo, pressionaram por uma separação do domínio português.'
    },
    {
      question: 'Durante o período imperial brasileiro, a mão de obra escravizada foi decisiva para o funcionamento de diversas atividades econômicas. A abolição da escravatura, no século XIX, foi resultado de um conjunto de pressões sociais e políticas, entre elas',
      options: ['A) a atuação do movimento abolicionista e o desgaste da escravidão como sistema econômico.', 'B) o fim definitivo do trafico atlântico de pessoas após a independência.', 'C) a implementação de leis que ampliaram o trabalho assalariado nas zonas rurais.', 'D) a aliança entre senhores de terras e lideranças religiosas para preservar o sistema.', 'E) a criação de colônias de trabalhadores livres na região amazônica.'],
      answer: 0,
      explanation: 'A resposta correta é A, porque a escravidão foi questionada por movimentos abolicionistas e por transformações econômicas e políticas.'
    },
    {
      question: 'Em um Estado democrático, a divisão de poderes é fundamental para evitar abusos de autoridade. Nesse contexto, o Poder Legislativo é responsável por',
      options: ['A) julgar conflitos e garantir a aplicação da lei.', 'B) administrar o país e executar as políticas públicas.', 'C) elaborar e aprovar leis por meio do Congresso Nacional.', 'D) controlar diretamente os tribunais e os militares.', 'E) escolher os ministros do Supremo Tribunal Federal.'],
      answer: 2,
      explanation: 'A resposta correta é C, porque o Poder Legislativo é o responsável pela criação e aprovação de leis.'
    },
    {
      question: 'A Primeira Guerra Mundial começou em 1914 após uma sequência de conflitos diplomáticos e rivalidades entre potências europeias. Um dos eventos que desencadeou diretamente o conflito foi',
      options: ['A) a Revolução Russa de 1917.', 'B) o assassinato do arquiduque Francisco Ferdinando.', 'C) a queda da Bastilha em 1789.', 'D) a assinatura do Tratado de Versalhes.', 'E) a criação da Liga das Nações.'],
      answer: 1,
      explanation: 'A resposta correta é B, porque o assassinato do arquiduque Francisco Ferdinando foi o gatilho imediato para o início da guerra.'
    },
    {
      question: 'A democracia é um sistema político em que o poder é exercido por meio da participação popular. Esse modelo se diferencia de regimes autoritários porque',
      options: ['A) concentra o poder em uma única instituição religiosa.', 'B) permite a participação dos cidadãos na escolha de representantes e na fiscalização do poder.', 'C) proíbe qualquer forma de expressão pública.', 'D) elimina o papel de partidos políticos no Estado.', 'E) exige que as decisões sejam tomadas apenas pelos militares.'],
      answer: 1,
      explanation: 'A resposta correta é B, porque a democracia envolve participação popular, eleições e controle do poder pelos cidadãos.'
    }
  ],
  'Ciências da Natureza': [
    {
      question: 'O lançamento contínuo de esgoto doméstico sem tratamento e o escoamento de fertilizantes agrícolas ricos em nitrogênio e fósforo para dentro de um lago provocaram uma rápida multiplicação de algas na superfície da água. Poucas semanas depois, observou-se o escurecimento da água, mau cheiro intenso e a morte de grande quantidade de peixes. O morticínio de peixes observado nesse ecossistema aquático é causado diretamente pela',
      options: ['A) redução da temperatura da água provocada pelo bloqueio parcial da luz solar.', 'B) intoxicação imediata dos peixes causada pela ingestão direta de nitrogênio gasoso.', 'C) proliferação de bactérias aeróbicas decompositoras que esgotam o oxigênio dissolvido.', 'D) elevação excessiva da salinidade do lago devido à dissolução dos fertilizantes.', 'E) competição direta entre os peixes e as algas superficiais pelos nutrientes minerais.'],
      answer: 2,
      explanation: 'A resposta correta é C, porque o excesso de matéria orgânica e nutrientes favorece a decomposição bacteriana, que consome oxigênio dissolvido e causa a morte dos peixes.'
    },
    {
      question: 'As vacinas modernas contêm antígenos inativados, fragmentos proteicos ou instruções genéticas que simulam a presença de um agente infeccioso no organismo humano sem causar a forma grave da doença. Ao entrar em contato com esses componentes, o sistema imunológico ativa linfócitos específicos e produz anticorpos direcionados ao invasor. A proteção duradoura conferida pela vacinação deve-se à capacidade do organismo de',
      options: ['A) gerar células de memória imunológica que respondem rapidamente em contatos futuros.', 'B) manter níveis máximos de febre contínua para impedir a multiplicação de vírus.', 'C) substituir permanentemente os glóbulos vermelhos por células de defesa no sangue.', 'D) neutralizar qualquer tipo de bactéria ou vírus por meio de antibióticos naturais.', 'E) impedir fisicamente a entrada de microrganismos pelas vias respiratórias e digestórias.'],
      answer: 0,
      explanation: 'A alternativa correta é A, pois a vacinação estimula a formação de células de memória, que aceleram a resposta em futuras exposições ao agente infeccioso.'
    },
    {
      question: 'Solos agrícolas em regiões tropicais frequentemente apresentam elevada acidez natural (baixo pH), condição que dificulta a absorção de nutrientes essenciais pelas raízes das plantas e favorece a solubilização de alumínio tóxico. Para corrigir esse problema antes do plantio, os agrônomos aplicam a técnica da calagem, que consiste na incorporação de calcário (CaCO3) moído ao solo. A eficácia dessa prática agrícola ocorre porque o componente adicionado atua quimicamente como um',
      options: ['A) óxido ácido que reage com a água da chuva para liberar íons hidrônio (H3O+).', 'B) sal de caráter básico que neutraliza o excesso de íons H+, elevando o pH do solo.', 'C) catalisador metálico que acelera a evaporação dos ácidos orgânicos presentes na terra.', 'D) hidrocarboneto apolar que impermeabiliza as raízes contra a absorção de substâncias ácidas.', 'E) ácido forte capaz de dissolver os minerais argilosos e acidificar ainda mais o substrato.'],
      answer: 1,
      explanation: 'A resposta correta é B, porque o calcário é uma base e neutraliza a acidez do solo, elevando o pH e reduzindo o alumínio tóxico.'
    },
    {
      question: 'Em uma residência, um chuveiro elétrico de potência nominal igual a 5500 W é utilizado diariamente durante 24 minutos no total. Considere um mês comercial de 30 dias e uma tarifa de energia elétrica de R$ 0,80 por kWh consumido. O custo mensal referente exclusivamente ao funcionamento desse chuveiro elétrico corresponde a',
      options: ['A) R$ 44,00.', 'B) R$ 52,80.', 'C) R$ 66,00.', 'D) R$ 79,20.', 'E) R$ 88,00.'],
      answer: 1,
      explanation: 'A resposta correta é B. Primeiro, a energia consumida por dia é 5,5 kW × 0,4 h = 2,2 kWh. Por mês: 2,2 × 30 = 66 kWh. O custo é 66 × 0,80 = R$ 52,80.'
    },
    {
      question: 'Fones de ouvido equipados com cancelamento ativo de ruído possuem microfones externos que captam continuamente os sons indesejados do ambiente, como o barulho de motores de ônibus ou aviões. Um processador interno analisa esse som e gera instantaneamente uma onda sonora artificial com a mesma frequência e amplitude do ruído captado, porém com fase invertida em 180°. O fenômeno ondulatório responsável pela atenuação perceptível do barulho externo nesses dispositivos é a',
      options: ['A) difração das ondas sonoras ao contornarem as estruturas internas do fone.', 'B) refração do som ao atravessar meios materiais com densidades diferentes.', 'C) polarização transversal das vibrações mecânicas emitidas pelo ambiente.', 'D) ressonância acústica que amplifica as frequências graves no canal auditivo.', 'E) interferência destrutiva entre as ondas sonoras do ambiente e as geradas pelo fone.'],
      answer: 4,
      explanation: 'A alternativa correta é E, pois ondas com mesma frequência, amplitude e fase oposta se combinam por interferência destrutiva, reduzindo o ruído percebido.'
    }
  ],
  Redação: [
    {
      question: 'A elaboração de uma redação dissertativa exige que o autor mantenha coerência entre as ideias e a tese defendida. Nesse sentido, a introdução deve',
      options: ['A) apresentar o tema e anunciar a ideia central que será desenvolvida.', 'B) repetir argumentos já usados na conclusão para reforçar a estrutura.', 'C) divulgar dados estatísticos sem qualquer relação com o tema.', 'D) desconsiderar o contexto social para focar apenas em opiniões pessoais.', 'E) limitar-se a uma pergunta sem encaminhar a argumentação.'],
      answer: 0,
      explanation: 'A resposta correta é A, porque a introdução apresenta o tema e anuncia a tese, funcionando como guia para o desenvolvimento do texto.'
    },
    {
      question: 'Em uma redação, o uso de conectivos é importante porque eles',
      options: ['A) tornam o texto mais longo, mesmo sem acrescentar sentido.', 'B) organizam as ideias e estabelecem relações de sequência, contraste e conclusão.', 'C) substituem a necessidade de argumentos e exemplos.', 'D) eliminam a necessidade de uma tese bem definida.', 'E) tornam a linguagem informal e pouco objetiva.'],
      answer: 1,
      explanation: 'A resposta correta é B, porque os conectivos ajudam a articular ideias e a garantir a coesão e a organização do texto.'
    },
    {
      question: 'A redação que busca defender uma posição sobre um tema deve apresentar argumentos consistentes e embasados. Nesse contexto, exemplos concretos e dados relevantes',
      options: ['A) tornam a argumentação mais forte e confiável.', 'B) aumentam a necessidade de metáforas exageradas.', 'C) substituem completamente a tese no desenvolvimento.', 'D) deixam o texto mais superficial e disperso.', 'E) tornam desnecessária a conclusão final.'],
      answer: 0,
      explanation: 'A resposta correta é A, pois exemplos e dados sustentam a tese e dão maior embasamento ao texto argumentativo.'
    },
    {
      question: 'Ao finalizar uma redação dissertativa, é importante que a conclusão',
      options: ['A) traga somente uma pergunta para manter o leitor em dúvida.', 'B) encerre o texto com síntese e reforço da tese defendida.', 'C) introduza um tema totalmente novo e sem relação com o argumento.', 'D) ignore os pontos principais tratados no desenvolvimento.', 'E) reduza a argumentação a frases curtas sem sentido.'],
      answer: 1,
      explanation: 'A resposta correta é B, porque a conclusão sintetiza e reforça a ideia central, fechando o texto de forma clara e articulada.'
    },
    {
      question: 'Em uma redação formal, a linguagem deve ser clara e objetiva. Isso significa que o texto deve',
      options: ['A) priorizar ideias vagas e generalizações amplas.', 'B) usar linguagem precisa, adequada ao tema e sem excesso de improviso.', 'C) repetir o mesmo argumento várias vezes para aumentar o comprimento.', 'D) evitar qualquer menção a fatos ou evidências.', 'E) focar apenas em elementos emocionais sem desenvolvimento.'],
      answer: 1,
      explanation: 'A resposta correta é B, porque a redação formal exige clareza, objetividade e estrutura lógica para transmitir a ideia de forma eficaz.'
    }
  ]
};

// Síntese detalhada da teoria usada nas questões de cada área.
const theoryBank = {
  'Linguagens e Códigos': {
    title: 'Teoria de Linguagens e Códigos',
    items: [
      ['Variação linguística', 'A língua não possui uma única forma correta para todas as situações. Variantes regionais, sociais, culturais e situacionais coexistem e podem ser adequadas conforme o contexto. Isso não significa equivalência absoluta: em textos formais, como uma redação, prevalece a norma-padrão.', 'Exemplo: “mandioca”, “aipim” e “macaxeira” são variações regionais legítimas.'],
      ['Funções da linguagem', 'Em uma campanha, a função conativa ou apelativa procura chamar o leitor à ação. Verbos no imperativo, como “participe”, “ligue” e “doe”, são recursos comuns. Já a função referencial transmite informações, a emotiva revela sentimentos e a metalinguística explica o próprio código.', 'Dica: procure o objetivo do texto — informar, persuadir, emocionar ou explicar.'],
      ['Literatura e contexto', 'No Modernismo brasileiro, especialmente na primeira fase, os autores romperam com modelos excessivamente formais e valorizaram a linguagem coloquial, o humor, a cultura popular e temas nacionais. A obra deve ser analisada junto ao contexto histórico e às escolhas estéticas.', 'Pergunta-chave: como a linguagem da obra constrói a identidade brasileira?'],
      ['Leitura digital', 'Algoritmos analisam curtidas, tempo de visualização e compartilhamentos para recomendar conteúdos semelhantes aos interesses do usuário. Esse mecanismo pode formar bolhas informacionais e limitar o contato com opiniões diferentes.', 'Dica: compare fontes, autores e perspectivas antes de aceitar uma informação.']
    ]
  },
  'Matemática': {
    title: 'Teoria de Matemática',
    items: [
      ['Porcentagem', 'Porcentagem representa uma fração de 100. Para calcular um acréscimo de p%, multiplique por (1 + p/100); para um desconto, use (1 − p/100). Em alterações sucessivas, aplique um fator de cada vez, pois não se soma diretamente as porcentagens.', 'Exemplo: desconto de 15% seguido de acréscimo de 10% em R$ 4.000: 4.000 × 0,85 × 1,10 = R$ 3.740.'],
      ['Geometria espacial', 'No cilindro circular reto, o volume é V = πr²h. Primeiro identifique raio, altura e unidade. Se houver diâmetro, divida-o por dois para obter o raio. Converta todas as medidas para uma mesma unidade antes de calcular.', 'Exemplo: r = 3 m, h = 10 m e π ≈ 3,1 → V = 3,1 × 9 × 10 = 279 m³.'],
      ['Média ponderada', 'Em uma média ponderada, cada nota é multiplicada pelo peso correspondente. Some todos os produtos e depois divida pela soma dos pesos. Valores com maior peso influenciam mais o resultado final.', 'Exemplo: (8×3 + 7×2 + 8,6×5) ÷ 10 = 8,1.'],
      ['Funções e probabilidade', 'A função afim pode ser escrita como y = ax + b: b é o valor inicial e a indica a variação por unidade. Na probabilidade, calcule casos favoráveis sobre casos possíveis. Se há interseção, use o princípio da inclusão-exclusão.', 'Exemplo: P(múltiplo de 3 ou 5) = (6 + 4 − 1) ÷ 20 = 45%.']
    ]
  },
  'Ciências Humanas': {
    title: 'Teoria de Ciências Humanas',
    items: [
      ['Independência do Brasil', 'A independência de 1822 não foi apenas uma decisão individual de Dom Pedro I. Ela envolveu elites agrárias e comerciais, interesses portugueses, preocupações fiscais, pressão popular e o temor de uma fragmentação territorial semelhante à ocorrida na América espanhola.', 'Evite a ideia simplificada de que a independência rompeu todas as estruturas coloniais.'],
      ['Escravidão e abolição', 'A escravidão sustentou a economia escravista até o século XIX. Sua abolição reuniu ações de escravizados fugitivos e quilombolas, associações abolicionistas, imprensa, políticos e mudanças econômicas. A Lei Áurea não garantiu, isoladamente, inclusão social aos libertos.', 'Dica: diferencie emancipação jurídica da conquista efetiva de direitos e cidadania.'],
      ['Poder Legislativo', 'No Estado democrático, os poderes são independentes e harmônicos. O Legislativo cria e altera leis, fiscaliza o Executivo e representa o povo por meio dos representantes eleitos. O Executivo administra e executa políticas; o Judiciário julga conflitos e aplica as leis.', 'Exemplo: uma proposta aprovada pela Câmara e pelo Senado chega ao Executivo para sanção ou veto.'],
      ['Primeira Guerra Mundial', 'O conflito surgiu de rivalidades imperialistas, nacionalismos, disputas por mercados e alianças militares na Europa. O assassinato de Francisco Ferdinando em 1914 foi o estopim imediato, não a única causa. Tríplice Aliança e Tríplice Entente foram grupos rivais.', 'Lembre: estopim é o fato imediato; causas são processos anteriores e estruturais.']
    ]
  },
  'Ciências da Natureza': {
    title: 'Teoria de Ciências da Natureza',
    items: [
      ['Ecologia e eutrofização', 'O excesso de nitrogênio e fósforo favorece a proliferação de algas. Quando elas morrem, a decomposição bacteriana consome oxigênio dissolvido. Esse processo pode produzir anoxia, mau cheiro e morte de peixes. A origem pode ser esgoto e fertilizantes.', 'Diferencie causa: nutrientes iniciam o desequilíbrio; decomposição bacteriana provoca falta de oxigênio.'],
      ['Sistema imunológico', 'Vacinas apresentam antígenos inativados, fragmentos ou instruções genéticas ao organismo sem causar a doença grave. Isso ativa linfócitos e anticorpos. As células de memória permitem resposta mais rápida e específica em nova exposição ao patógeno.', 'Não confunda vacinação com antibioticoterapia: antibióticos atuam principalmente contra bactérias.'],
      ['Solo e química', 'O calcário, CaCO₃, possui caráter básico. Ele reage com H⁺ presentes no solo, reduzindo a acidez e elevando o pH. Assim, diminui o alumínio tóxico e melhora a disponibilidade de nutrientes para as plantas.', 'Sinal de acidez elevada: baixo pH e dificuldade de absorção de nutrientes.'],
      ['Energia e ondas', 'Energia elétrica é obtida por potência × tempo. A potência em kW multiplicada pelas horas resulta em kWh. Em cancelamento de ruído, uma onda invertida pode se combinar com o som externo por interferência destrutiva, reduzindo sua intensidade.', 'Exemplo: 5,5 kW × 0,4 h × 30 dias × R$ 0,80 = R$ 52,80.']
    ]
  },
  'Redação': {
    title: 'Teoria de Redação',
    items: [
      ['Estrutura dissertativa', 'A introdução contextualiza o tema e apresenta a tese. O desenvolvimento explica e comprova a tese por meio de argumentos. A conclusão retoma a discussão e, na redação ENEM, deve apresentar proposta de intervenção detalhada.', 'No ENEM: ação, agente, meio/modo, finalidade e detalhamento.'],
      ['Tese e argumentação', 'Tese é a posição defendida pelo autor. Argumentos são razões que sustentam essa posição. Dados estatísticos, citações, exemplos históricos, fatos atuais e explicações causais tornam a defesa mais consistente.', 'Evite afirmações vagas como “isso é ruim”. Explique por que e como o problema acontece.'],
      ['Coesão textual', 'Conectivos organizam as relações do texto: causa, consequência, contraste, adição, tempo e conclusão. Coesão é a ligação formal entre partes; coerência é a harmonia lógica das ideias e a ausência de contradições.', 'Exemplo: “porque” indica causa; “porém” indica oposição; “portanto” indica conclusão.'],
      ['Linguagem e revisão', 'A redação formal exige vocabulário preciso, frases claras, impessoalidade adequada e uso correto da norma-padrão. Antes de finalizar, revise concordância, pontuação, ortografia, progressão argumentativa e repetição desnecessária.', 'Pergunta final: cada parágrafo desenvolve claramente a tese apresentada na introdução?']
    ]
  }
};

// Seleciona os elementos da interface.
const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const startQuizButton = document.getElementById('start-quiz');
const backHomeButton = document.getElementById('back-home');
const subjectButtons = document.querySelectorAll('.subject-btn');
const quizTitle = document.getElementById('quiz-title');
const progressIndicator = document.getElementById('progress-indicator');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const answerList = document.getElementById('answer-list');
const explanation = document.getElementById('explanation');
const nextQuestionButton = document.getElementById('next-question');
const resultPanel = document.getElementById('result-panel');
const resultText = document.getElementById('result-text');
const playAgainButton = document.getElementById('play-again');
const progressFill = document.getElementById('progress-fill');
const theoryTitle = document.getElementById('theory-title');
const theoryContent = document.getElementById('theory-content');

// Estado da aplicação.
let selectedSubject = 'Linguagens e Códigos';
let currentQuestionIndex = 0;
let answered = false;
let correctAnswers = 0;

// Mostra a tela inicial do site.
function showHomeScreen() {
  quizScreen.classList.add('hidden');
  homeScreen.classList.remove('hidden');
  currentQuestionIndex = 0;
  answered = false;
  correctAnswers = 0;
  resultPanel.classList.add('hidden');
  nextQuestionButton.classList.add('hidden');
  progressFill.style.width = '0%';
  loadTheory();
}

// Carrega a questão atual da matéria selecionada.
function loadQuestion() {
  const questions = questionBank[selectedSubject];
  const currentQuestion = questions[currentQuestionIndex];

  quizTitle.textContent = `Matéria: ${selectedSubject}`;
  progressIndicator.textContent = `${currentQuestionIndex + 1}/${questions.length}`;
  questionNumber.textContent = `Questão ${currentQuestionIndex + 1}`;
  questionText.textContent = currentQuestion.question;

  answerList.innerHTML = '';
  explanation.classList.add('hidden');
  explanation.innerHTML = '';
  nextQuestionButton.classList.add('hidden');
  resultPanel.classList.add('hidden');
  answered = false;
  const percentage = ((currentQuestionIndex + 1) / questions.length) * 100;
  progressFill.style.width = `${percentage}%`;

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-btn';
    button.textContent = option;

    button.addEventListener('click', () => handleAnswer(button, index, currentQuestion));
    answerList.appendChild(button);
  });

  loadTheory();
}

// Carrega a teoria da matéria selecionada.
function loadTheory() {
  const theory = theoryBank[selectedSubject];

  theoryTitle.textContent = theory.title;
  theoryContent.innerHTML = '';

  theory.items.forEach(([title, content], index) => {
    const item = document.createElement('article');
    item.className = 'theory-item';
    if (index === 0) item.classList.add('open');

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'theory-toggle';
    toggle.setAttribute('aria-expanded', index === 0 ? 'true' : 'false');

    const itemTitle = document.createElement('strong');
    itemTitle.textContent = title;

    const toggleIcon = document.createElement('span');
    toggleIcon.className = 'theory-toggle-icon';
    toggleIcon.setAttribute('aria-hidden', 'true');
    toggleIcon.textContent = '+';

    toggle.append(itemTitle, toggleIcon);

    const itemContent = document.createElement('div');
    itemContent.className = 'theory-detail';
    itemContent.innerHTML = `<p>${content}</p>`;

    toggle.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');

      theoryContent.querySelectorAll('.theory-item').forEach((card) => {
        card.classList.remove('open');
        card.querySelector('.theory-toggle').setAttribute('aria-expanded', 'false');
        card.querySelector('.theory-toggle-icon').textContent = '+';
      });

      if (willOpen) {
        item.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
        toggleIcon.textContent = '−';
      }
    });

    item.append(toggle, itemContent);
    theoryContent.appendChild(item);
  });
}

// Mostra a tela do quiz e carrega a primeira questão da matéria escolhida.
function showQuizScreen() {
  homeScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  currentQuestionIndex = 0;
  answered = false;
  correctAnswers = 0;
  resultPanel.classList.add('hidden');
  nextQuestionButton.classList.add('hidden');
  progressFill.style.width = '0%';
  loadQuestion();
}

// Verifica a resposta escolhida e mostra a explicação logo em seguida.
function handleAnswer(selectedButton, selectedIndex, currentQuestion) {
  if (answered) {
    return;
  }

  answered = true;
  const isCorrect = selectedIndex === currentQuestion.answer;

  if (isCorrect) {
    correctAnswers += 1;
  }

  const buttons = document.querySelectorAll('.answer-btn');

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === currentQuestion.answer) {
      button.classList.add('correct');
    }

    if (index === selectedIndex && index !== currentQuestion.answer) {
      button.classList.add('wrong');
    }
  });

  explanation.classList.remove('hidden');
  explanation.innerHTML = `
    <strong>${isCorrect ? 'Resposta correta!' : 'Resposta incorreta.'}</strong><br>
    ${currentQuestion.explanation}
  `;

  if (currentQuestionIndex < questionBank[selectedSubject].length - 1) {
    nextQuestionButton.textContent = 'Próxima questão';
  } else {
    nextQuestionButton.textContent = 'Finalizar';
  }

  nextQuestionButton.classList.remove('hidden');
}

function showResult() {
  const totalQuestions = questionBank[selectedSubject].length;
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  resultText.textContent = `Você acertou ${correctAnswers} de ${totalQuestions} questões (${percentage}%).`;
  resultPanel.classList.remove('hidden');
  nextQuestionButton.classList.add('hidden');
  explanation.classList.add('hidden');
  answerList.innerHTML = '';
}

// Avança para a próxima pergunta ou volta para o início ao terminar.
function nextQuestion() {
  if (currentQuestionIndex < questionBank[selectedSubject].length - 1) {
    currentQuestionIndex += 1;
    loadQuestion();
    return;
  }

  showResult();
}

// Seleção da área do ENEM na tela inicial.
subjectButtons.forEach((button) => {
  button.addEventListener('click', () => {
    selectedSubject = button.dataset.subject;

    subjectButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    loadTheory();
  });
});

startQuizButton.addEventListener('click', showQuizScreen);
backHomeButton.addEventListener('click', showHomeScreen);
nextQuestionButton.addEventListener('click', nextQuestion);
playAgainButton.addEventListener('click', showQuizScreen);
loadTheory();
