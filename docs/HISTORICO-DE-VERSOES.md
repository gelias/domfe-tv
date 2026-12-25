# Histórico de versões

## v2.3.5 — 25/12/2026

- Programação de dezembro: 18 datas e 22 palestras, em cards compactos e uniformes.
- Palestra Jovem e galeto retirados da playlist, conforme revisão.
- Cards de acolhimento com contraste reforçado.
- Equilíbrio de áudio: música a 22% e vídeo a 8,8%; diferença medida de 0,2 LU. Ganho do vídeo aplicado antes da reprodução e testes de regressão incluídos.


## v2.3.0 — Aplicativo desktop e preparação de mídias (30/10/2026)

- Aplicativo Electron com a interface existente, janela própria, isolamento do processo de interface e protocolo local com suporte a faixas de áudio/vídeo.
- Primeiro pacote direcionado ao Windows x64, em formato executável portátil, sem Python e sem mídias pesadas embutidas.
- Na abertura, confere as mídias por tamanho e SHA-256 e baixa somente arquivos ausentes ou inválidos, inclusive quando o Drive exige confirmação de download.
- Progresso e opção de tentar novamente na tela inicial; downloads parciais não são usados e arquivos existentes só são substituídos após validação completa.
- Armazenamento portátil ao lado do executável, com alternativa na pasta de dados do usuário se não houver permissão de escrita; mídias válidas funcionam sem internet.
- Workflow Windows para testes e geração do executável e checksum; tags de versão publicam os arquivos no GitHub Releases.
- Reprodução em loop, avanço de vídeo por término/erro e inicializadores Python existentes preservados.

## Atualização — Recuperação de mídias (30/10/2026)

- Links de recuperação do instrumental e do vídeo registrados em `assets/audio/download.txt` e `assets/video/download.txt`, substituindo os antigos arquivos de instrução.
- Downloads verificados sem autenticação e comparados por SHA-256 com as mídias locais; ambos correspondem integralmente.
- README atualizado com a recuperação manual em novos clones e o fluxo atual de programação mensal em JSON.
- Metadados `.DS_Store` do macOS ignorados pelo Git.

## Atualização — Equilíbrio de áudio (16/10/2026)

- Trilha ajustada de 22% para 80% e volume dos vídeos configurado em 33%, aproximando o volume percebido dos arquivos locais atuais em −21 LUFS.
- Calibração baseada na medição integral das mídias: instrumental em −19,0 LUFS e Evangelho no Lar em −11,3 LUFS antes dos ganhos de reprodução.
- Volume dos vídeos configurável em `config/settings.json`; fades da trilha e reprodução integral do vídeo preservados.

## v1.0

- Primeiro MVP.
- Vinheta, boas-vindas, história, serviços, campanha, vídeo e mensagem.
- Player em loop.

## v1.1

- Fundo contínuo.
- Transições mais suaves.
- Movimento discreto da fachada.
- Entrada progressiva de elementos.
- Ajustes na música e nos vídeos.

## v1.2

- Fontes maiores.
- Slide histórico com imagem.
- Inicializadores para macOS e Windows.

## v1.3

- Ajustes no logo.
- Correção da imagem de Dom Feliciano.
- Correção para não cortar vídeos após 25 segundos.

## v2.0

