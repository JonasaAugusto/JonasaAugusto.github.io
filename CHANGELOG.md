# Changelog

## [Não publicado] - 1.1.0

### WhatsApp Lite: outro exemplo em "O que quebrou e como resolvi" (28/12/2026)
- Saiu o caso do desfoque na mensagem citada; entrou o do mesmo número em duas contas, corrigido na 1.3.2 (PT e EN).

### WhatsApp Lite 1.3.4 (28/12/2026)
- Versão e data na página de download e no artigo; testes em Rust de 34 para 96, contados na CI.

### Featherbox: banner novo (28/12/2026)
- Sem a tela do app: título grande, a pena do Featherbox e ícones das ferramentas, em PT e EN. Vale também para a imagem de compartilhamento da página de download.

### Featherbox à vista em Projetos (28/12/2026)
- Saiu da lista recolhida "Outros projetos" (contador de 5 para 4) e virou um artigo menor (`#proj-featherbox`) logo abaixo do WhatsApp Lite, com imagem, "Baixar para Windows" e "Código no GitHub".
- `testar-site.py`: posição, botões e ausência na lista recolhida (PT/EN).

### Featherbox: página de download e entrada em "Outros projetos" (24/12/2026)
- Página nova `/featherbox/` (EN: `/en/featherbox/`), gerada de `src/featherbox.html` na mesma construção da do WhatsApp Lite: botão "Baixar para Windows" no link fixo do último instalador (`releases/latest/download/Featherbox-Setup.exe`), versão, data e tamanho lidos da API pública do GitHub (sem resposta, a linha mostra só o sistema; sem release, o clique avisa que o instalador ainda não está disponível), régua em escala das 45 ferramentas (32 funcionam sem chave, 13 pedem a chave da DeepSeek), recursos, instalação com o aviso do SmartScreen, requisitos e perguntas. Números do README e das notas da 0.2.0 do Featherbox; atualização pelo app, instalação sem administrador e tamanho do instalador (~125 MB) conferidos no código da próxima versão.
- "Outros projetos": Featherbox como primeiro item, com imagem, texto, "Baixar para Windows" (nova aba) e "Ver o código"; contador de 4 para 5 projetos. "Em destaque" e os outros itens não mudaram.
- O estilo das páginas de download saiu de `src/whatsapp-lite.html` para `src/partials/download-css.html`, usado pelas duas; a página do WhatsApp Lite continua igual na tela. Imagens em `assets/img/featherbox/`.
- `testar-site.py`: par PT/EN da página nova, link fixo do instalador, item em Outros projetos e contador igual ao número de itens.

### Projetos: WhatsApp Lite no lugar da F5 Tecnologia (21/12/2026)
- Seção Projetos: o artigo da F5 (`#proj-f5`) saiu e o do WhatsApp Lite (`#proj-wpplite`) entrou na mesma posição, depois do Orchestrator, no mesmo padrão: "Baixar para Windows" (página de download na mesma aba, com a seta, como o "Estudo de caso" dos outros artigos) e "Código no GitHub"; a versão (1.3.1) fica só no Resultado, não no subtítulo; Problema e Resultado à vista (219 MB contra ~5 MB em disco, RAM em segundo plano medida na 1.2, com uma conta, em 11/12/2026, 34 testes em Rust); em Ver detalhes, o que fiz, o que quebrou (RAM da 1.1; nome do contato citado quando a resposta era áudio, figurinha ou mídia sem legenda, como no commit b73535e do wppcleanoptmized), o que faria diferente e a limitação (sem certificado de empresa, aviso do SmartScreen e falso positivo de antivírus; RAM com a janela em uso; só Windows 10 e 11).
- "Em destaque": o card da F5 saiu; o card do WhatsApp Lite continua em primeiro, com o id `dest-wpplite` (o `proj-wpplite` agora é do artigo) e um terceiro link, "Detalhes", que leva ao artigo. Nota da seção voltou a "Três projetos".
- A F5 continua na Experiência, no topo e no estudo de caso (`casos/f5/`); nenhum outro link apontava para `#proj-f5`.
- `testar-site.py`: artigo do WhatsApp Lite em Projetos, botão na mesma aba, link "Detalhes" do card, descrição do bug do desfoque e nenhum `#proj-f5` no início (PT/EN).

### WhatsApp Lite: página de download e card em destaque (21/12/2026)
- Página nova `/whatsapp-lite/` (EN: `/en/whatsapp-lite/`), gerada de `src/whatsapp-lite.html`: botão "Baixar para Windows" no link fixo do último instalador (`releases/latest/download/WhatsApp-Lite-Setup.exe`), versão e data lidas da API pública do GitHub ao abrir (texto fixo 1.3.1 se a API falhar ou limitar), régua em escala do espaço em disco (~5 MB contra 219 MB do oficial, medido em 11/12/2026), recursos, passos de instalação com o aviso do SmartScreen e do antivírus (falso positivo do Kaspersky), requisitos e aviso de não afiliação. CSS próprio só nesta página; favicon e og:image do app em `assets/img/whatsapp-lite/`.
- "Em destaque": WhatsApp Lite como primeiro card, com imagem; o card abre a página de download em nova aba e "Ver o código" leva ao repositório. Nota da seção: "Três projetos" virou "Quatro projetos".
- `testar-site.py`: par PT/EN da página nova, botão no link fixo, card com `target="_blank"` e sem "assinatura" na página.

