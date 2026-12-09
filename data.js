// Trilhas do Curriculum. Levantamento de 2026-12-09; passos tirados dos programas das disciplinas e dos sumários dos livros.
// Ids de tópico e de passo são as chaves do progresso salvo no navegador: não renomeie nem reordene ids existentes.
// Trilha: id, nome, curto? (rótulo da navegação), resumo, consultados, topicos.
// Tópico: id, titulo, resumo, optativo?, passos [{id, t, d, onde, fazer?}], base [programas e sumários consultados], fontes [{t, a, isbn?, pt?, url?, livre?, nota?}].
window.TRILHAS = [
  {
    "id": "cc",
    "nome": "Ciência da computação",
    "curto": "Computação",
    "resumo": "O núcleo que quase toda universidade exige, mais redes, compiladores, bancos de dados, distribuídos, segurança e IA.",
    "consultados": "Diretriz curricular CS2023 (ACM/IEEE-CS/AAAI), MIT, Stanford, Berkeley, CMU, USP (IME) e Unicamp. OSSU e facul.dev só para comparar.",
    "topicos": [
      {
        "id": "cc-discreta",
        "titulo": "Matemática discreta e provas",
        "resumo": "Lógica, indução, conjuntos, grafos, contagem. Pré-requisito de algoritmos e de teoria da computação.",
        "fontes": [
          {
            "t": "Mathematics for Computer Science",
            "a": "Lehman, Leighton e Meyer",
            "isbn": "9781680921229",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/",
            "nota": "Com as aulas do MIT 6.1200J no OCW."
          },
          {
            "t": "How to Prove It",
            "a": "Daniel Velleman",
            "isbn": "9781108439534",
            "nota": "3ª ed. A USP (MAC0105) usa a 2ª."
          }
        ],
        "passos": [
          {
            "id": "cc-discreta-1",
            "t": "Proposições, predicados e conjuntos",
            "d": "Conectivos, tabelas-verdade, quantificadores e operações com conjuntos. É a linguagem em que todas as provas seguintes são escritas.",
            "onde": "MIT 6.1200J, aula 1 (MCS, seções 1.0–1.7, 3.1–3.3 e 3.6); Velleman, cap. 1–2",
            "fazer": "Exercícios das seções 1.5 e 2.2 de Velleman"
          },
          {
            "id": "cc-discreta-2",
            "t": "Técnicas de prova e indução",
            "d": "Provas diretas, por contradição e por casos, indução comum e indução forte. Treine escrever cada prova por extenso.",
            "onde": "MIT 6.1200J, aulas 2–3 (MCS, seções 1.8–1.9, 4.1 e 5.1–5.3); Velleman, cap. 3 e 6.1–6.4",
            "fazer": "Exercícios das seções 3.5 e 6.4 de Velleman"
          },
          {
            "id": "cc-discreta-3",
            "t": "Máquinas de estado e invariantes",
            "d": "Modelar um processo como máquina de estados e provar o que ele preserva. É a base para argumentar que um algoritmo está correto.",
            "onde": "MIT 6.1200J, aula 4 (capítulo atualizado de State Machines do MCS)"
          },
          {
            "id": "cc-discreta-4",
            "t": "Somas, notação assintótica e recorrências",
            "d": "Fechar somatórios, comparar crescimento de funções com O, Ω e Θ e resolver recorrências de divisão e conquista.",
            "onde": "MIT 6.1200J, aulas 5–7 (MCS, seções 14.1–14.7 e 22.1–22.5, sem a 22.4)"
          },
          {
            "id": "cc-discreta-5",
            "t": "Teoria dos números e criptografia",
            "d": "Divisibilidade, algoritmo de Euclides, aritmética modular, teorema de Euler e RSA.",
            "onde": "MIT 6.1200J, aulas 8–10 (MCS, seções 9.1–9.2, 9.5–9.9 e 9.11); Velleman, cap. 7",
            "fazer": "Exercícios da seção 7.5 de Velleman (criptografia de chave pública)"
          },
          {
            "id": "cc-discreta-6",
            "t": "Grafos",
            "d": "Coloração, emparelhamento, conectividade, árvores, grafos dirigidos e DAGs.",
            "onde": "MIT 6.1200J, aulas 11–14 (MCS, seções 12.1–12.3, 12.5–12.9, 12.11, 10–10.2 e 10.5)"
          },
          {
            "id": "cc-discreta-7",
            "t": "Relações e contagem",
            "d": "Relações de equivalência e de ordem, regras da soma e do produto, bijeções, permutações, combinações e inclusão-exclusão.",
            "onde": "MIT 6.1200J, aulas 15–17 (MCS, seções 4.3–4.5, 10.4, 10.6, 10.8, 10.10–10.11 e 15.1–15.10); Velleman, 4.4–4.5",
            "fazer": "Exercícios da seção 4.5 de Velleman (relações de equivalência)"
          },
          {
            "id": "cc-discreta-8",
            "t": "Probabilidade discreta",
            "d": "Espaços amostrais, probabilidade condicional, independência, variáveis aleatórias, esperança, variância e as cotas de Chebyshev e Chernoff.",
            "onde": "MIT 6.1200J, aulas 18–24 (MCS, cap. 17–20)"
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/pages/readings/",
          "https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/",
          "https://assets.cambridge.org/97811084/39534/toc/9781108439534_toc.pdf",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAC0105"
        ]
      },
      {
        "id": "cc-algoritmos",
        "titulo": "Algoritmos e estruturas de dados",
        "resumo": "Análise de complexidade, ordenação, grafos, programação dinâmica, algoritmos gulosos.",
        "fontes": [
          {
            "t": "Introduction to Algorithms",
            "a": "Cormen, Leiserson, Rivest e Stein",
            "isbn": "9780262046305",
            "nota": "4ª ed. Bibliografia da USP (MAC0338) e da Unicamp (MC458)."
          },
          {
            "t": "Algorithms",
            "a": "Jeff Erickson",
            "isbn": "9781792644832",
            "livre": true,
            "url": "https://jeffe.cs.illinois.edu/teaching/algorithms/"
          }
        ],
        "passos": [
          {
            "id": "cc-algoritmos-1",
            "t": "Análise de algoritmos e notação assintótica",
            "d": "Correção por invariantes de laço, custo no pior caso e as notações O, Ω e Θ, usando ordenação por inserção e merge sort como exemplo.",
            "onde": "CLRS, cap. 1–3",
            "fazer": "Exercícios do cap. 2 do CLRS"
          },
          {
            "id": "cc-algoritmos-2",
            "t": "Divisão e conquista e recorrências",
            "d": "Montar e resolver recorrências pelo método da substituição, árvore de recursão e teorema mestre. Karatsuba e Strassen como estudo de caso.",
            "onde": "CLRS, cap. 4; Erickson, cap. 1 (Recursion)",
            "fazer": "Exercícios do cap. 1 de Erickson"
          },
          {
            "id": "cc-algoritmos-3",
            "t": "Ordenação e algoritmos aleatorizados",
            "d": "Heapsort, quicksort aleatorizado, cota inferior para ordenação por comparação, ordenação em tempo linear e seleção.",
            "onde": "CLRS, cap. 5–9"
          },
          {
            "id": "cc-algoritmos-4",
            "t": "Estruturas de dados: hashing e árvores de busca",
            "d": "Tabelas de hash, árvores binárias de busca e árvores rubro-negras, com o custo de cada operação.",
            "onde": "CLRS, cap. 10–13"
          },
          {
            "id": "cc-algoritmos-5",
            "t": "Programação dinâmica",
            "d": "Reconhecer subestrutura ótima, escrever a recorrência e preencher a tabela. Mochila, corte de hastes e subsequência comum mais longa.",
            "onde": "CLRS, cap. 14; Erickson, cap. 2–3 (Backtracking, Dynamic Programming)",
            "fazer": "Exercícios do cap. 3 de Erickson"
          },
          {
            "id": "cc-algoritmos-6",
            "t": "Algoritmos gulosos e análise amortizada",
            "d": "Quando a escolha gulosa é segura e como provar isso. Análise amortizada com tabelas dinâmicas e union-find.",
            "onde": "CLRS, cap. 15, 16 e 19; Erickson, cap. 4 (Greedy Algorithms)"
          },
          {
            "id": "cc-algoritmos-7",
            "t": "Algoritmos em grafos",
            "d": "Busca em largura e em profundidade, ordenação topológica, árvores geradoras mínimas (Prim e Kruskal) e caminhos mínimos (Dijkstra, Bellman-Ford, Floyd-Warshall).",
            "onde": "CLRS, cap. 20–23; Erickson, cap. 5–9",
            "fazer": "Exercícios do cap. 8 de Erickson (Shortest Paths)"
          },
          {
            "id": "cc-algoritmos-8",
            "t": "Fluxo em redes e NP-completude",
            "d": "Ford-Fulkerson e o teorema do fluxo máximo e corte mínimo. Depois, as classes P e NP e como provar NP-completude por redução.",
            "onde": "CLRS, cap. 24 e 34; Erickson, cap. 10 e 12"
          }
        ],
        "base": [
          "https://excelsior.ecampus.com/introduction-algorithms-fourth-edition-4th/bk/9780262046305",
          "https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/3923/11599-transition-guide.pdf?dl=1",
          "https://jeffe.cs.illinois.edu/teaching/algorithms/",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAC0338",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2024/disciplinas/mc.html"
        ]
      },
      {
        "id": "cc-paradigmas",
        "titulo": "Paradigmas e estrutura de programas",
        "resumo": "Abstração, recursão, funções de ordem superior, interpretadores. Berkeley e CMU tratam como núcleo.",
        "fontes": [
          {
            "t": "Structure and Interpretation of Computer Programs",
            "a": "Abelson e Sussman",
            "isbn": "9780262510875",
            "livre": true,
            "nota": "2ª ed. Texto gratuito online. A USP (MAC0316) usa."
          },
          {
            "t": "CS61A",
            "a": "Berkeley",
            "livre": true,
            "url": "https://cs61a.org"
          }
        ],
        "passos": [
          {
            "id": "cc-paradigmas-1",
            "t": "Expressões, funções e ambientes",
            "d": "Como uma expressão é avaliada, como nomes são ligados a valores e como definir funções próprias.",
            "onde": "SICP, 1.1; CS61A, aulas 2–3 e 5",
            "fazer": "HW1 (Functions) e Lab 1 do CS61A"
          },
          {
            "id": "cc-paradigmas-2",
            "t": "Funções de ordem superior",
            "d": "Funções como argumentos e como valores de retorno, fechamentos e abstração de padrões de computação.",
            "onde": "SICP, 1.3; CS61A, aula 4",
            "fazer": "Projeto 1 do CS61A (The Game of Hog)"
          },
          {
            "id": "cc-paradigmas-3",
            "t": "Recursão e processos",
            "d": "Processos recursivos e iterativos, recursão em árvore e o custo de cada forma.",
            "onde": "SICP, 1.2; CS61A, aulas 9–10",
            "fazer": "HW3 (Recursion) do CS61A"
          },
          {
            "id": "cc-paradigmas-4",
            "t": "Abstração de dados e estruturas hierárquicas",
            "d": "Separar uso e representação com construtores e seletores. Listas, listas ligadas e árvores.",
            "onde": "SICP, 2.1–2.3; CS61A, aulas 11–15",
            "fazer": "Projeto 2 do CS61A (Computer Aided Typing Software) e HW4 (Recursive Data)"
          },
          {
            "id": "cc-paradigmas-5",
            "t": "Estado, mutação e objetos",
            "d": "Atribuição e estado local, o modelo de ambientes, classes, herança e operações genéricas.",
            "onde": "SICP, 2.4–2.5 e 3.1–3.3; CS61A, aulas 18–21",
            "fazer": "Projeto 3 do CS61A (Ants Vs. SomeBees)"
          },
          {
            "id": "cc-paradigmas-6",
            "t": "Avaliação adiada e programação funcional",
            "d": "Iteradores, geradores e streams. Depois, programação funcional pura com dados imutáveis e tipos algébricos.",
            "onde": "SICP, 3.5; CS61A, aulas 22–23 e 27–29",
            "fazer": "Lab 7 (Iterators and Generators) e HW7 (Gleam) do CS61A"
          },
          {
            "id": "cc-paradigmas-7",
            "t": "Interpretadores",
            "d": "Ler e avaliar um programa: análise sintática, eval e apply, e o avaliador metacircular.",
            "onde": "SICP, 4.1; CS61A, aula 30",
            "fazer": "HW8 (Interpreters) do CS61A"
          },
          {
            "id": "cc-paradigmas-8",
            "t": "Programação lógica e gerência de memória",
            "d": "Predicados, cláusulas e unificação. Por fim, pilha versus heap e coleta de lixo.",
            "onde": "SICP, 4.4 e 5.3; programa de MAC0316 (USP)"
          }
        ],
        "base": [
          "https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/6515/sicp.zip/full-text/book/book-Z-H-4.html",
          "https://cs61a.org/fa26/",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAC0316"
        ]
      },
      {
        "id": "cc-arquitetura",
        "titulo": "Lógica digital e arquitetura",
        "resumo": "De portas lógicas a uma CPU, conjunto de instruções, pipeline, memória. Cobre o que a computação exige de eletrônica.",
        "fontes": [
          {
            "t": "The Elements of Computing Systems",
            "a": "Nisan e Schocken",
            "isbn": "9780262539807",
            "url": "https://www.nand2tetris.org",
            "nota": "2ª ed. Os projetos do nand2tetris são gratuitos."
          },
          {
            "t": "Computer Organization and Design RISC-V Edition",
            "a": "Patterson e Hennessy",
            "isbn": "9780128203316",
            "nota": "2ª ed. A Unicamp (MC404) cita a edição MIPS."
          }
        ],
        "passos": [
          {
            "id": "cc-arquitetura-1",
            "t": "Lógica booleana e portas",
            "d": "Funções booleanas, tabelas-verdade e como construir todas as portas a partir de Nand.",
            "onde": "Nisan e Schocken, cap. 1; Patterson e Hennessy, apêndice A (The Basics of Logic Design)",
            "fazer": "Projeto 1 do nand2tetris (Boolean Logic)"
          },
          {
            "id": "cc-arquitetura-2",
            "t": "Aritmética binária e a ULA",
            "d": "Números com e sem sinal, complemento de dois, somadores e a unidade lógica e aritmética.",
            "onde": "Nisan e Schocken, cap. 2; Patterson e Hennessy, 2.4 e 3.1–3.3",
            "fazer": "Projeto 2 do nand2tetris (Boolean Arithmetic)"
          },
          {
            "id": "cc-arquitetura-3",
            "t": "Lógica sequencial e memória",
            "d": "Relógio, flip-flops, registradores, contadores e RAM.",
            "onde": "Nisan e Schocken, cap. 3",
            "fazer": "Projeto 3 do nand2tetris (Memory)"
          },
          {
            "id": "cc-arquitetura-4",
            "t": "Linguagem de máquina e conjunto de instruções",
            "d": "Operandos, modos de endereçamento, desvios e chamadas de procedimento, primeiro na máquina Hack e depois no RISC-V.",
            "onde": "Nisan e Schocken, cap. 4; Patterson e Hennessy, 2.1–2.10",
            "fazer": "Projeto 4 do nand2tetris (Machine Language)"
          },
          {
            "id": "cc-arquitetura-5",
            "t": "A CPU e o computador",
            "d": "Montar o caminho de dados e o controle de um processador de ciclo único e ligá-lo à memória.",
            "onde": "Nisan e Schocken, cap. 5; Patterson e Hennessy, 4.1–4.4",
            "fazer": "Projeto 5 do nand2tetris (Computer Architecture)"
          },
          {
            "id": "cc-arquitetura-6",
            "t": "Montador e carga de programas",
            "d": "Traduzir assembly para binário com tabela de símbolos, e o caminho de compilação, montagem, ligação e carga.",
            "onde": "Nisan e Schocken, cap. 6; Patterson e Hennessy, 2.12",
            "fazer": "Projeto 6 do nand2tetris (Assembler)"
          },
          {
            "id": "cc-arquitetura-7",
            "t": "Pipeline e hazards",
            "d": "Como o pipeline aumenta a vazão, e como hazards de dados e de controle são tratados com forwarding, stalls e predição.",
            "onde": "Patterson e Hennessy, 4.6–4.9",
            "fazer": "Exercícios do fim do cap. 4 de Patterson e Hennessy"
          },
          {
            "id": "cc-arquitetura-8",
            "t": "Hierarquia de memória",
            "d": "Tecnologias de memória, caches, como medir e melhorar o desempenho da cache, e memória virtual.",
            "onde": "Patterson e Hennessy, 5.1–5.4 e 5.7",
            "fazer": "Exercícios do fim do cap. 5 de Patterson e Hennessy"
          }
        ],
        "base": [
          "https://www.nand2tetris.org/course",
          "https://www.nand2tetris.org/project01",
          "https://www.zybooks.com/catalog/cod-risc-v/",
          "https://shop.elsevier.com/books/computer-organization-and-design-risc-v-edition/patterson/978-0-12-820331-6"
        ]
      },
      {
        "id": "cc-sistemas",
        "titulo": "Sistemas de computação",
        "resumo": "A máquina vista pelo programador: representação de dados, assembly, ligação, memória virtual, caches.",
        "fontes": [
          {
            "t": "Computer Systems: A Programmer's Perspective",
            "a": "Bryant e O'Hallaron",
            "isbn": "9780134092669",
            "url": "https://www.cs.cmu.edu/~213/",
            "nota": "3ª ed. Livro da CMU 15-213 e da Unicamp (MC404)."
          }
        ],
        "passos": [
          {
            "id": "cc-sistemas-1",
            "t": "Bits, bytes e inteiros",
            "d": "Representação de inteiros com e sem sinal, operações bit a bit, overflow e conversões.",
            "onde": "CS:APP, 2.1–2.3; CMU 15-213, aula 2",
            "fazer": "datalab do 15-213"
          },
          {
            "id": "cc-sistemas-2",
            "t": "Programas em nível de máquina",
            "d": "Assembly x86-64: registradores, acesso a dados, controle de fluxo, procedimentos e a pilha.",
            "onde": "CS:APP, 3.1–3.7; CMU 15-213, aulas 3–5",
            "fazer": "bomblab do 15-213"
          },
          {
            "id": "cc-sistemas-3",
            "t": "Dados em memória e buffer overflow",
            "d": "Arrays, structs e alinhamento em memória, e como um estouro de buffer sequestra o controle do programa.",
            "onde": "CS:APP, 3.8–3.11; CMU 15-213, aulas 5–6",
            "fazer": "attacklab do 15-213"
          },
          {
            "id": "cc-sistemas-4",
            "t": "Ligação",
            "d": "Símbolos, relocação, bibliotecas estáticas e dinâmicas, e o que o ligador faz com os arquivos objeto.",
            "onde": "CS:APP, cap. 7; CMU 15-213, aula 7"
          },
          {
            "id": "cc-sistemas-5",
            "t": "Hierarquia de memória, caches e otimização",
            "d": "Localidade, organização de caches e como escrever código que aproveita a cache e o processador.",
            "onde": "CS:APP, cap. 5 e 6.1–6.7; CMU 15-213, aulas 9–10 e 15",
            "fazer": "cachelab do 15-213"
          },
          {
            "id": "cc-sistemas-6",
            "t": "Memória virtual e alocação dinâmica",
            "d": "Tradução de endereços, TLB, mapeamento de memória e a implementação de malloc e free.",
            "onde": "CS:APP, 9.1–9.12; CMU 15-213, aulas 11–14",
            "fazer": "malloclab do 15-213"
          },
          {
            "id": "cc-sistemas-7",
            "t": "Controle de fluxo excepcional",
            "d": "Exceções, processos, fork e exec, sinais e controle de tarefas.",
            "onde": "CS:APP, 8.1–8.8; CMU 15-213, aulas 16–17",
            "fazer": "tshlab do 15-213 (um shell com controle de tarefas)"
          },
          {
            "id": "cc-sistemas-8",
            "t": "E/S, programação de rede e concorrência",
            "d": "E/S do Unix, sockets e um servidor web simples, threads, sincronização e paralelismo.",
            "onde": "CS:APP, cap. 10–12; CMU 15-213, aulas 18–24",
            "fazer": "proxylab do 15-213"
          }
        ],
        "base": [
          "https://www.cs.cmu.edu/~213/schedule.html"
        ]
      },
      {
        "id": "cc-so",
        "titulo": "Sistemas operacionais",
        "resumo": "Processos, escalonamento, concorrência, memória virtual, sistemas de arquivos.",
        "fontes": [
          {
            "t": "Operating Systems: Three Easy Pieces",
            "a": "Remzi e Andrea Arpaci-Dusseau",
            "isbn": "9781985086593",
            "livre": true,
            "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/"
          },
          {
            "t": "MIT 6.1810 e o livro do xv6",
            "a": "MIT",
            "livre": true,
            "url": "https://pdos.csail.mit.edu/6.1810/"
          }
        ],
        "passos": [
          {
            "id": "cc-so-1",
            "t": "Processos e chamadas de sistema",
            "d": "O que é um processo, fork, exec e wait, e como o kernel retoma o controle com execução direta limitada.",
            "onde": "OSTEP, cap. 4–6; livro do xv6, cap. Operating system interfaces e Operating system organization; MIT 6.1810, aulas 1–4",
            "fazer": "Labs util e syscall do 6.1810"
          },
          {
            "id": "cc-so-2",
            "t": "Escalonamento de CPU",
            "d": "FIFO, SJF, round robin, fila multinível com realimentação, loteria e escalonamento em várias CPUs.",
            "onde": "OSTEP, cap. 7–10"
          },
          {
            "id": "cc-so-3",
            "t": "Virtualização da memória",
            "d": "Espaços de endereçamento, tradução de endereços, segmentação, paginação, TLB e tabelas de páginas em vários níveis.",
            "onde": "OSTEP, cap. 13–20; livro do xv6, cap. Page tables; MIT 6.1810, aula 5",
            "fazer": "Lab pgtbl do 6.1810"
          },
          {
            "id": "cc-so-4",
            "t": "Traps, faltas de página e swapping",
            "d": "Entrada e saída do kernel, tratamento de faltas de página, copy-on-write e políticas de substituição de páginas.",
            "onde": "OSTEP, cap. 21–23; livro do xv6, cap. Traps and system calls; MIT 6.1810, aulas 6–8",
            "fazer": "Labs traps e cow do 6.1810"
          },
          {
            "id": "cc-so-5",
            "t": "Threads e travas",
            "d": "Threads, condições de corrida, implementação de travas com suporte do hardware e estruturas de dados com travas.",
            "onde": "OSTEP, cap. 26–29; livro do xv6, cap. Locking; MIT 6.1810, aula 12",
            "fazer": "Lab lock do 6.1810"
          },
          {
            "id": "cc-so-6",
            "t": "Sincronização e erros de concorrência",
            "d": "Variáveis de condição, semáforos, deadlock e concorrência baseada em eventos.",
            "onde": "OSTEP, cap. 30–33; livro do xv6, cap. Scheduling; MIT 6.1810, aulas 13–14"
          },
          {
            "id": "cc-so-7",
            "t": "Dispositivos de E/S e discos",
            "d": "Interrupções, drivers, DMA, discos rígidos e RAID.",
            "onde": "OSTEP, cap. 36–38; livro do xv6, cap. Interrupts and device drivers; MIT 6.1810, aula 11",
            "fazer": "Lab net do 6.1810 (driver de rede)"
          },
          {
            "id": "cc-so-8",
            "t": "Sistemas de arquivos e recuperação de falhas",
            "d": "Arquivos e diretórios, implementação de um sistema de arquivos, FFS, fsck e journaling, e LFS.",
            "onde": "OSTEP, cap. 39–43; livro do xv6, cap. File system; MIT 6.1810, aulas 17–18",
            "fazer": "Labs fs e mmap do 6.1810"
          }
        ],
        "base": [
          "https://pages.cs.wisc.edu/~remzi/OSTEP/",
          "https://pdos.csail.mit.edu/6.1810/2025/schedule.html",
          "https://pdos.csail.mit.edu/6.1810/xv6"
        ]
      },
      {
        "id": "cc-redes",
        "titulo": "Redes de computadores",
        "resumo": "Como a Internet funciona, camada por camada: aplicação, transporte, rede, enlace e redes sem fio, mais programação com sockets e segurança. Segue o Kurose e Ross, adotado pela USP (MAC0352) e pela Unicamp (MC832), com os laboratórios do Stanford CS144.",
        "fontes": [
          {
            "t": "Computer Networking: A Top-Down Approach",
            "a": "Kurose e Ross",
            "isbn": "9780136680284",
            "nota": "8ª ed. Livro-texto da Unicamp (MC832). A USP (MAC0352) lista a 6ª ed."
          },
          {
            "t": "CS144 Introduction to Computer Networking",
            "a": "Stanford",
            "livre": true,
            "url": "https://cs144.github.io/",
            "nota": "Checkpoints em C++ em que se constrói um TCP e um roteador IP."
          },
          {
            "t": "Wireshark Labs e programming assignments",
            "a": "Kurose e Ross",
            "livre": true,
            "url": "https://gaia.cs.umass.edu/kurose_ross/wireshark.php",
            "nota": "Laboratórios dos autores do livro, um por camada."
          },
          {
            "t": "Unix Network Programming, Vol. 1",
            "a": "Stevens, Fenner e Rudoff",
            "isbn": "9780131411555",
            "nota": "3ª ed. Bibliografia básica da USP (MAC0352) para sockets."
          }
        ],
        "passos": [
          {
            "id": "cc-redes-1",
            "t": "Visão geral da Internet",
            "d": "Borda e núcleo da rede, comutação de pacotes, atraso, perda e vazão, e o modelo em camadas com encapsulamento.",
            "onde": "Kurose e Ross, 1.1–1.5; Stanford CS144, aulas de introdução e de datagramas e encapsulamento",
            "fazer": "Wireshark Lab Getting Started do Kurose e Ross"
          },
          {
            "id": "cc-redes-2",
            "t": "Camada de aplicação",
            "d": "Arquitetura cliente-servidor e P2P, HTTP, e-mail, DNS e redes de distribuição de conteúdo.",
            "onde": "Kurose e Ross, 2.1–2.6",
            "fazer": "Wireshark Labs HTTP e DNS do Kurose e Ross"
          },
          {
            "id": "cc-redes-3",
            "t": "Programação com sockets",
            "d": "Escrever clientes e servidores TCP e UDP com a API de sockets, e atender várias conexões com select e poll.",
            "onde": "Kurose e Ross, 2.7; Stevens, Unix Network Programming vol. 1, cap. 3–8",
            "fazer": "Checkpoint 0 do CS144 (networking warmup) e o Webserver dos programming assignments do Kurose e Ross"
          },
          {
            "id": "cc-redes-4",
            "t": "Transporte sem conexão e transferência confiável",
            "d": "Multiplexação, UDP e os princípios de entrega confiável: números de sequência, confirmações, temporizadores e janelas.",
            "onde": "Kurose e Ross, 3.1–3.4; Stanford CS144, aula Reliability from unreliability",
            "fazer": "Checkpoint 1 do CS144 (montar o fluxo de bytes a partir de pedaços)"
          },
          {
            "id": "cc-redes-5",
            "t": "TCP e controle de congestionamento",
            "d": "Conexão TCP, controle de fluxo, estimativa de RTT, princípios de controle de congestionamento e os algoritmos do TCP.",
            "onde": "Kurose e Ross, 3.5–3.7; Stanford CS144, aulas TCP I, TCP Particulars e as três de congestion control",
            "fazer": "Checkpoints 2 e 3 do CS144 (receptor e emissor TCP) e Wireshark Lab TCP"
          },
          {
            "id": "cc-redes-6",
            "t": "Camada de rede: plano de dados",
            "d": "Encaminhamento e roteadores por dentro, IPv4, endereçamento e sub-redes, DHCP, NAT e IPv6.",
            "onde": "Kurose e Ross, 4.1–4.3",
            "fazer": "Checkpoint 6 do CS144 (roteador IP) e Wireshark Labs IP, DHCP e NAT"
          },
          {
            "id": "cc-redes-7",
            "t": "Camada de rede: plano de controle",
            "d": "Algoritmos de roteamento por estado de enlace e vetor de distâncias, OSPF, BGP e ICMP.",
            "onde": "Kurose e Ross, 5.1–5.4 e 5.6; Stanford CS144, aula Routing",
            "fazer": "Distance Vector Algorithm e Traceroute Lab dos programming assignments do Kurose e Ross"
          },
          {
            "id": "cc-redes-8",
            "t": "Camada de enlace e redes sem fio",
            "d": "Detecção de erros, acesso múltiplo, Ethernet, ARP, switches e VLANs, e o funcionamento das redes Wi-Fi e celulares.",
            "onde": "Kurose e Ross, 6.1–6.4, 6.7 e 7.1–7.4",
            "fazer": "Checkpoint 5 do CS144 (interface de rede com ARP) e Wireshark Labs Ethernet and ARP e 802.11 WiFi"
          },
          {
            "id": "cc-redes-9",
            "t": "Segurança em redes",
            "d": "Criptografia, integridade e assinaturas, autenticação, TLS, IPsec e VPNs, firewalls e detecção de intrusão.",
            "onde": "Kurose e Ross, 8.1–8.4, 8.6–8.7 e 8.9; Stanford CS144, aulas de Internet security",
            "fazer": "Wireshark Lab TLS do Kurose e Ross"
          }
        ],
        "base": [
          "https://www.pearson.com/en-us/subject-catalog/p/computer-networking/P200000003334/9780136681557",
          "https://cs144.github.io/",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAC0352",
          "https://ic.unicamp.br/historico-ic/graduacao/plano-desenvolvimento-disciplinas/1s2024/MC832A.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2024/disciplinas/mc.html",
          "https://gaia.cs.umass.edu/kurose_ross/wireshark.php",
          "https://gaia.cs.umass.edu/kurose_ross/programming.php",
          "https://www.obalkyknih.cz/file/toc/581032/pdf",
          "https://openlibrary.org/isbn/9780136680284",
          "https://openlibrary.org/isbn/9780131411555"
        ]
      },
      {
        "id": "cc-teoria",
        "titulo": "Teoria da computação",
        "resumo": "Autômatos, linguagens formais, computabilidade, complexidade e P vs NP.",
        "fontes": [
          {
            "t": "Introduction to the Theory of Computation",
            "a": "Michael Sipser",
            "isbn": "9781133187790",
            "url": "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/",
            "nota": "3ª ed. A USP (MAC0414) usa. Aulas do próprio Sipser grátis no MIT 18.404J."
          },
          {
            "t": "Theory of Computation",
            "a": "Jim Hefferon",
            "livre": true,
            "url": "https://hefferon.net/computation/"
          }
        ],
        "passos": [
          {
            "id": "cc-teoria-1",
            "t": "Linguagens regulares",
            "d": "Autômatos finitos determinísticos e não determinísticos, expressões regulares, a equivalência entre eles e o lema do bombeamento.",
            "onde": "Sipser, 1.1–1.4; MIT 18.404J, aulas 1–3; Hefferon, parte Automata",
            "fazer": "Exercícios e problemas do cap. 1 de Sipser"
          },
          {
            "id": "cc-teoria-2",
            "t": "Linguagens livres de contexto",
            "d": "Gramáticas livres de contexto, autômatos de pilha, a equivalência entre eles e o lema do bombeamento para essas linguagens.",
            "onde": "Sipser, 2.1–2.3; MIT 18.404J, aulas 3–5",
            "fazer": "Exercícios e problemas do cap. 2 de Sipser"
          },
          {
            "id": "cc-teoria-3",
            "t": "Máquinas de Turing e a tese de Church-Turing",
            "d": "Definição formal da máquina de Turing, variantes equivalentes e o que conta como algoritmo.",
            "onde": "Sipser, 3.1–3.3; MIT 18.404J, aulas 5–6; Hefferon, parte Mechanical Computation"
          },
          {
            "id": "cc-teoria-4",
            "t": "Decidibilidade",
            "d": "Problemas decidíveis sobre autômatos e gramáticas, diagonalização e a indecidibilidade do problema da parada.",
            "onde": "Sipser, 4.1–4.2; MIT 18.404J, aulas 7–8; Hefferon, parte Background"
          },
          {
            "id": "cc-teoria-5",
            "t": "Redutibilidade e o teorema da recursão",
            "d": "Provar indecidibilidade por redução, o método do histórico de computação e o teorema da recursão.",
            "onde": "Sipser, 5.1–5.2 e 6.1; MIT 18.404J, aulas 9–11",
            "fazer": "Exercícios e problemas do cap. 5 de Sipser"
          },
          {
            "id": "cc-teoria-6",
            "t": "Complexidade de tempo: P e NP",
            "d": "Medir tempo de execução, as classes P e NP e reduções em tempo polinomial.",
            "onde": "Sipser, 7.1–7.3; MIT 18.404J, aulas 12 e 14"
          },
          {
            "id": "cc-teoria-7",
            "t": "NP-completude",
            "d": "O teorema de Cook-Levin e provas de NP-completude por redução a partir de SAT.",
            "onde": "Sipser, 7.4–7.5; MIT 18.404J, aulas 15–16; Hefferon, parte Computational Complexity",
            "fazer": "Exercícios e problemas do cap. 7 de Sipser"
          },
          {
            "id": "cc-teoria-8",
            "t": "Complexidade de espaço",
            "d": "PSPACE, o teorema de Savitch, PSPACE-completude e jogos, as classes L e NL.",
            "onde": "Sipser, 8.1–8.4; MIT 18.404J, aulas 17–20"
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/pages/readings/",
          "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/pages/calendar/",
          "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/pages/syllabus/",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAC0414",
          "https://hefferon.net/computation/toc.html"
        ]
      },
      {
        "id": "cc-compiladores",
        "titulo": "Linguagens e compiladores",
        "resumo": "Análise léxica e sintática, interpretadores, representação intermediária, geração de código.",
        "fontes": [
          {
            "t": "Crafting Interpreters",
            "a": "Robert Nystrom",
            "isbn": "9780990582939",
            "livre": true,
            "url": "https://craftinginterpreters.com"
          },
          {
            "t": "Engineering a Compiler",
            "a": "Cooper e Torczon",
            "isbn": "9780128154120",
            "nota": "3ª ed. A Unicamp (MC921) cita a 2ª."
          }
        ],
        "passos": [
          {
            "id": "cc-compiladores-1",
            "t": "Estrutura de um compilador",
            "d": "As fases de um compilador e de um interpretador, e a linguagem Lox usada no resto do percurso.",
            "onde": "Cooper e Torczon, cap. 1; Nystrom, cap. 1–3"
          },
          {
            "id": "cc-compiladores-2",
            "t": "Análise léxica",
            "d": "Expressões regulares, autômatos finitos e a construção de um scanner.",
            "onde": "Cooper e Torczon, cap. 2; Nystrom, cap. 4",
            "fazer": "Scanner do jlox (Nystrom, cap. 4)"
          },
          {
            "id": "cc-compiladores-3",
            "t": "Análise sintática",
            "d": "Gramáticas, árvores sintáticas, parsing descendente recursivo e parsing LR.",
            "onde": "Cooper e Torczon, cap. 3; Nystrom, cap. 5–6",
            "fazer": "Parser de expressões do jlox (Nystrom, cap. 6)"
          },
          {
            "id": "cc-compiladores-4",
            "t": "Interpretador de árvore",
            "d": "Avaliar expressões, comandos, estado, controle de fluxo, funções, fechamentos e classes percorrendo a árvore.",
            "onde": "Nystrom, cap. 7–13",
            "fazer": "Completar o jlox até o cap. 13 (Inheritance)"
          },
          {
            "id": "cc-compiladores-5",
            "t": "Análise semântica e escopo",
            "d": "Tabelas de símbolos, resolução de nomes e tradução dirigida pela sintaxe.",
            "onde": "Cooper e Torczon, cap. 5; Nystrom, cap. 11"
          },
          {
            "id": "cc-compiladores-6",
            "t": "Representação intermediária e bytecode",
            "d": "Formas de representação intermediária e a compilação para bytecode executado por uma máquina virtual.",
            "onde": "Cooper e Torczon, cap. 4; Nystrom, cap. 14–17",
            "fazer": "Máquina virtual do clox até o cap. 17 (Compiling Expressions)"
          },
          {
            "id": "cc-compiladores-7",
            "t": "Procedimentos e ambiente de execução",
            "d": "Registros de ativação, convenções de chamada, forma do código gerado e coleta de lixo.",
            "onde": "Cooper e Torczon, cap. 6–7; Nystrom, cap. 24–26",
            "fazer": "Funções, fechamentos e coletor de lixo do clox (Nystrom, cap. 24–26)"
          },
          {
            "id": "cc-compiladores-8",
            "t": "Otimização e geração de código",
            "d": "Análise de fluxo de dados, otimizações escalares, seleção e escalonamento de instruções e alocação de registradores.",
            "onde": "Cooper e Torczon, cap. 8–13"
          }
        ],
        "base": [
          "https://craftinginterpreters.com/contents.html",
          "https://shop.elsevier.com/books/engineering-a-compiler/cooper/978-0-12-815412-0",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2024/disciplinas/mc.html"
        ]
      },
      {
        "id": "cc-bd",
        "titulo": "Bancos de dados",
        "resumo": "Modelo relacional, SQL, armazenamento e índices, transações, controle de concorrência.",
        "fontes": [
          {
            "t": "Database System Concepts",
            "a": "Silberschatz, Korth e Sudarshan",
            "isbn": "9780078022159",
            "nota": "7ª ed."
          },
          {
            "t": "CMU 15-445",
            "a": "Carnegie Mellon",
            "livre": true,
            "url": "https://15445.courses.cs.cmu.edu/",
            "nota": "Aulas gravadas."
          }
        ],
        "passos": [
          {
            "id": "cc-bd-1",
            "t": "Modelo relacional e álgebra relacional",
            "d": "Relações, esquemas, chaves e os operadores da álgebra relacional.",
            "onde": "Silberschatz, cap. 1–2; CMU 15-445, aula 1"
          },
          {
            "id": "cc-bd-2",
            "t": "SQL",
            "d": "Consultas, junções, agregação, subconsultas, visões, restrições de integridade, funções, gatilhos e consultas recursivas.",
            "onde": "Silberschatz, cap. 3–5; CMU 15-445, aula 2",
            "fazer": "Homework 1 (SQL) do 15-445"
          },
          {
            "id": "cc-bd-3",
            "t": "Projeto de bancos de dados",
            "d": "Modelo entidade-relacionamento, dependências funcionais e normalização.",
            "onde": "Silberschatz, cap. 6–7"
          },
          {
            "id": "cc-bd-4",
            "t": "Armazenamento e gerência de buffer",
            "d": "Discos e SSDs, páginas, organização de registros, armazenamento por coluna e o buffer pool.",
            "onde": "Silberschatz, 12.1–12.4 e 13.2–13.6; CMU 15-445, aulas 3–6",
            "fazer": "Project 1 (Buffer Pool Manager) e Homework 2 do 15-445"
          },
          {
            "id": "cc-bd-5",
            "t": "Índices",
            "d": "Tabelas de hash, árvores B+ e controle de concorrência em índices.",
            "onde": "Silberschatz, 14.1–14.5; CMU 15-445, aulas 7–10",
            "fazer": "Project 2 (Database Index) e Homework 3 do 15-445"
          },
          {
            "id": "cc-bd-6",
            "t": "Processamento e otimização de consultas",
            "d": "Ordenação, algoritmos de junção, modelos de execução e escolha de planos por custo.",
            "onde": "Silberschatz, cap. 15–16; CMU 15-445, aulas 11–17",
            "fazer": "Project 3 (Query Execution) e Homework 4 do 15-445"
          },
          {
            "id": "cc-bd-7",
            "t": "Transações e controle de concorrência",
            "d": "Propriedades ACID, serializabilidade, travamento em duas fases, ordenação por timestamp e MVCC.",
            "onde": "Silberschatz, cap. 17–18; CMU 15-445, aulas 18–21",
            "fazer": "Project 4 (Concurrency Control) e Homework 5 do 15-445"
          },
          {
            "id": "cc-bd-8",
            "t": "Recuperação",
            "d": "Logging, checkpoints e o algoritmo ARIES.",
            "onde": "Silberschatz, 19.1–19.9; CMU 15-445, aulas 22–23",
            "fazer": "Homework 6 (Recovery) do 15-445"
          }
        ],
        "base": [
          "https://15445.courses.cs.cmu.edu/fall2026/schedule.html",
          "https://www.db-book.com/toc-dir/toc.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2024/disciplinas/mc.html"
        ]
      },
      {
        "id": "cc-distribuidos",
        "titulo": "Sistemas distribuídos",
        "resumo": "Replicação, consenso, consistência, tolerância a falhas.",
        "fontes": [
          {
            "t": "Distributed Systems",
            "a": "van Steen e Tanenbaum",
            "isbn": "9789081540636",
            "livre": true,
            "url": "https://www.distributed-systems.net/index.php/books/ds4/",
            "nota": "4ª ed. Cópia digital gratuita."
          },
          {
            "t": "Designing Data-Intensive Applications",
            "a": "Kleppmann e Riccomini",
            "isbn": "9781098119065",
            "nota": "2ª ed."
          },
          {
            "t": "MIT 6.5840",
            "a": "MIT",
            "livre": true,
            "url": "https://pdos.csail.mit.edu/6.824/",
            "nota": "Laboratórios públicos."
          }
        ],
        "passos": [
          {
            "id": "cc-distribuidos-1",
            "t": "Modelo de sistema, RPC e threads",
            "d": "O que torna um sistema distribuído difícil, comunicação por RPC e o uso de threads para lidar com concorrência e espera.",
            "onde": "MIT 6.5840, aulas 1–2; van Steen e Tanenbaum, cap. 1 (Introduction) e capítulo Communication",
            "fazer": "Lab 1 (MapReduce) do 6.5840"
          },
          {
            "id": "cc-distribuidos-2",
            "t": "Tempo e coordenação",
            "d": "Sincronização de relógios, relógios lógicos e vetoriais, exclusão mútua distribuída e eleição de líder.",
            "onde": "van Steen e Tanenbaum, capítulo Coordination"
          },
          {
            "id": "cc-distribuidos-3",
            "t": "Replicação e tolerância a falhas",
            "d": "Modelos de falha, replicação primário-backup e um sistema de arquivos distribuído real.",
            "onde": "MIT 6.5840, aula 3 (GFS); van Steen e Tanenbaum, capítulo sobre tolerância a falhas",
            "fazer": "Lab 2 (Key/Value server) do 6.5840"
          },
          {
            "id": "cc-distribuidos-4",
            "t": "Consenso",
            "d": "Paxos e Raft: eleição, replicação do log, persistência e snapshots.",
            "onde": "MIT 6.5840, aulas 4, 6 e 7",
            "fazer": "Lab 3 (Raft) do 6.5840"
          },
          {
            "id": "cc-distribuidos-5",
            "t": "Consistência",
            "d": "Linearizabilidade e modelos mais fracos, e como o ZooKeeper e a replicação em cadeia os oferecem.",
            "onde": "MIT 6.5840, aulas 8–9 e 13; van Steen e Tanenbaum, capítulo sobre consistência e replicação; Kleppmann e Riccomini, capítulo sobre consistência e consenso",
            "fazer": "Lab 4 (KV Raft) do 6.5840"
          },
          {
            "id": "cc-distribuidos-6",
            "t": "Particionamento",
            "d": "Dividir dados entre grupos de réplicas e mover partições sem perder consistência.",
            "onde": "Kleppmann e Riccomini, capítulo sobre particionamento (sharding)",
            "fazer": "Lab 5 (Sharded KV) do 6.5840"
          },
          {
            "id": "cc-distribuidos-7",
            "t": "Transações distribuídas",
            "d": "Commit em duas fases, Spanner e controle de concorrência otimista.",
            "onde": "MIT 6.5840, aulas 11, 12 e 14; Kleppmann e Riccomini, capítulo sobre transações"
          },
          {
            "id": "cc-distribuidos-8",
            "t": "Falhas bizantinas e sistemas sem confiança",
            "d": "Consistência fork, blockchains e tolerância a falhas bizantinas.",
            "onde": "MIT 6.5840, aulas 19–21"
          }
        ],
        "base": [
          "https://pdos.csail.mit.edu/6.824/schedule.html",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2024/disciplinas/mc.html",
          "https://www.distributed-systems.net/index.php/books/ds4/"
        ]
      },
      {
        "id": "cc-seguranca",
        "titulo": "Segurança",
        "resumo": "Modelos de ameaça, isolamento, memória insegura, criptografia aplicada, segurança de redes. Depende de SO e redes.",
        "fontes": [
          {
            "t": "MIT 6.858 Computer Systems Security",
            "a": "Nickolai Zeldovich",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/"
          },
          {
            "t": "Security Engineering",
            "a": "Ross Anderson",
            "isbn": "9781119642787",
            "url": "https://www.cl.cam.ac.uk/archive/rja14/book.html",
            "nota": "3ª ed. Capítulos no site do autor."
          }
        ],
        "passos": [
          {
            "id": "cc-seguranca-1",
            "t": "Modelos de ameaça",
            "d": "Política, modelo de ameaça e mecanismo, e quem são os adversários reais.",
            "onde": "MIT 6.858, aula 1; Anderson, cap. 1–2"
          },
          {
            "id": "cc-seguranca-2",
            "t": "Ataques à memória",
            "d": "Sequestro do controle de fluxo por estouro de buffer e as defesas: canários, ASLR e páginas não executáveis.",
            "onde": "MIT 6.858, aulas 2–3",
            "fazer": "Lab 1 (Buffer Overflows) do 6.858"
          },
          {
            "id": "cc-seguranca-3",
            "t": "Isolamento e controle de acesso",
            "d": "Separação de privilégios, capacidades e sandbox de código nativo.",
            "onde": "MIT 6.858, aulas 4, 6 e 7; Anderson, cap. 6 (Access Control)",
            "fazer": "Lab 2 (Privilege Separation) do 6.858"
          },
          {
            "id": "cc-seguranca-4",
            "t": "Segurança na web",
            "d": "O modelo de segurança do navegador, mesma origem, XSS, CSRF e injeção.",
            "onde": "MIT 6.858, aulas 8, 9 e 11",
            "fazer": "Labs 5 (Browser Security) e 6 (JavaScript Sandboxing) do 6.858"
          },
          {
            "id": "cc-seguranca-5",
            "t": "Análise de programas para achar falhas",
            "d": "Execução simbólica para encontrar entradas que violam propriedades de segurança.",
            "onde": "MIT 6.858, aula 10",
            "fazer": "Lab 3 (Symbolic Execution) do 6.858"
          },
          {
            "id": "cc-seguranca-6",
            "t": "Criptografia e protocolos",
            "d": "Primitivas criptográficas e como montar protocolos com elas, até SSL e HTTPS.",
            "onde": "MIT 6.858, aulas 13–14; Anderson, cap. 4–5"
          },
          {
            "id": "cc-seguranca-7",
            "t": "Segurança de redes",
            "d": "Ataques à pilha TCP/IP e defesas de rede.",
            "onde": "MIT 6.858, aula 12; Anderson, cap. 21 (Network Attack and Defence)"
          },
          {
            "id": "cc-seguranca-8",
            "t": "Autenticação, canais laterais e privacidade",
            "d": "Senhas e outros fatores, ataques por canal lateral, navegação privada e comunicação anônima.",
            "onde": "MIT 6.858, aulas 16–19; Anderson, cap. 3 e 19"
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/pages/calendar/",
          "https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/pages/labs/",
          "https://www.cl.cam.ac.uk/archive/rja14/book.html"
        ]
      },
      {
        "id": "cc-ia",
        "titulo": "IA e aprendizado de máquina",
        "resumo": "Busca, raciocínio sob incerteza, aprendizado supervisionado, avaliação de modelos. Inclui data science. Pressupõe Probabilidade e Álgebra linear da trilha de Matemática.",
        "fontes": [
          {
            "t": "Artificial Intelligence: A Modern Approach",
            "a": "Russell e Norvig",
            "isbn": "9780134610993",
            "nota": "4ª ed. Aulas do MIT 6.034 grátis no OCW."
          },
          {
            "t": "An Introduction to Statistical Learning with Python",
            "a": "James, Witten, Hastie, Tibshirani e Taylor",
            "isbn": "9783031387463",
            "livre": true,
            "url": "https://www.statlearning.com"
          }
        ],
        "passos": [
          {
            "id": "cc-ia-1",
            "t": "Agentes e busca",
            "d": "Agentes racionais, busca sem informação e busca A* com heurísticas.",
            "onde": "Russell e Norvig, cap. 2–3; Berkeley CS188, aulas 1–3",
            "fazer": "Project 1 (Search) do CS188"
          },
          {
            "id": "cc-ia-2",
            "t": "Restrições e jogos",
            "d": "Problemas de satisfação de restrições, minimax, poda alfa-beta e expectimax.",
            "onde": "Russell e Norvig, cap. 5–6; Berkeley CS188, aulas 4–7",
            "fazer": "Project 2 (Multiagent Search) do CS188"
          },
          {
            "id": "cc-ia-3",
            "t": "Decisões sequenciais e aprendizado por reforço",
            "d": "Processos de decisão de Markov, iteração de valor e de política, e Q-learning.",
            "onde": "Russell e Norvig, cap. 17 e 22; Berkeley CS188, aulas 8–11",
            "fazer": "Project 3 (Reinforcement Learning) do CS188"
          },
          {
            "id": "cc-ia-4",
            "t": "Probabilidade e redes bayesianas",
            "d": "Representação, independência condicional, inferência exata e por amostragem, e redes de decisão.",
            "onde": "Russell e Norvig, cap. 12–13 e 16; Berkeley CS188, aulas 12–17"
          },
          {
            "id": "cc-ia-5",
            "t": "Raciocínio ao longo do tempo",
            "d": "Modelos ocultos de Markov e filtragem de partículas.",
            "onde": "Russell e Norvig, cap. 14; Berkeley CS188, aulas 18–19",
            "fazer": "Project 4 (Bayes Nets and HMMs) do CS188"
          },
          {
            "id": "cc-ia-6",
            "t": "Aprendizado supervisionado: regressão e classificação",
            "d": "O problema do aprendizado estatístico, regressão linear, regressão logística e naive Bayes.",
            "onde": "James et al., cap. 2–4; Russell e Norvig, cap. 19; Berkeley CS188, aula 20",
            "fazer": "Labs dos cap. 3 e 4 de James et al."
          },
          {
            "id": "cc-ia-7",
            "t": "Avaliação e seleção de modelos",
            "d": "Validação cruzada, bootstrap, seleção de variáveis e regularização.",
            "onde": "James et al., cap. 5–6",
            "fazer": "Labs dos cap. 5 e 6 de James et al."
          },
          {
            "id": "cc-ia-8",
            "t": "Árvores, SVM e redes neurais",
            "d": "Árvores de decisão e ensembles, máquinas de vetores de suporte, perceptron e redes neurais.",
            "onde": "James et al., cap. 8–10; Russell e Norvig, cap. 21; Berkeley CS188, aulas 21–23",
            "fazer": "Project 5 (Machine Learning) do CS188"
          }
        ],
        "base": [
          "https://inst.eecs.berkeley.edu/~cs188/fa25/",
          "https://inst.eecs.berkeley.edu/~cs188/fa25/projects/",
          "https://aima.cs.berkeley.edu/contents.html",
          "https://www.statlearning.com",
          "https://www.springer.com/book/9783031387463"
        ]
      },
      {
        "id": "cc-logica",
        "titulo": "Lógica e verificação formal",
        "optativo": true,
        "resumo": "Lógica aplicada e provadores de teoremas, com Lean. A USP exige Lógica e Verificação de Programas (MAC0239).",
        "fontes": [
          {
            "t": "Logic and Mechanized Reasoning",
            "a": "Avigad, Heule e Nawrocki",
            "livre": true,
            "url": "https://avigad.github.io/lamr/"
          },
          {
            "t": "Theorem Proving in Lean 4",
            "a": "Avigad e outros",
            "livre": true,
            "url": "https://lean-lang.org/theorem_proving_in_lean4/"
          }
        ],
        "passos": [
          {
            "id": "cc-logica-1",
            "t": "Indução e Lean como linguagem",
            "d": "Revisão de indução e invariantes, e um primeiro contato com Lean como linguagem de programação funcional.",
            "onde": "Avigad, Heule e Nawrocki, cap. 1–3; CMU 15-311, aulas Introduction, Induction, and Invariants e Introduction using Lean"
          },
          {
            "id": "cc-logica-2",
            "t": "Lógica proposicional",
            "d": "Sintaxe, semântica, formas normais e a implementação de fórmulas e avaliadores em Lean.",
            "onde": "Avigad, Heule e Nawrocki, cap. 4–5; CMU 15-311, aulas Propositional Logic, Normal Forms e Implementing Propositional Logic"
          },
          {
            "id": "cc-logica-3",
            "t": "Resolvedores SAT e sistemas de prova",
            "d": "DPLL, aprendizado de cláusulas por conflito, como codificar problemas em SAT e sistemas de prova para lógica proposicional.",
            "onde": "Avigad, Heule e Nawrocki, cap. 6–8; CMU 15-311, aulas de Basic SAT Techniques até Proof Systems for Propositional Logic"
          },
          {
            "id": "cc-logica-4",
            "t": "Lean como assistente de provas",
            "d": "Proposições como tipos, quantificadores, igualdade e o modo de táticas.",
            "onde": "Avigad, Heule e Nawrocki, cap. 9; Theorem Proving in Lean 4, cap. 3–5; CMU 15-311, aulas Lean as a Proof Assistant I e II",
            "fazer": "Exercícios dos cap. 3 e 4 de Theorem Proving in Lean 4"
          },
          {
            "id": "cc-logica-5",
            "t": "Lógica de primeira ordem",
            "d": "Sintaxe e semântica, unificação e implementação em Lean.",
            "onde": "Avigad, Heule e Nawrocki, cap. 10–11; CMU 15-311, aulas First-Order Logic, Unification e Implementing First-Order Logic"
          },
          {
            "id": "cc-logica-6",
            "t": "Procedimentos de decisão e SMT",
            "d": "Fecho de congruência, aritmética linear e o uso de resolvedores SMT.",
            "onde": "Avigad, Heule e Nawrocki, cap. 12, 14 e 15; CMU 15-311, aulas de Congruence Closure até Using SMT Solvers"
          },
          {
            "id": "cc-logica-7",
            "t": "Provadores automáticos e indução em Lean",
            "d": "Skolemização, provadores de primeira ordem, tipos indutivos e provas por indução em Lean.",
            "onde": "Avigad, Heule e Nawrocki, cap. 13, 16 e 17; Theorem Proving in Lean 4, cap. 7–8; CMU 15-311, aulas de Skolemization até Lean as a Proof Assistant III",
            "fazer": "Exercícios dos cap. 7 e 8 de Theorem Proving in Lean 4"
          },
          {
            "id": "cc-logica-8",
            "t": "Verificação de programas",
            "d": "Lógica de Hoare: pré e pós-condições, regras para atribuição, seleção e iteração, invariantes de laço e terminação.",
            "onde": "Huth e Ryan, Logic in Computer Science, cap. 4 (Program verification); programa de MAC0239 (USP)"
          }
        ],
        "base": [
          "https://avigad.github.io/lamr/",
          "https://lean-lang.org/theorem_proving_in_lean4/",
          "https://www.cs.cmu.edu/~mheule/15311-s26/schedule.html",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAC0239",
          "https://www.cambridge.org/9780521543101"
        ]
      },
      {
        "id": "cc-grafica",
        "titulo": "Computação gráfica",
        "optativo": true,
        "resumo": "Rasterização, transformações, iluminação, ray tracing. É a área de CS por trás de game dev.",
        "fontes": [
          {
            "t": "CS184 Computer Graphics",
            "a": "Berkeley",
            "livre": true,
            "url": "https://cs184.eecs.berkeley.edu"
          },
          {
            "t": "15-362 Computer Graphics",
            "a": "Carnegie Mellon"
          }
        ],
        "passos": [
          {
            "id": "cc-grafica-1",
            "t": "Rasterização e amostragem",
            "d": "Desenhar triângulos em pixels, aliasing e antialiasing por supersampling.",
            "onde": "Berkeley CS184, aulas 2–3",
            "fazer": "Homework 1 do CS184 (rasterizador), partes de triângulos e supersampling"
          },
          {
            "id": "cc-grafica-2",
            "t": "Transformações e projeção",
            "d": "Transformações 2D e 3D em coordenadas homogêneas, câmera e projeção perspectiva.",
            "onde": "Berkeley CS184, aulas 4–6",
            "fazer": "Homework 1 do CS184, parte de transformações"
          },
          {
            "id": "cc-grafica-3",
            "t": "Texturas, visibilidade e shading",
            "d": "Coordenadas baricêntricas, mapeamento de textura com mipmaps, z-buffer e modelos de iluminação locais.",
            "onde": "Berkeley CS184, aulas 7–9",
            "fazer": "Homework 1 do CS184, partes de textura"
          },
          {
            "id": "cc-grafica-4",
            "t": "Curvas, superfícies e malhas",
            "d": "Curvas e superfícies de Bézier, B-splines, representações de malhas e a estrutura half-edge.",
            "onde": "Berkeley CS184, aulas 10–12b",
            "fazer": "Homework 2 do CS184 (Bézier e malhas com half-edge)"
          },
          {
            "id": "cc-grafica-5",
            "t": "Ray tracing e estruturas de aceleração",
            "d": "Gerar raios, calcular interseções e acelerar com hierarquias de volumes envolventes.",
            "onde": "Berkeley CS184, aula 13",
            "fazer": "Homework 3 do CS184, partes de geração de raios e BVH"
          },
          {
            "id": "cc-grafica-6",
            "t": "Iluminação global e path tracing",
            "d": "Radiometria, integração de Monte Carlo, a equação de renderização, path tracing e materiais.",
            "onde": "Berkeley CS184, aulas 14–19",
            "fazer": "Homework 3 do CS184, partes de iluminação direta e global"
          },
          {
            "id": "cc-grafica-7",
            "t": "Cor e percepção",
            "d": "Como o olho percebe cor, espaços de cor e o que isso exige de uma imagem renderizada.",
            "onde": "Berkeley CS184, aulas 20–21"
          },
          {
            "id": "cc-grafica-8",
            "t": "Animação e simulação",
            "d": "Cinemática inversa, sistemas massa-mola, integração numérica e simulação de fluidos.",
            "onde": "Berkeley CS184, aulas 22–26",
            "fazer": "Homework 4 do CS184 (simulação de tecido)"
          }
        ],
        "base": [
          "https://cs184.eecs.berkeley.edu/fa26",
          "https://csd.cs.cmu.edu/course/15362/f24"
        ]
      },
      {
        "id": "cc-fpga",
        "titulo": "Engenharia de computação: FPGAs",
        "optativo": true,
        "resumo": "Projeto digital com VHDL ou Verilog e síntese em FPGA, depois de Arquitetura.",
        "fontes": [
          {
            "t": "Fundamentals of Digital Logic with Verilog Design",
            "a": "Brown e Vranesic",
            "isbn": "9780073380544",
            "nota": "3ª ed. Bibliografia da Unicamp (MC602 e MC613). Há uma versão do livro em VHDL."
          }
        ],
        "passos": [
          {
            "id": "cc-fpga-1",
            "t": "Processo de projeto digital",
            "d": "Do requisito ao circuito: descrição em linguagem de hardware, síntese, simulação e gravação em lógica programável.",
            "onde": "Brown e Vranesic, cap. 1; ementa de MC613 (Unicamp)"
          },
          {
            "id": "cc-fpga-2",
            "t": "Circuitos lógicos e minimização",
            "d": "Álgebra booleana, síntese de funções, mapas de Karnaugh e os primeiros módulos em Verilog.",
            "onde": "Brown e Vranesic, cap. 2",
            "fazer": "Problemas do fim do cap. 2 de Brown e Vranesic"
          },
          {
            "id": "cc-fpga-3",
            "t": "Números e circuitos aritméticos",
            "d": "Representação de números, somadores, subtratores e multiplicadores.",
            "onde": "Brown e Vranesic, cap. 3"
          },
          {
            "id": "cc-fpga-4",
            "t": "Blocos combinacionais",
            "d": "Multiplexadores, decodificadores, codificadores e comparadores descritos em Verilog.",
            "onde": "Brown e Vranesic, cap. 4"
          },
          {
            "id": "cc-fpga-5",
            "t": "Flip-flops, registradores e contadores",
            "d": "Latches, flip-flops, registradores de deslocamento e contadores síncronos.",
            "onde": "Brown e Vranesic, cap. 5"
          },
          {
            "id": "cc-fpga-6",
            "t": "Circuitos sequenciais síncronos",
            "d": "Máquinas de estados de Moore e Mealy, atribuição de estados e sua descrição em Verilog.",
            "onde": "Brown e Vranesic, cap. 6",
            "fazer": "Problemas do fim do cap. 6 de Brown e Vranesic"
          },
          {
            "id": "cc-fpga-7",
            "t": "Projeto de sistemas digitais",
            "d": "Separar via de dados e controle, memórias e um processador simples.",
            "onde": "Brown e Vranesic, cap. 7; ementa de MC602 (Unicamp)",
            "fazer": "Projeto final no estilo de MC613: especificar um sistema e demonstrá-lo em uma placa FPGA"
          },
          {
            "id": "cc-fpga-8",
            "t": "Implementação, ferramentas e teste",
            "d": "Como a síntese mapeia o projeto na FPGA, otimização lógica, ferramentas de CAD e teste de circuitos.",
            "onde": "Brown e Vranesic, cap. 8, 10 e 11 e apêndice B (Implementation Technology)"
          }
        ],
        "base": [
          "https://highered.mheducation.com/sites/0073380547/information_center_view0/table_of_contents.html",
          "https://www.ic.unicamp.br/historico-ic/graduacao/plano-desenvolvimento-disciplinas/2s2022/MC602A.pdf",
          "https://ic.unicamp.br/historico-ic/graduacao/plano-desenvolvimento-disciplinas/1s2024/MC613A.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2024/disciplinas/mc.html",
          "https://openlibrary.org/isbn/9780073380544"
        ]
      }
    ]
  },
  {
    "id": "mat",
    "nome": "Matemática",
    "resumo": "Da base escolar à graduação, com probabilidade, estatística e processos estocásticos cedo, para chegar ao que finanças quantitativas usa.",
    "consultados": "USP (IME), IMPA, MIT (Course 18 e OCW), Cambridge (Mathematical Tripos) e os pré-requisitos dos mestrados em finanças quantitativas de Berkeley, CMU e Baruch.",
    "topicos": [
      {
        "id": "mat-elementar",
        "titulo": "Matemática elementar e pré-cálculo",
        "resumo": "Conjuntos, funções, logaritmos, trigonometria, complexos, polinômios, geometria analítica. A matemática do ensino médio revista com o rigor que o cálculo pede.",
        "fontes": [
          {
            "t": "Fundamentos de Matemática Elementar",
            "a": "Gelson Iezzi e outros",
            "nota": "Volumes 1, 2, 3, 6 e 7. Bibliografia da USP (MAT0101)."
          },
          {
            "t": "Precalculus 2e",
            "a": "Jay Abramson (OpenStax)",
            "isbn": "9781951693978",
            "livre": true,
            "url": "https://openstax.org/details/books/precalculus-2e"
          }
        ],
        "passos": [
          {
            "id": "mat-elementar-1",
            "t": "Conjuntos e intervalos",
            "d": "Pertinência, inclusão, união, interseção, complementar e diferença, e a notação de intervalos na reta real.",
            "onde": "Iezzi, vol. 1 (Conjuntos e Funções), parte de conjuntos; MAT0101, item 5 do programa"
          },
          {
            "id": "mat-elementar-2",
            "t": "Funções",
            "d": "Domínio, contradomínio e imagem, funções injetoras, sobrejetoras e bijetoras, composta, inversa e imagem inversa de um conjunto.",
            "onde": "Iezzi, vol. 1, parte de funções; Precalculus 2e, seções 1.1, 1.2, 1.4 e 1.7; MAT0101, item 6"
          },
          {
            "id": "mat-elementar-3",
            "t": "Gráficos, transformações e módulo",
            "d": "Ler e esboçar gráficos, deslocar e refletir funções, e resolver equações e inequações com módulo.",
            "onde": "Precalculus 2e, seções 1.3, 1.5 e 1.6; MAT0101, itens 1 e 7"
          },
          {
            "id": "mat-elementar-4",
            "t": "Funções afins, quadráticas e polinomiais",
            "d": "Retas, parábolas e polinômios de grau maior: gráficos, divisão de polinômios, raízes, fatoração e inequações.",
            "onde": "Precalculus 2e, cap. 2 e seções 3.2 a 3.6; MAT0101, item 1"
          },
          {
            "id": "mat-elementar-5",
            "t": "Exponencial e logaritmo",
            "d": "Propriedades das potências e dos logaritmos, gráficos, e equações e inequações exponenciais e logarítmicas.",
            "onde": "Iezzi, vol. 2 (Logaritmos); Precalculus 2e, seções 4.1 a 4.7; MAT0101, item 4"
          },
          {
            "id": "mat-elementar-6",
            "t": "Trigonometria no triângulo e no ciclo",
            "d": "Razões no triângulo retângulo, radianos, ciclo trigonométrico, gráficos de seno e cosseno e funções trigonométricas inversas.",
            "onde": "Iezzi, vol. 3 (Trigonometria); Precalculus 2e, seções 5.1 a 5.4 e 6.1 a 6.3; MAT0101, item 3"
          },
          {
            "id": "mat-elementar-7",
            "t": "Identidades e equações trigonométricas",
            "d": "Fórmulas de soma, arco duplo e metade, e como resolver equações e inequações trigonométricas.",
            "onde": "Iezzi, vol. 3; Precalculus 2e, seções 7.1 a 7.5; MAT0101, item 3"
          },
          {
            "id": "mat-elementar-8",
            "t": "Números complexos e polinômios",
            "d": "Operações com complexos, forma polar, e a relação entre raízes e coeficientes de um polinômio.",
            "onde": "Iezzi, vol. 6 (Complexos, Polinômios, Equações); Precalculus 2e, seções 3.1, 3.5, 3.6 e 8.5"
          },
          {
            "id": "mat-elementar-9",
            "t": "Geometria analítica",
            "d": "Equação da reta, paralelismo e perpendicularidade, distâncias, circunferência e tangência, e as cônicas.",
            "onde": "Iezzi, vol. 7 (Geometria Analítica); Precalculus 2e, cap. 10; MAT0101, item 2"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0101",
          "https://openstax.org/books/precalculus-2e/pages/1-introduction-to-functions"
        ]
      },
      {
        "id": "mat-provas",
        "titulo": "Lógica, conjuntos e demonstrações",
        "resumo": "Como ler e escrever uma prova: quantificadores, indução, contrapositiva, absurdo.",
        "fontes": [
          {
            "t": "Book of Proof",
            "a": "Richard Hammack",
            "livre": true,
            "url": "https://richardhammack.github.io/BookOfProof/"
          },
          {
            "t": "Proofs and Fundamentals",
            "a": "Ethan Bloch",
            "isbn": "9781441971265",
            "nota": "2ª ed. Bibliografia da USP (MAT0101)."
          }
        ],
        "passos": [
          {
            "id": "mat-provas-1",
            "t": "Conjuntos",
            "d": "Notação de conjuntos, produto cartesiano, subconjuntos, conjunto das partes, união, interseção, complementar e conjuntos indexados.",
            "onde": "Book of Proof, cap. 1; Cambridge Numbers and Sets, parte Sets, relations and functions"
          },
          {
            "id": "mat-provas-2",
            "t": "Lógica",
            "d": "Conectivos, condicional e bicondicional, tabelas-verdade, equivalência lógica, quantificadores e como negar uma afirmação.",
            "onde": "Book of Proof, cap. 2; Cambridge Numbers and Sets, parte Introduction to number systems and logic"
          },
          {
            "id": "mat-provas-3",
            "t": "Contagem",
            "d": "Princípio multiplicativo, permutações, combinações, binômio de Newton, inclusão-exclusão e casa dos pombos.",
            "onde": "Book of Proof, cap. 3"
          },
          {
            "id": "mat-provas-4",
            "t": "Prova direta e por casos",
            "d": "Partir de definições precisas e encadear implicações até a conclusão, separando em casos quando preciso.",
            "onde": "Book of Proof, cap. 4"
          },
          {
            "id": "mat-provas-5",
            "t": "Contrapositiva e absurdo",
            "d": "Provar a contrapositiva, usar congruência de inteiros e argumentar por contradição.",
            "onde": "Book of Proof, caps. 5 e 6; Cambridge Numbers and Sets, prova por contradição"
          },
          {
            "id": "mat-provas-6",
            "t": "Existência, conjuntos e contraexemplos",
            "d": "Provas de se e somente se, de existência e unicidade, de igualdade e inclusão de conjuntos, e refutação por contraexemplo.",
            "onde": "Book of Proof, caps. 7, 8 e 9"
          },
          {
            "id": "mat-provas-7",
            "t": "Indução",
            "d": "Indução simples e forte, boa ordenação e menor contraexemplo, com o teorema fundamental da aritmética como exemplo.",
            "onde": "Book of Proof, cap. 10; MIT 18.100A, aula 1; Cambridge Numbers and Sets, parte The integers"
          },
          {
            "id": "mat-provas-8",
            "t": "Relações e funções",
            "d": "Relações de equivalência e partições, inteiros módulo n, funções injetoras e sobrejetoras, composição, inversa, imagem e pré-imagem.",
            "onde": "Book of Proof, caps. 11 e 12"
          },
          {
            "id": "mat-provas-9",
            "t": "Cardinalidade",
            "d": "Conjuntos enumeráveis e não enumeráveis, a não enumerabilidade de R e o teorema de Cantor sobre o conjunto das partes.",
            "onde": "Book of Proof, cap. 14; MIT 18.100A, aulas 2 e 3; Cambridge Numbers and Sets, parte Countability and uncountability",
            "fazer": "Assignment 1 do MIT 18.100A"
          }
        ],
        "base": [
          "https://richardhammack.github.io/BookOfProof/",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf",
          "https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/pages/calendar/",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0101"
        ]
      },
      {
        "id": "mat-calc1",
        "titulo": "Cálculo de uma variável",
        "resumo": "Limites, derivadas, integrais, séries.",
        "fontes": [
          {
            "t": "Um Curso de Cálculo, vol. 1",
            "a": "Hamilton Guidorizzi",
            "isbn": "9788521612599",
            "nota": "5ª ed. USP (MAT2453)."
          },
          {
            "t": "Calculus",
            "a": "Gilbert Strang",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/res-18-001-calculus-fall-2023/"
          },
          {
            "t": "MIT 18.01SC",
            "a": "MIT",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
            "nota": "Curso em vídeo."
          }
        ],
        "passos": [
          {
            "id": "mat-calc1-1",
            "t": "Limites e continuidade",
            "d": "A ideia de limite, propriedades algébricas, teorema do confronto e funções contínuas.",
            "onde": "Strang, Calculus, seções 2.6 e 2.7; MAT2453, limites e continuidade"
          },
          {
            "id": "mat-calc1-2",
            "t": "Derivada e regras de derivação",
            "d": "Derivada como taxa de variação e inclinação da tangente, e as regras de soma, produto, quociente e potência.",
            "onde": "MIT 18.01SC, unidade 1, parte A; Strang, Calculus, seções 2.1 a 2.5"
          },
          {
            "id": "mat-calc1-3",
            "t": "Regra da cadeia, derivação implícita e inversas",
            "d": "Derivar composições, funções definidas implicitamente, inversas e as trigonométricas inversas.",
            "onde": "MIT 18.01SC, unidade 1, parte B; Strang, Calculus, seções 4.1 a 4.4",
            "fazer": "Exam 1 do MIT 18.01SC"
          },
          {
            "id": "mat-calc1-4",
            "t": "Aplicações da derivada",
            "d": "Aproximação linear, esboço de gráficos, máximos e mínimos, taxas relacionadas e método de Newton.",
            "onde": "MIT 18.01SC, unidade 2, partes A e B; Strang, Calculus, seções 3.1 a 3.4 e 3.7"
          },
          {
            "id": "mat-calc1-5",
            "t": "Teorema do valor médio e antiderivadas",
            "d": "O teorema do valor médio e suas consequências, primitivas e equações diferenciais simples.",
            "onde": "MIT 18.01SC, unidade 2, parte C; Strang, Calculus, seções 3.8 e 5.2",
            "fazer": "Exam 2 do MIT 18.01SC"
          },
          {
            "id": "mat-calc1-6",
            "t": "Integral definida e teorema fundamental",
            "d": "Somas de Riemann, a integral definida e os dois teoremas fundamentais do cálculo.",
            "onde": "MIT 18.01SC, unidade 3, partes A e B; Strang, Calculus, seções 5.1 a 5.7; MAT2453"
          },
          {
            "id": "mat-calc1-7",
            "t": "Aplicações da integral",
            "d": "Áreas, volumes de sólidos de revolução, valor médio, comprimento de curva e integração numérica.",
            "onde": "MIT 18.01SC, unidade 3, partes B e C; Strang, Calculus, seções 5.8, 8.1 e 8.2",
            "fazer": "Exam 3 do MIT 18.01SC"
          },
          {
            "id": "mat-calc1-8",
            "t": "Técnicas de integração",
            "d": "Substituição trigonométrica, frações parciais, integração por partes, e coordenadas paramétricas e polares.",
            "onde": "MIT 18.01SC, unidade 4; Strang, Calculus, seções 7.1 a 7.4 e cap. 9",
            "fazer": "Exam 4 do MIT 18.01SC"
          },
          {
            "id": "mat-calc1-9",
            "t": "L'Hospital, integrais impróprias e séries de Taylor",
            "d": "Limites indeterminados, integrais em intervalos infinitos, convergência de séries e a fórmula de Taylor.",
            "onde": "MIT 18.01SC, unidade 5; Strang, Calculus, seções 7.5 e 10.1 a 10.5; MAT2453, fórmula de Taylor",
            "fazer": "Final Exam do MIT 18.01SC"
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
          "https://ocw.mit.edu/courses/res-18-001-calculus-fall-2023/pages/study-guide/",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT2453"
        ]
      },
      {
        "id": "mat-alglin1",
        "titulo": "Vetores e álgebra linear computacional",
        "resumo": "Sistemas lineares, matrizes, espaços vetoriais, autovalores. Junto com geometria analítica.",
        "fontes": [
          {
            "t": "Introduction to Linear Algebra",
            "a": "Gilbert Strang",
            "isbn": "9781733146678",
            "url": "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/",
            "nota": "6ª ed. Com o MIT 18.06SC grátis."
          },
          {
            "t": "Álgebra Linear",
            "a": "Boldrini e outros",
            "isbn": "9788529402024",
            "nota": "3ª ed. USP (MAT3211)."
          }
        ],
        "passos": [
          {
            "id": "mat-alglin1-1",
            "t": "Vetores, combinações lineares e geometria",
            "d": "Combinações lineares, produto escalar, comprimento e ângulo, e equações de retas e planos.",
            "onde": "Strang, cap. 1.1 a 1.3 e MIT 18.06SC, aula 1; MIT 18.02SC, unidade 1, parte A, para planos"
          },
          {
            "id": "mat-alglin1-2",
            "t": "Eliminação, inversas e A = LU",
            "d": "Resolver sistemas por eliminação, escrever cada passo como matriz, inverter matrizes e fatorar A = LU com permutações.",
            "onde": "Strang, cap. 2.1 a 2.4 e MIT 18.06SC, aulas 2 a 5"
          },
          {
            "id": "mat-alglin1-3",
            "t": "Espaços vetoriais, núcleo e solução completa de Ax = b",
            "d": "Subespaços, espaço coluna e núcleo, variáveis livres e a forma escalonada reduzida.",
            "onde": "Strang, cap. 3.1 a 3.3 e MIT 18.06SC, aulas 6 a 8"
          },
          {
            "id": "mat-alglin1-4",
            "t": "Independência, base, dimensão e os quatro subespaços",
            "d": "Independência linear, base e dimensão, e as dimensões dos quatro subespaços fundamentais.",
            "onde": "Strang, cap. 3.4 e 3.5 e MIT 18.06SC, aulas 9 e 10",
            "fazer": "Exam 1 do MIT 18.06SC"
          },
          {
            "id": "mat-alglin1-5",
            "t": "Ortogonalidade, projeções e mínimos quadrados",
            "d": "Subespaços ortogonais, projeção sobre retas e subespaços, ajuste por mínimos quadrados e Gram-Schmidt.",
            "onde": "Strang, cap. 4.1 a 4.4 e MIT 18.06SC, aulas 14 a 17"
          },
          {
            "id": "mat-alglin1-6",
            "t": "Determinantes",
            "d": "Propriedades, cofatores, regra de Cramer e o determinante como volume.",
            "onde": "Strang, cap. 5.1 a 5.3 e MIT 18.06SC, aulas 18 a 20"
          },
          {
            "id": "mat-alglin1-7",
            "t": "Autovalores e diagonalização",
            "d": "Autovalores e autovetores, diagonalização, potências de matrizes, matrizes de Markov e sistemas du/dt = Au.",
            "onde": "Strang, cap. 6.1, 6.2 e 6.5 e MIT 18.06SC, aulas 21 a 24",
            "fazer": "Exam 2 do MIT 18.06SC"
          },
          {
            "id": "mat-alglin1-8",
            "t": "Matrizes simétricas, positivas definidas e SVD",
            "d": "Teorema espectral para simétricas, testes de positividade, mínimos de funções e a decomposição em valores singulares.",
            "onde": "Strang, cap. 6.3 e 7.1 e MIT 18.06SC, aulas 25, 27 e 29"
          },
          {
            "id": "mat-alglin1-9",
            "t": "Transformações lineares e mudança de base",
            "d": "A matriz de uma transformação linear, mudança de base e matrizes semelhantes.",
            "onde": "Strang, cap. 8.1 e 8.2 e MIT 18.06SC, aulas 28, 30 e 31; MAT3211",
            "fazer": "Exam 3 do MIT 18.06SC"
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/",
          "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures/",
          "https://math.mit.edu/~gs/linearalgebra/ila6/indexila6.html",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT3211",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0122"
        ]
      },
      {
        "id": "mat-calc2",
        "titulo": "Cálculo de várias variáveis",
        "resumo": "Derivadas parciais, gradiente, integrais múltiplas, teoremas de Green, Stokes e Gauss.",
        "fontes": [
          {
            "t": "Um Curso de Cálculo, vols. 2 e 3",
            "a": "Hamilton Guidorizzi",
            "nota": "USP (MAT2454 e MAT0205)."
          },
          {
            "t": "MIT 18.02SC",
            "a": "MIT",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/"
          }
        ],
        "passos": [
          {
            "id": "mat-calc2-1",
            "t": "Vetores, produto vetorial e planos",
            "d": "Produto escalar e vetorial, determinantes como área e volume, e equações de planos no espaço.",
            "onde": "MIT 18.02SC, unidade 1, parte A; Strang, Calculus, seções 11.1 a 11.3"
          },
          {
            "id": "mat-calc2-2",
            "t": "Curvas parametrizadas",
            "d": "Posição, velocidade e aceleração de uma curva no espaço, e comprimento de arco.",
            "onde": "MIT 18.02SC, unidade 1, parte C; Strang, Calculus, cap. 12",
            "fazer": "Exam 1 do MIT 18.02SC"
          },
          {
            "id": "mat-calc2-3",
            "t": "Funções de várias variáveis e derivadas parciais",
            "d": "Curvas de nível, limites e continuidade, derivadas parciais, plano tangente e aproximação linear.",
            "onde": "MIT 18.02SC, unidade 2, parte A; Strang, Calculus, seções 13.1 a 13.3; MAT2454"
          },
          {
            "id": "mat-calc2-4",
            "t": "Regra da cadeia, gradiente e derivada direcional",
            "d": "Regra da cadeia em várias variáveis, gradiente como normal às curvas de nível e derivadas direcionais.",
            "onde": "MIT 18.02SC, unidade 2, parte B; Strang, Calculus, seções 13.4 e 13.5; MAT2454"
          },
          {
            "id": "mat-calc2-5",
            "t": "Máximos, mínimos e multiplicadores de Lagrange",
            "d": "Pontos críticos, teste da segunda derivada e otimização com restrições.",
            "onde": "MIT 18.02SC, unidade 2, partes A e C; Strang, Calculus, seções 13.6 e 13.7; MAT2454",
            "fazer": "Exam 2 do MIT 18.02SC"
          },
          {
            "id": "mat-calc2-6",
            "t": "Integrais duplas e mudança de variáveis",
            "d": "Integrais iteradas, coordenadas polares e o jacobiano em mudanças de variáveis.",
            "onde": "MIT 18.02SC, unidade 3, parte A; Strang, Calculus, seções 14.1 e 14.2; MAT2455, itens 1 a 3"
          },
          {
            "id": "mat-calc2-7",
            "t": "Campos vetoriais, integrais de linha e teorema de Green",
            "d": "Trabalho ao longo de curvas, campos conservativos e potenciais, fluxo no plano e o teorema de Green.",
            "onde": "MIT 18.02SC, unidade 3, partes B e C; Strang, Calculus, seções 15.1 a 15.3",
            "fazer": "Exam 3 do MIT 18.02SC"
          },
          {
            "id": "mat-calc2-8",
            "t": "Integrais triplas",
            "d": "Integrais em regiões do espaço com coordenadas cartesianas, cilíndricas e esféricas.",
            "onde": "MIT 18.02SC, unidade 4, parte A; Strang, Calculus, seções 14.3 e 14.4"
          },
          {
            "id": "mat-calc2-9",
            "t": "Fluxo, divergência e teorema de Stokes",
            "d": "Integrais de superfície, divergente e o teorema de Gauss, rotacional e o teorema de Stokes.",
            "onde": "MIT 18.02SC, unidade 4, partes B e C; Strang, Calculus, seções 15.4 a 15.6; MAT2455, itens 4 a 7",
            "fazer": "Exam 4 e Final Exam do MIT 18.02SC"
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
          "https://ocw.mit.edu/courses/res-18-001-calculus-fall-2023/pages/study-guide/",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT2454",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT2455",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0205",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-edo",
        "titulo": "Equações diferenciais ordinárias",
        "resumo": "EDOs de primeira e segunda ordem, sistemas lineares, transformada de Laplace.",
        "fontes": [
          {
            "t": "MIT 18.03SC",
            "a": "MIT",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/"
          }
        ],
        "passos": [
          {
            "id": "mat-edo-1",
            "t": "Equações separáveis e métodos geométricos",
            "d": "O que é uma EDO, equações separáveis, campos de direções e o método de Euler.",
            "onde": "MIT 18.03SC, unidade I, sessões Basic DE and separable equations, Geometric methods e Numerical methods"
          },
          {
            "id": "mat-edo-2",
            "t": "Equações lineares de primeira ordem",
            "d": "Linear contra não linear e solução por fator integrante.",
            "onde": "MIT 18.03SC, unidade I, sessões Linear vs. nonlinear, First order linear ODEs e Solution by integrating factors; Cambridge Differential Equations, primeira ordem"
          },
          {
            "id": "mat-edo-3",
            "t": "Exponenciais complexas e entradas senoidais",
            "d": "Aritmética complexa, funções senoidais e a resposta de uma equação de primeira ordem a uma entrada exponencial: ganho e defasagem.",
            "onde": "MIT 18.03SC, unidade I, sessões Complex arithmetic and exponentials, Sinusoidal functions e Exponential input; gain and phase lag"
          },
          {
            "id": "mat-edo-4",
            "t": "Equações autônomas e estabilidade",
            "d": "Equilíbrios, estabilidade e linhas de fase, com a equação logística como exemplo.",
            "onde": "MIT 18.03SC, unidade I, sessão First order autonomous DEs; Cambridge Differential Equations, equações não lineares de primeira ordem",
            "fazer": "Exam 1 do MIT 18.03SC"
          },
          {
            "id": "mat-edo-5",
            "t": "Segunda ordem com coeficientes constantes",
            "d": "Equação característica, osciladores amortecidos, resposta exponencial, coeficientes a determinar e ressonância.",
            "onde": "MIT 18.03SC, unidade II",
            "fazer": "Exam 2 do MIT 18.03SC"
          },
          {
            "id": "mat-edo-6",
            "t": "Séries de Fourier e entradas periódicas",
            "d": "Séries de Fourier, operações com elas e a resposta de uma EDO a uma entrada periódica.",
            "onde": "MIT 18.03SC, unidade III, sessões Fourier series basics, Operations on Fourier series e ODEs with periodic input; resonance"
          },
          {
            "id": "mat-edo-7",
            "t": "Transformada de Laplace, degrau e delta",
            "d": "Funções degrau e delta, resposta ao impulso, convolução e solução de problemas de valor inicial pela transformada de Laplace.",
            "onde": "MIT 18.03SC, unidade III, sessões sobre degrau e delta, convolução e transformada de Laplace",
            "fazer": "Exam 3 do MIT 18.03SC"
          },
          {
            "id": "mat-edo-8",
            "t": "Sistemas lineares de primeira ordem",
            "d": "Sistemas x' = Ax, autovalores e modos normais, e a exponencial de matriz.",
            "onde": "MIT 18.03SC, unidade IV, sessões Linear systems: introduction, Matrix methods: eigenvalues and normal modes e Matrix exponentials"
          },
          {
            "id": "mat-edo-9",
            "t": "Sistemas não lineares e retratos de fase",
            "d": "Retratos de fase, linearização perto de pontos críticos, ciclos limite e caos.",
            "onde": "MIT 18.03SC, unidade IV, sessões Qualitative behavior, phase portraits, Nonlinear systems e Linearization near critical points",
            "fazer": "Final Exam do MIT 18.03SC"
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-prob",
        "titulo": "Probabilidade",
        "resumo": "Espaços de probabilidade, variáveis aleatórias, distribuições, esperança, leis dos grandes números, teorema central do limite.",
        "fontes": [
          {
            "t": "Introduction to Probability",
            "a": "Blitzstein e Hwang",
            "isbn": "9781138369917",
            "livre": true,
            "url": "https://www.probabilitybook.net/",
            "nota": "2ª ed. PDF gratuito."
          },
          {
            "t": "A First Course in Probability",
            "a": "Sheldon Ross",
            "isbn": "9780134753119",
            "nota": "10ª ed. Usado no MIT 18.600, em Cambridge e na USP."
          }
        ],
        "passos": [
          {
            "id": "mat-prob-1",
            "t": "Contagem",
            "d": "Princípio multiplicativo, permutações, combinações e coeficientes multinomiais.",
            "onde": "Ross, seções 1.1 a 1.5; Blitzstein e Hwang, cap. 1; MIT 18.600, aulas 1 e 2"
          },
          {
            "id": "mat-prob-2",
            "t": "Axiomas e espaços amostrais",
            "d": "Espaço amostral, eventos, axiomas da probabilidade e resultados igualmente prováveis.",
            "onde": "Ross, seções 2.1 a 2.5; Blitzstein e Hwang, cap. 1; MIT 18.600, aulas 3 a 5",
            "fazer": "Problem Set 1 do MIT 18.600"
          },
          {
            "id": "mat-prob-3",
            "t": "Probabilidade condicional, Bayes e independência",
            "d": "Condicionar, a lei da probabilidade total, a fórmula de Bayes e eventos independentes.",
            "onde": "Ross, seções 3.1 a 3.5; Blitzstein e Hwang, cap. 2; MIT 18.600, aulas 6 e 7"
          },
          {
            "id": "mat-prob-4",
            "t": "Variáveis aleatórias discretas, esperança e variância",
            "d": "Função de probabilidade, esperança, esperança de uma função e variância.",
            "onde": "Ross, seções 4.1 a 4.5 e 4.9; Blitzstein e Hwang, caps. 3 e 4; MIT 18.600, aulas 8 a 10",
            "fazer": "Problem Set 3 do MIT 18.600"
          },
          {
            "id": "mat-prob-5",
            "t": "Binomial, Poisson e outras discretas",
            "d": "Bernoulli, binomial, Poisson, geométrica, binomial negativa e hipergeométrica, e a aproximação de Poisson para a binomial.",
            "onde": "Ross, seções 4.6 a 4.8; Blitzstein e Hwang, caps. 3 e 4; MIT 18.600, aulas 11, 12 e 14"
          },
          {
            "id": "mat-prob-6",
            "t": "Variáveis contínuas",
            "d": "Densidade, uniforme, normal, exponencial e a distribuição de uma função de variável aleatória.",
            "onde": "Ross, cap. 5; Blitzstein e Hwang, cap. 5; MIT 18.600, aulas 17 a 20",
            "fazer": "Problem Set 5 do MIT 18.600"
          },
          {
            "id": "mat-prob-7",
            "t": "Distribuições conjuntas, somas e covariância",
            "d": "Distribuição conjunta, independência, somas de variáveis independentes, covariância, correlação e transformações.",
            "onde": "Ross, cap. 6 e seções 7.1 a 7.4; Blitzstein e Hwang, caps. 7 e 8; MIT 18.600, aulas 21 a 24"
          },
          {
            "id": "mat-prob-8",
            "t": "Esperança condicional e função geradora de momentos",
            "d": "Esperança e variância condicionais, previsão e funções geradoras de momentos.",
            "onde": "Ross, seções 7.5 a 7.8; Blitzstein e Hwang, caps. 6 e 9; MIT 18.600, aulas 25 e 26"
          },
          {
            "id": "mat-prob-9",
            "t": "Lei dos grandes números e teorema central do limite",
            "d": "Desigualdades de Markov e Chebyshev, lei fraca e forte dos grandes números e o teorema central do limite.",
            "onde": "Ross, seções 8.2 a 8.4; Blitzstein e Hwang, cap. 10; MIT 18.600, aulas 27, 30 e 31",
            "fazer": "Problem Set 9 do MIT 18.600"
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/pages/calendar/",
          "https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/pages/readings/",
          "https://www.pearson.com/en-us/subject-catalog/p/first-course-in-probability-a/P200000006334",
          "https://www.routledge.com/Introduction-to-Probability-Second-Edition/Blitzstein-Hwang/p/book/9781138369917",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAE0121",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAE0221",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-estat",
        "titulo": "Estatística",
        "resumo": "Estimação, intervalos de confiança, testes de hipótese, regressão.",
        "fontes": [
          {
            "t": "All of Statistics",
            "a": "Larry Wasserman",
            "isbn": "9780387402727"
          },
          {
            "t": "Estatística Básica",
            "a": "Bussab e Morettin",
            "isbn": "9788547220228",
            "nota": "USP (MAE0121)."
          },
          {
            "t": "MIT 18.650",
            "a": "MIT",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/"
          }
        ],
        "passos": [
          {
            "id": "mat-estat-1",
            "t": "Distribuições amostrais e convergência",
            "d": "Amostra, estatística, tipos de convergência, teorema central do limite e método delta, e o que é um problema de inferência.",
            "onde": "Wasserman, caps. 5 e 6; MIT 18.650, sessões 1 e 2; MAE0212, item 1"
          },
          {
            "id": "mat-estat-2",
            "t": "Estimação pontual",
            "d": "Método dos momentos e máxima verossimilhança, viés, consistência e erro padrão.",
            "onde": "Wasserman, cap. 9; MIT 18.650, sessões 3 a 6; MIT 18.05, classe 10; MAE0212, item 2"
          },
          {
            "id": "mat-estat-3",
            "t": "Intervalos de confiança",
            "d": "Construir e interpretar intervalos de confiança para médias e proporções.",
            "onde": "MIT 18.05, classes 22 e 23; Bussab e Morettin, capítulos de inferência; MAE0212, item 2",
            "fazer": "Studio 9 do MIT 18.05 (simulação de intervalos de confiança)"
          },
          {
            "id": "mat-estat-4",
            "t": "Testes de hipóteses e p-valores",
            "d": "Hipóteses nula e alternativa, erros tipo I e II, poder, testes z e t, comparação de médias e teste para variância.",
            "onde": "Wasserman, cap. 10; MIT 18.650, sessões 7 a 10; MIT 18.05, classes 17 a 19; MAE0212, itens 3, 5 e 6",
            "fazer": "Studio 7 do MIT 18.05 (testes de significância)"
          },
          {
            "id": "mat-estat-5",
            "t": "Testes de aderência e tabelas de contingência",
            "d": "Testes qui-quadrado de aderência, homogeneidade e independência.",
            "onde": "MIT 18.650, sessões 11 e 12; MIT 18.05, classe 19; MAE0212, item 4"
          },
          {
            "id": "mat-estat-6",
            "t": "Inferência não paramétrica e bootstrap",
            "d": "Função de distribuição empírica, funcionais estatísticos e intervalos de confiança por bootstrap.",
            "onde": "Wasserman, caps. 7 e 8; MIT 18.05, classe 24",
            "fazer": "Studio 10 do MIT 18.05 (intervalos por bootstrap)"
          },
          {
            "id": "mat-estat-7",
            "t": "Inferência bayesiana",
            "d": "Priori, verossimilhança e posteriori, prioris conjugadas e intervalos de probabilidade.",
            "onde": "Wasserman, cap. 11; MIT 18.05, classes 11 a 16; MIT 18.650, sessões 17 e 18",
            "fazer": "Studio 5 do MIT 18.05 (atualização bayesiana discreta)"
          },
          {
            "id": "mat-estat-8",
            "t": "Regressão linear",
            "d": "Mínimos quadrados, inferência sobre os coeficientes, correlação e regressão múltipla.",
            "onde": "Wasserman, cap. 13; MIT 18.650, sessões 13 a 16; MIT 18.05, classe 26; MAE0212, item 7"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAE0212",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAE0121",
          "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/pages/lecture-slides/",
          "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/calendar/",
          "https://math.nyu.edu/media/math/filer_public/01/64/0164f4dc-22fc-4c4f-901e-394372b53526/math-ua_234_fall_2019.pdf",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-analise",
        "titulo": "Análise real",
        "resumo": "Números reais, sequências, continuidade, derivada e integral com rigor. A USP faz antes de probabilidade; aqui vem depois, como no roteiro de finanças do MIT.",
        "fontes": [
          {
            "t": "Análise Real, vol. 1",
            "a": "Elon Lages Lima",
            "isbn": "9788524400483",
            "nota": "USP (MAT0206) e IMPA."
          },
          {
            "t": "Basic Analysis I",
            "a": "Jiří Lebl",
            "isbn": "9781718862401",
            "livre": true,
            "url": "https://www.jirka.org/ra/",
            "nota": "MIT 18.100A."
          },
          {
            "t": "Calculus",
            "a": "Michael Spivak",
            "isbn": "9780914098911",
            "nota": "4ª ed. USP e Cambridge."
          }
        ],
        "passos": [
          {
            "id": "mat-analise-1",
            "t": "Conjuntos, indução e cardinalidade",
            "d": "Operações com conjuntos, indução, funções bijetoras e conjuntos enumeráveis e não enumeráveis.",
            "onde": "MIT 18.100A, aulas 1 a 3; Lima, cap. 1",
            "fazer": "Assignment 1 do MIT 18.100A"
          },
          {
            "id": "mat-analise-2",
            "t": "Números reais",
            "d": "Supremo e ínfimo, o axioma de completude, propriedade arquimediana, densidade dos racionais e valor absoluto.",
            "onde": "MIT 18.100A, aulas 3 a 6; Lebl, cap. 1; Lima, cap. 2; MAT0206, item 1",
            "fazer": "Assignment 3 do MIT 18.100A"
          },
          {
            "id": "mat-analise-3",
            "t": "Sequências",
            "d": "Convergência, sequências monótonas, subsequências, limite superior e inferior, Bolzano-Weierstrass e sequências de Cauchy.",
            "onde": "MIT 18.100A, aulas 7 a 10; Lebl, cap. 2; Lima, cap. 3; MAT0206, item 1"
          },
          {
            "id": "mat-analise-4",
            "t": "Séries numéricas",
            "d": "Convergência absoluta, testes da comparação, da razão, da raiz e de séries alternadas.",
            "onde": "MIT 18.100A, aulas 10 a 12; Lebl, cap. 2; Lima, cap. 4; MAT0206, item 5",
            "fazer": "Midterm Exam do MIT 18.100A"
          },
          {
            "id": "mat-analise-5",
            "t": "Limites de funções e continuidade",
            "d": "Limite de funções por épsilon e delta e por sequências, noções topológicas na reta e funções contínuas.",
            "onde": "MIT 18.100A, aulas 13 a 15; Lebl, cap. 3; Lima, caps. 5, 6 e 7"
          },
          {
            "id": "mat-analise-6",
            "t": "Teoremas sobre funções contínuas",
            "d": "Teorema do valor intermediário, máximo e mínimo em intervalos fechados e continuidade uniforme.",
            "onde": "MIT 18.100A, aulas 16 e 17; Lebl, cap. 3; Lima, cap. 7; MAT0206, item 2",
            "fazer": "Assignment 8 do MIT 18.100A"
          },
          {
            "id": "mat-analise-7",
            "t": "Derivada",
            "d": "Definição, regras, teorema de Rolle, teorema do valor médio e fórmula de Taylor com resto.",
            "onde": "MIT 18.100A, aulas 17 a 20; Lebl, cap. 4; Lima, caps. 8 e 9; MAT0206, item 3"
          },
          {
            "id": "mat-analise-8",
            "t": "Integral de Riemann",
            "d": "Somas de Riemann, integrabilidade de funções contínuas e o teorema fundamental do cálculo.",
            "onde": "MIT 18.100A, aulas 20 a 22; Lebl, cap. 5; Lima, caps. 10 e 11; MAT0206, item 4"
          },
          {
            "id": "mat-analise-9",
            "t": "Sequências e séries de funções",
            "d": "Convergência pontual e uniforme, teste M de Weierstrass, troca de limites e séries de potências.",
            "onde": "MIT 18.100A, aulas 23 a 25; Lebl, cap. 6; Lima, cap. 12; MAT0206, itens 6 e 7",
            "fazer": "Final Assignment do MIT 18.100A"
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/pages/calendar/",
          "https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/pages/lecture-notes-and-readings/",
          "https://www.jirka.org/ra/",
          "https://impa.br/en_US/?p=2012",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0206",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-alglin2",
        "titulo": "Álgebra linear abstrata",
        "resumo": "Espaços vetoriais e transformações lineares com prova, formas canônicas, espaços com produto interno.",
        "fontes": [
          {
            "t": "Linear Algebra Done Right",
            "a": "Sheldon Axler",
            "isbn": "9783031410253",
            "livre": true,
            "url": "https://linear.axler.net/",
            "nota": "4ª ed. Gratuito, também em português."
          },
          {
            "t": "Álgebra Linear",
            "a": "Elon Lages Lima",
            "isbn": "9788524400896",
            "nota": "IMPA."
          }
        ],
        "passos": [
          {
            "id": "mat-alglin2-1",
            "t": "Espaços vetoriais e subespaços",
            "d": "A definição axiomática de espaço vetorial sobre R ou C, subespaços, somas e somas diretas.",
            "onde": "Axler, cap. 1 (1A a 1C); Cambridge Linear Algebra, primeiro bloco",
            "fazer": "Exercícios 1C de Axler"
          },
          {
            "id": "mat-alglin2-2",
            "t": "Bases e dimensão",
            "d": "Span, independência linear, bases e dimensão em dimensão finita.",
            "onde": "Axler, cap. 2 (2A a 2C)"
          },
          {
            "id": "mat-alglin2-3",
            "t": "Transformações lineares e matrizes",
            "d": "Núcleo e imagem, teorema do núcleo e da imagem, matriz de uma transformação, invertibilidade e isomorfismos.",
            "onde": "Axler, seções 3A a 3D; Cambridge Linear Algebra, segundo bloco"
          },
          {
            "id": "mat-alglin2-4",
            "t": "Quocientes e dualidade",
            "d": "Produtos e quocientes de espaços, espaço dual, base dual e a transposta de uma transformação.",
            "onde": "Axler, seções 3E e 3F; MAT0222, somas diretas, quociente e dual"
          },
          {
            "id": "mat-alglin2-5",
            "t": "Autovalores e polinômio mínimo",
            "d": "Subespaços invariantes, autovalores, polinômios aplicados a operadores e o polinômio mínimo.",
            "onde": "Axler, cap. 4 e seções 5A e 5B; MAT0222, polinômios característico e minimal"
          },
          {
            "id": "mat-alglin2-6",
            "t": "Triangularização e diagonalização",
            "d": "Matrizes triangulares superiores, operadores diagonalizáveis e operadores que comutam.",
            "onde": "Axler, seções 5C a 5E",
            "fazer": "Exercícios 5D de Axler"
          },
          {
            "id": "mat-alglin2-7",
            "t": "Espaços com produto interno",
            "d": "Normas, bases ortonormais, Gram-Schmidt, complemento ortogonal e problemas de minimização.",
            "onde": "Axler, cap. 6 (6A a 6C); Cambridge Linear Algebra, espaços com produto interno"
          },
          {
            "id": "mat-alglin2-8",
            "t": "Teorema espectral e decomposição em valores singulares",
            "d": "Operadores autoadjuntos e normais, teorema espectral, operadores positivos, isometrias e SVD.",
            "onde": "Axler, seções 7A a 7E; MAT0222, adjunto, operadores normais e unitários"
          },
          {
            "id": "mat-alglin2-9",
            "t": "Forma de Jordan e formas quadráticas",
            "d": "Autovetores generalizados, operadores nilpotentes, forma de Jordan, e formas bilineares e quadráticas.",
            "onde": "Axler, seções 8A a 8C e 9A; MAT0222, formas quadráticas; Cambridge Linear Algebra, Jordan e formas bilineares"
          }
        ],
        "base": [
          "https://linear.axler.net/",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0222",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0122",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-numericos",
        "titulo": "Métodos numéricos e otimização",
        "resumo": "Erro numérico, zeros de funções, sistemas lineares numéricos, otimização convexa.",
        "fontes": [
          {
            "t": "Análise Numérica",
            "a": "Burden, Faires e Burden",
            "nota": "USP (MAP2220)."
          },
          {
            "t": "Convex Optimization",
            "a": "Boyd e Vandenberghe",
            "isbn": "9780521833783",
            "livre": true,
            "url": "https://web.stanford.edu/~boyd/cvxbook/"
          },
          {
            "t": "A Linear Algebra Primer for Financial Engineering",
            "a": "Dan Stefanica",
            "isbn": "9780979757655",
            "nota": "Baruch."
          }
        ],
        "passos": [
          {
            "id": "mat-numericos-1",
            "t": "Erro de arredondamento e convergência",
            "d": "Aritmética de ponto flutuante, erros de arredondamento e taxas de convergência de algoritmos.",
            "onde": "Burden, cap. 1, seções 1.2 e 1.3"
          },
          {
            "id": "mat-numericos-2",
            "t": "Zeros de funções",
            "d": "Bisseção, ponto fixo, método de Newton e suas variantes, e sistemas não lineares.",
            "onde": "Burden, caps. 2 e 10; MAP2220, item 1"
          },
          {
            "id": "mat-numericos-3",
            "t": "Sistemas lineares por métodos diretos",
            "d": "Eliminação gaussiana com pivotamento, fatoração LU e fatoração de Cholesky para matrizes simétricas positivas definidas.",
            "onde": "Burden, cap. 6; Stefanica (álgebra linear), caps. 2 e 6; MAP2210, item 1; Cambridge Numerical Analysis"
          },
          {
            "id": "mat-numericos-4",
            "t": "Métodos iterativos e condicionamento",
            "d": "Jacobi, Gauss-Seidel, gradientes conjugados, normas de matrizes e número de condição.",
            "onde": "Burden, cap. 7; MAP3121, sistemas lineares"
          },
          {
            "id": "mat-numericos-5",
            "t": "Interpolação e mínimos quadrados",
            "d": "Interpolação de Lagrange e Hermite, splines cúbicos e aproximação por mínimos quadrados.",
            "onde": "Burden, caps. 3 e 8; Stefanica (álgebra linear), seção 2.8; MAP2220, item 2; MAP2210, itens 2 e 3"
          },
          {
            "id": "mat-numericos-6",
            "t": "Integração numérica e EDOs",
            "d": "Regras do trapézio e de Simpson, Romberg, quadratura gaussiana, e métodos de Euler, Runge-Kutta e passo múltiplo.",
            "onde": "Burden, caps. 4 e 5; MAP2220, itens 3 e 4"
          },
          {
            "id": "mat-numericos-7",
            "t": "Conjuntos, funções e problemas convexos",
            "d": "Conjuntos e funções convexas, a forma padrão de um problema convexo, programação linear e quadrática.",
            "onde": "Boyd e Vandenberghe, caps. 2, 3 e 4; Cambridge Optimisation"
          },
          {
            "id": "mat-numericos-8",
            "t": "Dualidade",
            "d": "Função dual de Lagrange, problema dual, condições KKT e interpretação dos multiplicadores como preços.",
            "onde": "Boyd e Vandenberghe, cap. 5; Cambridge Optimisation, métodos de Lagrange e dualidade"
          },
          {
            "id": "mat-numericos-9",
            "t": "Algoritmos de otimização",
            "d": "Descida do gradiente, método de Newton, restrições de igualdade e métodos de barreira.",
            "onde": "Boyd e Vandenberghe, caps. 9, 10 e 11",
            "fazer": "Additional exercises de Boyd e Vandenberghe"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAP2220",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAP2210",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAP3121",
          "https://www.cengage.com/c/numerical-analysis-10e-burden/9781305253667PF",
          "https://web.stanford.edu/~boyd/cvxbook/",
          "http://www.fepress.org/wp-content/uploads/2014/06/nla_primer-toc.pdf",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-estocasticos",
        "titulo": "Processos estocásticos",
        "resumo": "Cadeias de Markov, processos de Poisson, martingais.",
        "fontes": [
          {
            "t": "Essentials of Stochastic Processes",
            "a": "Rick Durrett",
            "isbn": "9783319456133",
            "nota": "3ª ed. USP (MAE0312)."
          },
          {
            "t": "Markov Chains",
            "a": "J. R. Norris",
            "nota": "Cambridge (Part IB)."
          }
        ],
        "passos": [
          {
            "id": "mat-estocasticos-1",
            "t": "Cadeias de Markov e matriz de transição",
            "d": "Definição, exemplos e probabilidades de transição em n passos pela equação de Chapman-Kolmogorov.",
            "onde": "Durrett, cap. 1; Norris, cap. 1; MAE0312, item 1; Cambridge Markov Chains"
          },
          {
            "id": "mat-estocasticos-2",
            "t": "Classificação de estados",
            "d": "Classes comunicantes, recorrência e transiência, periodicidade, e passeios aleatórios.",
            "onde": "Durrett, cap. 1; Norris, cap. 1 (seção 1.2); MAE0312, item 1"
          },
          {
            "id": "mat-estocasticos-3",
            "t": "Probabilidades e tempos de absorção",
            "d": "Calcular a probabilidade de atingir um conjunto de estados e o tempo médio até lá.",
            "onde": "Durrett, cap. 1; Norris, cap. 1 (seção 1.3); Cambridge Markov Chains"
          },
          {
            "id": "mat-estocasticos-4",
            "t": "Distribuição estacionária e convergência",
            "d": "Distribuições invariantes, tempo médio de retorno, convergência ao equilíbrio e reversibilidade.",
            "onde": "Durrett, cap. 1; Norris, cap. 1 (seção 1.7); MAE0312, item 2",
            "fazer": "Exercícios do fim do cap. 1 de Durrett"
          },
          {
            "id": "mat-estocasticos-5",
            "t": "Processo de Poisson",
            "d": "Distribuição exponencial, construção do processo, Poisson composto, superposição e desbaste.",
            "onde": "Durrett, cap. 2; MAE0312, item 3"
          },
          {
            "id": "mat-estocasticos-6",
            "t": "Processos de renovação",
            "d": "Lei dos grandes números para renovações, aplicações a filas, idade e vida residual.",
            "onde": "Durrett, cap. 3; MAE0312, item 5"
          },
          {
            "id": "mat-estocasticos-7",
            "t": "Cadeias de Markov em tempo contínuo",
            "d": "Taxas de transição, equações de Kolmogorov, comportamento limite, nascimento e morte, e filas markovianas.",
            "onde": "Durrett, cap. 4; Norris, caps. 2 e 3; MAE0312, item 4"
          },
          {
            "id": "mat-estocasticos-8",
            "t": "Martingais em tempo discreto",
            "d": "Esperança condicional, martingais, tempos de parada, teorema da parada opcional e convergência.",
            "onde": "Durrett, cap. 5; MAE0312, item 6; Cambridge Stochastic Financial Models, martingais",
            "fazer": "Exercícios do fim do cap. 5 de Durrett"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAE0312",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAE0228",
          "https://sites.math.duke.edu/~rtd/EOSP/eosp.html",
          "https://www.cambridge.org/core/books/markov-chains/A3F966B10633A32C8F06F37158031739",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-series",
        "titulo": "Séries temporais",
        "resumo": "Estacionariedade, ARMA e ARIMA, volatilidade, previsão.",
        "fontes": [
          {
            "t": "Forecasting: Principles and Practice",
            "a": "Hyndman e Athanasopoulos",
            "isbn": "9780987507136",
            "livre": true,
            "url": "https://otexts.com/fpp3/",
            "nota": "3ª ed."
          },
          {
            "t": "Análise de Séries Temporais, vol. 1",
            "a": "Morettin e Toloi",
            "isbn": "9788521213512",
            "nota": "USP (MAE0325)."
          },
          {
            "t": "Analysis of Financial Time Series",
            "a": "Ruey Tsay",
            "isbn": "9780470414354",
            "nota": "3ª ed."
          }
        ],
        "passos": [
          {
            "id": "mat-series-1",
            "t": "Séries temporais e seus gráficos",
            "d": "Objetivos da análise, gráficos de tempo e sazonais, transformações e características de séries financeiras.",
            "onde": "Hyndman e Athanasopoulos, caps. 1 e 2; Tsay, cap. 1; MAE0325, item 1"
          },
          {
            "id": "mat-series-2",
            "t": "Estacionariedade e autocorrelação",
            "d": "Processos estocásticos, estacionariedade estrita e fraca, função de autocovariância e diferenciação.",
            "onde": "Hyndman e Athanasopoulos, seção 9.1; Tsay, cap. 2; MAE0325, item 2"
          },
          {
            "id": "mat-series-3",
            "t": "Tendência, sazonalidade e decomposição",
            "d": "Médias móveis, decomposição clássica e testes para tendência e sazonalidade.",
            "onde": "Hyndman e Athanasopoulos, cap. 3; Morettin e Toloi, capítulo de tendência e sazonalidade; MAE0325, item 3"
          },
          {
            "id": "mat-series-4",
            "t": "Avaliação de previsões",
            "d": "Métodos simples de referência, resíduos, intervalos de previsão e medidas de acurácia.",
            "onde": "Hyndman e Athanasopoulos, cap. 5; MAE0325, item 1"
          },
          {
            "id": "mat-series-5",
            "t": "Suavização exponencial",
            "d": "Suavização simples, com tendência e sazonal, e os modelos de espaço de estados associados.",
            "onde": "Hyndman e Athanasopoulos, cap. 8; Morettin e Toloi, capítulo de suavização exponencial; MAE0325, item 4"
          },
          {
            "id": "mat-series-6",
            "t": "Modelos AR, MA e ARMA",
            "d": "Notação do operador de defasagem, modelos autorregressivos e de médias móveis, FAC e FACP, estimação e escolha de ordem.",
            "onde": "Hyndman e Athanasopoulos, seções 9.2 a 9.6; Tsay, cap. 2; MIT 18.S096, aula 8; MAE0325, item 5"
          },
          {
            "id": "mat-series-7",
            "t": "ARIMA, previsão e modelos sazonais",
            "d": "Modelos não estacionários, o ciclo de identificação, estimação e diagnóstico, previsão e ARIMA sazonal.",
            "onde": "Hyndman e Athanasopoulos, seções 9.7 a 9.10; Morettin e Toloi, capítulo de modelos ARIMA; MAE0325, itens 6 e 7",
            "fazer": "Problem Set 4 do MIT 18.S096 e exercícios da seção 9.11 de Hyndman e Athanasopoulos"
          },
          {
            "id": "mat-series-8",
            "t": "Volatilidade",
            "d": "Heteroscedasticidade condicional e os modelos ARCH e GARCH para retornos financeiros.",
            "onde": "Tsay, cap. 3; MIT 18.S096, aula 9",
            "fazer": "Problem Set 5 do MIT 18.S096"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAE0325",
          "https://otexts.com/fpp3/",
          "https://otexts.com/fpp3/arima.html",
          "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/calendar/",
          "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/assignments/",
          "https://openlibrary.org/isbn/9780470414354"
        ]
      },
      {
        "id": "mat-financas",
        "titulo": "Matemática financeira quantitativa",
        "resumo": "A ponte para finanças: juros, derivativos, modelos de apreçamento.",
        "fontes": [
          {
            "t": "A Primer for the Mathematics of Financial Engineering",
            "a": "Dan Stefanica",
            "isbn": "9780979757624",
            "nota": "2ª ed. Baruch."
          },
          {
            "t": "MIT 18.S096",
            "a": "MIT",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/"
          }
        ],
        "passos": [
          {
            "id": "mat-financas-1",
            "t": "Opções, arbitragem e paridade put-call",
            "d": "Opções europeias, apreçamento livre de arbitragem, paridade put-call, e contratos a termo e futuros.",
            "onde": "Stefanica, seções 1.7 a 1.10; MIT 18.S096, aula 1",
            "fazer": "Exercícios do cap. 1 de Stefanica"
          },
          {
            "id": "mat-financas-2",
            "t": "Juros e títulos",
            "d": "Curvas de juros, títulos e seu rendimento, juros compostos discretos e contínuos, e títulos de cupom zero.",
            "onde": "Stefanica, seções 2.5 a 2.10"
          },
          {
            "id": "mat-financas-3",
            "t": "Duração, convexidade e imunização",
            "d": "Retornos percentuais e logarítmicos, deslocamentos paralelos da curva, duração e convexidade em dólares.",
            "onde": "Stefanica, seções 6.4 a 6.7",
            "fazer": "Exercícios do cap. 6 de Stefanica"
          },
          {
            "id": "mat-financas-4",
            "t": "Modelos de um período e modelo binomial",
            "d": "Mercados sem arbitragem e completos, apreçamento neutro ao risco num período e o modelo binomial em vários períodos.",
            "onde": "Stefanica (álgebra linear), cap. 3; Cambridge Stochastic Financial Models, parte Pricing contingent claims"
          },
          {
            "id": "mat-financas-5",
            "t": "Fórmula de Black-Scholes e gregas",
            "d": "Variáveis lognormais, a fórmula de Black-Scholes, derivação neutra ao risco, gregas e hedge delta e gama.",
            "onde": "Stefanica, caps. 3 e 4; MIT 18.S096, aula 19"
          },
          {
            "id": "mat-financas-6",
            "t": "Volatilidade implícita e bootstrapping",
            "d": "Método de Newton para calcular rendimento de títulos e volatilidade implícita, e bootstrapping da curva de juros zero.",
            "onde": "Stefanica, cap. 5"
          },
          {
            "id": "mat-financas-7",
            "t": "Diferenças finitas e a EDP de Black-Scholes",
            "d": "Aproximar derivadas por diferenças finitas, calcular gregas numericamente e chegar à EDP de Black-Scholes e à equação do calor.",
            "onde": "Stefanica, cap. 7 e seção 8.8"
          },
          {
            "id": "mat-financas-8",
            "t": "Carteiras ótimas e valor em risco",
            "d": "Multiplicadores de Lagrange, carteiras de variância mínima, teoria de Markowitz, modelos de fatores e VaR.",
            "onde": "Stefanica, cap. 9; Stefanica (álgebra linear), cap. 9; MIT 18.S096, aulas 7, 14 e 15",
            "fazer": "Problem Sets 6 e 7 do MIT 18.S096"
          }
        ],
        "base": [
          "http://www.fepress.org/wp-content/uploads/2011/03/2nd_ed-math_primer-toc.pdf",
          "http://www.fepress.org/wp-content/uploads/2014/06/nla_primer-toc.pdf",
          "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/calendar/",
          "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/assignments/",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-calcest",
        "titulo": "Cálculo estocástico",
        "resumo": "Movimento browniano, integral de Itô, equações diferenciais estocásticas, Black-Scholes.",
        "fontes": [
          {
            "t": "Stochastic Calculus for Finance I",
            "a": "Steven Shreve",
            "isbn": "9780387249681"
          },
          {
            "t": "Stochastic Calculus for Finance II",
            "a": "Steven Shreve",
            "isbn": "9780387401010"
          }
        ],
        "passos": [
          {
            "id": "mat-calcest-1",
            "t": "Modelo binomial sem arbitragem",
            "d": "Apreçamento por replicação em um e vários períodos e a medida neutra ao risco no modelo binomial.",
            "onde": "Shreve I, cap. 1 (The Binomial No-Arbitrage Pricing Model); Cambridge Stochastic Financial Models"
          },
          {
            "id": "mat-calcest-2",
            "t": "Probabilidade no espaço de lançamentos de moeda",
            "d": "Espaços finitos, esperança condicional, martingais e processos de Markov no modelo binomial.",
            "onde": "Shreve I, cap. 2 (Probability Theory on Coin Toss Space); Cambridge Stochastic Financial Models, parte Martingales"
          },
          {
            "id": "mat-calcest-3",
            "t": "Preços de estado e mudança de medida",
            "d": "Derivada de Radon-Nikodym e preços de estado no modelo binomial.",
            "onde": "Shreve I, cap. 3 (State Prices)"
          },
          {
            "id": "mat-calcest-4",
            "t": "Probabilidade geral e condicionamento",
            "d": "Espaços de probabilidade infinitos, esperança como integral, mudança de medida, sigma-álgebras como informação e esperança condicional geral.",
            "onde": "Shreve II, caps. 1 e 2"
          },
          {
            "id": "mat-calcest-5",
            "t": "Movimento browniano",
            "d": "Passeio aleatório escalado, definição do movimento browniano, variação quadrática, propriedade de Markov e princípio da reflexão.",
            "onde": "Shreve II, cap. 3; MIT 18.S096, aula 17; Cambridge Stochastic Financial Models, parte Brownian motion"
          },
          {
            "id": "mat-calcest-6",
            "t": "Integral de Itô e fórmula de Itô-Doeblin",
            "d": "Integral de Itô para integrandos simples e gerais, a fórmula de Itô-Doeblin e o cálculo em várias dimensões.",
            "onde": "Shreve II, seções 4.2 a 4.4 e 4.6; MIT 18.S096, aula 18",
            "fazer": "Problem Set 8 do MIT 18.S096"
          },
          {
            "id": "mat-calcest-7",
            "t": "Black-Scholes-Merton e apreçamento neutro ao risco",
            "d": "A equação de Black-Scholes-Merton, o teorema de Girsanov, a medida neutra ao risco e os teoremas fundamentais do apreçamento.",
            "onde": "Shreve II, seção 4.5 e cap. 5; MIT 18.S096, aula 19"
          },
          {
            "id": "mat-calcest-8",
            "t": "Equações diferenciais estocásticas e Feynman-Kac",
            "d": "EDEs, propriedade de Markov das soluções, a ligação com EDPs pelo teorema de Feynman-Kac e modelos de taxa de juros.",
            "onde": "Shreve II, cap. 6; MIT 18.S096, aula 21",
            "fazer": "Problem Set 9 do MIT 18.S096"
          }
        ],
        "base": [
          "https://sisis.rz.htw-berlin.de/inh2011/12395903.pdf",
          "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/calendar/",
          "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/pages/assignments/",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      }
    ]
  },
  {
    "id": "fil",
    "nome": "Filosofia",
    "resumo": "Da filosofia antiga à contemporânea, analítica e continental, e as áreas por tema: lógica, ética, política, conhecimento e estética.",
    "consultados": "USP (FFLCH), Unicamp (IFCH), Oxford, Cambridge e Harvard.",
    "topicos": [
      {
        "id": "fil-intro",
        "titulo": "O que é filosofia",
        "resumo": "Os problemas centrais em linguagem simples, antes dos textos.",
        "fontes": [
          {
            "t": "What Does It All Mean?",
            "a": "Thomas Nagel",
            "isbn": "9780195174373",
            "pt": "Uma breve introdução à filosofia (WMF Martins Fontes)"
          },
          {
            "t": "Yale Open Courses: PHIL 176 e PHIL 181",
            "a": "Shelly Kagan e Tamar Gendler",
            "livre": true,
            "url": "https://oyc.yale.edu/philosophy"
          }
        ],
        "passos": [
          {
            "id": "fil-intro-1",
            "t": "O que é filosofia e o problema do ceticismo",
            "d": "A filosofia trabalha com perguntas que surgem da própria experiência, não de livros. A primeira é se podemos saber que existe algo além da nossa mente.",
            "onde": "Nagel, Uma breve introdução à filosofia, caps. 1 e 2",
            "fazer": "Questão de leitura: reconstrua em premissas e conclusão o argumento do cap. 2 de que todas as evidências passam pela mente, e diga qual premissa você atacaria."
          },
          {
            "id": "fil-intro-2",
            "t": "Outras mentes",
            "d": "Como saber que outras pessoas têm experiências, se só temos acesso ao comportamento delas. Nagel examina o argumento por analogia e seus limites.",
            "onde": "Nagel, Uma breve introdução à filosofia, cap. 3"
          },
          {
            "id": "fil-intro-3",
            "t": "Mente e corpo",
            "d": "Dualismo e fisicalismo: a mente é algo além do cérebro ou um aspecto dele. Kagan apresenta as duas posições e os argumentos a favor da alma.",
            "onde": "Nagel, cap. 4; Yale PHIL 176 (Kagan), aulas 2 a 6",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 10(a): \"A dor no meu pé me fez movê-lo.\" O dualista pode concordar?"
          },
          {
            "id": "fil-intro-4",
            "t": "O significado das palavras",
            "d": "O que faz um som ou uma marca significar algo, e como uma palavra geral se aplica a infinitos casos.",
            "onde": "Nagel, cap. 5"
          },
          {
            "id": "fil-intro-5",
            "t": "Livre-arbítrio",
            "d": "Se tudo o que fazemos tem causas anteriores, em que sentido poderíamos ter agido de outro modo, e o que isso faz com a responsabilidade.",
            "onde": "Nagel, cap. 6",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 9: liberdade não é nada além de poder fazer o que se quer? Discuta."
          },
          {
            "id": "fil-intro-6",
            "t": "Certo e errado",
            "d": "Por que agir moralmente se ninguém está vendo, e as duas grandes respostas modernas: consequências e deveres.",
            "onde": "Nagel, cap. 7; Yale PHIL 181 (Gendler), aulas 2 (O anel de Giges), 12 (utilitarismo), 13 (deontologia) e 14 (o problema do bonde)"
          },
          {
            "id": "fil-intro-7",
            "t": "Justiça",
            "d": "Se é injusto que algumas pessoas nasçam com mais vantagens que outras, e o que o Estado deve fazer a respeito.",
            "onde": "Nagel, cap. 8; Yale PHIL 181, aulas 19 (Hobbes), 21 e 22 (igualdade)"
          },
          {
            "id": "fil-intro-8",
            "t": "Identidade pessoal",
            "d": "O que faz de você hoje a mesma pessoa que existirá amanhã: alma, corpo ou personalidade, e se é isso que importa.",
            "onde": "Yale PHIL 176, aulas 10 a 13",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 7(a): nos próximos dez anos todas as células do seu corpo serão substituídas. Você sobrevive a essa mudança?"
          },
          {
            "id": "fil-intro-9",
            "t": "A morte",
            "d": "Se a morte é o fim, por que seria ruim para quem morre. Kagan desenvolve a resposta pela privação dos bens da vida.",
            "onde": "Nagel, cap. 9; Yale PHIL 176, aulas 16 a 18 e 22"
          },
          {
            "id": "fil-intro-10",
            "t": "O sentido da vida",
            "d": "Se nada do que fazemos importa de um ponto de vista amplo o bastante, se isso tira o sentido da vida ou não.",
            "onde": "Nagel, cap. 10; Yale PHIL 176, aula 23"
          }
        ],
        "base": [
          "https://oyc.yale.edu/philosophy/phil-176",
          "https://oyc.yale.edu/philosophy/phil-181",
          "https://philosophy.site.ox.ac.uk/course-descriptions-first-public-examination-fpe",
          "https://www.phil.cam.ac.uk/files/gtc_2025-26_-_final_2025_07.pdf",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht0_1_2021.pdf"
        ]
      },
      {
        "id": "fil-logica",
        "titulo": "Lógica",
        "resumo": "Lógica proposicional e de primeira ordem, validade, dedução natural. Obrigatória nas cinco universidades.",
        "fontes": [
          {
            "t": "Introdução à Lógica",
            "a": "Cezar Mortari",
            "isbn": "9788539306305",
            "nota": "2ª ed. Adotado por USP e Unicamp."
          },
          {
            "t": "The Logic Manual",
            "a": "Volker Halbach",
            "isbn": "9780199587841",
            "nota": "Oxford."
          },
          {
            "t": "forall x: Calgary",
            "a": "Magnus e Button",
            "livre": true,
            "url": "https://forallx.openlogicproject.org/"
          }
        ],
        "passos": [
          {
            "id": "fil-logica-1",
            "t": "Argumentos e validade",
            "d": "Distinguir verdade de validade: um argumento é válido quando é impossível as premissas serem verdadeiras e a conclusão falsa.",
            "onde": "forall x: Calgary, parte I (caps. 1 a 3)",
            "fazer": "Os exercícios práticos (Practice exercises) ao fim dos capítulos desta parte."
          },
          {
            "id": "fil-logica-2",
            "t": "A silogística de Aristóteles",
            "d": "A primeira lógica formal: enunciados com todo, algum e nenhum, as figuras do silogismo e por que ela não dá conta da quantificação múltipla.",
            "onde": "SEP, 'Aristotle's Logic', seções 3 a 5"
          },
          {
            "id": "fil-logica-3",
            "t": "Simbolização na lógica verofuncional",
            "d": "Traduzir frases do português para fórmulas com conectivos, e separar uso de menção, linguagem-objeto de metalinguagem.",
            "onde": "forall x: Calgary, parte II (caps. 4 a 8)",
            "fazer": "Os exercícios práticos (Practice exercises) ao fim dos capítulos desta parte."
          },
          {
            "id": "fil-logica-4",
            "t": "Tabelas de verdade",
            "d": "Testar validade, equivalência e consistência por tabelas completas e parciais, e ver o que a lógica verofuncional não captura.",
            "onde": "forall x: Calgary, parte III (caps. 9 a 15)",
            "fazer": "Os exercícios práticos (Practice exercises) ao fim dos capítulos desta parte."
          },
          {
            "id": "fil-logica-5",
            "t": "Dedução natural proposicional",
            "d": "Provar conclusões com regras de introdução e eliminação para cada conectivo, e o que significam correção e completude.",
            "onde": "forall x: Calgary, parte IV (caps. 16 a 22)",
            "fazer": "Os exercícios práticos (Practice exercises) ao fim dos capítulos desta parte."
          },
          {
            "id": "fil-logica-6",
            "t": "Lógica de primeira ordem",
            "d": "Predicados, quantificadores, generalidade múltipla, identidade e descrições definidas. É aqui que a lógica moderna supera a silogística.",
            "onde": "forall x: Calgary, parte V (caps. 23 a 29)",
            "fazer": "Os exercícios práticos (Practice exercises) ao fim dos capítulos desta parte."
          },
          {
            "id": "fil-logica-7",
            "t": "Interpretações",
            "d": "O que é verdade numa interpretação, e como usar interpretações para mostrar que um argumento de primeira ordem é inválido.",
            "onde": "forall x: Calgary, parte VI (caps. 30 a 35)"
          },
          {
            "id": "fil-logica-8",
            "t": "Dedução natural para quantificadores",
            "d": "As regras para quantificadores e identidade, e a relação entre prova e consequência semântica.",
            "onde": "forall x: Calgary, parte VII (caps. 36 a 41)",
            "fazer": "Os exercícios práticos (Practice exercises) ao fim dos capítulos desta parte."
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0258",
          "https://philosophy.site.ox.ac.uk/course-descriptions-first-public-examination-fpe",
          "https://www.phil.cam.ac.uk/files/gtc_2025-26_-_final_2025_07.pdf",
          "https://forallx.openlogicproject.org/",
          "https://plato.stanford.edu/entries/aristotle-logic/"
        ]
      },
      {
        "id": "fil-platao",
        "titulo": "Sócrates e Platão",
        "resumo": "O método socrático, as Formas, o conhecimento como recordação, a cidade justa.",
        "fontes": [
          {
            "t": "Five Dialogues",
            "a": "Platão",
            "isbn": "9780872206335",
            "nota": "Hackett. Inclui o Mênon, texto obrigatório em Cambridge."
          },
          {
            "t": "República",
            "a": "Platão",
            "isbn": "9780872201361",
            "pt": "Tradução de Carlos Alberto Nunes (EDUFPA)",
            "url": "https://www.gutenberg.org/ebooks/1497",
            "nota": "Tradução Grube e Reeve, prescrita em Oxford."
          },
          {
            "t": "An Introduction to Plato's Republic",
            "a": "Julia Annas",
            "isbn": "9780198274292"
          }
        ],
        "passos": [
          {
            "id": "fil-platao-1",
            "t": "Sócrates e a consciência da ignorância",
            "d": "A defesa de Sócrates no tribunal: o oráculo, a sabedoria de saber que não sabe e a filosofia como missão. No Críton, por que não fugir da prisão.",
            "onde": "Apologia (inteira); Críton, 50a-54d (o discurso das Leis)"
          },
          {
            "id": "fil-platao-2",
            "t": "O método de refutação",
            "d": "Sócrates pede uma definição e mostra que cada resposta leva a contradição. O dilema do Eutífron pergunta se algo é pio porque os deuses o amam ou o contrário.",
            "onde": "Eutífron (inteiro), especialmente 10a-11b",
            "fazer": "Questão de leitura: monte o dilema de 10a-11b como argumento e diga se Eutífron tinha saída."
          },
          {
            "id": "fil-platao-3",
            "t": "O que é a virtude",
            "d": "Mênon tenta definir a virtude com listas e exemplos, e Sócrates exige uma forma única. O diálogo termina essa parte com o paradoxo de Mênon.",
            "onde": "Mênon, 70a-80e",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2021), questão 1: Sócrates erra ao exigir de Mênon uma definição formal de virtude?"
          },
          {
            "id": "fil-platao-4",
            "t": "Reminiscência",
            "d": "Aprender é recordar: o escravo de Mênon chega sozinho à solução geométrica, e isso seria prova de conhecimento anterior da alma.",
            "onde": "Mênon, 80d-86c (o escravo em 82b-85b)",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2021), questão 3: há solução melhor para o paradoxo de Mênon que a teoria da reminiscência?"
          },
          {
            "id": "fil-platao-5",
            "t": "Opinião verdadeira e conhecimento",
            "d": "O método da hipótese, se a virtude se ensina, e por que o conhecimento vale mais que a opinião verdadeira.",
            "onde": "Mênon, 86c-100c (estradas de Larissa em 97a-98b)",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2019), questão 4: devemos aceitar a resposta de Sócrates sobre por que o conhecimento vale mais que a opinião verdadeira?"
          },
          {
            "id": "fil-platao-6",
            "t": "A alma imortal e as Formas",
            "d": "No Fédon, Sócrates argumenta pela imortalidade da alma e apresenta as Formas como objetos do pensamento puro.",
            "onde": "Fédon (inteiro); Yale PHIL 176 (Kagan), aulas 6 a 9"
          },
          {
            "id": "fil-platao-7",
            "t": "O desafio de Trasímaco e Glauco",
            "d": "A justiça é a vantagem do mais forte, ou só um acordo entre fracos. Glauco e o anel de Giges pedem que Sócrates mostre que a justiça vale por si.",
            "onde": "República, livro I e livro II, 357a-362d",
            "fazer": "Questão de leitura: resuma em três teses o desafio de Glauco e diga o que Sócrates precisa provar para respondê-lo."
          },
          {
            "id": "fil-platao-8",
            "t": "A cidade e a alma",
            "d": "A cidade ideal com três classes serve de modelo para as três partes da alma. Justiça é cada parte fazer o que lhe cabe.",
            "onde": "República, livros II (a partir de 368c) a IV; Yale PHIL 181 (Gendler), aulas 3 a 5"
          },
          {
            "id": "fil-platao-9",
            "t": "Filósofos-governantes, o sol, a linha e a caverna",
            "d": "Mulheres guardiãs, o rei-filósofo e as três imagens que explicam a Forma do Bem e a educação do filósofo.",
            "onde": "República, livro V (mulheres em 451c-457c) a livro VII (caverna em 514a-517b)"
          },
          {
            "id": "fil-platao-10",
            "t": "Regimes injustos e a crítica da poesia",
            "d": "A decadência da cidade até a democracia e a tirania, a comparação das vidas justa e injusta e a expulsão dos poetas.",
            "onde": "República, livros VIII a X; Annas, An Introduction to Plato's Republic, cap. 1"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0228",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0229",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://www.phil.cam.ac.uk/files/gtc_2025-26_-_final_2025_07.pdf",
          "https://www.phil.cam.ac.uk/system/files/documents/ia-paper-4-set-texts-2019-final.pdf",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht0_4_2021.pdf",
          "https://oyc.yale.edu/philosophy/phil-176",
          "https://oyc.yale.edu/philosophy/phil-181"
        ]
      },
      {
        "id": "fil-aristoteles",
        "titulo": "Aristóteles",
        "resumo": "Virtude, felicidade e o meio-termo; a ética que ainda organiza o debate.",
        "fontes": [
          {
            "t": "Ética a Nicômaco",
            "a": "Aristóteles",
            "isbn": "9780872204645",
            "pt": "Tradução de Edson Bini (Edipro)",
            "url": "https://www.gutenberg.org/ebooks/8438",
            "nota": "Tradução Irwin, prescrita em Oxford."
          },
          {
            "t": "Aristotle's Ethics",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/aristotle-ethics/"
          }
        ],
        "passos": [
          {
            "id": "fil-aristoteles-1",
            "t": "O bem humano e o argumento da função",
            "d": "Toda ação visa um bem, e o bem supremo é a eudaimonia. Aristóteles a define a partir da função própria do ser humano.",
            "onde": "Ética a Nicômaco, livro I (função em I.7); SEP, 'Aristotle's Ethics', seção 2",
            "fazer": "Questão de leitura: reconstrua o argumento da função de I.7 em premissas e indique a mais contestável."
          },
          {
            "id": "fil-aristoteles-2",
            "t": "Virtude de caráter e meio-termo",
            "d": "A virtude se adquire pelo hábito e é uma disposição de escolher o meio-termo relativo a nós, fixado pela razão do prudente.",
            "onde": "Ética a Nicômaco, livro II; SEP, 'Aristotle's Ethics', seção 5; Yale PHIL 181, aulas 9 e 10"
          },
          {
            "id": "fil-aristoteles-3",
            "t": "Ação voluntária e escolha",
            "d": "Quando uma ação é voluntária, o que a força e a ignorância desculpam, e o que é a escolha deliberada.",
            "onde": "Ética a Nicômaco, livro III, caps. 1 a 5"
          },
          {
            "id": "fil-aristoteles-4",
            "t": "Justiça",
            "d": "Justiça geral e particular, distributiva e corretiva, e a equidade que corrige a lei.",
            "onde": "Ética a Nicômaco, livro V"
          },
          {
            "id": "fil-aristoteles-5",
            "t": "Virtudes intelectuais e prudência",
            "d": "Ciência, arte, sabedoria e, sobretudo, a phronesis: como a razão prática sabe o que fazer no caso particular.",
            "onde": "Ética a Nicômaco, livro VI, caps. 1 e 5 a 13; SEP, 'Aristotle's Ethics', seção 6",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 2 (2021), questão 5: é uma boa objeção à ética das virtudes dizer que ela não dá orientação prática?"
          },
          {
            "id": "fil-aristoteles-6",
            "t": "Acrasia",
            "d": "Como alguém pode saber o que é melhor e agir contra isso, e a resposta de Aristóteles a Sócrates.",
            "onde": "Ética a Nicômaco, livro VII, caps. 1 a 10; SEP, 'Aristotle's Ethics', seção 7; Yale PHIL 181, aula 11"
          },
          {
            "id": "fil-aristoteles-7",
            "t": "Prazer",
            "d": "Os dois tratamentos do prazer: atividade desimpedida no livro VII e o que completa a atividade no livro X.",
            "onde": "Ética a Nicômaco, livro VII, caps. 11 a 14, e livro X, caps. 1 a 5; SEP, 'Aristotle's Ethics', seção 8"
          },
          {
            "id": "fil-aristoteles-8",
            "t": "Amizade",
            "d": "Os três tipos de amizade, por utilidade, por prazer e por virtude, e por que o homem feliz precisa de amigos.",
            "onde": "Ética a Nicômaco, livros VIII e IX; SEP, 'Aristotle's Ethics', seção 9"
          },
          {
            "id": "fil-aristoteles-9",
            "t": "A vida contemplativa",
            "d": "A felicidade perfeita está na contemplação, e a vida política fica em segundo lugar. Como isso se concilia com o resto da obra.",
            "onde": "Ética a Nicômaco, livro X, caps. 6 a 9; SEP, 'Aristotle's Ethics', seção 10"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0228",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "http://users.ox.ac.uk/~lady2916/readinglists/ethics.html",
          "https://plato.stanford.edu/entries/aristotle-ethics/",
          "https://oyc.yale.edu/philosophy/phil-181",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht0_2_2021.pdf"
        ]
      },
      {
        "id": "fil-medieval",
        "titulo": "Filosofia medieval",
        "resumo": "Fé e razão, o tempo, a vontade, o problema dos universais. Obrigatória na USP e na Unicamp.",
        "fontes": [
          {
            "t": "Confissões",
            "a": "Agostinho",
            "isbn": "9788582850473",
            "pt": "Tradução de Lorenzo Mammì (Penguin-Companhia)",
            "url": "https://www.gutenberg.org/ebooks/3296"
          },
          {
            "t": "A Consolação da Filosofia",
            "a": "Boécio",
            "livre": true,
            "url": "https://www.gutenberg.org/ebooks/14328"
          },
          {
            "t": "A Filosofia Medieval",
            "a": "Alain de Libera",
            "nota": "Loyola. Bibliografia básica da USP."
          }
        ],
        "passos": [
          {
            "id": "fil-medieval-1",
            "t": "Agostinho, fé e razão",
            "d": "Do Hortênsio de Cícero aos maniqueus e aos livros dos platônicos: como Agostinho chega a pensar Deus como imaterial e o mal como privação.",
            "onde": "Confissões, livros III, V e VII; SEP, 'Augustine of Hippo', seções 4 e 5.3"
          },
          {
            "id": "fil-medieval-2",
            "t": "Agostinho, a memória",
            "d": "A memória guarda imagens, noções e até o esquecimento. Agostinho a investiga para perguntar onde encontra Deus dentro de si.",
            "onde": "Confissões, livro X"
          },
          {
            "id": "fil-medieval-3",
            "t": "Agostinho, o tempo",
            "d": "O que é o tempo se o passado já não é e o futuro ainda não é. A resposta: o tempo é uma distensão da alma.",
            "onde": "Confissões, livro XI; SEP, 'Augustine of Hippo', seção 10",
            "fazer": "Questão de leitura: explique como Agostinho mede um tempo que não existe mais e por que isso o leva à alma."
          },
          {
            "id": "fil-medieval-4",
            "t": "Boécio, fortuna e felicidade",
            "d": "A Filosofia consola o prisioneiro: os bens da fortuna não são próprios, e a verdadeira felicidade é o próprio bem supremo.",
            "onde": "Consolação da Filosofia, livros I a III; SEP, 'Boethius', seção 5"
          },
          {
            "id": "fil-medieval-5",
            "t": "Boécio, presciência e livre-arbítrio",
            "d": "Se Deus sabe de antemão o que farei, como posso agir livremente. A solução pela eternidade divina como presente total.",
            "onde": "Consolação da Filosofia, livro V; SEP, 'Boethius', seção 6"
          },
          {
            "id": "fil-medieval-6",
            "t": "O problema dos universais",
            "d": "Gêneros e espécies existem nas coisas, só no intelecto, ou separados. As respostas de Boécio e de Abelardo.",
            "onde": "SEP, 'The Medieval Problem of Universals', seções 2 a 6"
          },
          {
            "id": "fil-medieval-7",
            "t": "Tomás de Aquino, Deus",
            "d": "As cinco vias para provar a existência de Deus e a identidade de ser e essência em Deus.",
            "onde": "Suma Teológica, Ia, q. 2 (as cinco vias no art. 3) a q. 11; SEP, 'Thomas Aquinas', seção 2"
          },
          {
            "id": "fil-medieval-8",
            "t": "Tomás de Aquino, alma e conhecimento",
            "d": "A alma como forma do corpo, o intelecto agente e o possível, e como o conhecimento intelectual parte dos sentidos.",
            "onde": "Suma Teológica, Ia, qq. 75 a 89; SEP, 'Thomas Aquinas', seções 5 e 6"
          },
          {
            "id": "fil-medieval-9",
            "t": "Ockham, conhecimento intuitivo e nominalismo",
            "d": "Conhecimento intuitivo e abstrativo, e a recusa de qualquer universal fora da mente.",
            "onde": "Ockham, Philosophical Writings (Boehner e Brown, Hackett), cap. II, §§ 1 e 2; SEP, 'The Medieval Problem of Universals', seção 9"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0268",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0269",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://plato.stanford.edu/entries/augustine/",
          "https://plato.stanford.edu/entries/boethius/",
          "https://plato.stanford.edu/entries/universals-medieval/",
          "https://plato.stanford.edu/entries/aquinas/"
        ]
      },
      {
        "id": "fil-descartes",
        "titulo": "Descartes e o racionalismo",
        "resumo": "A dúvida metódica, o cogito, mente e corpo. Espinosa e Leibniz pela enciclopédia de Stanford.",
        "fontes": [
          {
            "t": "Meditações",
            "a": "René Descartes",
            "isbn": "9781107665736",
            "pt": "WMF Martins Fontes, 2016",
            "nota": "Tradução Cottingham. Texto obrigatório em Cambridge."
          },
          {
            "t": "Early Modern Texts: Descartes",
            "a": "Jonathan Bennett",
            "livre": true,
            "url": "https://www.earlymoderntexts.com/authors/descartes"
          }
        ],
        "passos": [
          {
            "id": "fil-descartes-1",
            "t": "O método e a moral provisória",
            "d": "As quatro regras do método, a moral provisória e um primeiro esboço do cogito e de Deus.",
            "onde": "Discurso do método, partes II a IV"
          },
          {
            "id": "fil-descartes-2",
            "t": "A dúvida",
            "d": "Por que duvidar de tudo uma vez na vida: o erro dos sentidos, o sonho e o gênio maligno.",
            "onde": "Meditações, I; SEP, 'Descartes' Epistemology', seções 2 e 3",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2021), questão 5: como Descartes tenta distinguir vigília de sono? Consegue?"
          },
          {
            "id": "fil-descartes-3",
            "t": "O cogito e o pedaço de cera",
            "d": "Eu sou, eu existo, sempre que penso. O exemplo da cera mostra que conhecemos os corpos pelo intelecto, não pelos sentidos.",
            "onde": "Meditações, II",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2019), questão 5: é filosoficamente relevante que as Meditações sejam escritas em primeira pessoa?"
          },
          {
            "id": "fil-descartes-4",
            "t": "A ideia de Deus",
            "d": "A prova causal: a ideia de um ser infinito só pode ter sido causada por um ser infinito. Daí a regra da clareza e distinção.",
            "onde": "Meditações, III; SEP, 'Descartes' Epistemology', seções 5 e 6.1 (o círculo cartesiano)",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2019), questão 8: Descartes tem um argumento não circular para a existência de Deus?"
          },
          {
            "id": "fil-descartes-5",
            "t": "O erro e a vontade",
            "d": "Se Deus não engana, de onde vem o erro. Resposta: a vontade, mais ampla que o intelecto, julga além do que vê com clareza.",
            "onde": "Meditações, IV",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2019), questão 7, sobre o erro como mau uso do livre-arbítrio."
          },
          {
            "id": "fil-descartes-6",
            "t": "A essência das coisas materiais e o argumento ontológico",
            "d": "A matéria é extensão, objeto da geometria, e a existência pertence à essência de Deus como os ângulos à do triângulo.",
            "onde": "Meditações, V",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2021), questão 7: por que Descartes compara a essência do triângulo com a de Deus? O argumento prova a existência de Deus?"
          },
          {
            "id": "fil-descartes-7",
            "t": "Mente, corpo e mundo",
            "d": "A distinção real entre mente e corpo, a prova da existência dos corpos e a união da alma com o corpo.",
            "onde": "Meditações, VI; correspondência com Elisabeth da Boêmia (1643)",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2021), questão 8: qual a objeção mais forte ao argumento de Descartes de que é realmente distinto do corpo? Ele tem boa resposta?"
          },
          {
            "id": "fil-descartes-8",
            "t": "Espinosa: Deus ou natureza",
            "d": "Uma só substância, Deus ou a natureza, de que mente e corpo são atributos. O que isso faz com o dualismo cartesiano.",
            "onde": "SEP, 'Baruch Spinoza', seções 2.1 a 2.3"
          },
          {
            "id": "fil-descartes-9",
            "t": "Leibniz: substância e harmonia",
            "d": "Os princípios de razão suficiente e de identidade dos indiscerníveis, as mônadas e a harmonia preestabelecida.",
            "onde": "SEP, 'Gottfried Wilhelm Leibniz', seções 3 a 5"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0113",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0238",
          "https://www.phil.cam.ac.uk/files/gtc_2025-26_-_final_2025_07.pdf",
          "https://www.phil.cam.ac.uk/system/files/documents/ia-paper-4-set-texts-2019-final.pdf",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht0_4_2021.pdf",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://plato.stanford.edu/entries/descartes-epistemology/",
          "https://plato.stanford.edu/entries/spinoza/",
          "https://plato.stanford.edu/entries/leibniz/",
          "https://www.gutenberg.org/ebooks/59"
        ]
      },
      {
        "id": "fil-hume",
        "titulo": "Hume e o empirismo",
        "resumo": "Impressões e ideias, causalidade, o problema da indução. Locke pela enciclopédia de Stanford.",
        "fontes": [
          {
            "t": "Investigações sobre o entendimento humano",
            "a": "David Hume",
            "pt": "Tradução de José Oscar de Almeida Marques (Unesp)",
            "url": "https://www.gutenberg.org/ebooks/9662"
          },
          {
            "t": "David Hume",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/hume/"
          }
        ],
        "passos": [
          {
            "id": "fil-hume-1",
            "t": "Locke e a origem das ideias",
            "d": "Contra as ideias inatas: todo o material do pensamento vem da sensação e da reflexão. É o ponto de partida do empirismo.",
            "onde": "SEP, 'John Locke', seções 2.1 e 2.2 (livros I e II do Ensaio)"
          },
          {
            "id": "fil-hume-2",
            "t": "Impressões e ideias",
            "d": "Toda ideia é cópia de uma impressão. O princípio vira teste: para um termo suspeito, pergunte de que impressão vem.",
            "onde": "Investigação, seções I a III"
          },
          {
            "id": "fil-hume-3",
            "t": "O problema da indução",
            "d": "Relações de ideias e questões de fato, e por que nenhuma razão justifica supor que o futuro será como o passado.",
            "onde": "Investigação, seção IV, partes I e II; SEP, 'The Problem of Induction', seção 1",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 1: todas as provas passadas foram corrigidas. Isso é boa razão para crer que a sua será?"
          },
          {
            "id": "fil-hume-4",
            "t": "A solução cética",
            "d": "Não é a razão, é o costume ou hábito que nos leva da causa ao efeito. A crença é um sentimento mais vivo.",
            "onde": "Investigação, seção V"
          },
          {
            "id": "fil-hume-5",
            "t": "Conexão necessária",
            "d": "Não percebemos força nem poder nos objetos. A ideia de conexão necessária vem de uma impressão interna, e daí as duas definições de causa.",
            "onde": "Investigação, seções VI e VII",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 3: há uma conexão necessária entre causa e efeito?"
          },
          {
            "id": "fil-hume-6",
            "t": "Liberdade e necessidade",
            "d": "A disputa sobre o livre-arbítrio é verbal: as ações humanas são tão regulares quanto a natureza, e liberdade é agir conforme a vontade.",
            "onde": "Investigação, seção VIII"
          },
          {
            "id": "fil-hume-7",
            "t": "Milagres",
            "d": "Nenhum testemunho basta para estabelecer um milagre, a menos que sua falsidade fosse ainda mais milagrosa.",
            "onde": "Investigação, seção X, partes I e II; SEP, 'David Hume', seção 5.1",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 8: um milagre precisa violar as leis da natureza?"
          },
          {
            "id": "fil-hume-8",
            "t": "Ceticismo mitigado",
            "d": "Contra o ceticismo excessivo, um ceticismo moderado, e no fim o critério para queimar livros sem raciocínio abstrato nem experimental.",
            "onde": "Investigação, seções XI e XII"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0113",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0238",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://www.phil.cam.ac.uk/files/gtc_2025-26_-_final_2025_07.pdf",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht0_1_2021.pdf",
          "https://www.gutenberg.org/ebooks/9662",
          "https://plato.stanford.edu/entries/locke/",
          "https://plato.stanford.edu/entries/induction-problem/"
        ]
      },
      {
        "id": "fil-kant",
        "titulo": "Kant",
        "resumo": "Juízos sintéticos a priori e os limites da razão. A Crítica da razão pura fica como aprofundamento.",
        "fontes": [
          {
            "t": "Prolegômenos a qualquer metafísica futura",
            "a": "Immanuel Kant",
            "isbn": "9780521828246",
            "pt": "Edições 70, indicada pela USP",
            "url": "https://www.gutenberg.org/ebooks/52821",
            "nota": "Edição inglesa da Cambridge."
          },
          {
            "t": "Immanuel Kant",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/kant/"
          }
        ],
        "passos": [
          {
            "id": "fil-kant-1",
            "t": "Hume e o sono dogmático",
            "d": "Por que Kant escreve os Prolegômenos: a crítica de Hume à causalidade põe em dúvida toda metafísica.",
            "onde": "Prolegômenos, prefácio (Introduction na tradução inglesa do Gutenberg)"
          },
          {
            "id": "fil-kant-2",
            "t": "Juízos analíticos e sintéticos",
            "d": "A distinção entre juízos analíticos e sintéticos, a priori e a posteriori, e a pergunta geral: como é possível a metafísica.",
            "onde": "Prolegômenos, preâmbulo, §§ 1 a 5; SEP, 'Kant's Theory of Judgment', seção 2",
            "fazer": "Questão de leitura: dê um exemplo de juízo de cada tipo e diga por que, para Kant, 7 + 5 = 12 é sintético."
          },
          {
            "id": "fil-kant-3",
            "t": "Espaço e tempo",
            "d": "A matemática pura é possível porque espaço e tempo são formas da nossa intuição sensível, não propriedades das coisas em si.",
            "onde": "Prolegômenos, primeira parte, §§ 6 a 13 e observações I a III"
          },
          {
            "id": "fil-kant-4",
            "t": "Juízos de experiência e categorias",
            "d": "A ciência pura da natureza é possível porque os conceitos puros do entendimento tornam a experiência objetiva.",
            "onde": "Prolegômenos, segunda parte, §§ 14 a 26; SEP, 'Immanuel Kant', seção 4"
          },
          {
            "id": "fil-kant-5",
            "t": "A resposta a Hume e os limites do entendimento",
            "d": "A causalidade vale para a experiência possível e só para ela. Daí o entendimento prescrever leis à natureza.",
            "onde": "Prolegômenos, segunda parte, §§ 27 a 39"
          },
          {
            "id": "fil-kant-6",
            "t": "As ideias da razão",
            "d": "A razão busca o incondicionado e produz ideias de alma, mundo e Deus, que nenhuma experiência pode dar.",
            "onde": "Prolegômenos, terceira parte, §§ 40 a 45"
          },
          {
            "id": "fil-kant-7",
            "t": "Paralogismos, antinomias e ideal",
            "d": "A ilusão da razão: a alma como substância, as contradições sobre o mundo e a ideia teológica.",
            "onde": "Prolegômenos, terceira parte, §§ 46 a 56",
            "fazer": "Questão de leitura: explique por que, nos §§ 52b e 52c, as duas teses de uma antinomia podem ser ambas falsas ou ambas verdadeiras."
          },
          {
            "id": "fil-kant-8",
            "t": "Limites da razão e o idealismo transcendental",
            "d": "Fenômeno e coisa em si, a revolução copernicana e como a metafísica pode existir como ciência.",
            "onde": "Prolegômenos, §§ 57 a 60 e solução da questão geral; SEP, 'Immanuel Kant', seções 2 e 3"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0113",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0239",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://www.gutenberg.org/ebooks/52821",
          "https://plato.stanford.edu/entries/kant/",
          "https://plato.stanford.edu/entries/kant-judgment/"
        ]
      },
      {
        "id": "fil-etica",
        "titulo": "Ética",
        "resumo": "Utilitarismo e deontologia frente a frente, e o que a ética contemporânea discute.",
        "fontes": [
          {
            "t": "Utilitarismo",
            "a": "John Stuart Mill",
            "isbn": "9780872206052",
            "url": "https://www.gutenberg.org/ebooks/11224",
            "nota": "Hackett. Obrigatório em Oxford."
          },
          {
            "t": "Fundamentação da metafísica dos costumes",
            "a": "Immanuel Kant",
            "isbn": "9789724414393",
            "nota": "Edições 70."
          },
          {
            "t": "Ethics: A Very Short Introduction",
            "a": "Simon Blackburn",
            "isbn": "9780192804426"
          }
        ],
        "passos": [
          {
            "id": "fil-etica-1",
            "t": "O princípio de utilidade",
            "d": "Ações são certas na medida em que promovem a felicidade, entendida como prazer e ausência de dor. A distinção de Mill entre prazeres superiores e inferiores.",
            "onde": "Mill, Utilitarismo, caps. I e II; SEP, 'Mill's Moral and Political Philosophy', seção 2.2",
            "fazer": "Lista de Moral Philosophy (Prelims, Oxford), semanas 1 e 2: Mill teria feito melhor definindo utilidade pela satisfação de desejos ou por uma lista de bens objetivos?"
          },
          {
            "id": "fil-etica-2",
            "t": "A prova do princípio",
            "d": "Como Mill tenta mostrar que a felicidade é o único desejável, e as acusações de falácia contra o cap. IV.",
            "onde": "Mill, Utilitarismo, caps. III e IV; SEP, 'Mill's Moral and Political Philosophy', seção 2.11",
            "fazer": "Lista de Moral Philosophy (Oxford), semana 3: como a prova de Mill deveria funcionar? Ela funciona?"
          },
          {
            "id": "fil-etica-3",
            "t": "Exigência e integridade",
            "d": "Se só importa o melhor resultado, a moral parece exigir tudo e apagar os projetos pessoais. A crítica de Bernard Williams.",
            "onde": "Mill, Utilitarismo, cap. II; Williams, 'A critique of utilitarianism' (em Utilitarianism: For and Against), seções 3 a 5; SEP, 'Consequentialism', seção 6",
            "fazer": "Lista de Moral Philosophy (Oxford), semana 4: o utilitarismo é exigente demais?"
          },
          {
            "id": "fil-etica-4",
            "t": "Justiça e direitos",
            "d": "O utilitarismo parece autorizar punir um inocente se isso der mais bem-estar. A resposta de Mill no último capítulo.",
            "onde": "Mill, Utilitarismo, cap. V; Yale PHIL 181, aula 14 (o problema do bonde)",
            "fazer": "Lista de Moral Philosophy (Oxford), semana 5: que problemas a justiça cria para o utilitarismo? O utilitarista consegue resolvê-los?"
          },
          {
            "id": "fil-etica-5",
            "t": "Utilitarismo de ato e de regra",
            "d": "Julgar cada ato pelas consequências ou julgar regras. Qual das leituras cabe a Mill.",
            "onde": "SEP, 'Mill's Moral and Political Philosophy', seções 2.7 a 2.10",
            "fazer": "Lista de Moral Philosophy (Oxford), semana 6: utilitaristas devem defender o utilitarismo de ato ou abandonar o utilitarismo. Você concorda?"
          },
          {
            "id": "fil-etica-6",
            "t": "Kant: a boa vontade e o dever",
            "d": "Nada é bom sem restrição exceto a boa vontade, e só a ação por dever tem valor moral.",
            "onde": "Kant, Fundamentação da metafísica dos costumes, prefácio e seção I; SEP, 'Kant's Moral Philosophy', seções 2 e 3",
            "fazer": "Lista de Ethics (Oxford, paper 103), semana 1: Kant está certo ao concluir que só a ação por dever tem valor moral?"
          },
          {
            "id": "fil-etica-7",
            "t": "Kant: o imperativo categórico",
            "d": "Imperativos hipotéticos e categórico, e as fórmulas da lei universal, da humanidade, da autonomia e do reino dos fins.",
            "onde": "Fundamentação, seção II; SEP, 'Kant's Moral Philosophy', seções 4 a 9; Yale PHIL 181, aula 13"
          },
          {
            "id": "fil-etica-8",
            "t": "Kant: liberdade e autonomia",
            "d": "Por que a moralidade pressupõe a liberdade da vontade, e os limites do que podemos saber sobre ela.",
            "onde": "Fundamentação, seção III; SEP, 'Kant's Moral Philosophy', seção 10"
          },
          {
            "id": "fil-etica-9",
            "t": "Ética das virtudes e metaética",
            "d": "A alternativa que parte do caráter, e a pergunta de fundo: existem fatos morais ou só reações nossas.",
            "onde": "Blackburn, Ethics: A Very Short Introduction, caps. 1 e 3; SEP, 'Virtue Ethics', seções 1 a 3",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 2 (2021), questão 1: se houvesse fatos morais, seriam entidades muito estranhas. O defensor dos fatos morais tem boa resposta?"
          }
        ],
        "base": [
          "https://philosophy.site.ox.ac.uk/course-descriptions-first-public-examination-fpe",
          "http://users.ox.ac.uk/~lady2916/readinglists/moralphilosophy.html",
          "http://users.ox.ac.uk/~lady2916/readinglists/ethics.html",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://www.phil.cam.ac.uk/files/gtc_2025-26_-_final_2025_07.pdf",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht0_2_2021.pdf",
          "https://oyc.yale.edu/philosophy/phil-181",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0388",
          "https://plato.stanford.edu/entries/mill-moral-political/",
          "https://plato.stanford.edu/entries/kant-moral/"
        ]
      },
      {
        "id": "fil-politica",
        "titulo": "Filosofia política",
        "resumo": "Contrato social, liberdade, justiça. Rawls pela enciclopédia de Stanford.",
        "fontes": [
          {
            "t": "Leviatã",
            "a": "Thomas Hobbes",
            "isbn": "9788533624085",
            "nota": "Martins Fontes, 2008.",
            "url": "https://www.gutenberg.org/ebooks/3207"
          },
          {
            "t": "Sobre a liberdade / A sujeição das mulheres",
            "a": "John Stuart Mill",
            "isbn": "9788582850466",
            "nota": "Penguin-Companhia. Textos obrigatórios em Cambridge."
          },
          {
            "t": "An Introduction to Political Philosophy",
            "a": "Jonathan Wolff",
            "isbn": "9780199658015",
            "nota": "3ª ed."
          }
        ],
        "passos": [
          {
            "id": "fil-politica-1",
            "t": "O estado de natureza",
            "d": "Sem um poder comum, a vida é guerra de todos contra todos. As leis de natureza mostram à razão o caminho da paz.",
            "onde": "Hobbes, Leviatã, caps. XIII a XV; SEP, 'Hobbes's Moral and Political Philosophy', seções 3 a 6; Yale PHIL 181, aulas 19 e 20"
          },
          {
            "id": "fil-politica-2",
            "t": "Soberania e obediência",
            "d": "O pacto cria o soberano, que representa todos e tem direitos amplos. O que sobra da liberdade dos súditos.",
            "onde": "Leviatã, caps. XVI a XVIII e XXI; SEP, 'Hobbes's Moral and Political Philosophy', seções 7 a 9",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 2 (2021), questão 8: o consentimento dos cidadãos torna um Estado legítimo?"
          },
          {
            "id": "fil-politica-3",
            "t": "Locke: consentimento e propriedade",
            "d": "Um estado de natureza já regido pela lei natural, a propriedade pelo trabalho e o governo limitado pelo consentimento.",
            "onde": "SEP, 'John Locke', seções 4.1 a 4.7 (Segundo tratado)",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 2 (2021), questão 7: se você se beneficia do Estado, segue-se que deve obedecer às leis?"
          },
          {
            "id": "fil-politica-4",
            "t": "Rousseau: vontade geral",
            "d": "O pacto em que cada um se dá a todos, a soberania inalienável e por que a vontade geral não pode ser representada.",
            "onde": "Rousseau, Do contrato social, livro I, caps. VI a VIII; livro II, caps. I a III; livro III, cap. XV"
          },
          {
            "id": "fil-politica-5",
            "t": "Mill: o princípio do dano",
            "d": "O único fim que justifica interferir na liberdade de alguém contra a vontade dele é evitar dano a outros.",
            "onde": "Mill, Sobre a liberdade, cap. I; SEP, 'Mill's Moral and Political Philosophy', seções 3.6 a 3.9",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2021), questão 9: Mill acerta ao restringir seu princípio a pessoas na maturidade de suas faculdades e ao excluir sociedades que ele julga atrasadas?"
          },
          {
            "id": "fil-politica-6",
            "t": "Liberdade de expressão e individualidade",
            "d": "Por que calar uma opinião é ruim mesmo se ela for falsa, e o valor dos experimentos de vida.",
            "onde": "Sobre a liberdade, caps. II e III",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2019), questão 10: os argumentos de Sobre a liberdade apoiam proibir a expressão de opiniões racistas?"
          },
          {
            "id": "fil-politica-7",
            "t": "Limites da autoridade da sociedade",
            "d": "A fronteira entre a conduta que só diz respeito a si e a que afeta outros, e os casos difíceis de aplicação.",
            "onde": "Sobre a liberdade, caps. IV e V"
          },
          {
            "id": "fil-politica-8",
            "t": "A sujeição das mulheres",
            "d": "A subordinação legal das mulheres não se justifica pelo costume nem por uma suposta natureza, e o casamento da época é servidão.",
            "onde": "Mill, A sujeição das mulheres, caps. I a IV",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2021), questão 11: por que Mill considera irrelevantes para a legitimidade do patriarcado a sua difusão e duração? Ele tem razão?"
          },
          {
            "id": "fil-politica-9",
            "t": "Rawls e a justiça como equidade",
            "d": "A posição original, o véu de ignorância e os dois princípios de justiça, com a crítica libertária de Nozick.",
            "onde": "SEP, 'John Rawls', seções 4.1 a 4.7; Rawls, Uma teoria da justiça, §§ 11 a 17; Nozick, Anarquia, Estado e utopia, cap. 7",
            "fazer": "Lista de Theory of Politics (Oxford, paper 114), semana II: como entender melhor o valor da igualdade que sustenta o igualitarismo?"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0388",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0389",
          "https://www.phil.cam.ac.uk/files/gtc_2025-26_-_final_2025_07.pdf",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht0_2_2021.pdf",
          "https://www.phil.cam.ac.uk/system/files/documents/ia-paper-4-set-texts-2019-final.pdf",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht0_4_2021.pdf",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "http://users.ox.ac.uk/~lady2916/readinglists/theoryofpolitics.html",
          "https://oyc.yale.edu/philosophy/phil-181",
          "https://plato.stanford.edu/entries/hobbes-moral/",
          "https://plato.stanford.edu/entries/rawls/"
        ]
      },
      {
        "id": "fil-epistemologia",
        "titulo": "Epistemologia e metafísica contemporâneas",
        "resumo": "O que é conhecimento depois de Gettier, ceticismo, identidade, tempo, livre-arbítrio.",
        "fontes": [
          {
            "t": "Knowledge: A Very Short Introduction",
            "a": "Jennifer Nagel",
            "isbn": "9780199661268",
            "nota": "Indicado por Oxford."
          },
          {
            "t": "Riddles of Existence",
            "a": "Conee e Sider",
            "isbn": "9780198724049",
            "nota": "Indicado por Oxford."
          },
          {
            "t": "The Analysis of Knowledge",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/knowledge-analysis/"
          }
        ],
        "passos": [
          {
            "id": "fil-epistemologia-1",
            "t": "Ceticismo",
            "d": "Os argumentos céticos clássicos e o cartesiano, e se dá para responder ao cético sem petição de princípio.",
            "onde": "J. Nagel, Knowledge: A Very Short Introduction, caps. 1 e 2; SEP, 'Skepticism', seções 1 a 4",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 1 (2021), questão 3: a resposta de Moore ao ceticismo funciona?"
          },
          {
            "id": "fil-epistemologia-2",
            "t": "Racionalismo e empirismo",
            "d": "Se algum conhecimento vem da razão sem experiência, e o que isso significa hoje.",
            "onde": "J. Nagel, cap. 3"
          },
          {
            "id": "fil-epistemologia-3",
            "t": "A análise do conhecimento e Gettier",
            "d": "Conhecimento como crença verdadeira justificada, os contraexemplos de Gettier e as tentativas de reparo.",
            "onde": "J. Nagel, cap. 4; Gettier, 'Is Justified True Belief Knowledge?' (1963); SEP, 'The Analysis of Knowledge', seções 1, 3 a 5",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 1 (2021), questão 1: o que os casos de Gettier ensinam, se algo, sobre a natureza do conhecimento?"
          },
          {
            "id": "fil-epistemologia-4",
            "t": "Internalismo e externalismo",
            "d": "A justificação depende do que o sujeito pode acessar ou da confiabilidade do processo que formou a crença.",
            "onde": "J. Nagel, cap. 5; SEP, 'The Analysis of Knowledge', seção 6",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 1 (2021), questão 2: um clarividente perfeitamente confiável pode saber o que intui?"
          },
          {
            "id": "fil-epistemologia-5",
            "t": "Testemunho",
            "d": "Quase tudo o que sabemos vem do que outros dizem. Quando confiar é racional.",
            "onde": "J. Nagel, cap. 6"
          },
          {
            "id": "fil-epistemologia-6",
            "t": "Padrões que mudam",
            "d": "Contextualismo: 'saber' pode exigir mais num contexto que em outro, e isso talvez desarme o cético.",
            "onde": "J. Nagel, cap. 7; SEP, 'The Analysis of Knowledge', seção 13",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 1 (2021), questão 4: dá para derrotar o cético simplesmente mudando de assunto?"
          },
          {
            "id": "fil-epistemologia-7",
            "t": "Identidade pessoal",
            "d": "O que faz alguém persistir no tempo: continuidade psicológica, o corpo, ou o animal que somos.",
            "onde": "Conee e Sider, Riddles of Existence, cap. 1; SEP, 'Personal Identity', seções 4 a 7",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 4: eu sou idêntico a um animal?"
          },
          {
            "id": "fil-epistemologia-8",
            "t": "Fatalismo e tempo",
            "d": "Se o futuro já é verdadeiro hoje, nada está em aberto. E se o tempo passa ou se passado, presente e futuro são igualmente reais.",
            "onde": "Conee e Sider, caps. 2 e 3; SEP, 'Time', seções 1, 5 e 6"
          },
          {
            "id": "fil-epistemologia-9",
            "t": "Livre-arbítrio e determinismo",
            "d": "Compatibilismo e incompatibilismo, e se o acaso ajudaria a liberdade.",
            "onde": "Conee e Sider, cap. 6; SEP, 'Free Will', seções 2 e 3",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 2: você poderia ser livre mesmo que os seus neurônios não sejam?"
          },
          {
            "id": "fil-epistemologia-10",
            "t": "Universais e modalidade",
            "d": "Existem propriedades além das coisas, e o que torna verdadeiro que algo é possível ou necessário.",
            "onde": "Conee e Sider, caps. 8 e 9",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 1 (2021), questão 10: a modalidade poderia ser uma ficção?"
          }
        ],
        "base": [
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://philosophy.site.ox.ac.uk/course-descriptions-first-public-examination-fpe",
          "https://www.phil.cam.ac.uk/files/gtc_2025-26_-_final_2025_07.pdf",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht0_1_2021.pdf",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht1_1_ib_paper_1_2021_.pdf",
          "https://plato.stanford.edu/entries/knowledge-analysis/",
          "https://plato.stanford.edu/entries/skepticism/",
          "https://plato.stanford.edu/entries/identity-personal/"
        ]
      },
      {
        "id": "fil-analitica",
        "titulo": "Filosofia analítica e da linguagem",
        "resumo": "Sentido e referência, descrições definidas, o Tractatus.",
        "fontes": [
          {
            "t": "Tractatus Logico-Philosophicus",
            "a": "Ludwig Wittgenstein",
            "isbn": "9788531400933",
            "pt": "Tradução de Luiz Henrique Lopes dos Santos (Edusp)",
            "url": "https://www.gutenberg.org/ebooks/5740"
          },
          {
            "t": "Gottlob Frege",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/frege/",
            "nota": "Leia junto Sobre o sentido e a referência, de Frege, e On Denoting, de Russell."
          }
        ],
        "passos": [
          {
            "id": "fil-analitica-1",
            "t": "Frege: função, conceito e objeto",
            "d": "A análise da frase em função e argumento substitui sujeito e predicado, e conceitos passam a ser funções que levam a valores de verdade.",
            "onde": "Frege, 'Função e conceito' (1891) e 'Sobre o conceito e o objeto' (1892); SEP, 'Gottlob Frege', seções 2.1 e 2.2",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 2 (2023), questão 1, sobre a recusa de Frege da distinção entre sujeito e predicado (Conceitografia, § 3)."
          },
          {
            "id": "fil-analitica-2",
            "t": "Frege: sentido e referência",
            "d": "Por que 'a estrela da manhã é a estrela da tarde' é informativa se os dois nomes têm a mesma referência. O sentido como modo de apresentação.",
            "onde": "Frege, 'Sobre o sentido e a referência' (1892); SEP, 'Gottlob Frege', seções 3.1 e 3.2",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 3 (2021), questão 5: Sally crê que Mark Twain é um grande escritor mas não que Samuel Clemens o seja. A noção de sentido de Frege explica isso?"
          },
          {
            "id": "fil-analitica-3",
            "t": "Russell: Sobre a denotação",
            "d": "Descrições definidas não são nomes: 'o atual rei da França é calvo' é uma afirmação de existência e unicidade, e é falsa.",
            "onde": "Russell, 'Sobre a denotação' (1905); SEP, 'Descriptions', seções 2 e 3",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 3 (2021), questão 4: 'O atual rei da França é calvo' é falsa ou nem verdadeira nem falsa? Por quê?"
          },
          {
            "id": "fil-analitica-4",
            "t": "Russell: familiaridade e descrição",
            "d": "Só conhecemos diretamente dados dos sentidos e universais. O resto conhecemos por descrição, e isso muda o que um nome comum significa.",
            "onde": "Russell, 'Conhecimento por familiaridade e conhecimento por descrição' (1911); SEP, 'Bertrand Russell', seção 4",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 2 (2023), questão 3(a), sobre a tese de Russell de que o próprio Mont Blanc é parte do que se afirma em 'o Mont Blanc tem mais de 4.000 metros'."
          },
          {
            "id": "fil-analitica-5",
            "t": "Objeções à teoria das descrições",
            "d": "Usos referenciais e atributivos, descrições incompletas e as teorias descritivas dos nomes próprios.",
            "onde": "SEP, 'Descriptions', seções 4.1 e 5",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 2 (2023), questão 10: compare Frege e Russell sobre termos singulares vazios como 'Sherlock Holmes'."
          },
          {
            "id": "fil-analitica-6",
            "t": "Tractatus: o mundo e os fatos",
            "d": "O mundo é a totalidade dos fatos, não das coisas. Fatos atômicos são combinações de objetos simples.",
            "onde": "Tractatus, proposições 1 a 2.063",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 2 (2023), questão 5, sobre TLP 1.1."
          },
          {
            "id": "fil-analitica-7",
            "t": "Tractatus: figuração e proposição",
            "d": "Pensamentos e proposições figuram fatos possíveis por compartilhar com eles uma forma lógica, que só pode ser mostrada.",
            "onde": "Tractatus, proposições 2.1 a 4.128; SEP, 'Ludwig Wittgenstein', seção 2.1"
          },
          {
            "id": "fil-analitica-8",
            "t": "Tractatus: funções de verdade e lógica",
            "d": "Toda proposição é função de verdade das elementares, as tautologias não dizem nada, e há uma forma geral da proposição.",
            "onde": "Tractatus, proposições 4.2 a 6.13"
          },
          {
            "id": "fil-analitica-9",
            "t": "Tractatus: o que não se pode dizer",
            "d": "Ética, o sujeito, o místico e a escada que se joga fora depois de subir.",
            "onde": "Tractatus, proposições 6.4 a 7; SEP, 'Ludwig Wittgenstein', seções 2.2 e 2.3",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 2 (2023), questão 6(a): o que resta quando a escada é jogada fora?"
          }
        ],
        "base": [
          "https://www.phil.cam.ac.uk/files/gtc_2025-26_-_final_2025_07.pdf",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht0_3_2021.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/pht1_paper_2_history_of_analytical_philosophy_final_1.pdf",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0461",
          "https://plato.stanford.edu/entries/frege/",
          "https://plato.stanford.edu/entries/descriptions/",
          "https://plato.stanford.edu/entries/wittgenstein/"
        ]
      },
      {
        "id": "fil-continental",
        "titulo": "Nietzsche, fenomenologia e existencialismo",
        "resumo": "Depois de Kant: Hegel, Nietzsche, Husserl, Heidegger e Sartre. Inclui o existencialismo e, como leitura extra, Simone Weil.",
        "fontes": [
          {
            "t": "Genealogia da Moral",
            "a": "Friedrich Nietzsche",
            "isbn": "9788535914566",
            "nota": "Tradução de Paulo César de Souza (Companhia de Bolso).",
            "url": "https://www.gutenberg.org/ebooks/52319"
          },
          {
            "t": "Continental Philosophy since 1750",
            "a": "Robert Solomon",
            "nota": "Oxford University Press. Indicado por Oxford."
          },
          {
            "t": "Phenomenology",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/phenomenology/"
          }
        ],
        "passos": [
          {
            "id": "fil-continental-1",
            "t": "Hegel: reconhecimento",
            "d": "A consciência de si só existe sendo reconhecida por outra. A luta e a relação entre senhor e escravo.",
            "onde": "Hegel, Fenomenologia do espírito, cap. IV, A (§§ 178 a 196 na numeração de Miller); SEP, 'Hegel', seção 3.1.1"
          },
          {
            "id": "fil-continental-2",
            "t": "Nietzsche: bom e mau, bom e ruim",
            "d": "A genealogia dos valores: a moral dos senhores e a revolta escrava na moral, nascida do ressentimento.",
            "onde": "Genealogia da moral, prefácio e primeira dissertação",
            "fazer": "Questão de leitura: explique a diferença entre 'ruim' na moral nobre e 'mau' na moral escrava."
          },
          {
            "id": "fil-continental-3",
            "t": "Nietzsche: culpa e má consciência",
            "d": "A memória criada pela dor, a dívida como origem da culpa e a interiorização dos instintos.",
            "onde": "Genealogia da moral, segunda dissertação"
          },
          {
            "id": "fil-continental-4",
            "t": "Nietzsche: ideais ascéticos e vontade de potência",
            "d": "O que significam os ideais ascéticos, e as doutrinas da vontade de potência, do perspectivismo e do eterno retorno.",
            "onde": "Genealogia da moral, terceira dissertação; SEP, 'Friedrich Nietzsche', seções 2, 3 e 6"
          },
          {
            "id": "fil-continental-5",
            "t": "Husserl: intencionalidade e redução",
            "d": "Toda consciência é consciência de algo. A epoché suspende a crença no mundo para descrever como as coisas aparecem.",
            "onde": "SEP, 'Edmund Husserl', seções 2 e 3; SEP, 'Phenomenology', seções 1 a 3"
          },
          {
            "id": "fil-continental-6",
            "t": "Heidegger: ser-no-mundo",
            "d": "O Dasein não é um sujeito diante de objetos, mas já está num mundo de utensílios e de outros, quase sempre como 'a gente'.",
            "onde": "Heidegger, Ser e tempo, §§ 9, 12, 15 e 25 a 27; SEP, 'Martin Heidegger', seções 2.1 a 2.3"
          },
          {
            "id": "fil-continental-7",
            "t": "Heidegger: morte e autenticidade",
            "d": "O ser-para-a-morte como possibilidade mais própria e a decisão que tira o Dasein da dispersão cotidiana.",
            "onde": "Ser e tempo, segunda seção, cap. 1 (§§ 46 a 53); SEP, 'Martin Heidegger', seção 2.4"
          },
          {
            "id": "fil-continental-8",
            "t": "Sartre: a existência precede a essência",
            "d": "Não há natureza humana dada, e cada um é o que faz de si. Liberdade, angústia e responsabilidade.",
            "onde": "Sartre, O existencialismo é um humanismo (conferência de 1945); SEP, 'Existentialism', seções 3 e 4"
          },
          {
            "id": "fil-continental-9",
            "t": "Sartre: má-fé e o olhar",
            "d": "Mentir para si mesmo sobre a própria liberdade, e como o olhar do outro me torna objeto.",
            "onde": "Sartre, O ser e o nada, primeira parte, cap. 2 ('A má-fé'), e terceira parte, cap. 1, seção IV ('O olhar'); SEP, 'Jean-Paul Sartre', seções 4.1 a 4.3"
          },
          {
            "id": "fil-continental-10",
            "t": "Leitura extra: Simone Weil",
            "d": "Uma ética da atenção e da obrigação, escrita a partir do trabalho e da desgraça.",
            "onde": "SEP, 'Simone Weil', seções 3 e 4"
          }
        ],
        "base": [
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0248",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0249",
          "https://www.gutenberg.org/ebooks/52319",
          "https://plato.stanford.edu/entries/phenomenology/",
          "https://plato.stanford.edu/entries/existentialism/",
          "https://plato.stanford.edu/entries/heidegger/",
          "https://plato.stanford.edu/entries/sartre/",
          "https://plato.stanford.edu/entries/simone-weil/"
        ]
      },
      {
        "id": "fil-estetica",
        "titulo": "Estética e teoria crítica",
        "resumo": "Arte, gosto e indústria cultural. Obrigatória na USP e na Unicamp.",
        "fontes": [
          {
            "t": "Dialética do Esclarecimento",
            "a": "Adorno e Horkheimer",
            "isbn": "9788571104143",
            "nota": "Zahar. Indicado por USP e Unicamp."
          },
          {
            "t": "A obra de arte na época de sua reprodutibilidade técnica",
            "a": "Walter Benjamin",
            "nota": "Indicado pela Unicamp."
          },
          {
            "t": "Critical Theory",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/critical-theory/"
          }
        ],
        "passos": [
          {
            "id": "fil-estetica-1",
            "t": "Platão e a imitação",
            "d": "Por que a poesia imitativa é afastada da cidade justa: ela copia aparências e alimenta a parte irracional da alma.",
            "onde": "República, livros II (a partir de 376e) e III, e livro X (595a-608b)"
          },
          {
            "id": "fil-estetica-2",
            "t": "Aristóteles e a tragédia",
            "d": "A imitação como natural ao ser humano, a definição de tragédia e a catarse pela piedade e pelo medo.",
            "onde": "Aristóteles, Poética, caps. 1 a 6, 9, 13 e 14"
          },
          {
            "id": "fil-estetica-3",
            "t": "Hume: o padrão do gosto",
            "d": "Se a beleza está em quem vê, como alguns juízos de gosto podem ser melhores que outros. A figura do verdadeiro juiz.",
            "onde": "Hume, 'Do padrão do gosto' (1757); SEP, 'Hume's Aesthetics', seção 4"
          },
          {
            "id": "fil-estetica-4",
            "t": "Kant: o juízo sobre o belo",
            "d": "O belo agrada sem interesse e sem conceito, e ainda assim reivindica o acordo de todos. Os quatro momentos.",
            "onde": "Kant, Crítica da faculdade do juízo, §§ 1 a 22; SEP, 'Kant's Aesthetics and Teleology', seção 2.1",
            "fazer": "Questão de leitura: explique por que, no segundo momento (§§ 6 a 9), o juízo de gosto é universal sem se apoiar num conceito."
          },
          {
            "id": "fil-estetica-5",
            "t": "Kant: o sublime, a arte e o gênio",
            "d": "O sublime diante do que é grande ou poderoso demais, e a bela arte como arte do gênio, que dá a regra.",
            "onde": "Crítica da faculdade do juízo, §§ 23 a 29 e 43 a 50; SEP, 'Kant's Aesthetics and Teleology', seções 2.6 e 2.7"
          },
          {
            "id": "fil-estetica-6",
            "t": "Hegel: o fim da arte",
            "d": "A arte, em sua destinação mais alta, é coisa do passado: a filosofia passa a dizer o que ela dizia.",
            "onde": "Hegel, Cursos de estética I, introdução"
          },
          {
            "id": "fil-estetica-7",
            "t": "Benjamin: a perda da aura",
            "d": "A reprodução técnica destrói a aura e muda a função da arte, do culto à exposição e à política.",
            "onde": "Benjamin, 'A obra de arte na época de sua reprodutibilidade técnica' (ensaio inteiro); SEP, 'Walter Benjamin', seção 7"
          },
          {
            "id": "fil-estetica-8",
            "t": "Adorno e Horkheimer: o conceito de esclarecimento",
            "d": "O esclarecimento que queria libertar do mito recai em mito. O ponto de partida da teoria crítica.",
            "onde": "Dialética do esclarecimento, 'O conceito de esclarecimento' e excurso I; SEP, 'Critical Theory', seções 1.3 e 1.5"
          },
          {
            "id": "fil-estetica-9",
            "t": "A indústria cultural",
            "d": "Cinema, rádio e música popular como sistema que padroniza o gosto e integra o consumidor.",
            "onde": "Dialética do esclarecimento, 'A indústria cultural: o esclarecimento como mistificação das massas'; SEP, 'Theodor W. Adorno', seções 4.2 e 6",
            "fazer": "Questão de leitura: compare a avaliação do cinema em Benjamin com a de Adorno e Horkheimer."
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0218",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0219",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://plato.stanford.edu/entries/kant-aesthetics/",
          "https://plato.stanford.edu/entries/hume-aesthetics/",
          "https://plato.stanford.edu/entries/critical-theory/",
          "https://plato.stanford.edu/entries/adorno/",
          "https://plato.stanford.edu/entries/benjamin/"
        ]
      },
      {
        "id": "fil-ciencia",
        "titulo": "Filosofia da ciência",
        "optativo": true,
        "resumo": "Indução, falseabilidade, paradigmas e revoluções científicas.",
        "fontes": [
          {
            "t": "O que é ciência, afinal?",
            "a": "Alan Chalmers",
            "isbn": "9788511120615",
            "nota": "Brasiliense."
          },
          {
            "t": "A Estrutura das Revoluções Científicas",
            "a": "Thomas Kuhn",
            "isbn": "9788527301114",
            "nota": "Perspectiva."
          }
        ],
        "passos": [
          {
            "id": "fil-ciencia-1",
            "t": "O indutivismo",
            "d": "A visão de senso comum: a ciência parte de observações sem preconceito e generaliza delas leis.",
            "onde": "Chalmers, O que é ciência, afinal?, cap. I"
          },
          {
            "id": "fil-ciencia-2",
            "t": "Indução e carga teórica da observação",
            "d": "Nenhum número de casos prova uma lei, e a própria observação já depende de teorias.",
            "onde": "Chalmers, caps. II e III; SEP, 'The Problem of Induction', seções 1 e 2"
          },
          {
            "id": "fil-ciencia-3",
            "t": "Falsificacionismo",
            "d": "Popper: teorias não se confirmam, se arriscam. Ciência é o que pode ser refutado.",
            "onde": "Chalmers, caps. IV e V; SEP, 'Karl Popper', seções 3 e 4"
          },
          {
            "id": "fil-ciencia-4",
            "t": "Limites do falsificacionismo",
            "d": "Toda refutação depende de hipóteses auxiliares, e a história mostra teorias que sobreviveram a refutações.",
            "onde": "Chalmers, cap. VI",
            "fazer": "Questão de leitura: use o exemplo copernicano de Chalmers para mostrar por que o falsificacionismo ingênuo condenaria boa ciência."
          },
          {
            "id": "fil-ciencia-5",
            "t": "Programas de pesquisa",
            "d": "Lakatos: núcleo duro, cinturão protetor, e programas que progridem ou degeneram.",
            "onde": "Chalmers, cap. VII; SEP, 'Imre Lakatos', seção 3.4"
          },
          {
            "id": "fil-ciencia-6",
            "t": "Kuhn: paradigma e ciência normal",
            "d": "A ciência madura trabalha dentro de um paradigma, resolvendo quebra-cabeças que ele define.",
            "onde": "Kuhn, A estrutura das revoluções científicas, caps. I a V; SEP, 'Thomas Kuhn', seções 2 e 3"
          },
          {
            "id": "fil-ciencia-7",
            "t": "Kuhn: anomalia, crise e revolução",
            "d": "Anomalias acumuladas levam à crise, e a troca de paradigma não se decide só por lógica e experimento.",
            "onde": "Kuhn, caps. VI a IX"
          },
          {
            "id": "fil-ciencia-8",
            "t": "Kuhn: incomensurabilidade e progresso",
            "d": "Depois de uma revolução os cientistas trabalham em outro mundo, e é preciso repensar em que sentido a ciência progride.",
            "onde": "Kuhn, caps. X a XIII e posfácio de 1969; Chalmers, cap. VIII; SEP, 'Thomas Kuhn', seção 4"
          },
          {
            "id": "fil-ciencia-9",
            "t": "Racionalismo, relativismo e anarquismo",
            "d": "Há um critério universal de boa ciência, ou vale tudo, como queria Feyerabend.",
            "onde": "Chalmers, caps. IX e XII"
          },
          {
            "id": "fil-ciencia-10",
            "t": "Realismo e instrumentalismo",
            "d": "As teorias descrevem o mundo como ele é ou são só instrumentos para prever.",
            "onde": "Chalmers, cap. XIII"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0368",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0369",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://plato.stanford.edu/entries/thomas-kuhn/",
          "https://plato.stanford.edu/entries/popper/",
          "https://plato.stanford.edu/entries/induction-problem/",
          "https://plato.stanford.edu/entries/lakatos/"
        ]
      },
      {
        "id": "fil-mente",
        "titulo": "Filosofia da mente",
        "optativo": true,
        "resumo": "Dualismo, funcionalismo, consciência. Obrigatória no primeiro ano de Cambridge.",
        "fontes": [
          {
            "t": "Matter and Consciousness",
            "a": "Paul Churchland",
            "isbn": "9780262519588",
            "nota": "MIT Press, 2013. Indicado por Oxford."
          },
          {
            "t": "Consciousness",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/consciousness/"
          }
        ],
        "passos": [
          {
            "id": "fil-mente-1",
            "t": "Dualismo",
            "d": "Dualismo de substância e de propriedade, os argumentos a favor e o problema da interação causal.",
            "onde": "Churchland, Matter and Consciousness, caps. 1 e 2 (seção sobre dualismo); SEP, 'Dualism', seções 3 a 5",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 10(b): o que há de tão ruim no epifenomenalismo?"
          },
          {
            "id": "fil-mente-2",
            "t": "Behaviorismo filosófico",
            "d": "Estados mentais como disposições de comportamento, e por que a tese não sobreviveu.",
            "onde": "Churchland, cap. 2 (seção sobre behaviorismo filosófico); SEP, 'Behaviorism', seções 2 e 7"
          },
          {
            "id": "fil-mente-3",
            "t": "Teoria da identidade",
            "d": "Estados mentais são estados do cérebro, como o relâmpago é descarga elétrica.",
            "onde": "Churchland, cap. 2 (seção sobre materialismo redutivo); SEP, 'The Mind/Brain Identity Theory', seções 2 e 6"
          },
          {
            "id": "fil-mente-4",
            "t": "Funcionalismo",
            "d": "O mental se define pelo papel causal, e por isso pode ser realizado em materiais diferentes.",
            "onde": "Churchland, cap. 2 (seção sobre funcionalismo); SEP, 'Functionalism', seções 1 e 3",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 6: uma teoria da mente crível precisa dar lugar à dor do louco e à dor do marciano. Você concorda?"
          },
          {
            "id": "fil-mente-5",
            "t": "Materialismo eliminativo",
            "d": "A psicologia popular de crenças e desejos seria uma teoria falsa, a ser substituída pela neurociência.",
            "onde": "Churchland, cap. 2 (seção sobre materialismo eliminativo) e cap. 3"
          },
          {
            "id": "fil-mente-6",
            "t": "Outras mentes e autoconhecimento",
            "d": "Como sei o que outros pensam e se a introspecção é um acesso privilegiado.",
            "onde": "Churchland, cap. 4"
          },
          {
            "id": "fil-mente-7",
            "t": "Consciência e qualia",
            "d": "O argumento do conhecimento de Jackson e a lacuna explicativa entre o físico e o fenomenal.",
            "onde": "SEP, 'Qualia: The Knowledge Argument', seções 2 e 4; SEP, 'Consciousness', seções 2 e 5.2"
          },
          {
            "id": "fil-mente-8",
            "t": "Inteligência artificial e o quarto chinês",
            "d": "Se rodar o programa certo basta para entender, e as respostas a Searle.",
            "onde": "Churchland, cap. 6; SEP, 'The Chinese Room Argument', seções 3 e 4"
          },
          {
            "id": "fil-mente-9",
            "t": "Neurociência e a mente",
            "d": "O que a neuroanatomia, a neuropsicologia e as redes neurais dizem sobre as teorias anteriores.",
            "onde": "Churchland, caps. 7 e 8"
          }
        ],
        "base": [
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://www.phil.cam.ac.uk/files/gtc_2025-26_-_final_2025_07.pdf",
          "https://www.phil.cam.ac.uk/files/exam_paper_pht0_1_2021.pdf",
          "https://plato.stanford.edu/entries/dualism/",
          "https://plato.stanford.edu/entries/functionalism/",
          "https://plato.stanford.edu/entries/consciousness/",
          "https://muse.jhu.edu/book/26353"
        ]
      }
    ]
  }
];