- Arquitetura por cenas/componentes.
- Vídeos locais.
- Configuração por JSON.
- Marca Domfe TV no canto superior direito.
- Logo institucional centralizado.
- Melhorias de acessibilidade.
- Funcionamento multiplataforma.
- Motor de playlist com um único temporizador para cenas temporizadas.
- Cenas de vídeo controladas exclusivamente por eventos `ended` e `error`.
- Ciclo de vida com limpeza de timers, listeners e elementos de mídia.
- Pausa e retomada com preservação do tempo restante.
- Gerenciador de áudio com fades canceláveis antes e depois de vídeos.
- Validação automatizada da configuração e do loop completo.
- Servidor HTTP concorrente para carregar música, vídeo e interface sem bloqueios.
- Transições sequenciais: a cena anterior desaparece antes da entrada da próxima.
- Retrato histórico servido em JPEG com fallback automático para PNG.
- Campanha de alimentos ilustrada com a entrega de cestas básicas completas.
- Agenda de julho integrada em seis cards sequenciais de tela ampla.
- Cards da agenda redimensionados com margem segura para o rodapé e os controles.
- Cena introdutória restaurada antes da sequência de cards da programação mensal.
- Introdução da agenda simplificada e ilustrada com calendário institucional.
- Cards da agenda receberam moldura azul, filete branco e sombra suave.
- Vinheta encadeada: Domfe TV, logotipo institucional e slogan palavra por palavra.
- Frase “Juntos somos melhores!” adicionada com escrita manuscrita letra por letra.
- Rótulo redundante removido da cena de citação semanal.
- Atividades e horários do flyer institucional distribuídos em três cenas legíveis.
- Texto de boas-vindas reorganizado em duas linhas para melhorar a leitura.
- QR Code do site oficial adicionado à cena histórica de Dom Feliciano.
- Cards de atividades reorganizados em faixas horizontais, sem bullets e com horários em linhas separadas.
- Cena de boas-vindas ilustrada com Jesus em cartoon editorial e gesto acolhedor.
- Ilustração de boas-vindas refinada para recorte transparente da cintura para cima, com degradê inferior.
- QR Code da cena histórica simplificado, sem textos auxiliares.
- Faixa etária da exposição de obsessão e desobsessão destacada em negrito.
- Descrição da evangelização simplificada por faixa etária e público.
- Oficina de Arte adicionada às atividades da casa e divulgada na cena de avisos.
- Atividades reorganizadas cronologicamente por dia da semana em três cenas.
- Modalidade on-line removida do ESDE e mantida somente em Obras Básicas.
- Atividades de acolhimento e serviço transferidas para uma cena própria e centralizada.
- Agenda semanal simplificada para exibir somente os horários de início.
- Preces e irradiações receberam QR Code para o formulário de envio de nomes.
- Cenas do meio e do final da semana ilustradas com destaques em cartoon para Preces e Evangelização.
- QR Code das irradiações reposicionado junto à ilustração e ao nome da atividade.
- Introdução da programação mensal renomeada para destacar as exposições abertas ao público.
- Destaques ilustrados separados visualmente dos cards de horários, preservando a leitura cronológica.
- Colunas dos dias padronizadas em metades iguais e ilustração da Evangelização substituída.
- Ilustração das irradiações removida e QR Code centralizado abaixo do card de quinta-feira.
- Card da Oficina de Arte compactado e convite familiar adicionado à ilustração da Evangelização.
- Cena “Avisos da Casa” movida para depois da programação mensal.
- Horário redundante removido do destaque ilustrado da Evangelização.
- Ícone de calendário explicitamente restaurado na introdução da programação mensal.
- Descrição presencial/on-line de Obras Básicas mantida em uma única linha no sábado.
- Tipografia da cena histórica recalibrada para evitar quebras e deslocamentos em Full HD.
- Cenas da agenda semanal alinhadas pelo topo, independentemente da quantidade de atividades.
- QR Code das irradiações alinhado à direita do card e QR Code histórico reduzido para preservar a área dos controles.
- Conjunto de retrato e QR Code histórico elevado, com QR Code mais compacto e afastado dos controles.
- Marca compacta da Domfe TV adicionada à direita do QR Code de Preces e Irradiações.
- Marca compacta de Preces e Irradiações reposicionada para o lado esquerdo do QR Code.
- Texto da marca removido do destaque de Preces e Irradiações, mantendo somente o ícone de play.
- Item do ESDE de sábado às 8h30 removido da cena “Final da semana”.
- Chamada da Evangelização atualizada para “Traga sua família para a Evangelização”.
- Detalhe de Obras Básicas ajustado para quebrar a linha quando necessário, sem truncamento.
- Complemento da Oficina de Arte atualizado para “Para todos da família”.
- Nome da atividade padronizado no singular como “Exposição doutrinária e orientação espiritual”.
- Atividade de segunda-feira renomeada para “Exposição sobre obsessão e desobsessão”.
- Atividade “Obras Básicas” renomeada para “Estudo das Obras Básicas” em todas as ocorrências.
- Chamada “Traga sua família para a Evangelização” removida, mantendo a ilustração.
- Seção “Atividades da casa” renomeada para “Outras Atividades da Casa”.
- Referências à recepção consolidadas em uma única mensagem azul abaixo dos cards de acolhimento e serviço.
- Nova cena “Nossos canais” adicionada com YouTube, Instagram, Facebook, blog e QR Code do WhatsApp.
- Bloco “Avisos da Casa” passou a ter uma cena introdutória antes das cenas individuais de avisos.
- Cena “Início da semana” recebeu ilustração contextual de um grupo intergeracional em estudo.
- Campanha permanente de alimentos incorporada ao bloco “Avisos da Casa” como aviso individual.
- Cena “Mensagens edificantes” criada como introdução para a citação de Joanna de Ângelis e futuras reflexões.
- Frase manuscrita da vinheta atualizada para “Domfe! Juntos somos melhores!”.
- Ilustração de “Início da semana” atualizada com participante cadeirante, reforçando a acessibilidade da casa.
- Ícone de atenção da introdução “Avisos da Casa” substituído por um megafone menor e discreto.
- Símbolo telefônico da cena de canais substituído pelo logotipo vetorial do WhatsApp.
- Megafone de “Avisos da Casa” redesenhado em vetor transparente com os azuis institucionais.
- Capa de “Mensagens edificantes” recebeu ícone de livro e uma nota única com as mensagens introdutórias.
- Programa “Conheça a Domfe” ganhou capa própria antes da história, agenda semanal e outras atividades da casa.
- Campanha permanente simplificada em três níveis de informação, com chamada curta e endereço em faixa discreta.
- Programa “Nossos canais” movido para o final da playlist.
- Cinco avisos de abertura adicionados com textos televisivos e ilustrações sobre celular, reunião, passe, acolhimento e atividades de estudo.
- Avisos ilustrados receberam coluna de texto ampliada, alinhamento à esquerda e imagens mais compactas.
- Ilustração do passe corrigida com as mãos posicionadas acima da cabeça, sem contato.
- Vídeo “Evangelho no Lar” reposicionado imediatamente antes da cena de redes sociais.
- Título “Como funciona nossa reunião” mantido em uma única linha no Full HD.
- Título “Aprender e crescer em família” mantido em uma única linha no Full HD.
- Logo Domfe Jovem adicionado como selo de apoio à cena “Aprender e crescer em família”.
- “Você é muito bem-vindo” movido para o início dos avisos e megafone institucional refinado.
- Cena “Aprender e crescer em família” equilibrada com ilustração ampliada e selo Domfe Jovem na coluna visual.
- Aviso sobre o formato das reuniões identificado como exclusivo das exposições doutrinárias de terça, quinta e sexta-feira.
- Avisos específicos da reunião de desobsessão adicionados com identificação de segunda-feira, orientação para maiores de 12 anos e resumo das etapas do trabalho.
- Todos os avisos continuam no programa; a ordem agora prioriza automaticamente o conteúdo pertinente ao dia, mantendo “Você é muito bem-vindo” sempre em primeiro lugar.
- Avisos das exposições doutrinárias receberam identificação visual de terças, quintas e sextas.
- Identificações dos avisos simplificadas para evitar repetição dos dias e padronizadas como “exposições de desobsessão”.
- Título das exposições de desobsessão ajustado para uma linha e ilustração reposicionada mais abaixo.
- Cena de desobsessão ganhou ajuste responsivo para impedir sobreposição entre título e ilustração em janelas intermediárias.
- Etiqueta da orientação etária padronizada como “Segundas-feiras • 20h15”.
- Etiqueta do roteiro da reunião também padronizada como “Segundas-feiras • 20h15”.
- Cenas “Nas exposições de desobsessão” e “Como acontece a reunião” unificadas em um único aviso mais conciso.
- Campanha permanente passou a divulgar PIX da Domfe e compra direta das cestas pelo WhatsApp do Sacolão, com entrega na casa.
- Opções de doação da campanha reorganizadas em faixas horizontais para melhorar leitura, equilíbrio e distância dos controles.
- Modo de revisão pelo GitHub Pages adicionado: música desativada e vídeo substituído por aviso temporário, sem alterar a execução local completa.

