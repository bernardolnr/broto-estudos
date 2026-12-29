const T = (title, intro, body, facts) => ({ title, intro, body, facts,
  questions: [
    ...facts.map(([, question, answer, wrong1, wrong2]) => ({ text: question, options: [answer, wrong1, wrong2], correct: 0 })),
    ...facts.map(([, , answer, , , written]) => ({ text: written, answer }))
  ]
});

// shortcut: a base geral tem dois temas por matéria; ampliar os três temas específicos de cada série conforme a BNCC.
const subjects = [
  { name: "História", icon: "📜", topics: [
    T("Brasil colonial", "Antes de 1500, diversos povos indígenas já viviam no território que hoje chamamos Brasil, com línguas, costumes e formas próprias de organização.", "A chegada dos portugueses iniciou um processo de colonização. A economia colonial passou por ciclos como o açúcar e a mineração, sustentados pela exploração do trabalho indígena e pela escravização de africanos. Estudar esse período também é reconhecer as resistências desses povos, não apenas as ações dos colonizadores.", [
      ["Povos indígenas habitavam o território antes dos portugueses.", "Quem vivia aqui antes dos portugueses?", "Povos indígenas", "Romanos", "Vikings", "Escreva como chamamos os povos que já viviam aqui antes da colonização."],
      ["A chegada portuguesa ocorreu em 1500.", "Em que ano os portugueses chegaram ao Brasil?", "1500", "1700", "1822", "Escreva o ano da chegada portuguesa."],
      ["O açúcar foi um produto importante da economia colonial.", "Qual produto marcou a economia colonial no Nordeste?", "Açúcar", "Petróleo", "Café solúvel", "Escreva o produto feito da cana que marcou o período colonial."],
      ["Muitas pessoas africanas foram escravizadas e trazidas à força.", "De qual continente vieram pessoas escravizadas para o Brasil colonial?", "África", "Europa", "Oceania", "Escreva o continente de origem de muitas pessoas trazidas à força."],
      ["Quilombos foram espaços de resistência à escravidão.", "Como se chamavam comunidades de resistência formadas por pessoas negras?", "Quilombos", "Capitanias", "Impérios", "Escreva o nome dessas comunidades de resistência."]
    ]),
    T("Napoleão e as revoluções", "A Revolução Francesa começou em 1789 e questionou o poder absoluto da monarquia. Suas ideias de liberdade e igualdade influenciaram debates em muitos países.", "Napoleão Bonaparte ganhou destaque após a revolução e tornou-se imperador da França. Seu governo promoveu reformas, como o Código Civil, mas também travou guerras pela Europa. Separar as ideias revolucionárias das ações de Napoleão ajuda a entender por que esse período foi tão contraditório.", [
      ["A Revolução Francesa começou em 1789.", "Em que ano começou a Revolução Francesa?", "1789", "1500", "1914", "Escreva o ano de início da Revolução Francesa."],
      ["Napoleão foi imperador da França.", "De qual país Napoleão foi imperador?", "França", "Brasil", "Inglaterra", "Escreva o país governado por Napoleão."],
      ["A França era uma monarquia antes da revolução.", "Qual forma de governo foi questionada pelos revolucionários franceses?", "Monarquia", "República", "Democracia direta", "Escreva a forma de governo combatida na Revolução Francesa."],
      ["O Código Civil organizou leis durante o governo de Napoleão.", "Como ficou conhecido o conjunto de leis promovido por Napoleão?", "Código Civil", "Código Florestal", "Código Morse", "Escreva o nome do conjunto de leis associado a Napoleão."],
      ["Liberdade foi uma das ideias defendidas na revolução.", "Qual ideia foi defendida na Revolução Francesa?", "Liberdade", "Servidão", "Censura", "Escreva uma ideia central defendida pelos revolucionários franceses."]
    ])
  ] },
  { name: "Português", icon: "✍️", topics: [
    T("Classes de palavras", "As palavras cumprem funções diferentes na frase. Substantivos nomeiam seres e ideias; verbos expressam ações, estados ou fenômenos.", "Adjetivos caracterizam substantivos e ajudam a tornar a mensagem mais precisa. Em “a menina curiosa estuda”, menina é substantivo, curiosa é adjetivo e estuda é verbo. Observar a função no contexto é mais útil do que decorar listas isoladas.", [
      ["Substantivos dão nome a seres, lugares e ideias.", "Que classe de palavras nomeia seres e ideias?", "Substantivo", "Verbo", "Adjetivo", "Escreva a classe da palavra “alegria”."],
      ["Verbos podem indicar ações.", "Que classe indica a ação em “ela corre”?", "Verbo", "Artigo", "Substantivo", "Escreva a classe da palavra “correr”."],
      ["Adjetivos caracterizam substantivos.", "Que classe caracteriza um substantivo?", "Adjetivo", "Verbo", "Pronome", "Escreva a classe da palavra “bonito”."],
      ["Em “casa azul”, azul caracteriza a casa.", "Qual palavra é adjetivo em “casa azul”?", "Azul", "Casa", "Em", "Escreva o adjetivo de “casa azul”."],
      ["Em “Ana canta”, canta é o verbo.", "Qual palavra indica a ação em “Ana canta”?", "Canta", "Ana", "Em", "Escreva o verbo de “Ana canta”."]
    ]),
    T("Pontuação e sentido", "Pontuar não é só marcar pausas: a pontuação organiza as ideias e pode mudar o sentido de uma frase.", "O ponto final encerra uma afirmação; a interrogação sinaliza pergunta; a exclamação pode mostrar surpresa ou intensidade. A vírgula separa elementos de uma lista e ajuda a organizar trechos, mas não deve separar o sujeito de seu verbo em uma frase simples.", [
      ["O ponto de interrogação marca perguntas.", "Qual sinal termina uma pergunta?", "?", ".", "!", "Escreva o sinal de pontuação de uma pergunta."],
      ["O ponto final encerra uma afirmação.", "Qual sinal termina uma afirmação simples?", ".", "?", ",", "Escreva o sinal usado ao fim de uma afirmação."],
      ["A exclamação pode expressar surpresa.", "Qual sinal combina com “Que incrível”?", "!", "?", ",", "Escreva o sinal que pode expressar surpresa."],
      ["A vírgula separa itens de uma lista.", "Qual sinal separa itens em “maçã, pera e uva”?", "Vírgula", "Interrogação", "Ponto final", "Escreva o nome do sinal entre “maçã” e “pera”."],
      ["O ponto e vírgula é representado por ;.", "Qual símbolo representa o ponto e vírgula?", ";", ":", ".", "Escreva o símbolo do ponto e vírgula."]
    ])
  ] },
  { name: "Biologia", icon: "🧬", topics: [
    T("Células e vida", "A célula é a menor unidade capaz de realizar as funções básicas da vida. Há seres com uma célula e outros, como nós, com muitas células.", "A membrana delimita a célula e controla a entrada e saída de substâncias. O núcleo de muitas células guarda o material genético, enquanto as mitocôndrias participam da produção de energia. Células vegetais também têm estruturas como a parede celular e os cloroplastos.", [
      ["A célula é uma unidade básica da vida.", "Qual é a unidade básica dos seres vivos?", "Célula", "Órgão", "Planeta", "Escreva o nome da unidade básica da vida."],
      ["A membrana celular delimita a célula.", "Que estrutura delimita a célula?", "Membrana", "Osso", "Raiz", "Escreva a estrutura que controla a entrada de substâncias na célula."],
      ["O núcleo guarda material genético em muitas células.", "Onde fica o material genético de muitas células?", "Núcleo", "Pulmão", "Folha", "Escreva a estrutura que abriga o DNA em muitas células."],
      ["Mitocôndrias participam da produção de energia.", "Qual estrutura participa da produção de energia celular?", "Mitocôndria", "Parede celular", "Pele", "Escreva o nome da estrutura ligada à produção de energia na célula."],
      ["Cloroplastos participam da fotossíntese nas plantas.", "Qual estrutura vegetal participa da fotossíntese?", "Cloroplasto", "Coração", "Neurônio", "Escreva a estrutura celular onde ocorre a fotossíntese."]
    ]),
    T("Ecossistemas", "Um ecossistema reúne seres vivos e elementos não vivos, como água, solo e luz, em interação. Uma floresta e até uma pequena lagoa são exemplos.", "Produtores, como plantas, usam energia da luz para produzir alimento. Consumidores se alimentam de outros seres; decompositores reciclam matéria orgânica. Se uma parte da cadeia alimentar muda muito, outras também podem ser afetadas. Por isso, preservar habitats ajuda a manter o equilíbrio.", [
      ["Plantas são produtoras em muitas cadeias alimentares.", "Quem costuma produzir alimento usando luz solar?", "Plantas", "Pedras", "Fungos", "Escreva o nome dos seres que fazem fotossíntese na cadeia alimentar."],
      ["Animais que comem plantas são herbívoros.", "Como chamamos animais que se alimentam de plantas?", "Herbívoros", "Carnívoros", "Decompositores", "Escreva o nome dos animais que comem plantas."],
      ["Fungos podem atuar como decompositores.", "Qual grupo ajuda a decompor matéria orgânica?", "Fungos", "Rochas", "Nuvens", "Escreva um grupo de seres que atua na decomposição."],
      ["A água é um componente não vivo do ecossistema.", "Qual destes é um elemento não vivo de um ecossistema?", "Água", "Árvore", "Formiga", "Escreva o componente líquido não vivo presente em ecossistemas."],
      ["Uma cadeia alimentar mostra relações de alimentação.", "Como se chama a sequência de quem se alimenta de quem?", "Cadeia alimentar", "Mapa político", "Linha do tempo", "Escreva o nome dessa sequência de alimentação."]
    ])
  ] },
  { name: "Matemática", icon: "🧮", topics: [
    T("Frações sem mistério", "Uma fração representa partes iguais de um todo. Em 1/4, o número de baixo, denominador, indica quatro partes iguais; o de cima, numerador, indica que pegamos uma.", "Frações equivalentes podem representar a mesma quantidade: 1/2 é igual a 2/4. Para somar frações com o mesmo denominador, somamos os numeradores e mantemos o denominador. Pense em uma pizza dividida em oito fatias: 3/8 mais 2/8 são 5/8 da pizza.", [
      ["O denominador é o número de baixo da fração.", "Qual é o denominador de 3/8?", "8", "3", "11", "Escreva o número de baixo em 3/8."],
      ["O numerador é o número de cima.", "Qual é o numerador de 3/8?", "3", "8", "11", "Escreva o número de cima em 3/8."],
      ["A metade de 20 é 10.", "Quanto é 1/2 de 20?", "10", "5", "20", "Escreva a metade de 20."],
      ["Um quarto de 12 é 3.", "Quanto é 1/4 de 12?", "3", "4", "6", "Escreva um quarto de 12."],
      ["Com o mesmo denominador, 2/7 + 3/7 = 5/7.", "Quanto é 2/7 + 3/7?", "5/7", "5/14", "6/7", "Escreva o resultado de 2/7 + 3/7 como fração."]
    ]),
    T("Porcentagem no dia a dia", "Porcentagem significa “por cento”: 25% são 25 partes em cada 100. Ela aparece em descontos, pesquisas e comparações.", "Uma forma rápida de achar 10% é dividir por 10. Assim, 10% de 80 é 8; 20% de 80 é o dobro, 16. Um desconto de 20% em algo de R$ 80 reduz o preço em R$ 16, ficando R$ 64. Sempre diferencie o valor do desconto do preço final.", [
      ["10% de 80 é 8.", "Quanto é 10% de 80?", "8", "10", "80", "Escreva o valor de 10% de 80."],
      ["50% corresponde à metade.", "A que parte corresponde 50%?", "Metade", "Dobro", "Quarto", "Escreva a palavra que representa 50% de um todo."],
      ["25% de 100 é 25.", "Quanto é 25% de 100?", "25", "75", "50", "Escreva 25% de 100."],
      ["20% de 80 é 16.", "Qual é o valor de um desconto de 20% em R$ 80?", "16", "20", "64", "Escreva o valor descontado de R$ 80 com 20% de desconto."],
      ["Após esse desconto, R$ 80 passa a R$ 64.", "Qual é o preço final de R$ 80 com 20% de desconto?", "64", "16", "60", "Escreva o preço final após descontar 20% de 80."]
    ])
  ] },
  { name: "Ciências", icon: "🧪", topics: [
    T("Estados da água", "A água pode ser encontrada como líquido, sólido (gelo) ou gás (vapor). A mudança de estado depende principalmente de ganho ou perda de calor.", "Quando o gelo derrete, ocorre fusão; quando a água líquida evapora, vaporização. O vapor que esfria pode condensar e formar gotinhas, como numa tampa fria. Já a água que congela passa pela solidificação. Essas transformações fazem parte do ciclo da água na natureza.", [
      ["Gelo é água no estado sólido.", "Em qual estado físico está o gelo?", "Sólido", "Líquido", "Gasoso", "Escreva o estado físico do gelo."],
      ["A fusão transforma sólido em líquido.", "Como se chama o derretimento do gelo?", "Fusão", "Condensação", "Solidificação", "Escreva o nome da passagem de sólido para líquido."],
      ["A evaporação é uma forma de vaporização.", "Como se chama a passagem de líquido para gás?", "Vaporização", "Fusão", "Solidificação", "Escreva o nome da passagem da água líquida para vapor."],
      ["A condensação transforma gás em líquido.", "Qual processo forma gotinhas a partir do vapor?", "Condensação", "Fusão", "Sublimação", "Escreva o nome da passagem de gás para líquido."],
      ["A solidificação transforma líquido em sólido.", "Como se chama a formação de gelo a partir da água líquida?", "Solidificação", "Vaporização", "Condensação", "Escreva o nome da passagem de líquido para sólido."]
    ]),
    T("Sistema Solar", "O Sol é uma estrela e fica no centro do Sistema Solar. Os planetas, inclusive a Terra, giram ao seu redor em trajetórias chamadas órbitas.", "A Terra também gira em torno do próprio eixo: essa rotação está relacionada à alternância entre dia e noite. Já o movimento ao redor do Sol é a translação, que dura cerca de um ano. A Lua é um satélite natural da Terra e não produz luz própria: reflete a luz solar.", [
      ["O Sol é uma estrela.", "Que tipo de astro é o Sol?", "Estrela", "Planeta", "Satélite", "Escreva o tipo de astro que é o Sol."],
      ["A Terra é um planeta.", "Que tipo de astro é a Terra?", "Planeta", "Estrela", "Cometa", "Escreva a categoria da Terra no Sistema Solar."],
      ["A Lua é um satélite natural.", "Que tipo de astro é a Lua em relação à Terra?", "Satélite", "Estrela", "Planeta", "Escreva a categoria da Lua em relação à Terra."],
      ["A rotação da Terra se relaciona ao dia e à noite.", "Qual movimento da Terra se relaciona ao dia e à noite?", "Rotação", "Translação", "Evaporação", "Escreva o movimento da Terra em torno de si mesma."],
      ["A translação é o movimento da Terra ao redor do Sol.", "Como se chama o movimento da Terra ao redor do Sol?", "Translação", "Rotação", "Condensação", "Escreva o nome do movimento da Terra ao redor do Sol."]
    ])
  ] },
  { name: "Geografia", icon: "🗺️", topics: [
    T("Mapas e localização", "Mapas representam lugares em uma superfície plana. A legenda explica símbolos; a escala relaciona distâncias no papel e na realidade.", "As direções cardeais são norte, sul, leste e oeste. A Linha do Equador divide a Terra em hemisférios norte e sul, enquanto o Meridiano de Greenwich é uma referência para leste e oeste. Com essas ferramentas, conseguimos descrever e comparar localizações.", [
      ["A legenda explica os símbolos de um mapa.", "O que explica os símbolos de um mapa?", "Legenda", "Título", "Escala", "Escreva o nome da parte que explica as cores e símbolos do mapa."],
      ["A escala relaciona distâncias do mapa e da realidade.", "O que indica a proporção entre mapa e distância real?", "Escala", "Legenda", "Fronteira", "Escreva o nome da relação entre distância no mapa e no mundo real."],
      ["O Sol nasce aproximadamente a leste.", "Em qual direção o Sol nasce aproximadamente?", "Leste", "Oeste", "Norte", "Escreva a direção do nascer do Sol."],
      ["A Linha do Equador divide os hemisférios norte e sul.", "Qual linha divide a Terra em norte e sul?", "Linha do Equador", "Meridiano de Greenwich", "Trópico de Câncer", "Escreva o nome da linha que separa os hemisférios norte e sul."],
      ["Greenwich é referência para os hemisférios leste e oeste.", "Qual meridiano é referência para leste e oeste?", "Greenwich", "Equador", "Capricórnio", "Escreva o nome do meridiano de referência."]
    ]),
    T("Clima e paisagem", "Tempo é a condição da atmosfera em um momento: hoje pode chover e amanhã fazer sol. Clima é o padrão dessas condições observado por muitos anos em uma região.", "Temperatura, chuva e ventos ajudam a caracterizar o clima. Fatores como latitude, altitude e proximidade do mar influenciam esses padrões. Lugares altos costumam ser mais frios; áreas próximas ao mar podem ter temperaturas menos extremas. A vegetação também se relaciona ao clima.", [
      ["Tempo descreve condições atmosféricas de um momento.", "Como chamamos a condição atmosférica de hoje?", "Tempo", "Clima", "Relevo", "Escreva o termo para as condições atmosféricas de um dia."],
      ["Clima é observado ao longo de muitos anos.", "Qual termo descreve padrões atmosféricos de longo prazo?", "Clima", "Tempo", "Fuso", "Escreva o termo para o padrão de muitos anos de uma região."],
      ["Altitude é a altura de um lugar em relação ao nível do mar.", "Qual fator indica a altura de um lugar?", "Altitude", "Latitude", "Longitude", "Escreva o fator ligado à altura de uma região."],
      ["Latitude é a distância em graus à Linha do Equador.", "Qual fator indica distância em graus ao Equador?", "Latitude", "Altitude", "Escala", "Escreva o nome da distância em graus à Linha do Equador."],
      ["Temperatura é um elemento usado para descrever o clima.", "Qual destes elementos ajuda a descrever o clima?", "Temperatura", "Nome da cidade", "Bandeira", "Escreva o elemento que mede o quanto o ar está quente ou frio."]
    ])
  ] },
  { name: "Física", icon: "⚡", topics: [
    T("Forças e movimento", "Uma força pode alterar o movimento ou a forma de um corpo. Empurrar uma porta, frear uma bicicleta e esticar um elástico são exemplos.", "A gravidade atrai corpos para a Terra. O atrito age entre superfícies em contato e pode reduzir a velocidade; por isso, os freios funcionam. Velocidade relaciona distância percorrida e tempo gasto: se alguém percorre 100 metros em 20 segundos, a velocidade média é 5 metros por segundo.", [
      ["A gravidade atrai os corpos para a Terra.", "Qual força atrai os objetos para a Terra?", "Gravidade", "Atrito", "Eletricidade", "Escreva a força que nos mantém no chão."],
      ["O atrito ocorre entre superfícies em contato.", "Qual força ajuda uma bicicleta a frear?", "Atrito", "Gravidade", "Luz", "Escreva a força que se opõe ao deslizamento entre superfícies."],
      ["Velocidade média é distância dividida pelo tempo.", "Qual é a velocidade média de 100 m em 20 s, em m/s?", "5", "20", "100", "Escreva o resultado de 100 dividido por 20."],
      ["Força pode mudar o movimento de um corpo.", "O que pode alterar o movimento de um objeto?", "Força", "Cor", "Nome", "Escreva o termo físico para um empurrão ou puxão."],
      ["A unidade de força no SI é o newton.", "Qual é a unidade de força no Sistema Internacional?", "Newton", "Metro", "Segundo", "Escreva o nome da unidade de força."]
    ]),
    T("Energia e eletricidade", "Energia está presente em transformações: uma lâmpada transforma energia elétrica em luz e calor. Ela não surge do nada; pode mudar de uma forma para outra.", "Uma corrente elétrica é o movimento ordenado de cargas em um circuito. Para uma lâmpada acender, o circuito precisa estar fechado e ter uma fonte, como uma pilha. Materiais condutores, como cobre, facilitam a passagem da corrente. Com eletricidade, segurança sempre vem primeiro.", [
      ["Uma lâmpada transforma energia elétrica em luz.", "Qual energia alimenta uma lâmpada ligada à tomada?", "Elétrica", "Sonora", "Nuclear", "Escreva o tipo de energia que chega à lâmpada pela tomada."],
      ["A pilha pode ser uma fonte de energia em um circuito.", "Qual destes pode alimentar um circuito simples?", "Pilha", "Papel", "Pedra", "Escreva a fonte portátil de energia usada em um circuito simples."],
      ["Cobre é um bom condutor elétrico.", "Qual material conduz bem eletricidade?", "Cobre", "Borracha", "Vidro", "Escreva o metal usado em muitos fios elétricos."],
      ["Um circuito fechado permite passagem de corrente.", "O circuito deve estar como para a lâmpada acender?", "Fechado", "Aberto", "Quebrado", "Escreva a condição de um circuito por onde a corrente pode passar."],
      ["Corrente elétrica é movimento ordenado de cargas.", "Como chamamos o movimento ordenado de cargas elétricas?", "Corrente elétrica", "Atrito", "Calor", "Escreva o nome do movimento ordenado de cargas."]
    ])
  ] },
  { name: "Química", icon: "🧫", topics: [
    T("Átomos e elementos", "Toda matéria é formada por átomos. Um elemento químico reúne átomos do mesmo tipo, identificados por seu número de prótons.", "O oxigênio tem símbolo O e o hidrogênio tem símbolo H. A água é formada por dois átomos de hidrogênio e um de oxigênio, por isso sua fórmula é H₂O. Uma molécula é um conjunto de átomos ligados; elementos e substâncias não são exatamente a mesma coisa.", [
      ["Átomos compõem a matéria.", "Qual partícula compõe a matéria?", "Átomo", "Planeta", "Órgão", "Escreva o nome da unidade que compõe a matéria."],
      ["O símbolo do oxigênio é O.", "Qual é o símbolo químico do oxigênio?", "O", "Ox", "H", "Escreva o símbolo do oxigênio."],
      ["O símbolo do hidrogênio é H.", "Qual é o símbolo químico do hidrogênio?", "H", "Hi", "O", "Escreva o símbolo do hidrogênio."],
      ["A fórmula da água é H₂O.", "Qual é a fórmula da água?", "H2O", "CO2", "O2", "Escreva a fórmula da água usando números comuns."],
      ["O número de prótons identifica um elemento.", "Qual partícula no núcleo identifica o elemento químico?", "Próton", "Elétron", "Molécula", "Escreva o nome da partícula cujo número identifica um elemento."]
    ]),
    T("Misturas e reações", "Uma mistura reúne duas ou mais substâncias. Água com sal é uma mistura homogênea quando o sal se dissolve; água e óleo formam fases visíveis.", "Uma reação química produz novas substâncias. A ferrugem é resultado de reações envolvendo ferro e oxigênio. Nem toda mistura é uma reação: mexer areia na água, por exemplo, apenas junta materiais. Podemos separar algumas misturas por filtração, decantação ou evaporação.", [
      ["Água com sal dissolvido é uma mistura homogênea.", "Que tipo de mistura é água com sal totalmente dissolvido?", "Homogênea", "Heterogênea", "Pura", "Escreva o tipo de mistura sem fases visíveis."],
      ["Água e óleo formam uma mistura heterogênea.", "Que tipo de mistura é água com óleo?", "Heterogênea", "Homogênea", "Elemento", "Escreva o tipo de mistura com fases visíveis."],
      ["Filtração pode separar areia da água.", "Qual método pode separar areia da água?", "Filtração", "Fusão", "Combustão", "Escreva o método que usa um filtro para separar areia e água."],
      ["Ferrugem envolve uma reação química.", "A formação de ferrugem é exemplo de quê?", "Reação química", "Mistura simples", "Fusão", "Escreva o processo que forma novas substâncias, como a ferrugem."],
      ["Evaporação pode ajudar a separar sal da água.", "Qual processo pode recuperar o sal de água salgada?", "Evaporação", "Filtração", "Congelamento", "Escreva o processo em que a água passa ao estado gasoso e deixa o sal."]
    ])
  ] },
  { name: "Inglês", icon: "💬", topics: [
    T("Primeiras conversas", "Em inglês, pequenas expressões ajudam a iniciar uma conversa. “Hello” é olá; “good morning” é bom dia; “thank you” é obrigado.", "Para perguntar o nome de alguém, usamos “What is your name?”. Uma resposta possível é “My name is Ana”. Observe que a ordem das palavras nem sempre corresponde à do português. Praticar frases inteiras, e não só palavras soltas, facilita a comunicação.", [
      ["Hello é uma forma de dizer olá.", "O que significa “hello”?", "Olá", "Adeus", "Desculpa", "Escreva em português o significado de “hello”."],
      ["Good morning significa bom dia.", "O que significa “good morning”?", "Bom dia", "Boa noite", "Até logo", "Escreva em português o significado de “good morning”."],
      ["Thank you significa obrigado.", "O que significa “thank you”?", "Obrigado", "Por favor", "Olá", "Escreva em português o significado de “thank you”."],
      ["Name significa nome.", "O que significa “name”?", "Nome", "Cidade", "Idade", "Escreva em português o significado de “name”."],
      ["Goodbye é uma forma de dizer adeus.", "O que significa “goodbye”?", "Adeus", "Bom dia", "Sim", "Escreva em português o significado de “goodbye”."]
    ]),
    T("Objetos e verbos", "Vocabulário fica mais fácil quando você o usa em frases. “Book” é livro, “school” é escola e “water” é água.", "Dois verbos muito comuns são “to be” (ser ou estar) e “to have” (ter). Em “I have a book”, a pessoa diz “Eu tenho um livro”. Já “She is at school” significa “Ela está na escola”. Perceba como os verbos mudam de forma conforme o sujeito.", [
      ["Book significa livro.", "O que significa “book”?", "Livro", "Mesa", "Lápis", "Escreva em português a palavra “book”."],
      ["School significa escola.", "O que significa “school”?", "Escola", "Casa", "Rua", "Escreva em português a palavra “school”."],
      ["Water significa água.", "O que significa “water”?", "Água", "Terra", "Fogo", "Escreva em português a palavra “water”."],
      ["To have pode significar ter.", "Qual é o sentido de “to have” em “I have a book”?", "Ter", "Correr", "Ler", "Escreva em português o verbo “to have” nessa frase."],
      ["To be pode significar estar.", "Qual é o sentido de “is” em “She is at school”?", "Estar", "Ter", "Fazer", "Escreva o verbo em português usado em “Ela está na escola”."]
    ])
  ] },
  { name: "Literatura", icon: "📚", topics: [
    T("Narrador e personagens", "Uma história costuma ter personagens, espaço, tempo e acontecimentos. Quem conta os fatos é o narrador, que não é necessariamente o autor.", "Um narrador-personagem participa da história e pode dizer “eu”. Um narrador em terceira pessoa observa os personagens de fora. O protagonista é o personagem central, mas outras figuras também ajudam a construir conflitos e mudanças. Pergunte sempre: quem está contando e de qual ponto de vista?", [
      ["Narrador é a voz que conta a história.", "Como se chama quem conta a história?", "Narrador", "Editor", "Leitor", "Escreva o nome da voz que relata os acontecimentos."],
      ["Protagonista é o personagem central.", "Como chamamos o personagem central?", "Protagonista", "Figurante", "Narrador", "Escreva o nome do personagem principal."],
      ["Narrador-personagem participa da história.", "Qual narrador participa dos fatos que conta?", "Narrador-personagem", "Narrador-observador", "Editor", "Escreva o tipo de narrador que também é personagem."],
      ["Espaço é o lugar onde a história se passa.", "Como chamamos o lugar dos acontecimentos?", "Espaço", "Tempo", "Enredo", "Escreva o elemento narrativo que indica onde a história acontece."],
      ["Enredo é a sequência dos acontecimentos.", "Como se chama a sequência de acontecimentos da narrativa?", "Enredo", "Rima", "Verso", "Escreva o nome da sequência de fatos de uma história."]
    ]),
    T("Poesia e linguagem", "Poemas podem ser organizados em versos e estrofes. Verso é cada linha; estrofe é um conjunto de versos.", "Rimas repetem sons semelhantes, geralmente no fim dos versos, mas nem todo poema precisa rimar. Figuras de linguagem criam sentidos novos: numa metáfora, uma coisa é apresentada como outra, como em “seu sorriso é um sol”. Ler poesia também envolve perceber ritmo, imagens e emoções.", [
      ["Verso é cada linha de um poema.", "Como se chama cada linha de um poema?", "Verso", "Parágrafo", "Capítulo", "Escreva o nome de uma linha do poema."],
      ["Estrofe é um conjunto de versos.", "Como se chama um conjunto de versos?", "Estrofe", "Título", "Enredo", "Escreva o nome do grupo de versos."],
      ["Rima aproxima sons semelhantes.", "Como chamamos sons semelhantes no fim de versos?", "Rima", "Narrador", "Personagem", "Escreva o nome da repetição de sons parecidos em versos."],
      ["Metáfora compara sem usar “como” de modo explícito.", "Que figura aparece em “seu sorriso é um sol”?", "Metáfora", "Lista", "Notícia", "Escreva o nome da figura de linguagem de “seu sorriso é um sol”."],
      ["Machado de Assis escreveu Dom Casmurro.", "Quem escreveu “Dom Casmurro”?", "Machado de Assis", "Monteiro Lobato", "Cecília Meireles", "Escreva o nome do autor de “Dom Casmurro”."]
    ])
  ] },
  { name: "Redação", icon: "📝", topics: [
    T("Planeje seu texto", "Antes de escrever, defina o assunto e a ideia principal que você quer defender ou explicar. Um pequeno roteiro evita que o texto mude de direção sem motivo.", "Na introdução, apresente o tema. No desenvolvimento, use argumentos e exemplos para sustentar sua ideia. Na conclusão, retome o que foi discutido e feche o raciocínio. Planejar não significa escrever frases perfeitas de primeira: revisar faz parte do processo.", [
      ["A introdução apresenta o tema.", "Qual parte costuma apresentar o tema?", "Introdução", "Conclusão", "Título", "Escreva o nome da parte inicial que apresenta o tema."],
      ["O desenvolvimento apresenta argumentos.", "Em qual parte detalhamos argumentos?", "Desenvolvimento", "Título", "Assinatura", "Escreva o nome da parte em que as ideias são explicadas."],
      ["A conclusão fecha o raciocínio.", "Qual parte encerra o texto?", "Conclusão", "Introdução", "Rascunho", "Escreva o nome da parte final do texto."],
      ["A ideia principal de um texto argumentativo pode ser chamada tese.", "Como se chama a ideia central defendida num texto argumentativo?", "Tese", "Rima", "Legenda", "Escreva o nome da ideia central que o texto defende."],
      ["Um exemplo concreto pode fortalecer um argumento.", "O que ajuda a sustentar um argumento?", "Exemplo", "Palavra aleatória", "Repetição sem explicação", "Escreva o nome de um caso concreto que fortalece uma ideia."]
    ]),
    T("Conectivos e revisão", "Conectivos ligam ideias e mostram relações: “porque” pode introduzir uma causa; “porém” indica contraste; “portanto” aponta uma conclusão.", "Na revisão, confira se cada parágrafo contribui para o assunto, se há repetições desnecessárias e se as frases estão claras. Ler o texto em voz alta pode revelar trechos confusos. Uma boa redação não depende só de corrigir ortografia: coerência e organização também importam.", [
      ["Porque pode introduzir uma causa.", "Qual palavra pode indicar causa?", "Porque", "Porém", "Entretanto", "Escreva um conectivo que indique causa."],
      ["Porém pode indicar contraste.", "Qual palavra indica oposição entre ideias?", "Porém", "Portanto", "Porque", "Escreva um conectivo que indique contraste."],
      ["Portanto pode indicar conclusão.", "Qual palavra pode apresentar uma conclusão?", "Portanto", "Embora", "Mas", "Escreva um conectivo que indique conclusão."],
      ["Coerência é a relação lógica entre ideias.", "O que ajuda as ideias do texto a fazer sentido juntas?", "Coerência", "Rima", "Velocidade", "Escreva o nome da relação lógica entre as ideias de um texto."],
      ["Revisão é a leitura para melhorar um texto.", "Como se chama a etapa de reler e melhorar o texto?", "Revisão", "Introdução", "Cópia", "Escreva o nome da etapa em que corrigimos e melhoramos o texto."]
    ])
  ] },
  { name: "Espanhol", icon: "🗣️", topics: [
    T("Primeiras palavras", "O espanhol tem palavras parecidas com o português, mas é bom prestar atenção ao significado e à pronúncia. “Hola” é olá; “gracias” é obrigado.", "Para se despedir, podemos dizer “adiós”. “Buenos días” significa bom dia e “por favor” é usado para fazer pedidos com educação, como em português. Aprender expressões inteiras ajuda a participar de conversas simples e a reconhecer a língua em músicas, livros e viagens.", [
      ["Hola significa olá.", "O que significa “hola”?", "Olá", "Adeus", "Obrigado", "Escreva em português o significado de “hola”."],
      ["Gracias significa obrigado.", "O que significa “gracias”?", "Obrigado", "Bom dia", "Por favor", "Escreva em português o significado de “gracias”."],
      ["Adiós significa adeus.", "O que significa “adiós”?", "Adeus", "Olá", "Sim", "Escreva em português o significado de “adiós”."],
      ["Buenos días significa bom dia.", "O que significa “buenos días”?", "Bom dia", "Boa noite", "Até logo", "Escreva em português o significado de “buenos días”."],
      ["Por favor também é usado em espanhol.", "Qual expressão educada usamos para fazer um pedido em espanhol?", "Por favor", "Adiós", "Nunca", "Escreva a expressão usada para pedir algo educadamente em espanhol."]
    ]),
    T("Falsos amigos", "Algumas palavras em espanhol se parecem com palavras do português, mas têm outro sentido. Elas são chamadas de falsos cognatos ou falsos amigos.", "Por exemplo, “embarazada” significa grávida, não embaraçada. “Exquisito” costuma significar delicioso; “apellido” é sobrenome. Ao ler uma frase, use o contexto para descobrir o sentido e, quando necessário, consulte um dicionário. Parecido não é sempre igual.", [
      ["Embarazada significa grávida.", "O que significa “embarazada”?", "Grávida", "Envergonhada", "Cansada", "Escreva em português o significado de “embarazada”."],
      ["Apellido significa sobrenome.", "O que significa “apellido”?", "Sobrenome", "Apelido", "Nome próprio", "Escreva em português o significado de “apellido”."],
      ["Exquisito pode significar delicioso.", "O que pode significar “exquisito” em espanhol?", "Delicioso", "Esquisito", "Perigoso", "Escreva um significado comum de “exquisito” em espanhol."],
      ["Ropa significa roupa.", "O que significa “ropa”?", "Roupa", "Rosa", "Roda", "Escreva em português o significado de “ropa”."],
      ["Vaso pode significar copo.", "O que pode significar “vaso” em espanhol?", "Copo", "Vaso de flores", "Prato", "Escreva o objeto para beber que “vaso” pode indicar em espanhol."]
    ])
  ] },
  { name: "Filosofia", icon: "💡", topics: [
    T("Perguntar e pensar", "Filosofar é investigar ideias e argumentos. Em vez de aceitar uma resposta só porque alguém a disse, fazemos perguntas: por quê? Como sabemos? Há outra explicação?", "Sócrates, filósofo da Grécia antiga, ficou conhecido por dialogar e questionar as certezas das pessoas. Uma opinião expressa um ponto de vista; um argumento apresenta razões para sustentá-lo. Pensar criticamente não é discordar de tudo, mas examinar as razões com cuidado.", [
      ["Sócrates ficou conhecido por dialogar e fazer perguntas.", "Qual filósofo grego é associado ao diálogo e às perguntas?", "Sócrates", "Newton", "Darwin", "Escreva o nome do filósofo grego conhecido por fazer perguntas."],
      ["Argumento apresenta razões para uma ideia.", "O que sustenta uma ideia com razões?", "Argumento", "Palpite", "Ruído", "Escreva o nome de uma justificativa organizada para uma ideia."],
      ["Opinião é um ponto de vista.", "Como chamamos um ponto de vista pessoal?", "Opinião", "Equação", "Experimento", "Escreva o nome de um ponto de vista pessoal."],
      ["Pensamento crítico examina razões e evidências.", "Que tipo de pensamento examina razões antes de aceitar uma ideia?", "Crítico", "Automático", "Impulsivo", "Escreva a palavra que completa “pensamento ___”."],
      ["Filosofia busca compreender questões fundamentais.", "Qual área investiga ideias como justiça e conhecimento?", "Filosofia", "Química", "Geometria", "Escreva o nome da área que questiona justiça e conhecimento."]
    ]),
    T("Ética e convivência", "Ética é a reflexão sobre ações, valores e maneiras de conviver. Perguntar “o que devo fazer?” também exige pensar nas consequências para outras pessoas.", "Justiça, respeito e responsabilidade aparecem em decisões cotidianas. Uma regra pode existir, mas ainda podemos discutir se ela é justa. Empatia é tentar compreender a perspectiva de outra pessoa; isso não elimina diferenças, mas ajuda a dialogar. A ética propõe razões, não respostas mágicas.", [
      ["Ética reflete sobre ações e valores.", "Qual área reflete sobre o certo e o errado nas ações?", "Ética", "Ótica", "Estatística", "Escreva o nome da reflexão sobre ações e valores."],
      ["Empatia é tentar compreender a perspectiva do outro.", "Qual palavra indica compreender o ponto de vista de outra pessoa?", "Empatia", "Apatia", "Competição", "Escreva o nome da capacidade de se colocar no lugar do outro."],
      ["Justiça está ligada à avaliação do que é justo.", "Qual valor aparece quando discutimos o que é justo?", "Justiça", "Velocidade", "Altitude", "Escreva o valor ligado a tratar pessoas de modo justo."],
      ["Responsabilidade envolve considerar consequências das ações.", "Qual valor envolve responder pelas próprias ações?", "Responsabilidade", "Impulsividade", "Indiferença", "Escreva o valor de assumir as consequências dos próprios atos."],
      ["Diálogo permite trocar ideias com respeito.", "O que ajuda pessoas com ideias diferentes a se entenderem?", "Diálogo", "Silêncio obrigatório", "Grito", "Escreva o nome da troca respeitosa de ideias."]
    ])
  ] },
  { name: "Sociologia", icon: "🤝", topics: [
    T("Viver em sociedade", "A sociologia estuda as relações entre pessoas, grupos e instituições. Família, escola e comunidade influenciam nosso cotidiano de formas diferentes.", "Normas sociais são expectativas de comportamento compartilhadas em um grupo. Cultura inclui hábitos, conhecimentos, valores e formas de expressão aprendidos socialmente. Esses elementos mudam ao longo do tempo: compreender a sociedade é observar tanto o que permanece quanto o que se transforma.", [
      ["Sociologia estuda relações sociais.", "Qual área estuda as relações entre pessoas e grupos?", "Sociologia", "Astronomia", "Botânica", "Escreva o nome da área que estuda a sociedade."],
      ["Família é um exemplo de grupo social.", "Qual destes é um grupo social?", "Família", "Montanha", "Molécula", "Escreva um grupo social formado por parentes e cuidadores."],
      ["Cultura inclui hábitos e conhecimentos aprendidos.", "Como chamamos o conjunto de hábitos e valores de um grupo?", "Cultura", "Gravidade", "Clima", "Escreva o nome dos hábitos e valores compartilhados por um grupo."],
      ["Normas sociais são expectativas de comportamento.", "Como chamamos regras e expectativas compartilhadas em um grupo?", "Normas sociais", "Órbitas", "Fórmulas", "Escreva o nome das expectativas de comportamento de um grupo."],
      ["Instituições organizam aspectos da vida coletiva.", "Qual destas é uma instituição social?", "Escola", "Pedra", "Nuvem", "Escreva o nome da instituição onde muitas pessoas aprendem juntas."]
    ]),
    T("Diversidade e desigualdade", "As pessoas têm diferentes histórias, identidades e modos de viver. Respeitar a diversidade é reconhecer que nenhuma pessoa deve ser tratada como inferior por essas diferenças.", "Desigualdade social aparece quando recursos e oportunidades são distribuídos de forma muito desigual. Preconceito é um julgamento prévio sobre alguém; discriminação é uma ação que trata uma pessoa de modo injusto. Conhecer esses conceitos ajuda a perceber problemas e pensar em maneiras de enfrentá-los.", [
      ["Diversidade reúne diferentes formas de viver e ser.", "Qual palavra representa a variedade de identidades e experiências?", "Diversidade", "Uniformidade", "Isolamento", "Escreva a palavra para a variedade de formas de viver."],
      ["Preconceito é um julgamento prévio.", "Como chamamos um julgamento feito antes de conhecer alguém?", "Preconceito", "Pesquisa", "Diálogo", "Escreva o nome de um julgamento prévio injustificado."],
      ["Discriminação é tratar alguém de modo injusto por uma característica.", "Como se chama uma ação de tratamento injusto contra alguém?", "Discriminação", "Empatia", "Cooperação", "Escreva o nome do tratamento injusto por uma característica pessoal."],
      ["Desigualdade social envolve acesso desigual a recursos.", "Qual termo indica grandes diferenças de acesso a recursos?", "Desigualdade social", "Igualdade", "Clima", "Escreva o nome da distribuição muito desigual de oportunidades."],
      ["Respeito é essencial para conviver com diferenças.", "Qual valor ajuda na convivência com pessoas diferentes?", "Respeito", "Desprezo", "Hostilidade", "Escreva o valor de tratar as diferenças com consideração."]
    ])
  ] },
  { name: "Artes", icon: "🎨", topics: [
    T("Cores e formas", "Artistas usam cores, formas e materiais para comunicar ideias e sensações. Na pintura com pigmentos, misturar azul e amarelo pode produzir verde.", "Cores quentes, como vermelho e laranja, podem sugerir energia; frias, como azul, podem trazer outras sensações. Nenhuma cor tem um único significado: o contexto importa. Formas geométricas e orgânicas também ajudam a compor imagens. Experimentar combinações é parte da criação.", [
      ["Azul e amarelo podem formar verde ao misturar pigmentos.", "Que cor resulta da mistura de tinta azul e amarela?", "Verde", "Roxo", "Laranja", "Escreva a cor obtida ao misturar pigmentos azul e amarelo."],
      ["Vermelho e azul podem formar roxo ao misturar pigmentos.", "Que cor resulta da mistura de tinta vermelha e azul?", "Roxo", "Verde", "Amarelo", "Escreva a cor obtida ao misturar pigmentos vermelho e azul."],
      ["Vermelho é frequentemente chamado de cor quente.", "Qual destas é uma cor quente?", "Vermelho", "Azul", "Ciano", "Escreva uma cor quente associada ao fogo."],
      ["Azul é frequentemente chamado de cor fria.", "Qual destas é uma cor fria?", "Azul", "Laranja", "Vermelho", "Escreva uma cor fria associada ao céu."],
      ["Círculo é uma forma geométrica.", "Qual destas é uma forma geométrica?", "Círculo", "Cheiro", "Som", "Escreva o nome da forma redonda sem lados."]
    ]),
    T("Linguagens artísticas", "Arte não é apenas pintura. Música, dança, teatro, cinema e fotografia também são linguagens artísticas, cada uma com recursos próprios.", "No teatro, atores interpretam personagens diante do público. Na dança, movimentos do corpo ajudam a expressar ideias. Na fotografia, enquadramento e luz mudam a forma como vemos uma cena. Uma obra pode combinar linguagens, como o cinema, que junta imagens, atuação e som.", [
      ["Teatro usa interpretação de personagens.", "Qual linguagem usa atores interpretando personagens?", "Teatro", "Geometria", "Botânica", "Escreva o nome da arte de interpretar personagens diante do público."],
      ["Dança usa movimentos do corpo como expressão.", "Qual linguagem artística usa movimentos corporais?", "Dança", "Química", "Cartografia", "Escreva a linguagem que se expressa pelo movimento do corpo."],
      ["Fotografia registra imagens usando luz.", "Qual linguagem registra imagens com luz e câmera?", "Fotografia", "Escultura", "Redação", "Escreva o nome da arte de criar imagens com câmera."],
      ["Cinema combina imagens em movimento e som.", "Qual arte cria filmes?", "Cinema", "Pintura", "Literatura", "Escreva o nome da linguagem artística dos filmes."],
      ["Música organiza sons e silêncios.", "Qual linguagem artística usa sons e silêncios?", "Música", "Arquitetura", "Desenho", "Escreva o nome da arte de organizar sons e silêncios."]
    ])
  ] },
  { name: "Educação Física", icon: "🏃", topics: [
    T("Movimento e saúde", "Movimentar o corpo ajuda a desenvolver força, coordenação e resistência, além de contribuir para o bem-estar. Cada pessoa pode encontrar atividades adequadas à sua realidade.", "Antes de exercícios intensos, um aquecimento gradual prepara o corpo para o esforço. Beber água, respeitar os limites e descansar também faz parte do cuidado. Saúde não é competir o tempo todo: é construir hábitos sustentáveis e seguros.", [
      ["Aquecimento prepara o corpo para atividade intensa.", "O que pode preparar o corpo antes de um exercício intenso?", "Aquecimento", "Imobilidade", "Prender a respiração", "Escreva o nome da preparação gradual antes de exercícios intensos."],
      ["Água ajuda a manter a hidratação.", "O que devemos beber para nos hidratar?", "Água", "Areia", "Óleo", "Escreva a bebida essencial para a hidratação."],
      ["Descanso faz parte da recuperação do corpo.", "O que ajuda o corpo a se recuperar após esforço?", "Descanso", "Excesso de treino", "Privação de sono", "Escreva o hábito de recuperação após atividade física."],
      ["Coordenação envolve organizar movimentos.", "Qual capacidade ajuda a organizar movimentos do corpo?", "Coordenação", "Evaporação", "Altitude", "Escreva a capacidade ligada ao controle de movimentos."],
      ["Resistência ajuda a manter esforços por mais tempo.", "Qual capacidade permite sustentar uma atividade por mais tempo?", "Resistência", "Velocidade da luz", "Densidade", "Escreva a capacidade de manter esforço por mais tempo."]
    ]),
    T("Esportes e cooperação", "Esportes têm regras que organizam a prática e ajudam a garantir uma disputa justa. Há modalidades individuais e coletivas.", "No voleibol, equipes tentam fazer a bola tocar a quadra adversária; no basquetebol, o objetivo é marcar pontos na cesta. Mais do que ganhar, praticar esportes também envolve cooperação, respeito às regras e cuidado com as outras pessoas. Adaptar regras pode tornar o jogo mais acessível.", [
      ["Voleibol é um esporte coletivo.", "Qual destes esportes costuma ser jogado em equipes?", "Voleibol", "Corrida de 100 m", "Salto em altura", "Escreva o esporte coletivo jogado com rede e bola."],
      ["No basquetebol, pontos são feitos na cesta.", "Em qual esporte se marca ponto numa cesta?", "Basquetebol", "Voleibol", "Natação", "Escreva o nome do esporte de bola e cesta."],
      ["Regras ajudam a organizar jogos.", "O que organiza a prática de um esporte?", "Regras", "Acaso", "Silêncio", "Escreva o nome dos combinados que organizam um jogo."],
      ["Cooperação é agir em conjunto.", "Qual valor é importante para jogar em equipe?", "Cooperação", "Isolamento", "Desrespeito", "Escreva o valor de trabalhar junto com outras pessoas."],
      ["Respeito às pessoas também importa nos esportes.", "Qual atitude ajuda a manter uma disputa justa?", "Respeito", "Violência", "Trapaça", "Escreva a atitude de consideração pelos outros jogadores."]
    ])
  ] },
];
subjects[0].topics[1].photo = "photos/napoleon.jpg";