### Freelancer desde setembro de 2026 (11/12/2026)
- Experiência "Desenvolvedor Freelancer · Autônomo": início "Jun 2026" virou "Set 2026" (EN: "Sep 2026"); CVs (cv.html, cv.en.html e PDFs) regerados.

### Chatbot da Blip: contagem de scripts corrigida (11/12/2026)
- "162 scripts de mudança idempotentes" (estudo da F5 e desafio técnico do início, PT/EN) virou "87 scripts de mudança idempotentes no repositório (11/12/2026)"; o 162 não se reproduz mais na contagem do repositório.

### Augustus AI como projeto pessoal, experiência como freelancer (11/12/2026)
- Experiência "Engenheiro de Software · Augustus AI Solutions (em estruturação)" virou "Desenvolvedor Freelancer · Autônomo" (EN: "Freelance Developer · Self-employed") com os clientes Raízes & Escamas e Monobloco; "Agora", nota da seção, "Sobre mim" e AugustusApp ("Projeto pessoal") sem a Augustus como empresa; JSON-LD sem `worksFor` Augustus. CVs (cv.html, cv.en.html e PDFs) regerados com o mesmo texto.

### Estudo de caso da F5 enxugado e números atualizados (11/12/2026)
- Estudo da F5 (PT/EN) de ~8.400 para ~3.700 palavras: resumo no topo (problema, papel, resultados); removidos o estudo anterior completo (23/10), o bloco de regras de otimização, a tabela de áreas do painel (virou uma frase) e as linhas de "Tecnologias" por seção (uma só, deduplicada, em "Como o trabalho foi conduzido"). Listas de decisões, automações, "o que quebrou" e lições reduzidas.
- A tabela "Otimização do painel: antes e depois" (73,7 s → 0,08 s) foi para "Painel de operação"; o link "Ver a medição" do início aponta para `#f5-caso-painel`.
- Celulares Android: removidos detalhes que liam como evasão de detecção (aquecimento, ritmo humano, falsificação de build); celular 2 no ar desde 03/12/2026.
- Pós-venda: "Mega teste" e "Bateria até a rodada 50" viraram um bloco só (`#f5-megateste`): 83 rodadas até 11/12/2026, portão ainda não cumprido, piloto com clientes reais desde 02/12/2026.
- Números: 17 → 83 rodadas; 6.000+ → ~4.700 funções de teste em 337 arquivos (11/12/2026); 172/221 correções → 264 catalogadas, 215 aprovadas no reteste; 320+ → 478 testes na plataforma de atendimento (contagem estática, 06/11/2026). Aplicado também no início (PT/EN) e nas metatags.

### Estudo de caso da F5 ampliado com o dossiê de 26/11/2026 (11/12/2026)
- Quatro seções novas no estudo da F5 (PT/EN), com links na navegação do caso: API de vendas sobre um portal sem API (93 rotas, um Chrome por vez, incidentes), Chatbot na Blip (299 blocos, validador com prova de mutação, 162 scripts idempotentes), Painel de operação (construção, áreas e otimizações, sem capturas de tela) e Celulares Android em servidor (Redroid, IP residencial fixo, kill-switch, agente de cadastro, os 5 defeitos do primeiro cadastro real).
- Pós-venda: novo bloco fechado "Bateria de testes até a rodada 50" (método, camadas de verificação, tabela r1 a r50, custo de IA versus ganho, lições). O bloco das 17 rodadas e os números antigos (6.000+, 320+, 172) foram mantidos.
- Condução: registro de decisões (267 entradas), um dono por fato, bloco fechado de regras de otimização por sistema e quatro lições novas.
- Início: item novo em "Ver detalhes" da experiência F5, uma frase a mais em "O que eu fiz" e três desafios técnicos novos.
- Operadora e fornecedores de proxy e chip sem nome; custos só de IA. Nenhum item de stack ou competência foi alterado.

### Métricas da F5 atualizadas (30/11/2026)
- Cadastros que viram proposta: de ~89% para **93%** em novembro (410 de 443 tentativas, 13 a 30/11; 95% na última semana), medido pela auditoria diária do robô.
- Nova métrica de vendas do chatbot (14/10 a 21/11): 112 vendas (86 instaladas), mediana de 2 por dia e 18 por semana, ticket médio de R$ 134/mês na mensalidade cheia, ~R$ 15 mil de recorrência mensal e 13,3% de conversão.