## v2.1

- Programação mensal tornada plugável: o inicializador detecta `mes.png` e os arquivos `semanaN.png` disponíveis em `content/agenda/`.
- `mes.png` passa a ser sempre o primeiro card mensal, seguido das semanas em ordem numérica; meses com menos de cinco semanas não geram cenas vazias.
- Título da cena atualizado para “Mensagens Edificantes”, com capitalização institucional consistente.
- Quatro novas Mensagens Edificantes adicionadas sobre renovação, educação e evangelização no lar, com autoria e referência bibliográfica.
- Componente de citação atualizado para exibir títulos opcionais nas novas Mensagens Edificantes.
- Tempo de exibição de cada Mensagem Edificante padronizado em 15 segundos.
- Ordem das Mensagens Edificantes embaralhada novamente a cada passagem do programa no loop.

## v2.2

- Programa “Estude o Espiritismo” adicionado com Evangelização Infantojuvenil e Ciclo de Pais e Responsáveis, ESDE e Estudo das Obras Básicas.
- Programa “Arte Espírita em Destaque” iniciado com uma cena de abertura própria, preparada para receber novos conteúdos.
- Abertura de “Arte Espírita em Destaque” simplificada para exibir somente o ícone e o título.
- Cena “Oficina de Arte” movida de “Avisos da Casa” para o programa “Arte Espírita em Destaque”.
- “Outras Atividades da Casa” reposicionada para depois de “Formação doutrinária — Estude o Espiritismo”.
- Chamada “Procure a recepção para mais informações” simplificada, sem faixa ou moldura, seguindo o estilo de “Solicite na recepção”.
- Tempo da cena “Formação doutrinária — Estude o Espiritismo” ampliado de 22 para 32 segundos.
- Cena “Aprender e crescer em família” incorporada à Formação Doutrinária, reutilizando a ilustração da Evangelização e o selo Domfe Jovem; a cena anterior foi removida dos avisos.
- Três tiles da Formação Doutrinária padronizados com a mesma altura, inclusive quando o título ocupa mais de uma linha.
- Formação Doutrinária recomposta para evitar cortes: cabeçalho e cards compactados, ilustração centralizada e selo reposicionado abaixo da imagem.
- Conteúdo dos tiles da Formação Doutrinária recebeu tipografia e espaçamento menores para reduzir a altura do conjunto e liberar a chamada inferior.
- Conjunto de Evangelização e Domfe Jovem alinhado ao primeiro tile, com nova ilustração offline de estudo remoto posicionada abaixo.
- Selo Domfe Jovem alinhado ao lado da ilustração de Jesus, sem sobreposição, e chamada da recepção deslocada discretamente para baixo dentro da área segura.
- Conjunto completo da Formação Doutrinária deslocado para baixo, harmonizando o alinhamento vertical com as demais cenas e preservando a área segura inferior.
- Tiles da Formação Doutrinária novamente compactados, com menor altura, coluna numérica mais estreita e tipografia interna recalibrada.
- Bloco dos tiles e chamada da recepção deslocado para baixo, sem alterar a posição do cabeçalho e das ilustrações.
- Tiles centralizados verticalmente na área útil e chamada da recepção afastada para baixo, antes da margem segura do arco azul.
- Selo Domfe Jovem ampliado para equilibrar sua presença visual com a ilustração de Jesus e das crianças.
- Texto de boas-vindas atualizado para “Em instantes iniciaremos nossas atividades.”
- Tela inicial simplificada para exibir somente os logotipos Domfe e Domfe TV e o botão “Iniciar programação”; mensagens aparecem apenas em caso de erro.
- Frase manuscrita “Domfe! Juntos somos melhores!” recebeu sublinhado em fade após o término da revelação das letras.
- Sublinhado da frase manuscrita removido e tipografia ampliada discretamente para ganhar presença na vinheta.
- Tempo da cena “Quem foi Dom Feliciano?” ampliado de 18 para 28 segundos.
- Cenas da programação mensal ampliadas em 10 segundos: abertura com 20 segundos e cada card com 22 segundos.
- Capa da Programação Mensal reduzida de 20 para 12 segundos; cards mantidos em 22 segundos.
- Cena “Sua doação alimenta muito mais do que o corpo” ampliada de 18 para 28 segundos.
- Cena “Oficina de Arte” ampliada de 18 para 28 segundos.
- Item de sábado da Agenda Semanal atualizado de “Oficina de arte” para “Oficinas de arte”.
- Item “Preces e irradiações” recebeu a chamada curta “Acesse pelo QR” junto à indicação do canal do YouTube.
- Chamada do QR Code em “Preces e irradiações” mantida em uma única linha com tipografia compacta.
- Ilustração de Jesus com as crianças removida da Formação Doutrinária; selo Domfe Jovem mantido e centralizado acima da imagem de estudo on-line.
- Coluna dos tiles da Formação Doutrinária ampliada para manter “Evangelização Infantojuvenil + Ciclo de Pais e Responsáveis” em uma única linha no Full HD.
- Cena “Oficinas de Arte” reorganizada em duas colunas, mantendo o flyer e reforçando horário, público, Evangelização e áreas responsáveis em texto de alta legibilidade.
- Cards de “Acolhimento e serviço” receberam fundo azul-claro, contorno institucional e sombra reforçada para manter a percepção visual em projetores.
- Programação mensal atualizada com a capa e os cinco cards semanais de setembro de 2026.
- Cards quadrados da programação de setembro substituídos por cinco cenas nativas, com datas, temas, expositores e horários em tipografia ampliada para leitura à distância.

## Atualização — Outubro de 2026 (02/10/2026)

- Programação mensal de setembro substituída por cinco semanas de outubro, conforme `10_Escala_Outubro_2026.pdf`, com 18 datas e 22 palestras.
- Temas e expositores preservados, incluindo as duas palestras de cada segunda-feira e a indicação de público maior de 12 anos.
- Horários alinhados à agenda semanal da casa: terças e quintas às 15h; segundas e sextas às 20h15. O PDF não informa horários de início.
- Abreviação do mês configurável por cena; cards de outubro exibem OUT, sem depender da indicação fixa de setembro.
- Tipografia dos cards mensais ajustada aos mínimos de leitura: temas e horários com 38px ou mais, mês, dia da semana e faixa etária com 28px ou mais.
- Primeira semana com cards mais compactos: altura mínima reduzida de 390px para 250px e horário aproximado do tema e do expositor, eliminando o excesso de espaço interno.
- Tag “+12 anos” alinhada à direita dos cards de segunda-feira, mantendo o horário à esquerda.
- Exposições de 13 e 16 de outubro divididas em tema principal e subtítulo, preservando o conteúdo: tema em destaque, complemento com peso regular e mais espaço antes do expositor. Componente da agenda passa a aceitar subtítulos opcionais.
- Fonte dos subtítulos reduzida de 38px para 34px a pedido do usuário, reforçando a diferença visual em relação ao tema principal.
- Revisão das cinco semanas: títulos extensos de 23, 26 e 30 de outubro também divididos em tema e subtítulo de 34px, incluindo a segunda palestra de segunda-feira, preservando o conteúdo e a hierarquia visual adotada nos dias 13 e 16.
- Agenda mensal passa a ajustar proporcionalmente o conjunto de título e cards à largura e à altura reais da janela, inclusive após mudança de zoom ou entrada em tela cheia. Composição em duas colunas preservada, com margens seguras e limpeza do observador ao sair da cena.