### Auditoria de portfólio (posicionamento, credibilidade, performance)
- Cargo "CEO" virou "Fundador e Engenheiro de Software" no site e nos CVs; posicionamento "Engenheiro de Software, backend em Python e C#" (título, metatags, JSON-LD, og-image).
- Topo com a prova na primeira tela: 73,7 s para 0,08 s, 43% para ~89% e 595 testes do Orchestrator, cada um com link para a fonte.
- Removidas frases defensivas ("Não é vibe coding", "Não há métrica de antes e depois").
- Corrigido contra repositórios, PyPI e CI: Orchestrator está no PyPI (v1.5.1), suíte completa roda também no Windows, contagem de 595 testes, versão 1.4.0 vs 1.5.1.
- Estudos de caso saem dos modais para páginas próprias (`/casos/<caso>/`, `/en/cases/<caso>/`); HTML principal menor.
- Nova pipeline `src/` + `scripts/build.py` (substitui `scripts/gerar-en.py`): CSS inline, caminhos por profundidade, `sitemap.xml` com hreflang, JSON-LD, `robots.txt`, `404.html`.
- Contato refeito (links grandes, currículo em PDF logo abaixo do e-mail); CV com IAprovale e Orchestrator, ainda em 1 página.
- Acessibilidade: axe (WCAG 2.2 AA) sem violações em 9 páginas, 2 temas, 390 e 1440 px; região rolável da tabela da F5 focável; botões do topo em grade 2x2 no celular.

### Reformulação para leitura rápida (recrutador)
- Topo sem rolar: frase de apresentação, botões (e-mail, GitHub, LinkedIn, currículo), 3 números com antes e depois e 3 projetos em destaque (IAprovale, AI Agents Orchestrator, F5 Tecnologia).
- Projetos em destaque no formato problema, o que fiz, o que quebrou, o que faria diferente, resultado e limitação. AugustusApp, NotaME, Conector WhatsApp e Fabula Coop passam para "Outros projetos" (`<details>` fechado).
- Stack: principais (Python, FastAPI, PostgreSQL, Docker, Linux), secundárias em uma linha e grupo de IA com o projeto de cada ferramenta; lista completa recolhida.
- Novas seções "Como eu uso IA no meu trabalho" e "Como o DeepSeek é usado no IAprovale" (a partir do código do backend, com o que ainda não está pronto).
- Inglês estático em `/en/`, gerado por `scripts/gerar-en.py`; alternador de idioma vira link; `hreflang`, `canonical` e metatags por idioma. Testes em `scripts/testar-site.py`.
- Certificações AWS e Azure como "Planejado · início em fev/2027" (site e currículos); Claude e Codex só no projeto Orchestrator; PDFs do currículo regenerados.
- Leitura em camadas: resultados em produção e experiência primeiro (F5 em destaque), projetos com problema e resultado à vista e o restante em "Ver detalhes" (abre no próprio lugar); stack com a IA recolhida; IA no trabalho, DeepSeek, desafios e formação viram extras fechados por padrão. Links para dentro de blocos fechados abrem o bloco.
- Header sem fundo translúcido e que só esconde depois de uma rolagem contínua (sem piscar ao rolar ou abrir blocos); separação maior e título "Os projetos por trás desses números" antes da lista de projetos.
- Removido o formulário de contato (redundante com e-mail e links); o contato fica por e-mail, LinkedIn, Instagram e GitHub, sem serviço de terceiro.
- Voltam as animações e os hovers do site anterior: nome que sobe ao carregar, entradas ao rolar, números que contam, prévia que segue o cursor nos outros projetos, botões magnéticos, hora local, barra de progresso e palavra do rodapé. O topo ocupa a tela inteira e as métricas aparecem ao rolar. Movimento reduzido só faz fade curto.
- Removidos: quadros decorativos soltos e o formulário.

### Adicionado
- Estudo de caso do AI Agents Orchestrator (v1.4.0) em "Mais projetos": problema, solução, decisões, resultados verificáveis e o que ainda não está pronto (PT/EN), em um novo diálogo.
- Estudo de caso "Venda automatizada no WhatsApp: de 43% para ~89% de cadastros concluídos" no painel da F5, com contexto, diagnóstico, correções, tabela de resultados e forma de trabalho (PT/EN); substitui a versão anterior do mesmo caso ("Cadastro automático ~20% mais rápido"). O painel tem navegação entre os dois casos.
- Instagram pessoal (jonasaaugusto) e da Augustus AI (augustusaisolutions) na seção de contato e no rodapé.

### Alterado
- Blocos de métricas em número ímpar ocupam a largura toda na última célula no celular, sem célula vazia.
- E-mail de contato agora é jonasaugustosantosoliveira@gmail.com (página inicial e currículos PT/EN).