## v2.3.1 — Novembro de 2026 (06/11/2026)

- Programação mensal atualizada conforme `11_Escala_Novembro_2026.pdf`, com 17 datas e 22 palestras distribuídas em cinco semanas.
- Preservadas as duas palestras de cada segunda-feira, a indicação de público maior de 12 anos e a Palestra Musical Espírita do Coral Semeadores da Luz em 13/11.
- Cards identificados com NOV; horários mantidos conforme a agenda semanal da casa: terças e quintas às 15h; segundas e sextas às 20h15. O PDF informa durações das palestras, sem horários de início.

## v2.3.2 — Mac Apple Silicon (06/11/2026)

- Pacote ZIP para macOS arm64 (M1 ou posterior), com preparação automática das mídias e programação de novembro.
- Workflow gera o aplicativo em runner Apple Silicon, verifica a abertura do pacote e publica o ZIP com SHA-256 junto ao executável Windows.
- Orientações de instalação e primeira abertura documentadas; aplicativo sem assinatura ou notarização Apple.

## v2.3.3 — Publicação Mac Apple Silicon (06/11/2026)

- Teste nativo do aplicativo empacotado aprovado em runner macOS arm64: janela, protocolo local, ponte isolada, logotipo e cinco semanas da programação.
- Diagnóstico do teste de abertura ampliado para anotações do GitHub Actions; alterações do workflow passam a executar validação também na branch principal.
- Reprodução local do vídeo validada até o evento de término em velocidade acelerada, com pausa e retomada da música; mídias conferidas pelo SHA-256 do manifesto.

## v2.3.4 — Sincronização do teste nativo (06/11/2026)

- Teste de abertura aguarda o documento local terminar de carregar antes de consultar a programação, evitando uma falha de fetch durante a navegação inicial.
