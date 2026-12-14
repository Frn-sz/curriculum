// Trilhas do Curriculum. Levantamento de 2026-12-09; passos tirados dos programas das disciplinas e dos sumários dos livros.
// Ids de tópico e de passo são as chaves do progresso salvo no navegador: não renomeie nem reordene ids existentes.
// Trilha: id, nome, curto? (rótulo da navegação), resumo, consultados, topicos.
// Tópico: id, titulo, resumo, optativo?, passos [{id, t, d, onde, fazer?, comp? [{tipo, t, a?, ano?, url, nota?}]}], base [programas e sumários consultados], fontes [{t, a, tipo, isbn?, pt?, url?, livre?, nota?}].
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
            "nota": "Com as aulas do MIT 6.1200J no OCW.",
            "tipo": "livro"
          },
          {
            "t": "How to Prove It",
            "a": "Daniel Velleman",
            "isbn": "9781108439534",
            "nota": "3ª ed. A USP (MAC0105) usa a 2ª.",
            "tipo": "livro"
          },
          {
            "t": "Concrete Mathematics: A Foundation for Computer Science",
            "a": "Graham, Knuth e Patashnik",
            "isbn": "9780201558029",
            "nota": "2ª ed. Aprofunda somas, recorrências e funções geradoras do passo 4.",
            "tipo": "livro"
          },
          {
            "t": "Analysis of Algorithms",
            "a": "Robert Sedgewick (Princeton, Coursera)",
            "tipo": "aulas",
            "url": "https://www.coursera.org/learn/analysis-of-algorithms",
            "livre": true,
            "nota": "Mostra recorrências e funções geradoras aplicadas ao custo exato de algoritmos conhecidos."
          },
          {
            "t": "6.041 Probabilistic Systems Analysis and Applied Probability",
            "a": "John Tsitsiklis (MIT OCW)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/",
            "livre": true,
            "nota": "Aulas gravadas que levam a probabilidade discreta do passo 8 bem mais longe."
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
            "fazer": "Exercícios da seção 7.5 de Velleman (criptografia de chave pública)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Method for Obtaining Digital Signatures and Public-Key Cryptosystems",
                "a": "Rivest, Shamir e Adleman",
                "ano": 1978,
                "url": "https://people.csail.mit.edu/rivest/Rsapaper.pdf",
                "nota": "O artigo original do RSA usa só a aritmética modular e o teorema de Euler vistos no passo."
              },
              {
                "tipo": "prática",
                "t": "Project Euler",
                "a": "Project Euler",
                "url": "https://projecteuler.net/",
                "nota": "Problemas que pedem um pouco de teoria dos números e de contagem antes do código."
              }
            ]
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
            "nota": "4ª ed. Bibliografia da USP (MAC0338) e da Unicamp (MC458).",
            "tipo": "livro"
          },
          {
            "t": "Algorithms",
            "a": "Jeff Erickson",
            "isbn": "9781792644832",
            "livre": true,
            "url": "https://jeffe.cs.illinois.edu/teaching/algorithms/",
            "tipo": "livro"
          },
          {
            "t": "The Algorithm Design Manual",
            "a": "Steven Skiena",
            "isbn": "9783030542559",
            "url": "https://www.algorist.com/",
            "nota": "3ª ed. Ensina a reconhecer o problema e escolher a técnica, com um catálogo de problemas clássicos.",
            "tipo": "livro"
          },
          {
            "t": "Algorithms",
            "a": "Sedgewick e Wayne",
            "isbn": "9780321573513",
            "url": "https://algs4.cs.princeton.edu/",
            "nota": "4ª ed. Implementações completas em Java, com o site e os cursos de Princeton.",
            "tipo": "livro"
          },
          {
            "t": "Programming Pearls",
            "a": "Jon Bentley",
            "isbn": "9780201657883",
            "nota": "2ª ed. Ensaios curtos sobre como pensar um problema antes de codificar.",
            "tipo": "livro"
          },
          {
            "t": "The Art of Computer Programming, Vol. 1",
            "a": "Donald Knuth",
            "isbn": "9780201896831",
            "url": "https://www-cs-faculty.stanford.edu/~knuth/taocp.html",
            "nota": "3ª ed. Referência de fôlego, para consulta, não para ler de capa a capa.",
            "tipo": "livro"
          },
          {
            "t": "6.006 Introduction to Algorithms",
            "a": "MIT OCW",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
            "livre": true,
            "nota": "Aulas gravadas que seguem de perto a ordem do CLRS."
          },
          {
            "t": "Algorithms, Part I",
            "a": "Sedgewick e Wayne (Princeton, Coursera)",
            "tipo": "aulas",
            "url": "https://www.coursera.org/learn/algorithms-part1",
            "livre": true,
            "nota": "Ordenação, filas de prioridade e tabelas de símbolos com tarefas corrigidas automaticamente."
          },
          {
            "t": "Algorithms, Part II",
            "a": "Sedgewick e Wayne (Princeton, Coursera)",
            "tipo": "aulas",
            "url": "https://www.coursera.org/learn/algorithms-part2",
            "livre": true,
            "nota": "Grafos, cadeias de caracteres e fluxo, com a mesma qualidade da primeira parte."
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
            "fazer": "Exercícios do cap. 1 de Erickson",
            "comp": [
              {
                "tipo": "artigo",
                "t": "An Algorithm for the Machine Calculation of Complex Fourier Series",
                "a": "Cooley e Tukey",
                "ano": 1965,
                "url": "https://www.ece.ucdavis.edu/~bbaas/281/papers/CooleyTukey.1965.pdf",
                "nota": "A FFT é o exemplo mais influente de divisão e conquista, e o artigo tem cinco páginas."
              }
            ]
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
            "onde": "CLRS, cap. 10–13",
            "comp": [
              {
                "tipo": "prática",
                "t": "VisuAlgo",
                "a": "Steven Halim (NUS)",
                "url": "https://visualgo.net/en",
                "nota": "Animações das estruturas e algoritmos deste e dos próximos passos, para ver cada operação acontecer."
              }
            ]
          },
          {
            "id": "cc-algoritmos-5",
            "t": "Programação dinâmica",
            "d": "Reconhecer subestrutura ótima, escrever a recorrência e preencher a tabela. Mochila, corte de hastes e subsequência comum mais longa.",
            "onde": "CLRS, cap. 14; Erickson, cap. 2–3 (Backtracking, Dynamic Programming)",
            "fazer": "Exercícios do cap. 3 de Erickson",
            "comp": [
              {
                "tipo": "prática",
                "t": "CSES Problem Set",
                "a": "CSES",
                "url": "https://cses.fi/problemset/",
                "nota": "As seções de programação dinâmica e de grafos (passo 7) têm problemas em ordem crescente de dificuldade."
              }
            ]
          },
          {
            "id": "cc-algoritmos-6",
            "t": "Algoritmos gulosos e análise amortizada",
            "d": "Quando a escolha gulosa é segura e como provar isso. Análise amortizada com tabelas dinâmicas e union-find.",
            "onde": "CLRS, cap. 15, 16 e 19; Erickson, cap. 4 (Greedy Algorithms)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Method for the Construction of Minimum-Redundancy Codes",
                "a": "David Huffman",
                "ano": 1952,
                "url": "https://www.csd.uoc.gr/~hy474/bibliography/Huffman.pdf",
                "nota": "O código de Huffman é o caso clássico de escolha gulosa com prova de otimalidade."
              }
            ]
          },
          {
            "id": "cc-algoritmos-7",
            "t": "Algoritmos em grafos",
            "d": "Busca em largura e em profundidade, ordenação topológica, árvores geradoras mínimas (Prim e Kruskal) e caminhos mínimos (Dijkstra, Bellman-Ford, Floyd-Warshall).",
            "onde": "CLRS, cap. 20–23; Erickson, cap. 5–9",
            "fazer": "Exercícios do cap. 8 de Erickson (Shortest Paths)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Note on Two Problems in Connexion with Graphs",
                "a": "Edsger Dijkstra",
                "ano": 1959,
                "url": "https://ir.cwi.nl/pub/9256/9256D.pdf",
                "nota": "Em três páginas, o caminho mínimo de Dijkstra e uma árvore geradora mínima."
              }
            ]
          },
          {
            "id": "cc-algoritmos-8",
            "t": "Fluxo em redes e NP-completude",
            "d": "Ford-Fulkerson e o teorema do fluxo máximo e corte mínimo. Depois, as classes P e NP e como provar NP-completude por redução.",
            "onde": "CLRS, cap. 24 e 34; Erickson, cap. 10 e 12",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Reducibility Among Combinatorial Problems",
                "a": "Richard Karp",
                "ano": 1972,
                "url": "https://cgi.di.uoa.gr/~sgk/teaching/grad/handouts/karp.pdf",
                "nota": "As 21 reduções que mostraram que NP-completude aparece em toda parte."
              }
            ]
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
            "nota": "2ª ed. Texto gratuito online. A USP (MAC0316) usa.",
            "tipo": "livro"
          },
          {
            "t": "CS61A",
            "a": "Berkeley",
            "livre": true,
            "url": "https://cs61a.org",
            "tipo": "aulas"
          }
        ],
        "passos": [
          {
            "id": "cc-paradigmas-1",
            "t": "Expressões, funções e ambientes",
            "d": "Como uma expressão é avaliada, como nomes são ligados a valores e como definir funções próprias.",
            "onde": "SICP, 1.1; CS61A, aulas 2–3 e 5",
            "fazer": "HW1 (Functions) e Lab 1 do CS61A",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Lecture 1A: Overview and Introduction to Lisp",
                "a": "Hal Abelson (MIT 6.001)",
                "ano": 1986,
                "url": "https://www.youtube.com/watch?v=2Op3QLzMgSY",
                "nota": "A primeira aula de SICP dada pelos próprios autores, ainda atual."
              },
              {
                "tipo": "prática",
                "t": "Python Tutor",
                "a": "Philip Guo",
                "url": "https://pythontutor.com/",
                "nota": "Desenha os quadros e ambientes da execução, o mesmo modelo dos diagramas do CS61A."
              }
            ]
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
            "fazer": "Projeto 2 do CS61A (Computer Aided Typing Software) e HW4 (Recursive Data)",
            "comp": [
              {
                "tipo": "palestra",
                "t": "The Power of Abstraction",
                "a": "Barbara Liskov",
                "ano": 2009,
                "url": "https://www.infoq.com/presentations/liskov-power-of-abstraction/",
                "nota": "A história da abstração de dados contada por quem ajudou a criá-la."
              }
            ]
          },
          {
            "id": "cc-paradigmas-5",
            "t": "Estado, mutação e objetos",
            "d": "Atribuição e estado local, o modelo de ambientes, classes, herança e operações genéricas.",
            "onde": "SICP, 2.4–2.5 e 3.1–3.3; CS61A, aulas 18–21",
            "fazer": "Projeto 3 do CS61A (Ants Vs. SomeBees)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Data Abstraction and Hierarchy",
                "a": "Barbara Liskov",
                "ano": 1987,
                "url": "https://www.cs.tufts.edu/~nr/cs257/archive/barbara-liskov/data-abstraction-and-hierarchy.pdf",
                "nota": "Discute quando herança ajuda e quando atrapalha, origem do princípio de substituição."
              },
              {
                "tipo": "palestra",
                "t": "The Value of Values",
                "a": "Rich Hickey",
                "ano": 2012,
                "url": "https://www.youtube.com/watch?v=-6BsiVyC1kM",
                "nota": "Um argumento a favor de valores imutáveis em vez de lugares mutáveis."
              }
            ]
          },
          {
            "id": "cc-paradigmas-6",
            "t": "Avaliação adiada e programação funcional",
            "d": "Iteradores, geradores e streams. Depois, programação funcional pura com dados imutáveis e tipos algébricos.",
            "onde": "SICP, 3.5; CS61A, aulas 22–23 e 27–29",
            "fazer": "Lab 7 (Iterators and Generators) e HW7 (Gleam) do CS61A",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Can Programming Be Liberated from the von Neumann Style? A Functional Style and Its Algebra of Programs",
                "a": "John Backus",
                "ano": 1978,
                "url": "https://www.cs.cmu.edu/~crary/819-f09/Backus78.pdf",
                "nota": "A palestra do prêmio Turing que defendeu a programação funcional como alternativa."
              },
              {
                "tipo": "artigo",
                "t": "Why Functional Programming Matters",
                "a": "John Hughes",
                "ano": 1990,
                "url": "https://www.cs.kent.ac.uk/people/staff/dat/miranda/whyfp90.pdf",
                "nota": "Mostra que funções de ordem superior e avaliação preguiçosa são ferramentas de modularidade."
              }
            ]
          },
          {
            "id": "cc-paradigmas-7",
            "t": "Interpretadores",
            "d": "Ler e avaliar um programa: análise sintática, eval e apply, e o avaliador metacircular.",
            "onde": "SICP, 4.1; CS61A, aula 30",
            "fazer": "HW8 (Interpreters) do CS61A",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Recursive Functions of Symbolic Expressions and Their Computation by Machine, Part I",
                "a": "John McCarthy",
                "ano": 1960,
                "url": "https://www-formal.stanford.edu/jmc/recursive.pdf",
                "nota": "O artigo que criou o Lisp e definiu eval em termos da própria linguagem."
              },
              {
                "tipo": "prática",
                "t": "Build Your Own Lisp",
                "a": "Daniel Holden",
                "url": "https://buildyourownlisp.com/",
                "nota": "Constrói um interpretador de Lisp em C, do parser à avaliação."
              }
            ]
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
            "nota": "2ª ed. Os projetos do nand2tetris são gratuitos.",
            "tipo": "livro"
          },
          {
            "t": "Computer Organization and Design RISC-V Edition",
            "a": "Patterson e Hennessy",
            "isbn": "9780128203316",
            "nota": "2ª ed. A Unicamp (MC404) cita a edição MIPS.",
            "tipo": "livro"
          },
          {
            "t": "Code: The Hidden Language of Computer Hardware and Software",
            "a": "Charles Petzold",
            "isbn": "9780137909100",
            "url": "https://www.codehiddenlanguage.com/",
            "nota": "2ª ed. Leitura leve que vai de relés a um processador inteiro, boa companhia para os passos 1 a 5.",
            "tipo": "livro"
          }
        ],
        "passos": [
          {
            "id": "cc-arquitetura-1",
            "t": "Lógica booleana e portas",
            "d": "Funções booleanas, tabelas-verdade e como construir todas as portas a partir de Nand.",
            "onde": "Nisan e Schocken, cap. 1; Patterson e Hennessy, apêndice A (The Basics of Logic Design)",
            "fazer": "Projeto 1 do nand2tetris (Boolean Logic)",
            "comp": [
              {
                "tipo": "prática",
                "t": "NandGame",
                "a": "NandGame",
                "url": "https://nandgame.com/",
                "nota": "Monta no navegador as portas, a ULA e a memória a partir de Nand, como no nand2tetris."
              }
            ]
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
            "fazer": "Projeto 5 do nand2tetris (Computer Architecture)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "First Draft of a Report on the EDVAC",
                "a": "John von Neumann",
                "ano": 1945,
                "url": "https://web.mit.edu/sts.035/www/PDFs/edvac.pdf",
                "nota": "O relatório que descreve o computador de programa armazenado que ainda usamos."
              },
              {
                "tipo": "prática",
                "t": "Turing Complete",
                "a": "Turing Complete",
                "url": "https://turingcomplete.game/",
                "nota": "Jogo em que se projeta um processador completo, das portas ao assembly próprio."
              }
            ]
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
            "fazer": "Exercícios do fim do cap. 4 de Patterson e Hennessy",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities",
                "a": "Gene Amdahl",
                "ano": 1967,
                "url": "https://jeewhanchoi.github.io/uocis531f23/Amdahl.pdf",
                "nota": "Origem da lei de Amdahl, que limita o ganho de qualquer melhoria parcial de desempenho."
              }
            ]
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
            "nota": "3ª ed. Livro da CMU 15-213 e da Unicamp (MC404).",
            "tipo": "livro"
          },
          {
            "t": "The C Programming Language",
            "a": "Kernighan e Ritchie",
            "isbn": "9780131103627",
            "nota": "2ª ed. O C usado nos labs do 15-213, explicado pelos autores da linguagem.",
            "tipo": "livro"
          },
          {
            "t": "The Missing Semester of Your CS Education",
            "a": "MIT",
            "tipo": "aulas",
            "url": "https://missing.csail.mit.edu/",
            "livre": true,
            "nota": "Shell, depurador, profiler e outras ferramentas que os labs do 15-213 pressupõem."
          }
        ],
        "passos": [
          {
            "id": "cc-sistemas-1",
            "t": "Bits, bytes e inteiros",
            "d": "Representação de inteiros com e sem sinal, operações bit a bit, overflow e conversões.",
            "onde": "CS:APP, 2.1–2.3; CMU 15-213, aula 2",
            "fazer": "datalab do 15-213",
            "comp": [
              {
                "tipo": "post",
                "t": "The Absolute Minimum Every Software Developer Absolutely, Positively Must Know About Unicode and Character Sets (No Excuses!)",
                "a": "Joel Spolsky",
                "ano": 2003,
                "url": "https://www.joelonsoftware.com/2003/10/08/the-absolute-minimum-every-software-developer-absolutely-positively-must-know-about-unicode-and-character-sets-no-excuses/",
                "nota": "Completa a representação de dados com texto: o que são code points e como UTF-8 os codifica."
              }
            ]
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
            "fazer": "cachelab do 15-213",
            "comp": [
              {
                "tipo": "palestra",
                "t": "CPU Caches and Why You Care",
                "a": "Scott Meyers",
                "ano": 2014,
                "url": "https://www.youtube.com/watch?v=WDIkqP4JbkE",
                "nota": "Exemplos concretos de como o acesso à cache muda o tempo de programas comuns."
              },
              {
                "tipo": "palestra",
                "t": "Data-Oriented Design and C++",
                "a": "Mike Acton",
                "ano": 2014,
                "url": "https://www.youtube.com/watch?v=rX0ItVEVjHc",
                "nota": "Defende organizar os dados pelo jeito que o hardware os lê, não pelo modelo de objetos."
              },
              {
                "tipo": "palestra",
                "t": "Designs, Lessons and Advice from Building Large Distributed Systems",
                "a": "Jeff Dean",
                "ano": 2009,
                "url": "https://www.cs.cornell.edu/projects/ladis2009/talks/dean-keynote-ladis2009.pdf",
                "nota": "Traz a tabela de latências de cache, memória, disco e rede que vale saber de cor."
              }
            ]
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
            "fazer": "proxylab do 15-213",
            "comp": [
              {
                "tipo": "prática",
                "t": "Build Your Own Text Editor",
                "a": "snaptoken, a partir do kilo de antirez",
                "url": "https://viewsourcecode.org/snaptoken/kilo/",
                "nota": "Um editor em C de cerca de mil linhas, construído passo a passo sobre E/S do Unix e o terminal."
              }
            ]
          }
        ],
        "base": [
          "https://www.cs.cmu.edu/~213/schedule.html"
        ]
      },
      {
        "id": "cc-memoria",
        "titulo": "Hierarquia de memória",
        "resumo": "Como a memória funciona por baixo do programa: projeto de caches, DRAM por dentro, controlador de memória, pré-busca, TLB e NUMA, e como medir cada nível a partir do software. Segue as aulas de memória da ETH Zürich e o texto de Drepper.",
        "fontes": [
          {
            "t": "What Every Programmer Should Know About Memory",
            "a": "Ulrich Drepper",
            "tipo": "texto",
            "livre": true,
            "url": "https://www.akkadia.org/drepper/cpumemory.pdf",
            "nota": "2007. Os números são de máquinas antigas, mas os mecanismos e os experimentos continuam valendo."
          },
          {
            "t": "Computer Architecture (Fall 2024)",
            "a": "ETH Zürich (Onur Mutlu)",
            "tipo": "aulas",
            "url": "https://safari.ethz.ch/architecture/fall2024/",
            "livre": true,
            "nota": "Aulas gravadas no YouTube, slides e labs em simuladores. Boa parte do curso trata de sistemas de memória."
          },
          {
            "t": "Memory Systems: Cache, DRAM, Disk",
            "a": "Jacob, Ng e Wang",
            "isbn": "9780123797513",
            "tipo": "livro",
            "nota": "Referência extensa para consulta, em especial a parte II, sobre DRAM."
          },
          {
            "t": "Computer Architecture: A Quantitative Approach",
            "a": "Hennessy e Patterson",
            "isbn": "9780128119051",
            "tipo": "livro",
            "nota": "6ª ed. O cap. 2 e o apêndice B tratam da hierarquia de memória. A lista de leituras do MIT 6.5900 indica as páginas de cada tema."
          },
          {
            "t": "Performance Analysis and Tuning on Modern CPUs",
            "a": "Denis Bakhvalov",
            "tipo": "livro",
            "livre": true,
            "url": "https://github.com/dendibakh/perf-book",
            "nota": "2ª ed. Texto aberto no GitHub. Os labs do perf-ninja, do mesmo autor, servem de exercício."
          }
        ],
        "passos": [
          {
            "id": "cc-memoria-1",
            "t": "A distância entre processador e memória",
            "d": "Por que a memória limita o desempenho, quais são os níveis da hierarquia e quanto cada um custa em latência e largura de banda.",
            "onde": "ETH Computer Architecture, aula L2a (Memory Systems: Challenges and Opportunities); Drepper, seções 3.1–3.2; Hennessy e Patterson, cap. 2, p. 78–84",
            "comp": [
              {
                "tipo": "post",
                "t": "Gallery of Processor Cache Effects",
                "a": "Igor Ostrovsky",
                "ano": 2010,
                "url": "https://igoro.com/archive/gallery-of-processor-cache-effects/",
                "nota": "Sete experimentos curtos que mostram no tempo de execução o efeito de linhas de cache, tamanhos de L1 e L2, associatividade e compartilhamento falso."
              }
            ]
          },
          {
            "id": "cc-memoria-2",
            "t": "Organização de caches",
            "d": "Linhas, conjuntos, associatividade e etiquetas, caches indexadas por endereço virtual ou físico, e os três tipos de falta.",
            "onde": "Drepper, seções 3.3, 3.3.1 (Associativity) e 3.3.5; Hennessy e Patterson, apêndice B (Review of Memory Hierarchy), p. 2–40; MIT 6.5900, aulas L-02 e L-03",
            "fazer": "Lab 1 do ETH Computer Architecture (Simulating and Exploring Cache Behavior), ou o Lab 1 do MIT 6.5900, que simula caches com Pin"
          },
          {
            "id": "cc-memoria-3",
            "t": "Escrita, substituição e caches em vários níveis",
            "d": "Write-back e write-through, alocação na escrita, políticas de substituição, caches compartilhadas e as otimizações avançadas de cache.",
            "onde": "Drepper, seção 3.3.3 (Write Behavior); Hennessy e Patterson, cap. 2, p. 94–118; ETH Computer Architecture, aula L33 (Cache Design and Management)",
            "fazer": "Lab 4 do MIT 6.5900: uma hierarquia de três níveis no zsim, trocando a substituição aleatória por políticas melhores"
          },
          {
            "id": "cc-memoria-4",
            "t": "Medir a hierarquia a partir do software",
            "d": "Microbenchmarks que revelam tamanho, latência e largura de banda de cada nível: percorrer listas com passos variados, acessos sequenciais e aleatórios, leitura e escrita.",
            "onde": "Drepper, seções 3.3.2 (Measurements of Cache Effects) e 3.5 (Cache Miss Factors); cap. 7 (Memory Performance Tools), seções 7.1 (Memory Operation Profiling), 7.2 (Simulating CPU Caches) e 7.3 (Measuring Memory Usage)",
            "fazer": "Medir a latência de cada nível de cache e da DRAM com pointer chasing, variando o tamanho do conjunto de trabalho como nos gráficos da seção 3.3.2 de Drepper; depois rodar o mesmo programa no cachegrind e com os contadores de desempenho, como nas seções 7.1 e 7.2, e comparar as taxas de falta com a medição feita à mão",
            "comp": [
              {
                "tipo": "artigo",
                "t": "lmbench: Portable Tools for Performance Analysis",
                "a": "McVoy e Staelin",
                "ano": 1996,
                "url": "https://www.usenix.org/legacy/publications/library/proceedings/sd96/full_papers/mcvoy.pdf",
                "nota": "Descreve microbenchmarks clássicos de latência e largura de banda de memória e discute por que a latência costuma ser mal medida."
              }
            ]
          },
          {
            "id": "cc-memoria-5",
            "t": "DRAM por dentro",
            "d": "Células, bancos, linhas e colunas, o buffer de linha, os comandos de ativação, leitura e precarga, e as temporizações que definem a latência de um acesso.",
            "onde": "Drepper, seções 2.1–2.2; Jacob, Ng e Wang, cap. 7, 8 e 11; ETH Computer Architecture, aulas L8b e L9 (Memory Latency)",
            "fazer": "Lab 2 do ETH Computer Architecture (Memory Hierarchy): acrescentar ao simulador uma cache L2 e uma DRAM modeladas ciclo a ciclo"
          },
          {
            "id": "cc-memoria-6",
            "t": "Refresh, erros e RowHammer",
            "d": "Por que a DRAM precisa ser recarregada e quanto isso custa, erros de memória e ECC, e como ativar uma linha repetidamente corrompe linhas vizinhas.",
            "onde": "Drepper, seção 2.2.3 (Recharging); Jacob, Ng e Wang, cap. 30 (Memory Errors and Error Correction); ETH Computer Architecture, aulas L7b e L8a (Data Retention in Memory) e L4b, L5 e L7a (Memory Robustness, RowHammer Retrospective)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Flipping Bits in Memory Without Accessing Them: An Experimental Study of DRAM Disturbance Errors",
                "a": "Kim, Daly, Kim, Fallin, Lee, Lee, Wilkerson, Lai e Mutlu",
                "ano": 2014,
                "url": "https://users.ece.cmu.edu/~yoonguk/papers/kim-isca14.pdf",
                "nota": "O estudo que mostrou bits invertidos em módulos DRAM comerciais por ativações repetidas de uma linha vizinha."
              }
            ]
          },
          {
            "id": "cc-memoria-7",
            "t": "Controlador de memória e largura de banda",
            "d": "Mapeamento de endereços em canais, bancos e linhas, políticas do buffer de linha, escalonamento de requisições e a disputa entre núcleos pela memória.",
            "onde": "Jacob, Ng e Wang, cap. 13 (DRAM Memory Controller); ETH Computer Architecture, aulas L10, L11 e L13a (Memory Controllers); Bakhvalov, cap. 8 (Workaround Memory Bandwidth Limitations)",
            "fazer": "Lab 5 do ETH Computer Architecture (Memory Request Scheduling): implementar os escalonadores ATLAS e BLISS no Ramulator 2"
          },
          {
            "id": "cc-memoria-8",
            "t": "Pré-busca",
            "d": "Pré-busca em hardware por sequência e por passo, seus limites nas fronteiras de página, e pré-busca explícita em software.",
            "onde": "Drepper, seção 6.3 (Prefetching); ETH Computer Architecture, aulas L17 e L18 (Prefetching and Prefetcher Design); Bakhvalov, cap. 8 (Explicit Memory Prefetching)",
            "fazer": "Lab 4 do ETH Computer Architecture (Prefetcher Design and Analysis), no ChampSim, e o lab swmem_prefetch_1 do perf-ninja"
          },
          {
            "id": "cc-memoria-9",
            "t": "TLB, page walks e páginas grandes",
            "d": "O hardware de tradução de endereços: TLBs em vários níveis, o custo de percorrer a tabela de páginas, o alcance do TLB e o ganho com páginas grandes.",
            "onde": "Drepper, seções 4.1–4.3 e 6.2.4 (Optimizing TLB Usage); MIT 6.5900, aula L-04 (Modern Virtual Memory Systems); ETH Computer Architecture, aula L32 (Virtual Memory); Bakhvalov, cap. 8 (Reducing DTLB Misses)",
            "fazer": "Lab huge_pages_1 do perf-ninja"
          },
          {
            "id": "cc-memoria-10",
            "t": "NUMA",
            "d": "Memória ligada a cada soquete, o custo do acesso remoto, as políticas de alocação do SO e como posicionar threads e dados.",
            "onde": "Drepper, cap. 5 (NUMA Support) e seção 6.5 (NUMA Programming)",
            "fazer": "Medir com numactl a diferença entre acesso local e remoto numa máquina com dois soquetes, como na seção 5.5 (Remote Access Costs) de Drepper"
          }
        ],
        "base": [
          "https://safari.ethz.ch/architecture/fall2024/doku.php?id=schedule",
          "https://safari.ethz.ch/architecture/fall2024/doku.php?id=labs",
          "https://www.akkadia.org/drepper/cpumemory.pdf",
          "https://terpconnect.umd.edu/~blj/memory/Book-FrontMatter.pdf",
          "https://csg.csail.mit.edu/6.5900/syllabusreadings.html",
          "https://csg.csail.mit.edu/6.5900/labs.html",
          "https://github.com/dendibakh/perf-book/tree/main/chapters",
          "https://github.com/dendibakh/perf-ninja/tree/main/labs"
        ]
      },
      {
        "id": "cc-microarq",
        "titulo": "Microarquitetura de processadores",
        "resumo": "O que acontece com as instruções dentro de um núcleo moderno: pipelines complexos, execução fora de ordem, previsão de desvios, especulação e os ataques que ela permite, multithreading, SIMD e a leitura de contadores de desempenho. Continua do passo de pipeline de Lógica digital e arquitetura.",
        "fontes": [
          {
            "t": "Digital Design and Computer Architecture (Spring 2025)",
            "a": "ETH Zürich (Onur Mutlu)",
            "tipo": "aulas",
            "url": "https://safari.ethz.ch/ddca/spring2025/",
            "livre": true,
            "nota": "Aulas gravadas no YouTube. A segunda metade cobre exceções precisas, execução fora de ordem, previsão de desvios, SIMD e GPUs."
          },
          {
            "t": "6.5900 (6.823) Computer System Architecture",
            "a": "MIT (Daniel Sanchez e Mengjia Yan)",
            "tipo": "aulas",
            "url": "https://csg.csail.mit.edu/6.5900/",
            "livre": true,
            "nota": "Slides e labs públicos, sem vídeos. Os labs usam Pin e zsim para simular caches, preditores de desvio e hierarquias de cache."
          },
          {
            "t": "Computer Architecture: A Quantitative Approach",
            "a": "Hennessy e Patterson",
            "isbn": "9780128119051",
            "tipo": "livro",
            "nota": "6ª ed. O cap. 3 e o apêndice C tratam do paralelismo de instruções. A lista de leituras do MIT 6.5900 indica as páginas de cada tema."
          },
          {
            "t": "Performance Analysis and Tuning on Modern CPUs",
            "a": "Denis Bakhvalov",
            "tipo": "livro",
            "livre": true,
            "url": "https://github.com/dendibakh/perf-book",
            "nota": "2ª ed. Texto aberto no GitHub. Os labs do perf-ninja, do mesmo autor, servem de exercício."
          },
          {
            "t": "Software optimization resources",
            "a": "Agner Fog",
            "tipo": "texto",
            "url": "https://www.agner.org/optimize/",
            "livre": true,
            "nota": "Manuais revistos com frequência. O manual 3 descreve a microarquitetura de processadores Intel e AMD, e o manual 4 traz tabelas de latência e vazão de instruções."
          }
        ],
        "passos": [
          {
            "id": "cc-microarq-1",
            "t": "Pipelines com várias unidades e exceções precisas",
            "d": "Unidades funcionais com latências diferentes, scoreboard, conflitos estruturais, e por que exceções precisas exigem concluir as instruções na ordem do programa.",
            "onde": "DDCA, aula L13 (Precise Exceptions); MIT 6.5900, aulas L-05 e L-06 (Instruction Pipelining, Complex Pipelining); Hennessy e Patterson, apêndice C, p. 37–70"
          },
          {
            "id": "cc-microarq-2",
            "t": "Execução fora de ordem e renomeação de registradores",
            "d": "O algoritmo de Tomasulo, estações de reserva, buffer de reordenação e renomeação de registradores, que deixam instruções independentes executar fora da ordem do programa.",
            "onde": "DDCA, aulas L14 (Out-of-Order Execution) e L15a (Dataflow and Superscalar Execution); MIT 6.5900, aula L-07; Hennessy e Patterson, cap. 3, p. 191–240; Agner Fog, manual 3, cap. 2 (Out-of-order execution)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "An Efficient Algorithm for Exploiting Multiple Arithmetic Units",
                "a": "R. M. Tomasulo",
                "ano": 1967,
                "url": "https://www.cs.virginia.edu/~evans/greatworks/tomasulo.pdf",
                "nota": "O escalonamento dinâmico da unidade de ponto flutuante do IBM 360/91, base da execução fora de ordem atual."
              }
            ]
          },
          {
            "id": "cc-microarq-3",
            "t": "Previsão de desvios",
            "d": "Previsão estática, contadores de dois bits, histórico global e local, preditores híbridos, BTB e pilha de endereços de retorno.",
            "onde": "DDCA, aulas L15b e L16 (Branch Prediction, Advanced Branch Prediction); MIT 6.5900, aula L-08; Hennessy e Patterson, cap. 3, p. 182–191; Agner Fog, manual 3, cap. 3 (Branch prediction)",
            "fazer": "Lab 2 do MIT 6.5900: projetar e implementar um preditor de desvios numa ferramenta Pin e avaliá-lo nos benchmarks do lab",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Study of Branch Prediction Strategies",
                "a": "James E. Smith",
                "ano": 1981,
                "url": "https://www.ardent-tool.com/CPU/docs/AMD/anatomy/misc/articles/smith2.pdf",
                "nota": "Compara estratégias de previsão em traços reais e propõe os contadores saturantes que os preditores ainda usam."
              },
              {
                "tipo": "palestra",
                "t": "Going Nowhere Faster",
                "a": "Chandler Carruth",
                "ano": 2017,
                "url": "https://www.youtube.com/watch?v=2EWejmkKlxs",
                "nota": "Examina com perf e assembly como a CPU executa laços críticos e por que pequenas mudanças alteram o tempo."
              }
            ]
          },
          {
            "id": "cc-microarq-4",
            "t": "Emissão múltipla e especulação",
            "d": "Processadores superescalares, busca e decodificação de várias instruções por ciclo, execução especulativa além dos desvios e recuperação quando a previsão erra.",
            "onde": "MIT 6.5900, aula L-09 (Speculative Execution); DDCA, aula L15a; Hennessy e Patterson, cap. 3, p. 228–240; Bakhvalov, cap. 3 (Exploiting Instruction Level Parallelism e Modern CPU Design)"
          },
          {
            "id": "cc-microarq-5",
            "t": "Loads e stores fora de ordem",
            "d": "Filas de loads e stores, store buffer, encaminhamento de store para load, desambiguação de memória e violações de ordem de memória.",
            "onde": "DDCA, aula L15c (Load-Store Handling in Out-of-Order Execution); MIT 6.5900, aula L-10 (Advanced Memory Operations); Bakhvalov, cap. 12 (Memory Order Violations)",
            "fazer": "Lab mem_order_violation_1 do perf-ninja"
          },
          {
            "id": "cc-microarq-6",
            "t": "Spectre, Meltdown e canais laterais",
            "d": "Como a execução especulativa deixa rastros na cache que um atacante consegue medir, e as mitigações no hardware, no SO e no compilador.",
            "onde": "MIT 6.5900, aula L-20 (Security); Kocher et al., Spectre Attacks, seções III a V e VII",
            "fazer": "Compilar e rodar a prova de conceito em C do apêndice C do artigo do Spectre e observar o segredo vazar pela cache",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Spectre Attacks: Exploiting Speculative Execution",
                "a": "Kocher, Horn, Fogh, Genkin, Gruss, Haas, Hamburg, Lipp, Mangard, Prescher, Schwarz e Yarom",
                "ano": 2019,
                "url": "https://spectreattack.com/spectre.pdf",
                "nota": "Mostra como treinar o preditor de desvios para que código especulativo leia dados alheios e os vaze pela cache."
              }
            ]
          },
          {
            "id": "cc-microarq-7",
            "t": "Multithreading em hardware",
            "d": "Multithreading de granularidade fina e simultâneo (SMT), o que as threads de um mesmo núcleo compartilham e quando isso ajuda ou atrapalha.",
            "onde": "MIT 6.5900, aula L-11 (Multithreading Architectures); Hennessy e Patterson, cap. 3, p. 242–247; Bakhvalov, cap. 3 (Exploiting Thread-Level Parallelism)"
          },
          {
            "id": "cc-microarq-8",
            "t": "SIMD e processadores vetoriais",
            "d": "Arquiteturas vetoriais, extensões SIMD como SSE, AVX e NEON, vetorização automática pelo compilador e intrínsecos.",
            "onde": "DDCA, aula L18 (SIMD Architectures); MIT 6.5900, aula L-18 (Vector Processors); Hennessy e Patterson, cap. 4, p. 282–310; Bakhvalov, cap. 9 (Vectorization, Compiler Intrinsics)",
            "fazer": "Labs vectorization_1 e compiler_intrinsics_1 do perf-ninja"
          },
          {
            "id": "cc-microarq-9",
            "t": "Latência, vazão e portas de execução",
            "d": "Ler tabelas de latência e vazão por instrução, achar cadeias de dependência e estimar o limite de um laço pelas portas de execução.",
            "onde": "Agner Fog, manual 4 (Instruction tables) e o capítulo do manual 3 sobre o processador em uso; Bakhvalov, cap. 9 (Data Dependencies); tabelas do uops.info",
            "fazer": "Lab dep_chains_1 do perf-ninja"
          },
          {
            "id": "cc-microarq-10",
            "t": "Contadores de desempenho e análise top-down",
            "d": "A unidade de monitoramento de desempenho, contagem e amostragem de eventos, e o método top-down, que divide os ciclos entre front-end, especulação errada, back-end e instruções retiradas.",
            "onde": "Bakhvalov, cap. 3 (Performance Monitoring Unit) e cap. 6 (Top-down Microarchitecture Analysis, Last Branch Record, PEBS)",
            "fazer": "Labs branches_to_cmov_1 e lookup_tables_1 do perf-ninja, confirmando com contadores o efeito de cada mudança",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Top-Down Method for Performance Analysis and Counters Architecture",
                "a": "Ahmad Yasin",
                "ano": 2014,
                "url": "https://rcs.uwaterloo.ca/~ali/cs854-f23/papers/topdown.pdf",
                "nota": "Define a hierarquia de categorias que perf, VTune e outras ferramentas usam para apontar o gargalo de um núcleo fora de ordem."
              }
            ]
          }
        ],
        "base": [
          "https://safari.ethz.ch/ddca/spring2025/doku.php?id=schedule",
          "https://csg.csail.mit.edu/6.5900/lecnotes.html",
          "https://csg.csail.mit.edu/6.5900/labs.html",
          "https://csg.csail.mit.edu/6.5900/syllabusreadings.html",
          "https://www.agner.org/optimize/microarchitecture.pdf",
          "https://github.com/dendibakh/perf-book/tree/main/chapters",
          "https://github.com/dendibakh/perf-ninja/tree/main/labs"
        ]
      },
      {
        "id": "cc-concorrhw",
        "titulo": "Concorrência no hardware",
        "resumo": "O que o hardware garante quando vários núcleos compartilham memória: coerência de cache, modelos de consistência do x86 e do ARM, instruções atômicas e barreiras, e como as atômicas de C, C++ e Rust viram instruções. Base para código concorrente correto e rápido.",
        "fontes": [
          {
            "t": "A Primer on Memory Consistency and Cache Coherence",
            "a": "Nagarajan, Sorin, Hill e Wood",
            "isbn": "9781681737096",
            "tipo": "livro",
            "livre": true,
            "url": "https://pages.cs.wisc.edu/~markhill/papers/primer2020_2nd_edition.pdf",
            "nota": "2ª ed., 2020. Também em acesso aberto na Springer."
          },
          {
            "t": "Rust Atomics and Locks",
            "a": "Mara Bos",
            "isbn": "9781098119447",
            "tipo": "livro",
            "livre": true,
            "url": "https://marabos.nl/atomics/",
            "nota": "Leitura gratuita no site. O cap. 7 compara x86-64 e ARM64 instrução por instrução."
          },
          {
            "t": "Is Parallel Programming Hard, And, If So, What Can You Do About It?",
            "a": "Paul E. McKenney",
            "tipo": "livro",
            "livre": true,
            "url": "https://mirrors.edge.kernel.org/pub/linux/kernel/people/paulmck/perfbook/perfbook.html",
            "nota": "Revisto a cada poucos meses. O apêndice C (Why Memory Barriers?) explica as barreiras a partir de store buffers e filas de invalidação."
          },
          {
            "t": "Computer Architecture (Fall 2024)",
            "a": "ETH Zürich (Onur Mutlu)",
            "tipo": "aulas",
            "url": "https://safari.ethz.ch/architecture/fall2024/",
            "livre": true,
            "nota": "Aulas gravadas no YouTube. As aulas L20b, L21a e L21b tratam de multiprocessadores, ordem de memória e coerência."
          },
          {
            "t": "6.5900 (6.823) Computer System Architecture",
            "a": "MIT (Daniel Sanchez e Mengjia Yan)",
            "tipo": "aulas",
            "url": "https://csg.csail.mit.edu/6.5900/",
            "livre": true,
            "nota": "Slides e labs públicos. O Lab 3 projeta um protocolo de coerência e o verifica com o Murphi."
          }
        ],
        "passos": [
          {
            "id": "cc-concorrhw-1",
            "t": "Multiprocessadores e memória compartilhada",
            "d": "Como vários núcleos compartilham a memória e a diferença entre coerência, que trata de um endereço, e consistência, que trata da ordem entre endereços.",
            "onde": "ETH Computer Architecture, aula L20b (Multiprocessors); Nagarajan et al., cap. 1–2 e seção 3.3 (Consistency vs. Coherence); McKenney, cap. 3 (Hardware and its Habits)"
          },
          {
            "id": "cc-concorrhw-2",
            "t": "Coerência por snooping: MSI, MESI e MOESI",
            "d": "Invalidação por barramento, os estados de uma linha, as transições causadas por cada leitura e escrita, e por que os estados E e O economizam tráfego.",
            "onde": "Nagarajan et al., cap. 6 e seções 7.1–7.4; ETH Computer Architecture, aula L21b (Cache Coherence); MIT 6.5900, aula L-12 (Cache Coherence); Drepper, seção 3.3.4 (Multi-Processor Support)",
            "fazer": "Lab 6 do ETH Computer Architecture (Multicore and Cache Coherence): estender o simulador para vários núcleos com caches coerentes"
          },
          {
            "id": "cc-concorrhw-3",
            "t": "Coerência por diretório",
            "d": "Diretórios que registram quem guarda cada linha, por que escalam melhor que o snooping e quanto custa mover uma linha entre núcleos e soquetes.",
            "onde": "Nagarajan et al., cap. 8; MIT 6.5900, aula L-13 (Directory-Based Cache Coherence); Hennessy e Patterson, cap. 5, p. 404–412",
            "fazer": "Lab 3 do MIT 6.5900: projetar um protocolo de coerência e verificá-lo com o Murphi"
          },
          {
            "id": "cc-concorrhw-4",
            "t": "Consistência sequencial",
            "d": "O modelo de memória mais simples, como store buffers e execução fora de ordem o violariam, e o que o hardware precisa fazer para mantê-lo.",
            "onde": "Nagarajan et al., cap. 3; ETH Computer Architecture, aula L21a (Memory Ordering); MIT 6.5900, aula L-14 (Memory Consistency); McKenney, apêndice C (Why Memory Barriers?)"
          },
          {
            "id": "cc-concorrhw-5",
            "t": "TSO e o modelo do x86",
            "d": "O store buffer do x86, a única reordenação que ele permite (um load passar à frente de um store anterior) e as instruções que a impedem.",
            "onde": "Nagarajan et al., cap. 4 (Total Store Order and the x86 Memory Model); Bos, cap. 7 (x86-64: Strongly Ordered)",
            "fazer": "Reproduzir o programa de Preshing que flagra a reordenação de store e load num x86 e eliminá-la com mfence",
            "comp": [
              {
                "tipo": "artigo",
                "t": "x86-TSO: A Rigorous and Usable Programmer's Model for x86 Multiprocessors",
                "a": "Sewell, Sarkar, Owens, Zappa Nardelli e Myreen",
                "ano": 2010,
                "url": "https://www.cl.cam.ac.uk/~pes20/weakmemory/cacm.pdf",
                "nota": "Um modelo do x86 com store buffers, preciso o bastante para raciocinar sobre código real e validado contra processadores."
              },
              {
                "tipo": "post",
                "t": "Memory Reordering Caught in the Act",
                "a": "Jeff Preshing",
                "ano": 2012,
                "url": "https://preshing.com/20120515/memory-reordering-caught-in-the-act/",
                "nota": "Um programa curto que mostra a reordenação de store e load acontecendo num processador x86 e como uma barreira a impede."
              }
            ]
          },
          {
            "id": "cc-concorrhw-6",
            "t": "Modelos relaxados: ARM, POWER e RISC-V",
            "d": "Modelos que reordenam quase tudo, barreiras e dependências como meio de impor ordem, atomicidade de escrita e testes de litmus.",
            "onde": "Nagarajan et al., cap. 5 (Relaxed Memory Consistency, com RISC-V e IBM Power na seção 5.6); Bos, cap. 7 (ARM64: Weakly Ordered); McKenney, seção 15.6 (Hardware Specifics)",
            "fazer": "O experimento do cap. 7 de Bos: um contador protegido por spin lock com ordenação Relaxed, que funciona no x86-64 e perde incrementos num ARM64",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Tutorial Introduction to the ARM and POWER Relaxed Memory Models",
                "a": "Maranget, Sarkar e Sewell",
                "ano": 2012,
                "url": "https://www.cl.cam.ac.uk/~pes20/ppc-supplemental/test7.pdf",
                "nota": "Explica com testes de litmus o que ARM e POWER permitem e o que barreiras e dependências garantem."
              }
            ]
          },
          {
            "id": "cc-concorrhw-7",
            "t": "Instruções atômicas e barreiras",
            "d": "O prefixo lock e o compare-and-exchange do x86, load-linked e store-conditional do ARM, as atômicas do ARMv8.1 e os tipos de barreira.",
            "onde": "Bos, cap. 7 (Processor Instructions, Memory Ordering); Nagarajan et al., seção 3.9 (Atomic Operations with SC)",
            "fazer": "Compilar no Compiler Explorer os exemplos do cap. 7 de Bos para x86-64 e ARM64 e comparar as instruções geradas para cada operação"
          },
          {
            "id": "cc-concorrhw-8",
            "t": "Modelos de memória das linguagens",
            "d": "Ordenações relaxed, acquire, release e seq_cst em C11, C++11 e Rust, a relação happens-before, a garantia de consistência sequencial para programas sem condição de corrida e como cada ordenação vira instruções no x86 e no ARM.",
            "onde": "Bos, cap. 2 (Atomics) e 3 (Memory Ordering); Nagarajan et al., seções 5.4 (Sequential Consistency for Data-Race-Free Programs) e 5.9 (High-Level Language Models); McKenney, cap. 15",
            "comp": [
              {
                "tipo": "palestra",
                "t": "C++ atomics, from basic to advanced. What do they really do?",
                "a": "Fedor Pikus",
                "ano": 2017,
                "url": "https://www.youtube.com/watch?v=ZQFzMfHIxng",
                "nota": "Compara o que cada ordenação de memória expressa no código com o que ela de fato faz no hardware."
              }
            ]
          },
          {
            "id": "cc-concorrhw-9",
            "t": "Compartilhamento falso e contenção",
            "d": "Linhas de cache disputadas entre núcleos, compartilhamento verdadeiro e falso, e como medir e evitar a troca constante de dono de uma linha.",
            "onde": "Bos, cap. 7 (Impact on Performance); Drepper, seção 6.4 (Multi-Thread Optimizations); Bakhvalov, cap. 13 (Cache Coherence)",
            "fazer": "O experimento de desempenho do cap. 7 de Bos e o lab false_sharing_1 do perf-ninja"
          },
          {
            "id": "cc-concorrhw-10",
            "t": "Travas e estruturas sem travas sobre o hardware",
            "d": "Spin locks, travas com fila, futex e as primeiras estruturas sem travas, avaliados pelo tráfego de coerência que cada um gera.",
            "onde": "Bos, cap. 4 (Building Our Own Spin Lock), 8 (Operating System Primitives), 9 (Building Our Own Locks) e 10 (Ideas and Inspiration); McKenney, cap. 7 (Locking)",
            "fazer": "Construir o spin lock do cap. 4 e o mutex com futex do cap. 9 de Bos e medir o mutex sob contenção, como na seção Benchmarking do cap. 9",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Algorithms for Scalable Synchronization on Shared-Memory Multiprocessors",
                "a": "Mellor-Crummey e Scott",
                "ano": 1991,
                "url": "https://www.cs.rochester.edu/u/scott/papers/1991_TOCS_synch.pdf",
                "nota": "Apresenta a trava MCS, em que cada thread espera girando na própria linha de cache em vez de disputar uma só."
              }
            ]
          }
        ],
        "base": [
          "https://pages.cs.wisc.edu/~markhill/papers/primer2020_2nd_edition.pdf",
          "https://marabos.nl/atomics/",
          "https://marabos.nl/atomics/hardware.html",
          "https://mirrors.edge.kernel.org/pub/linux/kernel/people/paulmck/perfbook/perfbook.html",
          "https://safari.ethz.ch/architecture/fall2024/doku.php?id=schedule",
          "https://safari.ethz.ch/architecture/fall2024/doku.php?id=labs",
          "https://csg.csail.mit.edu/6.5900/lecnotes.html",
          "https://csg.csail.mit.edu/6.5900/labs.html"
        ]
      },
      {
        "id": "cc-es",
        "titulo": "Dispositivos, E/S e armazenamento",
        "resumo": "Como a CPU conversa com dispositivos e como o SO os expõe: registradores mapeados em memória, interrupções, PCIe, DMA, placas de rede, memória flash, SSDs, NVMe e as interfaces de E/S do Linux. Aprofunda pelo lado do hardware o passo de E/S de Sistemas operacionais.",
        "fontes": [
          {
            "t": "Linux Device Drivers",
            "a": "Corbet, Rubini e Kroah-Hartman",
            "isbn": "9780596005900",
            "tipo": "livro",
            "livre": true,
            "url": "https://lwn.net/Kernel/LDD3/",
            "nota": "3ª ed., 2005. As APIs do kernel mudaram desde então, mas os capítulos sobre portas, memória de E/S, interrupções, PCI e DMA continuam úteis."
          },
          {
            "t": "Linux Kernel Teaching (SO2, Operating Systems 2)",
            "a": "Universidade Politehnica de Bucareste",
            "tipo": "aulas",
            "livre": true,
            "url": "https://linux-kernel-labs.github.io/refs/heads/master/",
            "nota": "Aulas e labs de drivers do kernel, feitos numa máquina virtual com código inicial e exercícios."
          },
          {
            "t": "The Linux Kernel documentation",
            "a": "Comunidade do kernel Linux",
            "tipo": "site",
            "livre": true,
            "url": "https://docs.kernel.org/",
            "nota": "Os guias de PCI, DMA, NAPI, escalonamento de rede e blk-mq descrevem as interfaces atuais."
          },
          {
            "t": "Computer Architecture (Fall 2024)",
            "a": "ETH Zürich (Onur Mutlu)",
            "tipo": "aulas",
            "url": "https://safari.ethz.ch/architecture/fall2024/",
            "livre": true,
            "nota": "Aulas gravadas no YouTube. As aulas L15 e L16 tratam de memória flash e SSDs."
          },
          {
            "t": "Operating Systems: Three Easy Pieces",
            "a": "Remzi e Andrea Arpaci-Dusseau",
            "isbn": "9781985086593",
            "tipo": "livro",
            "livre": true,
            "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
            "nota": "Aqui só o cap. 44 (Flash-based SSDs) e o simulador ssd.py dos exercícios."
          }
        ],
        "passos": [
          {
            "id": "cc-es-1",
            "t": "Registradores de dispositivo e E/S mapeada em memória",
            "d": "Portas de E/S e memória de E/S, registradores de controle e de estado, efeitos colaterais de ler e escrever neles, e as barreiras e mapeamentos sem cache que esse acesso exige.",
            "onde": "LDD3, cap. 9 (Communicating with Hardware); SO2, lab 4 (I/O access and Interrupts)",
            "fazer": "Exercícios do lab 4 do SO2: um driver de teclado que reserva as portas de E/S do controlador e trata a interrupção dele"
          },
          {
            "id": "cc-es-2",
            "t": "Interrupções",
            "d": "Controladores de interrupção e APIC, a tabela de descritores de interrupção do x86, contexto de interrupção e trabalho adiado com softirqs, tasklets e workqueues.",
            "onde": "SO2, aula 4 (Interrupts); LDD3, cap. 10 (Interrupt Handling)",
            "fazer": "Lab 5 do SO2 (Deferred work)"
          },
          {
            "id": "cc-es-3",
            "t": "Barramentos e PCIe",
            "d": "Espaço de configuração, BARs, enumeração de dispositivos, interrupções por mensagem (MSI e MSI-X) e a latência e a largura de banda que o PCIe impõe a cada acesso.",
            "onde": "LDD3, cap. 12 (PCI Drivers); documentação do kernel, How To Write Linux PCI Drivers",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Understanding PCIe performance for end host networking",
                "a": "Neugebauer, Antichi, Zazo, Audzevich, López-Buedo e Moore",
                "ano": 2018,
                "url": "https://www.cl.cam.ac.uk/research/srg/netos/projects/pcie-bench/neugebauer2018understanding.pdf",
                "nota": "Modela e mede o custo das transações PCIe e mostra quando ele limita placas de rede rápidas."
              }
            ]
          },
          {
            "id": "cc-es-4",
            "t": "DMA e IOMMU",
            "d": "Como o dispositivo lê e escreve a memória sem passar pela CPU, endereços de barramento, mapeamentos coerentes e de streaming, a IOMMU e a escrita direta na cache.",
            "onde": "LDD3, cap. 15 (Memory Mapping and DMA); documentação do kernel, Dynamic DMA mapping Guide; Drepper, seção 6.3.5 (Direct Cache Access)"
          },
          {
            "id": "cc-es-5",
            "t": "Placas de rede",
            "d": "Anéis de descritores, recepção por interrupção e por polling (NAPI), várias filas com RSS, offloads e onde a CPU gasta tempo em cada pacote.",
            "onde": "LDD3, cap. 17 (Network Drivers); documentação do kernel, NAPI e Scaling in the Linux Networking Stack; SO2, aula 10 (Networking)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Understanding Host Network Stack Overheads",
                "a": "Cai, Chaudhary, Vuppalapati, Hwang e Agarwal",
                "ano": 2021,
                "url": "https://www.cs.cornell.edu/~ragarwal/pubs/network-stack.pdf",
                "nota": "Mede onde vai o tempo de CPU da pilha de rede do Linux a 100 Gbps e o efeito de cada otimização."
              }
            ]
          },
          {
            "id": "cc-es-6",
            "t": "Memória flash",
            "d": "Células, páginas e blocos, por que a flash não se reescreve no lugar, apagamento por bloco, desgaste e erros, e o que isso faz com a latência.",
            "onde": "OSTEP, seções 44.1–44.4; ETH Computer Architecture, aula L15 (Flash Memory and Solid-State Drives)"
          },
          {
            "id": "cc-es-7",
            "t": "SSDs: FTL, coleta de lixo e amplificação de escrita",
            "d": "A camada de tradução que esconde a flash, o FTL estruturado como log, coleta de lixo, nivelamento de desgaste e o paralelismo interno do SSD.",
            "onde": "OSTEP, seções 44.5–44.10; ETH Computer Architecture, aula L16 (Flash Memory and Solid-State Drives II)",
            "fazer": "Exercícios do simulador ssd.py do cap. 44 do OSTEP",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Unwritten Contract of Solid State Drives",
                "a": "He, Kannan, Arpaci-Dusseau e Arpaci-Dusseau",
                "ano": 2017,
                "url": "https://pages.cs.wisc.edu/~jhe/eurosys17-he.pdf",
                "nota": "Cinco regras que o software precisa seguir para um SSD render bem, e quanto aplicações e sistemas de arquivos reais as violam."
              }
            ]
          },
          {
            "id": "cc-es-8",
            "t": "NVMe e a camada de blocos com várias filas",
            "d": "Filas de submissão e de conclusão por núcleo, profundidade de fila e a camada blk-mq do Linux, que leva esse paralelismo até o SO.",
            "onde": "Documentação do kernel, Multi-Queue Block IO Queueing Mechanism (blk-mq); SO2, lab 7 (Block Device Drivers)",
            "fazer": "Lab 7 do SO2: um disco em RAM registrado na camada de blocos com várias filas",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Linux Block IO: Introducing Multi-queue SSD Access on Multi-core Systems",
                "a": "Bjørling, Axboe, Nellans e Bonnet",
                "ano": 2013,
                "url": "https://kernel.dk/blk-mq.pdf",
                "nota": "O projeto da camada de blocos com várias filas, criada porque a fila única do Linux não acompanhava os SSDs."
              }
            ]
          },
          {
            "id": "cc-es-9",
            "t": "Interfaces de E/S do Linux e desvio do kernel",
            "d": "E/S síncrona, libaio, io_uring e SPDK, quando o custo do kernel por operação passa a importar e o que é preciso para saturar SSDs modernos.",
            "onde": "Axboe, Efficient IO with io_uring; Haas e Leis, seções 2.1–2.4",
            "fazer": "Repetir com fio, no próprio SSD, a medição da seção 2 de Haas e Leis: vazão de leituras aleatórias de 4 KB conforme o número de E/S pendentes, comparando os motores psync, libaio e io_uring",
            "comp": [
              {
                "tipo": "artigo",
                "t": "What Modern NVMe Storage Can Do, And How To Exploit It: High-Performance I/O for High-Performance Storage Engines",
                "a": "Gabriel Haas e Viktor Leis",
                "ano": 2023,
                "url": "https://www.vldb.org/pvldb/vol16/p2090-haas.pdf",
                "nota": "Mede quantas operações por segundo vários SSDs NVMe entregam juntos e o que um sistema precisa para alcançá-las."
              }
            ]
          }
        ],
        "base": [
          "https://linux-kernel-labs.github.io/refs/heads/master/",
          "https://lwn.net/Kernel/LDD3/",
          "https://docs.kernel.org/PCI/pci.html",
          "https://docs.kernel.org/core-api/dma-api-howto.html",
          "https://docs.kernel.org/networking/napi.html",
          "https://docs.kernel.org/networking/scaling.html",
          "https://docs.kernel.org/block/blk-mq.html",
          "https://safari.ethz.ch/architecture/fall2024/doku.php?id=schedule",
          "https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf"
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
            "url": "https://pages.cs.wisc.edu/~remzi/OSTEP/",
            "tipo": "livro"
          },
          {
            "t": "MIT 6.1810 e o livro do xv6",
            "a": "MIT",
            "livre": true,
            "url": "https://pdos.csail.mit.edu/6.1810/",
            "tipo": "aulas"
          },
          {
            "t": "Modern Operating Systems",
            "a": "Tanenbaum e Bos",
            "isbn": "9780133591620",
            "nota": "4ª ed. Visão mais ampla e descritiva que o OSTEP, com estudos de caso de Linux e Windows.",
            "tipo": "livro"
          },
          {
            "t": "Writing an OS in Rust",
            "a": "Philipp Oppermann",
            "tipo": "aulas",
            "url": "https://os.phil-opp.com/",
            "livre": true,
            "nota": "Um kernel pequeno para x86-64 escrito do zero, com cada etapa explicada."
          }
        ],
        "passos": [
          {
            "id": "cc-so-1",
            "t": "Processos e chamadas de sistema",
            "d": "O que é um processo, fork, exec e wait, e como o kernel retoma o controle com execução direta limitada.",
            "onde": "OSTEP, cap. 4–6; livro do xv6, cap. Operating system interfaces e Operating system organization; MIT 6.1810, aulas 1–4",
            "fazer": "Labs util e syscall do 6.1810",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The UNIX Time-Sharing System",
                "a": "Ritchie e Thompson",
                "ano": 1974,
                "url": "https://people.eecs.berkeley.edu/~brewer/cs262/unix.pdf",
                "nota": "Apresenta processos, fork, exec e o sistema de arquivos com a simplicidade que o xv6 copia."
              },
              {
                "tipo": "palestra",
                "t": "The UNIX System: Making Computers More Productive",
                "a": "Bell Labs",
                "ano": 1982,
                "url": "https://www.youtube.com/watch?v=tc4ROCJYbm0",
                "nota": "Filme dos Bell Labs em que Ritchie, Thompson e Kernighan mostram o Unix e os pipes."
              }
            ]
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
            "fazer": "Labs traps e cow do 6.1810",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Working Set Model for Program Behavior",
                "a": "Peter Denning",
                "ano": 1968,
                "url": "https://denninginstitute.com/pjd/PUBS/WSModel_1968.pdf",
                "nota": "A ideia de conjunto de trabalho explica quando a paginação vira thrashing."
              }
            ]
          },
          {
            "id": "cc-so-5",
            "t": "Threads e travas",
            "d": "Threads, condições de corrida, implementação de travas com suporte do hardware e estruturas de dados com travas.",
            "onde": "OSTEP, cap. 26–29; livro do xv6, cap. Locking; MIT 6.1810, aula 12",
            "fazer": "Lab lock do 6.1810",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Solution of a Problem in Concurrent Programming Control",
                "a": "Edsger Dijkstra",
                "ano": 1965,
                "url": "https://web.cs.wpi.edu/~cs502/cisco11/Papers/Dijkstra_ConcurrentProgrammingControl.pdf",
                "nota": "Primeira solução publicada para exclusão mútua, em uma página."
              },
              {
                "tipo": "artigo",
                "t": "How to Make a Multiprocessor Computer That Correctly Executes Multiprocess Programs",
                "a": "Leslie Lamport",
                "ano": 1979,
                "url": "https://lamport.azurewebsites.net/pubs/multi.pdf",
                "nota": "Define consistência sequencial, o modelo de memória que as travas pressupõem."
              }
            ]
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
            "fazer": "Lab net do 6.1810 (driver de rede)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Case for Redundant Arrays of Inexpensive Disks (RAID)",
                "a": "Patterson, Gibson e Katz",
                "ano": 1988,
                "url": "https://www2.eecs.berkeley.edu/Pubs/TechRpts/1987/CSD-87-391.pdf",
                "nota": "O artigo que definiu os níveis de RAID estudados no passo."
              }
            ]
          },
          {
            "id": "cc-so-8",
            "t": "Sistemas de arquivos e recuperação de falhas",
            "d": "Arquivos e diretórios, implementação de um sistema de arquivos, FFS, fsck e journaling, e LFS.",
            "onde": "OSTEP, cap. 39–43; livro do xv6, cap. File system; MIT 6.1810, aulas 17–18",
            "fazer": "Labs fs e mmap do 6.1810",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Fast File System for UNIX",
                "a": "McKusick, Joy, Leffler e Fabry",
                "ano": 1984,
                "url": "https://people.eecs.berkeley.edu/~brewer/cs262/FFS.pdf",
                "nota": "Mostra como posicionar dados no disco mudou o desempenho do sistema de arquivos do Unix."
              },
              {
                "tipo": "artigo",
                "t": "The Design and Implementation of a Log-Structured File System",
                "a": "Rosenblum e Ousterhout",
                "ano": 1992,
                "url": "https://people.eecs.berkeley.edu/~brewer/cs262/LFS.pdf",
                "nota": "Escrever tudo como um log: a alternativa ao FFS que inspirou sistemas de arquivos para SSD."
              }
            ]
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
            "nota": "8ª ed. Livro-texto da Unicamp (MC832). A USP (MAC0352) lista a 6ª ed.",
            "tipo": "livro"
          },
          {
            "t": "CS144 Introduction to Computer Networking",
            "a": "Stanford",
            "livre": true,
            "url": "https://cs144.github.io/",
            "nota": "Checkpoints em C++ em que se constrói um TCP e um roteador IP.",
            "tipo": "aulas"
          },
          {
            "t": "Wireshark Labs e programming assignments",
            "a": "Kurose e Ross",
            "livre": true,
            "url": "https://gaia.cs.umass.edu/kurose_ross/wireshark.php",
            "nota": "Laboratórios dos autores do livro, um por camada.",
            "tipo": "site"
          },
          {
            "t": "Unix Network Programming, Vol. 1",
            "a": "Stevens, Fenner e Rudoff",
            "isbn": "9780131411555",
            "nota": "3ª ed. Bibliografia básica da USP (MAC0352) para sockets.",
            "tipo": "livro"
          }
        ],
        "passos": [
          {
            "id": "cc-redes-1",
            "t": "Visão geral da Internet",
            "d": "Borda e núcleo da rede, comutação de pacotes, atraso, perda e vazão, e o modelo em camadas com encapsulamento.",
            "onde": "Kurose e Ross, 1.1–1.5; Stanford CS144, aulas de introdução e de datagramas e encapsulamento",
            "fazer": "Wireshark Lab Getting Started do Kurose e Ross",
            "comp": [
              {
                "tipo": "artigo",
                "t": "On Distributed Communications: I. Introduction to Distributed Communications Networks",
                "a": "Paul Baran (RAND)",
                "ano": 1964,
                "url": "https://www.rand.org/pubs/research_memoranda/RM3420.html",
                "nota": "A proposta de redes distribuídas com comutação de pacotes que antecede a ARPANET."
              },
              {
                "tipo": "artigo",
                "t": "A Protocol for Packet Network Intercommunication",
                "a": "Cerf e Kahn",
                "ano": 1974,
                "url": "https://www.cs.princeton.edu/courses/archive/fall06/cos561/papers/cerf74.pdf",
                "nota": "O desenho original do TCP para interligar redes diferentes."
              },
              {
                "tipo": "artigo",
                "t": "The Design Philosophy of the DARPA Internet Protocols",
                "a": "David Clark",
                "ano": 1988,
                "url": "http://ccr.sigcomm.org/archive/1995/jan95/ccr-9501-clark.pdf",
                "nota": "Explica as prioridades por trás da arquitetura da Internet e o que ficou de fora."
              }
            ]
          },
          {
            "id": "cc-redes-2",
            "t": "Camada de aplicação",
            "d": "Arquitetura cliente-servidor e P2P, HTTP, e-mail, DNS e redes de distribuição de conteúdo.",
            "onde": "Kurose e Ross, 2.1–2.6",
            "fazer": "Wireshark Labs HTTP e DNS do Kurose e Ross",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Development of the Domain Name System",
                "a": "Mockapetris e Dunlap",
                "ano": 1988,
                "url": "https://www.cs.cornell.edu/people/egs/615/mockapetris.pdf",
                "nota": "Os autores do DNS contam as decisões de projeto e o que aprenderam ao implantá-lo."
              }
            ]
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
            "fazer": "Checkpoint 1 do CS144 (montar o fluxo de bytes a partir de pedaços)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "End-to-End Arguments in System Design",
                "a": "Saltzer, Reed e Clark",
                "ano": 1984,
                "url": "https://web.mit.edu/Saltzer/www/publications/endtoend/endtoend.pdf",
                "nota": "Por que a confiabilidade fica nas pontas e não no núcleo da rede."
              }
            ]
          },
          {
            "id": "cc-redes-5",
            "t": "TCP e controle de congestionamento",
            "d": "Conexão TCP, controle de fluxo, estimativa de RTT, princípios de controle de congestionamento e os algoritmos do TCP.",
            "onde": "Kurose e Ross, 3.5–3.7; Stanford CS144, aulas TCP I, TCP Particulars e as três de congestion control",
            "fazer": "Checkpoints 2 e 3 do CS144 (receptor e emissor TCP) e Wireshark Lab TCP",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Congestion Avoidance and Control",
                "a": "Van Jacobson",
                "ano": 1988,
                "url": "https://ee.lbl.gov/papers/congavoid.pdf",
                "nota": "O artigo que salvou a Internet do colapso por congestionamento e deu origem ao controle do TCP."
              }
            ]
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
            "fazer": "Distance Vector Algorithm e Traceroute Lab dos programming assignments do Kurose e Ross",
            "comp": [
              {
                "tipo": "artigo",
                "t": "OpenFlow: Enabling Innovation in Campus Networks",
                "a": "McKeown e outros",
                "ano": 2008,
                "url": "http://ccr.sigcomm.org/online/files/p69-v38n2n-mckeown.pdf",
                "nota": "Separa o plano de controle do plano de dados, a base das redes definidas por software."
              },
              {
                "tipo": "post",
                "t": "More details about the October 4 outage",
                "a": "Engineering at Meta",
                "ano": 2021,
                "url": "https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/",
                "nota": "Um erro de configuração no backbone retirou as rotas BGP e derrubou o Facebook inteiro."
              }
            ]
          },
          {
            "id": "cc-redes-8",
            "t": "Camada de enlace e redes sem fio",
            "d": "Detecção de erros, acesso múltiplo, Ethernet, ARP, switches e VLANs, e o funcionamento das redes Wi-Fi e celulares.",
            "onde": "Kurose e Ross, 6.1–6.4, 6.7 e 7.1–7.4",
            "fazer": "Checkpoint 5 do CS144 (interface de rede com ARP) e Wireshark Labs Ethernet and ARP e 802.11 WiFi",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Ethernet: Distributed Packet Switching for Local Computer Networks",
                "a": "Metcalfe e Boggs",
                "ano": 1976,
                "url": "https://www.cl.cam.ac.uk/teaching/0708/DigiCommI/metcalfe1976ethernet.pdf",
                "nota": "O artigo original da Ethernet, com a detecção de colisão e o acesso múltiplo vistos no passo."
              }
            ]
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
            "nota": "3ª ed. A USP (MAC0414) usa. Aulas do próprio Sipser grátis no MIT 18.404J.",
            "tipo": "livro"
          },
          {
            "t": "Theory of Computation",
            "a": "Jim Hefferon",
            "livre": true,
            "url": "https://hefferon.net/computation/",
            "tipo": "livro"
          },
          {
            "t": "Gödel, Escher, Bach: An Eternal Golden Braid",
            "a": "Douglas Hofstadter",
            "isbn": "9780465026562",
            "nota": "Leitura paralela, não técnica, sobre autorreferência, sistemas formais e computabilidade.",
            "tipo": "livro"
          },
          {
            "t": "Computer Science: Algorithms, Theory, and Machines",
            "a": "Sedgewick e Wayne (Princeton, Coursera)",
            "tipo": "aulas",
            "url": "https://www.coursera.org/learn/cs-algorithms-theory-machines",
            "livre": true,
            "nota": "Uma visão mais aplicada de máquinas de Turing, universalidade e intratabilidade."
          }
        ],
        "passos": [
          {
            "id": "cc-teoria-1",
            "t": "Linguagens regulares",
            "d": "Autômatos finitos determinísticos e não determinísticos, expressões regulares, a equivalência entre eles e o lema do bombeamento.",
            "onde": "Sipser, 1.1–1.4; MIT 18.404J, aulas 1–3; Hefferon, parte Automata",
            "fazer": "Exercícios e problemas do cap. 1 de Sipser",
            "comp": [
              {
                "tipo": "prática",
                "t": "Regex Crossword",
                "a": "Regex Crossword",
                "url": "https://regexcrossword.com/",
                "nota": "Quebra-cabeças que treinam ler expressões regulares como descrições de linguagens."
              }
            ]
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
            "onde": "Sipser, 3.1–3.3; MIT 18.404J, aulas 5–6; Hefferon, parte Mechanical Computation",
            "comp": [
              {
                "tipo": "artigo",
                "t": "On Computable Numbers, with an Application to the Entscheidungsproblem",
                "a": "Alan Turing",
                "ano": 1936,
                "url": "https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf",
                "nota": "Onde a máquina de Turing e a máquina universal são definidas."
              }
            ]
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
            "fazer": "Exercícios e problemas do cap. 7 de Sipser",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Complexity of Theorem-Proving Procedures",
                "a": "Stephen Cook",
                "ano": 1971,
                "url": "https://www.cs.toronto.edu/~sacook/homepage/1971.pdf",
                "nota": "O artigo que provou que SAT é NP-completo, base do teorema de Cook-Levin."
              }
            ]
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
            "url": "https://craftinginterpreters.com",
            "tipo": "livro"
          },
          {
            "t": "Engineering a Compiler",
            "a": "Cooper e Torczon",
            "isbn": "9780128154120",
            "nota": "3ª ed. A Unicamp (MC921) cita a 2ª.",
            "tipo": "livro"
          },
          {
            "t": "Compilers: Principles, Techniques, and Tools",
            "a": "Aho, Lam, Sethi e Ullman",
            "isbn": "9780321486813",
            "nota": "2ª ed. O livro do dragão, referência clássica para análise léxica, sintática e otimização.",
            "tipo": "livro"
          }
        ],
        "passos": [
          {
            "id": "cc-compiladores-1",
            "t": "Estrutura de um compilador",
            "d": "As fases de um compilador e de um interpretador, e a linguagem Lox usada no resto do percurso.",
            "onde": "Cooper e Torczon, cap. 1; Nystrom, cap. 1–3",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Growing a Language",
                "a": "Guy Steele",
                "ano": 1998,
                "url": "https://www.youtube.com/watch?v=_ahvzDzKdB0",
                "nota": "Uma palestra sobre projeto de linguagens que demonstra a própria tese na forma."
              }
            ]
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
            "onde": "Cooper e Torczon, cap. 5; Nystrom, cap. 11",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Fundamental Concepts in Programming Languages",
                "a": "Christopher Strachey",
                "ano": 1967,
                "url": "https://www.cs.cmu.edu/~crary/819-f09/Strachey67.pdf",
                "nota": "Introduz l-values, r-values e os tipos de polimorfismo usados até hoje."
              },
              {
                "tipo": "artigo",
                "t": "A Theory of Type Polymorphism in Programming",
                "a": "Robin Milner",
                "ano": 1978,
                "url": "https://homepages.inf.ed.ac.uk/wadler/papers/papers-we-love/milner-type-polymorphism.pdf",
                "nota": "A inferência de tipos de Hindley-Milner, um passo além da análise semântica do Lox."
              }
            ]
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
            "nota": "7ª ed.",
            "tipo": "livro"
          },
          {
            "t": "CMU 15-445",
            "a": "Carnegie Mellon",
            "livre": true,
            "url": "https://15445.courses.cs.cmu.edu/",
            "nota": "Aulas gravadas.",
            "tipo": "aulas"
          },
          {
            "t": "Designing Data-Intensive Applications",
            "a": "Kleppmann e Riccomini",
            "url": "https://dataintensive.net/",
            "nota": "2ª ed. Os capítulos de armazenamento e de transações complementam os passos 4 a 8.",
            "tipo": "site"
          }
        ],
        "passos": [
          {
            "id": "cc-bd-1",
            "t": "Modelo relacional e álgebra relacional",
            "d": "Relações, esquemas, chaves e os operadores da álgebra relacional.",
            "onde": "Silberschatz, cap. 1–2; CMU 15-445, aula 1",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Relational Model of Data for Large Shared Data Banks",
                "a": "Edgar Codd",
                "ano": 1970,
                "url": "https://www.seas.upenn.edu/~zives/03f/cis550/codd.pdf",
                "nota": "O artigo que criou o modelo relacional, com a motivação da independência de dados."
              }
            ]
          },
          {
            "id": "cc-bd-2",
            "t": "SQL",
            "d": "Consultas, junções, agregação, subconsultas, visões, restrições de integridade, funções, gatilhos e consultas recursivas.",
            "onde": "Silberschatz, cap. 3–5; CMU 15-445, aula 2",
            "fazer": "Homework 1 (SQL) do 15-445",
            "comp": [
              {
                "tipo": "prática",
                "t": "PostgreSQL Exercises",
                "a": "Alisdair Owens",
                "url": "https://pgexercises.com/",
                "nota": "Exercícios de SQL sobre um único esquema, das consultas simples às recursivas."
              }
            ]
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
            "fazer": "Project 2 (Database Index) e Homework 3 do 15-445",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Organization and Maintenance of Large Ordered Indices",
                "a": "Bayer e McCreight",
                "ano": 1972,
                "url": "https://infolab.usc.edu/csci585/Spring2010/den_ar/indexing.pdf",
                "nota": "Onde a árvore B foi apresentada."
              },
              {
                "tipo": "artigo",
                "t": "The Log-Structured Merge-Tree (LSM-Tree)",
                "a": "O'Neil, Cheng, Gawlick e O'Neil",
                "ano": 1996,
                "url": "https://www.cs.umb.edu/~poneil/lsmtree.pdf",
                "nota": "A alternativa à árvore B para cargas com muita escrita, usada em RocksDB e Cassandra."
              },
              {
                "tipo": "prática",
                "t": "Use The Index, Luke!",
                "a": "Markus Winand",
                "url": "https://use-the-index-luke.com/",
                "nota": "Guia prático de como índices B-tree afetam cada consulta SQL."
              }
            ]
          },
          {
            "id": "cc-bd-6",
            "t": "Processamento e otimização de consultas",
            "d": "Ordenação, algoritmos de junção, modelos de execução e escolha de planos por custo.",
            "onde": "Silberschatz, cap. 15–16; CMU 15-445, aulas 11–17",
            "fazer": "Project 3 (Query Execution) e Homework 4 do 15-445",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Access Path Selection in a Relational Database Management System",
                "a": "Selinger e outros",
                "ano": 1979,
                "url": "https://courses.cs.duke.edu/compsci516/cps216/spring03/papers/selinger-etal-1979.pdf",
                "nota": "O otimizador do System R, que definiu a escolha de planos por custo."
              }
            ]
          },
          {
            "id": "cc-bd-7",
            "t": "Transações e controle de concorrência",
            "d": "Propriedades ACID, serializabilidade, travamento em duas fases, ordenação por timestamp e MVCC.",
            "onde": "Silberschatz, cap. 17–18; CMU 15-445, aulas 18–21",
            "fazer": "Project 4 (Concurrency Control) e Homework 5 do 15-445",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Critique of ANSI SQL Isolation Levels",
                "a": "Berenson e outros",
                "ano": 1995,
                "url": "https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/tr-95-51.pdf",
                "nota": "Mostra que os níveis de isolamento do padrão SQL são ambíguos e define o snapshot isolation."
              },
              {
                "tipo": "palestra",
                "t": "Transactions: Myths, Surprises and Opportunities",
                "a": "Martin Kleppmann",
                "ano": 2015,
                "url": "https://www.youtube.com/watch?v=5ZjhNTM8XU8",
                "nota": "O que ACID e os níveis de isolamento garantem de fato nos bancos que usamos."
              }
            ]
          },
          {
            "id": "cc-bd-8",
            "t": "Recuperação",
            "d": "Logging, checkpoints e o algoritmo ARIES.",
            "onde": "Silberschatz, 19.1–19.9; CMU 15-445, aulas 22–23",
            "fazer": "Homework 6 (Recovery) do 15-445",
            "comp": [
              {
                "tipo": "artigo",
                "t": "ARIES: A Transaction Recovery Method Supporting Fine-Granularity Locking and Partial Rollbacks Using Write-Ahead Logging",
                "a": "Mohan e outros",
                "ano": 1992,
                "url": "https://cs.stanford.edu/people/chrismre/cs345/rl/aries.pdf",
                "nota": "O texto original do algoritmo de recuperação estudado no passo, com todos os detalhes."
              }
            ]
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
            "nota": "4ª ed. Cópia digital gratuita.",
            "tipo": "livro"
          },
          {
            "t": "Designing Data-Intensive Applications",
            "a": "Kleppmann e Riccomini",
            "isbn": "9781098119065",
            "nota": "2ª ed.",
            "tipo": "livro"
          },
          {
            "t": "MIT 6.5840",
            "a": "MIT",
            "livre": true,
            "url": "https://pdos.csail.mit.edu/6.824/",
            "nota": "Laboratórios públicos.",
            "tipo": "aulas"
          }
        ],
        "passos": [
          {
            "id": "cc-distribuidos-1",
            "t": "Modelo de sistema, RPC e threads",
            "d": "O que torna um sistema distribuído difícil, comunicação por RPC e o uso de threads para lidar com concorrência e espera.",
            "onde": "MIT 6.5840, aulas 1–2; van Steen e Tanenbaum, cap. 1 (Introduction) e capítulo Communication",
            "fazer": "Lab 1 (MapReduce) do 6.5840",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Implementing Remote Procedure Calls",
                "a": "Birrell e Nelson",
                "ano": 1984,
                "url": "https://www.cs.princeton.edu/courses/archive/fall03/cs518/papers/rpc.pdf",
                "nota": "O desenho de RPC que serviu de modelo para quase todos os sistemas posteriores."
              }
            ]
          },
          {
            "id": "cc-distribuidos-2",
            "t": "Tempo e coordenação",
            "d": "Sincronização de relógios, relógios lógicos e vetoriais, exclusão mútua distribuída e eleição de líder.",
            "onde": "van Steen e Tanenbaum, capítulo Coordination",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Time, Clocks, and the Ordering of Events in a Distributed System",
                "a": "Leslie Lamport",
                "ano": 1978,
                "url": "https://lamport.azurewebsites.net/pubs/time-clocks.pdf",
                "nota": "Define a relação aconteceu-antes e os relógios lógicos do passo."
              },
              {
                "tipo": "artigo",
                "t": "Distributed Snapshots: Determining Global States of Distributed Systems",
                "a": "Chandy e Lamport",
                "ano": 1985,
                "url": "https://lamport.azurewebsites.net/pubs/chandy.pdf",
                "nota": "Como capturar um estado global consistente sem parar o sistema."
              }
            ]
          },
          {
            "id": "cc-distribuidos-3",
            "t": "Replicação e tolerância a falhas",
            "d": "Modelos de falha, replicação primário-backup e um sistema de arquivos distribuído real.",
            "onde": "MIT 6.5840, aula 3 (GFS); van Steen e Tanenbaum, capítulo sobre tolerância a falhas",
            "fazer": "Lab 2 (Key/Value server) do 6.5840",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Implementing Fault-Tolerant Services Using the State Machine Approach: A Tutorial",
                "a": "Fred Schneider",
                "ano": 1990,
                "url": "https://www.cs.cornell.edu/fbs/publications/SMSurvey.pdf",
                "nota": "Explica a replicação de máquinas de estado, a ideia por trás de Raft e Paxos."
              },
              {
                "tipo": "prática",
                "t": "Gossip Glomers",
                "a": "Fly.io e Kyle Kingsbury",
                "url": "https://fly.io/dist-sys/",
                "nota": "Desafios de broadcast, contadores e logs replicados testados com o Maelstrom, que injeta partições e falhas."
              }
            ]
          },
          {
            "id": "cc-distribuidos-4",
            "t": "Consenso",
            "d": "Paxos e Raft: eleição, replicação do log, persistência e snapshots.",
            "onde": "MIT 6.5840, aulas 4, 6 e 7",
            "fazer": "Lab 3 (Raft) do 6.5840",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Impossibility of Distributed Consensus with One Faulty Process",
                "a": "Fischer, Lynch e Paterson",
                "ano": 1985,
                "url": "https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf",
                "nota": "O resultado FLP: sem hipóteses de tempo, consenso não é garantido com uma única falha."
              },
              {
                "tipo": "artigo",
                "t": "Paxos Made Simple",
                "a": "Leslie Lamport",
                "ano": 2001,
                "url": "https://lamport.azurewebsites.net/pubs/paxos-simple.pdf",
                "nota": "O Paxos explicado em linguagem direta pelo próprio autor, bom para comparar com o Raft."
              }
            ]
          },
          {
            "id": "cc-distribuidos-5",
            "t": "Consistência",
            "d": "Linearizabilidade e modelos mais fracos, e como o ZooKeeper e a replicação em cadeia os oferecem.",
            "onde": "MIT 6.5840, aulas 8–9 e 13; van Steen e Tanenbaum, capítulo sobre consistência e replicação; Kleppmann e Riccomini, capítulo sobre consistência e consenso",
            "fazer": "Lab 4 (KV Raft) do 6.5840",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Linearizability: A Correctness Condition for Concurrent Objects",
                "a": "Herlihy e Wing",
                "ano": 1990,
                "url": "https://cs.brown.edu/~mph/HerlihyW90/p463-herlihy.pdf",
                "nota": "A definição formal do modelo de consistência mais forte visto no passo."
              }
            ]
          },
          {
            "id": "cc-distribuidos-6",
            "t": "Particionamento",
            "d": "Dividir dados entre grupos de réplicas e mover partições sem perder consistência.",
            "onde": "Kleppmann e Riccomini, capítulo sobre particionamento (sharding)",
            "fazer": "Lab 5 (Sharded KV) do 6.5840",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Consistent Hashing and Random Trees: Distributed Caching Protocols for Relieving Hot Spots on the World Wide Web",
                "a": "Karger e outros",
                "ano": 1997,
                "url": "https://people.csail.mit.edu/karger/Papers/web.pdf",
                "nota": "Origem do hashing consistente, usado para particionar dados com pouca movimentação."
              }
            ]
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
            "onde": "MIT 6.5840, aulas 19–21",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Byzantine Generals Problem",
                "a": "Lamport, Shostak e Pease",
                "ano": 1982,
                "url": "https://lamport.azurewebsites.net/pubs/byz.pdf",
                "nota": "Define o problema bizantino e mostra por que são precisos 3f+1 nós."
              }
            ]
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
            "url": "https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/",
            "tipo": "aulas"
          },
          {
            "t": "Security Engineering",
            "a": "Ross Anderson",
            "isbn": "9781119642787",
            "url": "https://www.cl.cam.ac.uk/archive/rja14/book.html",
            "nota": "3ª ed. Capítulos no site do autor.",
            "tipo": "livro"
          }
        ],
        "passos": [
          {
            "id": "cc-seguranca-1",
            "t": "Modelos de ameaça",
            "d": "Política, modelo de ameaça e mecanismo, e quem são os adversários reais.",
            "onde": "MIT 6.858, aula 1; Anderson, cap. 1–2",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Why Do Keynote Speakers Keep Suggesting That Improving Security Is Possible?",
                "a": "James Mickens",
                "ano": 2018,
                "url": "https://www.youtube.com/watch?v=ajGX7odA87k",
                "nota": "Uma palestra bem-humorada sobre modelos de ameaça mal pensados em sistemas reais."
              },
              {
                "tipo": "artigo",
                "t": "Reflections on Trusting Trust",
                "a": "Ken Thompson",
                "ano": 1984,
                "url": "https://www.cs.cmu.edu/~rdriley/487/papers/Thompson_1984_ReflectionsonTrustingTrust.pdf",
                "nota": "Um compilador que se reproduz com uma porta dos fundos mostra até onde vai a base de confiança de um sistema."
              }
            ]
          },
          {
            "id": "cc-seguranca-2",
            "t": "Ataques à memória",
            "d": "Sequestro do controle de fluxo por estouro de buffer e as defesas: canários, ASLR e páginas não executáveis.",
            "onde": "MIT 6.858, aulas 2–3",
            "fazer": "Lab 1 (Buffer Overflows) do 6.858",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Smashing the Stack for Fun and Profit",
                "a": "Aleph One",
                "ano": 1996,
                "url": "https://phrack.org/issues/49/smashing-the-stack-for-fun-and-profit.html",
                "nota": "O tutorial clássico de estouro de pilha, útil antes do Lab 1 do 6.858."
              },
              {
                "tipo": "post",
                "t": "Incident report on memory leak caused by Cloudflare parser bug",
                "a": "Cloudflare",
                "ano": 2017,
                "url": "https://blog.cloudflare.com/incident-report-on-memory-leak-caused-by-cloudflare-parser-bug/",
                "nota": "Um erro de limite em um parser vazou memória de clientes por meses, o Cloudbleed."
              },
              {
                "tipo": "prática",
                "t": "pwn.college",
                "a": "Arizona State University",
                "url": "https://pwn.college/",
                "nota": "Desafios guiados de exploração de binários, do shellcode ao kernel."
              }
            ]
          },
          {
            "id": "cc-seguranca-3",
            "t": "Isolamento e controle de acesso",
            "d": "Separação de privilégios, capacidades e sandbox de código nativo.",
            "onde": "MIT 6.858, aulas 4, 6 e 7; Anderson, cap. 6 (Access Control)",
            "fazer": "Lab 2 (Privilege Separation) do 6.858",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Protection of Information in Computer Systems",
                "a": "Saltzer e Schroeder",
                "ano": 1975,
                "url": "https://www.cs.virginia.edu/~evans/cs551/saltzer/",
                "nota": "Os princípios de projeto seguro, como menor privilégio, que o passo aplica."
              }
            ]
          },
          {
            "id": "cc-seguranca-4",
            "t": "Segurança na web",
            "d": "O modelo de segurança do navegador, mesma origem, XSS, CSRF e injeção.",
            "onde": "MIT 6.858, aulas 8, 9 e 11",
            "fazer": "Labs 5 (Browser Security) e 6 (JavaScript Sandboxing) do 6.858",
            "comp": [
              {
                "tipo": "prática",
                "t": "Web Security Academy",
                "a": "PortSwigger",
                "url": "https://portswigger.net/web-security",
                "nota": "Laboratórios gratuitos de XSS, CSRF e injeção com explicações de cada ataque."
              }
            ]
          },
          {
            "id": "cc-seguranca-5",
            "t": "Análise de programas para achar falhas",
            "d": "Execução simbólica para encontrar entradas que violam propriedades de segurança.",
            "onde": "MIT 6.858, aula 10",
            "fazer": "Lab 3 (Symbolic Execution) do 6.858",
            "comp": [
              {
                "tipo": "palestra",
                "t": "The Science of Insecurity",
                "a": "Meredith Patterson e Sergey Bratus",
                "ano": 2011,
                "url": "https://media.ccc.de/v/28c3-4763-en-the_science_of_insecurity",
                "nota": "Liga falhas de segurança a parsers de entrada mal especificados, a ideia do LangSec."
              }
            ]
          },
          {
            "id": "cc-seguranca-6",
            "t": "Criptografia e protocolos",
            "d": "Primitivas criptográficas e como montar protocolos com elas, até SSL e HTTPS.",
            "onde": "MIT 6.858, aulas 13–14; Anderson, cap. 4–5",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Communication Theory of Secrecy Systems",
                "a": "Claude Shannon",
                "ano": 1949,
                "url": "https://pages.cs.wisc.edu/~rist/642-spring-2014/shannon-secrecy.pdf",
                "nota": "A base teórica da criptografia moderna, com a prova de sigilo perfeito do one-time pad."
              },
              {
                "tipo": "artigo",
                "t": "New Directions in Cryptography",
                "a": "Diffie e Hellman",
                "ano": 1976,
                "url": "https://ee.stanford.edu/~hellman/publications/24.pdf",
                "nota": "Introduz a criptografia de chave pública e a troca de chaves que leva seus nomes."
              },
              {
                "tipo": "prática",
                "t": "Cryptopals",
                "a": "Cryptopals",
                "url": "https://cryptopals.com/",
                "nota": "Desafios em que você quebra criptografia mal usada, o melhor jeito de aprender a usá-la bem."
              }
            ]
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
            "nota": "4ª ed. Aulas do MIT 6.034 grátis no OCW.",
            "tipo": "livro"
          },
          {
            "t": "An Introduction to Statistical Learning with Python",
            "a": "James, Witten, Hastie, Tibshirani e Taylor",
            "isbn": "9783031387463",
            "livre": true,
            "url": "https://www.statlearning.com",
            "tipo": "livro"
          },
          {
            "t": "Reinforcement Learning (UCL)",
            "a": "David Silver",
            "tipo": "aulas",
            "url": "https://www.davidsilver.uk/teaching/",
            "livre": true,
            "nota": "Aulas gravadas que aprofundam MDPs e Q-learning além do CS188."
          },
          {
            "t": "Neural Networks",
            "a": "3Blue1Brown",
            "tipo": "aulas",
            "url": "https://www.3blue1brown.com/topics/neural-networks",
            "livre": true,
            "nota": "Vídeos com animações que explicam redes neurais e o gradiente sem pular a matemática."
          }
        ],
        "passos": [
          {
            "id": "cc-ia-1",
            "t": "Agentes e busca",
            "d": "Agentes racionais, busca sem informação e busca A* com heurísticas.",
            "onde": "Russell e Norvig, cap. 2–3; Berkeley CS188, aulas 1–3",
            "fazer": "Project 1 (Search) do CS188",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Computing Machinery and Intelligence",
                "a": "Alan Turing",
                "ano": 1950,
                "url": "https://courses.cs.umbc.edu/471/papers/turing.pdf",
                "nota": "Propõe o jogo da imitação e responde objeções que ainda aparecem hoje."
              }
            ]
          },
          {
            "id": "cc-ia-2",
            "t": "Restrições e jogos",
            "d": "Problemas de satisfação de restrições, minimax, poda alfa-beta e expectimax.",
            "onde": "Russell e Norvig, cap. 5–6; Berkeley CS188, aulas 4–7",
            "fazer": "Project 2 (Multiagent Search) do CS188",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Mastering the Game of Go with Deep Neural Networks and Tree Search",
                "a": "Silver e outros (DeepMind)",
                "ano": 2016,
                "url": "https://storage.googleapis.com/deepmind-media/alphago/AlphaGoNaturePaper.pdf",
                "nota": "Busca em árvore de jogos combinada com redes neurais, o AlphaGo."
              }
            ]
          },
          {
            "id": "cc-ia-3",
            "t": "Decisões sequenciais e aprendizado por reforço",
            "d": "Processos de decisão de Markov, iteração de valor e de política, e Q-learning.",
            "onde": "Russell e Norvig, cap. 17 e 22; Berkeley CS188, aulas 8–11",
            "fazer": "Project 3 (Reinforcement Learning) do CS188",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Playing Atari with Deep Reinforcement Learning",
                "a": "Mnih e outros (DeepMind)",
                "ano": 2013,
                "url": "https://arxiv.org/abs/1312.5602",
                "nota": "Q-learning com uma rede neural no lugar da tabela, aprendendo jogos a partir dos pixels."
              }
            ]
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
            "fazer": "Labs dos cap. 5 e 6 de James et al.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Theory of the Learnable",
                "a": "Leslie Valiant",
                "ano": 1984,
                "url": "https://web.mit.edu/6.435/www/Valiant84.pdf",
                "nota": "Define o aprendizado PAC, a pergunta formal de quando generalizar é possível."
              }
            ]
          },
          {
            "id": "cc-ia-8",
            "t": "Árvores, SVM e redes neurais",
            "d": "Árvores de decisão e ensembles, máquinas de vetores de suporte, perceptron e redes neurais.",
            "onde": "James et al., cap. 8–10; Russell e Norvig, cap. 21; Berkeley CS188, aulas 21–23",
            "fazer": "Project 5 (Machine Learning) do CS188",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain",
                "a": "Frank Rosenblatt",
                "ano": 1958,
                "url": "https://homepages.math.uic.edu/~lreyzin/papers/rosenblatt58.pdf",
                "nota": "O artigo original do perceptron visto no passo."
              },
              {
                "tipo": "artigo",
                "t": "Learning Representations by Back-propagating Errors",
                "a": "Rumelhart, Hinton e Williams",
                "ano": 1986,
                "url": "https://www.cs.utoronto.ca/~hinton/absps/naturebp.pdf",
                "nota": "A carta de quatro páginas que popularizou a retropropagação."
              },
              {
                "tipo": "prática",
                "t": "TensorFlow Playground",
                "a": "Google",
                "url": "https://playground.tensorflow.org/",
                "nota": "Treina uma rede pequena no navegador e mostra o efeito de cada camada e hiperparâmetro."
              },
              {
                "tipo": "post",
                "t": "The Bitter Lesson",
                "a": "Rich Sutton",
                "ano": 2019,
                "url": "http://www.incompleteideas.net/IncIdeas/BitterLesson.html",
                "nota": "Texto curto sobre por que métodos gerais que escalam com computação venceram o conhecimento codificado à mão."
              }
            ]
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
            "url": "https://avigad.github.io/lamr/",
            "tipo": "texto"
          },
          {
            "t": "Theorem Proving in Lean 4",
            "a": "Avigad e outros",
            "livre": true,
            "url": "https://lean-lang.org/theorem_proving_in_lean4/",
            "tipo": "texto"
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
            "onde": "Avigad, Heule e Nawrocki, cap. 6–8; CMU 15-311, aulas de Basic SAT Techniques até Proof Systems for Propositional Logic",
            "comp": [
              {
                "tipo": "prática",
                "t": "The Incredible Proof Machine",
                "a": "Joachim Breitner",
                "url": "https://incredible.pm/",
                "nota": "Monta provas de dedução natural ligando blocos, o que torna as regras visíveis."
              }
            ]
          },
          {
            "id": "cc-logica-4",
            "t": "Lean como assistente de provas",
            "d": "Proposições como tipos, quantificadores, igualdade e o modo de táticas.",
            "onde": "Avigad, Heule e Nawrocki, cap. 9; Theorem Proving in Lean 4, cap. 3–5; CMU 15-311, aulas Lean as a Proof Assistant I e II",
            "fazer": "Exercícios dos cap. 3 e 4 de Theorem Proving in Lean 4",
            "comp": [
              {
                "tipo": "prática",
                "t": "Natural Number Game",
                "a": "Kevin Buzzard e Mohammad Pedramfar",
                "url": "https://adam.math.hhu.de/#/g/leanprover-community/nng4",
                "nota": "Prova as propriedades da adição e da multiplicação em Lean 4, um tático por vez."
              },
              {
                "tipo": "palestra",
                "t": "Propositions as Types",
                "a": "Philip Wadler",
                "ano": 2015,
                "url": "https://www.youtube.com/watch?v=IOiZatlZtGU",
                "nota": "A correspondência entre provas e programas que faz o Lean funcionar."
              }
            ]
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
            "onde": "Huth e Ryan, Logic in Computer Science, cap. 4 (Program verification); programa de MAC0239 (USP)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Assigning Meanings to Programs",
                "a": "Robert Floyd",
                "ano": 1967,
                "url": "https://people.eecs.berkeley.edu/~necula/Papers/FloydMeaning.pdf",
                "nota": "Introduz as asserções em fluxogramas que deram origem à verificação de programas."
              },
              {
                "tipo": "artigo",
                "t": "An Axiomatic Basis for Computer Programming",
                "a": "Tony Hoare",
                "ano": 1969,
                "url": "https://www.cs.cmu.edu/~crary/819-f09/Hoare69.pdf",
                "nota": "O artigo que criou a lógica de Hoare estudada no passo."
              }
            ]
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
            "url": "https://cs184.eecs.berkeley.edu",
            "tipo": "aulas"
          },
          {
            "t": "15-362 Computer Graphics",
            "a": "Carnegie Mellon",
            "tipo": "livro"
          },
          {
            "t": "6.837 Computer Graphics",
            "a": "MIT OCW",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/6-837-computer-graphics-fall-2012/",
            "livre": true,
            "nota": "Outro curso completo de computação gráfica, útil para rever um tema com outra abordagem."
          },
          {
            "t": "Essence of Linear Algebra",
            "a": "3Blue1Brown",
            "tipo": "aulas",
            "url": "https://www.3blue1brown.com/topics/linear-algebra",
            "livre": true,
            "nota": "Mostra matrizes como transformações do espaço, a intuição que o passo exige."
          },
          {
            "t": "The Nature of Code",
            "a": "Daniel Shiffman",
            "tipo": "aulas",
            "url": "https://natureofcode.com/",
            "livre": true,
            "nota": "Simulação de forças, partículas e molas com código simples."
          }
        ],
        "passos": [
          {
            "id": "cc-grafica-1",
            "t": "Rasterização e amostragem",
            "d": "Desenhar triângulos em pixels, aliasing e antialiasing por supersampling.",
            "onde": "Berkeley CS184, aulas 2–3",
            "fazer": "Homework 1 do CS184 (rasterizador), partes de triângulos e supersampling",
            "comp": [
              {
                "tipo": "prática",
                "t": "Tiny Renderer",
                "a": "Dmitry Sokolov",
                "url": "https://github.com/ssloy/tinyrenderer/wiki",
                "nota": "Escreve um rasterizador simples sem bibliotecas, do desenho de linhas ao z-buffer."
              }
            ]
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
            "fazer": "Homework 1 do CS184, partes de textura",
            "comp": [
              {
                "tipo": "prática",
                "t": "Learn OpenGL",
                "a": "Joey de Vries",
                "url": "https://learnopengl.com/",
                "nota": "Leva texturas, z-buffer e iluminação para uma API de GPU real."
              }
            ]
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
            "fazer": "Homework 3 do CS184, partes de geração de raios e BVH",
            "comp": [
              {
                "tipo": "prática",
                "t": "Ray Tracing in One Weekend",
                "a": "Peter Shirley, Trevor David Black e Steve Hollasch",
                "url": "https://raytracing.github.io/",
                "nota": "Série curta que constrói um ray tracer completo, até iluminação global."
              }
            ]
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
            "nota": "3ª ed. Bibliografia da Unicamp (MC602 e MC613). Há uma versão do livro em VHDL.",
            "tipo": "livro"
          },
          {
            "t": "6.004 Computation Structures",
            "a": "MIT OCW",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/",
            "livre": true,
            "nota": "Vai de transistores e máquinas de estados até um processador com pipeline."
          },
          {
            "t": "Build an 8-bit computer",
            "a": "Ben Eater",
            "tipo": "aulas",
            "url": "https://eater.net/8bit",
            "livre": true,
            "nota": "Vídeos que montam em protoboard um computador com via de dados e controle separados."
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
            "onde": "Brown e Vranesic, cap. 4",
            "comp": [
              {
                "tipo": "prática",
                "t": "HDLBits",
                "a": "01xz.net",
                "url": "https://hdlbits.01xz.net/wiki/Main_Page",
                "nota": "Exercícios curtos de Verilog corrigidos por simulação, de portas a máquinas de estados."
              }
            ]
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
            "onde": "Brown e Vranesic, cap. 8, 10 e 11 e apêndice B (Implementation Technology)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Cramming More Components onto Integrated Circuits",
                "a": "Gordon Moore",
                "ano": 1965,
                "url": "https://hasler.ece.gatech.edu/Published_papers/Technology_overview/gordon_moore_1965_article.pdf",
                "nota": "A previsão de que a densidade dos circuitos integrados cresceria de forma exponencial, o que tornou as FPGAs viáveis."
              }
            ]
          }
        ],
        "base": [
          "https://highered.mheducation.com/sites/0073380547/information_center_view0/table_of_contents.html",
          "https://www.ic.unicamp.br/historico-ic/graduacao/plano-desenvolvimento-disciplinas/2s2022/MC602A.pdf",
          "https://ic.unicamp.br/historico-ic/graduacao/plano-desenvolvimento-disciplinas/1s2024/MC613A.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2024/disciplinas/mc.html",
          "https://openlibrary.org/isbn/9780073380544"
        ]
      },
      {
        "id": "cc-desempenho",
        "titulo": "Engenharia de desempenho",
        "resumo": "Como tornar programas rápidos de forma sistemática: medir, ler o que o compilador gera, vetorizar, paralelizar com fork-join e usar bem caches e alocadores de memória. Segue o MIT 6.172, com seus homeworks e projetos em C.",
        "optativo": true,
        "passos": [
          {
            "id": "cc-desempenho-1",
            "t": "Por que desempenho importa: multiplicação de matrizes",
            "d": "O mesmo cálculo de multiplicação de matrizes reescrito de Python para C, com ordem de laços, flags do compilador, paralelismo, blocagem e vetorização, ganhando várias ordens de grandeza.",
            "onde": "MIT 6.172, aula 1 (Introduction & Matrix Multiplication); Algorithmica, Matrix Multiplication (em Algorithms Case Studies)",
            "fazer": "HW1: Basic Tools, C Primer do 6.172",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Designs, Lessons and Advice from Building Large Distributed Systems",
                "a": "Jeff Dean",
                "ano": 2009,
                "url": "https://www.cs.cornell.edu/projects/ladis2009/talks/dean-keynote-ladis2009.pdf",
                "nota": "Traz a tabela de latências de cache, memória, disco e rede, útil para estimar custos antes de medir."
              }
            ]
          },
          {
            "id": "cc-desempenho-2",
            "t": "Regras de Bentley e bit hacks",
            "d": "Regras para reduzir o trabalho de um programa (estruturas de dados, laços, lógica e funções) e truques com operações bit a bit, sempre guiados por profiling.",
            "onde": "MIT 6.172, aulas 2–3 (Bentley Rules for Optimizing Work, Bit Hacks)",
            "fazer": "HW2: Profiling e Project 1: Bit Hacks do 6.172"
          },
          {
            "id": "cc-desempenho-3",
            "t": "Assembly, arquitetura e vetorização",
            "d": "Ler o assembly x86-64 que o compilador gera e entender pipeline, previsão de desvios e instruções vetoriais.",
            "onde": "MIT 6.172, aulas 4–5 (Assembly Language and Computer Architecture, C to Assembly); Algorithmica, seções Computer Architecture, Instruction-Level Parallelism e SIMD Parallelism",
            "fazer": "HW3: Vectorization do 6.172",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Data-Oriented Design and C++",
                "a": "Mike Acton",
                "ano": 2014,
                "url": "https://www.youtube.com/watch?v=rX0ItVEVjHc",
                "nota": "Defende organizar o código a partir do formato dos dados e do custo real de cada acesso à memória."
              }
            ]
          },
          {
            "id": "cc-desempenho-4",
            "t": "Programação multicore, trabalho e span",
            "d": "Plataformas de concorrência, paralelismo fork-join com Cilk, condições de corrida e a análise de algoritmos paralelos por trabalho e span.",
            "onde": "MIT 6.172, aulas 6–8 (Multicore Programming, Races and Parallelism, Analysis of Multithreaded Algorithms); leitura suplementar The Implementation of the Cilk-5 Multithreaded Language",
            "fazer": "HW4: Cilk, Reducer Hyperobjects, HW5: Theory of Performance Engineering e Project 2: Collision Detection do 6.172",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Validity of the Single Processor Approach to Achieving Large Scale Computing Capabilities",
                "a": "Gene Amdahl",
                "ano": 1967,
                "url": "https://jeewhanchoi.github.io/uocis531f23/Amdahl.pdf",
                "nota": "O texto curto de onde vem a lei de Amdahl sobre o limite do ganho com paralelismo."
              }
            ]
          },
          {
            "id": "cc-desempenho-5",
            "t": "Compiladores, medição e instrumentação",
            "d": "O que o otimizador consegue e não consegue fazer, como medir tempo de forma confiável e como ruído e viés de medição distorcem conclusões.",
            "onde": "MIT 6.172, aulas 9–10 (What Compilers Can and Cannot Do, Measurement and Timing); leitura suplementar Producing Wrong Data Without Doing Anything Obviously Wrong; Gregg, cap. 2 (Methodology), 12 (Benchmarking) e 13 (perf)",
            "fazer": "HW7: Dynamic Analysis Tools do 6.172",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Performance Matters",
                "a": "Emery Berger",
                "url": "https://www.youtube.com/watch?v=r-TLSBdHe1A",
                "nota": "Mostra como o layout de memória engana medições e apresenta o profiling causal."
              },
              {
                "tipo": "palestra",
                "t": "How NOT to Measure Latency",
                "a": "Gil Tene",
                "url": "https://www.youtube.com/watch?v=lJ8ydIuPFeU",
                "nota": "Explica por que médias e percentis mal coletados escondem a latência que os usuários sentem."
              },
              {
                "tipo": "palestra",
                "t": "How NOT to Measure Latency",
                "a": "Gil Tene",
                "ano": 2015,
                "url": "https://www.youtube.com/watch?v=lJ8ydIuPFeU",
                "nota": "Por que médias e percentis mal coletados escondem a latência real, e o que medir no lugar."
              }
            ]
          },
          {
            "id": "cc-desempenho-6",
            "t": "Alocação de memória",
            "d": "Pilha e heap, alocadores de blocos fixos e variáveis, fragmentação e os problemas de escala dos alocadores paralelos.",
            "onde": "MIT 6.172, aulas 11–13 (Storage Allocation, Parallel Storage Allocation, The Cilk Runtime System); leituras suplementares sobre os alocadores Hoard e SuperMalloc",
            "fazer": "HW6: Simple Storage Allocation e Project 3: Serial Dynamic Memory Allocation do 6.172"
          },
          {
            "id": "cc-desempenho-7",
            "t": "Caches e algoritmos cache-oblivious",
            "d": "Hierarquia de memória, o modelo de cache ideal, blocagem e algoritmos que usam bem a cache sem conhecer o tamanho dela.",
            "onde": "MIT 6.172, aulas 14–15 (Caching and Cache-Efficient Algorithms, Cache-Oblivious Algorithms); Algorithmica, seções External Memory e RAM & CPU Caches",
            "fazer": "HW8: Caching and Cachegrind do 6.172",
            "comp": [
              {
                "tipo": "palestra",
                "t": "CPU Caches and Why You Care",
                "a": "Scott Meyers",
                "ano": 2014,
                "url": "https://www.youtube.com/watch?v=WDIkqP4JbkE",
                "nota": "Exemplos concretos de como linhas de cache e compartilhamento falso mudam o tempo de execução."
              }
            ]
          },
          {
            "id": "cc-desempenho-8",
            "t": "Não determinismo e sincronização sem travas",
            "d": "Programas paralelos não determinísticos, exclusão mútua e deadlock, e sincronização com operações atômicas no lugar de travas.",
            "onde": "MIT 6.172, aulas 16–17 (Nondeterministic Parallel Programming, Synchronization Without Locks)",
            "fazer": "HW9: Deterministic Execution e HW10: Data Synchronization do 6.172"
          },
          {
            "id": "cc-desempenho-9",
            "t": "Linguagens de domínio, autotuning e grafos",
            "d": "Ganhar desempenho com linguagens de domínio específico e busca automática de parâmetros, otimizar algoritmos em grafos e lidar com linguagens dinâmicas.",
            "onde": "MIT 6.172, aulas 18, 22 e 23 (Domain Specific Languages and Autotuning, Graph Optimization, High Performance in Dynamic Languages); leituras suplementares GraphIt e OpenTuner"
          },
          {
            "id": "cc-desempenho-10",
            "t": "Projeto final: busca paralela num jogo",
            "d": "Aplicar tudo num programa grande: perfilar um motor de jogo, paralelizar a busca com paralelismo especulativo e ajustar o código, mais um estudo de caso com o caixeiro-viajante.",
            "onde": "MIT 6.172, aulas 19–21 (Leiserchess Codewalk, Speculative Parallelism & Leiserchess, Tuning a TSP Algorithm)",
            "fazer": "Project 4: Leiserchess do 6.172"
          }
        ],
        "fontes": [
          {
            "t": "6.172 Performance Engineering of Software Systems",
            "a": "MIT OpenCourseWare (Leiserson e Shun)",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/6-172-performance-engineering-of-software-systems-fall-2018/",
            "nota": "Outono de 2018. Slides, vídeos, homeworks e quatro projetos. O curso não tem livro-texto, só leituras suplementares.",
            "tipo": "aulas"
          },
          {
            "t": "Algorithms for Modern Hardware",
            "a": "Sergey Slotin",
            "livre": true,
            "url": "https://en.algorithmica.org/hpc/",
            "tipo": "site"
          },
          {
            "t": "Systems Performance",
            "a": "Brendan Gregg",
            "isbn": "9780136820154",
            "nota": "2ª ed. Metodologia de análise, ferramentas de observação e perf no Linux.",
            "tipo": "livro"
          },
          {
            "t": "15-418/618 Parallel Computer Architecture and Programming",
            "a": "CMU",
            "tipo": "aulas",
            "url": "https://www.cs.cmu.edu/~418/",
            "livre": true,
            "nota": "Aprofunda o lado do hardware paralelo, com GPUs, coerência de cache e modelos de memória."
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/6-172-performance-engineering-of-software-systems-fall-2018/pages/calendar/",
          "https://ocw.mit.edu/courses/6-172-performance-engineering-of-software-systems-fall-2018/pages/lecture-slides/",
          "https://ocw.mit.edu/courses/6-172-performance-engineering-of-software-systems-fall-2018/pages/assignments/",
          "https://ocw.mit.edu/courses/6-172-performance-engineering-of-software-systems-fall-2018/pages/projects/",
          "https://ocw.mit.edu/courses/6-172-performance-engineering-of-software-systems-fall-2018/pages/readings/",
          "https://en.algorithmica.org/hpc/",
          "https://www.brendangregg.com/systems-performance-2nd-edition-book.html"
        ]
      },
      {
        "id": "cc-engsistemas",
        "titulo": "Engenharia de sistemas computacionais",
        "resumo": "Princípios de projeto de sistemas computacionais: modularidade e nomes, sistemas operacionais, redes, confiabilidade, transações, sistemas distribuídos e segurança. Segue o MIT 6.1800 (antigo 6.033), com um artigo clássico por semana e o livro de Saltzer e Kaashoek.",
        "optativo": true,
        "passos": [
          {
            "id": "cc-engsistemas-1",
            "t": "Modularidade, abstração e nomes",
            "d": "Por que sistemas falham, como a complexidade cresce e como módulos, abstrações e esquemas de nomes, como o DNS, a controlam.",
            "onde": "MIT 6.1800, aulas 1–2 (Modularity, Abstraction, and the Impact of Systems; Naming); Saltzer e Kaashoek, §1.1–1.5, §2.2, §3.1 e §4.1–4.3; artigo We Did Nothing Wrong: Why Software Quality Matters (Gage e McCormick)",
            "fazer": "Recitação 1 do 6.1800 (preparação do lab e DNS)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Hints for Computer System Design",
                "a": "Butler Lampson",
                "ano": 1983,
                "url": "https://bwlampson.site/33-Hints/Acrobat.pdf",
                "nota": "Conselhos práticos de projeto tirados de sistemas reais, agrupados por funcionalidade, velocidade e tolerância a falhas."
              }
            ]
          },
          {
            "id": "cc-engsistemas-2",
            "t": "Memória virtual, buffers limitados e travas",
            "d": "Como o sistema operacional isola programas com memória virtual e como buffers limitados e travas coordenam quem compartilha dados.",
            "onde": "MIT 6.1800, aulas 3–4 (Virtual Memory; Bounded Buffers and Locks); Saltzer e Kaashoek, §5.1–5.4; artigo The UNIX Time-Sharing System (Ritchie e Thompson)",
            "fazer": "Lab 1: Operating Systems do 6.1800"
          },
          {
            "id": "cc-engsistemas-3",
            "t": "Threads, estrutura do SO e máquinas virtuais",
            "d": "Threads e escalonamento, estruturas de kernel, máquinas virtuais e a latência de cauda em sistemas com muitas máquinas.",
            "onde": "MIT 6.1800, aulas 5–6 (Threads; OS Structure, Virtual Machines); Saltzer e Kaashoek, §5.5, §5.6 e §5.8; artigo The Tail at Scale (Dean e Barroso)"
          },
          {
            "id": "cc-engsistemas-4",
            "t": "Camadas de rede e roteamento",
            "d": "O modelo em camadas, enlace, roteamento dentro de uma rede e entre redes com BGP, e redes sobrepostas.",
            "onde": "MIT 6.1800, aulas 8–10 (Intro to Networking and Layering; Network Layer: Routing; BGP); Saltzer e Kaashoek, §7.2; notas do MIT 6.02, cap. 17–18; artigos Ethernet: Distributed Packet Switching for Local Computer Networks e Resilient Overlay Networks (RON)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Design Philosophy of the DARPA Internet Protocols",
                "a": "David Clark",
                "ano": 1988,
                "url": "http://ccr.sigcomm.org/archive/1995/jan95/ccr-9501-clark.pdf",
                "nota": "Explica a ordem de prioridades que moldou a arquitetura da Internet."
              }
            ]
          },
          {
            "id": "cc-engsistemas-5",
            "t": "Transporte e gestão de recursos na rede",
            "d": "Entrega confiável e controle de congestionamento no TCP, filas nos roteadores e a variante do TCP para datacenters.",
            "onde": "MIT 6.1800, aulas 11–12 (Transport Layer: TCP; In-network Resource Management); notas do MIT 6.02, cap. 19; artigo Data Center TCP (DCTCP)",
            "fazer": "Lab 2: Networking do 6.1800",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Congestion Avoidance and Control",
                "a": "Van Jacobson",
                "ano": 1988,
                "url": "https://ee.lbl.gov/papers/congavoid.pdf",
                "nota": "O artigo que introduziu os algoritmos de controle de congestionamento do TCP após os colapsos dos anos 1980."
              }
            ]
          },
          {
            "id": "cc-engsistemas-6",
            "t": "Aplicações, CDNs e datacenters",
            "d": "Onde colocar cada função num sistema, distribuição de conteúdo e a organização de datacenters e nuvens.",
            "onde": "MIT 6.1800, aulas 13–14 (Application Layer; Datacenters and Clouds); artigo End-to-End Arguments in System Design (Saltzer, Reed e Clark)",
            "fazer": "Trabalho System Critique do 6.1800"
          },
          {
            "id": "cc-engsistemas-7",
            "t": "Confiabilidade e transações",
            "d": "Falhas, redundância e tolerância a falhas, e a abstração de transação com atomicidade.",
            "onde": "MIT 6.1800, aulas 15–16 (Reliability; Transactions); Saltzer e Kaashoek, §8.1–8.3, §9.1, §9.2.1 e §9.2.2; artigo The Google File System",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Transaction Concept: Virtues and Limitations",
                "a": "Jim Gray",
                "ano": 1981,
                "url": "https://jimgray.azurewebsites.net/papers/thetransactionconcept.pdf",
                "nota": "Apresenta a transação como unidade de consistência e discute seus limites."
              },
              {
                "tipo": "post",
                "t": "How Complex Systems Fail",
                "a": "Richard Cook",
                "url": "https://how.complexsystems.fail/",
                "nota": "Lista curta de observações sobre por que falhas em sistemas complexos raramente têm uma causa única."
              }
            ]
          },
          {
            "id": "cc-engsistemas-8",
            "t": "Logs, isolamento e transações distribuídas",
            "d": "Recuperação com logs, isolamento entre transações concorrentes e commit em duas fases entre várias máquinas.",
            "onde": "MIT 6.1800, aulas 17–19 (Logging; Isolation; Distributed Transactions); Saltzer e Kaashoek, §9.3, §9.4 (antes de §9.4.1), §9.5 e §9.6; artigo MapReduce: Simplified Data Processing on Large Clusters",
            "fazer": "Lab 3: Databases do 6.1800"
          },
          {
            "id": "cc-engsistemas-9",
            "t": "Replicação e consenso",
            "d": "Replicar estado para sobreviver a falhas e chegar a acordo entre réplicas com Paxos.",
            "onde": "MIT 6.1800, aula 20 (Replication); artigo Paxos Made Simple (Lamport)",
            "fazer": "Projeto do 6.1800 (Part 1: System Enhancement e Part 2: Presentation)"
          },
          {
            "id": "cc-engsistemas-10",
            "t": "Segurança",
            "d": "Modelos de ameaça, autenticação, ataques de baixo nível, canais seguros, Tor e Bitcoin, e o debate sobre acesso governamental a dados cifrados.",
            "onde": "MIT 6.1800, aulas 21–26 (Intro to Security + Authentication; Low-level Attacks; Secure Channels; ToR + Bitcoin; Network Attacks); Saltzer e Kaashoek, §11.2–11.5; artigos Keys Under Doormats (Abelson et al.), Meltdown e Bitcoin: A Peer-to-Peer Electronic Cash System; opcionais Smashing the Stack for Fun and Profit e Reflections on Trusting Trust",
            "fazer": "Lab 4: Security do 6.1800",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Protection of Information in Computer Systems",
                "a": "Jerome Saltzer e Michael Schroeder",
                "ano": 1975,
                "url": "https://www.cs.virginia.edu/~evans/cs551/saltzer/",
                "nota": "Origem dos princípios de projeto seguro, como menor privilégio e padrões seguros."
              }
            ]
          }
        ],
        "fontes": [
          {
            "t": "Principles of Computer System Design: An Introduction",
            "a": "Jerome Saltzer e M. Frans Kaashoek",
            "isbn": "9780123749574",
            "nota": "A parte I (cap. 1–6) é impressa. A parte II (cap. 7–11) está livre no MIT OpenCourseWare.",
            "url": "https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/",
            "tipo": "livro"
          },
          {
            "t": "6.1800, site da disciplina",
            "a": "MIT",
            "livre": true,
            "url": "https://web.mit.edu/6.1800/www/",
            "nota": "Primavera de 2026. Calendário com aulas, artigos da semana, labs e trabalhos de comunicação.",
            "tipo": "aulas"
          },
          {
            "t": "6.033 Computer System Engineering",
            "a": "MIT OpenCourseWare",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/",
            "nota": "Edição de 2018, com vídeos das aulas.",
            "tipo": "aulas"
          }
        ],
        "base": [
          "https://web.mit.edu/6.1800/www/",
          "https://web.mit.edu/6.1800/www/lectures.shtml",
          "https://web.mit.edu/6.1800/www/labs.shtml",
          "https://web.mit.edu/6.1800/www/readings/01-wrong.shtml",
          "https://ocw.mit.edu/courses/res-6-004-principles-of-computer-system-design-an-introduction-spring-2009/"
        ]
      },
      {
        "id": "cc-algavancados",
        "titulo": "Algoritmos avançados",
        "resumo": "Técnicas de projeto e análise além do primeiro curso: divisão e conquista avançada, análise amortizada, aleatorização, programação dinâmica, fluxo em redes, programação linear, NP-completude, aproximação, algoritmos distribuídos e criptografia. Segue o MIT 6.046J, com o CLRS.",
        "optativo": true,
        "passos": [
          {
            "id": "cc-algavancados-1",
            "t": "Divisão e conquista",
            "d": "Escalonamento de intervalos como abertura, depois envoltória convexa, mediana em tempo linear, teorema mestre e Strassen.",
            "onde": "MIT 6.046J, aulas 1–2 (Overview, Interval Scheduling; Divide & Conquer: Convex Hull, Median Finding) e recitação 1",
            "fazer": "Problem Set 1 do 6.046J"
          },
          {
            "id": "cc-algavancados-2",
            "t": "FFT, B-trees e van Emde Boas",
            "d": "Multiplicação de polinômios com a transformada rápida de Fourier, B-trees e a árvore de van Emde Boas para buscas em tempo O(log log u).",
            "onde": "MIT 6.046J, aulas 3–4 (Divide & Conquer: FFT; Van Emde Boas Trees) e recitação 2; CLRS, cap. 30, 18 e 20",
            "fazer": "Problem Sets 2 e 3 do 6.046J",
            "comp": [
              {
                "tipo": "artigo",
                "t": "An Algorithm for the Machine Calculation of Complex Fourier Series",
                "a": "James Cooley e John Tukey",
                "ano": 1965,
                "url": "https://www.ece.ucdavis.edu/~bbaas/281/papers/CooleyTukey.1965.pdf",
                "nota": "As cinco páginas que popularizaram a FFT."
              }
            ]
          },
          {
            "id": "cc-algavancados-3",
            "t": "Análise amortizada e aleatorização",
            "d": "Métodos agregado, contábil e potencial; union-find; verificação de produto de matrizes, quicksort aleatorizado, skip lists e hashing universal e perfeito.",
            "onde": "MIT 6.046J, aulas 5–8 (Amortized Analysis; Matrix Multiply, Quicksort; Skip Lists; Universal & Perfect Hashing) e recitações 3–4; CLRS, cap. 17, 7 e 11",
            "fazer": "Problem Set 4 do 6.046J",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Consistent Hashing and Random Trees",
                "a": "David Karger et al.",
                "ano": 1997,
                "url": "https://people.csail.mit.edu/karger/Papers/web.pdf",
                "nota": "Hashing aleatorizado aplicado a caches distribuídos, ideia que depois se espalhou por bancos de dados e CDNs."
              }
            ]
          },
          {
            "id": "cc-algavancados-4",
            "t": "Estruturas aumentadas e programação dinâmica avançada",
            "d": "Aumentar árvores de busca para responder consultas por intervalo e resolver problemas mais difíceis com programação dinâmica.",
            "onde": "MIT 6.046J, aulas 9–10 (Augmentation: Range Trees; Dynamic Programming: Advanced DP) e recitação 5; CLRS, cap. 14 e 15",
            "fazer": "Problem Set 5 do 6.046J"
          },
          {
            "id": "cc-algavancados-5",
            "t": "Caminhos mínimos entre todos os pares e árvores geradoras mínimas",
            "d": "Floyd-Warshall e Johnson como programação dinâmica, e a prova de corretude dos algoritmos gulosos de Prim e Kruskal.",
            "onde": "MIT 6.046J, aulas 11–12 (All-pairs Shortest Paths; Greedy Algorithms: Minimum Spanning Tree) e recitação 6; CLRS, cap. 25 e 23",
            "fazer": "Problem Set 6 do 6.046J",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Note on Two Problems in Connexion with Graphs",
                "a": "Edsger Dijkstra",
                "ano": 1959,
                "url": "https://ir.cwi.nl/pub/9256/9256D.pdf",
                "nota": "O artigo original com o algoritmo de caminhos mínimos e uma solução para a árvore geradora mínima."
              }
            ]
          },
          {
            "id": "cc-algavancados-6",
            "t": "Fluxo máximo, corte mínimo e emparelhamento",
            "d": "Ford-Fulkerson, o teorema do fluxo máximo e corte mínimo, emparelhamento bipartido e aplicações como eliminação no beisebol.",
            "onde": "MIT 6.046J, aulas 13–14 (Incremental Improvement: Max Flow, Min Cut; Matching) e recitação 7; CLRS, cap. 26",
            "fazer": "Problem Set 7 do 6.046J"
          },
          {
            "id": "cc-algavancados-7",
            "t": "Programação linear e NP-completude",
            "d": "Formular problemas como programas lineares, o método simplex, reduções entre problemas, e provar NP-completude por redução.",
            "onde": "MIT 6.046J, aulas 15–16 (Linear Programming: LP, Reductions, Simplex; Complexity: P, NP, NP-completeness, Reductions) e recitação 8; CLRS, cap. 29 e 34",
            "fazer": "Problem Set 8 do 6.046J",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Reducibility Among Combinatorial Problems",
                "a": "Richard Karp",
                "ano": 1972,
                "url": "https://cgi.di.uoa.gr/~sgk/teaching/grad/handouts/karp.pdf",
                "nota": "Mostrou que 21 problemas clássicos são NP-completos usando reduções."
              }
            ]
          },
          {
            "id": "cc-algavancados-8",
            "t": "Aproximação e algoritmos de parâmetro fixo",
            "d": "O que fazer diante de um problema NP-difícil: algoritmos com garantia de aproximação e algoritmos eficientes quando um parâmetro é pequeno.",
            "onde": "MIT 6.046J, aulas 17–18 (Complexity: Approximation Algorithms; Fixed-parameter Algorithms) e recitação 9; CLRS, cap. 35",
            "fazer": "Problem Set 9 do 6.046J"
          },
          {
            "id": "cc-algavancados-9",
            "t": "Algoritmos distribuídos",
            "d": "Quebra de simetria e eleição de líder, e construção de árvores de caminhos mínimos em redes síncronas e assíncronas.",
            "onde": "MIT 6.046J, aulas 19–20 (Synchronous Distributed Algorithms; Asynchronous Distributed Algorithms) e recitação 10",
            "fazer": "Problem Set 10 do 6.046J",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Impossibility of Distributed Consensus with One Faulty Process",
                "a": "Michael Fischer, Nancy Lynch e Michael Paterson",
                "ano": 1985,
                "url": "https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf",
                "nota": "O resultado FLP: sem sincronia, nenhum algoritmo determinístico garante consenso com uma única falha."
              }
            ]
          },
          {
            "id": "cc-algavancados-10",
            "t": "Criptografia e algoritmos cache-oblivious",
            "d": "Funções de hash criptográficas e cifragem, e algoritmos de mediana, matrizes, busca e ordenação que usam bem a hierarquia de memória.",
            "onde": "MIT 6.046J, aulas 21–24 (Cryptography: Hash Functions; Encryption; Cache-oblivious Algorithms: Medians & Matrices; Searching & Sorting) e recitação 11",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Method for Obtaining Digital Signatures and Public-Key Cryptosystems",
                "a": "Ronald Rivest, Adi Shamir e Leonard Adleman",
                "ano": 1978,
                "url": "https://people.csail.mit.edu/rivest/Rsapaper.pdf",
                "nota": "O artigo do RSA, com cifragem e assinatura baseadas na dificuldade de fatorar."
              }
            ]
          }
        ],
        "fontes": [
          {
            "t": "6.046J Design and Analysis of Algorithms",
            "a": "MIT OpenCourseWare (Demaine, Devadas e Lynch)",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/",
            "nota": "Primavera de 2015. Notas e vídeos das aulas e dez listas de exercícios com soluções.",
            "tipo": "aulas"
          },
          {
            "t": "Introduction to Algorithms",
            "a": "Cormen, Leiserson, Rivest e Stein",
            "isbn": "9780262033848",
            "nota": "3ª ed., a usada no 6.046J. Os capítulos citados nos passos seguem essa edição.",
            "tipo": "livro"
          },
          {
            "t": "15-451/651 Design and Analysis of Algorithms",
            "a": "CMU",
            "tipo": "aulas",
            "url": "https://www.cs.cmu.edu/~15451/",
            "livre": true,
            "nota": "Curso equivalente de Carnegie Mellon, com notas e listas de várias edições."
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/calendar/",
          "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/",
          "https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/assignments/"
        ]
      },
      {
        "id": "cc-engsoftware",
        "titulo": "Engenharia e arquitetura de software",
        "resumo": "Como escrever software seguro contra bugs, fácil de entender e pronto para mudar: testes, especificações, tipos abstratos de dados, concorrência, refatoração, padrões de projeto, arquitetura e gestão de projetos. Combina as leituras do MIT 6.1020 com livros clássicos da área.",
        "optativo": true,
        "passos": [
          {
            "id": "cc-engsoftware-1",
            "t": "Verificação estática e testes",
            "d": "Tipos estáticos como primeira barreira contra bugs, partição do espaço de entrada, testes de caixa-preta e de caixa-branca e cobertura.",
            "onde": "MIT 6.1020, leituras 01–02 (Static Checking, Testing); McConnell, Code Complete, 2ª ed., cap. 22 (Developer Testing)",
            "fazer": "Problem Set 0: Turtle Graphics do 6.1020",
            "comp": [
              {
                "tipo": "post",
                "t": "Just Say No to More End-to-End Tests",
                "a": "Mike Wacker",
                "ano": 2015,
                "url": "https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html",
                "nota": "Argumenta a favor de muitos testes de unidade e poucos testes de ponta a ponta."
              }
            ]
          },
          {
            "id": "cc-engsoftware-2",
            "t": "Revisão de código e código legível",
            "d": "O que procurar numa revisão: duplicação, nomes, comentários, números mágicos e falhar cedo. Princípios como DRY e ortogonalidade.",
            "onde": "MIT 6.1020, leitura 03 (Code Review); The Pragmatic Programmer, cap. A Pragmatic Approach; Code Complete, cap. 21 (Collaborative Construction), 31 (Layout and Style) e 32 (Self-Documenting Code)",
            "fazer": "Etapa de code review dos problem sets do 6.1020",
            "comp": [
              {
                "tipo": "palestra",
                "t": "A Philosophy of Software Design",
                "a": "John Ousterhout",
                "url": "https://www.youtube.com/watch?v=bmSAYlu0NcY",
                "nota": "Resume a ideia de módulos profundos e de reduzir a complexidade que cada interface expõe."
              }
            ]
          },
          {
            "id": "cc-engsoftware-3",
            "t": "Especificações",
            "d": "Pré e pós-condições, especificações determinísticas ou não, fortes ou fracas, e como escolher uma boa especificação. Projeto por contrato e programação defensiva.",
            "onde": "MIT 6.1020, leituras 04–05 (Specifications, Designing Specifications); The Pragmatic Programmer, cap. Pragmatic Paranoia; Code Complete, cap. 8 (Defensive Programming)",
            "fazer": "Problem Set 1: Specific Graphics do 6.1020"
          },
          {
            "id": "cc-engsoftware-4",
            "t": "Tipos abstratos de dados",
            "d": "Separar operações de representação, a função de abstração, o invariante de representação e como evitar exposição da representação.",
            "onde": "MIT 6.1020, leituras 06–07 (Abstract Data Types, Abstraction Functions & Rep Invariants); Code Complete, cap. 6 (Working Classes)",
            "fazer": "Problem Set 2: Multi-Startup Set do 6.1020",
            "comp": [
              {
                "tipo": "artigo",
                "t": "On the Criteria To Be Used in Decomposing Systems into Modules",
                "a": "David Parnas",
                "ano": 1972,
                "url": "https://wstomv.win.tue.nl/edu/2ip30/references/criteria_for_modularization.pdf",
                "nota": "Compara duas decomposições do mesmo programa e defende esconder decisões de projeto atrás de módulos."
              }
            ]
          },
          {
            "id": "cc-engsoftware-5",
            "t": "Interfaces, subtipos, igualdade e padrões de projeto",
            "d": "Interfaces e o princípio de substituição, igualdade de referência e de valor, e o catálogo clássico de padrões de criação, estrutura e comportamento.",
            "onde": "MIT 6.1020, leituras 08–09 (Interfaces & Subtyping, Equality); Gamma et al., Design Patterns, cap. 1–2 e o catálogo dos cap. 3–5",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Data Abstraction and Hierarchy",
                "a": "Barbara Liskov",
                "ano": 1987,
                "url": "https://www.cs.tufts.edu/~nr/cs257/archive/barbara-liskov/data-abstraction-and-hierarchy.pdf",
                "nota": "O texto em que aparece a ideia hoje chamada de princípio de substituição de Liskov."
              }
            ]
          },
          {
            "id": "cc-engsoftware-6",
            "t": "Programação funcional, tipos recursivos e pequenas linguagens",
            "d": "Funções de ordem superior, tipos de dados recursivos imutáveis, gramáticas e parsers, e a construção de linguagens pequenas dentro de um programa.",
            "onde": "MIT 6.1020, leituras 10–12 e 19 (Functional Programming, Recursive Data Types, Grammars & Parsing, Little Languages)",
            "fazer": "Problem Set 3: Memely do 6.1020",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Simple Made Easy",
                "a": "Rich Hickey",
                "ano": 2011,
                "url": "https://www.youtube.com/watch?v=SxdOUGdseq4",
                "nota": "Distingue simples de fácil e mostra como estado e entrelaçamento geram complexidade."
              }
            ]
          },
          {
            "id": "cc-engsoftware-7",
            "t": "Depuração e concorrência",
            "d": "Reproduzir, localizar e corrigir bugs de forma sistemática. Depois, concorrência com promises, exclusão mútua, callbacks, interfaces gráficas e troca de mensagens em rede.",
            "onde": "MIT 6.1020, leituras 13–18 (Debugging, Concurrency, Promises, Mutual Exclusion, Callbacks & Graphical User Interfaces, Message-Passing & Networking); Code Complete, cap. 23 (Debugging); The Pragmatic Programmer, cap. Concurrency",
            "fazer": "Problem Set 4: Memory Scramble do 6.1020"
          },
          {
            "id": "cc-engsoftware-8",
            "t": "Refatoração",
            "d": "Mudar a estrutura sem mudar o comportamento, em passos pequenos e protegidos por testes. Reconhecer cheiros de código e aplicar o catálogo de refatorações.",
            "onde": "Fowler, Refactoring, cap. 1–4 e o catálogo de refatorações; Code Complete, cap. 24 (Refactoring); The Pragmatic Programmer, cap. Bend, or Break",
            "fazer": "Refazer o exemplo do cap. 1 de Fowler a partir do código inicial e conferir cada passo com os testes",
            "comp": [
              {
                "tipo": "post",
                "t": "Things You Should Never Do, Part I",
                "a": "Joel Spolsky",
                "ano": 2000,
                "url": "https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/",
                "nota": "Caso contra reescrever do zero um sistema que funciona, em vez de melhorá-lo aos poucos."
              }
            ]
          },
          {
            "id": "cc-engsoftware-9",
            "t": "Arquitetura e projeto orientado ao domínio",
            "d": "Características arquiteturais, componentes e estilos de arquitetura com seus trade-offs. Linguagem ubíqua, entidades, objetos de valor, agregados e contextos delimitados.",
            "onde": "Richards e Ford, Fundamentals of Software Architecture (características arquiteturais, componentes e o catálogo de estilos); Evans, Domain-Driven Design, partes I, II e IV (cap. 1–7 e 14–16)",
            "fazer": "Architecture Katas de Richards e Ford, em grupo",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Tackling Complexity in the Heart of Software",
                "a": "Eric Evans",
                "url": "https://www.youtube.com/watch?v=dnUFEg68ESM",
                "nota": "O autor de Domain-Driven Design revisita as ideias centrais do livro."
              }
            ]
          },
          {
            "id": "cc-engsoftware-10",
            "t": "Projetos e equipes",
            "d": "Por que adicionar pessoas a um projeto atrasado o atrasa mais, integridade conceitual, estimativas e a diferença entre complexidade essencial e acidental.",
            "onde": "Brooks, The Mythical Man-Month, ed. de aniversário, cap. 1–5 e 16 (No Silver Bullet); The Pragmatic Programmer, cap. Before the Project e Pragmatic Projects",
            "fazer": "Projeto Star Battle do 6.1020, com contrato de equipe e iterações",
            "comp": [
              {
                "tipo": "artigo",
                "t": "No Silver Bullet: Essence and Accidents of Software Engineering",
                "a": "Frederick Brooks",
                "ano": 1986,
                "url": "https://www.cs.unc.edu/techreports/86-020.pdf",
                "nota": "Separa a dificuldade essencial do software da acidental e duvida de ganhos de produtividade de uma ordem de grandeza."
              }
            ]
          }
        ],
        "fontes": [
          {
            "t": "6.1020 Software Construction",
            "a": "MIT",
            "livre": true,
            "url": "https://web.mit.edu/6.102/www/sp26/",
            "nota": "Primavera de 2026, em TypeScript. 19 leituras com exercícios, cinco problem sets e um projeto em equipe.",
            "tipo": "aulas"
          },
          {
            "t": "The Pragmatic Programmer",
            "a": "David Thomas e Andrew Hunt",
            "url": "https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/",
            "nota": "2ª ed. (20 anos). Organizado em tópicos curtos com exercícios.",
            "tipo": "site"
          },
          {
            "t": "Refactoring: Improving the Design of Existing Code",
            "a": "Martin Fowler",
            "isbn": "9780134757599",
            "nota": "2ª ed., com exemplos em JavaScript.",
            "tipo": "livro"
          },
          {
            "t": "Design Patterns: Elements of Reusable Object-Oriented Software",
            "a": "Gamma, Helm, Johnson e Vlissides",
            "isbn": "9780201633610",
            "tipo": "livro"
          },
          {
            "t": "Fundamentals of Software Architecture",
            "a": "Mark Richards e Neal Ford",
            "isbn": "9781492043454",
            "tipo": "livro"
          }
        ],
        "base": [
          "https://web.mit.edu/6.102/www/sp26/",
          "https://web.mit.edu/6.102/www/sp26/psets/ps0/",
          "https://web.mit.edu/6.102/www/sp26/psets/ps4/",
          "https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/",
          "https://martinfowler.com/books/refactoring.html",
          "https://www.informit.com/store/design-patterns-elements-of-reusable-object-oriented-9780201633610",
          "https://www.informit.com/store/domain-driven-design-tackling-complexity-in-the-heart-9780321125217",
          "https://www.informit.com/store/mythical-man-month-essays-on-software-engineering-anniversary-9780201835953",
          "https://openlibrary.org/isbn/9780735619678.json",
          "https://fundamentalsofsoftwarearchitecture.com/"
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
            "nota": "Volumes 1, 2, 3, 6 e 7. Bibliografia da USP (MAT0101).",
            "tipo": "livro"
          },
          {
            "t": "Precalculus 2e",
            "a": "Jay Abramson (OpenStax)",
            "isbn": "9781951693978",
            "livre": true,
            "url": "https://openstax.org/details/books/precalculus-2e",
            "tipo": "livro"
          },
          {
            "t": "Portal da Matemática, Ensino Médio",
            "a": "OBMEP e IMPA",
            "tipo": "aulas",
            "url": "https://portaldaobmep.impa.br/index.php/site/index?a=3",
            "livre": true,
            "nota": "Videoaulas em português por ano do ensino médio, com exercícios resolvidos em vídeo e cadernos de exercícios."
          },
          {
            "t": "Functions and Graphs",
            "a": "I. M. Gelfand, E. G. Glagoleva e E. E. Shnol",
            "tipo": "livro",
            "isbn": "9780486425641",
            "nota": "Curto e cheio de problemas sobre como ler e transformar gráficos."
          },
          {
            "t": "Trigonometry",
            "a": "I. M. Gelfand e Mark Saul",
            "tipo": "livro",
            "isbn": "9780817639143",
            "nota": "Trigonometria construída a partir da geometria, com exercícios que pedem argumento."
          },
          {
            "t": "Lições de Matemática",
            "a": "Universo Narrado",
            "tipo": "aulas",
            "url": "https://universonarrado.com.br/cursos/licoes-de-matematica",
            "nota": "Curso pago em português, do zero ao nível dos vestibulares militares. Faça os exercícios do passo primeiro e veja só os módulos em que travar."
          }
        ],
        "passos": [
          {
            "id": "mat-elementar-1",
            "t": "Conjuntos e intervalos",
            "d": "Pertinência, inclusão, união, interseção, complementar e diferença, e a notação de intervalos na reta real.",
            "onde": "Iezzi, vol. 1 (Conjuntos e Funções), parte de conjuntos; MAT0101, item 5 do programa; Lições de Matemática, Teoria de Conjuntos e Conjuntos Numéricos"
          },
          {
            "id": "mat-elementar-2",
            "t": "Funções",
            "d": "Domínio, contradomínio e imagem, funções injetoras, sobrejetoras e bijetoras, composta, inversa e imagem inversa de um conjunto.",
            "onde": "Iezzi, vol. 1, parte de funções; Precalculus 2e, seções 1.1, 1.2, 1.4 e 1.7; MAT0101, item 6; Lições de Matemática, Funções (definições e intuições) e Função Composta e Inversa",
            "fazer": "Exercícios das seções 1.1, 1.2, 1.4 e 1.7 do Precalculus 2e"
          },
          {
            "id": "mat-elementar-3",
            "t": "Gráficos, transformações e módulo",
            "d": "Ler e esboçar gráficos, deslocar e refletir funções, e resolver equações e inequações com módulo.",
            "onde": "Precalculus 2e, seções 1.3, 1.5 e 1.6; MAT0101, itens 1 e 7; Lições de Matemática, Função Modular e Outras Funções Clássicas"
          },
          {
            "id": "mat-elementar-4",
            "t": "Funções afins, quadráticas e polinomiais",
            "d": "Retas, parábolas e polinômios de grau maior: gráficos, divisão de polinômios, raízes, fatoração e inequações.",
            "onde": "Precalculus 2e, cap. 2 e seções 3.2 a 3.6; MAT0101, item 1; Lições de Matemática, Função Afim e Função Quadrática",
            "fazer": "Exercícios das seções 3.2 a 3.6 do Precalculus 2e"
          },
          {
            "id": "mat-elementar-5",
            "t": "Exponencial e logaritmo",
            "d": "Propriedades das potências e dos logaritmos, gráficos, e equações e inequações exponenciais e logarítmicas.",
            "onde": "Iezzi, vol. 2 (Logaritmos); Precalculus 2e, seções 4.1 a 4.7; MAT0101, item 4; Lições de Matemática, de Função Exponencial a Equações Logarítmicas",
            "comp": [
              {
                "tipo": "aula",
                "t": "Triangle of Power",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=sULa9Lc4pck",
                "nota": "Mostra potência, raiz e logaritmo como três leituras da mesma relação."
              }
            ]
          },
          {
            "id": "mat-elementar-6",
            "t": "Trigonometria no triângulo e no ciclo",
            "d": "Razões no triângulo retângulo, radianos, ciclo trigonométrico, gráficos de seno e cosseno e funções trigonométricas inversas.",
            "onde": "Iezzi, vol. 3 (Trigonometria); Precalculus 2e, seções 5.1 a 5.4 e 6.1 a 6.3; MAT0101, item 3; Lições de Matemática, Arcos e Ângulos, Trigonometria no Triângulo Retângulo, Ciclo Trigonométrico e Funções Trigonométricas",
            "fazer": "Exercícios das seções 5.1 a 5.4 do Precalculus 2e"
          },
          {
            "id": "mat-elementar-7",
            "t": "Identidades e equações trigonométricas",
            "d": "Fórmulas de soma, arco duplo e metade, e como resolver equações e inequações trigonométricas.",
            "onde": "Iezzi, vol. 3; Precalculus 2e, seções 7.1 a 7.5; MAT0101, item 3; Lições de Matemática, Equações Trigonométricas"
          },
          {
            "id": "mat-elementar-8",
            "t": "Números complexos e polinômios",
            "d": "Operações com complexos, forma polar, e a relação entre raízes e coeficientes de um polinômio.",
            "onde": "Iezzi, vol. 6 (Complexos, Polinômios, Equações); Precalculus 2e, seções 3.1, 3.5, 3.6 e 8.5; Lições de Matemática, Números Complexos e Polinômios",
            "comp": [
              {
                "tipo": "aula",
                "t": "e^(iπ) in 3.14 minutes, using dynamics",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=v0YEaeIClKY",
                "nota": "Explica a forma polar e a fórmula de Euler pelo movimento no círculo."
              }
            ]
          },
          {
            "id": "mat-elementar-9",
            "t": "Geometria analítica",
            "d": "Equação da reta, paralelismo e perpendicularidade, distâncias, circunferência e tangência, e as cônicas.",
            "onde": "Iezzi, vol. 7 (Geometria Analítica); Precalculus 2e, cap. 10; MAT0101, item 2; Lições de Matemática, Pontos e Coordenadas e Cônicas",
            "comp": [
              {
                "tipo": "aula",
                "t": "Feynman's Lost Lecture (ft. 3Blue1Brown)",
                "a": "minutephysics e 3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=xdIjYBtnvZU",
                "nota": "Usa propriedades geométricas da elipse para mostrar por que as órbitas são elípticas."
              }
            ],
            "fazer": "Exercícios do cap. 10 do Precalculus 2e"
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
            "url": "https://richardhammack.github.io/BookOfProof/",
            "tipo": "livro"
          },
          {
            "t": "Proofs and Fundamentals",
            "a": "Ethan Bloch",
            "isbn": "9781441971265",
            "nota": "2ª ed. Bibliografia da USP (MAT0101).",
            "tipo": "livro"
          },
          {
            "t": "How to Solve It",
            "a": "George Pólya",
            "tipo": "livro",
            "isbn": "9780691164076",
            "nota": "O roteiro clássico para atacar um problema: entender, planejar, executar e revisar."
          },
          {
            "t": "How to Prove It",
            "a": "Daniel J. Velleman",
            "tipo": "livro",
            "isbn": "9781108439534",
            "nota": "3ª ed. Ensina a montar provas a partir da forma lógica do enunciado."
          },
          {
            "t": "MIT 6.042J Mathematics for Computer Science",
            "a": "Tom Leighton e Marten van Dijk (MIT)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
            "livre": true,
            "nota": "Aulas gravadas sobre provas, indução, relações, cardinalidade e contagem."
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
            "onde": "Book of Proof, cap. 2; Cambridge Numbers and Sets, parte Introduction to number systems and logic",
            "comp": [
              {
                "tipo": "texto",
                "t": "What the Tortoise Said to Achilles",
                "a": "Lewis Carroll",
                "ano": 1895,
                "url": "https://www.ditext.com/carroll/tortoise.html",
                "nota": "Diálogo curto sobre por que regras de inferência não podem ser só mais uma premissa."
              }
            ],
            "fazer": "Exercícios do cap. 2 de Book of Proof"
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
            "onde": "Book of Proof, cap. 4",
            "comp": [
              {
                "tipo": "artigo",
                "t": "On Proof and Progress in Mathematics",
                "a": "William P. Thurston",
                "ano": 1994,
                "url": "https://arxiv.org/abs/math/9404236",
                "nota": "Discute o que uma prova comunica além de estabelecer que algo é verdadeiro."
              },
              {
                "tipo": "texto",
                "t": "There's more to mathematics than rigour and proofs",
                "a": "Terence Tao",
                "url": "https://terrytao.wordpress.com/career-advice/theres-more-to-mathematics-than-rigour-and-proofs/",
                "nota": "Descreve as fases pré-rigorosa, rigorosa e pós-rigorosa de quem aprende a provar."
              }
            ],
            "fazer": "Exercícios do cap. 4 de Book of Proof"
          },
          {
            "id": "mat-provas-5",
            "t": "Contrapositiva e absurdo",
            "d": "Provar a contrapositiva, usar congruência de inteiros e argumentar por contradição.",
            "onde": "Book of Proof, caps. 5 e 6; Cambridge Numbers and Sets, prova por contradição",
            "fazer": "Exercícios dos caps. 5 e 6 de Book of Proof"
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
            "onde": "Book of Proof, cap. 10; MIT 18.100A, aula 1; Cambridge Numbers and Sets, parte The integers",
            "fazer": "Exercícios do cap. 10 de Book of Proof"
          },
          {
            "id": "mat-provas-8",
            "t": "Relações e funções",
            "d": "Relações de equivalência e partições, inteiros módulo n, funções injetoras e sobrejetoras, composição, inversa, imagem e pré-imagem.",
            "onde": "Book of Proof, caps. 11 e 12",
            "fazer": "Exercícios dos caps. 11 e 12 de Book of Proof"
          },
          {
            "id": "mat-provas-9",
            "t": "Cardinalidade",
            "d": "Conjuntos enumeráveis e não enumeráveis, a não enumerabilidade de R e o teorema de Cantor sobre o conjunto das partes.",
            "onde": "Book of Proof, cap. 14; MIT 18.100A, aulas 2 e 3; Cambridge Numbers and Sets, parte Countability and uncountability",
            "fazer": "Assignment 1 do MIT 18.100A",
            "comp": [
              {
                "tipo": "aula",
                "t": "How To Count Past Infinity",
                "a": "Vsauce",
                "url": "https://www.youtube.com/watch?v=SrU9YDoXE88",
                "nota": "Apresenta cardinais e ordinais de forma visual antes da prova formal."
              }
            ]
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
            "nota": "5ª ed. USP (MAT2453).",
            "tipo": "livro"
          },
          {
            "t": "Calculus",
            "a": "Gilbert Strang",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/res-18-001-calculus-fall-2023/",
            "tipo": "aulas"
          },
          {
            "t": "MIT 18.01SC",
            "a": "MIT",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
            "nota": "Curso em vídeo.",
            "tipo": "aulas"
          },
          {
            "t": "Essence of calculus",
            "a": "3Blue1Brown",
            "tipo": "aulas",
            "url": "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr",
            "livre": true,
            "nota": "Série curta em vídeo que dá a intuição geométrica de derivada, integral e série de Taylor."
          },
          {
            "t": "Calculus Volume 1",
            "a": "Gilbert Strang e Edwin Herman (OpenStax)",
            "tipo": "livro",
            "isbn": "9781938168024",
            "url": "https://openstax.org/details/books/calculus-volume-1",
            "livre": true,
            "nota": "Muitos exercícios resolvidos e propostos para cada seção."
          },
          {
            "t": "Calculus, vol. 1",
            "a": "Tom M. Apostol",
            "tipo": "livro",
            "isbn": "9780471000051",
            "nota": "2ª ed. Cálculo com demonstrações, começando pela integral."
          },
          {
            "t": "Lições de Cálculo",
            "a": "Felipe Guisoli e Prof. Engenheiro (Universo Narrado)",
            "tipo": "aulas",
            "url": "https://universonarrado.com.br/livros/licoes-de-calculo",
            "nota": "Curso pago em português, com livro (2ª ed.) e resoluções em vídeo. Cobre limites, derivadas e integrais; para convergência de séries, use o MIT ou o Strang."
          }
        ],
        "passos": [
          {
            "id": "mat-calc1-1",
            "t": "Limites e continuidade",
            "d": "A ideia de limite, propriedades algébricas, teorema do confronto e funções contínuas.",
            "onde": "Strang, Calculus, seções 2.6 e 2.7; MAT2453, limites e continuidade; Lições de Cálculo, cap. 3",
            "fazer": "Exercícios das seções 2.6 e 2.7 de Strang, Calculus"
          },
          {
            "id": "mat-calc1-2",
            "t": "Derivada e regras de derivação",
            "d": "Derivada como taxa de variação e inclinação da tangente, e as regras de soma, produto, quociente e potência.",
            "onde": "MIT 18.01SC, unidade 1, parte A; Strang, Calculus, seções 2.1 a 2.5; Lições de Cálculo, seções 4.1, 4.2 e 4.4",
            "fazer": "Problem Set 1 do MIT 18.01SC"
          },
          {
            "id": "mat-calc1-3",
            "t": "Regra da cadeia, derivação implícita e inversas",
            "d": "Derivar composições, funções definidas implicitamente, inversas e as trigonométricas inversas.",
            "onde": "MIT 18.01SC, unidade 1, parte B; Strang, Calculus, seções 4.1 a 4.4; Lições de Cálculo, seção 4.3",
            "fazer": "Exam 1 do MIT 18.01SC"
          },
          {
            "id": "mat-calc1-4",
            "t": "Aplicações da derivada",
            "d": "Aproximação linear, esboço de gráficos, máximos e mínimos, taxas relacionadas e método de Newton.",
            "onde": "MIT 18.01SC, unidade 2, partes A e B; Strang, Calculus, seções 3.1 a 3.4 e 3.7; Lições de Cálculo, seções 5.1 a 5.3",
            "comp": [
              {
                "tipo": "aula",
                "t": "Newton's fractal (which Newton knew nothing about)",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=-RdOwhmqP5s",
                "nota": "Mostra o método de Newton em ação e o que acontece quando o chute inicial muda."
              }
            ],
            "fazer": "Problem Sets 3 e 4 do MIT 18.01SC"
          },
          {
            "id": "mat-calc1-5",
            "t": "Teorema do valor médio e antiderivadas",
            "d": "O teorema do valor médio e suas consequências, primitivas e equações diferenciais simples.",
            "onde": "MIT 18.01SC, unidade 2, parte C; Strang, Calculus, seções 3.8 e 5.2; Lições de Cálculo, seções 5.2.3 e 6.3",
            "fazer": "Exam 2 do MIT 18.01SC"
          },
          {
            "id": "mat-calc1-6",
            "t": "Integral definida e teorema fundamental",
            "d": "Somas de Riemann, a integral definida e os dois teoremas fundamentais do cálculo.",
            "onde": "MIT 18.01SC, unidade 3, partes A e B; Strang, Calculus, seções 5.1 a 5.7; MAT2453; Lições de Cálculo, seções 6.1, 6.2 e 6.5",
            "fazer": "Problem Set 6 do MIT 18.01SC"
          },
          {
            "id": "mat-calc1-7",
            "t": "Aplicações da integral",
            "d": "Áreas, volumes de sólidos de revolução, valor médio, comprimento de curva e integração numérica.",
            "onde": "MIT 18.01SC, unidade 3, partes B e C; Strang, Calculus, seções 5.8, 8.1 e 8.2; Lições de Cálculo, cap. 8",
            "fazer": "Exam 3 do MIT 18.01SC"
          },
          {
            "id": "mat-calc1-8",
            "t": "Técnicas de integração",
            "d": "Substituição trigonométrica, frações parciais, integração por partes, e coordenadas paramétricas e polares.",
            "onde": "MIT 18.01SC, unidade 4; Strang, Calculus, seções 7.1 a 7.4 e cap. 9; Lições de Cálculo, seções 7.2 a 7.6 e apêndice E (coordenadas polares)",
            "fazer": "Exam 4 do MIT 18.01SC",
            "comp": [
              {
                "tipo": "texto",
                "t": "Differentiating under the integral sign",
                "a": "Keith Conrad",
                "url": "https://kconrad.math.uconn.edu/blurbs/analysis/diffunderint.pdf",
                "nota": "Uma técnica a mais para calcular integrais que resistem às regras usuais."
              }
            ]
          },
          {
            "id": "mat-calc1-9",
            "t": "L'Hospital, integrais impróprias e séries de Taylor",
            "d": "Limites indeterminados, integrais em intervalos infinitos, convergência de séries e a fórmula de Taylor.",
            "onde": "MIT 18.01SC, unidade 5; Strang, Calculus, seções 7.5 e 10.1 a 10.5; MAT2453, fórmula de Taylor; Lições de Cálculo, seções 5.4, 5.5 e 7.7 (sem convergência de séries)",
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
            "nota": "6ª ed. Com o MIT 18.06SC grátis.",
            "tipo": "livro"
          },
          {
            "t": "Álgebra Linear",
            "a": "Boldrini e outros",
            "isbn": "9788529402024",
            "nota": "3ª ed. USP (MAT3211).",
            "tipo": "livro"
          },
          {
            "t": "Essence of linear algebra",
            "a": "3Blue1Brown",
            "tipo": "aulas",
            "url": "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab",
            "livre": true,
            "nota": "Série em vídeo que mostra matrizes como transformações do plano e do espaço."
          },
          {
            "t": "MIT 18.065 Matrix Methods in Data Analysis, Signal Processing, and Machine Learning",
            "a": "Gilbert Strang (MIT)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/",
            "livre": true,
            "nota": "Continuação gravada do 18.06, centrada em SVD, mínimos quadrados e aplicações a dados."
          },
          {
            "t": "Introduction to Applied Linear Algebra",
            "a": "Stephen Boyd e Lieven Vandenberghe",
            "tipo": "livro",
            "isbn": "9781316518960",
            "url": "https://web.stanford.edu/~boyd/vmls/",
            "livre": true,
            "nota": "Vetores, matrizes e mínimos quadrados com aplicações e exercícios computacionais."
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
            "onde": "Strang, cap. 2.1 a 2.4 e MIT 18.06SC, aulas 2 a 5",
            "fazer": "Problems das sessões Elimination with Matrices, Multiplication and Inverse Matrices e Factorization into A = LU do MIT 18.06SC"
          },
          {
            "id": "mat-alglin1-3",
            "t": "Espaços vetoriais, núcleo e solução completa de Ax = b",
            "d": "Subespaços, espaço coluna e núcleo, variáveis livres e a forma escalonada reduzida.",
            "onde": "Strang, cap. 3.1 a 3.3 e MIT 18.06SC, aulas 6 a 8",
            "fazer": "Problems das sessões Column Space and Nullspace, Solving Ax = 0 e Solving Ax = b do MIT 18.06SC"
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
            "onde": "Strang, cap. 4.1 a 4.4 e MIT 18.06SC, aulas 14 a 17",
            "fazer": "Problems das sessões Orthogonal Vectors and Subspaces a Orthogonal Matrices and Gram-Schmidt do MIT 18.06SC"
          },
          {
            "id": "mat-alglin1-6",
            "t": "Determinantes",
            "d": "Propriedades, cofatores, regra de Cramer e o determinante como volume.",
            "onde": "Strang, cap. 5.1 a 5.3 e MIT 18.06SC, aulas 18 a 20",
            "fazer": "Problems das sessões Properties of Determinants a Cramer's Rule, Inverse Matrix and Volume do MIT 18.06SC"
          },
          {
            "id": "mat-alglin1-7",
            "t": "Autovalores e diagonalização",
            "d": "Autovalores e autovetores, diagonalização, potências de matrizes, matrizes de Markov e sistemas du/dt = Au.",
            "onde": "Strang, cap. 6.1, 6.2 e 6.5 e MIT 18.06SC, aulas 21 a 24",
            "fazer": "Exam 2 do MIT 18.06SC",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The $25,000,000,000 Eigenvector: The Linear Algebra Behind Google",
                "a": "Kurt Bryan e Tanya Leise",
                "ano": 2006,
                "url": "https://www.rose-hulman.edu/~bryan/googleFinalVersionFixed.pdf",
                "nota": "O PageRank como autovetor de uma matriz de Markov, com exercícios."
              }
            ]
          },
          {
            "id": "mat-alglin1-8",
            "t": "Matrizes simétricas, positivas definidas e SVD",
            "d": "Teorema espectral para simétricas, testes de positividade, mínimos de funções e a decomposição em valores singulares.",
            "onde": "Strang, cap. 6.3 e 7.1 e MIT 18.06SC, aulas 25, 27 e 29",
            "comp": [
              {
                "tipo": "texto",
                "t": "Singular Value Decomposition Part 1: Perspectives on Linear Algebra",
                "a": "Jeremy Kun",
                "ano": 2016,
                "url": "https://www.jeremykun.com/2016/04/18/singular-value-decomposition-part-1-perspectives-on-linear-algebra/",
                "nota": "Motiva a SVD como a melhor aproximação de dados por subespaços de baixa dimensão."
              }
            ],
            "fazer": "Problems das sessões Symmetric Matrices and Positive Definiteness a Singular Value Decomposition do MIT 18.06SC"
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
            "nota": "USP (MAT2454 e MAT0205).",
            "tipo": "livro"
          },
          {
            "t": "MIT 18.02SC",
            "a": "MIT",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
            "tipo": "aulas"
          },
          {
            "t": "Multivariable calculus",
            "a": "Grant Sanderson (Khan Academy)",
            "tipo": "aulas",
            "url": "https://www.khanacademy.org/math/multivariable-calculus",
            "livre": true,
            "nota": "Vídeos curtos de derivadas parciais, gradiente, integrais múltiplas e teoremas de Green, Stokes e Gauss."
          },
          {
            "t": "Calculus Volume 3",
            "a": "Gilbert Strang e Edwin Herman (OpenStax)",
            "tipo": "livro",
            "isbn": "9781938168079",
            "url": "https://openstax.org/details/books/calculus-volume-3",
            "livre": true,
            "nota": "Cálculo vetorial e de várias variáveis com muitos exercícios."
          },
          {
            "t": "Vector Calculus",
            "a": "David Tong (Cambridge)",
            "tipo": "texto",
            "url": "https://davidtong.org/teaching/vector-calculus/",
            "livre": true,
            "nota": "Notas do curso de Vector Calculus de Cambridge, com listas de exercícios."
          }
        ],
        "passos": [
          {
            "id": "mat-calc2-1",
            "t": "Vetores, produto vetorial e planos",
            "d": "Produto escalar e vetorial, determinantes como área e volume, e equações de planos no espaço.",
            "onde": "MIT 18.02SC, unidade 1, parte A; Strang, Calculus, seções 11.1 a 11.3",
            "fazer": "Problem Set 1 do MIT 18.02SC"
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
            "onde": "MIT 18.02SC, unidade 2, parte A; Strang, Calculus, seções 13.1 a 13.3; MAT2454",
            "fazer": "Problem Set 4 do MIT 18.02SC"
          },
          {
            "id": "mat-calc2-4",
            "t": "Regra da cadeia, gradiente e derivada direcional",
            "d": "Regra da cadeia em várias variáveis, gradiente como normal às curvas de nível e derivadas direcionais.",
            "onde": "MIT 18.02SC, unidade 2, parte B; Strang, Calculus, seções 13.4 e 13.5; MAT2454",
            "fazer": "Problem Set 5 do MIT 18.02SC"
          },
          {
            "id": "mat-calc2-5",
            "t": "Máximos, mínimos e multiplicadores de Lagrange",
            "d": "Pontos críticos, teste da segunda derivada e otimização com restrições.",
            "onde": "MIT 18.02SC, unidade 2, partes A e C; Strang, Calculus, seções 13.6 e 13.7; MAT2454",
            "fazer": "Exam 2 do MIT 18.02SC",
            "comp": [
              {
                "tipo": "texto",
                "t": "Lagrange Multipliers without Permanent Scarring",
                "a": "Dan Klein",
                "url": "https://people.eecs.berkeley.edu/~klein/papers/lagrange-multipliers.pdf",
                "nota": "Explica multiplicadores de Lagrange pela geometria do gradiente, com exemplos."
              }
            ]
          },
          {
            "id": "mat-calc2-6",
            "t": "Integrais duplas e mudança de variáveis",
            "d": "Integrais iteradas, coordenadas polares e o jacobiano em mudanças de variáveis.",
            "onde": "MIT 18.02SC, unidade 3, parte A; Strang, Calculus, seções 14.1 e 14.2; MAT2455, itens 1 a 3",
            "comp": [
              {
                "tipo": "aula",
                "t": "Why π is in the normal distribution (beyond integral tricks)",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=cy8r7WSuT1I",
                "nota": "A integral gaussiana resolvida com coordenadas polares e simetria."
              }
            ],
            "fazer": "Problem Set 7 do MIT 18.02SC"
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
            "onde": "MIT 18.02SC, unidade 4, parte A; Strang, Calculus, seções 14.3 e 14.4",
            "fazer": "Problem Set 10 do MIT 18.02SC"
          },
          {
            "id": "mat-calc2-9",
            "t": "Fluxo, divergência e teorema de Stokes",
            "d": "Integrais de superfície, divergente e o teorema de Gauss, rotacional e o teorema de Stokes.",
            "onde": "MIT 18.02SC, unidade 4, partes B e C; Strang, Calculus, seções 15.4 a 15.6; MAT2455, itens 4 a 7",
            "fazer": "Exam 4 e Final Exam do MIT 18.02SC",
            "comp": [
              {
                "tipo": "aula",
                "t": "Divergence and curl: The language of Maxwell's equations, fluid flow, and more",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=rB83DpBJQsE",
                "nota": "Intuição visual de divergente e rotacional antes dos teoremas de Gauss e Stokes."
              }
            ]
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
            "url": "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/",
            "tipo": "aulas"
          },
          {
            "t": "Learn Differential Equations: Up Close with Gilbert Strang and Cleve Moler",
            "a": "Gilbert Strang e Cleve Moler (MIT)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/res-18-009-learn-differential-equations-up-close-with-gilbert-strang-and-cleve-moler-fall-2015/",
            "livre": true,
            "nota": "Vídeos curtos de EDOs lineares, Laplace, sistemas e métodos numéricos em MATLAB."
          },
          {
            "t": "Elementary Differential Equations and Boundary Value Problems",
            "a": "William Boyce e Richard DiPrima",
            "tipo": "livro",
            "isbn": "9781119382874",
            "nota": "11ª ed. Texto de referência em cursos de EDO, com tradução brasileira."
          },
          {
            "t": "Nonlinear Dynamics and Chaos",
            "a": "Steven Strogatz",
            "tipo": "livro",
            "isbn": "9780813349107",
            "nota": "2ª ed. Retratos de fase, bifurcações e caos com muitos exemplos aplicados."
          }
        ],
        "passos": [
          {
            "id": "mat-edo-1",
            "t": "Equações separáveis e métodos geométricos",
            "d": "O que é uma EDO, equações separáveis, campos de direções e o método de Euler.",
            "onde": "MIT 18.03SC, unidade I, sessões Basic DE and separable equations, Geometric methods e Numerical methods",
            "comp": [
              {
                "tipo": "aula",
                "t": "Differential equations, a tourist's guide",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=p_di4Zn4wz4",
                "nota": "Visão geral do que é uma EDO, com campos de direções e espaço de fase."
              }
            ],
            "fazer": "Problem Set Part I e II da sessão Basic DE's and Separable Equations do MIT 18.03SC"
          },
          {
            "id": "mat-edo-2",
            "t": "Equações lineares de primeira ordem",
            "d": "Linear contra não linear e solução por fator integrante.",
            "onde": "MIT 18.03SC, unidade I, sessões Linear vs. nonlinear, First order linear ODEs e Solution by integrating factors; Cambridge Differential Equations, primeira ordem",
            "fazer": "Problem sets da sessão First Order Linear ODE's do MIT 18.03SC"
          },
          {
            "id": "mat-edo-3",
            "t": "Exponenciais complexas e entradas senoidais",
            "d": "Aritmética complexa, funções senoidais e a resposta de uma equação de primeira ordem a uma entrada exponencial: ganho e defasagem.",
            "onde": "MIT 18.03SC, unidade I, sessões Complex arithmetic and exponentials, Sinusoidal functions e Exponential input; gain and phase lag",
            "fazer": "Problem Set Part I e II da sessão Complex Arithmetic and Exponentials do MIT 18.03SC"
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
            "onde": "MIT 18.03SC, unidade III, sessões Fourier series basics, Operations on Fourier series e ODEs with periodic input; resonance",
            "comp": [
              {
                "tipo": "aula",
                "t": "But what is a Fourier series? From heat flow to drawing with circles",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=r6sGWTCMz2k",
                "nota": "Séries de Fourier a partir da equação do calor."
              }
            ],
            "fazer": "Problem Set Part I e II da sessão Fourier Series Basics do MIT 18.03SC"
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
            "onde": "MIT 18.03SC, unidade IV, sessões Linear systems: introduction, Matrix methods: eigenvalues and normal modes e Matrix exponentials",
            "comp": [
              {
                "tipo": "aula",
                "t": "How (and why) to raise e to the power of a matrix",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=O85OWBJ2ayo",
                "nota": "A exponencial de matriz como solução de x' = Ax."
              }
            ],
            "fazer": "Problem Set Part I e II da sessão Matrix Methods: Eigenvalues and Normal Modes do MIT 18.03SC"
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
            "nota": "2ª ed. PDF gratuito.",
            "tipo": "livro"
          },
          {
            "t": "A First Course in Probability",
            "a": "Sheldon Ross",
            "isbn": "9780134753119",
            "nota": "10ª ed. Usado no MIT 18.600, em Cambridge e na USP.",
            "tipo": "livro"
          },
          {
            "t": "Statistics 110: Probability",
            "a": "Joe Blitzstein (Harvard)",
            "tipo": "aulas",
            "url": "https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo",
            "livre": true,
            "nota": "As aulas gravadas que acompanham o livro de Blitzstein e Hwang."
          },
          {
            "t": "MIT 6.041 Probabilistic Systems Analysis and Applied Probability",
            "a": "John Tsitsiklis (MIT)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/",
            "livre": true,
            "nota": "Aulas gravadas com problemas resolvidos em vídeo, até processos de Poisson e cadeias de Markov."
          },
          {
            "t": "Introduction to Probability",
            "a": "Dimitri Bertsekas e John Tsitsiklis",
            "tipo": "livro",
            "isbn": "9781886529236",
            "nota": "2ª ed. O livro do MIT 6.041."
          },
          {
            "t": "An Introduction to Probability Theory and Its Applications, vol. 1",
            "a": "William Feller",
            "tipo": "livro",
            "isbn": "9780471257080",
            "nota": "3ª ed. Clássico de probabilidade discreta, rico em problemas."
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
            "onde": "Ross, seções 3.1 a 3.5; Blitzstein e Hwang, cap. 2; MIT 18.600, aulas 6 e 7",
            "comp": [
              {
                "tipo": "aula",
                "t": "Bayes theorem, the geometry of changing beliefs",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=HZGCoVF3YvM",
                "nota": "A fórmula de Bayes vista como recorte de áreas."
              }
            ],
            "fazer": "Problem Set 2 do MIT 18.600"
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
            "onde": "Ross, seções 4.6 a 4.8; Blitzstein e Hwang, caps. 3 e 4; MIT 18.600, aulas 11, 12 e 14",
            "fazer": "Problem Set 4 do MIT 18.600"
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
            "onde": "Ross, cap. 6 e seções 7.1 a 7.4; Blitzstein e Hwang, caps. 7 e 8; MIT 18.600, aulas 21 a 24",
            "comp": [
              {
                "tipo": "aula",
                "t": "Convolutions | Why X+Y in probability is a beautiful mess",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=IaSGqQa5O-M",
                "nota": "Como se calcula a distribuição de uma soma de variáveis independentes."
              }
            ],
            "fazer": "Problem Sets 6 e 7 do MIT 18.600"
          },
          {
            "id": "mat-prob-8",
            "t": "Esperança condicional e função geradora de momentos",
            "d": "Esperança e variância condicionais, previsão e funções geradoras de momentos.",
            "onde": "Ross, seções 7.5 a 7.8; Blitzstein e Hwang, caps. 6 e 9; MIT 18.600, aulas 25 e 26",
            "fazer": "Problem Set 8 do MIT 18.600"
          },
          {
            "id": "mat-prob-9",
            "t": "Lei dos grandes números e teorema central do limite",
            "d": "Desigualdades de Markov e Chebyshev, lei fraca e forte dos grandes números e o teorema central do limite.",
            "onde": "Ross, seções 8.2 a 8.4; Blitzstein e Hwang, cap. 10; MIT 18.600, aulas 27, 30 e 31",
            "fazer": "Problem Set 9 do MIT 18.600",
            "comp": [
              {
                "tipo": "aula",
                "t": "But what is the Central Limit Theorem?",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=zeJD6dqJ5lo",
                "nota": "Mostra a soma de dados convergindo para a normal."
              }
            ]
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
            "isbn": "9780387402727",
            "tipo": "livro"
          },
          {
            "t": "Estatística Básica",
            "a": "Bussab e Morettin",
            "isbn": "9788547220228",
            "nota": "USP (MAE0121).",
            "tipo": "livro"
          },
          {
            "t": "MIT 18.650",
            "a": "MIT",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/",
            "tipo": "aulas"
          },
          {
            "t": "MIT 18.05 Introduction to Probability and Statistics",
            "a": "Jeremy Orloff e Jennifer French Kamrin (MIT)",
            "tipo": "texto",
            "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/",
            "livre": true,
            "nota": "Leituras, slides, studios em R e problem sets com solução. Sem vídeos."
          },
          {
            "t": "Statistical Inference",
            "a": "George Casella e Roger Berger",
            "tipo": "livro",
            "isbn": "9780534243128",
            "nota": "2ª ed. Referência de inferência estatística em pós-graduações."
          },
          {
            "t": "An Introduction to Statistical Learning",
            "a": "James, Witten, Hastie e Tibshirani",
            "tipo": "livro",
            "isbn": "9781071614174",
            "url": "https://www.statlearning.com/",
            "livre": true,
            "nota": "2ª ed. Regressão e métodos de aprendizado, com laboratórios em R."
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
            "onde": "Wasserman, cap. 9; MIT 18.650, sessões 3 a 6; MIT 18.05, classe 10; MAE0212, item 2",
            "fazer": "Problemas 1 e 3 do Problem set 6 do MIT 18.05"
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
            "fazer": "Studio 7 do MIT 18.05 (testes de significância)",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Why Most Published Research Findings Are False",
                "a": "John P. A. Ioannidis",
                "ano": 2005,
                "url": "https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0020124",
                "nota": "Mostra como poder baixo e muitos testes inflam os falsos positivos."
              }
            ]
          },
          {
            "id": "mat-estat-5",
            "t": "Testes de aderência e tabelas de contingência",
            "d": "Testes qui-quadrado de aderência, homogeneidade e independência.",
            "onde": "MIT 18.650, sessões 11 e 12; MIT 18.05, classe 19; MAE0212, item 4",
            "fazer": "Problemas 3 e 4 do Problem set 9 do MIT 18.05"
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
            "onde": "Wasserman, cap. 13; MIT 18.650, sessões 13 a 16; MIT 18.05, classe 26; MAE0212, item 7",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Regression Towards Mediocrity in Hereditary Stature",
                "a": "Francis Galton",
                "ano": 1886,
                "url": "https://pdf.galton.org/essays/1880-1889/galton-1886-jaigi-regression-stature.pdf",
                "nota": "A origem do termo regressão, com os dados de altura de pais e filhos."
              }
            ],
            "fazer": "Problema 2 do Problem set 6 do MIT 18.05"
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
            "nota": "USP (MAT0206) e IMPA.",
            "tipo": "livro"
          },
          {
            "t": "Basic Analysis I",
            "a": "Jiří Lebl",
            "isbn": "9781718862401",
            "livre": true,
            "url": "https://www.jirka.org/ra/",
            "nota": "MIT 18.100A.",
            "tipo": "livro"
          },
          {
            "t": "Calculus",
            "a": "Michael Spivak",
            "isbn": "9780914098911",
            "nota": "4ª ed. USP e Cambridge.",
            "tipo": "livro"
          },
          {
            "t": "MIT 18.100A Real Analysis",
            "a": "Casey Rodriguez (MIT)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/",
            "livre": true,
            "nota": "As aulas gravadas que a trilha segue, com notas e assignments."
          },
          {
            "t": "Real Analysis",
            "a": "Francis Su (Harvey Mudd College)",
            "tipo": "aulas",
            "url": "https://www.youtube.com/playlist?list=PL0E754696F72137EC",
            "livre": true,
            "nota": "26 aulas gravadas que seguem o Rudin, incluindo espaços métricos."
          },
          {
            "t": "Understanding Analysis",
            "a": "Stephen Abbott",
            "tipo": "livro",
            "isbn": "9781493927111",
            "nota": "2ª ed. Introdução motivada, boa para ler junto com o Lima."
          },
          {
            "t": "Principles of Mathematical Analysis",
            "a": "Walter Rudin",
            "tipo": "livro",
            "isbn": "9780070542358",
            "nota": "3ª ed. Texto denso e clássico, base das aulas de Francis Su."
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
            "fazer": "Assignment 3 do MIT 18.100A",
            "comp": [
              {
                "tipo": "texto",
                "t": "Continuity and Irrational Numbers",
                "a": "Richard Dedekind",
                "ano": 1872,
                "url": "https://www.gutenberg.org/ebooks/21016",
                "nota": "Os cortes de Dedekind, a primeira construção rigorosa dos reais."
              }
            ]
          },
          {
            "id": "mat-analise-3",
            "t": "Sequências",
            "d": "Convergência, sequências monótonas, subsequências, limite superior e inferior, Bolzano-Weierstrass e sequências de Cauchy.",
            "onde": "MIT 18.100A, aulas 7 a 10; Lebl, cap. 2; Lima, cap. 3; MAT0206, item 1",
            "fazer": "Assignments 4 e 5 do MIT 18.100A"
          },
          {
            "id": "mat-analise-4",
            "t": "Séries numéricas",
            "d": "Convergência absoluta, testes da comparação, da razão, da raiz e de séries alternadas.",
            "onde": "MIT 18.100A, aulas 10 a 12; Lebl, cap. 2; Lima, cap. 4; MAT0206, item 5",
            "fazer": "Midterm Exam do MIT 18.100A",
            "comp": [
              {
                "tipo": "aula",
                "t": "Why is pi here? And why is it squared? A geometric answer to the Basel problem",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=d-o3eB9sfls",
                "nota": "Uma prova geométrica de que a soma dos inversos dos quadrados é π²/6."
              }
            ]
          },
          {
            "id": "mat-analise-5",
            "t": "Limites de funções e continuidade",
            "d": "Limite de funções por épsilon e delta e por sequências, noções topológicas na reta e funções contínuas.",
            "onde": "MIT 18.100A, aulas 13 a 15; Lebl, cap. 3; Lima, caps. 5, 6 e 7",
            "fazer": "Assignment 7 do MIT 18.100A"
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
            "onde": "MIT 18.100A, aulas 17 a 20; Lebl, cap. 4; Lima, caps. 8 e 9; MAT0206, item 3",
            "fazer": "Assignments 9 e 10 do MIT 18.100A"
          },
          {
            "id": "mat-analise-8",
            "t": "Integral de Riemann",
            "d": "Somas de Riemann, integrabilidade de funções contínuas e o teorema fundamental do cálculo.",
            "onde": "MIT 18.100A, aulas 20 a 22; Lebl, cap. 5; Lima, caps. 10 e 11; MAT0206, item 4",
            "fazer": "Assignment 11 do MIT 18.100A"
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
            "nota": "4ª ed. Gratuito, também em português.",
            "tipo": "livro"
          },
          {
            "t": "Álgebra Linear",
            "a": "Elon Lages Lima",
            "isbn": "9788524400896",
            "nota": "IMPA.",
            "tipo": "livro"
          },
          {
            "t": "Linear Algebra Done Right videos",
            "a": "Sheldon Axler",
            "tipo": "aulas",
            "url": "https://linear.axler.net/LADRvideos.html",
            "livre": true,
            "nota": "Vídeos curtos do próprio autor para cada seção do livro."
          },
          {
            "t": "Linear Algebra",
            "a": "Kenneth Hoffman e Ray Kunze",
            "tipo": "livro",
            "isbn": "9780135367971",
            "nota": "2ª ed. Clássico mais algébrico, forte em formas canônicas."
          },
          {
            "t": "Finite-Dimensional Vector Spaces",
            "a": "Paul Halmos",
            "tipo": "livro",
            "isbn": "9780387900933",
            "nota": "Tratamento sem coordenadas, próximo do de Axler, com dualidade e quocientes."
          }
        ],
        "passos": [
          {
            "id": "mat-alglin2-1",
            "t": "Espaços vetoriais e subespaços",
            "d": "A definição axiomática de espaço vetorial sobre R ou C, subespaços, somas e somas diretas.",
            "onde": "Axler, cap. 1 (1A a 1C); Cambridge Linear Algebra, primeiro bloco",
            "fazer": "Exercícios 1C de Axler",
            "comp": [
              {
                "tipo": "aula",
                "t": "Abstract vector spaces",
                "a": "3Blue1Brown",
                "url": "https://www.youtube.com/watch?v=TgKwz5Ikpc8",
                "nota": "Mostra funções como vetores e por que os axiomas são o que importa."
              }
            ]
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
            "onde": "Axler, seções 3A a 3D; Cambridge Linear Algebra, segundo bloco",
            "fazer": "Exercícios 3A a 3D de Axler"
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
            "onde": "Axler, cap. 4 e seções 5A e 5B; MAT0222, polinômios característico e minimal",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Down with Determinants!",
                "a": "Sheldon Axler",
                "ano": 1995,
                "url": "https://www.axler.net/DwD.pdf",
                "nota": "Prova a existência de autovalores sem determinantes, como no livro."
              }
            ],
            "fazer": "Exercícios 5A e 5B de Axler"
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
            "onde": "Axler, cap. 6 (6A a 6C); Cambridge Linear Algebra, espaços com produto interno",
            "fazer": "Exercícios 6A a 6C de Axler"
          },
          {
            "id": "mat-alglin2-8",
            "t": "Teorema espectral e decomposição em valores singulares",
            "d": "Operadores autoadjuntos e normais, teorema espectral, operadores positivos, isometrias e SVD.",
            "onde": "Axler, seções 7A a 7E; MAT0222, adjunto, operadores normais e unitários",
            "fazer": "Exercícios 7A a 7E de Axler"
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
            "nota": "USP (MAP2220).",
            "tipo": "livro"
          },
          {
            "t": "Convex Optimization",
            "a": "Boyd e Vandenberghe",
            "isbn": "9780521833783",
            "livre": true,
            "url": "https://web.stanford.edu/~boyd/cvxbook/",
            "tipo": "livro"
          },
          {
            "t": "A Linear Algebra Primer for Financial Engineering",
            "a": "Dan Stefanica",
            "isbn": "9780979757655",
            "nota": "Baruch.",
            "tipo": "livro"
          },
          {
            "t": "EE364A Convex Optimization I",
            "a": "Stephen Boyd (Stanford)",
            "tipo": "aulas",
            "url": "https://see.stanford.edu/Course/EE364A",
            "livre": true,
            "nota": "Aulas gravadas que acompanham o livro de Boyd e Vandenberghe."
          },
          {
            "t": "Numerical Linear Algebra",
            "a": "Lloyd N. Trefethen e David Bau III",
            "tipo": "livro",
            "isbn": "9780898713619",
            "nota": "Condicionamento, estabilidade e métodos iterativos em aulas curtas."
          }
        ],
        "passos": [
          {
            "id": "mat-numericos-1",
            "t": "Erro de arredondamento e convergência",
            "d": "Aritmética de ponto flutuante, erros de arredondamento e taxas de convergência de algoritmos.",
            "onde": "Burden, cap. 1, seções 1.2 e 1.3",
            "comp": [
              {
                "tipo": "artigo",
                "t": "What Every Computer Scientist Should Know About Floating-Point Arithmetic",
                "a": "David Goldberg",
                "ano": 1991,
                "url": "https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html",
                "nota": "Referência sobre como o ponto flutuante arredonda e onde o erro aparece."
              }
            ],
            "fazer": "Exercícios das seções 1.2 e 1.3 de Burden"
          },
          {
            "id": "mat-numericos-2",
            "t": "Zeros de funções",
            "d": "Bisseção, ponto fixo, método de Newton e suas variantes, e sistemas não lineares.",
            "onde": "Burden, caps. 2 e 10; MAP2220, item 1",
            "fazer": "Exercícios das seções 2.3 e 2.4 de Burden"
          },
          {
            "id": "mat-numericos-3",
            "t": "Sistemas lineares por métodos diretos",
            "d": "Eliminação gaussiana com pivotamento, fatoração LU e fatoração de Cholesky para matrizes simétricas positivas definidas.",
            "onde": "Burden, cap. 6; Stefanica (álgebra linear), caps. 2 e 6; MAP2210, item 1; Cambridge Numerical Analysis",
            "fazer": "Exercícios das seções 6.5 e 6.6 de Burden"
          },
          {
            "id": "mat-numericos-4",
            "t": "Métodos iterativos e condicionamento",
            "d": "Jacobi, Gauss-Seidel, gradientes conjugados, normas de matrizes e número de condição.",
            "onde": "Burden, cap. 7; MAP3121, sistemas lineares",
            "comp": [
              {
                "tipo": "texto",
                "t": "An Introduction to the Conjugate Gradient Method Without the Agonizing Pain",
                "a": "Jonathan Shewchuk",
                "ano": 1994,
                "url": "https://www.cs.cmu.edu/~quake-papers/painless-conjugate-gradient.pdf",
                "nota": "Constrói o gradiente conjugado com figuras, a partir da descida mais íngreme."
              }
            ]
          },
          {
            "id": "mat-numericos-5",
            "t": "Interpolação e mínimos quadrados",
            "d": "Interpolação de Lagrange e Hermite, splines cúbicos e aproximação por mínimos quadrados.",
            "onde": "Burden, caps. 3 e 8; Stefanica (álgebra linear), seção 2.8; MAP2220, item 2; MAP2210, itens 2 e 3",
            "fazer": "Exercícios das seções 3.1 e 3.5 de Burden"
          },
          {
            "id": "mat-numericos-6",
            "t": "Integração numérica e EDOs",
            "d": "Regras do trapézio e de Simpson, Romberg, quadratura gaussiana, e métodos de Euler, Runge-Kutta e passo múltiplo.",
            "onde": "Burden, caps. 4 e 5; MAP2220, itens 3 e 4",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Is Gauss Quadrature Better than Clenshaw-Curtis?",
                "a": "Lloyd N. Trefethen",
                "ano": 2008,
                "url": "https://people.maths.ox.ac.uk/trefethen/publication/PDF/2008_127.pdf",
                "nota": "Compara duas regras de quadratura e mostra que a resposta não é a esperada."
              }
            ]
          },
          {
            "id": "mat-numericos-7",
            "t": "Conjuntos, funções e problemas convexos",
            "d": "Conjuntos e funções convexas, a forma padrão de um problema convexo, programação linear e quadrática.",
            "onde": "Boyd e Vandenberghe, caps. 2, 3 e 4; Cambridge Optimisation",
            "fazer": "Exercícios dos caps. 2 e 4 de Boyd e Vandenberghe"
          },
          {
            "id": "mat-numericos-8",
            "t": "Dualidade",
            "d": "Função dual de Lagrange, problema dual, condições KKT e interpretação dos multiplicadores como preços.",
            "onde": "Boyd e Vandenberghe, cap. 5; Cambridge Optimisation, métodos de Lagrange e dualidade",
            "fazer": "Exercícios do cap. 5 de Boyd e Vandenberghe"
          },
          {
            "id": "mat-numericos-9",
            "t": "Algoritmos de otimização",
            "d": "Descida do gradiente, método de Newton, restrições de igualdade e métodos de barreira.",
            "onde": "Boyd e Vandenberghe, caps. 9, 10 e 11",
            "fazer": "Additional exercises de Boyd e Vandenberghe",
            "comp": [
              {
                "tipo": "artigo",
                "t": "An overview of gradient descent optimization algorithms",
                "a": "Sebastian Ruder",
                "ano": 2016,
                "url": "https://arxiv.org/abs/1609.04747",
                "nota": "Resume as variantes de descida do gradiente usadas em aprendizado de máquina."
              }
            ]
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
            "nota": "3ª ed. USP (MAE0312).",
            "tipo": "livro"
          },
          {
            "t": "Markov Chains",
            "a": "J. R. Norris",
            "nota": "Cambridge (Part IB).",
            "tipo": "livro"
          },
          {
            "t": "MIT 6.262 Discrete Stochastic Processes",
            "a": "Robert Gallager (MIT)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/",
            "livre": true,
            "nota": "Aulas gravadas sobre Poisson, renovação, cadeias de Markov e martingais."
          },
          {
            "t": "Markov Chains and Mixing Times",
            "a": "David Levin e Yuval Peres",
            "tipo": "livro",
            "isbn": "9781470429621",
            "url": "https://pages.uoregon.edu/dlevin/MARKOV/",
            "livre": true,
            "nota": "2ª ed. Quanto tempo uma cadeia leva para se aproximar do equilíbrio."
          },
          {
            "t": "Probability with Martingales",
            "a": "David Williams",
            "tipo": "livro",
            "isbn": "9780521406055",
            "nota": "Martingais com base em teoria da medida, usado em Cambridge."
          }
        ],
        "passos": [
          {
            "id": "mat-estocasticos-1",
            "t": "Cadeias de Markov e matriz de transição",
            "d": "Definição, exemplos e probabilidades de transição em n passos pela equação de Chapman-Kolmogorov.",
            "onde": "Durrett, cap. 1; Norris, cap. 1; MAE0312, item 1; Cambridge Markov Chains",
            "comp": [
              {
                "tipo": "texto",
                "t": "First Links in the Markov Chain",
                "a": "Brian Hayes (American Scientist)",
                "ano": 2013,
                "url": "https://www.americanscientist.org/article/first-links-in-the-markov-chain",
                "nota": "A história de como Markov criou as cadeias contando vogais em Pushkin."
              }
            ]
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
            "onde": "Durrett, cap. 1; Norris, cap. 1 (seção 1.3); Cambridge Markov Chains",
            "fazer": "Exercícios da seção 1.3 de Norris"
          },
          {
            "id": "mat-estocasticos-4",
            "t": "Distribuição estacionária e convergência",
            "d": "Distribuições invariantes, tempo médio de retorno, convergência ao equilíbrio e reversibilidade.",
            "onde": "Durrett, cap. 1; Norris, cap. 1 (seção 1.7); MAE0312, item 2",
            "fazer": "Exercícios do fim do cap. 1 de Durrett",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Markov Chain Monte Carlo Revolution",
                "a": "Persi Diaconis",
                "ano": 2009,
                "url": "https://math.uchicago.edu/~shmuel/Network-course-readings/MCMCRev.pdf",
                "nota": "Usa a distribuição estacionária para amostrar, com o exemplo de decifrar um código."
              }
            ]
          },
          {
            "id": "mat-estocasticos-5",
            "t": "Processo de Poisson",
            "d": "Distribuição exponencial, construção do processo, Poisson composto, superposição e desbaste.",
            "onde": "Durrett, cap. 2; MAE0312, item 3",
            "fazer": "Exercícios do fim do cap. 2 de Durrett"
          },
          {
            "id": "mat-estocasticos-6",
            "t": "Processos de renovação",
            "d": "Lei dos grandes números para renovações, aplicações a filas, idade e vida residual.",
            "onde": "Durrett, cap. 3; MAE0312, item 5",
            "fazer": "Exercícios do fim do cap. 3 de Durrett"
          },
          {
            "id": "mat-estocasticos-7",
            "t": "Cadeias de Markov em tempo contínuo",
            "d": "Taxas de transição, equações de Kolmogorov, comportamento limite, nascimento e morte, e filas markovianas.",
            "onde": "Durrett, cap. 4; Norris, caps. 2 e 3; MAE0312, item 4",
            "fazer": "Exercícios do fim do cap. 4 de Durrett"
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
            "nota": "3ª ed.",
            "tipo": "livro"
          },
          {
            "t": "Análise de Séries Temporais, vol. 1",
            "a": "Morettin e Toloi",
            "isbn": "9788521213512",
            "nota": "USP (MAE0325).",
            "tipo": "livro"
          },
          {
            "t": "Analysis of Financial Time Series",
            "a": "Ruey Tsay",
            "isbn": "9780470414354",
            "nota": "3ª ed.",
            "tipo": "livro"
          },
          {
            "t": "MIT 18.S096 Topics in Mathematics with Applications in Finance",
            "a": "Peter Kempthorne e outros (MIT)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/",
            "livre": true,
            "nota": "Aulas 8, 9, 11 e 12 tratam de séries temporais e volatilidade."
          },
          {
            "t": "STAT 510 Applied Time Series Analysis",
            "a": "Penn State",
            "tipo": "texto",
            "url": "https://online.stat.psu.edu/stat510/",
            "livre": true,
            "nota": "Notas de curso sobre ARIMA, sazonalidade e diagnóstico, com exemplos em R."
          },
          {
            "t": "Time Series Analysis: Forecasting and Control",
            "a": "Box, Jenkins, Reinsel e Ljung",
            "tipo": "livro",
            "isbn": "9781118675021",
            "nota": "5ª ed. O livro que criou a metodologia de identificação de modelos ARIMA."
          },
          {
            "t": "Time Series Analysis",
            "a": "James D. Hamilton",
            "tipo": "livro",
            "isbn": "9780691042893",
            "nota": "Referência de pós-graduação em séries temporais para economia e finanças."
          }
        ],
        "passos": [
          {
            "id": "mat-series-1",
            "t": "Séries temporais e seus gráficos",
            "d": "Objetivos da análise, gráficos de tempo e sazonais, transformações e características de séries financeiras.",
            "onde": "Hyndman e Athanasopoulos, caps. 1 e 2; Tsay, cap. 1; MAE0325, item 1",
            "fazer": "Exercícios da seção 2.10 de Hyndman e Athanasopoulos"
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
            "onde": "Hyndman e Athanasopoulos, cap. 3; Morettin e Toloi, capítulo de tendência e sazonalidade; MAE0325, item 3",
            "fazer": "Exercícios da seção 3.7 de Hyndman e Athanasopoulos"
          },
          {
            "id": "mat-series-4",
            "t": "Avaliação de previsões",
            "d": "Métodos simples de referência, resíduos, intervalos de previsão e medidas de acurácia.",
            "onde": "Hyndman e Athanasopoulos, cap. 5; MAE0325, item 1",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Another look at measures of forecast accuracy",
                "a": "Rob Hyndman e Anne Koehler",
                "ano": 2006,
                "url": "https://robjhyndman.com/papers/mase.pdf",
                "nota": "Compara medidas de erro e propõe o MASE."
              }
            ],
            "fazer": "Exercícios da seção 5.11 de Hyndman e Athanasopoulos"
          },
          {
            "id": "mat-series-5",
            "t": "Suavização exponencial",
            "d": "Suavização simples, com tendência e sazonal, e os modelos de espaço de estados associados.",
            "onde": "Hyndman e Athanasopoulos, cap. 8; Morettin e Toloi, capítulo de suavização exponencial; MAE0325, item 4",
            "fazer": "Exercícios da seção 8.8 de Hyndman e Athanasopoulos"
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
            "fazer": "Problem Set 5 do MIT 18.S096",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Risk and Volatility: Econometric Models and Financial Practice",
                "a": "Robert F. Engle",
                "ano": 2003,
                "url": "https://www.nobelprize.org/uploads/2018/06/engle-lecture.pdf",
                "nota": "Palestra do Nobel em que o criador do ARCH explica o modelo e seu uso."
              }
            ]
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
            "nota": "2ª ed. Baruch.",
            "tipo": "livro"
          },
          {
            "t": "MIT 18.S096",
            "a": "MIT",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/",
            "tipo": "aulas"
          },
          {
            "t": "MIT 15.401 Finance Theory I",
            "a": "Andrew Lo (MIT)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/",
            "livre": true,
            "nota": "Aulas gravadas sobre valor presente, renda fixa, opções, carteiras e CAPM."
          },
          {
            "t": "Options, Futures, and Other Derivatives",
            "a": "John C. Hull",
            "tipo": "livro",
            "isbn": "9780134472089",
            "nota": "10ª ed. Referência de mercado para derivativos."
          },
          {
            "t": "Investment Science",
            "a": "David Luenberger",
            "tipo": "livro",
            "isbn": "9780199740086",
            "nota": "2ª ed. Juros, duração, imunização e teoria de carteiras com rigor matemático."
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
            "onde": "Stefanica, seções 2.5 a 2.10",
            "fazer": "Exercícios do cap. 2 de Stefanica"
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
            "onde": "Stefanica (álgebra linear), cap. 3; Cambridge Stochastic Financial Models, parte Pricing contingent claims",
            "fazer": "Exercícios do cap. 3 de Stefanica (álgebra linear)"
          },
          {
            "id": "mat-financas-5",
            "t": "Fórmula de Black-Scholes e gregas",
            "d": "Variáveis lognormais, a fórmula de Black-Scholes, derivação neutra ao risco, gregas e hedge delta e gama.",
            "onde": "Stefanica, caps. 3 e 4; MIT 18.S096, aula 19",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Applications of Option-Pricing Theory: Twenty-Five Years Later",
                "a": "Robert C. Merton",
                "ano": 1997,
                "url": "https://www.nobelprize.org/uploads/2018/06/merton-lecture.pdf",
                "nota": "Palestra do Nobel sobre a fórmula de apreçamento de opções e seus usos."
              }
            ],
            "fazer": "Exercícios dos caps. 3 e 4 de Stefanica"
          },
          {
            "id": "mat-financas-6",
            "t": "Volatilidade implícita e bootstrapping",
            "d": "Método de Newton para calcular rendimento de títulos e volatilidade implícita, e bootstrapping da curva de juros zero.",
            "onde": "Stefanica, cap. 5",
            "fazer": "Exercícios do cap. 5 de Stefanica"
          },
          {
            "id": "mat-financas-7",
            "t": "Diferenças finitas e a EDP de Black-Scholes",
            "d": "Aproximar derivadas por diferenças finitas, calcular gregas numericamente e chegar à EDP de Black-Scholes e à equação do calor.",
            "onde": "Stefanica, cap. 7 e seção 8.8",
            "fazer": "Exercícios do cap. 7 de Stefanica"
          },
          {
            "id": "mat-financas-8",
            "t": "Carteiras ótimas e valor em risco",
            "d": "Multiplicadores de Lagrange, carteiras de variância mínima, teoria de Markowitz, modelos de fatores e VaR.",
            "onde": "Stefanica, cap. 9; Stefanica (álgebra linear), cap. 9; MIT 18.S096, aulas 7, 14 e 15",
            "fazer": "Problem Sets 6 e 7 do MIT 18.S096",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Foundations of Portfolio Theory",
                "a": "Harry M. Markowitz",
                "ano": 1990,
                "url": "https://www.nobelprize.org/uploads/2018/06/markowitz-lecture.pdf",
                "nota": "Palestra do Nobel em que Markowitz explica a teoria da carteira."
              }
            ]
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
            "isbn": "9780387249681",
            "tipo": "livro"
          },
          {
            "t": "Stochastic Calculus for Finance II",
            "a": "Steven Shreve",
            "isbn": "9780387401010",
            "tipo": "livro"
          },
          {
            "t": "MIT 18.S096 Topics in Mathematics with Applications in Finance",
            "a": "Peter Kempthorne e outros (MIT)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/",
            "livre": true,
            "nota": "Aulas 17 a 21 cobrem processos estocásticos, Itô, Black-Scholes e EDEs."
          },
          {
            "t": "Stochastic Differential Equations",
            "a": "Bernt Øksendal",
            "tipo": "livro",
            "isbn": "9783540047582",
            "nota": "6ª ed. Integral de Itô e EDEs sem depender de finanças."
          },
          {
            "t": "Financial Calculus",
            "a": "Martin Baxter e Andrew Rennie",
            "tipo": "livro",
            "isbn": "9780521552899",
            "nota": "Introdução curta ao apreçamento por martingais e mudança de medida."
          }
        ],
        "passos": [
          {
            "id": "mat-calcest-1",
            "t": "Modelo binomial sem arbitragem",
            "d": "Apreçamento por replicação em um e vários períodos e a medida neutra ao risco no modelo binomial.",
            "onde": "Shreve I, cap. 1 (The Binomial No-Arbitrage Pricing Model); Cambridge Stochastic Financial Models",
            "fazer": "Exercícios do cap. 1 de Shreve I"
          },
          {
            "id": "mat-calcest-2",
            "t": "Probabilidade no espaço de lançamentos de moeda",
            "d": "Espaços finitos, esperança condicional, martingais e processos de Markov no modelo binomial.",
            "onde": "Shreve I, cap. 2 (Probability Theory on Coin Toss Space); Cambridge Stochastic Financial Models, parte Martingales",
            "fazer": "Exercícios do cap. 2 de Shreve I"
          },
          {
            "id": "mat-calcest-3",
            "t": "Preços de estado e mudança de medida",
            "d": "Derivada de Radon-Nikodym e preços de estado no modelo binomial.",
            "onde": "Shreve I, cap. 3 (State Prices)",
            "fazer": "Exercícios do cap. 3 de Shreve I"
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
            "onde": "Shreve II, cap. 3; MIT 18.S096, aula 17; Cambridge Stochastic Financial Models, parte Brownian motion",
            "fazer": "Exercícios do cap. 3 de Shreve II"
          },
          {
            "id": "mat-calcest-6",
            "t": "Integral de Itô e fórmula de Itô-Doeblin",
            "d": "Integral de Itô para integrandos simples e gerais, a fórmula de Itô-Doeblin e o cálculo em várias dimensões.",
            "onde": "Shreve II, seções 4.2 a 4.4 e 4.6; MIT 18.S096, aula 18",
            "fazer": "Problem Set 8 do MIT 18.S096",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Stochastic Integral",
                "a": "Kiyosi Itô",
                "ano": 1944,
                "url": "https://www.jstage.jst.go.jp/article/pjab1912/20/8/20_8_519/_article",
                "nota": "O artigo em que Itô definiu a integral estocástica."
              }
            ]
          },
          {
            "id": "mat-calcest-7",
            "t": "Black-Scholes-Merton e apreçamento neutro ao risco",
            "d": "A equação de Black-Scholes-Merton, o teorema de Girsanov, a medida neutra ao risco e os teoremas fundamentais do apreçamento.",
            "onde": "Shreve II, seção 4.5 e cap. 5; MIT 18.S096, aula 19",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Derivatives in a Dynamic Environment",
                "a": "Myron S. Scholes",
                "ano": 1997,
                "url": "https://www.nobelprize.org/uploads/2018/06/scholes-lecture.pdf",
                "nota": "Palestra do Nobel sobre a origem do modelo de Black-Scholes e seus limites."
              }
            ],
            "fazer": "Exercícios do cap. 5 de Shreve II"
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
      },
      {
        "id": "mat-algebra",
        "titulo": "Álgebra: grupos, anéis e corpos",
        "resumo": "Grupos, quocientes, ações e teoremas de Sylow; anéis, ideais e fatoração; extensões de corpos, construções com régua e compasso e teoria de Galois.",
        "optativo": true,
        "passos": [
          {
            "id": "mat-algebra-1",
            "t": "Grupos, subgrupos e grupos cíclicos",
            "d": "Leis de composição, o grupo linear e o grupo simétrico, subgrupos de Z e grupos cíclicos.",
            "onde": "Artin, seções 2.1 a 2.4; MIT 18.701, sessões 1 a 3; Harvard E-222, aulas 1 e 2"
          },
          {
            "id": "mat-algebra-2",
            "t": "Homomorfismos, classes laterais e teorema de Lagrange",
            "d": "Homomorfismos e isomorfismos, núcleo e subgrupos normais, relações de equivalência, classes laterais e aritmética modular.",
            "onde": "Artin, seções 2.5 a 2.9; MIT 18.701, sessões 4 e 5; Harvard E-222, aulas 3 a 6",
            "fazer": "Problem Set 1 do MIT 18.701"
          },
          {
            "id": "mat-algebra-3",
            "t": "Correspondência, produtos e quocientes",
            "d": "O teorema da correspondência, grupos produto e grupos quociente.",
            "onde": "Artin, seções 2.10 a 2.12; MIT 18.701, sessões 6 e 7; Harvard E-222, aulas 7 e 8",
            "fazer": "Problem Set 2 do MIT 18.701"
          },
          {
            "id": "mat-algebra-4",
            "t": "Simetria e ações de grupos",
            "d": "Isometrias do plano, grupos finitos e discretos de simetria, ações de grupo, órbitas, estabilizadores e a fórmula de contagem.",
            "onde": "Artin, seções 6.1 a 6.9; MIT 18.701, sessões 16 a 21; Harvard E-222, aulas 14 a 20",
            "fazer": "Problem Set 6 do MIT 18.701"
          },
          {
            "id": "mat-algebra-5",
            "t": "Equação de classes, grupo simétrico e teoremas de Sylow",
            "d": "Teorema de Cayley, equação de classes, p-grupos, o grupo icosaédrico, conjugação no grupo simétrico e os teoremas de Sylow.",
            "onde": "Artin, seções 7.1 a 7.8; MIT 18.701, sessões 22 a 26; Harvard E-222, aulas 21 a 23; Cambridge, Groups, Rings and Modules, parte Groups",
            "fazer": "Problem Set 8 do MIT 18.701",
            "comp": [
              {
                "tipo": "texto",
                "t": "Consequences of the Sylow theorems",
                "a": "Keith Conrad",
                "url": "https://kconrad.math.uconn.edu/blurbs/grouptheory/sylowapp.pdf",
                "nota": "Usa os teoremas de Sylow para descrever grupos de ordens pequenas, com muitos exemplos resolvidos."
              }
            ]
          },
          {
            "id": "mat-algebra-6",
            "t": "Anéis, ideais e anéis quociente",
            "d": "Anéis comutativos e de polinômios, homomorfismos e ideais, anéis quociente, adjunção de elementos, corpo de frações e ideais maximais.",
            "onde": "Artin, seções 11.1 a 11.8; MIT 18.702, sessões 7 a 9; Harvard E-222, aulas 24 a 32; USP MAT0264, item 1",
            "fazer": "Problem Set 3 do MIT 18.702"
          },
          {
            "id": "mat-algebra-7",
            "t": "Fatoração em domínios",
            "d": "Domínios euclidianos, de ideais principais e de fatoração única, lema de Gauss, fatoração de polinômios inteiros e primos de Gauss.",
            "onde": "Artin, seções 12.1 a 12.5; MIT 18.702, sessões 10 a 14; Harvard E-222, aulas 33 e 34; USP MAT0264, itens 2 e 3",
            "fazer": "Problem Set 4 do MIT 18.702",
            "comp": [
              {
                "tipo": "texto",
                "t": "Why isn't the fundamental theorem of arithmetic obvious?",
                "a": "Timothy Gowers",
                "ano": 2011,
                "url": "https://gowers.wordpress.com/2011/11/13/why-isnt-the-fundamental-theorem-of-arithmetic-obvious/",
                "nota": "Explica por que a fatoração única exige prova, com anéis parecidos com Z onde ela falha."
              }
            ]
          },
          {
            "id": "mat-algebra-8",
            "t": "Inteiros quadráticos e fatoração de ideais",
            "d": "Inteiros algébricos em corpos quadráticos, a falha da fatoração única em Z[√-5], multiplicação e fatoração de ideais e o grupo de classes.",
            "onde": "Artin, seções 13.1 a 13.8; MIT 18.702, sessões 15 a 18; Harvard E-222, aulas 35 e 36",
            "fazer": "Exercícios da seção 13.11 do Artin"
          },
          {
            "id": "mat-algebra-9",
            "t": "Extensões de corpos, régua e compasso e corpos finitos",
            "d": "Elementos algébricos e transcendentes, grau de uma extensão, construções com régua e compasso, adjunção de raízes e corpos finitos.",
            "onde": "Artin, seções 15.1 a 15.8; MIT 18.702, sessões 26 a 30; USP MAT0264, itens 4 e 5",
            "fazer": "Problem Set 6 do MIT 18.702"
          },
          {
            "id": "mat-algebra-10",
            "t": "Teoria de Galois",
            "d": "Funções simétricas e discriminante, corpos de decomposição, extensões galoisianas, o teorema principal, equações cúbicas e quárticas, raízes da unidade e a quíntica.",
            "onde": "Artin, cap. 16; MIT 18.702, sessões 31 a 39",
            "fazer": "Problem Sets 8 e 9 do MIT 18.702",
            "comp": [
              {
                "tipo": "texto",
                "t": "Galois groups of cubics and quartics (not in characteristic 2)",
                "a": "Keith Conrad",
                "url": "https://kconrad.math.uconn.edu/blurbs/galoistheory/cubicquartic.pdf",
                "nota": "Calcula grupos de Galois de cúbicas e quárticas, o exemplo concreto do teorema principal."
              }
            ]
          }
        ],
        "fontes": [
          {
            "tipo": "livro",
            "t": "Algebra",
            "a": "Michael Artin",
            "isbn": "9780132413770",
            "nota": "2ª ed. Livro do MIT 18.701 e 18.702, e está na bibliografia de MAT0264 (USP) e de Groups, Rings and Modules (Cambridge)."
          },
          {
            "tipo": "aulas",
            "t": "Abstract Algebra (Math E-222)",
            "a": "Benedict Gross (Harvard)",
            "livre": true,
            "url": "https://cosmolearning.org/courses/abstract-algebra/",
            "nota": "Gravação do curso Math 122 de Harvard. 38 aulas que seguem o Artin, de grupos e ações até anéis, fatoração e inteiros algébricos."
          },
          {
            "tipo": "site",
            "t": "18.701 Algebra I",
            "a": "MIT OpenCourseWare",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-701-algebra-i-fall-2010/",
            "nota": "Calendário com leituras do Artin e listas de exercícios. A continuação, 18.702, cobre anéis, corpos e Galois."
          },
          {
            "tipo": "livro",
            "t": "Elementos de Álgebra",
            "a": "Arnaldo Garcia e Yves Lequain",
            "nota": "IMPA, Projeto Euclides. Texto em português na bibliografia de MAT0264 (USP)."
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/18-701-algebra-i-fall-2010/pages/calendar/",
          "https://ocw.mit.edu/courses/18-701-algebra-i-fall-2010/pages/readings/",
          "https://ocw.mit.edu/courses/18-701-algebra-i-fall-2010/pages/assignments/",
          "https://ocw.mit.edu/courses/18-702-algebra-ii-spring-2011/pages/calendar/",
          "https://ocw.mit.edu/courses/18-702-algebra-ii-spring-2011/pages/assignments/",
          "https://www.pearson.com/en-us/subject-catalog/p/algebra-classic-version/P200000006078/9780134689609",
          "https://cosmolearning.org/courses/abstract-algebra/",
          "https://legacy-www.math.harvard.edu/archive/122_fall_03/index.html",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0264",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0213",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-numeros",
        "titulo": "Teoria dos números",
        "resumo": "Divisibilidade, congruências, raízes primitivas, reciprocidade quadrática, funções aritméticas, distribuição dos primos, frações contínuas e equações diofantinas.",
        "optativo": true,
        "passos": [
          {
            "id": "mat-numeros-1",
            "t": "Divisibilidade, mdc e fatoração única",
            "d": "Divisão euclidiana, mdc e algoritmo de Euclides, equações ax + by = c, primos e o teorema fundamental da aritmética.",
            "onde": "Niven, Zuckerman e Montgomery, cap. 1 (Divisibility); MIT 18.781, aulas 1 e 2; Borcherds, aulas 3 a 5",
            "fazer": "Problem Set 1 do MIT 18.781"
          },
          {
            "id": "mat-numeros-2",
            "t": "Congruências e os teoremas de Fermat, Euler e Wilson",
            "d": "Aritmética modular, a função phi de Euler e os teoremas de Fermat, Euler e Wilson.",
            "onde": "Niven, Zuckerman e Montgomery, cap. 2 (Congruences); MIT 18.781, aulas 3 e 4; Borcherds, aulas 9 a 12 e 14",
            "fazer": "Problem Set 2 do MIT 18.781"
          },
          {
            "id": "mat-numeros-3",
            "t": "Congruências lineares, teorema chinês do resto e lema de Hensel",
            "d": "Congruências lineares e sistemas, o teorema chinês do resto e o levantamento de soluções módulo p para potências de p.",
            "onde": "Niven, Zuckerman e Montgomery, cap. 2; MIT 18.781, aulas 5 e 6; Borcherds, aulas 13 e 19"
          },
          {
            "id": "mat-numeros-4",
            "t": "Primalidade, fatoração e RSA",
            "d": "Exponenciação modular rápida, pseudoprimos e testes de primalidade, métodos de fatoração e o criptossistema RSA.",
            "onde": "Niven, Zuckerman e Montgomery, cap. 2; MIT 18.781, aula 6; Borcherds, aulas 15 a 18; Cambridge Number Theory, partes Primality testing e Factorization",
            "fazer": "Problem Set 3 do MIT 18.781",
            "comp": [
              {
                "tipo": "artigo",
                "t": "PRIMES is in P",
                "a": "Agrawal, Kayal e Saxena",
                "ano": 2004,
                "url": "https://annals.math.princeton.edu/2004/160-2/p12",
                "nota": "Mostra que testar primalidade cabe em tempo polinomial usando só congruências entre polinômios."
              }
            ]
          },
          {
            "id": "mat-numeros-5",
            "t": "Ordem e raízes primitivas",
            "d": "Ordem de um elemento, congruências módulo primo, raízes primitivas para primos e potências de primos e índices.",
            "onde": "Niven, Zuckerman e Montgomery, cap. 2; MIT 18.781, aulas 7 e 8; Borcherds, aulas 21, 23 e 24",
            "fazer": "Problem Set 4 do MIT 18.781"
          },
          {
            "id": "mat-numeros-6",
            "t": "Resíduos quadráticos e reciprocidade quadrática",
            "d": "Símbolo de Legendre, critério de Euler, lema de Gauss, a lei de reciprocidade quadrática e o símbolo de Jacobi.",
            "onde": "Niven, Zuckerman e Montgomery, cap. 3 (Quadratic Reciprocity and Quadratic Forms); MIT 18.781, aulas 10 a 12; Borcherds, aulas 31 a 35",
            "fazer": "Problem Set 5 do MIT 18.781"
          },
          {
            "id": "mat-numeros-7",
            "t": "Funções aritméticas e inversão de Möbius",
            "d": "Funções multiplicativas, número e soma de divisores, a função de Möbius e a fórmula de inversão.",
            "onde": "Niven, Zuckerman e Montgomery, cap. 4 (Some Functions of Number Theory); MIT 18.781, aulas 14 e 15; Borcherds, aula 6; USP MAT0164, item 5",
            "fazer": "Problem Set 6 do MIT 18.781"
          },
          {
            "id": "mat-numeros-8",
            "t": "Distribuição dos primos",
            "d": "Infinitude dos primos, divergência da soma dos inversos dos primos, teorema de Chebyshev, função zeta e os enunciados do teorema dos números primos e do teorema de Dirichlet.",
            "onde": "Niven, Zuckerman e Montgomery, cap. 8 (Primes and Multiplicative Number Theory); MIT 18.781, aula 13; Cambridge Number Theory, parte Distribution of the primes; Borcherds, aulas 45 a 49",
            "comp": [
              {
                "tipo": "artigo",
                "t": "On the Number of Prime Numbers less than a Given Quantity",
                "a": "Bernhard Riemann",
                "ano": 1859,
                "url": "https://www.claymath.org/wp-content/uploads/2023/04/Wilkins-translation.pdf",
                "nota": "O artigo curto que liga a contagem dos primos aos zeros da função zeta, na tradução de David Wilkins."
              }
            ]
          },
          {
            "id": "mat-numeros-9",
            "t": "Frações contínuas e equação de Pell",
            "d": "Frações contínuas finitas e infinitas, aproximação de irracionais, frações periódicas, irracionais quadráticos e a equação x² - dy² = 1.",
            "onde": "Niven, Zuckerman e Montgomery, seções 7.1 a 7.8; MIT 18.781, aulas 20 a 23; Borcherds, aula 37",
            "fazer": "Problem Sets 8 e 9 do MIT 18.781"
          },
          {
            "id": "mat-numeros-10",
            "t": "Equações diofantinas e somas de quadrados",
            "d": "Ternos pitagóricos, descida de Fermat, somas de dois e de quatro quadrados e pontos racionais em cônicas.",
            "onde": "Niven, Zuckerman e Montgomery, cap. 5 (Some Diophantine Equations); MIT 18.781, aulas 19 e 24 a 26; Borcherds, aulas 43 e 44"
          }
        ],
        "fontes": [
          {
            "tipo": "livro",
            "t": "An Introduction to the Theory of Numbers",
            "a": "Niven, Zuckerman e Montgomery",
            "isbn": "9780471625469",
            "nota": "5ª ed. Leitura recomendada do MIT 18.781 e na bibliografia de MAT0164 (USP)."
          },
          {
            "tipo": "livro",
            "t": "Introdução à Teoria dos Números",
            "a": "José Plínio de Oliveira Santos",
            "nota": "IMPA. Texto em português na bibliografia de MAT0164 (USP)."
          },
          {
            "tipo": "texto",
            "t": "18.781 Theory of Numbers, notas de aula",
            "a": "MIT OpenCourseWare",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-781-theory-of-numbers-spring-2012/pages/lecture-notes/",
            "nota": "Notas de cada aula. As nove listas, com soluções, ficam na página Assignments do curso."
          },
          {
            "tipo": "aulas",
            "t": "Introduction to number theory (Berkeley Math 115)",
            "a": "Richard Borcherds",
            "livre": true,
            "url": "https://www.youtube.com/playlist?list=PL8yHsr3EFj53L8sMbzIhhXSAOpuZ1Fov8",
            "nota": "53 aulas gravadas, do algoritmo de Euclides ao teorema dos números primos e ao teorema de Dirichlet."
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/18-781-theory-of-numbers-spring-2012/pages/calendar/",
          "https://ocw.mit.edu/courses/18-781-theory-of-numbers-spring-2012/pages/syllabus/",
          "https://ocw.mit.edu/courses/18-781-theory-of-numbers-spring-2012/pages/assignments/",
          "https://www.wiley-vch.de/de/fachgebiete/mathematik-und-statistik/an-introduction-to-the-theory-of-numbers-978-0-471-62546-9",
          "https://www.youtube.com/playlist?list=PL8yHsr3EFj53L8sMbzIhhXSAOpuZ1Fov8",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0164",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-complexa",
        "titulo": "Análise complexa",
        "resumo": "Derivada complexa e equações de Cauchy-Riemann, integração de contorno, fórmula de Cauchy, séries de Laurent, resíduos, transformações conformes e princípio do argumento.",
        "optativo": true,
        "passos": [
          {
            "id": "mat-complexa-1",
            "t": "Números complexos e o plano",
            "d": "Álgebra e geometria dos complexos, forma polar, raízes da unidade e noções de topologia do plano.",
            "onde": "Beck e outros, cap. 1; MIT 18.04, tópico 1, sessões 1 e 2; Bonfert-Taylor, semana 1",
            "fazer": "Problem Set 1 do MIT 18.04"
          },
          {
            "id": "mat-complexa-2",
            "t": "Derivada complexa e equações de Cauchy-Riemann",
            "d": "Limites e continuidade, derivada complexa, funções holomorfas e as equações de Cauchy-Riemann.",
            "onde": "Beck e outros, cap. 2; MIT 18.04, tópico 2, sessões 3 a 6; Bonfert-Taylor, semana 3, aulas 1 e 2",
            "fazer": "Problem Set 2 do MIT 18.04"
          },
          {
            "id": "mat-complexa-3",
            "t": "Funções elementares e transformações de Möbius",
            "d": "Exponencial e funções trigonométricas, ramos do logaritmo e potências complexas, transformações de Möbius e projeção estereográfica.",
            "onde": "Beck e outros, cap. 3; Bonfert-Taylor, semana 3, aulas 3 e 4, e semana 4, aulas 3 e 4",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Phase Plots of Complex Functions: a Journey in Illustration",
                "a": "Elias Wegert",
                "ano": 2010,
                "url": "https://arxiv.org/abs/1007.2295",
                "nota": "Ensina a ler funções complexas por gráficos de fase, onde zeros, polos e ramos viram padrões de cor."
              }
            ]
          },
          {
            "id": "mat-complexa-4",
            "t": "Integração de contorno e teorema de Cauchy",
            "d": "Integrais sobre caminhos, primitivas, independência do caminho e o teorema de Cauchy.",
            "onde": "Beck e outros, seções 4.1 a 4.3; MIT 18.04, tópico 3, sessões 8 e 9; Bonfert-Taylor, semana 5, aulas 1 a 4",
            "fazer": "Problem Set 3 do MIT 18.04"
          },
          {
            "id": "mat-complexa-5",
            "t": "Fórmula integral de Cauchy e consequências",
            "d": "Fórmula de Cauchy para a função e suas derivadas, teorema de Liouville, teorema fundamental da álgebra, teorema de Morera e princípio do módulo máximo.",
            "onde": "Beck e outros, seção 4.4 e cap. 5; MIT 18.04, tópico 4, sessões 10 a 12; Bonfert-Taylor, semana 5, aula 5; USP MAT0225, item 3",
            "fazer": "Problem Set 4 do MIT 18.04"
          },
          {
            "id": "mat-complexa-6",
            "t": "Funções harmônicas",
            "d": "Partes real e imaginária de funções analíticas, conjugadas harmônicas, propriedade do valor médio e princípio do máximo.",
            "onde": "Beck e outros, cap. 6; MIT 18.04, tópico 5, sessões 13 e 16",
            "fazer": "Exam 1 do MIT 18.04"
          },
          {
            "id": "mat-complexa-7",
            "t": "Séries de potências, Taylor e Laurent",
            "d": "Convergência uniforme, raio de convergência, séries de Taylor, zeros isolados e princípio da identidade, séries de Laurent.",
            "onde": "Beck e outros, caps. 7 e 8; MIT 18.04, tópico 7, sessões 18 a 20; Bonfert-Taylor, semana 6, aulas 1 a 3, e semana 7, aula 1; USP MAT0225, item 4",
            "comp": [
              {
                "tipo": "aula",
                "t": "But what is the Riemann hypothesis? Visualizing the zeta function",
                "a": "Grant Sanderson (3Blue1Brown)",
                "url": "https://www.youtube.com/watch?v=sD0NjbwqlYw",
                "nota": "Mostra como a função zeta se estende para além da região onde a série converge."
              }
            ]
          },
          {
            "id": "mat-complexa-8",
            "t": "Singularidades e teorema dos resíduos",
            "d": "Classificação de singularidades isoladas, cálculo de resíduos e o teorema dos resíduos.",
            "onde": "Beck e outros, seções 9.1 e 9.2; MIT 18.04, tópico 8, sessões 21 a 23; Bonfert-Taylor, semana 7, aulas 2 a 4; USP MAT0225, item 5",
            "fazer": "Problem Set 6 do MIT 18.04"
          },
          {
            "id": "mat-complexa-9",
            "t": "Integrais reais por resíduos",
            "d": "Integrais trigonométricas e impróprias, lema de Jordan e integrais com cortes de ramo.",
            "onde": "MIT 18.04, tópico 9, sessões 24 a 26; Bonfert-Taylor, semana 7, aulas 5 e 6; Cambridge Complex Analysis, parte The residue theorem",
            "fazer": "Problem Set 7 do MIT 18.04"
          },
          {
            "id": "mat-complexa-10",
            "t": "Transformações conformes e princípio do argumento",
            "d": "Mapas conformes e suas aplicações, princípio do argumento, teorema de Rouché e teorema da aplicação aberta.",
            "onde": "MIT 18.04, tópicos 10 e 11, sessões 27 a 35; Beck e outros, seção 9.3; Bonfert-Taylor, semana 4, aulas 2 e 5",
            "fazer": "Problem Sets 8 e 9 do MIT 18.04"
          }
        ],
        "fontes": [
          {
            "tipo": "livro",
            "t": "A First Course in Complex Analysis",
            "a": "Beck, Marchesi, Pixton e Sabalka",
            "livre": true,
            "url": "https://matthbeck.github.io/complex.html",
            "nota": "Versão 1.6, licença CC BY. Escrito para um semestre de graduação e indicado como leitura no MIT 18.04."
          },
          {
            "tipo": "aulas",
            "t": "Introduction to Complex Analysis",
            "a": "Petra Bonfert-Taylor (Wesleyan)",
            "livre": true,
            "url": "https://www.youtube.com/playlist?list=PLi7yHjesblV0sSfZzWdSUXGO683n_nJdQ",
            "nota": "36 aulas em sete semanas, as mesmas do curso dela no Coursera."
          },
          {
            "tipo": "texto",
            "t": "18.04 Complex Variables with Applications, notas de aula",
            "a": "Jeremy Orloff (MIT OpenCourseWare)",
            "livre": true,
            "url": "https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/pages/lecture-notes/",
            "nota": "Notas por tópico, com nove listas e as provas resolvidas."
          },
          {
            "tipo": "livro",
            "t": "Complex Analysis",
            "a": "Elias Stein e Rami Shakarchi",
            "isbn": "9780691113852",
            "nota": "Princeton Lectures in Analysis II. Mais rigoroso, para ir além do curso."
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/pages/calendar/",
          "https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/pages/lecture-notes/",
          "https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/pages/syllabus/",
          "https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/pages/problem-sets-and-solutions/",
          "https://matthbeck.github.io/papers/complex.pdf",
          "https://www.youtube.com/playlist?list=PLi7yHjesblV0sSfZzWdSUXGO683n_nJdQ",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAT0225",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      },
      {
        "id": "mat-combinatoria",
        "titulo": "Combinatória e teoria dos grafos",
        "resumo": "Contagem, partições, permutações, inclusão e exclusão e funções geradoras; grafos, árvores, emparelhamentos, conectividade, coloração, planaridade e teoria de Ramsey.",
        "optativo": true,
        "passos": [
          {
            "id": "mat-combinatoria-1",
            "t": "Casa dos pombos, indução e contagem elementar",
            "d": "Princípio da casa dos pombos, indução, regras da soma e do produto, permutações e subconjuntos.",
            "onde": "Bóna, caps. 1 a 3; MIT 18.314, sessões 1 a 3",
            "fazer": "Problem Set 1 do MIT 18.314"
          },
          {
            "id": "mat-combinatoria-2",
            "t": "Teorema binomial, composições e partições",
            "d": "Coeficientes binomiais e multinomiais, composições, partições de inteiros e de conjuntos.",
            "onde": "Bóna, caps. 4 e 5; MIT 18.314, sessões 4 a 7",
            "fazer": "Problem Set 2 do MIT 18.314"
          },
          {
            "id": "mat-combinatoria-3",
            "t": "Permutações e ciclos",
            "d": "Decomposição em ciclos, tipo de ciclo e números de Stirling de primeira espécie.",
            "onde": "Bóna, cap. 6; MIT 18.314, sessões 8 a 10",
            "fazer": "Problem Set 3 do MIT 18.314"
          },
          {
            "id": "mat-combinatoria-4",
            "t": "Inclusão e exclusão",
            "d": "O princípio de inclusão e exclusão e aplicações como permutações sem ponto fixo e funções sobrejetoras.",
            "onde": "Bóna, cap. 7; MIT 18.314, sessões 11 e 12",
            "fazer": "Problem Set 4 do MIT 18.314"
          },
          {
            "id": "mat-combinatoria-5",
            "t": "Funções geradoras",
            "d": "Funções geradoras ordinárias e exponenciais, recorrências, números de Catalan e partições.",
            "onde": "Bóna, cap. 8; MIT 18.314, sessões 12 a 19",
            "fazer": "Problem Sets 5 a 7 do MIT 18.314",
            "comp": [
              {
                "tipo": "texto",
                "t": "generatingfunctionology",
                "a": "Herbert Wilf",
                "url": "https://www2.math.upenn.edu/~wilf/DownldGF.html",
                "nota": "Livro curto e gratuito que trata funções geradoras como ferramenta para contar e resolver recorrências."
              }
            ]
          },
          {
            "id": "mat-combinatoria-6",
            "t": "Grafos, graus e passeios eulerianos",
            "d": "Definições, graus, isomorfismo, passeios eulerianos e ciclos hamiltonianos.",
            "onde": "Bóna, cap. 9; MIT 18.314, sessões 20 e 21; Feofiloff, Kohayakawa e Wakabayashi, cap. 1; Diestel, aulas 1 a 3",
            "fazer": "Problem Set 8 do MIT 18.314",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Solutio problematis ad geometriam situs pertinentis",
                "a": "Leonhard Euler",
                "ano": 1741,
                "url": "https://scholarlycommons.pacific.edu/euler-works/53/",
                "nota": "O problema das pontes de Königsberg, com tradução para o inglês no Euler Archive."
              }
            ]
          },
          {
            "id": "mat-combinatoria-7",
            "t": "Árvores e árvores geradoras",
            "d": "Caracterizações de árvores, contagem de árvores rotuladas, árvore geradora de peso mínimo e o teorema matriz-árvore.",
            "onde": "Bóna, cap. 10; MIT 18.314, sessões 22 a 26; Diestel, aulas 4 e 5",
            "fazer": "Problem Set 9 do MIT 18.314"
          },
          {
            "id": "mat-combinatoria-8",
            "t": "Emparelhamentos e conectividade",
            "d": "Grafos bipartidos, teoremas de Hall e de König, quadrados latinos e o teorema de Menger.",
            "onde": "Bóna, cap. 11; MIT 18.314, sessões 26 a 31; Feofiloff, Kohayakawa e Wakabayashi, cap. 4; Diestel, aulas 6, 8 e 9; Cambridge Graph Theory, parte Connectivity and matchings",
            "fazer": "Problem Set 10 do MIT 18.314"
          },
          {
            "id": "mat-combinatoria-9",
            "t": "Coloração e grafos planares",
            "d": "Número cromático e polinômio cromático, fórmula de Euler, poliedros, teorema de Kuratowski e coloração de mapas.",
            "onde": "Bóna, cap. 12; MIT 18.314, sessões 32 a 36; Feofiloff, Kohayakawa e Wakabayashi, caps. 3 e 5; Diestel, aulas 10 a 14",
            "fazer": "Problem Set 11 do MIT 18.314"
          },
          {
            "id": "mat-combinatoria-10",
            "t": "Teoria de Ramsey",
            "d": "O teorema de Ramsey, números de Ramsey e uma prova probabilística de cota inferior.",
            "onde": "Bóna, cap. 13; MIT 18.314, sessões 37 e 38; Diestel, aulas 21 e 22",
            "fazer": "Problem Set 12 do MIT 18.314"
          }
        ],
        "fontes": [
          {
            "tipo": "livro",
            "t": "A Walk Through Combinatorics",
            "a": "Miklós Bóna",
            "isbn": "9789813148840",
            "nota": "4ª ed. Livro do MIT 18.211 e 18.314, cobre a parte de contagem e a de grafos."
          },
          {
            "tipo": "livro",
            "t": "Uma Introdução Sucinta à Teoria dos Grafos",
            "a": "Feofiloff, Kohayakawa e Wakabayashi",
            "livre": true,
            "url": "https://www.ime.usp.br/~pf/teoriadosgrafos/",
            "nota": "Escrito por professores do IME-USP e na bibliografia de MAC0320. PDF gratuito."
          },
          {
            "tipo": "aulas",
            "t": "Basic graph theory lectures",
            "a": "Reinhard Diestel (Universidade de Hamburgo)",
            "livre": true,
            "url": "https://www.youtube.com/playlist?list=PL_qO0UBYKVJ1myNZdh3j27fniqRtHYifm",
            "nota": "28 aulas gravadas em 2023/24, baseadas no livro Graph Theory do próprio Diestel."
          },
          {
            "tipo": "aulas",
            "t": "Introduction to Combinatorics",
            "a": "N. Narayanan (IIT Madras, NPTEL)",
            "livre": true,
            "url": "https://www.youtube.com/playlist?list=PLEAYkSg4uSQ0ZqCkdrqWP-gy8J7f7E6HD",
            "nota": "Curso gravado que começa pela casa dos pombos e pela contagem básica."
          }
        ],
        "base": [
          "https://ocw.mit.edu/courses/18-314-combinatorial-analysis-fall-2014/pages/readings/",
          "https://ocw.mit.edu/courses/18-314-combinatorial-analysis-fall-2014/pages/assignments/",
          "https://yufeizhao.com/211/",
          "https://math.mit.edu/~apost/courses/18.211_2019",
          "https://www.ime.usp.br/~pf/teoriadosgrafos/",
          "https://diestel-graph-theory.com/",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAC0320",
          "https://www.maths.cam.ac.uk/undergrad/course/schedules.pdf"
        ]
      }
    ]
  },
  {
    "id": "fis",
    "nome": "Física",
    "resumo": "Do primeiro curso de física da graduação ao núcleo do bacharelado: mecânica, ondas, eletromagnetismo, relatividade e quântica.",
    "consultados": "USP (IF, Bacharelado em Física), Unicamp (IFGW, curso 4), MIT (Course 8 e OCW), Cambridge (Natural Sciences Tripos, Physics) e Berkeley.",
    "topicos": [
      {
        "id": "fis-mecanica",
        "titulo": "Mecânica newtoniana",
        "resumo": "Cinemática, leis de Newton, energia, momento, colisões, gravitação e rotação. É o primeiro semestre de física em todos os programas consultados.",
        "fontes": [
          {
            "t": "Curso de Física Básica 1: Mecânica",
            "a": "H. Moysés Nussenzveig",
            "isbn": "9788521202981",
            "nota": "4ª ed. (Blucher). USP (4302111).",
            "tipo": "livro"
          },
          {
            "t": "MIT 8.01SC Classical Mechanics",
            "a": "Deepto Chakrabarty, Peter Dourmashkin e outros (MIT)",
            "url": "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/",
            "nota": "Fall 2016. Lições curtas em vídeo, problem sets com solução e um livro-texto online.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "An Introduction to Mechanics",
            "a": "Daniel Kleppner e Robert Kolenkow",
            "isbn": "9780521198110",
            "nota": "2ª ed. (Cambridge). Mesmo conteúdo com problemas mais exigentes.",
            "tipo": "livro"
          },
          {
            "t": "PHYS 200: Fundamentals of Physics I",
            "a": "Ramamurti Shankar (Yale)",
            "url": "https://oyc.yale.edu/physics/phys-200",
            "nota": "24 aulas gravadas: mecânica, relatividade, oscilações, fluidos e termodinâmica.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "The Feynman Lectures on Physics, v. I",
            "a": "Richard Feynman, Robert Leighton e Matthew Sands",
            "url": "https://www.feynmanlectures.caltech.edu/I_toc.html",
            "nota": "Leitura paralela, grátis no site da Caltech.",
            "tipo": "livro",
            "livre": true
          },
          {
            "t": "Lições de Física",
            "a": "Universo Narrado",
            "tipo": "aulas",
            "url": "https://universonarrado.com.br/cursos/licoes-de-fisica",
            "nota": "Curso pago em português, de nível médio. Serve de primeira passada, antes do livro ou das aulas universitárias."
          }
        ],
        "passos": [
          {
            "id": "fis-mecanica-1",
            "t": "Movimento em uma dimensão",
            "d": "Grandezas e unidades, vetores, posição, velocidade e aceleração como derivadas, movimento uniformemente acelerado. Usa Cálculo de uma variável.",
            "onde": "Nussenzveig v. 1, caps. 1 e 2; MIT 8.01SC, revisão Vectors e semana 1 (Kinematics); Yale PHYS 200, aulas 1 e 2",
            "fazer": "Problem Set 1 do MIT 8.01SC"
          },
          {
            "id": "fis-mecanica-2",
            "t": "Movimento em duas dimensões e movimento circular",
            "d": "Lançamento de projéteis, movimento circular uniforme e não uniforme, aceleração centrípeta.",
            "onde": "Nussenzveig v. 1, cap. 3; MIT 8.01SC, semana 3 (Circular Motion)",
            "fazer": "Problem Set 3 do MIT 8.01SC"
          },
          {
            "id": "fis-mecanica-3",
            "t": "Leis de Newton e aplicações",
            "d": "As três leis, diagramas de corpo livre, atrito, arrasto e vínculos.",
            "onde": "Nussenzveig v. 1, caps. 4 e 5; MIT 8.01SC, semanas 2 e 4; Yale PHYS 200, aulas 3 e 4",
            "fazer": "Problem Sets 2 e 4 do MIT 8.01SC",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 9: Newton's Laws of Dynamics",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_09.html",
                "nota": "Feynman deduz as leis a partir de exemplos e integra o movimento numericamente."
              }
            ]
          },
          {
            "id": "fis-mecanica-4",
            "t": "Trabalho e energia",
            "d": "Teorema trabalho-energia, forças conservativas, energia potencial e conservação da energia. Usa Cálculo de várias variáveis para integral de linha e gradiente.",
            "onde": "Nussenzveig v. 1, caps. 6 e 7; MIT 8.01SC, semanas 7 e 8; Yale PHYS 200, aulas 5 e 6",
            "fazer": "Problem Sets 7 e 8 do MIT 8.01SC",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 4: Conservation of Energy",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_04.html",
                "nota": "A conservação da energia apresentada como contabilidade, antes de qualquer fórmula."
              }
            ]
          },
          {
            "id": "fis-mecanica-5",
            "t": "Momento linear e sistemas de partículas",
            "d": "Impulso, centro de massa, conservação do momento e sistemas de massa variável, como foguetes.",
            "onde": "Nussenzveig v. 1, cap. 8; MIT 8.01SC, semanas 5 e 6; Yale PHYS 200, aula 8",
            "fazer": "Problem Sets 5 e 6 do MIT 8.01SC"
          },
          {
            "id": "fis-mecanica-6",
            "t": "Colisões",
            "d": "Colisões elásticas e inelásticas em uma e duas dimensões, referencial do centro de massa.",
            "onde": "Nussenzveig v. 1, cap. 9; MIT 8.01SC, semana 9 (Collision Theory)",
            "fazer": "Problem Set 9 do MIT 8.01SC"
          },
          {
            "id": "fis-mecanica-7",
            "t": "Gravitação",
            "d": "Lei da gravitação universal, leis de Kepler, órbitas e energia gravitacional.",
            "onde": "Nussenzveig v. 1, cap. 10; MIT 8.01SC, livro online, cap. 25 (Celestial Mechanics); Yale PHYS 200, aula 7",
            "fazer": "Exercícios do cap. 10 do Nussenzveig v. 1",
            "comp": [
              {
                "tipo": "palestra",
                "t": "The Law of Gravitation: an example of physical law",
                "a": "Richard Feynman",
                "ano": 1964,
                "url": "https://www.feynmanlectures.caltech.edu/messenger.html",
                "nota": "Primeira das Messenger Lectures de Cornell, gravada em 1964."
              },
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 7: The Theory of Gravitation",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_07.html",
                "nota": "De Kepler a Newton e às medidas de G, em linguagem de primeiro ano."
              }
            ]
          },
          {
            "id": "fis-mecanica-8",
            "t": "Rotação em torno de eixo fixo",
            "d": "Cinemática angular, momento de inércia, torque e energia de rotação.",
            "onde": "Nussenzveig v. 1, cap. 11; MIT 8.01SC, semana 10 (Rotational Motion); Yale PHYS 200, aulas 9 e 10",
            "fazer": "Problem Set 10 do MIT 8.01SC"
          },
          {
            "id": "fis-mecanica-9",
            "t": "Momento angular, rolamento e corpo rígido",
            "d": "Conservação do momento angular, rolamento com e sem deslizamento, giroscópio e precessão.",
            "onde": "Nussenzveig v. 1, caps. 11 e 12; MIT 8.01SC, semanas 11 e 12 e livro online, cap. 22; Yale PHYS 200, aula 11",
            "fazer": "Problem Sets 11 e 12 do MIT 8.01SC"
          },
          {
            "id": "fis-mecanica-10",
            "t": "Referenciais não inerciais",
            "d": "Forças de inércia, força centrífuga e de Coriolis, efeitos da rotação da Terra. A USP trata no início de Física II.",
            "onde": "Nussenzveig v. 1, cap. 13; MIT 8.01SC, livro online, cap. 31",
            "fazer": "Exercícios do cap. 13 do Nussenzveig v. 1"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302111",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302112",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/",
          "https://oyc.yale.edu/physics/phys-200",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://physics.berkeley.edu/academics/undergraduate-degree/the-major-and-minor-program/4-year-planned-program",
          "https://www.blucher.com.br/curso-de-fisica-basica_9788521202981",
          "https://assets.cambridge.org/97805211/98110/frontmatter/9780521198110_frontmatter.pdf"
        ]
      },
      {
        "id": "fis-ondas",
        "titulo": "Fluidos, oscilações e ondas",
        "resumo": "Hidrostática e hidrodinâmica, oscilador harmônico, oscilações amortecidas, forçadas e acopladas, e ondas mecânicas. Corresponde a Física II da USP, à F 228 da Unicamp e à primeira metade do MIT 8.03.",
        "fontes": [
          {
            "t": "Curso de Física Básica 2: Fluidos, Oscilações e Ondas, Calor",
            "a": "H. Moysés Nussenzveig",
            "isbn": "9788521202998",
            "nota": "4ª ed. (Blucher). USP (4302112).",
            "tipo": "livro"
          },
          {
            "t": "MIT 8.03SC Physics III: Vibrations and Waves",
            "a": "Yen-Jie Lee (MIT)",
            "url": "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/",
            "nota": "Fall 2016. 23 aulas em vídeo e 10 problem sets, na ordem do livro de Georgi.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "The Physics of Waves",
            "a": "Howard Georgi",
            "isbn": "9780136656210",
            "url": "https://sites.harvard.edu/hgeorgi/physics-of-wave-files/",
            "nota": "O autor distribui o livro em PDF no site de Harvard.",
            "tipo": "livro",
            "livre": true
          },
          {
            "t": "Vibrations and Waves",
            "a": "A. P. French",
            "isbn": "9780393099362",
            "nota": "Coleção MIT Introductory Physics. Mais curto que o Georgi.",
            "tipo": "livro"
          },
          {
            "t": "Lições de Física",
            "a": "Universo Narrado",
            "tipo": "aulas",
            "url": "https://universonarrado.com.br/cursos/licoes-de-fisica",
            "nota": "Curso pago em português, de nível médio. Serve de primeira passada, antes do livro ou das aulas universitárias."
          }
        ],
        "passos": [
          {
            "id": "fis-ondas-1",
            "t": "Estática dos fluidos",
            "d": "Pressão, princípio de Pascal, empuxo e equilíbrio de corpos flutuantes.",
            "onde": "Nussenzveig v. 2, cap. 1; MIT 8.01SC, livro online, cap. 27 (Static Fluids)",
            "fazer": "Exercícios do cap. 1 do Nussenzveig v. 2"
          },
          {
            "id": "fis-ondas-2",
            "t": "Dinâmica dos fluidos",
            "d": "Equação de continuidade, equação de Bernoulli, viscosidade e escoamento.",
            "onde": "Nussenzveig v. 2, cap. 2; MIT 8.01SC, livro online, cap. 28; Yale PHYS 200, aula 20",
            "fazer": "Exercícios do cap. 2 do Nussenzveig v. 2"
          },
          {
            "id": "fis-ondas-3",
            "t": "Oscilador harmônico simples",
            "d": "Equação do oscilador, solução com exponenciais complexas, energia e pêndulo. Usa Equações diferenciais ordinárias.",
            "onde": "Nussenzveig v. 2, cap. 3; MIT 8.03SC, aula 1; Georgi, cap. 1; Yale PHYS 200, aulas 17 e 18",
            "fazer": "Problem Set 1 do MIT 8.03SC",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 21: The Harmonic Oscillator",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_21.html",
                "nota": "O oscilador como modelo de quase todo sistema perto do equilíbrio."
              }
            ]
          },
          {
            "id": "fis-ondas-4",
            "t": "Oscilações amortecidas e forçadas",
            "d": "Regimes de amortecimento, oscilador forçado, ressonância, fator de qualidade e transientes.",
            "onde": "Nussenzveig v. 2, cap. 4; MIT 8.03SC, aulas 2 e 3; Georgi, cap. 2",
            "fazer": "Problem Set 2 do MIT 8.03SC",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 23: Resonance",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_23.html",
                "nota": "Ressonância em circuitos, átomos e partículas com o mesmo formalismo."
              }
            ]
          },
          {
            "id": "fis-ondas-5",
            "t": "Oscilações acopladas e modos normais",
            "d": "Sistemas com dois ou mais graus de liberdade, modos normais, batimentos e oscilações forçadas acopladas. Usa Vetores e álgebra linear computacional (autovalores e autovetores).",
            "onde": "MIT 8.03SC, aulas 4 a 6; Georgi, caps. 3 e 4",
            "fazer": "Problem Set 3 do MIT 8.03SC",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Studies of Nonlinear Problems",
                "a": "Fermi, Pasta e Ulam",
                "ano": 1955,
                "url": "https://www.osti.gov/biblio/4376203",
                "nota": "Relatório de Los Alamos sobre uma cadeia de osciladores acoplados que não se termaliza, uma das primeiras simulações em computador."
              }
            ]
          },
          {
            "id": "fis-ondas-6",
            "t": "Simetria e cadeias de osciladores",
            "d": "Simetria de translação, cadeias com muitos osciladores e o limite contínuo que leva à equação de onda.",
            "onde": "MIT 8.03SC, aulas 7 e 8; Georgi, cap. 5",
            "fazer": "Problem Set 4 do MIT 8.03SC"
          },
          {
            "id": "fis-ondas-7",
            "t": "Equação de onda, ondas estacionárias e séries de Fourier",
            "d": "Ondas em cordas, condições de contorno, modos de vibração e decomposição em série de Fourier. A série de Fourier volta em Métodos matemáticos da física.",
            "onde": "Nussenzveig v. 2, cap. 5; MIT 8.03SC, aula 9; Georgi, cap. 6",
            "fazer": "Problem Set 5 e Exam 1 do MIT 8.03SC",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 49: Modes",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_49.html",
                "nota": "Modos normais de cordas e membranas, com a ligação entre oscilações e ondas."
              }
            ]
          },
          {
            "id": "fis-ondas-8",
            "t": "Ondas progressivas, energia e impedância",
            "d": "Ondas que se propagam, reflexão e transmissão em junções, impedância e transporte de energia.",
            "onde": "MIT 8.03SC, aula 10; Georgi, caps. 7 e 8",
            "fazer": "Exercícios do cap. 7 do Georgi"
          },
          {
            "id": "fis-ondas-9",
            "t": "Som",
            "d": "Ondas sonoras em gases, intensidade, efeito Doppler e ondas de choque.",
            "onde": "Nussenzveig v. 2, cap. 6; MIT 8.03SC, aula 11; Yale PHYS 200, aula 19",
            "fazer": "Problem Set 6 do MIT 8.03SC",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 47: Sound. The wave equation",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_47.html",
                "nota": "Dedução da equação de onda do som a partir da física do gás."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302112",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/",
          "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://www.blucher.com.br/curso-de-fisica-basica_9788521202998",
          "https://sites.harvard.edu/hgeorgi/physics-of-wave-files/"
        ]
      },
      {
        "id": "fis-termo",
        "titulo": "Termodinâmica",
        "resumo": "Temperatura, calor, primeira e segunda leis, entropia, máquinas térmicas, potenciais termodinâmicos e transições de fase, com a teoria cinética dos gases.",
        "fontes": [
          {
            "t": "Curso de Física Básica 2: Fluidos, Oscilações e Ondas, Calor",
            "a": "H. Moysés Nussenzveig",
            "isbn": "9788521202998",
            "nota": "4ª ed. (Blucher). USP (4302112).",
            "tipo": "livro"
          },
          {
            "t": "An Introduction to Thermal Physics",
            "a": "Daniel V. Schroeder",
            "isbn": "9780192895554",
            "nota": "Oxford University Press. USP (4302401).",
            "tipo": "livro"
          },
          {
            "t": "Thermodynamics and an Introduction to Thermostatistics",
            "a": "Herbert B. Callen",
            "isbn": "9780471862567",
            "nota": "2ª ed. (Wiley). USP (4302308). Formulação axiomática, para quem quer a termodinâmica de Gibbs.",
            "tipo": "livro"
          },
          {
            "t": "Termodinâmica",
            "a": "Mário José de Oliveira",
            "nota": "Livraria da Física. USP (4302308).",
            "tipo": "livro"
          },
          {
            "t": "PHYS 200: Fundamentals of Physics I",
            "a": "Ramamurti Shankar (Yale)",
            "url": "https://oyc.yale.edu/physics/phys-200",
            "nota": "24 aulas gravadas: mecânica, relatividade, oscilações, fluidos e termodinâmica.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "Lições de Física",
            "a": "Universo Narrado",
            "tipo": "aulas",
            "url": "https://universonarrado.com.br/cursos/licoes-de-fisica",
            "nota": "Curso pago em português, de nível médio. Serve de primeira passada, antes do livro ou das aulas universitárias."
          }
        ],
        "passos": [
          {
            "id": "fis-termo-1",
            "t": "Temperatura e equilíbrio térmico",
            "d": "Lei zero, escalas de temperatura, dilatação térmica e gás ideal.",
            "onde": "Nussenzveig v. 2, cap. 7; Schroeder, seções 1.1 e 1.2; Yale PHYS 200, aula 21",
            "fazer": "Problemas das seções 1.1 e 1.2 do Schroeder"
          },
          {
            "id": "fis-termo-2",
            "t": "Calor, trabalho e primeira lei",
            "d": "Calor e trabalho como transferências de energia, trabalho de compressão, capacidades térmicas e calor latente. Diferenciais exatas e inexatas usam Cálculo de várias variáveis.",
            "onde": "Nussenzveig v. 2, cap. 8; Schroeder, seções 1.4 a 1.6; MIT 8.044, aulas 5 e 6; Yale PHYS 200, aula 22",
            "fazer": "Problem Set 3 do MIT 8.044"
          },
          {
            "id": "fis-termo-3",
            "t": "Gases ideais e teoria cinética",
            "d": "Propriedades dos gases, interpretação microscópica da pressão e da temperatura, equipartição e livre caminho médio.",
            "onde": "Nussenzveig v. 2, caps. 9 e 11; Schroeder, seções 1.3 e 1.7",
            "fazer": "Exercícios do cap. 11 do Nussenzveig v. 2",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 39: The Kinetic Theory of Gases",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_39.html",
                "nota": "Pressão e temperatura deduzidas do movimento das moléculas."
              }
            ]
          },
          {
            "id": "fis-termo-4",
            "t": "Microestados, multiplicidade e entropia",
            "d": "Sistemas de dois estados, sólido de Einstein, gás ideal, multiplicidade e a entropia como logaritmo da multiplicidade. Usa Probabilidade (contagem).",
            "onde": "Schroeder, cap. 2; Nussenzveig v. 2, cap. 12; MIT 8.044, aulas 7 e 8",
            "fazer": "Problemas do cap. 2 do Schroeder"
          },
          {
            "id": "fis-termo-5",
            "t": "Entropia, temperatura e calor",
            "d": "Definição estatística de temperatura, entropia e calor, e pressão e potencial químico como derivadas da entropia.",
            "onde": "Schroeder, seções 3.1, 3.2, 3.4 e 3.5; MIT 8.044, aula 9; Yale PHYS 200, aula 24",
            "fazer": "Problem Set 4 do MIT 8.044",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 46: Ratchet and pawl",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_46.html",
                "nota": "Uma catraca microscópica mostra por que não há moto-perpétuo de segunda espécie."
              }
            ]
          },
          {
            "id": "fis-termo-6",
            "t": "Segunda lei, máquinas térmicas e refrigeradores",
            "d": "Enunciados da segunda lei, ciclo de Carnot, eficiência, refrigeradores e ciclos reais.",
            "onde": "Nussenzveig v. 2, cap. 10; Schroeder, cap. 4; MIT 8.044, aula 11; Yale PHYS 200, aula 23",
            "fazer": "Problemas do cap. 4 do Schroeder",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 44: The Laws of Thermodynamics",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_44.html",
                "nota": "Da máquina de Carnot à escala termodinâmica de temperatura."
              }
            ]
          },
          {
            "id": "fis-termo-7",
            "t": "Energia livre e relações de Maxwell",
            "d": "Entalpia, energias livres de Helmholtz e Gibbs, transformada de Legendre e relações de Maxwell. Usa Cálculo de várias variáveis (derivadas parciais).",
            "onde": "Schroeder, seções 5.1 e 5.2; MIT 8.044, aula 10",
            "fazer": "Problem Set 5 do MIT 8.044"
          },
          {
            "id": "fis-termo-8",
            "t": "Transições de fase de substâncias puras",
            "d": "Diagramas de fase, equação de Clausius-Clapeyron e o modelo de van der Waals.",
            "onde": "Schroeder, seção 5.3",
            "fazer": "Problemas da seção 5.3 do Schroeder"
          },
          {
            "id": "fis-termo-9",
            "t": "Misturas, soluções e equilíbrio químico",
            "d": "Entropia de mistura, soluções diluídas, pressão osmótica e constante de equilíbrio.",
            "onde": "Schroeder, seções 5.4 a 5.6",
            "fazer": "Problemas da seção 5.6 do Schroeder"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302112",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302308",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/",
          "https://oyc.yale.edu/physics/phys-200",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://physics.berkeley.edu/academics/undergraduate-degree/the-major-and-minor-program/4-year-planned-program",
          "https://physics.weber.edu/thermal/contents.html",
          "https://www.blucher.com.br/curso-de-fisica-basica_9788521202998"
        ]
      },
      {
        "id": "fis-eletromag",
        "titulo": "Eletricidade e magnetismo",
        "resumo": "Eletrostática, capacitores, corrente e circuitos, magnetostática, indução e as equações de Maxwell nas formas integral e diferencial. Corresponde a Física III da USP, à F 328 da Unicamp e ao MIT 8.02.",
        "fontes": [
          {
            "t": "Curso de Física Básica 3: Eletromagnetismo",
            "a": "H. Moysés Nussenzveig",
            "isbn": "9788521201342",
            "nota": "1ª ed. (Blucher). USP (4302211).",
            "tipo": "livro"
          },
          {
            "t": "Electricity and Magnetism",
            "a": "Edward M. Purcell e David J. Morin",
            "isbn": "9781107014022",
            "pt": "Curso de Física de Berkeley, v. 2 (Blücher), tradução de edição anterior",
            "nota": "3ª ed. (Cambridge). USP (4302211).",
            "tipo": "livro"
          },
          {
            "t": "MIT 8.02 Physics II: Electricity and Magnetism",
            "a": "MIT Physics Department",
            "url": "https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/",
            "nota": "Spring 2007, formato TEAL. Notas de curso, sessões de resolução de problemas e exames.",
            "tipo": "texto",
            "livre": true
          },
          {
            "t": "PHYS 201: Fundamentals of Physics II",
            "a": "Ramamurti Shankar (Yale)",
            "url": "https://oyc.yale.edu/physics/phys-201",
            "nota": "24 aulas gravadas: eletromagnetismo, óptica e introdução à mecânica quântica.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "The Feynman Lectures on Physics, v. II",
            "a": "Richard Feynman, Robert Leighton e Matthew Sands",
            "url": "https://www.feynmanlectures.caltech.edu/II_toc.html",
            "nota": "Leitura paralela, grátis no site da Caltech.",
            "tipo": "livro",
            "livre": true
          },
          {
            "t": "Lições de Física",
            "a": "Universo Narrado",
            "tipo": "aulas",
            "url": "https://universonarrado.com.br/cursos/licoes-de-fisica",
            "nota": "Curso pago em português, de nível médio. Serve de primeira passada, antes do livro ou das aulas universitárias."
          }
        ],
        "passos": [
          {
            "id": "fis-eletromag-1",
            "t": "Carga, lei de Coulomb e campo elétrico",
            "d": "Carga elétrica, lei de Coulomb, campo de distribuições discretas e contínuas. Usa Cálculo de várias variáveis (integrais de linha, superfície e volume).",
            "onde": "Nussenzveig v. 3, caps. 1 a 3; Purcell, cap. 1 até a seção 1.9; MIT 8.02, sessões 1 a 3 e 6; Yale PHYS 201, aulas 1 e 2",
            "fazer": "Problem solving das sessões 3 e 6 do MIT 8.02"
          },
          {
            "id": "fis-eletromag-2",
            "t": "Lei de Gauss",
            "d": "Fluxo elétrico, lei de Gauss na forma integral e diferencial e o divergente.",
            "onde": "Nussenzveig v. 3, cap. 3; Purcell, cap. 1, a partir da seção 1.10; MIT 8.02, sessões 7 e 8; Yale PHYS 201, aulas 3 e 4",
            "fazer": "Problem solving da sessão 8 do MIT 8.02",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. II, cap. 5: Application of Gauss' Law",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/II_05.html",
                "nota": "A lei de Gauss aplicada a casos de simetria e ao equilíbrio eletrostático."
              }
            ]
          },
          {
            "id": "fis-eletromag-3",
            "t": "Potencial elétrico",
            "d": "Potencial e energia eletrostática, gradiente, equações de Poisson e Laplace.",
            "onde": "Nussenzveig v. 3, cap. 4; Purcell, cap. 2; MIT 8.02, sessões 4 e 5; Yale PHYS 201, aula 5",
            "fazer": "Exercícios do cap. 4 do Nussenzveig v. 3"
          },
          {
            "id": "fis-eletromag-4",
            "t": "Condutores, capacitores e dielétricos",
            "d": "Condutores em equilíbrio, capacitância, energia armazenada e o efeito de um dielétrico.",
            "onde": "Nussenzveig v. 3, cap. 5; Purcell, caps. 3 e 10; MIT 8.02, sessões 9 a 11; Yale PHYS 201, aula 6",
            "fazer": "Problem solving da sessão 11 do MIT 8.02"
          },
          {
            "id": "fis-eletromag-5",
            "t": "Corrente elétrica e circuitos de corrente contínua",
            "d": "Corrente, densidade de corrente, lei de Ohm, resistividade e leis de Kirchhoff.",
            "onde": "Nussenzveig v. 3, cap. 6; Purcell, cap. 4; MIT 8.02, sessão 12; Yale PHYS 201, aulas 7 e 8",
            "fazer": "Exercícios do cap. 6 do Nussenzveig v. 3"
          },
          {
            "id": "fis-eletromag-6",
            "t": "Campo magnético e força de Lorentz",
            "d": "Força sobre cargas e correntes, dipolos magnéticos e o campo de cargas em movimento.",
            "onde": "Nussenzveig v. 3, cap. 7; Purcell, caps. 5 e 6; MIT 8.02, sessões 17 a 19",
            "fazer": "Problem solving da sessão 19 do MIT 8.02",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. II, cap. 13: Magnetostatics",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/II_13.html",
                "nota": "O campo magnético e a corrente como conceitos ligados pela relatividade."
              }
            ]
          },
          {
            "id": "fis-eletromag-7",
            "t": "Biot-Savart e lei de Ampère",
            "d": "Campo de correntes, lei de Ampère, rotacional e potencial vetor.",
            "onde": "Nussenzveig v. 3, cap. 8; Purcell, cap. 6; MIT 8.02, sessões 14 a 16; Yale PHYS 201, aulas 9 e 10",
            "fazer": "Problem solving da sessão 16 do MIT 8.02"
          },
          {
            "id": "fis-eletromag-8",
            "t": "Indução eletromagnética",
            "d": "Lei de Faraday, lei de Lenz, indutância mútua e autoindutância, energia magnética.",
            "onde": "Nussenzveig v. 3, cap. 9; Purcell, cap. 7; MIT 8.02, sessões 20 a 22; Yale PHYS 201, aula 11",
            "fazer": "Problem solving da sessão 22 do MIT 8.02",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. II, cap. 17: The Laws of Induction",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/II_17.html",
                "nota": "Os casos em que a regra do fluxo falha e o que a substitui."
              }
            ]
          },
          {
            "id": "fis-eletromag-9",
            "t": "Circuitos RC, RL, LC e RLC",
            "d": "Transientes, oscilações elétricas, circuitos de corrente alternada e ressonância. Usa Equações diferenciais ordinárias.",
            "onde": "Nussenzveig v. 3, cap. 10; Purcell, cap. 8; MIT 8.02, sessões 23 a 29; Yale PHYS 201, aulas 12 e 13",
            "fazer": "Problem solving das sessões 26 e 29 do MIT 8.02"
          },
          {
            "id": "fis-eletromag-10",
            "t": "Materiais magnéticos e equações de Maxwell",
            "d": "Dia, para e ferromagnetismo, corrente de deslocamento e as quatro equações de Maxwell.",
            "onde": "Nussenzveig v. 3, caps. 11 e 12; Purcell, caps. 9 e 11; MIT 8.02, sessões 30 a 32; Yale PHYS 201, aulas 14 e 15",
            "fazer": "Problem solving da sessão 32 do MIT 8.02",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Dynamical Theory of the Electromagnetic Field",
                "a": "James Clerk Maxwell",
                "ano": 1865,
                "url": "https://en.wikisource.org/wiki/A_Dynamical_Theory_of_the_Electromagnetic_Field",
                "nota": "O artigo em que Maxwell reúne as equações do campo e conclui que a luz é uma onda eletromagnética."
              },
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. II, cap. 18: The Maxwell Equations",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/II_18.html",
                "nota": "As equações reunidas e a primeira dedução de ondas eletromagnéticas."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302211",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302212",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/",
          "https://oyc.yale.edu/physics/phys-201",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://physics.berkeley.edu/academics/undergraduate-degree/the-major-and-minor-program/4-year-planned-program",
          "https://www.blucher.com.br/curso-de-fisica-basica_9788521201342",
          "https://assets.cambridge.org/97811070/14022/frontmatter/9781107014022_frontmatter.pdf"
        ]
      },
      {
        "id": "fis-optica",
        "titulo": "Ondas eletromagnéticas e óptica",
        "resumo": "Ondas eletromagnéticas, dispersão, transformada de Fourier, reflexão e refração, óptica geométrica, polarização, interferência e difração. Corresponde a Física IV da USP, à F 428 da Unicamp e à segunda metade do MIT 8.03.",
        "fontes": [
          {
            "t": "Curso de Física Básica 4: Ótica, Relatividade, Física Quântica",
            "a": "H. Moysés Nussenzveig",
            "isbn": "9788521201632",
            "nota": "1ª ed. (Blucher). USP (4302212).",
            "tipo": "livro"
          },
          {
            "t": "MIT 8.03SC Physics III: Vibrations and Waves",
            "a": "Yen-Jie Lee (MIT)",
            "url": "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/",
            "nota": "Fall 2016. As aulas 12 a 22 cobrem ondas eletromagnéticas e óptica física.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "The Physics of Waves",
            "a": "Howard Georgi",
            "isbn": "9780136656210",
            "url": "https://sites.harvard.edu/hgeorgi/physics-of-wave-files/",
            "nota": "Caps. 8 a 13 para esta parte.",
            "tipo": "livro",
            "livre": true
          },
          {
            "t": "Optics",
            "a": "Eugene Hecht",
            "isbn": "9780133977226",
            "nota": "5ª ed. (Pearson). Referência de óptica para consulta.",
            "tipo": "livro"
          },
          {
            "t": "PHYS 201: Fundamentals of Physics II",
            "a": "Ramamurti Shankar (Yale)",
            "url": "https://oyc.yale.edu/physics/phys-201",
            "nota": "24 aulas gravadas: eletromagnetismo, óptica e introdução à mecânica quântica.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "Lições de Física",
            "a": "Universo Narrado",
            "tipo": "aulas",
            "url": "https://universonarrado.com.br/cursos/licoes-de-fisica",
            "nota": "Curso pago em português, de nível médio. Serve de primeira passada, antes do livro ou das aulas universitárias."
          }
        ],
        "passos": [
          {
            "id": "fis-optica-1",
            "t": "Ondas eletromagnéticas a partir de Maxwell",
            "d": "Equação de onda para E e B, velocidade da luz, energia e momento transportados pela onda.",
            "onde": "MIT 8.03SC, aula 12; Georgi, caps. 8 e 9; Nussenzveig v. 3, cap. 12; Yale PHYS 201, aulas 14 e 15",
            "fazer": "Exercícios do cap. 12 do Nussenzveig v. 3"
          },
          {
            "id": "fis-optica-2",
            "t": "Meios dispersivos e velocidade de grupo",
            "d": "Relação de dispersão, velocidade de fase e de grupo, ondas em meios dispersivos.",
            "onde": "MIT 8.03SC, aula 13; Georgi, cap. 9",
            "fazer": "Problem Set 7 do MIT 8.03SC"
          },
          {
            "id": "fis-optica-3",
            "t": "Transformada de Fourier, pacotes de onda e incerteza",
            "d": "Pacotes de onda, relação entre largura no tempo e na frequência, modulação AM. A transformada de Fourier é tratada em Métodos matemáticos da física.",
            "onde": "MIT 8.03SC, aulas 14 e 15; Georgi, cap. 10",
            "fazer": "Problem Set 8 do MIT 8.03SC"
          },
          {
            "id": "fis-optica-4",
            "t": "Ondas em duas e três dimensões, reflexão e refração",
            "d": "Ondas planas em 2D e 3D, lei de Snell, ondas em meios, ângulo de Brewster e reflexão total.",
            "onde": "MIT 8.03SC, aulas 16, 18 e 19; Georgi, caps. 11 e 12",
            "fazer": "Problem Set 9 do MIT 8.03SC"
          },
          {
            "id": "fis-optica-5",
            "t": "Óptica geométrica",
            "d": "Princípio de Fermat, espelhos, lentes delgadas e instrumentos ópticos.",
            "onde": "Nussenzveig v. 4, cap. 2; Yale PHYS 201, aulas 16 e 17",
            "fazer": "Exercícios do cap. 2 do Nussenzveig v. 4",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 26: Optics: The Principle of Least Time",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_26.html",
                "nota": "Reflexão e refração deduzidas do princípio do tempo mínimo."
              }
            ]
          },
          {
            "id": "fis-optica-6",
            "t": "Polarização",
            "d": "Polarização linear, circular e elíptica, polarizadores, lâminas de onda e lei de Malus.",
            "onde": "Nussenzveig v. 4, cap. 5; MIT 8.03SC, aulas 17 e 18",
            "fazer": "Exercícios do cap. 5 do Nussenzveig v. 4"
          },
          {
            "id": "fis-optica-7",
            "t": "Interferência",
            "d": "Experimento de Young, interferômetros, filmes finos, arranjos de antenas e interferência de um elétron por vez.",
            "onde": "Nussenzveig v. 4, cap. 3; MIT 8.03SC, aulas 20 e 21; Georgi, cap. 13; Yale PHYS 201, aula 18",
            "fazer": "Problem Set 10 do MIT 8.03SC",
            "comp": [
              {
                "tipo": "prática",
                "t": "Double-slit experiment with single electrons",
                "a": "Hitachi",
                "url": "https://www.hitachi.com/rd/research/materials/quantum/doubleslit/",
                "nota": "Vídeo do padrão de interferência se formando elétron por elétron, do grupo de Akira Tonomura."
              }
            ]
          },
          {
            "id": "fis-optica-8",
            "t": "Difração e poder de resolução",
            "d": "Difração de Fraunhofer por fenda e abertura circular, redes de difração e critério de Rayleigh.",
            "onde": "Nussenzveig v. 4, cap. 4; MIT 8.03SC, aula 22",
            "fazer": "Exercícios do cap. 4 do Nussenzveig v. 4",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 30: Diffraction",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_30.html",
                "nota": "Difração tratada como soma de fasores, com redes e resolução."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302212",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/",
          "https://oyc.yale.edu/physics/phys-201",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://www.blucher.com.br/curso-de-fisica-basica_9788521201632",
          "https://sites.harvard.edu/hgeorgi/physics-of-wave-files/"
        ]
      },
      {
        "id": "fis-relatividade",
        "titulo": "Relatividade especial",
        "resumo": "Postulados de Einstein, transformações de Lorentz, diagramas de espaço-tempo, quadrivetores, dinâmica relativística e a ligação com o eletromagnetismo. USP e Unicamp tratam no fim de Física IV; o MIT exige a 8.033.",
        "fontes": [
          {
            "t": "Special Relativity",
            "a": "A. P. French",
            "isbn": "9780393097931",
            "nota": "Coleção MIT Introductory Physics. Leitura do MIT 8.20 e do 8.033.",
            "tipo": "livro"
          },
          {
            "t": "Spacetime Physics",
            "a": "Edwin F. Taylor e John Archibald Wheeler",
            "isbn": "9780716723271",
            "url": "https://www.eftaylor.com/spacetimephysics/",
            "nota": "2ª ed. Os autores disponibilizam o livro no site.",
            "tipo": "livro",
            "livre": true
          },
          {
            "t": "MIT 8.20 Introduction to Special Relativity",
            "a": "Markus Klute (MIT)",
            "url": "https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/",
            "nota": "January IAP 2021. Aulas em vídeo de quatro semanas e problem sets 0 a 4.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "The Theoretical Minimum: Special Relativity and Electrodynamics",
            "a": "Leonard Susskind (Stanford)",
            "url": "https://theoreticalminimum.com/courses/special-relativity-and-electrodynamics/2012/spring",
            "nota": "Aulas gravadas para público geral com matemática, da relatividade à forma covariante de Maxwell.",
            "tipo": "aulas",
            "livre": true
          }
        ],
        "passos": [
          {
            "id": "fis-relatividade-1",
            "t": "Relatividade galileana e o problema do éter",
            "d": "Transformações de Galileu, o eletromagnetismo como teoria não galileana e o experimento de Michelson-Morley.",
            "onde": "French, cap. 2; Nussenzveig v. 4, cap. 6; MIT 8.20, semana 1; MIT 8.033, sessões 1 a 3",
            "fazer": "Problem Set 1 do MIT 8.20",
            "comp": [
              {
                "tipo": "artigo",
                "t": "On the Relative Motion of the Earth and the Luminiferous Ether",
                "a": "Michelson e Morley",
                "ano": 1887,
                "url": "https://en.wikisource.org/wiki/On_the_Relative_Motion_of_the_Earth_and_the_Luminiferous_Ether",
                "nota": "O experimento que não encontrou o movimento da Terra em relação ao éter."
              }
            ]
          },
          {
            "id": "fis-relatividade-2",
            "t": "Postulados e transformações de Lorentz",
            "d": "Os dois postulados, relatividade da simultaneidade e dedução das transformações de Lorentz.",
            "onde": "French, cap. 3; Kleppner, cap. 12; MIT 8.20, semana 2; MIT 8.033, sessão 4",
            "fazer": "Problem Set 1 do MIT 8.033",
            "comp": [
              {
                "tipo": "artigo",
                "t": "On the Electrodynamics of Moving Bodies",
                "a": "Albert Einstein",
                "ano": 1905,
                "url": "https://www.fourmilab.ch/etexts/einstein/specrel/www/",
                "nota": "O artigo de 1905, em tradução inglesa. A primeira parte é cinemática e se lê com o que foi visto até aqui."
              }
            ]
          },
          {
            "id": "fis-relatividade-3",
            "t": "Dilatação do tempo e contração do comprimento",
            "d": "Relógios em movimento, múons cósmicos, contração de Lorentz e o paradoxo da vara e do celeiro.",
            "onde": "French, cap. 4; MIT 8.033, sessão 5",
            "fazer": "Problem Set 2 do MIT 8.033"
          },
          {
            "id": "fis-relatividade-4",
            "t": "Diagramas de espaço-tempo e intervalo invariante",
            "d": "Diagramas de Minkowski, cones de luz, causalidade, tempo próprio e o paradoxo dos gêmeos.",
            "onde": "Kleppner, cap. 14; MIT 8.033, sessões 3 e 7; MIT 8.20, semana 2",
            "fazer": "Problem Set 2 do MIT 8.20"
          },
          {
            "id": "fis-relatividade-5",
            "t": "Adição de velocidades, efeito Doppler e aberração",
            "d": "Composição relativística de velocidades, efeito Doppler longitudinal e transversal, aberração da luz.",
            "onde": "French, cap. 5; MIT 8.033, sessões 6 e 7",
            "fazer": "Problem Set 3 do MIT 8.033"
          },
          {
            "id": "fis-relatividade-6",
            "t": "Quadrivetores",
            "d": "Quadrivelocidade e quadrimomento, produto escalar de Minkowski e invariantes.",
            "onde": "French, cap. 6; MIT 8.20, semana 3; MIT 8.033, sessão 14",
            "fazer": "Problem Set 3 do MIT 8.20"
          },
          {
            "id": "fis-relatividade-7",
            "t": "Momento e energia relativísticos",
            "d": "Momento relativístico, energia de repouso, energia de ligação e E = mc².",
            "onde": "French, cap. 7; Kleppner, cap. 13; MIT 8.033, sessão 9",
            "fazer": "Problem Set 4 do MIT 8.033",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Does the Inertia of a Body Depend upon its Energy Content?",
                "a": "Albert Einstein",
                "ano": 1905,
                "url": "https://www.fourmilab.ch/etexts/einstein/E_mc2/www/",
                "nota": "As três páginas em que aparece a equivalência entre massa e energia."
              }
            ]
          },
          {
            "id": "fis-relatividade-8",
            "t": "Colisões, decaimentos e fótons",
            "d": "Conservação do quadrimomento, limiar de reações, efeito Compton e o experimento de Pound e Rebka.",
            "onde": "MIT 8.033, sessões 12 e 13",
            "fazer": "Problem Sets 5 e 6 do MIT 8.033",
            "comp": [
              {
                "tipo": "palestra",
                "t": "X-rays as a branch of optics",
                "a": "Arthur H. Compton",
                "ano": 1927,
                "url": "https://www.nobelprize.org/prizes/physics/1927/compton/lecture/",
                "nota": "Palestra Nobel de Compton sobre o espalhamento de raios X por elétrons."
              }
            ]
          },
          {
            "id": "fis-relatividade-9",
            "t": "Relatividade e eletromagnetismo",
            "d": "Transformação dos campos E e B, o campo de cargas em movimento e o magnetismo como efeito relativístico.",
            "onde": "MIT 8.033, sessões 15 e 16; Purcell, cap. 5",
            "fazer": "Problem Set 7 do MIT 8.033",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. II, cap. 26: Lorentz Transformations of the Fields",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/II_26.html",
                "nota": "Os campos E e B como partes de um só tensor."
              }
            ]
          },
          {
            "id": "fis-relatividade-10",
            "t": "Princípio de equivalência",
            "d": "Massa inercial e gravitacional, referenciais acelerados e desvio gravitacional para o vermelho, como ponte para a relatividade geral.",
            "onde": "French, cap. 8; MIT 8.20, semana 4; MIT 8.033, sessão 17",
            "fazer": "Problem Set 4 do MIT 8.20"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302212",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-20-introduction-to-special-relativity-january-iap-2021/",
          "https://ocw.mit.edu/courses/8-033-relativity-fall-2006/",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://theoreticalminimum.com/courses/special-relativity-and-electrodynamics/2012/spring",
          "https://assets.cambridge.org/97805211/98110/frontmatter/9780521198110_frontmatter.pdf"
        ]
      },
      {
        "id": "fis-moderna",
        "titulo": "Física moderna: as origens da quântica",
        "resumo": "Radiação de corpo negro, fótons, ondas de matéria, modelo de Bohr, equação de Schrödinger em casos simples, átomo de hidrogênio e spin. É a ponte entre a física básica e a mecânica quântica formal.",
        "fontes": [
          {
            "t": "Física Quântica: Átomos, Moléculas, Sólidos, Núcleos e Partículas",
            "a": "Robert Eisberg e Robert Resnick",
            "isbn": "9788570013095",
            "nota": "Campus. Tradução de Quantum Physics of Atoms, Molecules, Solids, Nuclei, and Particles. USP (4302311).",
            "tipo": "livro"
          },
          {
            "t": "Curso de Física Básica 4: Ótica, Relatividade, Física Quântica",
            "a": "H. Moysés Nussenzveig",
            "isbn": "9788521201632",
            "nota": "1ª ed. (Blucher). USP (4302212).",
            "tipo": "livro"
          },
          {
            "t": "Modern Physics for Scientists and Engineers",
            "a": "Stephen Thornton e Andrew Rex",
            "isbn": "9781133103721",
            "nota": "4ª ed. (Cengage). USP (4302311).",
            "tipo": "livro"
          },
          {
            "t": "MIT 8.04 Quantum Physics I",
            "a": "Allan Adams, Matthew Evans e Barton Zwiebach (MIT)",
            "url": "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/",
            "nota": "Spring 2013. As primeiras aulas, de Allan Adams, partem dos experimentos.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "The Feynman Lectures on Physics, v. III",
            "a": "Richard Feynman, Robert Leighton e Matthew Sands",
            "url": "https://www.feynmanlectures.caltech.edu/III_toc.html",
            "nota": "Quântica a partir de amplitudes, grátis no site da Caltech.",
            "tipo": "livro",
            "livre": true
          }
        ],
        "passos": [
          {
            "id": "fis-moderna-1",
            "t": "Radiação térmica e o postulado de Planck",
            "d": "Corpo negro, lei de Stefan-Boltzmann, catástrofe do ultravioleta e quantização da energia.",
            "onde": "Eisberg e Resnick, cap. 1; Nussenzveig v. 4, cap. 7",
            "fazer": "Exercícios do cap. 1 do Eisberg e Resnick"
          },
          {
            "id": "fis-moderna-2",
            "t": "Fótons",
            "d": "Efeito fotoelétrico, efeito Compton, produção de raios X e criação de pares.",
            "onde": "Eisberg e Resnick, cap. 2; Nussenzveig v. 4, cap. 7; Yale PHYS 201, aula 19",
            "fazer": "Exercícios do cap. 2 do Eisberg e Resnick",
            "comp": [
              {
                "tipo": "palestra",
                "t": "The electron and the light-quant from the experimental point of view",
                "a": "Robert A. Millikan",
                "ano": 1924,
                "url": "https://www.nobelprize.org/prizes/physics/1923/millikan/lecture/",
                "nota": "Millikan relata as medidas que confirmaram a equação do efeito fotoelétrico de Einstein."
              }
            ]
          },
          {
            "id": "fis-moderna-3",
            "t": "Ondas de matéria e princípio de incerteza",
            "d": "Postulado de de Broglie, difração de elétrons, dualidade onda-partícula e incerteza.",
            "onde": "Eisberg e Resnick, cap. 3; Nussenzveig v. 4, cap. 8; MIT 8.04, aulas 1 e 2",
            "fazer": "Problem Set 1 do MIT 8.04",
            "comp": [
              {
                "tipo": "palestra",
                "t": "The discovery of electron waves",
                "a": "Clinton J. Davisson",
                "ano": 1937,
                "url": "https://www.nobelprize.org/prizes/physics/1937/davisson/lecture/",
                "nota": "O relato do experimento de difração de elétrons por um cristal de níquel."
              }
            ]
          },
          {
            "id": "fis-moderna-4",
            "t": "Modelo de Bohr e espectros atômicos",
            "d": "Modelo de Rutherford, espectros de linhas, modelo de Bohr, experimento de Franck-Hertz e princípio de correspondência.",
            "onde": "Eisberg e Resnick, cap. 4; Nussenzveig v. 4, cap. 7",
            "fazer": "Exercícios do cap. 4 do Eisberg e Resnick",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Transformation of kinetic energy of free electrons into excitation energy of atoms by impacts",
                "a": "James Franck",
                "ano": 1926,
                "url": "https://www.nobelprize.org/prizes/physics/1925/franck/lecture/",
                "nota": "Franck descreve o experimento com Hertz que mostrou níveis discretos de energia nos átomos."
              }
            ]
          },
          {
            "id": "fis-moderna-5",
            "t": "Função de onda e equação de Schrödinger",
            "d": "Equação de Schrödinger, interpretação probabilística, valores esperados e operadores. Usa Equações diferenciais ordinárias e Probabilidade.",
            "onde": "Eisberg e Resnick, cap. 5; Nussenzveig v. 4, cap. 9; MIT 8.04, aulas 3 a 5; Yale PHYS 201, aulas 20 a 22",
            "fazer": "Problem Set 2 do MIT 8.04",
            "comp": [
              {
                "tipo": "palestra",
                "t": "The fundamental idea of wave mechanics",
                "a": "Erwin Schrödinger",
                "ano": 1933,
                "url": "https://www.nobelprize.org/prizes/physics/1933/schrodinger/lecture/",
                "nota": "Schrödinger explica de onde veio a equação, pela analogia entre óptica e mecânica."
              }
            ]
          },
          {
            "id": "fis-moderna-6",
            "t": "Soluções da equação independente do tempo",
            "d": "Partícula livre, degrau e barreira de potencial, tunelamento, poço quadrado e oscilador harmônico.",
            "onde": "Eisberg e Resnick, cap. 6; Nussenzveig v. 4, cap. 10; Yale PHYS 201, aulas 23 e 24",
            "fazer": "Exercícios do cap. 6 do Eisberg e Resnick"
          },
          {
            "id": "fis-moderna-7",
            "t": "Átomo de um elétron",
            "d": "Separação de variáveis em coordenadas esféricas, números quânticos e densidades de probabilidade do hidrogênio.",
            "onde": "Eisberg e Resnick, cap. 7",
            "fazer": "Exercícios do cap. 7 do Eisberg e Resnick"
          },
          {
            "id": "fis-moderna-8",
            "t": "Momento magnético, spin e taxas de transição",
            "d": "Momento de dipolo orbital, experimento de Stern-Gerlach, spin, interação spin-órbita e regras de seleção.",
            "onde": "Eisberg e Resnick, cap. 8",
            "fazer": "Exercícios do cap. 8 do Eisberg e Resnick",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Der experimentelle Nachweis der Richtungsquantelung im Magnetfeld",
                "a": "Gerlach e Stern",
                "ano": 1922,
                "url": "https://link.springer.com/article/10.1007/BF01326983",
                "nota": "O artigo do experimento de Stern-Gerlach, com a foto da placa dividida em duas manchas."
              }
            ]
          },
          {
            "id": "fis-moderna-9",
            "t": "Átomos multieletrônicos, estatística quântica e núcleos",
            "d": "Princípio de exclusão, tabela periódica, estatísticas de Bose e Fermi e modelos nucleares, como panorama dos temas que voltam nas optativas.",
            "onde": "Eisberg e Resnick, caps. 9 a 11 e 15",
            "fazer": "Exercícios dos caps. 9 e 11 do Eisberg e Resnick"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302311",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302212",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/",
          "https://oyc.yale.edu/physics/phys-201",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/"
        ]
      },
      {
        "id": "fis-experimental",
        "titulo": "Física experimental e análise de dados",
        "resumo": "Medida, incerteza, propagação de erros, distribuições, ajuste de curvas e testes de qualidade, aplicados a experimentos clássicos da física moderna. A USP tem seis semestres de laboratório e o MIT exige o Junior Lab (8.13 e 8.14).",
        "fontes": [
          {
            "t": "Fundamentos da Teoria de Erros",
            "a": "José Henrique Vuolo",
            "nota": "Blucher. USP (4302113).",
            "tipo": "livro"
          },
          {
            "t": "Tratamento Estatístico de Dados em Física Experimental",
            "a": "Otaviano Helene e Vito Vanin",
            "nota": "Blucher. USP (4302113).",
            "tipo": "livro"
          },
          {
            "t": "An Introduction to Error Analysis",
            "a": "John R. Taylor",
            "isbn": "9780935702750",
            "nota": "2ª ed. (University Science Books). MIT 8.13.",
            "tipo": "livro"
          },
          {
            "t": "Data Reduction and Error Analysis for the Physical Sciences",
            "a": "Philip Bevington e D. Keith Robinson",
            "isbn": "9780072472271",
            "nota": "3ª ed. (McGraw-Hill). Leitura obrigatória do MIT 8.13.",
            "tipo": "livro"
          },
          {
            "t": "MIT 8.13-14 Experimental Physics I & II (Junior Lab)",
            "a": "MIT Physics Department",
            "url": "https://ocw.mit.edu/courses/8-13-14-experimental-physics-i-ii-junior-lab-fall-2016-spring-2017/",
            "nota": "Roteiros dos experimentos de física moderna, com referências e orientações de análise.",
            "tipo": "site",
            "livre": true
          }
        ],
        "passos": [
          {
            "id": "fis-experimental-1",
            "t": "Medidas, algarismos significativos e incerteza",
            "d": "Como estimar e escrever uma incerteza, incerteza relativa, comparação entre medida e valor esperado.",
            "onde": "Taylor, caps. 1 e 2",
            "fazer": "Exercícios dos caps. 1 e 2 do Taylor",
            "comp": [
              {
                "tipo": "prática",
                "t": "phyphox",
                "a": "RWTH Aachen",
                "url": "https://phyphox.org/",
                "nota": "Aplicativo que usa os sensores do celular como instrumentos e exporta os dados, bom para medir um pêndulo ou uma queda."
              }
            ]
          },
          {
            "id": "fis-experimental-2",
            "t": "Propagação de incertezas",
            "d": "Somas, produtos, funções de uma variável e a fórmula geral de propagação. Usa Cálculo de várias variáveis (derivadas parciais).",
            "onde": "Taylor, cap. 3",
            "fazer": "Exercícios do cap. 3 do Taylor"
          },
          {
            "id": "fis-experimental-3",
            "t": "Análise estatística de erros aleatórios",
            "d": "Média, desvio padrão, desvio padrão da média e erros sistemáticos. Usa Estatística.",
            "onde": "Taylor, cap. 4",
            "fazer": "Exercícios do cap. 4 do Taylor"
          },
          {
            "id": "fis-experimental-4",
            "t": "Distribuição normal",
            "d": "Distribuições limite, a gaussiana, intervalos de confiança e justificativa da média e da propagação. Usa Probabilidade.",
            "onde": "Taylor, cap. 5",
            "fazer": "Exercícios do cap. 5 do Taylor"
          },
          {
            "id": "fis-experimental-5",
            "t": "Ajuste por mínimos quadrados",
            "d": "Ajuste de reta, incerteza dos coeficientes, médias ponderadas e linearização. Usa Vetores e álgebra linear computacional.",
            "onde": "Taylor, capítulo Least-Squares Fitting; Bevington e Robinson, capítulo de ajuste de reta por mínimos quadrados",
            "fazer": "Exercícios do capítulo Least-Squares Fitting do Taylor"
          },
          {
            "id": "fis-experimental-6",
            "t": "Teste de qui-quadrado",
            "d": "Qui-quadrado como medida de concordância entre dados e modelo, graus de liberdade e qui-quadrado reduzido.",
            "onde": "Taylor, capítulo The Chi-Squared Test for a Distribution (cap. 12 na 3ª ed.)",
            "fazer": "Exercícios do capítulo The Chi-Squared Test for a Distribution do Taylor"
          },
          {
            "id": "fis-experimental-7",
            "t": "Estatística de contagem",
            "d": "Distribuições binomial e de Poisson, contagens radioativas e ruído de fundo.",
            "onde": "Taylor, capítulo The Poisson Distribution; MIT 8.13, experimento Poisson Statistics",
            "fazer": "Roteiro Poisson Statistics do MIT 8.13"
          },
          {
            "id": "fis-experimental-8",
            "t": "Experimentos fundadores da física moderna",
            "d": "Efeito fotoelétrico, experimento de Franck-Hertz e espalhamento Compton, com a análise de dados dos passos anteriores.",
            "onde": "MIT 8.13, experimentos Photoelectric Effect, The Franck-Hertz Experiment e Compton Scattering",
            "fazer": "Roteiros Photoelectric Effect e The Franck-Hertz Experiment do MIT 8.13",
            "comp": [
              {
                "tipo": "texto",
                "t": "Cargo Cult Science",
                "a": "Richard Feynman",
                "ano": 1974,
                "url": "https://calteches.library.caltech.edu/51/2/CargoCult.htm",
                "nota": "Discurso de formatura de 1974 sobre honestidade experimental, com o caso da carga do elétron de Millikan."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302113",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302114",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302213",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302214",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-13-14-experimental-physics-i-ii-junior-lab-fall-2016-spring-2017/",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://physics.berkeley.edu/academics/undergraduate-degree/the-major-and-minor-program/4-year-planned-program",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html"
        ]
      },
      {
        "id": "fis-metodos",
        "titulo": "Métodos matemáticos da física",
        "resumo": "Análise vetorial em coordenadas curvilíneas, Fourier, EDOs e funções de Green, cálculo variacional, tensores, funções especiais, equações diferenciais parciais e variável complexa. Corresponde a Física Matemática I e II da USP e a F 520 e F 620 da Unicamp.",
        "fontes": [
          {
            "t": "Mathematical Methods in the Physical Sciences",
            "a": "Mary L. Boas",
            "isbn": "9780471198260",
            "nota": "3ª ed. (Wiley).",
            "tipo": "livro"
          },
          {
            "t": "Mathematical Methods for Physicists",
            "a": "George Arfken, Hans Weber e Frank Harris",
            "isbn": "9780123846549",
            "nota": "7ª ed. (Academic Press). USP (4302204). Mais completo, bom para consulta.",
            "tipo": "livro"
          },
          {
            "t": "Análise de Fourier e Equações Diferenciais Parciais",
            "a": "Djairo Guedes de Figueiredo",
            "nota": "IMPA (Projeto Euclides). USP (4302204).",
            "tipo": "livro"
          }
        ],
        "passos": [
          {
            "id": "fis-metodos-1",
            "t": "Análise vetorial e coordenadas curvilíneas",
            "d": "Gradiente, divergente, rotacional, teoremas de Gauss e Stokes e operadores em coordenadas cilíndricas e esféricas. Usa Cálculo de várias variáveis.",
            "onde": "Boas, cap. 6 e seções 10.8 e 10.9",
            "fazer": "Problemas do cap. 6 do Boas",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. II, cap. 2: Differential Calculus of Vector Fields",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/II_02.html",
                "nota": "Gradiente, divergente e rotacional com significado físico para cada um."
              },
              {
                "tipo": "artigo",
                "t": "The Unreasonable Effectiveness of Mathematics in the Natural Sciences",
                "a": "Eugene Wigner",
                "ano": 1960,
                "url": "https://webhomes.maths.ed.ac.uk/~v1ranick/papers/wigner.pdf",
                "nota": "Ensaio sobre por que a matemática feita por razões internas descreve tão bem o mundo físico."
              }
            ]
          },
          {
            "id": "fis-metodos-2",
            "t": "Séries de Fourier",
            "d": "Funções periódicas, coeficientes, convergência, teorema de Parseval. Usa Análise real.",
            "onde": "Boas, cap. 7, seções 7.1 a 7.11; Figueiredo, capítulos sobre séries de Fourier",
            "fazer": "Problemas do cap. 7 do Boas",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 50: Harmonics",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_50.html",
                "nota": "Série de Fourier apresentada a partir do som de instrumentos musicais."
              }
            ]
          },
          {
            "id": "fis-metodos-3",
            "t": "Transformada de Fourier e delta de Dirac",
            "d": "Transformada de Fourier, convolução e a função delta de Dirac.",
            "onde": "Boas, seções 7.12 e 8.11",
            "fazer": "Problemas da seção 7.12 do Boas"
          },
          {
            "id": "fis-metodos-4",
            "t": "EDOs lineares, transformada de Laplace e funções de Green",
            "d": "EDOs de segunda ordem com coeficientes constantes, transformada de Laplace e funções de Green. Usa Equações diferenciais ordinárias.",
            "onde": "Boas, cap. 8, com as seções 8.8 e 8.12",
            "fazer": "Problemas da seção 8.12 do Boas"
          },
          {
            "id": "fis-metodos-5",
            "t": "Cálculo variacional",
            "d": "Equação de Euler-Lagrange, braquistócrona, geodésicas e equações de Lagrange.",
            "onde": "Boas, cap. 9",
            "fazer": "Problemas do cap. 9 do Boas"
          },
          {
            "id": "fis-metodos-6",
            "t": "Tensores",
            "d": "Tensores cartesianos, tensor de inércia, tensores em coordenadas curvilíneas. Usa Vetores e álgebra linear computacional.",
            "onde": "Boas, cap. 10",
            "fazer": "Problemas do cap. 10 do Boas"
          },
          {
            "id": "fis-metodos-7",
            "t": "Funções especiais",
            "d": "Funções gama e beta, função erro, fórmula de Stirling e integrais elípticas.",
            "onde": "Boas, cap. 11",
            "fazer": "Problemas do cap. 11 do Boas"
          },
          {
            "id": "fis-metodos-8",
            "t": "Séries de potências e polinômios ortogonais",
            "d": "Método de Frobenius, polinômios de Legendre, Hermite e Laguerre, funções de Bessel e conjuntos ortogonais completos.",
            "onde": "Boas, cap. 12; Arfken, capítulos sobre Legendre e Bessel",
            "fazer": "Problemas do cap. 12 do Boas"
          },
          {
            "id": "fis-metodos-9",
            "t": "Equações diferenciais parciais",
            "d": "Separação de variáveis para as equações de Laplace, do calor, de onda e de Schrödinger em coordenadas cartesianas, cilíndricas e esféricas.",
            "onde": "Boas, cap. 13; Figueiredo, capítulos sobre as equações do calor, da onda e de Laplace",
            "fazer": "Problemas do cap. 13 do Boas"
          },
          {
            "id": "fis-metodos-10",
            "t": "Funções de variável complexa",
            "d": "Funções analíticas, teorema dos resíduos, cálculo de integrais reais e transformações conformes. Usa Análise complexa.",
            "onde": "Boas, cap. 14",
            "fazer": "Problemas do cap. 14 do Boas"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302204",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302307",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://catalog.mit.edu/degree-charts/physics-course-8/"
        ]
      },
      {
        "id": "fis-analitica",
        "titulo": "Mecânica analítica",
        "resumo": "Princípio de Hamilton, lagrangianas e hamiltonianas, simetrias e conservação, forças centrais, corpo rígido, pequenas oscilações, transformações canônicas e caos. Corresponde a Mecânica I e II da USP, a F 315 e F 415 da Unicamp e aos cursos 8.223 e 8.09 do MIT.",
        "fontes": [
          {
            "t": "Classical Mechanics",
            "a": "John R. Taylor",
            "isbn": "9781891389221",
            "nota": "University Science Books.",
            "tipo": "livro"
          },
          {
            "t": "Mecânica Analítica",
            "a": "Nivaldo A. Lemos",
            "isbn": "9788588325241",
            "nota": "Livraria da Física, 1ª ed. USP (4302305), que indica a 2ª ed.",
            "tipo": "livro"
          },
          {
            "t": "Classical Mechanics",
            "a": "Herbert Goldstein, Charles Poole e John Safko",
            "isbn": "9780201657029",
            "nota": "3ª ed. (Addison-Wesley). USP (4302305). Referência de pós-graduação.",
            "tipo": "livro"
          },
          {
            "t": "The Theoretical Minimum: Classical Mechanics",
            "a": "Leonard Susskind (Stanford)",
            "url": "https://theoreticalminimum.com/courses/classical-mechanics/2011/fall",
            "nota": "Aulas gravadas que vão da mecânica newtoniana ao formalismo hamiltoniano.",
            "tipo": "aulas",
            "livre": true
          }
        ],
        "passos": [
          {
            "id": "fis-analitica-1",
            "t": "Cálculo variacional e princípio de Hamilton",
            "d": "Ação, equação de Euler-Lagrange e o princípio da mínima ação. O cálculo variacional aparece em Métodos matemáticos da física.",
            "onde": "Taylor, cap. 6; MIT 8.223, notas 1 e 2",
            "fazer": "Problem Set 1 do MIT 8.223",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. II, cap. 19: The Principle of Least Action",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/II_19.html",
                "nota": "Aula especial de Feynman sobre o princípio da mínima ação."
              }
            ]
          },
          {
            "id": "fis-analitica-2",
            "t": "Equações de Lagrange e vínculos",
            "d": "Coordenadas generalizadas, vínculos holônomos, multiplicadores de Lagrange e forças de vínculo.",
            "onde": "Taylor, cap. 7; MIT 8.223, nota 3; MIT 8.09, aulas 1 a 4",
            "fazer": "Problem Set 2 do MIT 8.09"
          },
          {
            "id": "fis-analitica-3",
            "t": "Simetrias e leis de conservação",
            "d": "Coordenadas cíclicas, momento generalizado, conservação da energia e do momento e o teorema de Noether.",
            "onde": "Taylor, cap. 7; MIT 8.223, notas 4 a 6",
            "fazer": "Problem Set 2 do MIT 8.223",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Invariant Variation Problems",
                "a": "Emmy Noether",
                "ano": 1918,
                "url": "https://arxiv.org/abs/physics/0503066",
                "nota": "Tradução inglesa do artigo de 1918 que liga cada simetria contínua a uma lei de conservação."
              }
            ]
          },
          {
            "id": "fis-analitica-4",
            "t": "Forças centrais e problema de dois corpos",
            "d": "Massa reduzida, potencial efetivo, órbitas de Kepler e estabilidade de órbitas.",
            "onde": "Taylor, cap. 8; MIT 8.223, nota 8",
            "fazer": "Problemas do cap. 8 do Taylor"
          },
          {
            "id": "fis-analitica-5",
            "t": "Referenciais não inerciais",
            "d": "Referenciais em rotação, forças de Coriolis e centrífuga, pêndulo de Foucault.",
            "onde": "Taylor, cap. 9; MIT 8.09, aulas 5 a 7",
            "fazer": "Problem Set 3 do MIT 8.09"
          },
          {
            "id": "fis-analitica-6",
            "t": "Corpo rígido",
            "d": "Tensor de inércia, eixos principais, equações de Euler, ângulos de Euler e pião simétrico.",
            "onde": "Taylor, cap. 10; MIT 8.09, aulas 5 a 7",
            "fazer": "Problem Set 4 do MIT 8.09"
          },
          {
            "id": "fis-analitica-7",
            "t": "Osciladores acoplados e modos normais",
            "d": "Pequenas oscilações em torno do equilíbrio, matrizes de massa e de rigidez e modos normais. Usa Vetores e álgebra linear computacional (autovalores).",
            "onde": "Taylor, cap. 11; MIT 8.223, notas 10 a 13; MIT 8.09, aulas 8 e 9",
            "fazer": "Problemas do cap. 11 do Taylor"
          },
          {
            "id": "fis-analitica-8",
            "t": "Formalismo hamiltoniano e colchetes de Poisson",
            "d": "Equações de Hamilton, espaço de fase, teorema de Liouville e colchetes de Poisson.",
            "onde": "Taylor, cap. 13; MIT 8.223, notas 15 e 16",
            "fazer": "Problem Set 4 do MIT 8.223"
          },
          {
            "id": "fis-analitica-9",
            "t": "Transformações canônicas, Hamilton-Jacobi e ângulo-ação",
            "d": "Funções geradoras, equação de Hamilton-Jacobi, variáveis de ângulo-ação e invariantes adiabáticos.",
            "onde": "MIT 8.223, nota 17; MIT 8.09, aulas 9 a 13; Goldstein, capítulos Canonical Transformations e Hamilton-Jacobi Theory and Action-Angle Variables",
            "fazer": "Problem Sets 5 e 6 do MIT 8.09"
          },
          {
            "id": "fis-analitica-10",
            "t": "Mecânica não linear e caos",
            "d": "Pêndulo forçado e amortecido, bifurcações, sensibilidade às condições iniciais e expoentes de Lyapunov.",
            "onde": "Taylor, cap. 12; MIT 8.09, aulas 21 a 26",
            "fazer": "Problemas do cap. 12 do Taylor"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302305",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302306",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-223-classical-mechanics-ii-january-iap-2017/",
          "https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://physics.berkeley.edu/academics/undergraduate-degree/the-major-and-minor-program/4-year-planned-program",
          "https://theoreticalminimum.com/courses/classical-mechanics/2011/fall"
        ]
      },
      {
        "id": "fis-quantica1",
        "titulo": "Mecânica quântica I",
        "resumo": "Função de onda, equação de Schrödinger em uma e três dimensões, formalismo de operadores, momento angular, átomo de hidrogênio, spin e partículas idênticas. Corresponde a Mecânica Quântica I da USP, à F 689 da Unicamp e ao MIT 8.04.",
        "fontes": [
          {
            "t": "Introduction to Quantum Mechanics",
            "a": "David J. Griffiths e Darrell F. Schroeter",
            "isbn": "9781107189638",
            "nota": "3ª ed. (Cambridge). USP (4302403).",
            "tipo": "livro"
          },
          {
            "t": "MIT 8.04 Quantum Physics I",
            "a": "Allan Adams (MIT)",
            "url": "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/",
            "nota": "Spring 2013. 24 aulas em vídeo e 10 problem sets.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "Quantum Mechanics, v. 1",
            "a": "Claude Cohen-Tannoudji, Bernard Diu e Franck Laloë",
            "isbn": "9783527345533",
            "nota": "2ª ed. (Wiley-VCH). USP (4302403). Mais longo e mais formal.",
            "tipo": "livro"
          },
          {
            "t": "The Theoretical Minimum: Quantum Mechanics",
            "a": "Leonard Susskind (Stanford)",
            "url": "https://theoreticalminimum.com/courses/quantum-mechanics/2012/winter",
            "nota": "Aulas gravadas que partem do spin e de sistemas de dois estados.",
            "tipo": "aulas",
            "livre": true
          }
        ],
        "passos": [
          {
            "id": "fis-quantica1-1",
            "t": "Função de onda e interpretação estatística",
            "d": "Equação de Schrödinger, regra de Born, normalização e conservação da probabilidade. Usa Probabilidade.",
            "onde": "Griffiths, cap. 1; MIT 8.04, aulas 1 a 3",
            "fazer": "Problem Set 1 do MIT 8.04"
          },
          {
            "id": "fis-quantica1-2",
            "t": "Valores esperados, operadores e incerteza",
            "d": "Momento como operador, valores esperados e o princípio de incerteza.",
            "onde": "Griffiths, cap. 1; MIT 8.04, aulas 4 e 5",
            "fazer": "Problem Set 2 do MIT 8.04"
          },
          {
            "id": "fis-quantica1-3",
            "t": "Estados estacionários e poço infinito",
            "d": "Separação de variáveis, autoestados de energia, evolução temporal e poço infinito.",
            "onde": "Griffiths, seções 2.1 e 2.2; MIT 8.04, aulas 6 e 7",
            "fazer": "Problem Set 3 do MIT 8.04"
          },
          {
            "id": "fis-quantica1-4",
            "t": "Oscilador harmônico e métodos de operadores",
            "d": "Solução analítica e algébrica do oscilador com operadores de criação e destruição.",
            "onde": "Griffiths, seção 2.3; MIT 8.04, aulas 8 e 9",
            "fazer": "Problem Set 4 do MIT 8.04"
          },
          {
            "id": "fis-quantica1-5",
            "t": "Partícula livre, poços finitos e espalhamento em uma dimensão",
            "d": "Pacotes de onda, potencial delta, poço finito, coeficientes de reflexão e transmissão e ressonâncias.",
            "onde": "Griffiths, seções 2.4 a 2.6; MIT 8.04, aulas 11 a 14",
            "fazer": "Problem Set 6 do MIT 8.04"
          },
          {
            "id": "fis-quantica1-6",
            "t": "Formalismo e notação de Dirac",
            "d": "Espaço de Hilbert, observáveis hermitianos, espectros discreto e contínuo, incerteza generalizada e notação de Dirac. Usa Álgebra linear abstrata.",
            "onde": "Griffiths, cap. 3; MIT 8.04, aula 10",
            "fazer": "Problem Set 5 do MIT 8.04"
          },
          {
            "id": "fis-quantica1-7",
            "t": "Momento angular",
            "d": "Relações de comutação, autovalores por operadores escada e harmônicos esféricos.",
            "onde": "Griffiths, seção 4.3; MIT 8.04, aulas 15 e 16",
            "fazer": "Problem Set 7 do MIT 8.04"
          },
          {
            "id": "fis-quantica1-8",
            "t": "Potenciais centrais e átomo de hidrogênio",
            "d": "Equação de Schrödinger em coordenadas esféricas, equação radial e espectro do hidrogênio. Usa a separação de variáveis de Métodos matemáticos da física.",
            "onde": "Griffiths, seções 4.1 e 4.2; MIT 8.04, aulas 17 e 18",
            "fazer": "Problem Set 8 do MIT 8.04",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. III, cap. 19: The Hydrogen Atom and The Periodic Table",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/III_19.html",
                "nota": "O hidrogênio resolvido e a tabela periódica explicada a partir dele."
              }
            ]
          },
          {
            "id": "fis-quantica1-9",
            "t": "Spin",
            "d": "Spin 1/2, matrizes de Pauli, precessão em campo magnético e interação com campos eletromagnéticos.",
            "onde": "Griffiths, seções 4.4 e 4.5; MIT 8.04, aula 23",
            "fazer": "Problemas da seção 4.4 do Griffiths",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. III, cap. 6: Spin One-Half",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/III_06.html",
                "nota": "Spin 1/2 construído a partir de aparelhos de Stern-Gerlach em sequência."
              }
            ]
          },
          {
            "id": "fis-quantica1-10",
            "t": "Partículas idênticas e sólidos",
            "d": "Bósons e férmions, princípio de exclusão, átomos, potenciais periódicos, bandas de energia e metais, isolantes e semicondutores.",
            "onde": "Griffiths, cap. 5; MIT 8.04, aulas 19 a 22",
            "fazer": "Problem Sets 9 e 10 do MIT 8.04",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. III, cap. 4: Identical Particles",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/III_04.html",
                "nota": "Por que bósons se agrupam e férmions se excluem, a partir de amplitudes."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302403",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://physics.berkeley.edu/academics/undergraduate-degree/the-major-and-minor-program/4-year-planned-program",
          "https://assets.cambridge.org/97811071/89638/frontmatter/9781107189638_frontmatter.pdf",
          "https://theoreticalminimum.com/courses/quantum-mechanics/2012/winter"
        ]
      },
      {
        "id": "fis-eletrodinamica",
        "titulo": "Eletromagnetismo intermediário",
        "resumo": "Eletrostática com condições de contorno, multipolos, campos em meios materiais, leis de conservação, ondas, potenciais, radiação e a forma relativística da eletrodinâmica. Corresponde a Eletromagnetismo I e II da USP, a F 502 e F 602 da Unicamp e ao MIT 8.07.",
        "fontes": [
          {
            "t": "Introduction to Electrodynamics",
            "a": "David J. Griffiths",
            "isbn": "9781108420419",
            "nota": "4ª ed. (Cambridge). USP (4302303).",
            "tipo": "livro"
          },
          {
            "t": "Classical Electrodynamics",
            "a": "John David Jackson",
            "isbn": "9780471309321",
            "nota": "3ª ed. (Wiley). USP (4302304). Referência de pós-graduação.",
            "tipo": "livro"
          },
          {
            "t": "Fundamentos da Teoria Eletromagnética",
            "a": "John R. Reitz, Frederick J. Milford e Robert W. Christy",
            "nota": "Campus. USP (4302303).",
            "tipo": "livro"
          },
          {
            "t": "Lectures on Electromagnetism",
            "a": "David Tong (Cambridge)",
            "url": "https://davidtong.org/teaching/electromagnetism/",
            "nota": "Notas de aula de Cambridge com listas de problemas, partindo das equações de Maxwell.",
            "tipo": "texto",
            "livre": true
          }
        ],
        "passos": [
          {
            "id": "fis-eletrodinamica-1",
            "t": "Análise vetorial e delta de Dirac",
            "d": "Revisão de cálculo vetorial, coordenadas curvilíneas, delta de Dirac em três dimensões e teorema de Helmholtz. Usa Cálculo de várias variáveis.",
            "onde": "Griffiths, cap. 1, com as seções 1.4 e 1.5; MIT 8.07, aulas 1 a 3",
            "fazer": "Problem Set 1 do MIT 8.07"
          },
          {
            "id": "fis-eletrodinamica-2",
            "t": "Eletrostática",
            "d": "Campo, divergente e rotacional de E, potencial, energia e condutores.",
            "onde": "Griffiths, cap. 2; MIT 8.07, aula 4; Tong, cap. 1",
            "fazer": "Problem Set 2 do MIT 8.07"
          },
          {
            "id": "fis-eletrodinamica-3",
            "t": "Equação de Laplace, imagens e separação de variáveis",
            "d": "Unicidade, método das imagens, separação de variáveis em coordenadas cartesianas e esféricas.",
            "onde": "Griffiths, cap. 3; MIT 8.07, aulas 5 a 7",
            "fazer": "Problem Set 3 do MIT 8.07",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. II, cap. 7: The Electric Field in Various Circumstances (Continued)",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/II_07.html",
                "nota": "Método das imagens e campos perto de condutores, com exemplos resolvidos."
              }
            ]
          },
          {
            "id": "fis-eletrodinamica-4",
            "t": "Expansão multipolar e campos em dielétricos",
            "d": "Multipolos, polarização, vetor D e condições de contorno em dielétricos lineares.",
            "onde": "Griffiths, cap. 3 (multipolos) e cap. 4; MIT 8.07, aulas 8 e 9",
            "fazer": "Problem Set 4 do MIT 8.07"
          },
          {
            "id": "fis-eletrodinamica-5",
            "t": "Magnetostática",
            "d": "Biot-Savart, divergente e rotacional de B, potencial vetor e dipolo magnético.",
            "onde": "Griffiths, cap. 5; MIT 8.07, aula 10; Tong, cap. 2",
            "fazer": "Problem Set 5 do MIT 8.07"
          },
          {
            "id": "fis-eletrodinamica-6",
            "t": "Campos magnéticos na matéria",
            "d": "Magnetização, correntes ligadas, campo H e meios lineares e não lineares.",
            "onde": "Griffiths, cap. 6; MIT 8.07, aula 11",
            "fazer": "Problemas do cap. 6 do Griffiths"
          },
          {
            "id": "fis-eletrodinamica-7",
            "t": "Eletrodinâmica e leis de conservação",
            "d": "Força eletromotriz, indução, equações de Maxwell, teorema de Poynting, tensor das tensões de Maxwell e momento do campo.",
            "onde": "Griffiths, caps. 7 e 8; MIT 8.07, aulas 12 e 13; Tong, cap. 3",
            "fazer": "Problemas do cap. 8 do Griffiths",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. II, cap. 27: Field Energy and Field Momentum",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/II_27.html",
                "nota": "Onde está a energia do campo e o paradoxo do momento angular de um disco carregado."
              }
            ]
          },
          {
            "id": "fis-eletrodinamica-8",
            "t": "Ondas eletromagnéticas",
            "d": "Ondas no vácuo e em meios, reflexão e transmissão, absorção, dispersão e guias de onda.",
            "onde": "Griffiths, cap. 9; MIT 8.07, aula 14",
            "fazer": "Problemas do cap. 9 do Griffiths"
          },
          {
            "id": "fis-eletrodinamica-9",
            "t": "Potenciais, calibres e radiação",
            "d": "Potenciais escalar e vetor, calibres, potenciais retardados, Liénard-Wiechert, radiação de dipolo e fórmula de Larmor.",
            "onde": "Griffiths, caps. 10 e 11; MIT 8.07, aulas 15 e 16; Tong, cap. 5",
            "fazer": "Problem Sets 9 e 10 do MIT 8.07",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. II, cap. 21: Solutions of Maxwell's Equations with Currents and Charges",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/II_21.html",
                "nota": "Potenciais retardados e a radiação de cargas em movimento."
              }
            ]
          },
          {
            "id": "fis-eletrodinamica-10",
            "t": "Eletrodinâmica e relatividade",
            "d": "Mecânica relativística em notação tensorial, tensor do campo e equações de Maxwell covariantes.",
            "onde": "Griffiths, cap. 12; Tong, cap. 4",
            "fazer": "Problemas do cap. 12 do Griffiths"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302303",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302304",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-07-electromagnetism-ii-fall-2012/",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://physics.berkeley.edu/academics/undergraduate-degree/the-major-and-minor-program/4-year-planned-program",
          "https://assets.cambridge.org/97811084/20419/frontmatter/9781108420419_frontmatter.pdf",
          "https://davidtong.org/teaching/electromagnetism/"
        ]
      },
      {
        "id": "fis-estatistica",
        "titulo": "Mecânica estatística",
        "resumo": "Ensembles microcanônico, canônico e grande canônico, gases clássicos e quânticos, radiação de corpo negro, condensação de Bose-Einstein, transições de fase e o modelo de Ising. Corresponde a Mecânica Estatística da USP, à F 604 da Unicamp e ao MIT 8.044.",
        "fontes": [
          {
            "t": "Introdução à Física Estatística",
            "a": "Sílvio R. A. Salinas",
            "isbn": "9788531403866",
            "nota": "2ª ed. (EDUSP). USP (4302401).",
            "tipo": "livro"
          },
          {
            "t": "An Introduction to Thermal Physics",
            "a": "Daniel V. Schroeder",
            "isbn": "9780192895554",
            "nota": "Oxford University Press. USP (4302401).",
            "tipo": "livro"
          },
          {
            "t": "Fundamentals of Statistical and Thermal Physics",
            "a": "Frederick Reif",
            "isbn": "9781577666127",
            "nota": "Reedição da Waveland Press.",
            "tipo": "livro"
          },
          {
            "t": "The Theoretical Minimum: Statistical Mechanics",
            "a": "Leonard Susskind (Stanford)",
            "url": "https://theoreticalminimum.com/courses/statistical-mechanics/2013/spring",
            "nota": "Aulas gravadas de entropia, ensembles e transições de fase.",
            "tipo": "aulas",
            "livre": true
          }
        ],
        "passos": [
          {
            "id": "fis-estatistica-1",
            "t": "Métodos estatísticos e passeio aleatório",
            "d": "Distribuição binomial, passeio aleatório, limite gaussiano e médias. Usa Probabilidade.",
            "onde": "Salinas, cap. 1; MIT 8.044, aulas 1 a 4",
            "fazer": "Problem Sets 1 e 2 do MIT 8.044"
          },
          {
            "id": "fis-estatistica-2",
            "t": "Descrição estatística e ensemble microcanônico",
            "d": "Espaço de fase, microestados, postulado das probabilidades iguais, entropia e conexão com a termodinâmica.",
            "onde": "Salinas, caps. 2 a 4; MIT 8.044, aulas 7 e 8",
            "fazer": "Exercícios do cap. 4 do Salinas"
          },
          {
            "id": "fis-estatistica-3",
            "t": "Ensemble canônico",
            "d": "Fator de Boltzmann, função de partição, energia livre e flutuações de energia.",
            "onde": "Salinas, cap. 5; Schroeder, seções 6.1, 6.2 e 6.5; MIT 8.044, aulas 12 e 13",
            "fazer": "Problem Set 6 do MIT 8.044"
          },
          {
            "id": "fis-estatistica-4",
            "t": "Gás clássico e equipartição",
            "d": "Gás ideal no ensemble canônico, teorema da equipartição, distribuição de velocidades de Maxwell e gases poliatômicos.",
            "onde": "Salinas, cap. 6; Schroeder, seções 6.3, 6.4, 6.6 e 6.7; MIT 8.044, aula 14",
            "fazer": "Problem Set 7 do MIT 8.044"
          },
          {
            "id": "fis-estatistica-5",
            "t": "Paramagnetismo e sistemas de dois níveis",
            "d": "Paramagneto ideal, temperatura negativa e lei de Curie.",
            "onde": "Schroeder, seção 3.3; MIT 8.044, aula 16",
            "fazer": "Problem Set 8 do MIT 8.044"
          },
          {
            "id": "fis-estatistica-6",
            "t": "Ensemble grande canônico",
            "d": "Fator de Gibbs, potencial químico, grande função de partição e ensemble das pressões.",
            "onde": "Salinas, cap. 7; Schroeder, seção 7.1; MIT 8.044, aula 18",
            "fazer": "Problem Set 9 do MIT 8.044"
          },
          {
            "id": "fis-estatistica-7",
            "t": "Gases ideais quânticos e gás de Fermi",
            "d": "Estatísticas de Bose-Einstein e Fermi-Dirac, gás de Fermi degenerado, elétrons em metais e anãs brancas.",
            "onde": "Salinas, caps. 8 e 9; Schroeder, seções 7.2 e 7.3; MIT 8.044, aulas 17, 19 e 20",
            "fazer": "Problem Set 10 do MIT 8.044"
          },
          {
            "id": "fis-estatistica-8",
            "t": "Bósons: fótons, fônons e condensação de Bose-Einstein",
            "d": "Radiação de corpo negro, modelo de Debye, fônons e mágnons, condensação de Bose-Einstein.",
            "onde": "Salinas, caps. 10 e 11; Schroeder, seções 7.4 a 7.6; MIT 8.044, aulas 15 e 22",
            "fazer": "Problem Set 11 do MIT 8.044",
            "comp": [
              {
                "tipo": "palestra",
                "t": "When atoms behave as waves: Bose-Einstein condensation and the atom laser",
                "a": "Wolfgang Ketterle",
                "ano": 2001,
                "url": "https://www.nobelprize.org/prizes/physics/2001/ketterle/lecture/",
                "nota": "Palestra Nobel sobre a primeira realização experimental do condensado em gases atômicos."
              }
            ]
          },
          {
            "id": "fis-estatistica-9",
            "t": "Transições de fase, modelo de Ising e grupo de renormalização",
            "d": "Teorias clássicas de van der Waals e Curie-Weiss, campo médio, modelo de Ising, expoentes críticos e escala.",
            "onde": "Salinas, caps. 12 a 14; Schroeder, seção 8.2",
            "fazer": "Exercícios do cap. 13 do Salinas",
            "comp": [
              {
                "tipo": "palestra",
                "t": "The renormalization group and critical phenomena",
                "a": "Kenneth G. Wilson",
                "ano": 1982,
                "url": "https://www.nobelprize.org/prizes/physics/1982/wilson/lecture/",
                "nota": "A palestra Nobel que explica o grupo de renormalização aplicado a fenômenos críticos."
              },
              {
                "tipo": "palestra",
                "t": "Multiple equilibria",
                "a": "Giorgio Parisi",
                "ano": 2021,
                "url": "https://www.nobelprize.org/prizes/physics/2021/parisi/lecture/",
                "nota": "Parisi apresenta sistemas desordenados e vidros de spin, em que há muitos estados de equilíbrio."
              }
            ]
          },
          {
            "id": "fis-estatistica-10",
            "t": "Fenômenos fora do equilíbrio",
            "d": "Equação de Boltzmann, movimento browniano, equações de Langevin e mestra. Usa Processos estocásticos.",
            "onde": "Salinas, caps. 15 e 16",
            "fazer": "Exercícios do cap. 16 do Salinas",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Discontinuous structure of matter",
                "a": "Jean Baptiste Perrin",
                "ano": 1926,
                "url": "https://www.nobelprize.org/prizes/physics/1926/perrin/lecture/",
                "nota": "Perrin relata as medidas do movimento browniano que confirmaram a teoria de Einstein e a existência dos átomos."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302401",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://physics.berkeley.edu/academics/undergraduate-degree/the-major-and-minor-program/4-year-planned-program",
          "https://www.edusp.com.br/livros/introducao-a-fisica-estatistica/",
          "https://physics.weber.edu/thermal/contents.html",
          "https://theoreticalminimum.com/courses/statistical-mechanics/2013/spring"
        ]
      },
      {
        "id": "fis-quantica2",
        "titulo": "Mecânica quântica II",
        "resumo": "Espaços de Hilbert, dinâmica quântica, sistemas de dois níveis, produto tensorial e emaranhamento, adição de momento angular, teoria de perturbação, WKB, aproximação adiabática e espalhamento. Corresponde a Mecânica Quântica II da USP, à F 789 da Unicamp e aos cursos 8.05 e 8.06 do MIT.",
        "fontes": [
          {
            "t": "Introduction to Quantum Mechanics",
            "a": "David J. Griffiths e Darrell F. Schroeter",
            "isbn": "9781107189638",
            "nota": "3ª ed. (Cambridge). USP (4302403).",
            "tipo": "livro"
          },
          {
            "t": "Principles of Quantum Mechanics",
            "a": "R. Shankar",
            "isbn": "9780306447907",
            "nota": "2ª ed. (Springer). USP (4302404).",
            "tipo": "livro"
          },
          {
            "t": "MIT 8.05 Quantum Physics II",
            "a": "Barton Zwiebach (MIT)",
            "url": "https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/",
            "nota": "Fall 2013. Aulas em vídeo sobre o formalismo, com 11 listas de exercícios.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "MIT 8.06 Quantum Physics III",
            "a": "Barton Zwiebach (MIT)",
            "url": "https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/",
            "nota": "Spring 2018. Aulas em vídeo sobre aproximações e espalhamento, com 9 problem sets.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "Mastering Quantum Mechanics",
            "a": "Barton Zwiebach",
            "isbn": "9780262046138",
            "nota": "MIT Press, 2022. Livro do professor das aulas de 8.05 e 8.06.",
            "tipo": "livro"
          }
        ],
        "passos": [
          {
            "id": "fis-quantica2-1",
            "t": "Revisão de mecânica ondulatória e spin 1/2",
            "d": "Revisão da mecânica ondulatória, aparelho de Stern-Gerlach, spin 1/2 e primeiros bras e kets.",
            "onde": "MIT 8.05, aulas 1 a 4; Griffiths, seção 4.4",
            "fazer": "Assignments 1 e 2 do MIT 8.05"
          },
          {
            "id": "fis-quantica2-2",
            "t": "Espaços vetoriais, operadores e notação de Dirac",
            "d": "Espaços vetoriais, operadores lineares, espectro, operadores hermitianos e unitários, notação de Dirac. Usa Álgebra linear abstrata.",
            "onde": "MIT 8.05, aulas 5 a 9; Shankar, cap. 1; Griffiths, cap. 3",
            "fazer": "Assignments 3 e 4 do MIT 8.05"
          },
          {
            "id": "fis-quantica2-3",
            "t": "Incerteza, observáveis compatíveis e dinâmica quântica",
            "d": "Relação de incerteza geral, observáveis que comutam, operador de evolução, quadros de Schrödinger e Heisenberg, estados coerentes.",
            "onde": "MIT 8.05, aulas 10 a 16",
            "fazer": "Assignments 5 a 7 do MIT 8.05"
          },
          {
            "id": "fis-quantica2-4",
            "t": "Sistemas de dois níveis, produto tensorial e emaranhamento",
            "d": "Sistemas de dois estados, ressonância magnética, sistemas de várias partículas, emaranhamento e desigualdade de Bell.",
            "onde": "MIT 8.05, aulas 16 a 20; Griffiths, cap. 12; MIT 8.04, aula 24",
            "fazer": "Assignments 8 e 9 do MIT 8.05",
            "comp": [
              {
                "tipo": "texto",
                "t": "Bell's Theorem",
                "a": "Stanford Encyclopedia of Philosophy",
                "url": "https://plato.stanford.edu/entries/bell-theorem/",
                "nota": "Verbete sobre o teorema de Bell, com o argumento de EPR e os testes experimentais."
              },
              {
                "tipo": "palestra",
                "t": "From Einstein's doubts to quantum technologies: non-locality a fruitful image",
                "a": "Alain Aspect",
                "ano": 2022,
                "url": "https://www.nobelprize.org/prizes/physics/2022/aspect/lecture/",
                "nota": "Palestra Nobel sobre os testes das desigualdades de Bell."
              }
            ]
          },
          {
            "id": "fis-quantica2-5",
            "t": "Momento angular e adição de momentos angulares",
            "d": "Álgebra do momento angular, spin, adição de momentos angulares e coeficientes de Clebsch-Gordan.",
            "onde": "MIT 8.05, aulas 20 a 26; Griffiths, seções 4.3 e 4.4",
            "fazer": "Assignments 10 e 11 do MIT 8.05"
          },
          {
            "id": "fis-quantica2-6",
            "t": "Perturbação independente do tempo, estrutura fina e efeito Zeeman",
            "d": "Perturbação não degenerada e degenerada, estrutura fina e hiperfina do hidrogênio e efeito Zeeman.",
            "onde": "MIT 8.06, aulas 1 a 6; Griffiths, cap. 7",
            "fazer": "Problem Sets 1 e 2 do MIT 8.06"
          },
          {
            "id": "fis-quantica2-7",
            "t": "Método variacional e aproximação WKB",
            "d": "Princípio variacional, estado fundamental do hélio, aproximação WKB, fórmulas de conexão e tunelamento.",
            "onde": "MIT 8.06, aulas 7 e 8; Griffiths, caps. 8 e 9",
            "fazer": "Problem Set 3 do MIT 8.06"
          },
          {
            "id": "fis-quantica2-8",
            "t": "Perturbação dependente do tempo e interação com a luz",
            "d": "Teoria de perturbação dependente do tempo, regra de ouro de Fermi, absorção, emissão estimulada e espontânea, partículas carregadas em campos eletromagnéticos.",
            "onde": "MIT 8.06, aulas 9 a 14; Griffiths, cap. 11",
            "fazer": "Problem Sets 4 e 5 do MIT 8.06"
          },
          {
            "id": "fis-quantica2-9",
            "t": "Aproximação adiabática e fase de Berry",
            "d": "Teorema adiabático, fase geométrica de Berry e aproximação de Born-Oppenheimer em moléculas.",
            "onde": "MIT 8.06, aulas 15 a 18; Griffiths, seção 11.5",
            "fazer": "Problem Sets 6 e 7 do MIT 8.06"
          },
          {
            "id": "fis-quantica2-10",
            "t": "Espalhamento",
            "d": "Seção de choque, ondas parciais, defasagens, aproximação de Born e partículas idênticas no espalhamento.",
            "onde": "MIT 8.06, aulas 19 a 24; Griffiths, cap. 10",
            "fazer": "Problem Sets 8 e 9 do MIT 8.06"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4302404",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/",
          "https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://physics.berkeley.edu/academics/undergraduate-degree/the-major-and-minor-program/4-year-planned-program",
          "https://assets.cambridge.org/97811071/89638/frontmatter/9781107189638_frontmatter.pdf"
        ]
      },
      {
        "id": "fis-computacional",
        "titulo": "Física computacional",
        "optativo": true,
        "resumo": "Derivadas e integrais numéricas, sistemas lineares, autovalores, FFT, EDOs e EDPs, Monte Carlo, aplicados a problemas de física em Python. Optativa na USP, núcleo do segundo e terceiro anos em Cambridge.",
        "fontes": [
          {
            "t": "Computational Physics",
            "a": "Mark Newman",
            "isbn": "9781480145511",
            "url": "https://websites.umich.edu/~mejn/cp/",
            "nota": "1ª ed. Programas, dados e enunciados dos exercícios grátis no site do autor. Há 2ª ed.",
            "tipo": "livro"
          },
          {
            "t": "Computational Physics",
            "a": "Nicholas J. Giordano e Hisao Nakanishi",
            "isbn": "9780131469907",
            "nota": "2ª ed. (Pearson). USP (4300331).",
            "tipo": "livro"
          },
          {
            "t": "Numerical Recipes: The Art of Scientific Computing",
            "a": "William Press e outros",
            "isbn": "9780521880688",
            "url": "https://numerical.recipes/",
            "nota": "3ª ed. (Cambridge). USP (4300331). Referência de algoritmos.",
            "tipo": "livro"
          }
        ],
        "passos": [
          {
            "id": "fis-computacional-1",
            "t": "Python, gráficos e precisão numérica",
            "d": "Programação científica em Python, visualização, erros de arredondamento e custo computacional. Usa Métodos numéricos e otimização.",
            "onde": "Newman, caps. 2 a 4",
            "fazer": "Exercícios do cap. 4 do Newman"
          },
          {
            "id": "fis-computacional-2",
            "t": "Integrais e derivadas",
            "d": "Regras do trapézio e de Simpson, quadratura gaussiana, estimativa de erro e derivadas numéricas.",
            "onde": "Newman, cap. 5",
            "fazer": "Exercícios do cap. 5 do Newman"
          },
          {
            "id": "fis-computacional-3",
            "t": "Sistemas lineares, autovalores e equações não lineares",
            "d": "Eliminação gaussiana e LU, autovalores, método de Newton e busca de mínimos.",
            "onde": "Newman, cap. 6",
            "fazer": "Exercícios do cap. 6 do Newman"
          },
          {
            "id": "fis-computacional-4",
            "t": "Transformada de Fourier",
            "d": "Transformada discreta, FFT e filtragem de sinais.",
            "onde": "Newman, cap. 7",
            "fazer": "Exercícios do cap. 7 do Newman",
            "comp": [
              {
                "tipo": "artigo",
                "t": "An Algorithm for the Machine Calculation of Complex Fourier Series",
                "a": "Cooley e Tukey",
                "ano": 1965,
                "url": "https://www.ece.ucdavis.edu/~bbaas/281/papers/CooleyTukey.1965.pdf",
                "nota": "O artigo de cinco páginas que popularizou a FFT."
              }
            ]
          },
          {
            "id": "fis-computacional-5",
            "t": "Equações diferenciais ordinárias",
            "d": "Euler, Runge-Kutta, passo adaptativo, leapfrog, Verlet e Bulirsch-Stoer, com órbitas e osciladores não lineares.",
            "onde": "Newman, cap. 8, seções 8.1 a 8.5",
            "fazer": "Exercícios do cap. 8 do Newman",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Studies of Nonlinear Problems",
                "a": "Fermi, Pasta e Ulam",
                "ano": 1955,
                "url": "https://www.osti.gov/biblio/4376203",
                "nota": "Um dos primeiros experimentos numéricos da física, que integra uma cadeia de osciladores não lineares."
              }
            ]
          },
          {
            "id": "fis-computacional-6",
            "t": "Problemas de contorno e autovalores",
            "d": "Método do tiro e problemas de autovalor, como estados ligados da equação de Schrödinger.",
            "onde": "Newman, seção 8.6",
            "fazer": "Exercícios da seção 8.6 do Newman"
          },
          {
            "id": "fis-computacional-7",
            "t": "Equações diferenciais parciais",
            "d": "Relaxação, Gauss-Seidel, método FTCS, Crank-Nicolson e métodos espectrais.",
            "onde": "Newman, cap. 9",
            "fazer": "Exercícios do cap. 9 do Newman"
          },
          {
            "id": "fis-computacional-8",
            "t": "Processos aleatórios e Monte Carlo",
            "d": "Números aleatórios, integração por Monte Carlo, amostragem por importância, algoritmo de Metropolis e recozimento simulado. Usa Probabilidade.",
            "onde": "Newman, cap. 10",
            "fazer": "Exercícios do cap. 10 do Newman"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4300218",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4300331",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://websites.umich.edu/~mejn/cp/"
        ]
      },
      {
        "id": "fis-rg",
        "titulo": "Relatividade geral",
        "optativo": true,
        "resumo": "Princípio de equivalência, espaço-tempo curvo, geodésicas, solução de Schwarzschild, buracos negros, ondas gravitacionais e a equação de Einstein. Optativa na USP e no MIT, núcleo do terceiro ano em Cambridge.",
        "fontes": [
          {
            "t": "Gravity: An Introduction to Einstein's General Relativity",
            "a": "James B. Hartle",
            "isbn": "9781316517543",
            "nota": "Cambridge, reedição do texto de 2003. Física primeiro, matemática depois.",
            "tipo": "livro"
          },
          {
            "t": "Spacetime and Geometry",
            "a": "Sean M. Carroll",
            "isbn": "9781108488396",
            "nota": "Cambridge. Texto do MIT 8.962.",
            "tipo": "livro"
          },
          {
            "t": "Lecture Notes on General Relativity",
            "a": "Sean M. Carroll",
            "url": "https://arxiv.org/abs/gr-qc/9712019",
            "nota": "As notas de aula que deram origem ao livro.",
            "tipo": "texto",
            "livre": true
          },
          {
            "t": "A First Course in General Relativity",
            "a": "Bernard Schutz",
            "isbn": "9780521887052",
            "nota": "2ª ed. (Cambridge). USP (4300337).",
            "tipo": "livro"
          },
          {
            "t": "MIT 8.962 General Relativity",
            "a": "Scott Hughes (MIT)",
            "url": "https://ocw.mit.edu/courses/8-962-general-relativity-spring-2020/",
            "nota": "Spring 2020. Aulas em vídeo de pós-graduação, com 9 problem sets.",
            "tipo": "aulas",
            "livre": true
          }
        ],
        "passos": [
          {
            "id": "fis-rg-1",
            "t": "Gravidade newtoniana e princípio de equivalência",
            "d": "Gravitação newtoniana como campo, igualdade entre massa inercial e gravitacional e a gravidade como geometria.",
            "onde": "Hartle, caps. 1 a 3 e 6; MIT 8.962, aulas 6 e 7",
            "fazer": "Problemas do cap. 6 do Hartle"
          },
          {
            "id": "fis-rg-2",
            "t": "Espaço-tempo plano em linguagem geométrica",
            "d": "Relatividade especial com vetores e tensores, quadrivetores e tensor energia-momento.",
            "onde": "Hartle, caps. 4 e 5; MIT 8.962, aulas 1 a 5",
            "fazer": "Problem Set 1 do MIT 8.962"
          },
          {
            "id": "fis-rg-3",
            "t": "Espaço-tempo curvo e métrica",
            "d": "Métrica, coordenadas, vetores e referenciais locais inerciais.",
            "onde": "Hartle, cap. 7; MIT 8.962, aulas 6 e 7",
            "fazer": "Problem Set 2 do MIT 8.962"
          },
          {
            "id": "fis-rg-4",
            "t": "Geodésicas",
            "d": "Equação da geodésica, quantidades conservadas e vetores de Killing.",
            "onde": "Hartle, cap. 8; MIT 8.962, aulas 8 e 9",
            "fazer": "Problem Set 3 do MIT 8.962"
          },
          {
            "id": "fis-rg-5",
            "t": "Solução de Schwarzschild e testes no Sistema Solar",
            "d": "Geometria fora de uma estrela esférica, desvio para o vermelho, precessão do periélio, deflexão da luz e atraso de Shapiro.",
            "onde": "Hartle, caps. 9 e 10",
            "fazer": "Problemas do cap. 9 do Hartle"
          },
          {
            "id": "fis-rg-6",
            "t": "Buracos negros",
            "d": "Colapso gravitacional, horizonte de eventos, coordenadas de Kruskal, buracos negros astrofísicos e em rotação.",
            "onde": "Hartle, caps. 12 a 15; MIT 8.962, aulas 22 e 23",
            "fazer": "Problem Set 9 do MIT 8.962",
            "comp": [
              {
                "tipo": "artigo",
                "t": "First M87 Event Horizon Telescope Results. I. The Shadow of the Supermassive Black Hole",
                "a": "Event Horizon Telescope Collaboration",
                "ano": 2019,
                "url": "https://iopscience.iop.org/article/10.3847/2041-8213/ab0ec7",
                "nota": "A primeira imagem da sombra de um buraco negro."
              }
            ]
          },
          {
            "id": "fis-rg-7",
            "t": "Ondas gravitacionais",
            "d": "Gravidade linearizada, ondas gravitacionais, detecção e emissão.",
            "onde": "Hartle, caps. 16 e 23; MIT 8.962, aulas 14 a 17",
            "fazer": "Problem Sets 5 e 6 do MIT 8.962",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Observation of Gravitational Waves from a Binary Black Hole Merger",
                "a": "LIGO e Virgo",
                "ano": 2016,
                "url": "https://arxiv.org/abs/1602.03837",
                "nota": "O artigo da primeira detecção direta de ondas gravitacionais."
              },
              {
                "tipo": "palestra",
                "t": "LIGO and gravitational waves III",
                "a": "Kip S. Thorne",
                "ano": 2017,
                "url": "https://www.nobelprize.org/prizes/physics/2017/thorne/lecture/",
                "nota": "Thorne conta a história e a física do LIGO."
              }
            ]
          },
          {
            "id": "fis-rg-8",
            "t": "Curvatura e equação de Einstein",
            "d": "Derivada covariante, tensor de Riemann, desvio geodésico, equação de Einstein e sua fonte. Usa os tensores de Métodos matemáticos da física.",
            "onde": "Hartle, caps. 20 a 22; MIT 8.962, aulas 10 a 13",
            "fazer": "Problem Set 4 do MIT 8.962"
          },
          {
            "id": "fis-rg-9",
            "t": "Estrelas relativísticas e modelos cosmológicos",
            "d": "Equilíbrio de estrelas relativísticas, métrica de Friedmann-Robertson-Walker e modelos de universo.",
            "onde": "Hartle, caps. 18 e 24; MIT 8.962, aulas 18 a 21",
            "fazer": "Problem Sets 7 e 8 do MIT 8.962"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4300337",
          "https://catalog.mit.edu/degree-charts/physics-course-8/",
          "https://ocw.mit.edu/courses/8-962-general-relativity-spring-2020/",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/",
          "https://assets.cambridge.org/97813165/17543/frontmatter/9781316517543_frontmatter.pdf",
          "https://theoreticalminimum.com/courses/general-relativity/2012/fall"
        ]
      },
      {
        "id": "fis-cosmologia",
        "titulo": "Cosmologia",
        "optativo": true,
        "resumo": "Expansão do universo, equações de Friedmann, modelos cosmológicos, matéria escura, radiação cósmica de fundo, nucleossíntese, inflação e formação de estruturas. Optativa na USP e no MIT.",
        "fontes": [
          {
            "t": "Introduction to Cosmology",
            "a": "Barbara Ryden",
            "isbn": "9781107154834",
            "nota": "2ª ed. (Cambridge). USP (4300430) e MIT 8.286.",
            "tipo": "livro"
          },
          {
            "t": "MIT 8.286 The Early Universe",
            "a": "Alan Guth (MIT)",
            "url": "https://ocw.mit.edu/courses/8-286-the-early-universe-fall-2013/",
            "nota": "Fall 2013. Aulas em vídeo do autor da teoria da inflação, com 10 problem sets.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "The First Three Minutes",
            "a": "Steven Weinberg",
            "isbn": "9780465024377",
            "nota": "Basic Books. Leitura do MIT 8.286.",
            "tipo": "livro"
          },
          {
            "t": "The Theoretical Minimum: Cosmology",
            "a": "Leonard Susskind (Stanford)",
            "url": "https://theoreticalminimum.com/courses/cosmology/2013/winter",
            "nota": "Aulas gravadas de cosmologia com o mínimo de relatividade geral.",
            "tipo": "aulas",
            "livre": true
          }
        ],
        "passos": [
          {
            "id": "fis-cosmologia-1",
            "t": "Observações fundamentais",
            "d": "Céu noturno escuro, isotropia e homogeneidade, lei de Hubble e a radiação de fundo como observação.",
            "onde": "Ryden, caps. 1 e 2; MIT 8.286, aulas 1 a 3",
            "fazer": "Problem Set 1 do MIT 8.286",
            "comp": [
              {
                "tipo": "palestra",
                "t": "My path to the accelerating universe",
                "a": "Adam G. Riess",
                "ano": 2011,
                "url": "https://www.nobelprize.org/prizes/physics/2011/riess/lecture/",
                "nota": "Riess relata como as supernovas revelaram a expansão acelerada."
              }
            ]
          },
          {
            "id": "fis-cosmologia-2",
            "t": "Cinemática da expansão",
            "d": "Fator de escala, desvio para o vermelho cosmológico e horizontes.",
            "onde": "Ryden, cap. 3; MIT 8.286, aulas 4 a 6",
            "fazer": "Problem Set 2 do MIT 8.286"
          },
          {
            "id": "fis-cosmologia-3",
            "t": "Dinâmica: equações de Friedmann",
            "d": "Equações de Friedmann, de fluido e de estado, a partir de Newton e de Einstein.",
            "onde": "Ryden, cap. 4; MIT 8.286, aulas 5 a 9",
            "fazer": "Problem Set 3 do MIT 8.286"
          },
          {
            "id": "fis-cosmologia-4",
            "t": "Geometrias não euclidianas e métrica de Robertson-Walker",
            "d": "Espaços com curvatura, métrica de Robertson-Walker e distâncias em cosmologia.",
            "onde": "Ryden, cap. 3; MIT 8.286, aulas 10 a 14",
            "fazer": "Problem Sets 4 e 5 do MIT 8.286"
          },
          {
            "id": "fis-cosmologia-5",
            "t": "Modelos de universo e parâmetros cosmológicos",
            "d": "Universos de um e vários componentes, constante cosmológica, distâncias de luminosidade e supernovas tipo Ia.",
            "onde": "Ryden, caps. 5 e 6; MIT 8.286, aulas 19 e 20",
            "fazer": "Problem Sets 7 e 8 do MIT 8.286",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Observational Evidence from Supernovae for an Accelerating Universe and a Cosmological Constant",
                "a": "Riess e outros",
                "ano": 1998,
                "url": "https://arxiv.org/abs/astro-ph/9805201",
                "nota": "Um dos dois artigos de 1998 que mostraram a aceleração da expansão."
              }
            ]
          },
          {
            "id": "fis-cosmologia-6",
            "t": "Matéria escura",
            "d": "Evidências em galáxias e aglomerados, lentes gravitacionais e candidatos a matéria escura.",
            "onde": "Ryden, cap. 7",
            "fazer": "Problemas do cap. 7 do Ryden"
          },
          {
            "id": "fis-cosmologia-7",
            "t": "Radiação cósmica de fundo e nucleossíntese",
            "d": "Universo primordial quente, recombinação, desacoplamento, anisotropias e produção de elementos leves.",
            "onde": "Ryden, caps. 8 e 9; MIT 8.286, aulas 15 a 18",
            "fazer": "Problem Set 6 do MIT 8.286",
            "comp": [
              {
                "tipo": "palestra",
                "t": "The origin of elements",
                "a": "Arno A. Penzias",
                "ano": 1978,
                "url": "https://www.nobelprize.org/prizes/physics/1978/penzias/lecture/",
                "nota": "Penzias liga a radiação de fundo, descoberta com Wilson, à origem dos elementos."
              }
            ]
          },
          {
            "id": "fis-cosmologia-8",
            "t": "Inflação e formação de estruturas",
            "d": "Problemas do Big Bang quente, inflação, instabilidade gravitacional e o papel de bárions e fótons.",
            "onde": "Ryden, caps. 10 a 12; MIT 8.286, aulas 21 a 23",
            "fazer": "Problem Sets 9 e 10 do MIT 8.286",
            "comp": [
              {
                "tipo": "palestra",
                "t": "How physical cosmology grew",
                "a": "James Peebles",
                "ano": 2019,
                "url": "https://www.nobelprize.org/prizes/physics/2019/peebles/lecture/",
                "nota": "Peebles conta como a cosmologia virou uma ciência de precisão."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4300430",
          "https://ocw.mit.edu/courses/8-286-the-early-universe-fall-2013/",
          "https://assets.cambridge.org/97811071/54834/frontmatter/9781107154834_frontmatter.pdf",
          "https://theoreticalminimum.com/courses/cosmology/2013/winter"
        ]
      },
      {
        "id": "fis-solido",
        "titulo": "Física do estado sólido",
        "optativo": true,
        "resumo": "Capacidade térmica de sólidos, modelos de elétrons livres, ligações, estrutura cristalina, difração, fônons, bandas de energia e semicondutores. Obrigatória na Unicamp (F 888), optativa na USP e no MIT.",
        "fontes": [
          {
            "t": "The Oxford Solid State Basics",
            "a": "Steven H. Simon",
            "isbn": "9780199680771",
            "nota": "Oxford, 2013. Curto e moderno, com aulas gravadas do autor.",
            "tipo": "livro"
          },
          {
            "t": "Oxford Solid State Basics",
            "a": "Steven H. Simon (Oxford)",
            "url": "https://podcasts.ox.ac.uk/series/oxford-solid-state-basics",
            "nota": "Aulas gravadas que seguem o livro.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "Open Solid State Notes",
            "a": "TU Delft",
            "url": "https://solidstate.quantumtinkerer.tudelft.nl/",
            "nota": "Notas de curso baseadas no Simon, com exercícios e soluções.",
            "tipo": "texto",
            "livre": true
          },
          {
            "t": "Introduction to Solid State Physics",
            "a": "Charles Kittel",
            "isbn": "9780471415268",
            "nota": "8ª ed. (Wiley). USP (4300402) e MIT 8.231.",
            "tipo": "livro"
          },
          {
            "t": "Solid State Physics",
            "a": "Neil Ashcroft e N. David Mermin",
            "isbn": "9780030839931",
            "nota": "USP (4300402). Referência mais avançada.",
            "tipo": "livro"
          }
        ],
        "passos": [
          {
            "id": "fis-solido-1",
            "t": "Capacidade térmica: modelos de Einstein e Debye",
            "d": "Calor específico de sólidos, quantização das vibrações e o limite de baixas temperaturas.",
            "onde": "Notas de Delft, lições 1 e 2; Kittel, cap. 5",
            "fazer": "Exercícios das lições 1 e 2 das notas de Delft"
          },
          {
            "id": "fis-solido-2",
            "t": "Modelos de Drude e Sommerfeld",
            "d": "Elétrons clássicos em metais, condutividade, efeito Hall e o gás de Fermi de elétrons livres.",
            "onde": "Notas de Delft, lições 3 e 4; Kittel, cap. 6",
            "fazer": "Problem Set 6 do MIT 8.231"
          },
          {
            "id": "fis-solido-3",
            "t": "Átomos, ligações e orbitais moleculares",
            "d": "Combinação linear de orbitais atômicos, tipos de ligação e espectros.",
            "onde": "Notas de Delft, lições 5 e 6; Kittel, cap. 3",
            "fazer": "Problem Set 3 do MIT 8.231"
          },
          {
            "id": "fis-solido-4",
            "t": "Fônons",
            "d": "Vibrações de redes monoatômicas e diatômicas, relação de dispersão e propriedades térmicas.",
            "onde": "Kittel, caps. 4 e 5",
            "fazer": "Problem Sets 4 e 5 do MIT 8.231"
          },
          {
            "id": "fis-solido-5",
            "t": "Modelo de ligação forte",
            "d": "Elétrons em cadeias de átomos, bandas a partir de orbitais localizados e massa efetiva.",
            "onde": "Notas de Delft, lições 7 e 8",
            "fazer": "Exercícios das lições 7 e 8 das notas de Delft"
          },
          {
            "id": "fis-solido-6",
            "t": "Estrutura cristalina e rede recíproca",
            "d": "Redes de Bravais, célula unitária, base, índices de Miller e rede recíproca.",
            "onde": "Notas de Delft, lição 9; Kittel, caps. 1 e 2",
            "fazer": "Problem Sets 1 e 2 do MIT 8.231"
          },
          {
            "id": "fis-solido-7",
            "t": "Difração de raios X",
            "d": "Condição de Laue, lei de Bragg, fator de estrutura e regras de extinção.",
            "onde": "Notas de Delft, lição 10; Kittel, cap. 2",
            "fazer": "Exercícios da lição 10 das notas de Delft"
          },
          {
            "id": "fis-solido-8",
            "t": "Elétrons quase livres e bandas de energia",
            "d": "Gaps nas bordas de zona, teorema de Bloch, bandas em duas e três dimensões, metais e isolantes.",
            "onde": "Notas de Delft, lições 11 e 12; Kittel, cap. 7",
            "fazer": "Problem Set 7 do MIT 8.231",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Random walk to graphene",
                "a": "Andre Geim",
                "ano": 2010,
                "url": "https://www.nobelprize.org/prizes/physics/2010/geim/lecture/",
                "nota": "Geim conta como o grafeno foi isolado e por que sua estrutura de bandas é especial."
              }
            ]
          },
          {
            "id": "fis-solido-9",
            "t": "Semicondutores e dispositivos",
            "d": "Elétrons e buracos, dopagem, junção p-n e transistores.",
            "onde": "Notas de Delft, lições 13 e 14; Kittel, cap. 8",
            "fazer": "Problem Sets 8 e 9 do MIT 8.231",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Transistor technology evokes new physics",
                "a": "William Shockley",
                "ano": 1956,
                "url": "https://www.nobelprize.org/prizes/physics/1956/shockley/lecture/",
                "nota": "A palestra Nobel sobre o transistor e a física de semicondutores que ele exigiu."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4300402",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://ocw.mit.edu/courses/8-231-physics-of-solids-i-fall-2006/",
          "https://solidstate.quantumtinkerer.tudelft.nl/",
          "https://podcasts.ox.ac.uk/series/oxford-solid-state-basics",
          "https://www.phy.cam.ac.uk/study/undergraduate/undergraduate-courses/"
        ]
      },
      {
        "id": "fis-particulas",
        "titulo": "Física nuclear e de partículas",
        "optativo": true,
        "resumo": "Cinemática relativística, simetrias, diagramas de Feynman, eletrodinâmica e cromodinâmica quânticas, interação fraca, Higgs, neutrinos e física nuclear. Obrigatória na Unicamp (F 887), optativa na USP e no MIT.",
        "fontes": [
          {
            "t": "Introduction to Elementary Particles",
            "a": "David J. Griffiths",
            "isbn": "9783527406012",
            "nota": "2ª ed. (Wiley-VCH).",
            "tipo": "livro"
          },
          {
            "t": "Particle Physics",
            "a": "Brian R. Martin e Graham Shaw",
            "isbn": "9781118912164",
            "nota": "4ª ed. (Wiley). USP (4300422).",
            "tipo": "livro"
          },
          {
            "t": "Introductory Nuclear Physics",
            "a": "Kenneth S. Krane",
            "isbn": "9780471805533",
            "nota": "Wiley. Para aprofundar a parte nuclear.",
            "tipo": "livro"
          },
          {
            "t": "MIT 8.701 Introduction to Nuclear and Particle Physics",
            "a": "Markus Klute (MIT)",
            "url": "https://ocw.mit.edu/courses/8-701-introduction-to-nuclear-and-particle-physics-fall-2020/",
            "nota": "Fall 2020. Aulas em vídeo organizadas em capítulos, com 6 problem sets.",
            "tipo": "aulas",
            "livre": true
          },
          {
            "t": "Particle Data Group",
            "a": "Lawrence Berkeley National Laboratory",
            "url": "https://pdg.lbl.gov/",
            "nota": "Propriedades das partículas e revisões de referência atualizadas.",
            "tipo": "site",
            "livre": true
          }
        ],
        "passos": [
          {
            "id": "fis-particulas-1",
            "t": "Panorama histórico e as partículas elementares",
            "d": "Do elétron ao modelo padrão: léptons, quarks, bósons de calibre e o Higgs.",
            "onde": "Griffiths, cap. 1; MIT 8.701, capítulos 0 e 1",
            "fazer": "Problem Set 1 do MIT 8.701"
          },
          {
            "id": "fis-particulas-2",
            "t": "Dinâmica das partículas",
            "d": "As quatro interações, vértices e diagramas de Feynman qualitativos.",
            "onde": "Griffiths, cap. 2",
            "fazer": "Problemas do cap. 2 do Griffiths"
          },
          {
            "id": "fis-particulas-3",
            "t": "Cinemática relativística",
            "d": "Quadrimomento, decaimentos, colisões, energia de limiar e referencial do centro de massa. Retoma Relatividade especial.",
            "onde": "Griffiths, cap. 3",
            "fazer": "Problemas do cap. 3 do Griffiths"
          },
          {
            "id": "fis-particulas-4",
            "t": "Simetrias",
            "d": "Simetrias e grupos, spin e isospin, paridade, conjugação de carga e violação de CP.",
            "onde": "Griffiths, cap. 4; MIT 8.701, capítulo 2",
            "fazer": "Problemas do cap. 4 do Griffiths",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Feynman Lectures on Physics, v. I, cap. 52: Symmetry in Physical Laws",
                "a": "Richard Feynman",
                "url": "https://www.feynmanlectures.caltech.edu/I_52.html",
                "nota": "Simetrias de translação, rotação, reflexão e a quebra da paridade, em nível de primeiro ano."
              }
            ]
          },
          {
            "id": "fis-particulas-5",
            "t": "Estados ligados",
            "d": "Hidrogênio, positrônio, quarkônio e mésons e bárions leves.",
            "onde": "Griffiths, cap. 5",
            "fazer": "Problemas do cap. 5 do Griffiths"
          },
          {
            "id": "fis-particulas-6",
            "t": "Cálculo de Feynman e eletrodinâmica quântica",
            "d": "Regra de ouro para decaimentos e espalhamento, regras de Feynman, equação de Dirac e processos de QED.",
            "onde": "Griffiths, caps. 6 e 7; MIT 8.701, capítulos 3 e 4",
            "fazer": "Problem Set 2 do MIT 8.701"
          },
          {
            "id": "fis-particulas-7",
            "t": "Cromodinâmica quântica e interação fraca",
            "d": "Cor, confinamento, liberdade assintótica, decaimentos fracos, bósons W e Z e mistura de quarks.",
            "onde": "Griffiths, caps. 8 e 9; MIT 8.701, capítulos 5 e 6",
            "fazer": "Problem Sets 3 e 4 do MIT 8.701"
          },
          {
            "id": "fis-particulas-8",
            "t": "Teorias de calibre, Higgs e neutrinos",
            "d": "Invariância de calibre local, quebra espontânea de simetria, mecanismo de Higgs e oscilações de neutrinos.",
            "onde": "Griffiths, caps. 10 e 11; MIT 8.701, capítulos 7 e 8",
            "fazer": "Problem Set 5 do MIT 8.701",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Observation of a new particle in the search for the Standard Model Higgs boson with the ATLAS detector at the LHC",
                "a": "ATLAS Collaboration",
                "ano": 2012,
                "url": "https://arxiv.org/abs/1207.7214",
                "nota": "Um dos dois artigos da descoberta do bóson de Higgs."
              },
              {
                "tipo": "artigo",
                "t": "Evidence for oscillation of atmospheric neutrinos",
                "a": "Super-Kamiokande Collaboration",
                "ano": 1998,
                "url": "https://arxiv.org/abs/hep-ex/9807003",
                "nota": "A primeira evidência forte de que neutrinos têm massa."
              },
              {
                "tipo": "palestra",
                "t": "Evading the Goldstone theorem",
                "a": "Peter W. Higgs",
                "ano": 2013,
                "url": "https://www.nobelprize.org/prizes/physics/2013/higgs/lecture/",
                "nota": "Higgs conta como chegou ao mecanismo que leva seu nome."
              }
            ]
          },
          {
            "id": "fis-particulas-9",
            "t": "Física nuclear",
            "d": "Propriedades dos núcleos, modelos nucleares, decaimentos alfa, beta e gama, fissão e fusão.",
            "onde": "MIT 8.701, capítulo 9; Eisberg e Resnick, caps. 15 e 16",
            "fazer": "Problem Set 6 do MIT 8.701"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4300422",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=4300406",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/f_.html",
          "https://ocw.mit.edu/courses/8-701-introduction-to-nuclear-and-particle-physics-fall-2020/",
          "https://pdg.lbl.gov/"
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
            "pt": "Uma breve introdução à filosofia (WMF Martins Fontes)",
            "tipo": "livro"
          },
          {
            "t": "Yale Open Courses: PHIL 176 e PHIL 181",
            "a": "Shelly Kagan e Tamar Gendler",
            "livre": true,
            "url": "https://oyc.yale.edu/philosophy",
            "tipo": "aulas"
          },
          {
            "t": "General Philosophy",
            "a": "Peter Millican (Oxford)",
            "tipo": "aulas",
            "url": "https://podcasts.ox.ac.uk/series/general-philosophy",
            "livre": true,
            "nota": "O curso introdutório do primeiro ano de Oxford, gravado em trechos curtos por tema: ceticismo, conhecimento, mente, identidade pessoal e livre-arbítrio."
          },
          {
            "t": "Think: A Compelling Introduction to Philosophy",
            "a": "Simon Blackburn",
            "tipo": "livro",
            "isbn": "9780192854254",
            "nota": "Introdução que trata dos mesmos problemas de Nagel com mais argumentos e exemplos."
          },
          {
            "t": "Death",
            "a": "Shelly Kagan",
            "tipo": "livro",
            "isbn": "9780300180848",
            "nota": "Versão em livro do curso PHIL 176. O cap. 10 está na lista de Practical Ethics de Oxford, no tema da morte."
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
            "onde": "Nagel, Uma breve introdução à filosofia, cap. 3",
            "comp": [
              {
                "tipo": "texto",
                "t": "Other Minds",
                "a": "Stanford Encyclopedia of Philosophy",
                "url": "https://plato.stanford.edu/entries/other-minds/",
                "nota": "Mostra o argumento por analogia e as alternativas a ele, como a inferência para a melhor explicação."
              }
            ]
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
            "onde": "Nagel, cap. 5",
            "comp": [
              {
                "tipo": "aula",
                "t": "Philosophy of language and mind",
                "a": "Marianne Talbot (Oxford)",
                "url": "https://podcasts.ox.ac.uk/philosophy-language-and-mind",
                "nota": "Aula introdutória sobre como as palavras se ligam ao mundo, boa ponte para o cap. 5 de Nagel."
              }
            ],
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 3 (2021), questão 2: o significado é uma questão de convenção?"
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
            "onde": "Nagel, cap. 7; Yale PHIL 181 (Gendler), aulas 2 (O anel de Giges), 12 (utilitarismo), 13 (deontologia) e 14 (o problema do bonde)",
            "fazer": "Lista de Ethics (Oxford, paper 103), tema 'Why should I be moral?': por que eu deveria ser moral?"
          },
          {
            "id": "fil-intro-7",
            "t": "Justiça",
            "d": "Se é injusto que algumas pessoas nasçam com mais vantagens que outras, e o que o Estado deve fazer a respeito.",
            "onde": "Nagel, cap. 8; Yale PHIL 181, aulas 19 (Hobbes), 21 e 22 (igualdade)",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 15: What's a Fair Start?",
                "a": "Michael Sandel (Harvard)",
                "url": "https://justiceharvard.org/lecture-15-whats-a-fair-start/",
                "nota": "Sandel apresenta o argumento de Rawls contra a loteria natural, o mesmo problema do cap. 8."
              }
            ],
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 2 (2021), questão 9: \"Igualar resultados nega a importância da responsabilidade individual e da livre escolha. A justiça só exige igualdade de oportunidades.\" Discuta."
          },
          {
            "id": "fil-intro-8",
            "t": "Identidade pessoal",
            "d": "O que faz de você hoje a mesma pessoa que existirá amanhã: alma, corpo ou personalidade, e se é isso que importa.",
            "onde": "Yale PHIL 176, aulas 10 a 13",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 7(a): nos próximos dez anos todas as células do seu corpo serão substituídas. Você sobrevive a essa mudança?",
            "comp": [
              {
                "tipo": "aula",
                "t": "8.2 John Locke on Personal Identity",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/82-john-locke-personal-identity",
                "nota": "Explica o critério da memória de Locke, ponto de partida das teorias discutidas por Kagan."
              }
            ]
          },
          {
            "id": "fil-intro-9",
            "t": "A morte",
            "d": "Se a morte é o fim, por que seria ruim para quem morre. Kagan desenvolve a resposta pela privação dos bens da vida.",
            "onde": "Nagel, cap. 9; Yale PHIL 176, aulas 16 a 18 e 22",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Death",
                "a": "Thomas Nagel",
                "ano": 1970,
                "url": "https://www.jstor.org/stable/2214297",
                "nota": "O artigo clássico que defende que a morte é um mal por privar a pessoa do que ela teria vivido."
              }
            ],
            "fazer": "Lista de Practical Ethics (Oxford, paper 128), tema da morte: a morte é ruim? Por quê?"
          },
          {
            "id": "fil-intro-10",
            "t": "O sentido da vida",
            "d": "Se nada do que fazemos importa de um ponto de vista amplo o bastante, se isso tira o sentido da vida ou não.",
            "onde": "Nagel, cap. 10; Yale PHIL 176, aula 23",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Absurd",
                "a": "Thomas Nagel",
                "ano": 1971,
                "url": "https://www.jstor.org/stable/2024942",
                "nota": "Desenvolve a ideia do cap. 10: o absurdo nasce de podermos ver a própria vida de fora."
              }
            ]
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
            "nota": "2ª ed. Adotado por USP e Unicamp.",
            "tipo": "livro"
          },
          {
            "t": "The Logic Manual",
            "a": "Volker Halbach",
            "isbn": "9780199587841",
            "nota": "Oxford.",
            "tipo": "livro"
          },
          {
            "t": "forall x: Calgary",
            "a": "Magnus e Button",
            "livre": true,
            "url": "https://forallx.openlogicproject.org/",
            "tipo": "livro"
          },
          {
            "t": "24.241 Logic I",
            "a": "Ephraim Glick (MIT OpenCourseWare)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/24-241-logic-i-fall-2009/",
            "livre": true,
            "nota": "Notas de aula, listas de exercícios e provas de um curso de lógica proposicional e de primeira ordem."
          },
          {
            "t": "Critical Reasoning: A Romp Through the Foothills of Logic",
            "a": "Marianne Talbot (Oxford)",
            "tipo": "aulas",
            "url": "https://podcasts.ox.ac.uk/series/critical-reasoning-romp-through-foothills-logic",
            "livre": true,
            "nota": "Aulas curtas sobre reconhecer, montar e avaliar argumentos, úteis antes da simbolização."
          },
          {
            "t": "An Introduction to Formal Logic",
            "a": "Peter Smith",
            "tipo": "livro",
            "isbn": "9781916906327",
            "url": "https://logicmatters.net/ifl/",
            "livre": true,
            "nota": "2ª ed. O autor distribui o PDF de graça no próprio site. Cobre dedução natural no estilo de Fitch, como o forall x."
          }
        ],
        "passos": [
          {
            "id": "fil-logica-1",
            "t": "Argumentos e validade",
            "d": "Distinguir verdade de validade: um argumento é válido quando é impossível as premissas serem verdadeiras e a conclusão falsa.",
            "onde": "forall x: Calgary, parte I (caps. 1 a 3)",
            "fazer": "Os exercícios práticos (Practice exercises) ao fim dos capítulos desta parte.",
            "comp": [
              {
                "tipo": "aula",
                "t": "Deductive Validity: Evaluating Deductive Arguments",
                "a": "Marianne Talbot (Oxford)",
                "url": "https://podcasts.ox.ac.uk/deductive-validity-evaluating-deductive-arguments",
                "nota": "Treina o teste de validade com contraexemplos, antes de qualquer símbolo."
              }
            ]
          },
          {
            "id": "fil-logica-2",
            "t": "A silogística de Aristóteles",
            "d": "A primeira lógica formal: enunciados com todo, algum e nenhum, as figuras do silogismo e por que ela não dá conta da quantificação múltipla.",
            "onde": "SEP, 'Aristotle's Logic', seções 3 a 5",
            "comp": [
              {
                "tipo": "aula",
                "t": "35. The Philosopher's Toolkit: Aristotle's Logical Works",
                "a": "Peter Adamson (History of Philosophy without any gaps)",
                "url": "https://historyofphilosophy.net/podcast/classical-greek/aristotle/aristotle-logic",
                "nota": "Situa os Analíticos no conjunto do Órganon e explica para que serve o silogismo."
              },
              {
                "tipo": "texto",
                "t": "The Traditional Square of Opposition",
                "a": "Stanford Encyclopedia of Philosophy",
                "url": "https://plato.stanford.edu/entries/square/",
                "nota": "Detalha as relações entre as quatro formas categóricas e o problema da importação existencial."
              }
            ]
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
            "nota": "Hackett. Inclui o Mênon, texto obrigatório em Cambridge.",
            "tipo": "livro"
          },
          {
            "t": "República",
            "a": "Platão",
            "isbn": "9780872201361",
            "pt": "Tradução de Carlos Alberto Nunes (EDUFPA)",
            "url": "https://www.gutenberg.org/ebooks/1497",
            "nota": "Tradução Grube e Reeve, prescrita em Oxford.",
            "tipo": "livro"
          },
          {
            "t": "An Introduction to Plato's Republic",
            "a": "Julia Annas",
            "isbn": "9780198274292",
            "tipo": "livro"
          },
          {
            "t": "PLSC 114: Introduction to Political Philosophy",
            "a": "Steven B. Smith (Yale Open Courses)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/political-science/plsc-114",
            "livre": true,
            "nota": "As aulas 2 a 6 leem a Apologia, o Críton e a República como textos de filosofia política."
          },
          {
            "t": "24.200 Ancient Philosophy",
            "a": "Sally Haslanger (MIT OpenCourseWare)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/24-200-ancient-philosophy-fall-2004/",
            "livre": true,
            "nota": "Notas de aula sobre o élenkhos no Eutífron, o Mênon, o Fédon e os livros I a IV da República."
          },
          {
            "t": "Plato's Meno",
            "a": "Dominic Scott",
            "tipo": "livro",
            "isbn": "9780521104685",
            "nota": "Cambridge University Press. Comentário que acompanha o diálogo seção por seção."
          },
          {
            "t": "Socrates: Ironist and Moral Philosopher",
            "a": "Gregory Vlastos",
            "tipo": "livro",
            "isbn": "9780801497872",
            "nota": "Estudo de referência sobre o Sócrates dos primeiros diálogos e o método de refutação."
          }
        ],
        "passos": [
          {
            "id": "fil-platao-1",
            "t": "Sócrates e a consciência da ignorância",
            "d": "A defesa de Sócrates no tribunal: o oráculo, a sabedoria de saber que não sabe e a filosofia como missão. No Críton, por que não fugir da prisão.",
            "onde": "Apologia (inteira); Críton, 50a-54d (o discurso das Leis)",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 2: Socratic Citizenship: Plato, Apology",
                "a": "Steven B. Smith (Yale)",
                "url": "https://oyc.yale.edu/political-science/plsc-114/lecture-2",
                "nota": "Lê a Apologia como o julgamento da filosofia pela cidade."
              }
            ]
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
            "fazer": "Questão de leitura: resuma em três teses o desafio de Glauco e diga o que Sócrates precisa provar para respondê-lo.",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 4: Philosophers and Kings: Plato, Republic, I-II",
                "a": "Steven B. Smith (Yale)",
                "url": "https://oyc.yale.edu/political-science/plsc-114/lecture-4",
                "nota": "Percorre Trasímaco e o anel de Giges, o desafio que o resto da República tenta responder."
              }
            ]
          },
          {
            "id": "fil-platao-8",
            "t": "A cidade e a alma",
            "d": "A cidade ideal com três classes serve de modelo para as três partes da alma. Justiça é cada parte fazer o que lhe cabe.",
            "onde": "República, livros II (a partir de 368c) a IV; Yale PHIL 181 (Gendler), aulas 3 a 5",
            "comp": [
              {
                "tipo": "texto",
                "t": "Plato's Ethics and Politics in The Republic",
                "a": "Stanford Encyclopedia of Philosophy",
                "url": "https://plato.stanford.edu/entries/plato-ethics-politics/",
                "nota": "Explica a analogia entre cidade e alma e a definição de justiça do livro IV."
              }
            ]
          },
          {
            "id": "fil-platao-9",
            "t": "Filósofos-governantes, o sol, a linha e a caverna",
            "d": "Mulheres guardiãs, o rei-filósofo e as três imagens que explicam a Forma do Bem e a educação do filósofo.",
            "onde": "República, livro V (mulheres em 451c-457c) a livro VII (caverna em 514a-517b)",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 6: Philosophers and Kings: Plato, Republic, V",
                "a": "Steven B. Smith (Yale)",
                "url": "https://oyc.yale.edu/political-science/plsc-114/lecture-6",
                "nota": "Trata das três ondas do livro V, entre elas a igualdade das mulheres e os filósofos-governantes."
              }
            ]
          },
          {
            "id": "fil-platao-10",
            "t": "Regimes injustos e a crítica da poesia",
            "d": "A decadência da cidade até a democracia e a tirania, a comparação das vidas justa e injusta e a expulsão dos poetas.",
            "onde": "República, livros VIII a X; Annas, An Introduction to Plato's Republic, cap. 1",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 24: Censorship",
                "a": "Tamar Gendler (Yale)",
                "url": "https://oyc.yale.edu/philosophy/phil-181/lecture-24",
                "nota": "Reconstrói o argumento do livro X de que a poesia imitativa deve ser censurada e o testa em exemplos atuais."
              }
            ]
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
            "nota": "Tradução Irwin, prescrita em Oxford.",
            "tipo": "livro"
          },
          {
            "t": "Aristotle's Ethics",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/aristotle-ethics/",
            "tipo": "texto"
          },
          {
            "t": "PHIL 181: Philosophy and the Science of Human Nature",
            "a": "Tamar Gendler (Yale Open Courses)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/philosophy/phil-181",
            "livre": true,
            "nota": "As aulas 7 a 11 tratam de florescimento, virtude, hábito e fraqueza da vontade a partir de Aristóteles."
          },
          {
            "t": "Aristotle's Nicomachean Ethics: An Introduction",
            "a": "Michael Pakaluk",
            "tipo": "livro",
            "isbn": "9780521520683",
            "nota": "Cambridge University Press. Segue a Ética livro a livro."
          },
          {
            "t": "Aristotle's Ethics",
            "a": "J. O. Urmson",
            "tipo": "livro",
            "isbn": "9780631156734",
            "nota": "Blackwell. Introdução curta e clara aos conceitos centrais."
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
            "onde": "Ética a Nicômaco, livro II; SEP, 'Aristotle's Ethics', seção 5; Yale PHIL 181, aulas 9 e 10",
            "comp": [
              {
                "tipo": "aula",
                "t": "44. The Goldilocks Theory: Aristotle's Ethics",
                "a": "Peter Adamson (History of Philosophy without any gaps)",
                "url": "https://historyofphilosophy.net/podcast/classical-greek/aristotle/aristotle-ethics",
                "nota": "Explica a doutrina do meio-termo e por que ela não é uma regra de moderação."
              }
            ],
            "fazer": "Lista de Ethics (Oxford, paper 103), tema da ética das virtudes: os defensores da ética das virtudes têm razão ao tornar a virtude fundamental na teoria ética?"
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
            "onde": "Ética a Nicômaco, livro V",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 18: What's the Purpose?",
                "a": "Michael Sandel (Harvard)",
                "url": "https://justiceharvard.org/lecture-18-whats-the-purpose/",
                "nota": "Mostra a justiça aristotélica como distribuição segundo o fim da coisa distribuída."
              }
            ]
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
            "onde": "Ética a Nicômaco, livro VII, caps. 1 a 10; SEP, 'Aristotle's Ethics', seção 7; Yale PHIL 181, aula 11",
            "comp": [
              {
                "tipo": "texto",
                "t": "Weakness of Will",
                "a": "Stanford Encyclopedia of Philosophy",
                "url": "https://plato.stanford.edu/entries/weakness-will/",
                "nota": "Coloca a análise do livro VII ao lado das versões modernas do problema da acrasia."
              }
            ]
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
            "onde": "Ética a Nicômaco, livros VIII e IX; SEP, 'Aristotle's Ethics', seção 9",
            "comp": [
              {
                "tipo": "aula",
                "t": "45. The Second Self: Aristotle on Pleasure and Friendship",
                "a": "Peter Adamson (History of Philosophy without any gaps)",
                "url": "https://historyofphilosophy.net/podcast/classical-greek/aristotle/aristotle-friendship",
                "nota": "Liga os livros sobre prazer e amizade e explica a ideia do amigo como outro eu."
              }
            ]
          },
          {
            "id": "fil-aristoteles-9",
            "t": "A vida contemplativa",
            "d": "A felicidade perfeita está na contemplação, e a vida política fica em segundo lugar. Como isso se concilia com o resto da obra.",
            "onde": "Ética a Nicômaco, livro X, caps. 6 a 9; SEP, 'Aristotle's Ethics', seção 10",
            "comp": [
              {
                "tipo": "aula",
                "t": "47. God Only Knows: Aristotle on Mind and God",
                "a": "Peter Adamson (History of Philosophy without any gaps)",
                "url": "https://historyofphilosophy.net/podcast/classical-greek/aristotle/aristotle-mind-god",
                "nota": "Trata do intelecto e do deus de Aristóteles, pano de fundo da vida contemplativa do livro X."
              }
            ]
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
            "url": "https://www.gutenberg.org/ebooks/3296",
            "tipo": "livro"
          },
          {
            "t": "A Consolação da Filosofia",
            "a": "Boécio",
            "livre": true,
            "url": "https://www.gutenberg.org/ebooks/14328",
            "tipo": "livro"
          },
          {
            "t": "A Filosofia Medieval",
            "a": "Alain de Libera",
            "nota": "Loyola. Bibliografia básica da USP.",
            "tipo": "livro"
          },
          {
            "t": "History of Philosophy without any gaps: Medieval",
            "a": "Peter Adamson (LMU Munique e King's College London)",
            "tipo": "aulas",
            "url": "https://historyofphilosophy.net/podcast/medieval",
            "livre": true,
            "nota": "Podcast em episódios curtos que cobre a filosofia medieval sem pular autores, com entrevistas com especialistas."
          },
          {
            "t": "Philosophy of Religion",
            "a": "T. J. Mawson (Oxford)",
            "tipo": "aulas",
            "url": "https://podcasts.ox.ac.uk/series/philosophy-religion",
            "livre": true,
            "nota": "Oito aulas sobre os atributos de Deus e os argumentos a favor e contra sua existência."
          },
          {
            "t": "Medieval Philosophy",
            "a": "Anthony Kenny",
            "tipo": "livro",
            "isbn": "9780198752752",
            "nota": "Volume 2 da A New History of Western Philosophy (Oxford), organizado por tema e por autor."
          },
          {
            "t": "A filosofia na Idade Média",
            "a": "Étienne Gilson",
            "tipo": "livro",
            "nota": "Martins Fontes. Panorama clássico dos Padres da Igreja ao século XIV."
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
            "onde": "Confissões, livro X",
            "comp": [
              {
                "tipo": "aula",
                "t": "115. Me, Myself and I: Augustine on Mind and Memory",
                "a": "Peter Adamson (History of Philosophy without any gaps)",
                "url": "https://historyofphilosophy.net/podcast/later-antiquity/ancient-christianity/augustine-mind",
                "nota": "Situa o livro X das Confissões na teoria agostiniana da mente."
              }
            ]
          },
          {
            "id": "fil-medieval-3",
            "t": "Agostinho, o tempo",
            "d": "O que é o tempo se o passado já não é e o futuro ainda não é. A resposta: o tempo é uma distensão da alma.",
            "onde": "Confissões, livro XI; SEP, 'Augustine of Hippo', seção 10",
            "fazer": "Questão de leitura: explique como Agostinho mede um tempo que não existe mais e por que isso o leva à alma.",
            "comp": [
              {
                "tipo": "aula",
                "t": "110. Life and Time: Augustine's Confessions",
                "a": "Peter Adamson (History of Philosophy without any gaps)",
                "url": "https://historyofphilosophy.net/podcast/later-antiquity/ancient-christianity/augustine-confessions",
                "nota": "Resume a análise do tempo do livro XI e o recurso à distensão da alma."
              }
            ]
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
            "onde": "Consolação da Filosofia, livro V; SEP, 'Boethius', seção 6",
            "comp": [
              {
                "tipo": "texto",
                "t": "Foreknowledge and Free Will",
                "a": "Stanford Encyclopedia of Philosophy",
                "url": "https://plato.stanford.edu/entries/free-will-foreknowledge/",
                "nota": "Apresenta o dilema da presciência e a solução de Boécio pela eternidade de Deus."
              }
            ]
          },
          {
            "id": "fil-medieval-6",
            "t": "O problema dos universais",
            "d": "Gêneros e espécies existem nas coisas, só no intelecto, ou separados. As respostas de Boécio e de Abelardo.",
            "onde": "SEP, 'The Medieval Problem of Universals', seções 2 a 6",
            "comp": [
              {
                "tipo": "aula",
                "t": "207. All or Nothing: The Problem of Universals",
                "a": "Peter Adamson (History of Philosophy without any gaps)",
                "url": "https://historyofphilosophy.net/podcast/medieval/early-medieval/problem-universals",
                "nota": "Parte da questão de Porfírio e mostra as respostas de Boécio e Abelardo."
              }
            ]
          },
          {
            "id": "fil-medieval-7",
            "t": "Tomás de Aquino, Deus",
            "d": "As cinco vias para provar a existência de Deus e a identidade de ser e essência em Deus.",
            "onde": "Suma Teológica, Ia, q. 2 (as cinco vias no art. 3) a q. 11; SEP, 'Thomas Aquinas', seção 2",
            "comp": [
              {
                "tipo": "aula",
                "t": "4. Arguments for the Existence of God: The Ontological and Cosmological Arguments",
                "a": "T. J. Mawson (Oxford)",
                "url": "https://podcasts.ox.ac.uk/4-arguments-existence-god-ontological-and-cosmological-arguments",
                "nota": "Compara o argumento ontológico com o cosmológico, que está por trás das cinco vias."
              }
            ]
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
            "onde": "Ockham, Philosophical Writings (Boehner e Brown, Hackett), cap. II, §§ 1 e 2; SEP, 'The Medieval Problem of Universals', seção 9",
            "comp": [
              {
                "tipo": "aula",
                "t": "274. Susan Brower-Toland on Ockham's Philosophy of Mind",
                "a": "Peter Adamson (History of Philosophy without any gaps)",
                "url": "https://historyofphilosophy.net/podcast/medieval/fourteenth-century/ockham-brower-toland",
                "nota": "Entrevista sobre a teoria da cognição de Ockham, incluindo a cognição intuitiva."
              }
            ]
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
            "nota": "Tradução Cottingham. Texto obrigatório em Cambridge.",
            "tipo": "livro"
          },
          {
            "t": "Early Modern Texts: Descartes",
            "a": "Jonathan Bennett",
            "livre": true,
            "url": "https://www.earlymoderntexts.com/authors/descartes",
            "tipo": "livro"
          },
          {
            "t": "24.01 Classics of Western Philosophy",
            "a": "Sally Haslanger (MIT OpenCourseWare)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/24-01-classics-of-western-philosophy-spring-2016/",
            "livre": true,
            "nota": "As sessões 10 a 13 trazem notas sobre a dúvida, o cogito, Deus e a distinção real entre mente e corpo."
          },
          {
            "t": "Routledge Philosophy Guidebook to Descartes and the Meditations",
            "a": "Gary Hatfield",
            "tipo": "livro",
            "isbn": "9780415111935",
            "nota": "Comentário que segue as seis meditações em ordem."
          },
          {
            "t": "Descartes: The Project of Pure Enquiry",
            "a": "Bernard Williams",
            "tipo": "livro",
            "isbn": "9780415356275",
            "nota": "Leitura filosófica exigente do projeto cartesiano de fundar o conhecimento."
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
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2021), questão 5: como Descartes tenta distinguir vigília de sono? Consegue?",
            "comp": [
              {
                "tipo": "aula",
                "t": "4.1 Scepticism about the External World",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/41-scepticism-about-external-world",
                "nota": "Reconstrói os argumentos do sonho e do gênio maligno e o que eles exigem."
              }
            ]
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
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2021), questão 7: por que Descartes compara a essência do triângulo com a de Deus? O argumento prova a existência de Deus?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Ontological Arguments",
                "a": "Stanford Encyclopedia of Philosophy",
                "url": "https://plato.stanford.edu/entries/ontological-arguments/",
                "nota": "Compara a versão de Descartes com a de Anselmo e apresenta as objeções clássicas."
              }
            ]
          },
          {
            "id": "fil-descartes-7",
            "t": "Mente, corpo e mundo",
            "d": "A distinção real entre mente e corpo, a prova da existência dos corpos e a união da alma com o corpo.",
            "onde": "Meditações, VI; correspondência com Elisabeth da Boêmia (1643)",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2021), questão 8: qual a objeção mais forte ao argumento de Descartes de que é realmente distinto do corpo? Ele tem boa resposta?",
            "comp": [
              {
                "tipo": "aula",
                "t": "4.3 Cartesian Dualism",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/43-cartesian-dualism",
                "nota": "Expõe o argumento da distinção real e o problema da interação."
              },
              {
                "tipo": "texto",
                "t": "Correspondência entre Descartes e Elisabeth da Boêmia",
                "a": "Jonathan Bennett (Early Modern Texts)",
                "url": "https://www.earlymoderntexts.com/assets/pdfs/descartes1643_1.pdf",
                "nota": "Versão inglesa anotada das cartas em que Elisabeth pergunta como a alma move o corpo."
              }
            ]
          },
          {
            "id": "fil-descartes-8",
            "t": "Espinosa: Deus ou natureza",
            "d": "Uma só substância, Deus ou a natureza, de que mente e corpo são atributos. O que isso faz com o dualismo cartesiano.",
            "onde": "SEP, 'Baruch Spinoza', seções 2.1 a 2.3",
            "comp": [
              {
                "tipo": "texto",
                "t": "Ética, parte I",
                "a": "Espinosa (Early Modern Texts, ed. Jonathan Bennett)",
                "url": "https://www.earlymoderntexts.com/assets/pdfs/spinoza1665part1.pdf",
                "nota": "O texto da parte I, de onde vem a tese de Deus ou natureza."
              }
            ]
          },
          {
            "id": "fil-descartes-9",
            "t": "Leibniz: substância e harmonia",
            "d": "Os princípios de razão suficiente e de identidade dos indiscerníveis, as mônadas e a harmonia preestabelecida.",
            "onde": "SEP, 'Gottfried Wilhelm Leibniz', seções 3 a 5",
            "comp": [
              {
                "tipo": "texto",
                "t": "Monadologia",
                "a": "Leibniz (Early Modern Texts, ed. Jonathan Bennett)",
                "url": "https://www.earlymoderntexts.com/assets/pdfs/leibniz1714b.pdf",
                "nota": "Texto curto que resume a teoria das mônadas e da harmonia preestabelecida."
              }
            ]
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
            "url": "https://www.gutenberg.org/ebooks/9662",
            "tipo": "livro"
          },
          {
            "t": "David Hume",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/hume/",
            "tipo": "texto"
          },
          {
            "t": "David Hume (2018)",
            "a": "Peter Millican (Oxford)",
            "tipo": "aulas",
            "url": "https://podcasts.ox.ac.uk/series/david-hume-2018",
            "livre": true,
            "nota": "Oito aulas de graduação em Oxford, com slides e apostilas, centradas no livro I do Tratado e na Investigação."
          },
          {
            "t": "Reading Hume on Human Understanding",
            "a": "Peter Millican (org.)",
            "tipo": "livro",
            "isbn": "9780198752103",
            "nota": "Oxford. Ensaios de vários autores sobre cada seção da Investigação."
          },
          {
            "t": "Hume",
            "a": "Barry Stroud",
            "tipo": "livro",
            "isbn": "9780415036870",
            "nota": "Routledge. Leitura clássica do naturalismo de Hume."
          }
        ],
        "passos": [
          {
            "id": "fil-hume-1",
            "t": "Locke e a origem das ideias",
            "d": "Contra as ideias inatas: todo o material do pensamento vem da sensação e da reflexão. É o ponto de partida do empirismo.",
            "onde": "SEP, 'John Locke', seções 2.1 e 2.2 (livros I e II do Ensaio)",
            "comp": [
              {
                "tipo": "aula",
                "t": "2.4 John Locke",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/24-john-locke",
                "nota": "Apresenta o empirismo de Locke e a distinção entre qualidades primárias e secundárias."
              }
            ],
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 1 (2021), questão 5(A): \"As qualidades primárias se parecem com as ideias que produzem em nós, as secundárias não.\" É um bom modo de traçar a distinção?"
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
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 1: todas as provas passadas foram corrigidas. Isso é boa razão para crer que a sua será?",
            "comp": [
              {
                "tipo": "aula",
                "t": "4: Hume on Induction",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/4-hume-induction",
                "nota": "Reconstrói o argumento da seção IV passo a passo, com as leituras rivais."
              }
            ]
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
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 3: há uma conexão necessária entre causa e efeito?",
            "comp": [
              {
                "tipo": "aula",
                "t": "5: Hume on Causal Necessity",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/5-hume-causal-necessity",
                "nota": "Mostra de onde vem a ideia de conexão necessária e as duas definições de causa."
              }
            ]
          },
          {
            "id": "fil-hume-6",
            "t": "Liberdade e necessidade",
            "d": "A disputa sobre o livre-arbítrio é verbal: as ações humanas são tão regulares quanto a natureza, e liberdade é agir conforme a vontade.",
            "onde": "Investigação, seção VIII",
            "comp": [
              {
                "tipo": "aula",
                "t": "7.3 Hume on Liberty and Necessity",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/73-hume-liberty-and-necessity",
                "nota": "Explica o compatibilismo da seção VIII."
              }
            ]
          },
          {
            "id": "fil-hume-7",
            "t": "Milagres",
            "d": "Nenhum testemunho basta para estabelecer um milagre, a menos que sua falsidade fosse ainda mais milagrosa.",
            "onde": "Investigação, seção X, partes I e II; SEP, 'David Hume', seção 5.1",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 8: um milagre precisa violar as leis da natureza?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Miracles",
                "a": "Stanford Encyclopedia of Philosophy",
                "url": "https://plato.stanford.edu/entries/miracles/",
                "nota": "Analisa o argumento da seção X e as respostas probabilísticas a ele."
              }
            ]
          },
          {
            "id": "fil-hume-8",
            "t": "Ceticismo mitigado",
            "d": "Contra o ceticismo excessivo, um ceticismo moderado, e no fim o critério para queimar livros sem raciocínio abstrato nem experimental.",
            "onde": "Investigação, seções XI e XII",
            "comp": [
              {
                "tipo": "aula",
                "t": "8. Conclusion; Scepticism in the Treatise and the Enquiry",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/8-conclusion-scepticism-treatise-and-enquiry",
                "nota": "Compara o ceticismo do Tratado com o ceticismo mitigado da seção XII."
              }
            ]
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
            "nota": "Edição inglesa da Cambridge.",
            "tipo": "livro"
          },
          {
            "t": "Immanuel Kant",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/kant/",
            "tipo": "texto"
          },
          {
            "t": "Kant's Critique of Pure Reason",
            "a": "Dan Robinson (Oxford)",
            "tipo": "aulas",
            "url": "https://podcasts.ox.ac.uk/series/kants-critique-pure-reason",
            "livre": true,
            "nota": "Oito aulas sobre o projeto da Crítica, que é o mesmo dos Prolegômenos em forma longa."
          },
          {
            "t": "Routledge Philosophy Guidebook to Kant and the Critique of Pure Reason",
            "a": "Sebastian Gardner",
            "tipo": "livro",
            "isbn": "9780415119092",
            "nota": "Comentário da Crítica que ajuda a ler as passagens curtas dos Prolegômenos."
          },
          {
            "t": "Kant: A Very Short Introduction",
            "a": "Roger Scruton",
            "tipo": "livro",
            "isbn": "9780192801999",
            "nota": "Visão geral curta das três Críticas."
          },
          {
            "t": "Kant e o fim da metafísica",
            "a": "Gérard Lebrun",
            "tipo": "livro",
            "nota": "Martins Fontes, trad. Carlos Alberto Ribeiro de Moura. Lebrun lecionou na USP e o livro é leitura de referência no Brasil."
          }
        ],
        "passos": [
          {
            "id": "fil-kant-1",
            "t": "Hume e o sono dogmático",
            "d": "Por que Kant escreve os Prolegômenos: a crítica de Hume à causalidade põe em dúvida toda metafísica.",
            "onde": "Prolegômenos, prefácio (Introduction na tradução inglesa do Gutenberg)",
            "comp": [
              {
                "tipo": "aula",
                "t": "Just what is Kant's \"project\"?",
                "a": "Dan Robinson (Oxford)",
                "url": "https://podcasts.ox.ac.uk/just-what-kants-project",
                "nota": "Mostra o problema que Kant herda de Hume e o que ele chama de revolução copernicana."
              }
            ]
          },
          {
            "id": "fil-kant-2",
            "t": "Juízos analíticos e sintéticos",
            "d": "A distinção entre juízos analíticos e sintéticos, a priori e a posteriori, e a pergunta geral: como é possível a metafísica.",
            "onde": "Prolegômenos, preâmbulo, §§ 1 a 5; SEP, 'Kant's Theory of Judgment', seção 2",
            "fazer": "Questão de leitura: dê um exemplo de juízo de cada tipo e diga por que, para Kant, 7 + 5 = 12 é sintético.",
            "comp": [
              {
                "tipo": "aula",
                "t": "How are a priori synthetic judgements possible?",
                "a": "Dan Robinson (Oxford)",
                "url": "https://podcasts.ox.ac.uk/how-are-priori-synthetic-judgements-possible",
                "nota": "Explica a pergunta central dos Prolegômenos e os exemplos da matemática."
              },
              {
                "tipo": "artigo",
                "t": "Two Dogmas of Empiricism",
                "a": "W. V. Quine",
                "ano": 1951,
                "url": "https://www.jstor.org/stable/2181906",
                "nota": "A crítica mais famosa à distinção entre analítico e sintético, útil para testar a tese de Kant."
              }
            ]
          },
          {
            "id": "fil-kant-3",
            "t": "Espaço e tempo",
            "d": "A matemática pura é possível porque espaço e tempo são formas da nossa intuição sensível, não propriedades das coisas em si.",
            "onde": "Prolegômenos, primeira parte, §§ 6 a 13 e observações I a III",
            "comp": [
              {
                "tipo": "aula",
                "t": "Space, time and the \"Analogies of Experiences\"",
                "a": "Dan Robinson (Oxford)",
                "url": "https://podcasts.ox.ac.uk/space-time-and-analogies-experiences",
                "nota": "Trata do espaço e do tempo como formas da intuição."
              }
            ]
          },
          {
            "id": "fil-kant-4",
            "t": "Juízos de experiência e categorias",
            "d": "A ciência pura da natureza é possível porque os conceitos puros do entendimento tornam a experiência objetiva.",
            "onde": "Prolegômenos, segunda parte, §§ 14 a 26; SEP, 'Immanuel Kant', seção 4",
            "comp": [
              {
                "tipo": "aula",
                "t": "Concepts, judgement and the Transcendental Deduction of the Categories",
                "a": "Dan Robinson (Oxford)",
                "url": "https://podcasts.ox.ac.uk/concepts-judgement-and-transcendental-deduction-categories",
                "nota": "Apresenta a dedução das categorias, que os §§ 14 a 26 resumem."
              }
            ]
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
            "fazer": "Questão de leitura: explique por que, nos §§ 52b e 52c, as duas teses de uma antinomia podem ser ambas falsas ou ambas verdadeiras.",
            "comp": [
              {
                "tipo": "aula",
                "t": "The discipline of reason: The paralogisms and Antinomies of Pure Reason",
                "a": "Dan Robinson (Oxford)",
                "url": "https://podcasts.ox.ac.uk/discipline-reason-paralogisms-and-antinomies-pure-reason",
                "nota": "Mostra como a razão cai em ilusões quando vai além da experiência."
              }
            ]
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
            "nota": "Hackett. Obrigatório em Oxford.",
            "tipo": "livro"
          },
          {
            "t": "Fundamentação da metafísica dos costumes",
            "a": "Immanuel Kant",
            "isbn": "9789724414393",
            "nota": "Edições 70.",
            "tipo": "livro"
          },
          {
            "t": "Ethics: A Very Short Introduction",
            "a": "Simon Blackburn",
            "isbn": "9780192804426",
            "tipo": "livro"
          },
          {
            "t": "Justice",
            "a": "Michael Sandel (Harvard)",
            "tipo": "aulas",
            "url": "https://justiceharvard.org/justicecourse/",
            "livre": true,
            "nota": "O curso de graduação de Harvard gravado em 24 aulas, com Bentham, Mill, Kant, Rawls e Aristóteles."
          },
          {
            "t": "24.231 Ethics",
            "a": "Julia Markovits (MIT OpenCourseWare)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/24-231-ethics-fall-2009/",
            "livre": true,
            "nota": "Apostilas de aula sobre metaética e ética normativa, com sessões sobre Mill e sobre a crítica de Williams."
          },
          {
            "t": "Utilitarianism: For and Against",
            "a": "J. J. C. Smart e Bernard Williams",
            "tipo": "livro",
            "isbn": "9780521098229",
            "nota": "Contém o ensaio de Williams do passo 3. Está na lista de Moral Philosophy de Oxford."
          },
          {
            "t": "Routledge Philosophy Guidebook to Mill on Utilitarianism",
            "a": "Roger Crisp",
            "tipo": "livro",
            "isbn": "9780415109789",
            "nota": "Comentário de Utilitarismo capítulo a capítulo. Indicado na lista de Moral Philosophy de Oxford."
          }
        ],
        "passos": [
          {
            "id": "fil-etica-1",
            "t": "O princípio de utilidade",
            "d": "Ações são certas na medida em que promovem a felicidade, entendida como prazer e ausência de dor. A distinção de Mill entre prazeres superiores e inferiores.",
            "onde": "Mill, Utilitarismo, caps. I e II; SEP, 'Mill's Moral and Political Philosophy', seção 2.2",
            "fazer": "Lista de Moral Philosophy (Prelims, Oxford), semanas 1 e 2: Mill teria feito melhor definindo utilidade pela satisfação de desejos ou por uma lista de bens objetivos?",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 4: How to Measure Pleasure",
                "a": "Michael Sandel (Harvard)",
                "url": "https://justiceharvard.org/lecture-4-how-to-measure-pleasure/",
                "nota": "Discute os prazeres superiores de Mill a partir de exemplos em sala."
              }
            ]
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
            "fazer": "Lista de Moral Philosophy (Oxford), semana 4: o utilitarismo é exigente demais?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Famine, Affluence, and Morality",
                "a": "Peter Singer",
                "ano": 1972,
                "url": "https://www.jstor.org/stable/2265052",
                "nota": "Argumento curto de que devemos dar até perto do sacrifício, base das discussões sobre exigência."
              }
            ]
          },
          {
            "id": "fil-etica-4",
            "t": "Justiça e direitos",
            "d": "O utilitarismo parece autorizar punir um inocente se isso der mais bem-estar. A resposta de Mill no último capítulo.",
            "onde": "Mill, Utilitarismo, cap. V; Yale PHIL 181, aula 14 (o problema do bonde)",
            "fazer": "Lista de Moral Philosophy (Oxford), semana 5: que problemas a justiça cria para o utilitarismo? O utilitarista consegue resolvê-los?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Defense of Abortion",
                "a": "Judith Jarvis Thomson",
                "ano": 1971,
                "url": "https://www.jstor.org/stable/2265091",
                "nota": "Usa o caso do violinista para mostrar como direitos limitam o que se pode exigir de alguém."
              }
            ]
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
            "fazer": "Lista de Ethics (Oxford, paper 103), semana 1: Kant está certo ao concluir que só a ação por dever tem valor moral?",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 11: Mind Your Motive",
                "a": "Michael Sandel (Harvard)",
                "url": "https://justiceharvard.org/lecture-11-mind-your-motive/",
                "nota": "Apresenta a boa vontade e a diferença entre agir por dever e conforme o dever."
              }
            ]
          },
          {
            "id": "fil-etica-7",
            "t": "Kant: o imperativo categórico",
            "d": "Imperativos hipotéticos e categórico, e as fórmulas da lei universal, da humanidade, da autonomia e do reino dos fins.",
            "onde": "Fundamentação, seção II; SEP, 'Kant's Moral Philosophy', seções 4 a 9; Yale PHIL 181, aula 13",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 12: The Supreme Principle of Morality",
                "a": "Michael Sandel (Harvard)",
                "url": "https://justiceharvard.org/lecture-12-the-supreme-principle-of-morality/",
                "nota": "Explica as fórmulas da lei universal e da humanidade."
              }
            ],
            "fazer": "Lista de Ethics (Oxford, paper 103), tema da universalização: a universalização pode servir de base a uma explicação plausível do conteúdo da moral?"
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
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 2 (2021), questão 1: se houvesse fatos morais, seriam entidades muito estranhas. O defensor dos fatos morais tem boa resposta?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Modern Moral Philosophy",
                "a": "G. E. M. Anscombe",
                "ano": 1958,
                "url": "https://www.jstor.org/stable/3749051",
                "nota": "O artigo que reabriu o caminho para a ética das virtudes ao criticar o conceito moderno de dever."
              }
            ]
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
            "url": "https://www.gutenberg.org/ebooks/3207",
            "tipo": "livro"
          },
          {
            "t": "Sobre a liberdade / A sujeição das mulheres",
            "a": "John Stuart Mill",
            "isbn": "9788582850466",
            "nota": "Penguin-Companhia. Textos obrigatórios em Cambridge.",
            "tipo": "livro"
          },
          {
            "t": "An Introduction to Political Philosophy",
            "a": "Jonathan Wolff",
            "isbn": "9780199658015",
            "nota": "3ª ed.",
            "tipo": "livro"
          },
          {
            "t": "PLSC 114: Introduction to Political Philosophy",
            "a": "Steven B. Smith (Yale Open Courses)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/political-science/plsc-114",
            "livre": true,
            "nota": "As aulas 12 a 20 cobrem Hobbes, Locke e Rousseau."
          },
          {
            "t": "Justice",
            "a": "Michael Sandel (Harvard)",
            "tipo": "aulas",
            "url": "https://justiceharvard.org/justicecourse/",
            "livre": true,
            "nota": "Aulas sobre Locke, libertarismo e Rawls, com debate entre os alunos."
          },
          {
            "t": "Contemporary Political Philosophy: An Introduction",
            "a": "Will Kymlicka",
            "tipo": "livro",
            "isbn": "9780198782742",
            "pt": "Filosofia política contemporânea (Martins Fontes)",
            "nota": "2ª ed. Panorama de utilitarismo, Rawls, libertarismo, comunitarismo e feminismo."
          },
          {
            "t": "Justice: What's the Right Thing to Do?",
            "a": "Michael Sandel",
            "tipo": "livro",
            "isbn": "9780374532505",
            "pt": "Justiça: o que é fazer a coisa certa (Civilização Brasileira)",
            "nota": "Versão em livro do curso de Harvard."
          }
        ],
        "passos": [
          {
            "id": "fil-politica-1",
            "t": "O estado de natureza",
            "d": "Sem um poder comum, a vida é guerra de todos contra todos. As leis de natureza mostram à razão o caminho da paz.",
            "onde": "Hobbes, Leviatã, caps. XIII a XV; SEP, 'Hobbes's Moral and Political Philosophy', seções 3 a 6; Yale PHIL 181, aulas 19 e 20",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 12: The Sovereign State: Hobbes, Leviathan",
                "a": "Steven B. Smith (Yale)",
                "url": "https://oyc.yale.edu/political-science/plsc-114/lecture-12",
                "nota": "Apresenta o estado de natureza e o medo da morte violenta como fundamento do Estado."
              }
            ],
            "fazer": "Lista de Theory of Politics (Oxford, paper 114), primeiro tema: como o poder político pode ser legítimo?"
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
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 2 (2021), questão 7: se você se beneficia do Estado, segue-se que deve obedecer às leis?",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 7: This Land Is Your Land",
                "a": "Michael Sandel (Harvard)",
                "url": "https://justiceharvard.org/lecture-7-this-land-is-your-land/",
                "nota": "Discute a teoria da propriedade de Locke e seus limites."
              }
            ]
          },
          {
            "id": "fil-politica-4",
            "t": "Rousseau: vontade geral",
            "d": "O pacto em que cada um se dá a todos, a soberania inalienável e por que a vontade geral não pode ser representada.",
            "onde": "Rousseau, Do contrato social, livro I, caps. VI a VIII; livro II, caps. I a III; livro III, cap. XV",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 20: Democracy and Participation: Rousseau, Social Contract, I-II",
                "a": "Steven B. Smith (Yale)",
                "url": "https://oyc.yale.edu/political-science/plsc-114/lecture-20",
                "nota": "Explica a vontade geral e o paradoxo de ser forçado a ser livre."
              }
            ],
            "fazer": "Lista de Theory of Politics (Oxford, paper 114), tema da democracia: a democracia é a única forma legítima de governo? Por quê?"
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
            "onde": "Sobre a liberdade, caps. IV e V",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 4 (2019), questão 9: \"Se Mill tivesse dito exatamente como entender 'dano', o sentido do princípio do dano estaria perfeitamente claro.\" Estaria?"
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
            "fazer": "Lista de Theory of Politics (Oxford, paper 114), semana II: como entender melhor o valor da igualdade que sustenta o igualitarismo?",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 15: What's a Fair Start?",
                "a": "Michael Sandel (Harvard)",
                "url": "https://justiceharvard.org/lecture-15-whats-a-fair-start/",
                "nota": "Apresenta a posição original e o princípio da diferença."
              },
              {
                "tipo": "aula",
                "t": "Lecture 5: Free to Choose",
                "a": "Michael Sandel (Harvard)",
                "url": "https://justiceharvard.org/lecture-5-free-to-choose/",
                "nota": "Expõe o libertarismo de Nozick, a alternativa a Rawls do mesmo passo."
              }
            ]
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
            "nota": "Indicado por Oxford.",
            "tipo": "livro"
          },
          {
            "t": "Riddles of Existence",
            "a": "Conee e Sider",
            "isbn": "9780198724049",
            "nota": "Indicado por Oxford.",
            "tipo": "livro"
          },
          {
            "t": "The Analysis of Knowledge",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/knowledge-analysis/",
            "tipo": "texto"
          },
          {
            "t": "General Philosophy (2018)",
            "a": "Peter Millican (Oxford)",
            "tipo": "aulas",
            "url": "https://podcasts.ox.ac.uk/series/general-philosophy-2018",
            "livre": true,
            "nota": "Oito aulas sobre conhecimento e ceticismo, indução, mente, identidade pessoal e livre-arbítrio, com slides e apostilas."
          },
          {
            "t": "What Is This Thing Called Knowledge?",
            "a": "Duncan Pritchard",
            "tipo": "livro",
            "isbn": "9781138225794",
            "nota": "4ª ed., Routledge. Introdução à epistemologia em capítulos curtos, com Gettier, externalismo, testemunho e ceticismo."
          }
        ],
        "passos": [
          {
            "id": "fil-epistemologia-1",
            "t": "Ceticismo",
            "d": "Os argumentos céticos clássicos e o cartesiano, e se dá para responder ao cético sem petição de princípio.",
            "onde": "J. Nagel, Knowledge: A Very Short Introduction, caps. 1 e 2; SEP, 'Skepticism', seções 1 a 4",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 1 (2021), questão 3: a resposta de Moore ao ceticismo funciona?",
            "comp": [
              {
                "tipo": "aula",
                "t": "4.2 Possible Answers to External World Scepticism",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/42-possible-answers-external-world-scepticism",
                "nota": "Compara as respostas ao cético, entre elas a de Moore."
              }
            ]
          },
          {
            "id": "fil-epistemologia-2",
            "t": "Racionalismo e empirismo",
            "d": "Se algum conhecimento vem da razão sem experiência, e o que isso significa hoje.",
            "onde": "J. Nagel, cap. 3",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 3 (2021), questão 3(b): \"Só as verdades analíticas são cognoscíveis a priori.\" Discuta."
          },
          {
            "id": "fil-epistemologia-3",
            "t": "A análise do conhecimento e Gettier",
            "d": "Conhecimento como crença verdadeira justificada, os contraexemplos de Gettier e as tentativas de reparo.",
            "onde": "J. Nagel, cap. 4; Gettier, 'Is Justified True Belief Knowledge?' (1963); SEP, 'The Analysis of Knowledge', seções 1, 3 a 5",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 1 (2021), questão 1: o que os casos de Gettier ensinam, se algo, sobre a natureza do conhecimento?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Is Justified True Belief Knowledge?",
                "a": "Edmund Gettier",
                "ano": 1963,
                "url": "https://www.jstor.org/stable/3326922",
                "nota": "Três páginas com os dois contraexemplos que derrubaram a análise tradicional."
              },
              {
                "tipo": "aula",
                "t": "5.3 Gettier and Other Complications",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/53-gettier-and-other-complications",
                "nota": "Mostra os casos de Gettier e as primeiras tentativas de consertar a análise."
              }
            ]
          },
          {
            "id": "fil-epistemologia-4",
            "t": "Internalismo e externalismo",
            "d": "A justificação depende do que o sujeito pode acessar ou da confiabilidade do processo que formou a crença.",
            "onde": "J. Nagel, cap. 5; SEP, 'The Analysis of Knowledge', seção 6",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 1 (2021), questão 2: um clarividente perfeitamente confiável pode saber o que intui?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Internalist vs. Externalist Conceptions of Epistemic Justification",
                "a": "Stanford Encyclopedia of Philosophy",
                "url": "https://plato.stanford.edu/entries/justep-intext/",
                "nota": "Define as duas posições e os casos que pesam contra cada uma."
              }
            ]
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
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 4: eu sou idêntico a um animal?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Personal Identity",
                "a": "Derek Parfit",
                "ano": 1971,
                "url": "https://www.jstor.org/stable/2184309",
                "nota": "Defende que o que importa na sobrevivência não é a identidade."
              }
            ]
          },
          {
            "id": "fil-epistemologia-8",
            "t": "Fatalismo e tempo",
            "d": "Se o futuro já é verdadeiro hoje, nada está em aberto. E se o tempo passa ou se passado, presente e futuro são igualmente reais.",
            "onde": "Conee e Sider, caps. 2 e 3; SEP, 'Time', seções 1, 5 e 6",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 5: uma teoria adequada da causação deveria tornar impossível a causação para trás?"
          },
          {
            "id": "fil-epistemologia-9",
            "t": "Livre-arbítrio e determinismo",
            "d": "Compatibilismo e incompatibilismo, e se o acaso ajudaria a liberdade.",
            "onde": "Conee e Sider, cap. 6; SEP, 'Free Will', seções 2 e 3",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 2: você poderia ser livre mesmo que os seus neurônios não sejam?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Alternate Possibilities and Moral Responsibility",
                "a": "Harry Frankfurt",
                "ano": 1969,
                "url": "https://www.jstor.org/stable/2023833",
                "nota": "Os casos de Frankfurt atacam a ideia de que responsabilidade exige poder agir de outro modo."
              }
            ]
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
            "url": "https://www.gutenberg.org/ebooks/5740",
            "tipo": "livro"
          },
          {
            "t": "Gottlob Frege",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/frege/",
            "nota": "Leia junto Sobre o sentido e a referência, de Frege, e On Denoting, de Russell.",
            "tipo": "texto"
          },
          {
            "t": "24.251 Introduction to Philosophy of Language",
            "a": "Stephen Yablo (MIT OpenCourseWare)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/24-251-introduction-to-philosophy-of-language-fall-2011/",
            "livre": true,
            "nota": "Notas de aula que começam por sentido e referência, descrições e nomes."
          },
          {
            "t": "An Introduction to the Philosophy of Language",
            "a": "Michael Morris",
            "tipo": "livro",
            "isbn": "9780521603119",
            "nota": "Cambridge. Capítulos sobre Frege, Russell e o Tractatus."
          },
          {
            "t": "Lógica e filosofia da linguagem",
            "a": "Gottlob Frege",
            "tipo": "livro",
            "nota": "Edusp, trad. Paulo Alcoforado. Reúne artigos de Frege sobre lógica e linguagem, entre eles Sobre o sentido e a referência."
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
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 3 (2021), questão 5: Sally crê que Mark Twain é um grande escritor mas não que Samuel Clemens o seja. A noção de sentido de Frege explica isso?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Sense and Reference",
                "a": "Gottlob Frege (trad. Max Black)",
                "ano": 1948,
                "url": "https://www.jstor.org/stable/2181485",
                "nota": "Tradução inglesa de Über Sinn und Bedeutung publicada na Philosophical Review."
              }
            ]
          },
          {
            "id": "fil-analitica-3",
            "t": "Russell: Sobre a denotação",
            "d": "Descrições definidas não são nomes: 'o atual rei da França é calvo' é uma afirmação de existência e unicidade, e é falsa.",
            "onde": "Russell, 'Sobre a denotação' (1905); SEP, 'Descriptions', seções 2 e 3",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 3 (2021), questão 4: 'O atual rei da França é calvo' é falsa ou nem verdadeira nem falsa? Por quê?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "On Denoting",
                "a": "Bertrand Russell",
                "ano": 1905,
                "url": "https://www.jstor.org/stable/2248381",
                "nota": "O texto original da teoria das descrições, publicado na Mind."
              }
            ]
          },
          {
            "id": "fil-analitica-4",
            "t": "Russell: familiaridade e descrição",
            "d": "Só conhecemos diretamente dados dos sentidos e universais. O resto conhecemos por descrição, e isso muda o que um nome comum significa.",
            "onde": "Russell, 'Conhecimento por familiaridade e conhecimento por descrição' (1911); SEP, 'Bertrand Russell', seção 4",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 2 (2023), questão 3(a), sobre a tese de Russell de que o próprio Mont Blanc é parte do que se afirma em 'o Mont Blanc tem mais de 4.000 metros'.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Knowledge by Acquaintance and Knowledge by Description",
                "a": "Bertrand Russell",
                "ano": 1911,
                "url": "https://www.jstor.org/stable/4543805",
                "nota": "O artigo indicado no passo, publicado nos Proceedings of the Aristotelian Society."
              }
            ]
          },
          {
            "id": "fil-analitica-5",
            "t": "Objeções à teoria das descrições",
            "d": "Usos referenciais e atributivos, descrições incompletas e as teorias descritivas dos nomes próprios.",
            "onde": "SEP, 'Descriptions', seções 4.1 e 5",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 2 (2023), questão 10: compare Frege e Russell sobre termos singulares vazios como 'Sherlock Holmes'.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "On Referring",
                "a": "P. F. Strawson",
                "ano": 1950,
                "url": "https://www.jstor.org/stable/2251176",
                "nota": "A objeção de que usar uma descrição pressupõe, e não afirma, que o objeto existe."
              },
              {
                "tipo": "artigo",
                "t": "Reference and Definite Descriptions",
                "a": "Keith Donnellan",
                "ano": 1966,
                "url": "https://www.jstor.org/stable/2183143",
                "nota": "Distingue o uso atributivo do uso referencial das descrições."
              }
            ]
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
            "onde": "Tractatus, proposições 4.2 a 6.13",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 2 (2023), questão 9, sobre TLP 5.5422: a forma de 'A julga que p' deve mostrar que é impossível julgar um contrassenso, e a teoria de Russell não satisfaz isso. Discuta."
          },
          {
            "id": "fil-analitica-9",
            "t": "Tractatus: o que não se pode dizer",
            "d": "Ética, o sujeito, o místico e a escada que se joga fora depois de subir.",
            "onde": "Tractatus, proposições 6.4 a 7; SEP, 'Ludwig Wittgenstein', seções 2.2 e 2.3",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 2 (2023), questão 6(a): o que resta quando a escada é jogada fora?",
            "comp": [
              {
                "tipo": "texto",
                "t": "A Lecture on Ethics",
                "a": "Ludwig Wittgenstein",
                "ano": 1965,
                "url": "https://www.jstor.org/stable/2183526",
                "nota": "Conferência de 1929 que explica, em linguagem simples, por que a ética fica do lado do que não se pode dizer."
              }
            ]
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
            "url": "https://www.gutenberg.org/ebooks/52319",
            "tipo": "livro"
          },
          {
            "t": "Continental Philosophy since 1750",
            "a": "Robert Solomon",
            "nota": "Oxford University Press. Indicado por Oxford.",
            "tipo": "livro"
          },
          {
            "t": "Phenomenology",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/phenomenology/",
            "tipo": "texto"
          },
          {
            "t": "Fenomenologia e ontologia no pensamento de Sartre",
            "a": "Franklin Leopoldo e Silva (USP, Centro MariAntonia)",
            "tipo": "aulas",
            "url": "https://www.youtube.com/playlist?list=PLUQsH1L7-gAA",
            "livre": true,
            "nota": "Curso de quatro aulas de 2013, dado por professor da USP, sobre O ser e o nada."
          },
          {
            "t": "Being-in-the-World",
            "a": "Hubert Dreyfus",
            "tipo": "livro",
            "isbn": "9780262540568",
            "nota": "MIT Press. Comentário da primeira seção de Ser e tempo."
          },
          {
            "t": "Nietzsche on Morality",
            "a": "Brian Leiter",
            "tipo": "livro",
            "isbn": "9780415856805",
            "nota": "2ª ed., Routledge. Lê a Genealogia como crítica naturalista da moral."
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
            "onde": "Genealogia da moral, segunda dissertação",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Who is the 'Sovereign Individual?' Nietzsche on Freedom",
                "a": "Brian Leiter (Oxford)",
                "url": "https://podcasts.ox.ac.uk/who-sovereign-individual-nietzsche-freedom",
                "nota": "Discute a figura que abre a segunda dissertação e o que Nietzsche entende por liberdade."
              },
              {
                "tipo": "palestra",
                "t": "The Genealogy of Guilt",
                "a": "Bernard Reginster (Oxford)",
                "url": "https://podcasts.ox.ac.uk/genealogy-guilt",
                "nota": "Reconstrói a origem da culpa a partir da relação entre credor e devedor."
              }
            ]
          },
          {
            "id": "fil-continental-4",
            "t": "Nietzsche: ideais ascéticos e vontade de potência",
            "d": "O que significam os ideais ascéticos, e as doutrinas da vontade de potência, do perspectivismo e do eterno retorno.",
            "onde": "Genealogia da moral, terceira dissertação; SEP, 'Friedrich Nietzsche', seções 2, 3 e 6",
            "comp": [
              {
                "tipo": "texto",
                "t": "Nietzsche's Moral and Political Philosophy",
                "a": "Stanford Encyclopedia of Philosophy",
                "url": "https://plato.stanford.edu/entries/nietzsche-moral-political/",
                "nota": "Explica a crítica dos ideais ascéticos e a questão do valor dos valores."
              }
            ]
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
            "nota": "Zahar. Indicado por USP e Unicamp.",
            "tipo": "livro"
          },
          {
            "t": "A obra de arte na época de sua reprodutibilidade técnica",
            "a": "Walter Benjamin",
            "nota": "Indicado pela Unicamp.",
            "tipo": "livro"
          },
          {
            "t": "Critical Theory",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/critical-theory/",
            "tipo": "texto"
          },
          {
            "t": "Aesthetics and Philosophy of Art lectures",
            "a": "James Grant (Oxford)",
            "tipo": "aulas",
            "url": "https://podcasts.ox.ac.uk/series/aesthetics-and-philosophy-art-lectures",
            "livre": true,
            "nota": "Oito aulas: Platão, Aristóteles, Hume e Kant, depois interpretação, expressão musical e definição de arte."
          },
          {
            "t": "Aesthetics: A Very Short Introduction",
            "a": "Bence Nanay",
            "tipo": "livro",
            "isbn": "9780198826613",
            "nota": "Oxford. Introdução curta centrada na experiência estética."
          }
        ],
        "passos": [
          {
            "id": "fil-estetica-1",
            "t": "Platão e a imitação",
            "d": "Por que a poesia imitativa é afastada da cidade justa: ela copia aparências e alimenta a parte irracional da alma.",
            "onde": "República, livros II (a partir de 376e) e III, e livro X (595a-608b)",
            "comp": [
              {
                "tipo": "aula",
                "t": "1. Plato's Philosophy of Art",
                "a": "James Grant (Oxford)",
                "url": "https://podcasts.ox.ac.uk/1-platos-philosophy-art",
                "nota": "Explica a mímesis e as razões de Platão para desconfiar da poesia."
              }
            ]
          },
          {
            "id": "fil-estetica-2",
            "t": "Aristóteles e a tragédia",
            "d": "A imitação como natural ao ser humano, a definição de tragédia e a catarse pela piedade e pelo medo.",
            "onde": "Aristóteles, Poética, caps. 1 a 6, 9, 13 e 14",
            "comp": [
              {
                "tipo": "aula",
                "t": "2. Aristotle's Poetics",
                "a": "James Grant (Oxford)",
                "url": "https://podcasts.ox.ac.uk/2-aristotles-poetics",
                "nota": "Trata da definição de tragédia e do debate sobre a catarse."
              }
            ]
          },
          {
            "id": "fil-estetica-3",
            "t": "Hume: o padrão do gosto",
            "d": "Se a beleza está em quem vê, como alguns juízos de gosto podem ser melhores que outros. A figura do verdadeiro juiz.",
            "onde": "Hume, 'Do padrão do gosto' (1757); SEP, 'Hume's Aesthetics', seção 4",
            "comp": [
              {
                "tipo": "texto",
                "t": "Of the Standard of Taste",
                "a": "David Hume (Hume Texts Online)",
                "ano": 1757,
                "url": "https://davidhume.org/texts/empl1/st",
                "nota": "O ensaio completo na edição on-line Hume Texts Online."
              },
              {
                "tipo": "aula",
                "t": "3. Hume and the Standard of Taste",
                "a": "James Grant (Oxford)",
                "url": "https://podcasts.ox.ac.uk/3-hume-and-standard-taste",
                "nota": "Reconstrói o argumento dos verdadeiros juízes."
              }
            ]
          },
          {
            "id": "fil-estetica-4",
            "t": "Kant: o juízo sobre o belo",
            "d": "O belo agrada sem interesse e sem conceito, e ainda assim reivindica o acordo de todos. Os quatro momentos.",
            "onde": "Kant, Crítica da faculdade do juízo, §§ 1 a 22; SEP, 'Kant's Aesthetics and Teleology', seção 2.1",
            "fazer": "Questão de leitura: explique por que, no segundo momento (§§ 6 a 9), o juízo de gosto é universal sem se apoiar num conceito.",
            "comp": [
              {
                "tipo": "aula",
                "t": "4. Kant's Critique of Judgement: Lecture 1",
                "a": "James Grant (Oxford)",
                "url": "https://podcasts.ox.ac.uk/4-kants-critique-judgement-lecture-1",
                "nota": "Percorre os quatro momentos do juízo de gosto."
              }
            ]
          },
          {
            "id": "fil-estetica-5",
            "t": "Kant: o sublime, a arte e o gênio",
            "d": "O sublime diante do que é grande ou poderoso demais, e a bela arte como arte do gênio, que dá a regra.",
            "onde": "Crítica da faculdade do juízo, §§ 23 a 29 e 43 a 50; SEP, 'Kant's Aesthetics and Teleology', seções 2.6 e 2.7",
            "comp": [
              {
                "tipo": "aula",
                "t": "5. Kant's Critique of Judgement: Lecture 2",
                "a": "James Grant (Oxford)",
                "url": "https://podcasts.ox.ac.uk/5-kants-critique-judgement-lecture-2",
                "nota": "Trata do sublime, da arte bela e do gênio."
              }
            ]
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
            "nota": "Brasiliense.",
            "tipo": "livro"
          },
          {
            "t": "A Estrutura das Revoluções Científicas",
            "a": "Thomas Kuhn",
            "isbn": "9788527301114",
            "nota": "Perspectiva.",
            "tipo": "livro"
          },
          {
            "t": "Empirismo e pragmatismo contemporâneos",
            "a": "Caetano Ernesto Plastino (USP)",
            "tipo": "aulas",
            "url": "https://www.youtube.com/playlist?list=PLAudUnJeNg4sv1hHlP6h7hk6ufhcSvXkg",
            "livre": true,
            "nota": "Doze aulas de 2012 no Canal USP sobre Carnap, Quine, Putnam e Rorty."
          },
          {
            "t": "Philosophy of Science: A Very Short Introduction",
            "a": "Samir Okasha",
            "tipo": "livro",
            "isbn": "9780198745587",
            "nota": "2ª ed., Oxford. Indução, explicação, realismo e Kuhn em linguagem simples."
          },
          {
            "t": "Theory and Reality",
            "a": "Peter Godfrey-Smith",
            "tipo": "livro",
            "isbn": "9780226300634",
            "nota": "Chicago. Introdução que vai do empirismo lógico a Kuhn, Lakatos e Feyerabend."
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
            "onde": "Chalmers, caps. II e III; SEP, 'The Problem of Induction', seções 1 e 2",
            "comp": [
              {
                "tipo": "aula",
                "t": "3.1 Hume's Argument Concerning Induction",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/31-humes-argument-concerning-induction",
                "nota": "O argumento de Hume que está na origem do problema discutido por Chalmers."
              }
            ]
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
            "fazer": "Questão de leitura: use o exemplo copernicano de Chalmers para mostrar por que o falsificacionismo ingênuo condenaria boa ciência.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Two Dogmas of Empiricism",
                "a": "W. V. Quine",
                "ano": 1951,
                "url": "https://www.jstor.org/stable/2181906",
                "nota": "A tese holista de que hipóteses enfrentam a experiência em conjunto, raiz do problema de Duhem e Quine."
              },
              {
                "tipo": "aula",
                "t": "O empirismo sem dogmas de Quine, parte 1",
                "a": "Caetano Ernesto Plastino (USP)",
                "url": "https://www.youtube.com/watch?v=AA1XgbSrQ-E",
                "nota": "Aula em português sobre o holismo de Quine e suas consequências para a refutação."
              }
            ]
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
            "onde": "Chalmers, cap. XIII",
            "comp": [
              {
                "tipo": "texto",
                "t": "Scientific Realism",
                "a": "Stanford Encyclopedia of Philosophy",
                "url": "https://plato.stanford.edu/entries/scientific-realism/",
                "nota": "Apresenta o argumento do milagre e a indução pessimista."
              },
              {
                "tipo": "aula",
                "t": "Putnam e a objetividade do conhecimento, parte 1",
                "a": "Caetano Ernesto Plastino (USP)",
                "url": "https://www.youtube.com/watch?v=oAatnrRQaR4",
                "nota": "Aula em português sobre Putnam e a questão da objetividade, ligada ao debate entre realismo e instrumentalismo."
              }
            ]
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
            "nota": "MIT Press, 2013. Indicado por Oxford.",
            "tipo": "livro"
          },
          {
            "t": "Consciousness",
            "a": "Stanford Encyclopedia of Philosophy",
            "livre": true,
            "url": "https://plato.stanford.edu/entries/consciousness/",
            "tipo": "texto"
          },
          {
            "t": "24.09 Minds and Machines",
            "a": "Alex Byrne (MIT OpenCourseWare)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/24-09-minds-and-machines-fall-2011/",
            "livre": true,
            "nota": "Notas de aula sobre o quarto chinês, dualismo, behaviorismo, teoria da identidade e funcionalismo, com provas."
          },
          {
            "t": "A Romp Through the Philosophy of Mind",
            "a": "Marianne Talbot (Oxford)",
            "tipo": "aulas",
            "url": "https://podcasts.ox.ac.uk/series/romp-through-philosophy-mind",
            "livre": true,
            "nota": "Quatro aulas e uma sessão de perguntas sobre teoria da identidade, fisicalismo não redutivo e suas alternativas."
          },
          {
            "t": "Philosophy of Mind",
            "a": "Jaegwon Kim",
            "tipo": "livro",
            "isbn": "9780813344584",
            "nota": "3ª ed., Westview. Introdução sistemática, posição por posição."
          },
          {
            "t": "The Mechanical Mind",
            "a": "Tim Crane",
            "tipo": "livro",
            "isbn": "9781138858329",
            "nota": "3ª ed., Routledge. Sobre representação mental, computação e o quarto chinês."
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
            "onde": "Churchland, cap. 2 (seção sobre materialismo redutivo); SEP, 'The Mind/Brain Identity Theory', seções 2 e 6",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Sensations and Brain Processes",
                "a": "J. J. C. Smart",
                "ano": 1959,
                "url": "https://www.jstor.org/stable/2182164",
                "nota": "Formulação clássica da teoria da identidade e resposta às objeções."
              }
            ]
          },
          {
            "id": "fil-mente-4",
            "t": "Funcionalismo",
            "d": "O mental se define pelo papel causal, e por isso pode ser realizado em materiais diferentes.",
            "onde": "Churchland, cap. 2 (seção sobre funcionalismo); SEP, 'Functionalism', seções 1 e 3",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2021), questão 6: uma teoria da mente crível precisa dar lugar à dor do louco e à dor do marciano. Você concorda?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Nature of Mental States",
                "a": "Hilary Putnam",
                "ano": 1967,
                "url": "https://openlearninglibrary.mit.edu/assets/courseware/v1/d56c37d16d48a9842b52a79e5e4431c7/asset-v1:MITx+24.09x+3T2019+type@asset+block/13_putnam_the_nature_of_mental_states.pdf",
                "nota": "O argumento da realização múltipla contra a teoria da identidade, na cópia do curso 24.09x do MIT."
              }
            ]
          },
          {
            "id": "fil-mente-5",
            "t": "Materialismo eliminativo",
            "d": "A psicologia popular de crenças e desejos seria uma teoria falsa, a ser substituída pela neurociência.",
            "onde": "Churchland, cap. 2 (seção sobre materialismo eliminativo) e cap. 3",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Eliminative Materialism and the Propositional Attitudes",
                "a": "Paul Churchland",
                "ano": 1981,
                "url": "https://www.jstor.org/stable/2025900",
                "nota": "Defende que a psicologia popular é uma teoria falsa que será substituída."
              }
            ]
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
            "onde": "SEP, 'Qualia: The Knowledge Argument', seções 2 e 4; SEP, 'Consciousness', seções 2 e 5.2",
            "comp": [
              {
                "tipo": "artigo",
                "t": "What Is It Like to Be a Bat?",
                "a": "Thomas Nagel",
                "ano": 1974,
                "url": "https://www.jstor.org/stable/2183914",
                "nota": "Argumenta que o caráter subjetivo da experiência escapa às descrições físicas."
              },
              {
                "tipo": "artigo",
                "t": "Epiphenomenal Qualia",
                "a": "Frank Jackson",
                "ano": 1982,
                "url": "https://www.jstor.org/stable/2960077",
                "nota": "Contém o argumento do conhecimento, o caso de Mary."
              }
            ]
          },
          {
            "id": "fil-mente-8",
            "t": "Inteligência artificial e o quarto chinês",
            "d": "Se rodar o programa certo basta para entender, e as respostas a Searle.",
            "onde": "Churchland, cap. 6; SEP, 'The Chinese Room Argument', seções 3 e 4",
            "comp": [
              {
                "tipo": "aula",
                "t": "Turing 2018/7: Blockhead, the Chinese Room, and ELIZA",
                "a": "Peter Millican (Oxford)",
                "url": "https://podcasts.ox.ac.uk/turing-20187-blockhead-chinese-room-and-eliza",
                "nota": "Examina o quarto chinês ao lado de outros desafios ao teste de Turing."
              }
            ]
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
      },
      {
        "id": "fil-religiao",
        "titulo": "Filosofia da religião",
        "resumo": "Os atributos de Deus, os argumentos a favor e contra a sua existência, o problema do mal e a relação entre fé, razão e ciência.",
        "optativo": true,
        "passos": [
          {
            "id": "fil-religiao-1",
            "t": "Os atributos de Deus",
            "d": "O Deus do teísmo clássico é pessoal, onipotente, onisciente, eterno e perfeitamente bom. Antes de perguntar se ele existe, é preciso ver se essas propriedades são coerentes entre si.",
            "onde": "Mawson, Belief in God, caps. 1 e 2; Oxford, aulas de Mawson 1 e 2; SEP, 'Omnipotence', seções 1 e 2",
            "fazer": "Pergunta de leitura (da descrição do paper 107 de Oxford): Deus poderia mudar o passado ou escolher fazer o mal? Faz sentido dizer que Deus está fora do tempo?"
          },
          {
            "id": "fil-religiao-2",
            "t": "Bondade, liberdade e Deus como criador",
            "d": "Um ser perfeitamente bom ainda é livre? O bem depende da vontade de Deus, ou Deus o quer porque é bom? E o que significa dizer que Deus criou o mundo e é fonte do valor.",
            "onde": "Mawson, caps. 3 a 5; Oxford, aulas de Mawson 2 e 3; SEP, 'Omnipotence', seção 5",
            "fazer": "Pergunta de leitura: um ser que não pode fazer o mal é por isso menos poderoso do que um que pode?"
          },
          {
            "id": "fil-religiao-3",
            "t": "O argumento ontológico",
            "d": "Anselmo tenta provar que Deus existe só a partir do conceito de um ser do qual nada maior pode ser pensado. Gaunilo responde com a ilha perfeita, e Kant nega que a existência seja um predicado.",
            "onde": "Anselmo, Proslógio, caps. 2 a 4; Kant, Crítica da razão pura, A592/B620 a A602/B630; Mawson, cap. 7; Oxford, aula de Mawson 4; SEP, 'Ontological Arguments', seções 6 e 12",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2018), questão 6: todas as versões do argumento ontológico exigem que 'existe' seja um predicado genuíno?",
            "comp": [
              {
                "tipo": "texto",
                "t": "In Behalf of the Fool, com a resposta de Anselmo",
                "a": "Gaunilo e Anselmo",
                "url": "https://sourcebooks.fordham.edu/basis/anselm-gaunilo.asp",
                "nota": "A objeção da ilha perfeita, escrita por um monge da época, seguida da réplica do próprio Anselmo."
              }
            ]
          },
          {
            "id": "fil-religiao-4",
            "t": "O argumento cosmológico",
            "d": "Por que existe algo e não nada? As vias de Tomás de Aquino, o argumento da contingência, o argumento kalam e a objeção de Hume de que o todo pode não precisar de causa.",
            "onde": "Tomás de Aquino, Suma teológica, I, q. 2, a. 3; Hume, Diálogos, parte IX; Mawson, cap. 9; Oxford, aula de Mawson 4; SEP, 'Cosmological Argument', seções 5 e 8",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2010), questão 1(b): faça a melhor defesa possível de que ao menos um dos dois, o argumento cosmológico ou o do desígnio, é válido e tem premissas verdadeiras."
          },
          {
            "id": "fil-religiao-5",
            "t": "O argumento do desígnio",
            "d": "A ordem da natureza como sinal de um projetista: o relógio de Paley, as objeções de Filo nos Diálogos de Hume, a resposta darwinista e a versão atual do ajuste fino das constantes físicas.",
            "onde": "Paley, Teologia natural, caps. 1 e 2; Hume, Diálogos, partes II a VIII; Mawson, cap. 8; Oxford, aula de Mawson 5; SEP, 'Teleological Arguments for God's Existence', seções 2, 3 e 4.1",
            "fazer": "Pergunta de leitura: as objeções de Filo, publicadas em 1779, atingem o argumento de Paley, de 1802? E o argumento do ajuste fino escapa delas?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Natural Theology",
                "a": "William Paley",
                "ano": 1802,
                "url": "https://www.earlymoderntexts.com/assets/pdfs/paley1802.pdf",
                "nota": "Versão condensada por Jonathan Bennett; o relógio encontrado no chão de uma charneca abre o cap. 1."
              }
            ]
          },
          {
            "id": "fil-religiao-6",
            "t": "Experiência religiosa e milagres",
            "d": "Se alguém parece perceber Deus, isso conta como evidência? E o argumento de Hume de que nenhum testemunho basta para estabelecer um milagre.",
            "onde": "Hume, Investigação sobre o entendimento humano, seção X; Mawson, caps. 10 e 11; Oxford, aula de Mawson 6; SEP, 'Religious Experience', seção 3; SEP, 'Miracles', seções 1.2 e 3.3",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2015), questão 3(a): que evidência deveria convencer você de que um milagre ocorreu?"
          },
          {
            "id": "fil-religiao-7",
            "t": "O problema do mal",
            "d": "A versão lógica diz que o mal e um Deus onipotente e perfeitamente bom são incompatíveis. A versão evidencial diz só que o mal, na quantidade e no tipo que vemos, torna Deus improvável.",
            "onde": "Hume, Diálogos, partes X e XI; Mawson, cap. 12; Oxford, aula de Mawson 7; SEP, 'The Problem of Evil', seções 1 a 3",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2012), questão 9: a existência do mal implica que não existe um ser onisciente, onibenevolente e onipotente? Se não, qual é o problema do mal?"
          },
          {
            "id": "fil-religiao-8",
            "t": "Defesas e teodiceias",
            "d": "A defesa do livre-arbítrio de Plantinga contra a versão lógica, a teodiceia da formação da alma de Hick e o argumento de que um mundo com leis naturais estáveis traz consigo o mal natural.",
            "onde": "SEP, 'The Problem of Evil', seções 4, 6 e 7; Mawson, cap. 12",
            "fazer": "Cambridge, Philosophy Tripos Part IA, Paper 1 (2015), questão 4: é possível conciliar a existência de Deus com o terremoto de Lisboa?"
          },
          {
            "id": "fil-religiao-9",
            "t": "Fé e razão",
            "d": "A aposta de Pascal, a regra de Clifford de que é sempre errado crer sem evidência suficiente e a resposta de William James, para quem certas escolhas reais podem ser decididas pela vontade.",
            "onde": "Pascal, Pensamentos, fragmento 233 (numeração de Brunschvicg; 418 na de Lafuma); Clifford, 'The Ethics of Belief', seção I; James, 'The Will to Believe', seções I a X; Oxford, aula de Mawson 8; SEP, 'Pascal's Wager', seções 4 e 5; SEP, 'The Ethics of Belief', seções 4 e 6",
            "fazer": "Pergunta de leitura: se a aposta de Pascal funcionar, ela justifica crer em Deus ou só agir como quem crê? James tem uma resposta melhor para essa diferença?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Ethics of Belief",
                "a": "W. K. Clifford",
                "ano": 1877,
                "url": "https://en.wikisource.org/wiki/The_Ethics_of_Belief",
                "nota": "O caso do armador que manda ao mar um navio sem verificar se ele aguenta a viagem."
              },
              {
                "tipo": "texto",
                "t": "The Will to Believe",
                "a": "William James",
                "ano": 1896,
                "url": "https://www.gutenberg.org/ebooks/26659",
                "nota": "A resposta direta a Clifford, primeiro ensaio do livro de mesmo nome."
              }
            ]
          },
          {
            "id": "fil-religiao-10",
            "t": "Religião e ciência",
            "d": "Conflito, independência, diálogo ou integração: os modelos da relação entre as duas, a ação divina num mundo regido por leis e o caso da evolução humana.",
            "onde": "SEP, 'Religion and Science', seções 1.3, 3.1 e 3.2",
            "fazer": "Pergunta de leitura: se toda explicação científica recorre a leis e causas naturais, resta lugar para Deus agir no mundo sem violar essas leis?"
          }
        ],
        "fontes": [
          {
            "t": "Belief in God: An Introduction to the Philosophy of Religion",
            "a": "T. J. Mawson",
            "tipo": "livro",
            "isbn": "9780199284955",
            "nota": "Oxford University Press, 2005. Do mesmo professor das aulas abaixo, que cobrem os mesmos temas."
          },
          {
            "t": "Philosophy of Religion",
            "a": "T. J. Mawson (Universidade de Oxford)",
            "tipo": "aulas",
            "livre": true,
            "url": "https://podcasts.ox.ac.uk/series/philosophy-religion",
            "nota": "Oito aulas em áudio de 2012, dadas para o paper 107 de Oxford."
          },
          {
            "t": "Diálogos sobre a religião natural",
            "a": "David Hume",
            "tipo": "texto",
            "livre": true,
            "url": "https://www.gutenberg.org/ebooks/4583",
            "pt": "Tradução de José Oscar de Almeida Marques (Martins Fontes)"
          },
          {
            "t": "The Miracle of Theism",
            "a": "J. L. Mackie",
            "tipo": "livro",
            "isbn": "9780198246824",
            "nota": "Clarendon Press, 1982. Leitura introdutória do paper 107 de Oxford, escrita do lado ateu."
          }
        ],
        "base": [
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://podcasts.ox.ac.uk/series/philosophy-religion",
          "https://media.podcasts.ox.ac.uk/philfac/philosophy-religion/2012-mt-philfac-mawson-0.pdf",
          "https://www.divinity.cam.ac.uk/sites/default/files/PART%20I%20Paper%20Descriptions%202026-27.pdf",
          "https://www.divinity.cam.ac.uk/sites/default/files/PART%20IIA%20Paper%20Descriptions%202026-27.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/1a-paper01-2010.pdf",
          "https://www.phil.cam.ac.uk/system/files/documents/1a-paper-01-2012.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/IAMetaphysics.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/part-ia-paper-1-final-2018.pdf",
          "https://openlibrary.org/isbn/9780199284955.json",
          "https://plato.stanford.edu/entries/ontological-arguments/",
          "https://plato.stanford.edu/entries/evil/",
          "https://plato.stanford.edu/entries/religion-science/"
        ]
      },
      {
        "id": "fil-matematica",
        "titulo": "Filosofia da matemática e da lógica",
        "resumo": "O que são os números e como os conhecemos: logicismo, formalismo e intuicionismo, os teoremas de Gödel, platonismo e estruturalismo.",
        "optativo": true,
        "passos": [
          {
            "id": "fil-matematica-1",
            "t": "Kant e Mill: de onde vem a certeza matemática",
            "d": "A matemática parece necessária e conhecida a priori, e mesmo assim se aplica ao mundo. Kant responde com os juízos sintéticos a priori, Mill com generalizações empíricas muito amplas.",
            "onde": "Shapiro, Thinking about Mathematics, cap. 4",
            "fazer": "Cambridge, Philosophy Tripos Part II, Paper 8 (2013), questão 4: em que sentido, se algum, a matemática é analítica?"
          },
          {
            "id": "fil-matematica-2",
            "t": "Frege: números como objetos lógicos",
            "d": "Contra Kant e Mill, a aritmética seria lógica mais definições. O princípio de Hume, o problema de Júlio César e a definição dos números por extensões de conceitos.",
            "onde": "Frege, Os fundamentos da aritmética, §§ 55 a 69; Shapiro, cap. 5 (seção sobre Frege); SEP, 'Logicism and Neologicism', seções 1.2.1 e 1.2.2",
            "fazer": "Cambridge, Philosophy Tripos Part II, Paper 8 (2015), questão 6: o problema de Júlio César é uma boa razão para rejeitar a fundamentação da aritmética no princípio de Hume?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Die Grundlagen der Arithmetik",
                "a": "Gottlob Frege",
                "ano": 1884,
                "url": "https://www.gutenberg.org/ebooks/48312",
                "nota": "O original alemão; o princípio de Hume está no § 63, e o problema de Júlio César, nos §§ 56 e 66."
              }
            ]
          },
          {
            "id": "fil-matematica-3",
            "t": "O paradoxo de Russell e a teoria dos tipos",
            "d": "A Lei Básica V de Frege leva a uma contradição. Russell tenta salvar o logicismo com a teoria dos tipos, ao preço de axiomas, como o do infinito e o da redutibilidade, difíceis de chamar de lógicos.",
            "onde": "Russell, Introdução à filosofia matemática, caps. 2, 13, 17 e 18; Shapiro, cap. 5 (seção sobre Russell); SEP, 'Logicism and Neologicism', seções 1.2.5 e 1.3.1; Hamkins, cap. 8 e aula 8",
            "fazer": "Cambridge, Philosophy Tripos Part II, Paper 8 (2015), questão 7: 'para derivar a aritmética da lógica, Russell precisou do axioma da redutibilidade, que não é uma lei lógica; logo, o projeto logicista fracassou'. Discuta."
          },
          {
            "id": "fil-matematica-4",
            "t": "Formalismo e o programa de Hilbert",
            "d": "A matemática como jogo de símbolos, ou como teoria ideal cuja consistência se prova por métodos finitários. A crítica de Frege ao formalismo de jogo e o ponto de vista finitário de Hilbert.",
            "onde": "Shapiro, cap. 6; SEP, 'Formalism in the Philosophy of Mathematics', seções 1 e 2; SEP, 'Hilbert's Program', seções 1 a 3",
            "fazer": "Pergunta de leitura: se os enunciados da matemática ideal não significam nada, por que os resultados derivados deles servem à física?",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Mathematical Problems",
                "a": "David Hilbert",
                "ano": 1900,
                "url": "https://www.gutenberg.org/ebooks/71655",
                "nota": "A lista de 23 problemas lida em Paris; o segundo pede uma prova de que os axiomas da aritmética são consistentes."
              }
            ]
          },
          {
            "id": "fil-matematica-5",
            "t": "Intuicionismo",
            "d": "Para Brouwer, a matemática é construção mental, e um enunciado só é verdadeiro se houver prova dele. Daí a recusa do terceiro excluído e a defesa do intuicionismo por Dummett a partir da teoria do significado.",
            "onde": "Shapiro, cap. 7; SEP, 'Intuitionism in the Philosophy of Mathematics', seções 1, 2, 3.1, 3.2 e 6.3; Hamkins, cap. 5 e aula 5",
            "fazer": "Cambridge, Philosophy Tripos Part II, Paper 8 (2023), questão 8: existe algum argumento persuasivo a favor do intuicionismo na matemática?"
          },
          {
            "id": "fil-matematica-6",
            "t": "Os teoremas de incompletude de Gödel",
            "d": "Nenhum sistema formal consistente que contenha a aritmética prova todas as verdades dela, nem a própria consistência. O que isso faz com o programa de Hilbert e com a tese de que a mente é uma máquina.",
            "onde": "Hamkins, cap. 7 e aula 7; SEP, 'Gödel's Incompleteness Theorems', seções 1, 2.4, 3 e 6; SEP, 'Hilbert's Program', seção 4",
            "fazer": "Cambridge, Philosophy Tripos Part II, Paper 7 (2013), questão 9: o que era o programa de Hilbert? Ele foi refutado pelo segundo teorema de incompletude de Gödel?"
          },
          {
            "id": "fil-matematica-7",
            "t": "Platonismo e o problema do acesso",
            "d": "Objetos matemáticos existiriam fora do espaço e do tempo, como Gödel defendia. O dilema de Benacerraf: como conheceríamos objetos com os quais não temos nenhum contato causal?",
            "onde": "Shapiro, cap. 8; SEP, 'Philosophy of Mathematics', seções 3.1 e 3.4; SEP, 'Platonism in the Philosophy of Mathematics', seções 1 e 3.1",
            "fazer": "Cambridge, Philosophy Tripos Part II, Paper 8 (2012), questão 10: 'só o conhecimento de fatos contingentes exige contato causal; logo, não há problema de acesso para o platonismo matemático'. Discuta."
          },
          {
            "id": "fil-matematica-8",
            "t": "Indispensabilidade e nominalismo",
            "d": "Quine e Putnam: se a melhor ciência quantifica sobre números, devemos crer neles. Field tenta reescrever a física sem números, e o ficcionalismo trata a matemática como uma ficção útil.",
            "onde": "Shapiro, caps. 8 e 9; SEP, 'Indispensability Arguments in the Philosophy of Mathematics', seções 1 e 4; SEP, 'Philosophy of Mathematics', seções 3.2, 4.3 e 4.5; Hamkins, cap. 2 e aula 2",
            "fazer": "Cambridge, Philosophy Tripos Part II, Paper 8 (2011), questão 8: Field conseguiu explicar o papel da matemática sem recorrer a objetos abstratos?"
          },
          {
            "id": "fil-matematica-9",
            "t": "Estruturalismo",
            "d": "Benacerraf mostra que os números não podem ser conjuntos determinados, já que reduções diferentes servem igualmente bem. A resposta estruturalista: a matemática estuda estruturas, e um número é só uma posição numa delas.",
            "onde": "Shapiro, cap. 10; SEP, 'Philosophy of Mathematics', seções 4.1 e 4.2; SEP, 'Structuralism in the Philosophy of Mathematics', seção 1; Hamkins, cap. 1 e aula 1",
            "fazer": "Cambridge, Philosophy Tripos Part II, Paper 8 (2018), questão 2: 'a matemática é o estudo de estruturas'. O que, se algo, isso explica?",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Nature and Meaning of Numbers (em Essays on the Theory of Numbers)",
                "a": "Richard Dedekind",
                "ano": 1888,
                "url": "https://www.gutenberg.org/ebooks/21016",
                "nota": "Nas seções VI e X, Dedekind define os naturais por um sistema simplesmente infinito e mostra que todos eles são isomorfos, ideia que o estruturalismo retoma."
              }
            ]
          },
          {
            "id": "fil-matematica-10",
            "t": "Neologicismo",
            "d": "Wright e Hale retomam Frege sem a Lei Básica V: o princípio de Hume e a lógica de segunda ordem bastam para derivar a aritmética, o chamado teorema de Frege. Resta saber se o princípio pode ser conhecido a priori.",
            "onde": "Shapiro, cap. 5 (seção sobre as posições contemporâneas); SEP, 'Logicism and Neologicism', seções 2 e 3; SEP, 'Frege's Theorem and Foundations for Arithmetic', seções 3 a 5",
            "fazer": "Cambridge, Philosophy Tripos Part II, Paper 8 (2017), questão 8: o princípio de Hume é uma via para o conhecimento a priori das verdades aritméticas?"
          }
        ],
        "fontes": [
          {
            "t": "Thinking about Mathematics: The Philosophy of Mathematics",
            "a": "Stewart Shapiro",
            "tipo": "livro",
            "isbn": "9780192893062",
            "nota": "Oxford University Press, 2000. Apresenta as escolas na ordem deste tópico."
          },
          {
            "t": "Lectures on the Philosophy of Mathematics",
            "a": "Joel David Hamkins",
            "tipo": "livro",
            "isbn": "9780262542234",
            "nota": "MIT Press, 2021. Leitura introdutória do paper 122 de Oxford."
          },
          {
            "t": "Lectures on the Philosophy of Mathematics (Oxford, 2020)",
            "a": "Joel David Hamkins",
            "tipo": "aulas",
            "livre": true,
            "url": "https://jdh.hamkins.org/lectures-on-the-philosophy-of-mathematics-oxford-mt20/",
            "nota": "Oito aulas gravadas para o paper 122, uma por capítulo do livro."
          },
          {
            "t": "Introdução à filosofia matemática",
            "a": "Bertrand Russell",
            "tipo": "livro",
            "livre": true,
            "url": "https://www.gutenberg.org/ebooks/41654",
            "pt": "Zahar"
          }
        ],
        "base": [
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://philosophy.site.ox.ac.uk/course-descriptions-first-public-examination-fpe",
          "https://jdh.hamkins.org/lectures-on-the-philosophy-of-mathematics-oxford-mt20/",
          "https://www.phil.cam.ac.uk/files/gtc_2025-26_-_final_2025_07.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/ii-paper-08-2011.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/ii-paper-08-2012.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/ii-paper-08-2013.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/PartIIPaper8PhilLogicaftersetting.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/part-ii-paper-8-phil-logic-final-2017.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/part-ii-paper-8-final-2018.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/copy_of_pht2_paper_8_philosophical_logic_final_1.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/ii-paper-07-2013.pdf",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0358",
          "https://plato.stanford.edu/entries/philosophy-mathematics/",
          "https://plato.stanford.edu/entries/logicism/"
        ]
      },
      {
        "id": "fil-politicacont",
        "titulo": "Filosofia política contemporânea",
        "resumo": "O debate depois de Rawls: libertarismo, igualitarismo, liberalismo político, comunitarismo, republicanismo, Habermas, democracia deliberativa e reconhecimento.",
        "optativo": true,
        "passos": [
          {
            "id": "fil-politicacont-1",
            "t": "Rawls contra o utilitarismo",
            "d": "A justiça é a primeira virtude das instituições, e o utilitarismo falha por não levar a sério a distinção entre as pessoas. Por que, na posição original, as partes rejeitariam a utilidade média e escolheriam os dois princípios.",
            "onde": "Rawls, Uma teoria da justiça, §§ 1, 5, 6 e 26 a 29; SEP, 'Original Position', seção 6; Kymlicka, Filosofia política contemporânea, capítulos sobre utilitarismo e igualdade liberal; Harvard Justice, aulas 14 a 16",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 7 (2009), questão 5(a): quais são os dois princípios de justiça de Rawls? Os argumentos dele a favor deles convencem?"
          },
          {
            "id": "fil-politicacont-2",
            "t": "Nozick: direitos e titularidade",
            "d": "Direitos funcionam como restrições laterais: ninguém pode ser usado como meio para o bem dos outros. Uma distribuição é justa se nasceu de aquisições e transferências justas, e tributar a renda do trabalho seria como impor trabalho forçado.",
            "onde": "Nozick, Anarquia, Estado e utopia, cap. 3 e cap. 7, seção I; SEP, 'Robert Nozick's Political Philosophy', seções 2.3 e 4; Kymlicka, capítulo sobre libertarismo; Harvard Justice, aulas 5 e 6",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 7 (2009), questão 6: avalie criticamente a tese de Nozick de que a tributação está no mesmo plano que o trabalho forçado."
          },
          {
            "id": "fil-politicacont-3",
            "t": "Igualdade de quê?",
            "d": "Bem-estar, recursos ou capacidades: o que o igualitário quer igualar. O igualitarismo da sorte separa escolhas de circunstâncias, e a crítica relacional responde que a igualdade é um modo de as pessoas se relacionarem, não um padrão de distribuição.",
            "onde": "SEP, 'Equality', seções 3.4 a 3.8 e 4; SEP, 'Egalitarianism', seções 3 e 4; lista de Theory of Politics (Oxford, paper 114), semana II",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 7 (2017), questão 4: a igualdade é algo mais do que a distribuição de recursos?",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Equality of What?",
                "a": "Amartya Sen",
                "ano": 1979,
                "url": "https://tannerlectures.org/lectures/equality-of-what/",
                "nota": "Tanner Lecture em Stanford que critica o utilitarismo e os bens primários de Rawls e propõe igualar capacidades."
              }
            ]
          },
          {
            "id": "fil-politicacont-4",
            "t": "Liberalismo político",
            "d": "Numa sociedade com doutrinas religiosas e morais incompatíveis, a justiça precisa ser política e não metafísica: um consenso sobreposto, e o dever de justificar o poder coercitivo com razões públicas.",
            "onde": "Rawls, Justice as Fairness: A Restatement, partes I e V; SEP, 'John Rawls', seções 3.1 a 3.6; SEP, 'Liberalism', seção 3.1",
            "fazer": "Lista de Theory of Politics (Oxford, paper 114), semana V: a filosofia política liberal consegue levar em conta que pessoas diferentes têm visões diferentes e incompatíveis sobre o bem e o justo?"
          },
          {
            "id": "fil-politicacont-5",
            "t": "Comunitarismo",
            "d": "Sandel, MacIntyre, Taylor e Walzer criticam o eu desimpedido do liberalismo: as pessoas se constituem em comunidades, e o justo não se separa de uma concepção do bem.",
            "onde": "Kymlicka, capítulo sobre comunitarismo; SEP, 'Communitarianism', seções 1 a 3; Harvard Justice, aulas 21 a 24",
            "fazer": "Pergunta de leitura: a neutralidade do liberalismo político diante das concepções de bem responde à crítica de Sandel ou a confirma?"
          },
          {
            "id": "fil-politicacont-6",
            "t": "Republicanismo",
            "d": "Liberdade como não dominação: o escravo de um senhor benevolente não sofre interferência e mesmo assim não é livre. Pettit e a democracia contestatória.",
            "onde": "Pettit, Republicanism, cap. 2; SEP, 'Republicanism', seções 1 e 4; USP, FLF0518 (Ética e Filosofia Política VI), parte 2",
            "fazer": "Lista de Theory of Politics (Oxford, paper 114), semana VII: em que republicanismo e liberalismo diferem? O primeiro resolve os problemas do segundo?"
          },
          {
            "id": "fil-politicacont-7",
            "t": "Habermas: discurso, direito e democracia",
            "d": "Uma norma é válida se todos os afetados puderem concordar com ela num discurso racional. No direito, autonomia privada e autonomia pública nascem juntas, e a legitimidade vem de procedimentos que institucionalizam a deliberação.",
            "onde": "SEP, 'Jürgen Habermas', seções 3.1 a 3.3 e 4.1 a 4.4; Habermas, Facticidade e validade, capítulos sobre o sistema dos direitos e sobre a política deliberativa; Habermas, 'Três modelos normativos de democracia'",
            "fazer": "Pergunta de leitura: em 'Três modelos normativos de democracia', o que a política deliberativa toma do modelo liberal e o que toma do republicano?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Três modelos normativos de democracia",
                "a": "Jürgen Habermas",
                "ano": 1995,
                "url": "https://www.scielo.br/j/ln/a/tcSTz3QGHghmfzbvL6m6wcK/?lang=pt",
                "nota": "Em português na revista Lua Nova; compara o modelo liberal, o republicano e o deliberativo em poucas páginas."
              }
            ]
          },
          {
            "id": "fil-politicacont-8",
            "t": "Democracia deliberativa",
            "d": "A democracia não se reduz a somar preferências: decisões legítimas são as que resultariam de uma troca pública de razões entre iguais. As objeções de que o ideal é utópico ou deixa de fora quem não fala a língua da argumentação.",
            "onde": "Joshua Cohen, 'Deliberation and Democratic Legitimacy' (1989); Iris Marion Young, Inclusion and Democracy, cap. 1; SEP, 'Democracy', seções 2.1.1.2 e 2.2.2; lista de Theory of Politics (Oxford, paper 114), semana III",
            "fazer": "Cambridge, Philosophy Tripos Part IB, Paper 7 (2017), questão 2: as concepções deliberativas de democracia são utópicas a ponto de merecerem objeção?"
          },
          {
            "id": "fil-politicacont-9",
            "t": "Reconhecimento: Taylor e Honneth",
            "d": "Taylor: a identidade se forma no diálogo, e o reconhecimento negado ou distorcido pode ser uma forma de opressão. Honneth retoma Hegel e distingue três esferas de reconhecimento, amor, direito e solidariedade, cuja violação move os conflitos sociais.",
            "onde": "Taylor, 'A política do reconhecimento' (em Argumentos filosóficos); Honneth, Luta por reconhecimento, parte II ('Atualização sistemática: a estrutura das relações sociais de reconhecimento'); SEP, 'Recognition', seções 1 e 2",
            "fazer": "Pergunta de leitura: por que, para Honneth, é a experiência de desrespeito, e não o interesse, que move os conflitos sociais?",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Reification: A Recognition-Theoretical View",
                "a": "Axel Honneth",
                "ano": 2005,
                "url": "https://tannerlectures.org/lectures/reification-a-recognition-theoretical-view/",
                "nota": "Tanner Lectures em Berkeley em que Honneth relê a reificação como esquecimento do reconhecimento."
              }
            ]
          },
          {
            "id": "fil-politicacont-10",
            "t": "Redistribuição ou reconhecimento",
            "d": "Fraser separa injustiças econômicas de injustiças de status e propõe a paridade de participação como critério comum. Honneth responde que a própria distribuição depende de padrões de reconhecimento. E a pergunta de se o liberalismo dá conta da opressão.",
            "onde": "Fraser e Honneth, Redistribution or Recognition? A Political-Philosophical Exchange (2003); SEP, 'Recognition', seção 3; lista de Theory of Politics (Oxford, paper 114), semana VI",
            "fazer": "Lista de Theory of Politics (Oxford, paper 114), semana VI: o que é opressão? Uma teoria liberal da justiça social consegue tratá-la adequadamente?",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Social Justice in the Age of Identity Politics: Redistribution, Recognition, and Participation",
                "a": "Nancy Fraser",
                "ano": 1996,
                "url": "https://tannerlectures.org/lectures/social-justice-in-the-age-of-identity-politics-redistribution-recognition-and-participation/",
                "nota": "Tanner Lectures em Stanford com a primeira versão do modelo de paridade de participação."
              }
            ]
          }
        ],
        "fontes": [
          {
            "t": "Contemporary Political Philosophy: An Introduction",
            "a": "Will Kymlicka",
            "tipo": "livro",
            "isbn": "9780198782742",
            "pt": "Filosofia política contemporânea (Martins Fontes, 2006)",
            "nota": "2ª ed. Um capítulo por corrente: utilitarismo, igualdade liberal, libertarismo, comunitarismo e outras."
          },
          {
            "t": "Justice",
            "a": "Michael Sandel (Harvard)",
            "tipo": "aulas",
            "livre": true,
            "url": "https://justiceharvard.org/justicecourse/",
            "nota": "24 aulas gravadas. Libertarismo nas aulas 5 e 6, Rawls de 14 a 16, comunidade e neutralidade de 21 a 24."
          },
          {
            "t": "Justice as Fairness: A Restatement",
            "a": "John Rawls",
            "tipo": "livro",
            "isbn": "9780674005112",
            "nota": "Harvard, 2001. A lista de Oxford indica as partes I e V."
          },
          {
            "t": "Luta por reconhecimento",
            "a": "Axel Honneth",
            "tipo": "livro",
            "pt": "Tradução de Luiz Repa (Editora 34, 2003)",
            "nota": "Na bibliografia da Unicamp (HF700)."
          }
        ],
        "base": [
          "http://users.ox.ac.uk/~lady2916/readinglists/theoryofpolitics.html",
          "https://philosophy.site.ox.ac.uk/course-descriptions-finals",
          "https://justiceharvard.org/justicecourse/",
          "https://www.phil.cam.ac.uk/system/files/documents/1b-paper-07-2009.pdf",
          "https://www.phil.cam.ac.uk/sites/default/files/part-ib-paper-7-political-philosophy-final-2017.pdf",
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLF0518",
          "https://filosofia.fflch.usp.br/sites/filosofia.fflch.usp.br/files/posgraduacao/ementas/2023-2/2023_2_FLF5316.pdf",
          "https://filosofia.fflch.usp.br/sites/filosofia.fflch.usp.br/files/posgraduacao/ementas/2023-1/2023_1_FLF5304.pdf",
          "https://www.ifch.unicamp.br/pf-ifch/ementa/2025-02/hf700j.pdf",
          "https://plato.stanford.edu/entries/rawls/",
          "https://plato.stanford.edu/entries/nozick-political/",
          "https://plato.stanford.edu/entries/communitarianism/",
          "https://plato.stanford.edu/entries/habermas/",
          "https://plato.stanford.edu/entries/recognition/"
        ]
      }
    ]
  },
  {
    "id": "hist",
    "nome": "História",
    "resumo": "Do método e da crítica de fontes ao Brasil de hoje, com África, América e história indígena no núcleo.",
    "consultados": "USP (FFLCH), Unicamp (IFCH), Oxford, Cambridge, Harvard, Yale e Berkeley. MIT OpenCourseWare para os programas aula a aula.",
    "topicos": [
      {
        "id": "hist-intro",
        "titulo": "Introdução ao estudo da história",
        "resumo": "O que o historiador faz, como se critica uma fonte e como se monta uma pesquisa pequena.",
        "fontes": [
          {
            "t": "Apologia da história, ou O ofício de historiador",
            "a": "Marc Bloch",
            "tipo": "livro",
            "isbn": "9788571106093",
            "nota": "Zahar, trad. André Telles. Leitura obrigatória da primeira aula na USP."
          },
          {
            "t": "Doze lições sobre a história",
            "a": "Antoine Prost",
            "tipo": "livro",
            "isbn": "9788575263488",
            "nota": "Autêntica. Curso da Sorbonne sobre fatos, perguntas, tempo, conceitos e causas."
          },
          {
            "t": "História e memória",
            "a": "Jacques Le Goff",
            "tipo": "livro",
            "isbn": "9788526810082",
            "nota": "Editora da Unicamp. Usado aqui o capítulo 'Documento/monumento'."
          },
          {
            "t": "Mitos, emblemas, sinais",
            "a": "Carlo Ginzburg",
            "tipo": "livro",
            "isbn": "9788571640382",
            "nota": "Companhia das Letras, trad. Federico Carotti. Contém o ensaio 'Sinais: raízes de um paradigma indiciário'."
          },
          {
            "t": "Silenciando o passado",
            "a": "Michel-Rolph Trouillot",
            "tipo": "livro",
            "isbn": "9786556911472",
            "nota": "Cobogó, trad. Sebastião Nascimento. O caso central é a Revolução Haitiana."
          },
          {
            "t": "Fontes históricas",
            "a": "Carla Bassanezi Pinsky (org.)",
            "tipo": "livro",
            "isbn": "9788572442978",
            "nota": "Contexto. Cada capítulo trata de um tipo de fonte: arquivos, imprensa, relatos orais, audiovisual."
          },
          {
            "t": "Programming Historian em português",
            "a": "Vários autores",
            "tipo": "texto",
            "url": "https://programminghistorian.org/pt/",
            "livre": true,
            "nota": "Lições revisadas por pares sobre ferramentas digitais para pesquisa histórica."
          }
        ],
        "passos": [
          {
            "id": "hist-intro-1",
            "t": "O que é a história",
            "d": "A palavra designa o passado, o conhecimento sobre ele e a disciplina que o estuda. Bloch a define como a ciência dos homens no tempo e parte daí para discutir para que ela serve.",
            "onde": "Bloch, Introdução e cap. 1, 'A história, os homens e o tempo'",
            "fazer": "Escolha um acontecimento da sua cidade e escreva uma página separando o que aconteceu, o que se sabe e como se sabe.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A identidade do historiador",
                "a": "Francisco Falcon",
                "ano": 1996,
                "url": "https://periodicos.fgv.br/reh/article/view/2014",
                "nota": "Discute o que distingue o historiador de outros que falam do passado."
              }
            ]
          },
          {
            "id": "hist-intro-2",
            "t": "O ofício e a profissão",
            "d": "A história virou disciplina universitária no século XIX, com seminário, arquivo e revista. O lugar de onde se escreve condiciona as perguntas que se fazem.",
            "onde": "Prost, caps. 1 e 2 (a história na sociedade francesa; 'A profissão de historiador')",
            "fazer": "Pegue um artigo da Revista de História da USP e identifique o problema, as fontes, o debate com outros autores e as notas de rodapé que sustentam a tese.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Task of the Historian",
                "a": "Gabrielle Spiegel",
                "ano": 2009,
                "url": "https://doi.org/10.1086/ahr.114.1.1",
                "nota": "Discurso presidencial na American Historical Association sobre o que mudou no ofício depois da virada linguística."
              }
            ]
          },
          {
            "id": "hist-intro-3",
            "t": "O que é uma fonte",
            "d": "Qualquer vestígio pode virar fonte quando alguém lhe faz uma pergunta. Le Goff acrescenta que todo documento é também monumento: foi produzido e conservado por quem tinha poder para isso.",
            "onde": "Le Goff, 'Documento/monumento'; Prost, cap. 4, sobre as questões do historiador",
            "fazer": "Liste dez vestígios que você deixou na última semana e diga o que um historiador do futuro poderia e não poderia concluir de cada um.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Fontes históricas: uma introdução à sua definição, à sua função no trabalho do historiador, e à sua variedade de tipos",
                "a": "José D’Assunção Barros",
                "ano": 2020,
                "url": "https://periodicos.ufs.br/tempo/article/view/15006",
                "nota": "Classifica os tipos de fonte e o que cada um permite perguntar."
              }
            ]
          },
          {
            "id": "hist-intro-4",
            "t": "Crítica das fontes",
            "d": "Quem escreveu, quando, para quem e com que interesse. A crítica externa testa a autenticidade, a interna testa o que o documento pode de fato provar.",
            "onde": "Bloch, cap. 3, 'A crítica'; Prost, cap. 3, 'Os fatos e a crítica histórica'",
            "fazer": "Leia a Doação de Constantino no Medieval Sourcebook e anote o que parece fora de lugar para um texto do século IV. Depois compare com os argumentos de Lorenzo Valla.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Donation of Constantine",
                "a": "Internet Medieval Sourcebook (Fordham)",
                "url": "https://sourcebooks.fordham.edu/source/donatconst.asp",
                "nota": "O documento falso, em tradução inglesa."
              },
              {
                "tipo": "texto",
                "t": "Discourse on the Forgery of the Alleged Donation of Constantine",
                "a": "Lorenzo Valla, ed. Christopher Coleman (Hanover)",
                "ano": 1440,
                "url": "https://history.hanover.edu/texts/vallaintro.html",
                "nota": "Introdução da edição de 1922 ao tratado que demonstrou a fraude por critérios de língua e de contexto."
              }
            ]
          },
          {
            "id": "hist-intro-5",
            "t": "Indícios e casos pequenos",
            "d": "Detalhes marginais podem revelar o que o documento não quis dizer. Ginzburg compara o historiador ao médico e ao detetive e defende um conhecimento por sinais.",
            "onde": "Ginzburg, 'Sinais: raízes de um paradigma indiciário'",
            "fazer": "Pegue uma fotografia antiga de família ou de um acervo público e descreva só detalhes secundários: roupa, objetos, postura, fundo. Formule três hipóteses e diga que outra fonte testaria cada uma."
          },
          {
            "id": "hist-intro-6",
            "t": "Arquivos e silêncios",
            "d": "O arquivo guarda o que instituições decidiram guardar. Trouillot mostra quatro momentos em que o silêncio entra na história: na criação da fonte, na montagem do arquivo, na narrativa e no significado dado depois.",
            "onde": "Trouillot, cap. 1, 'O poder na estória'; Pinsky, capítulo de Carlos Bacellar sobre arquivos",
            "fazer": "Procure no site de um arquivo público o fundo de uma instituição que você conhece. Anote quem produziu os documentos e que pessoas só aparecem neles descritas por outros.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Vênus em dois atos",
                "a": "Saidiya Hartman, trad. Fernanda Silva e Sousa e Marcelo R. S. Ribeiro",
                "ano": 2020,
                "url": "https://doi.org/10.29146/eco-pos.v23i3.27640",
                "nota": "O que fazer quando o arquivo da escravidão registra uma pessoa apenas no momento da violência."
              },
              {
                "tipo": "artigo",
                "t": "Os arquivos e a pesquisa histórica",
                "a": "Ana Maria de Almeida Camargo",
                "ano": 2023,
                "url": "https://revista.uemg.br/historiaspublicas/article/view/8291",
                "nota": "Uma arquivista explica por que o contexto de produção importa tanto quanto o conteúdo."
              }
            ]
          },
          {
            "id": "hist-intro-7",
            "t": "Tempo e periodização",
            "d": "Cortar o tempo em períodos é uma escolha com consequências. Braudel distingue o acontecimento, a conjuntura e a longa duração. Le Goff pergunta se a divisão entre Idade Média e Renascimento se sustenta.",
            "onde": "Braudel, 'História e ciências sociais: a longa duração'; Prost, cap. 5, sobre o tempo da história",
            "fazer": "Faça três cronologias do Brasil no século XX: uma política, uma demográfica e uma das tecnologias domésticas. Compare onde caem os cortes de cada uma.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "História e ciências sociais: a longa duração",
                "a": "Fernand Braudel",
                "ano": 1965,
                "url": "https://doi.org/10.11606/issn.2316-9141.rh.1965.123422",
                "nota": "A tradução publicada na Revista de História da USP."
              }
            ]
          },
          {
            "id": "hist-intro-8",
            "t": "Explicar e atribuir causas",
            "d": "O historiador explica comparando o que houve com o que poderia ter havido. Nem toda condição é causa, e as causas têm pesos e durações diferentes.",
            "onde": "Prost, caps. 7 e 8 (a história como compreensão; imaginação e imputação causal)",
            "fazer": "Liste dez causas da independência do Brasil, separe condições, causas próximas e acidentes, e diga qual delas você retiraria para testar se o resultado mudaria."
          },
          {
            "id": "hist-intro-9",
            "t": "Memória e história oral",
            "d": "O relato oral informa sobre o que aconteceu e também sobre o que o narrador fez do acontecido. Esquecimentos e erros são dados a analisar.",
            "onde": "Portelli, 'O que faz a história oral diferente'; Pinsky, capítulo de Verena Alberti",
            "fazer": "Entreviste uma pessoa com mais de sessenta anos por quarenta minutos sobre um acontecimento público que ela viveu. Transcreva um trecho e compare com um jornal da época.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "O que faz a história oral diferente",
                "a": "Alessandro Portelli",
                "ano": 1997,
                "url": "https://revistas.pucsp.br/index.php/revph/article/view/11233",
                "nota": "Por que a subjetividade do narrador é parte da fonte."
              },
              {
                "tipo": "artigo",
                "t": "Memória, esquecimento, silêncio",
                "a": "Michael Pollak",
                "ano": 1989,
                "url": "https://periodicos.fgv.br/reh/article/view/2278",
                "nota": "Memórias que ficaram fora da versão oficial e as condições em que voltam."
              }
            ]
          },
          {
            "id": "hist-intro-10",
            "t": "Uma pesquisa pequena, do começo ao fim",
            "d": "Busca por palavra em jornais digitalizados acha muito e esconde muito. Uma boa pesquisa declara onde procurou, o que o reconhecimento de texto perde e o que ficou de fora.",
            "onde": "Rosenzweig, 'Scarcity or Abundance?'; Programming Historian, lições em português",
            "fazer": "Escolha um acontecimento, procure-o em dois jornais da Hemeroteca Digital Brasileira e escreva quatro páginas com pergunta, fontes, crítica das fontes e conclusão.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Hemeroteca Digital Brasileira",
                "a": "Biblioteca Nacional",
                "url": "https://memoria.bn.gov.br/hdb/",
                "nota": "Jornais e revistas brasileiros digitalizados, com busca por texto."
              },
              {
                "tipo": "artigo",
                "t": "História digital: reflexões a partir da Hemeroteca Digital Brasileira e do uso de CAQDAS na reelaboração da pesquisa histórica",
                "a": "Eric Brasil e Leonardo Nascimento",
                "ano": 2020,
                "url": "https://doi.org/10.1590/S2178-14942020000100011",
                "nota": "Os limites da busca por palavra-chave na Hemeroteca."
              },
              {
                "tipo": "artigo",
                "t": "Scarcity or Abundance? Preserving the Past in a Digital Era",
                "a": "Roy Rosenzweig",
                "ano": 2003,
                "url": "https://rrchnm.org/essays/scarcity-or-abundance-preserving-the-past-in-a-digital-era/",
                "nota": "O que muda quando o problema do historiador passa a ser o excesso de fontes."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0111",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Programa%20de%20Metodologia.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Programa%20FLH0111%202026.1_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/FLH0545%20Arquivo%20e%20Memo%CC%81ria.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://www.history.ox.ac.uk/historical-methods",
          "https://ocw.mit.edu/courses/21h-390-theories-and-methods-in-the-study-of-history-fall-2022/",
          "https://www.comares.com/media/comares/files/toc-74803.pdf"
        ]
      },
      {
        "id": "hist-antiga",
        "titulo": "História antiga",
        "resumo": "Das primeiras cidades da Mesopotâmia ao Império Romano, com Egito, fenícios e gregos no mesmo mapa.",
        "fontes": [
          {
            "t": "História antiga",
            "a": "Norberto Luiz Guarinello",
            "tipo": "livro",
            "isbn": "9788572447942",
            "nota": "Contexto. O autor ensinou na USP e organiza a Antiguidade pelos processos de integração do Mediterrâneo."
          },
          {
            "t": "Antigo Oriente: história, sociedade e economia",
            "a": "Mario Liverani",
            "tipo": "livro",
            "isbn": "9788531415685",
            "nota": "Edusp, trad. Ivan Esperança Rocha. Manual de referência para Mesopotâmia, Síria, Anatólia e Levante."
          },
          {
            "t": "SPQR: uma história da Roma antiga",
            "a": "Mary Beard",
            "tipo": "livro",
            "isbn": "9786555352160",
            "nota": "Crítica, 2ª edição. Doze capítulos, de Rômulo a Caracala."
          },
          {
            "t": "World History, Volume 1: to 1500",
            "a": "OpenStax",
            "tipo": "livro",
            "isbn": "9781711471419",
            "url": "https://openstax.org/details/books/world-history-volume-1",
            "livre": true,
            "nota": "Manual aberto da Rice University, com mapas e fontes comentadas."
          },
          {
            "t": "CLCV 205: Introduction to Ancient Greek History",
            "a": "Donald Kagan (Yale)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/classics/clcv-205",
            "livre": true,
            "nota": "24 aulas, da Idade do Bronze a Filipe II."
          },
          {
            "t": "História da Guerra do Peloponeso",
            "a": "Tucídides",
            "tipo": "livro",
            "pt": "Madamu, ISBN 9786586224252",
            "url": "https://classics.mit.edu/Thucydides/pelopwar.html",
            "livre": true,
            "nota": "O link leva à tradução inglesa de Richard Crawley."
          }
        ],
        "passos": [
          {
            "id": "hist-antiga-1",
            "t": "Por que existe uma \"História Antiga\"",
            "d": "O período foi montado na Europa moderna, que escolheu Grécia e Roma como antepassados. Guarinello propõe outra unidade: os processos que foram ligando as sociedades do Mediterrâneo.",
            "onde": "Guarinello, 'História Antiga e memória social', 'A história da História Antiga' e 'O Mediterrâneo e os processos de integração'",
            "fazer": "Abra dois livros didáticos, ou dois sites escolares, e anote quantas páginas cada um dá a Egito, Mesopotâmia, Grécia e Roma. Escreva um parágrafo sobre o que essa divisão supõe."
          },
          {
            "id": "hist-antiga-2",
            "t": "Cidades, escrita e Estado na Mesopotâmia",
            "d": "No fim do IV milênio a.C., em Uruk, aparecem juntos cidade, templo, especialização do trabalho e escrita. Os primeiros textos são registros de entrada e saída de bens.",
            "onde": "Liverani, cap. IV, 'A Revolução Urbana', e cap. V, 'Difusão e crises da primeira urbanização'; OpenStax, seção 3.2",
            "fazer": "Desenhe um mapa com Uruk, o Tigre, o Eufrates e os lugares de onde vinham madeira, cobre e pedra. Explique por que uma planície sem esses recursos precisou de administração."
          },
          {
            "id": "hist-antiga-3",
            "t": "Rei, justiça e sociedade na Babilônia",
            "d": "As leis de Hamurábi distinguem homem livre, dependente e escravo até no valor de um olho. Discute-se se eram aplicadas como código ou se celebravam o rei como juiz justo.",
            "onde": "Liverani, cap. XIV, 'Hamurábi da Babilônia'; OpenStax, seção 4.1",
            "fazer": "Leia as leis 195 a 214 e monte uma tabela com a ofensa, a condição da vítima e a pena. O que a tabela informa sobre hierarquia social?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Code of Hammurabi",
                "a": "Avalon Project (Yale), trad. L. W. King",
                "url": "https://avalon.law.yale.edu/ancient/hamcode.asp",
                "nota": "Texto completo, com prólogo e epílogo."
              },
              {
                "tipo": "artigo",
                "t": "Decreto do rei: por uma nova interpretação da ingerência do palácio na economia babilônica antiga",
                "a": "Marcelo Rede",
                "ano": 2006,
                "url": "https://doi.org/10.11606/issn.2316-9141.v0i155p283-326",
                "nota": "O que os decretos de perdão de dívidas revelam sobre o poder do palácio."
              }
            ]
          },
          {
            "id": "hist-antiga-4",
            "t": "Egito e o sistema do Bronze Tardio",
            "d": "Entre 1500 e 1200 a.C., Egito, hititas, Babilônia e Mitani trocaram cartas, presentes e noivas. Por volta de 1200 a.C. esse sistema ruiu, e as causas continuam em debate.",
            "onde": "OpenStax, seções 3.3 e 4.2; Liverani, cap. XVI, 'Tecnologia e ideologia do Bronze Tardio', e cap. XXII, 'Crise e reestruturação'",
            "fazer": "Liverani separa fatores internos da crise e migrações de povos. Faça um quadro com as duas explicações, a evidência de cada uma e o que cada uma deixa sem resposta."
          },
          {
            "id": "hist-antiga-5",
            "t": "Fenícios e navegações",
            "d": "A partir do Levante, cidades fenícias fundaram portos até a Península Ibérica. Cartago nasceu dessa rede e virou potência própria.",
            "onde": "Liverani, cap. XXIV, 'Os fenícios'; Guarinello, 'Navegações'; OpenStax, seção 6.1",
            "fazer": "Ponha num mapa Tiro, Cartago, Gadir, Mozia e as principais fundações gregas do Ocidente. Onde as duas redes se encostam?",
            "comp": [
              {
                "tipo": "aula",
                "t": "Introdução à História da Grécia Antiga",
                "a": "Donald Kagan (Yale), legendas da Univesp",
                "url": "https://www.youtube.com/playlist?list=PL43A07E8A4D9A36E7",
                "nota": "O curso de Yale legendado em português; as aulas 6 e 7 tratam da colonização grega."
              }
            ]
          },
          {
            "id": "hist-antiga-6",
            "t": "A formação da pólis",
            "d": "Entre os séculos VIII e VI a.C. surgem comunidades de cidadãos com território, culto e assembleia. Hoplitas, tiranos e legisladores disputam quem conta como cidadão.",
            "onde": "CLCV 205, aulas 4 a 9; Guarinello, 'Cidades-Estados'",
            "fazer": "Compare Esparta e Atenas no século VI a.C. em quatro pontos: quem é cidadão, quem trabalha a terra, quem decide a guerra e como se educa um jovem.",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 4: The Rise of the Polis",
                "a": "Donald Kagan (Yale)",
                "url": "https://oyc.yale.edu/classics/clcv-205/lecture-4",
                "nota": "Primeira das duas aulas sobre a origem da cidade grega e o papel do agricultor-soldado."
              }
            ]
          },
          {
            "id": "hist-antiga-7",
            "t": "Atenas: democracia e império",
            "d": "A mesma cidade que pagava cidadãos pobres para participar cobrava tributo dos aliados e excluía mulheres, metecos e escravos. Finley e outros discutem quanto uma coisa dependia da outra.",
            "onde": "CLCV 205, aulas 13 a 16; Tucídides, livro II (oração fúnebre) e livro V (conferência de Melos)",
            "fazer": "Leia a oração fúnebre de Péricles e o diálogo de Melos. Em uma página, responda: os dois textos descrevem a mesma cidade?",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Melian Conference",
                "a": "Tucídides, livro V, trad. Richard Crawley",
                "url": "https://classics.mit.edu/Thucydides/pelopwar.5.fifth.html",
                "nota": "Está no capítulo XVII da divisão de Crawley, no fim da página."
              }
            ]
          },
          {
            "id": "hist-antiga-8",
            "t": "Alexandre e o mundo helenístico",
            "d": "As conquistas macedônias juntaram cortes gregas, templos babilônicos e administração egípcia. A ideia de uma helenização de mão única foi revista.",
            "onde": "Guarinello, 'Hegemonias'; OpenStax, seções 4.3 e 6.3; CLCV 205, aulas 23 e 24",
            "fazer": "Escolha Alexandria ou Selêucia e liste o que na cidade era grego, o que era local e o que era novo. Use pelo menos uma moeda, inscrição ou edifício como evidência."
          },
          {
            "id": "hist-antiga-9",
            "t": "Roma: expansão e crise da República",
            "d": "A conquista da Itália e do Mediterrâneo trouxe riqueza, escravos e exércitos leais a generais. De Tibério Graco a César, a política passou a se resolver pela violência.",
            "onde": "Beard, cap. 5, 'A Wider World', e cap. 6, 'New Politics'; OpenStax, seção 6.4",
            "fazer": "Leia a Vida de Tibério Graco, de Plutarco. Separe o que ele narra, o que julga e de quem diz ter tirado a informação.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Tiberius Gracchus",
                "a": "Plutarco, trad. John Dryden",
                "url": "https://classics.mit.edu/Plutarch/tiberius.html",
                "nota": "Escrito mais de dois séculos depois dos fatos."
              },
              {
                "tipo": "artigo",
                "t": "Os Pláucios, a emancipação da plebe e a expansão romana",
                "a": "José Ernesto Knust",
                "ano": 2019,
                "url": "https://doi.org/10.5007/2175-7976.2019v26n42p234",
                "nota": "Liga as lutas internas da República à conquista da Itália."
              }
            ]
          },
          {
            "id": "hist-antiga-10",
            "t": "O Império visto de dentro e de fora",
            "d": "Augusto concentrou poderes e disse ter restaurado a República. O Império durou por acordos com elites locais, e a palavra romanização esconde trocas desiguais e resistências.",
            "onde": "Beard, cap. 9, 'The Transformations of Augustus', e cap. 12, 'Rome Outside Rome'; OpenStax, seções 6.5, 7.3 e 7.5",
            "fazer": "Leia os Feitos do Divino Augusto e marque toda frase em que ele diz ter recusado um poder. Compare com o que Beard conta no capítulo 9.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Deeds of the Divine Augustus",
                "a": "Augusto, trad. Thomas Bushnell",
                "ano": 14,
                "url": "https://classics.mit.edu/Augustus/deeds.html",
                "nota": "O relato que Augusto mandou gravar em bronze."
              },
              {
                "tipo": "artigo",
                "t": "“A economia antiga é um campo de batalha”: história social de uma controvérsia erudita",
                "a": "Miguel Palmeira",
                "ano": 2018,
                "url": "https://doi.org/10.5007/2175-7984.2018v17n38p340",
                "nota": "Primitivistas contra modernistas: havia ou não uma economia de mercado na Antiguidade?"
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0105",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0105Hist.AntigaNovoCurric20252JulioOliveira_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/FLH0105-20252HA-NOVOCURRICULO-PROGRAMA-REDE_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Histo%CC%81ria%20Antiga_2025.2_Rafael%20Scopacasa_0.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://oyc.yale.edu/classics/clcv-205",
          "https://ocw.mit.edu/courses/21h-132-the-ancient-world-rome-spring-2017/",
          "https://www.edusp.com.br/wp-content/uploads/2018/02/sumario_antigo-oriente.pdf",
          "https://cdn.waterstones.com/special/pdf/9781846683800.pdf"
        ]
      },
      {
        "id": "hist-medieval",
        "titulo": "História medieval",
        "resumo": "Do fim do Império Romano à Peste Negra: reinos, Bizâncio, Islã, senhores, Igreja, cidades e crise.",
        "fontes": [
          {
            "t": "História medieval",
            "a": "Marcelo Cândido da Silva",
            "tipo": "livro",
            "isbn": "9788552001386",
            "nota": "Contexto. Síntese curta do professor da USP, com o debate historiográfico em cada capítulo."
          },
          {
            "t": "Medieval Europe",
            "a": "Chris Wickham",
            "tipo": "livro",
            "isbn": "9780300208344",
            "pt": "Europa medieval (Edições 70, 2019, ISBN 9789724421650)",
            "nota": "Yale, 2016. Inclui Bizâncio, a Escandinávia e o leste da Europa na mesma narrativa."
          },
          {
            "t": "A civilização feudal: do ano mil à colonização da América",
            "a": "Jérôme Baschet",
            "tipo": "livro",
            "isbn": "9788532665607",
            "nota": "Vozes. Escrito no México, liga a sociedade medieval à conquista da América."
          },
          {
            "t": "A sociedade feudal",
            "a": "Marc Bloch",
            "tipo": "livro",
            "isbn": "9788572839570",
            "nota": "Edipro. O clássico de 1939 e 1940, ponto de partida do debate sobre feudalismo."
          },
          {
            "t": "HIST 210: The Early Middle Ages, 284–1000",
            "a": "Paul Freedman (Yale)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/history/hist-210",
            "livre": true,
            "nota": "22 aulas, de Diocleciano aos vikings."
          },
          {
            "t": "World History, Volume 1: to 1500",
            "a": "OpenStax",
            "tipo": "livro",
            "isbn": "9781711471419",
            "url": "https://openstax.org/details/books/world-history-volume-1",
            "livre": true,
            "nota": "Os capítulos 10, 11, 13 e 16 cobrem Bizâncio, Islã, cruzadas e peste."
          },
          {
            "t": "Internet Medieval Sourcebook",
            "a": "Paul Halsall (org.), Fordham University",
            "tipo": "texto",
            "url": "https://sourcebooks.fordham.edu/sbook.asp",
            "livre": true,
            "nota": "Documentos medievais traduzidos para o inglês."
          }
        ],
        "passos": [
          {
            "id": "hist-medieval-1",
            "t": "A invenção da Idade Média",
            "d": "Humanistas criaram o período para separar a si mesmos dos antigos. A imagem de trevas e a imagem romântica de cavaleiros vieram depois, e as duas ainda atrapalham.",
            "onde": "Wickham, cap. 1, 'A New Look at the Middle Ages'; Le Goff, 'A história deve ser dividida em pedaços?', 'Antigas periodizações'",
            "fazer": "Escolha um filme ou jogo ambientado na Idade Média e liste cinco elementos. Para cada um, descubra se é medieval, moderno ou inventado no século XIX."
          },
          {
            "id": "hist-medieval-2",
            "t": "O fim de Roma no Ocidente",
            "d": "Queda violenta ou transformação lenta? A arqueologia mostra perda de conforto material, enquanto os textos mostram reinos que continuaram usando leis e cargos romanos.",
            "onde": "Cândido da Silva, cap. 1, 'O mundo romano e os reinos bárbaros'; Wickham, cap. 2",
            "fazer": "Com base no artigo de Carlos Machado, escreva uma página defendendo a tese da ruptura e outra defendendo a da continuidade. Que tipo de evidência cada lado prefere?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Antiguidade Tardia, a queda do Império Romano e o debate sobre o “fim do mundo antigo”",
                "a": "Carlos Augusto Ribeiro Machado",
                "ano": 2015,
                "url": "https://doi.org/10.11606/issn.2316-9141.rh.2015.105844",
                "nota": "Balanço do debate entre Peter Brown, Ward-Perkins e outros."
              },
              {
                "tipo": "aula",
                "t": "Lecture 6: Transformation of the Roman Empire",
                "a": "Paul Freedman (Yale)",
                "url": "https://oyc.yale.edu/history/hist-210/lecture-6",
                "nota": "Compara as posições catastrofista e moderada."
              }
            ]
          },
          {
            "id": "hist-medieval-3",
            "t": "Bizâncio",
            "d": "No Oriente o Império Romano continuou por quase mil anos. Justiniano codificou o direito e tentou reconquistar o Ocidente; a praga e a guerra com a Pérsia cobraram o preço.",
            "onde": "HIST 210, aulas 8, 9 e 18; OpenStax, seção 10.2; Wickham, cap. 3",
            "fazer": "Faça uma cronologia de 527 a 717 com guerras, epidemias, reformas e perdas territoriais. Marque o ponto em que você diria que o Império mudou de natureza e justifique."
          },
          {
            "id": "hist-medieval-4",
            "t": "O Islã e os califados",
            "d": "Em um século, comunidades saídas da Arábia governavam do Indo à Península Ibérica. A conversão foi lenta, e cristãos e judeus viveram sob um estatuto próprio.",
            "onde": "OpenStax, seções 11.1 a 11.3; HIST 210, aulas 14 a 16",
            "fazer": "Leia o Pacto de Omar e liste obrigações e garantias. Depois procure por que historiadores duvidam da data e da autoria atribuídas ao texto.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Pact of Umar",
                "a": "Internet Medieval Sourcebook (Fordham)",
                "url": "https://sourcebooks.fordham.edu/source/pact-umar.asp",
                "nota": "As condições impostas a cristãos sob governo muçulmano, na versão que circulou séculos depois."
              }
            ]
          },
          {
            "id": "hist-medieval-5",
            "t": "O mundo carolíngio",
            "d": "Carlos Magno reuniu boa parte do Ocidente com guerra anual, alianças e uma Igreja reformada. Os capitulários mostram um rei que se dizia responsável por preços e pobres.",
            "onde": "Wickham, cap. 4, 'The Carolingian Experiment'; HIST 210, aulas 19 a 21",
            "fazer": "Leia o Capitulário De Villis e desenhe o organograma de um domínio real: quem manda, quem trabalha, o que se produz e para onde vai.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Capitulary De Villis",
                "a": "Internet Medieval Sourcebook (Fordham)",
                "url": "https://sourcebooks.fordham.edu/source/carol-devillis.asp",
                "nota": "Instruções para os administradores das terras do rei."
              },
              {
                "tipo": "artigo",
                "t": "Crise e fome na Alta Idade Média: o exemplo dos capitulários carolíngios",
                "a": "Marcelo Cândido da Silva",
                "ano": 2017,
                "url": "https://doi.org/10.22456/1983-201X.64442",
                "nota": "Como os carolíngios reagiam à fome e o que isso diz sobre autoridade pública."
              }
            ]
          },
          {
            "id": "hist-medieval-6",
            "t": "Senhores, camponeses e o problema do feudalismo",
            "d": "Entre os séculos X e XII a dominação passou a se organizar em torno da terra e do castelo. Parte dos medievalistas abandonou a palavra feudalismo; outra parte a mantém como conceito.",
            "onde": "Cândido da Silva, cap. 2, 'A dominação senhorial'; Bloch, 'A sociedade feudal'; Wickham, cap. 6",
            "fazer": "Defina feudalismo em três linhas segundo Bloch e em três segundo Cândido da Silva. O que some de uma definição para a outra?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A “economia moral” e o combate à fome na Alta Idade Média",
                "a": "Marcelo Cândido da Silva",
                "ano": 2013,
                "url": "https://doi.org/10.22456/1983-201X.40767",
                "nota": "Discute se a economia medieval tinha regras próprias de preço justo."
              }
            ]
          },
          {
            "id": "hist-medieval-7",
            "t": "Igreja, reforma e heresia",
            "d": "Nos séculos XI e XII o papado passou a reivindicar autoridade sobre bispos e reis. A perseguição aos hereges cresceu junto, e discute-se quanto da heresia foi construído pelos acusadores.",
            "onde": "Cândido da Silva, cap. 3, 'Igreja e sociedade'; OpenStax, seção 13.3",
            "fazer": "Leia o Dictatus Papae e classifique as 27 proposições: sobre a Igreja, sobre os reis, sobre o próprio papa. Qual delas um rei consideraria mais perigosa?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Dictatus Papae",
                "a": "Gregório VII, Internet Medieval Sourcebook (Fordham)",
                "url": "https://sourcebooks.fordham.edu/source/g7-dictpap.asp",
                "nota": "Vinte e sete frases curtas sobre o poder do papa."
              }
            ]
          },
          {
            "id": "hist-medieval-8",
            "t": "Cruzadas e fronteiras",
            "d": "A expedição de 1095 nasceu do pedido bizantino, da reforma papal e da cultura dos cavaleiros. No Mediterrâneo, guerra, comércio e tradução conviveram por séculos.",
            "onde": "OpenStax, seções 13.2 a 13.4; Wickham, cap. 5",
            "fazer": "Compare as versões do discurso de Urbano II em Clermont. O que aparece em todas, o que só aparece em uma e quem escreveu depois da tomada de Jerusalém?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Urban II: Speech at Council of Clermont, 1095",
                "a": "Internet Medieval Sourcebook (Fordham)",
                "url": "https://sourcebooks.fordham.edu/source/urban2-5vers.asp",
                "nota": "Cinco versões de cronistas e uma carta do próprio papa."
              }
            ]
          },
          {
            "id": "hist-medieval-9",
            "t": "Crescimento, cidades e reinos",
            "d": "Entre 950 e 1300 a população cresceu, os campos avançaram sobre as florestas e as cidades ganharam governos próprios. Reis e parlamentos negociaram impostos e limites.",
            "onde": "Wickham, cap. 7, 'The Long Economic Boom, 950–1300', e cap. 8, 'The Ambiguities of Political Reconstruction, 1150–1300'",
            "fazer": "Leia a Magna Carta e escolha cinco cláusulas. Diga a que grupo cada uma beneficia e se algum camponês ganharia algo com ela.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Magna Carta",
                "a": "Avalon Project (Yale)",
                "ano": 1215,
                "url": "https://avalon.law.yale.edu/medieval/magframe.asp",
                "nota": "Texto integral em inglês."
              }
            ]
          },
          {
            "id": "hist-medieval-10",
            "t": "Fome, peste e revolta",
            "d": "A fome de 1315 e a peste de 1348 atingiram uma sociedade já apertada. Com menos gente, o trabalho ficou mais caro, e senhores e reis tentaram congelar salários.",
            "onde": "Cândido da Silva, cap. 4, 'Crises e renovações'; OpenStax, seções 16.1 a 16.4; HIST 234, aulas 3 a 5",
            "fazer": "Leia o Estatuto dos Trabalhadores de 1351. Que comportamento a lei proíbe e o que isso prova que estava acontecendo?",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Statute of Laborers",
                "a": "Avalon Project (Yale)",
                "ano": 1351,
                "url": "https://avalon.law.yale.edu/medieval/statlab.asp",
                "nota": "A tentativa inglesa de segurar salários depois da peste."
              },
              {
                "tipo": "texto",
                "t": "The Decameron: Introduction",
                "a": "Boccaccio, Internet Medieval Sourcebook (Fordham)",
                "url": "https://sourcebooks.fordham.edu/source/boccacio2.asp",
                "nota": "Descrição da peste em Florença por quem viveu na cidade."
              },
              {
                "tipo": "aula",
                "t": "Lecture 3: Plague (I): Pestilence as Disease",
                "a": "Frank Snowden (Yale)",
                "url": "https://oyc.yale.edu/history/hist-234/lecture-3",
                "nota": "Abre três aulas sobre a doença, as reações e o declínio da peste."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0121",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0121Medieval-MarceloCandido20252_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Hist%C3%B3ria%20Medieval_2024_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/PogramaFLH0121HistMedieval20252Flavio_0.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://oyc.yale.edu/history/hist-210",
          "https://ocw.mit.edu/courses/21h-306-the-emergence-of-europe-500-1300-fall-2003/",
          "https://periodicos.ufpb.br/index.php/srh/article/view/48248",
          "https://books.google.com/books?vid=ISBN9780300208344"
        ]
      },
      {
        "id": "hist-africa",
        "titulo": "História da África",
        "resumo": "O continente por dentro: Estados, rotas, escravidão, colonização e independências, com autores africanos no centro.",
        "fontes": [
          {
            "t": "História geral da África, vols. I a VIII",
            "a": "UNESCO, vários organizadores",
            "tipo": "livro",
            "isbn": "9788576521235",
            "url": "https://unesdoc.unesco.org/ark:/48223/pf0000190249",
            "livre": true,
            "nota": "Edição brasileira de 2010, com licença aberta. O link abre o volume I; os outros têm os números seguintes no mesmo repositório."
          },
          {
            "t": "História da África",
            "a": "José Rivair Macedo",
            "tipo": "livro",
            "isbn": "9788572447997",
            "nota": "Contexto. Manual curto de um professor da UFRGS."
          },
          {
            "t": "A escravidão na África: uma história de suas transformações",
            "a": "Paul Lovejoy",
            "tipo": "livro",
            "isbn": "9788520005897",
            "nota": "Civilização Brasileira, 2002. Leitura da USP e peça central do debate sobre o tráfico."
          },
          {
            "t": "Africa and Africans in the Making of the Atlantic World, 1400–1800",
            "a": "John Thornton",
            "tipo": "livro",
            "isbn": "9780521627245",
            "nota": "Cambridge, 2ª edição. Insiste na iniciativa africana e discorda de Lovejoy sobre os efeitos do tráfico."
          },
          {
            "t": "World History, Volume 1: to 1500",
            "a": "OpenStax",
            "tipo": "livro",
            "isbn": "9781711471419",
            "url": "https://openstax.org/details/books/world-history-volume-1",
            "livre": true,
            "nota": "Caps. 9, 10 e 15. O volume 2, também aberto, trata da costa suaíli no cap. 3."
          },
          {
            "t": "A invenção da África: gnose, filosofia e a ordem do conhecimento",
            "a": "V. Y. Mudimbe",
            "tipo": "livro",
            "isbn": "9788532661760",
            "nota": "Vozes. Como europeus e africanos construíram a ideia de África."
          },
          {
            "t": "21H.165 Modern African History",
            "a": "Kenda Mutongi (MIT OpenCourseWare)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/21h-165-modern-african-history-spring-2019/",
            "livre": true,
            "nota": "Programa, leituras e trabalhos de um curso do século XIX ao presente."
          }
        ],
        "passos": [
          {
            "id": "hist-africa-1",
            "t": "Como se escreve a história da África",
            "d": "A ideia de um continente sem história foi argumento colonial. A resposta foi combinar arqueologia, linguística, textos árabes e tradição oral, cada uma com sua crítica.",
            "onde": "História geral da África, vol. I, cap. 1 (historiografia), cap. 7, 'A tradição oral e sua metodologia', e cap. 8, 'A tradição viva'; Mudimbe, cap. 1",
            "fazer": "Pegue cinco notícias recentes sobre países africanos e marque quantas dizem África em vez do nome do país. Escreva que informação se perdeu em cada caso."
          },
          {
            "id": "hist-africa-2",
            "t": "Egito, Kush e Axum",
            "d": "O vale do Nilo e o mar Vermelho ligavam o interior africano ao Mediterrâneo e à Índia. O povoamento do Egito antigo foi tema de um colóquio da UNESCO em 1974, e os participantes não chegaram a consenso.",
            "onde": "Vol. II, cap. 3 (sociedade egípcia), cap. 10, 'O Império de Kush: Napata e Méroe', e cap. 14 (Axum); OpenStax World History, vol. 1, seções 9.3 e 10.3",
            "fazer": "Leia o anexo do vol. II, 'Síntese do colóquio', e resuma a posição de Cheikh Anta Diop e as objeções. Que evidências cada lado aceitava?"
          },
          {
            "id": "hist-africa-3",
            "t": "A expansão banto",
            "d": "Em alguns milênios, falantes de línguas bantas ocuparam boa parte da África central, oriental e austral. O quadro vem da linguística histórica e da arqueologia, e os ritmos e rotas seguem em discussão.",
            "onde": "Vol. III, cap. 6, 'Os povos falantes de banto e a sua expansão'; OpenStax World History, vol. 1, seção 9.2",
            "fazer": "Desenhe um mapa com a origem provável, as rotas propostas e as datas. Indique com cores o que se apoia em línguas e o que se apoia em escavações."
          },
          {
            "id": "hist-africa-4",
            "t": "Os Estados do Sahel",
            "d": "Gana, Mali e Songhai viveram do controle das rotas de ouro e sal e do diálogo com o Islã. Tombuctu foi centro de ensino e de cópia de manuscritos.",
            "onde": "Vol. IV, cap. 6, 'O Mali e a segunda expansão manden', e cap. 8 (Songhai); OpenStax World History, vol. 1, seção 15.3",
            "fazer": "Leia o relato de Ibn Battuta sobre o Mali. Faça duas listas: o que ele elogia e o que condena. O que as listas dizem sobre ele mesmo?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Ibn Battuta: Travels in Asia and Africa 1325–1354",
                "a": "Internet Medieval Sourcebook (Fordham)",
                "ano": 1354,
                "url": "https://sourcebooks.fordham.edu/source/1354-ibnbattuta.asp",
                "nota": "Trechos em inglês; a viagem ao Mali está no final."
              },
              {
                "tipo": "aula",
                "t": "W2 S2 Origins of African States",
                "a": "Wheeler Institute",
                "url": "https://www.youtube.com/watch?v=bu18EsYICxk",
                "nota": "Compara explicações para a formação de Estados na África."
              }
            ]
          },
          {
            "id": "hist-africa-5",
            "t": "A costa suaíli e o planalto do Zimbábue",
            "d": "Cidades de língua suaíli ligavam o ouro do interior ao comércio do Índico. Kilwa e o Grande Zimbábue só se entendem juntas.",
            "onde": "Vol. IV, cap. 18, 'O desenvolvimento da civilização swahili', e cap. 21 (Zambeze e Limpopo); OpenStax World History, vol. 2, seção 3.3",
            "fazer": "Trace num mapa o caminho de um objeto chinês encontrado em Kilwa. Anote quem provavelmente o transportou em cada trecho e que mercadoria fez o caminho de volta."
          },
          {
            "id": "hist-africa-6",
            "t": "Congo, Angola e a costa da Guiné",
            "d": "O reino do Congo converteu a corte ao cristianismo e trocou embaixadas com Portugal, enquanto o tráfico corroía sua autoridade. Njinga, em Ndongo e Matamba, usou guerra e diplomacia por décadas.",
            "onde": "Vol. V, cap. 19, 'O Reino do Congo e seus vizinhos', e cap. 14 (costa da Guiné Inferior); Thornton, cap. 9 (religiões africanas e cristianismo)",
            "fazer": "Monte uma cronologia da vida de Njinga, de 1622 a 1663, e marque cada mudança de aliança. Que interesse explica cada uma?"
          },
          {
            "id": "hist-africa-7",
            "t": "O tráfico atlântico visto da África",
            "d": "Cerca de 12,5 milhões de pessoas foram embarcadas para as Américas. Lovejoy sustenta que o tráfico transformou as sociedades africanas; Thornton vê elites que negociavam com instituições que já existiam.",
            "onde": "Lovejoy, cap. 3 e cap. 4, 'A escravização dos africanos, 1600-1800'; Thornton, caps. 3 e 4; História geral da África, vol. V, cap. 4",
            "fazer": "No SlaveVoyages, filtre as viagens que desembarcaram no Brasil entre 1801 e 1850 e monte um gráfico por região de embarque. Explique a mudança depois de 1831.",
            "comp": [
              {
                "tipo": "texto",
                "t": "SlaveVoyages",
                "a": "Rice University e parceiros",
                "url": "https://www.slavevoyages.org/",
                "nota": "Base com mais de 36 mil viagens negreiras e estimativas totais."
              },
              {
                "tipo": "texto",
                "t": "The Interesting Narrative of the Life of Olaudah Equiano",
                "a": "Olaudah Equiano",
                "ano": 1789,
                "url": "https://www.gutenberg.org/ebooks/15399",
                "nota": "Autobiografia de um ex-escravizado; o lugar de nascimento do autor é discutido."
              },
              {
                "tipo": "aula",
                "t": "W4 S1 The Slave Trades",
                "a": "Wheeler Institute",
                "url": "https://www.youtube.com/watch?v=V2S7fo2uOAY",
                "nota": "Volume, fases e regiões dos quatro tráficos de escravos a partir da África."
              }
            ]
          },
          {
            "id": "hist-africa-8",
            "t": "O século XIX antes da conquista",
            "d": "Jihads criaram novos Estados no Sahel, o Mfecane redesenhou o sul, e o fim do tráfico atlântico coincidiu com mais escravidão dentro do continente, ligada à exportação de óleo de palma, cravo e amendoim.",
            "onde": "Vol. VI, cap. 4, 'A abolição do tráfico de escravos', cap. 5 (Mfecane) e cap. 22, 'O califado de Sokoto e o Borno'; Lovejoy, caps. 7 a 9",
            "fazer": "Escreva duas páginas respondendo: por que a abolição do tráfico no Atlântico aumentou o uso de escravos na África Ocidental?"
          },
          {
            "id": "hist-africa-9",
            "t": "Partilha, resistência e economia colonial",
            "d": "Entre 1880 e 1914 quase todo o continente foi ocupado. Houve guerra, negociação e colaboração, e o peso econômico e político do colonialismo é avaliado de formas opostas.",
            "onde": "Vol. VII, cap. 2 (partilha), cap. 3 (iniciativas e resistência) e cap. 30, 'O colonialismo na África: impacto e significação'",
            "fazer": "Leia os artigos 34 e 35 da Ata de Berlim. O que precisava ser feito para reivindicar um território e quem não foi consultado?",
            "comp": [
              {
                "tipo": "texto",
                "t": "General Act of the Berlin Conference on West Africa",
                "a": "Arquivo de documentos de Brian Loveman (San Diego State University)",
                "ano": 1885,
                "url": "https://loveman.sdsu.edu/docs/1885GeneralActBerlinConference.pdf",
                "nota": "Texto da ata em inglês."
              },
              {
                "tipo": "artigo",
                "t": "Conflito e conexão: repensando a história colonial da África",
                "a": "Frederick Cooper",
                "ano": 2008,
                "url": "https://doi.org/10.22456/1983-201X.6739",
                "nota": "Crítica à oposição simples entre dominação e resistência. Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-africa-10",
            "t": "Independências e o que veio depois",
            "d": "Entre 1951 e 1990 quase todas as colônias viraram países, com negociação em alguns casos e guerra longa em outros. Os novos governos herdaram fronteiras, dívidas e economias voltadas para fora.",
            "onde": "Vol. VIII, cap. 5, 'Procurai primeiramente o reino político', cap. 15 (construção da nação) e cap. 25, 'Pan-africanismo e libertação'",
            "fazer": "Compare Gana e Angola em quatro pontos: data, forma da independência, potência colonial e primeiros dez anos de governo.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Freedom Charter",
                "a": "South African History Online",
                "ano": 1955,
                "url": "https://www.sahistory.org.za/article/freedom-charter",
                "nota": "O programa adotado em Kliptown contra o apartheid."
              },
              {
                "tipo": "aula",
                "t": "W8 S1 Decolonisation and independence",
                "a": "Wheeler Institute",
                "url": "https://www.youtube.com/watch?v=CKDHU9oNTI0",
                "nota": "As explicações para o ritmo e a forma das independências."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0649",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0649-HistdaAfrica20252_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0649MarcosAlmeida_Ementa_20252_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Disciplina%20FLH0649%20%5BZacarias%20Chambe%5D.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://ocw.mit.edu/courses/21h-165-modern-african-history-spring-2019/",
          "https://commons.wikimedia.org/wiki/File:Hist%C3%B3ria_geral_da_%C3%81frica,_VII-_%C3%81frica_sob_domina%C3%A7%C3%A3o_colonial,_1880-1935.pdf",
          "https://doi.org/10.1017/cbo9781139014946",
          "https://doi.org/10.1017/cbo9780511800276"
        ]
      },
      {
        "id": "hist-indigena",
        "titulo": "História indígena e América antiga",
        "resumo": "Milhares de anos de história do continente e cinco séculos de conquista, resistência e política indígena, com o Brasil no centro.",
        "fontes": [
          {
            "t": "Os índios na história do Brasil",
            "a": "Maria Regina Celestino de Almeida",
            "tipo": "livro",
            "isbn": "9788522508945",
            "nota": "FGV de Bolso, 2010. Síntese curta da historiografia que trata os indígenas como agentes."
          },
          {
            "t": "Sob os tempos do equinócio: oito mil anos de história na Amazônia central",
            "a": "Eduardo Góes Neves",
            "tipo": "livro",
            "isbn": "9788571260702",
            "nota": "Ubu e Edusp, 2022. Arqueologia da Amazônia escrita para leitores de fora da área."
          },
          {
            "t": "Negros da terra: índios e bandeirantes nas origens de São Paulo",
            "a": "John Manuel Monteiro",
            "tipo": "livro",
            "isbn": "9788535933000",
            "nota": "Companhia das Letras, nova edição. Mudou a leitura das bandeiras ao colocar o trabalho indígena no centro."
          },
          {
            "t": "Sete mitos da conquista espanhola",
            "a": "Matthew Restall",
            "tipo": "livro",
            "isbn": "9788520006887",
            "nota": "Civilização Brasileira, 2006."
          },
          {
            "t": "História da América Latina, vol. 1: América Latina colonial",
            "a": "Leslie Bethell (org.)",
            "tipo": "livro",
            "isbn": "9788531404122",
            "nota": "Edusp. Os capítulos 1 a 5 tratam da América antes e durante a conquista."
          },
          {
            "t": "História dos índios no Brasil",
            "a": "Manuela Carneiro da Cunha (org.)",
            "tipo": "livro",
            "isbn": "9788571642607",
            "nota": "Companhia das Letras e Fapesp, 1992. Procure em biblioteca universitária. Indicado pela USP."
          },
          {
            "t": "A queda do céu: palavras de um xamã yanomami",
            "a": "Davi Kopenawa e Bruce Albert",
            "tipo": "livro",
            "isbn": "9788535926200",
            "nota": "Companhia das Letras, 2015. Testemunho, cosmologia e crítica do mundo dos brancos."
          }
        ],
        "passos": [
          {
            "id": "hist-indigena-1",
            "t": "Quem conta a história indígena",
            "d": "Por muito tempo os indígenas apareceram como gente do passado que sumiria aos poucos. Desde os anos 1990 a pesquisa trata de suas escolhas políticas, e autores indígenas entraram na conversa.",
            "onde": "Almeida, cap. 1; História dos índios no Brasil, 'Introdução a uma história indígena' (p. 9-24); A queda do céu, 'Palavras dadas'",
            "fazer": "Pegue um livro didático que você usou, ou um disponível no PNLD, e liste em que capítulos os indígenas aparecem e de que século em diante somem. Escreva meia página sobre o efeito disso.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Armas e armadilhas: história e resistência dos índios",
                "a": "John Manuel Monteiro",
                "ano": 1999,
                "url": "https://artepensamento.ims.com.br/item/armas-e-armadilhas",
                "nota": "Ensaio sobre como a historiografia apagou os indígenas. Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-indigena-2",
            "t": "O povoamento da América",
            "d": "As datas recuam à medida que aparecem novos sítios, e a discussão envolve genética, geologia e o que conta como ferramenta. Há também o problema político de falar em pré-história.",
            "onde": "Neves, cap. 2, 'O começo: as primeiras evidências da presença indígena'; OpenStax World History, vol. 1, seção 8.1",
            "fazer": "Monte uma tabela com quatro sítios antigos das Américas: local, data proposta, tipo de evidência e principal objeção.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Arqueologia do povoamento inicial da América ou História Antiga da América: quão antigo pode ser um Novo Mundo?",
                "a": "Lucas Bueno",
                "ano": 2019,
                "url": "https://doi.org/10.1590/1981.81222019000200011",
                "nota": "Revisão das evidências e crítica do termo pré-história. Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-indigena-3",
            "t": "Amazônia: floresta habitada e transformada",
            "d": "Terras pretas, montículos e grandes aldeias mostram populações densas que manejaram a floresta. O tamanho dessas populações e o alcance do manejo continuam em debate.",
            "onde": "Neves, cap. 3, 'Paisagens em construção', cap. 4, 'Montículos, terras pretas e cemitérios', e cap. 5, 'Guerra e paz na virada do milênio'",
            "fazer": "Escreva duas páginas sobre a questão: que evidências separam uma floresta manejada de uma floresta intocada? Use pelo menos três exemplos de Neves."
          },
          {
            "id": "hist-indigena-4",
            "t": "Mesoamérica",
            "d": "Olmecas, maias, Teotihuacan e mexicas criaram cidades, calendários e escrita ao longo de três mil anos. O chamado império asteca era uma aliança de três cidades que cobrava tributos de muitas outras.",
            "onde": "Bethell, vol. 1, cap. 1, 'A Mesoamérica antes de 1519', de Miguel León-Portilla; OpenStax World History, vol. 1, seções 8.2 e 8.3",
            "fazer": "Faça uma linha do tempo de Teotihuacan, das cidades maias e de Tenochtitlan. Marque ao lado o que acontecia no Mediterrâneo em cada data."
          },
          {
            "id": "hist-indigena-5",
            "t": "Andes",
            "d": "O Estado inca integrou ecologias muito diferentes com estradas, depósitos e trabalho por turnos, e registrou contas em cordões com nós, os quipos.",
            "onde": "Bethell, vol. 1, cap. 2, 'As sociedades andinas anteriores a 1532', de John Murra",
            "fazer": "Escolha cinco desenhos da crônica de Guaman Poma sobre o governo inca e descreva o que cada um informa. Depois diga a quem o autor escrevia e o que queria obter.",
            "comp": [
              {
                "tipo": "texto",
                "t": "El primer nueva corónica y buen gobierno",
                "a": "Felipe Guaman Poma de Ayala (Biblioteca Real da Dinamarca)",
                "ano": 1615,
                "url": "https://poma.kb.dk/permalink/2006/poma/info/en/frontpage.htm",
                "nota": "O manuscrito completo, com os desenhos, transcrição e notas."
              }
            ]
          },
          {
            "id": "hist-indigena-6",
            "t": "A conquista espanhola e seus aliados",
            "d": "A versão de poucos espanhóis que derrubaram impérios vem dos próprios conquistadores. Restall põe em primeiro plano os aliados indígenas, os africanos e as epidemias.",
            "onde": "Restall, caps. 1, 3 e 5 (homens excepcionais, guerreiros invisíveis, Malinche); Bethell, vol. 1, cap. 5, 'Os índios e a conquista espanhola', de Nathan Wachtel",
            "fazer": "Compare a chegada de Cortés a Tenochtitlan no livro 12 do Códice Florentino com a segunda carta de Cortés. Em que fatos as duas versões concordam?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Digital Florentine Codex, livro 12",
                "a": "Bernardino de Sahagún e autores nahuas (Getty)",
                "ano": 1577,
                "url": "https://florentinecodex.getty.edu/book/12",
                "nota": "A conquista do México em náuatle e espanhol, com traduções para o inglês."
              }
            ]
          },
          {
            "id": "hist-indigena-7",
            "t": "Tupis, franceses e portugueses na costa",
            "d": "Na costa do Brasil a colonização dependeu de alianças com grupos tupis que tinham suas próprias guerras. A guerra e as epidemias mudaram quem era aliado e quem era inimigo.",
            "onde": "Bethell, vol. 1, cap. 3, 'Os índios do Brasil em 1500', de John Hemming; Monteiro, cap. 1, 'A transformação de São Paulo indígena'; Almeida, caps. 2 e 3",
            "fazer": "Desenhe um mapa da costa por volta de 1560 com os principais grupos indígenas e suas alianças com portugueses e franceses. Use setas para as guerras.",
            "comp": [
              {
                "tipo": "aula",
                "t": "História do Brasil Colonial I, programas 1 a 3: América indígena",
                "a": "USP e Univesp TV",
                "url": "https://www.youtube.com/watch?v=l4683aqImi0",
                "nota": "Aulas gravadas do curso da USP; os três programas são sequenciais."
              }
            ]
          },
          {
            "id": "hist-indigena-8",
            "t": "Trabalho, aldeias e legislação colonial",
            "d": "A Coroa distinguia índios livres aldeados de índios que podiam ser escravizados em guerra justa. Nas aldeias, muitos usaram a lei para defender terras e postos.",
            "onde": "História dos índios no Brasil, 'Índios livres e índios escravos', de Beatriz Perrone-Moisés (p. 115-132); Monteiro, 'Senhores e índios' (p. 154-187 da edição de 1994); Almeida, cap. 4",
            "fazer": "Escreva um parágrafo para cada pergunta: o que era guerra justa, o que era resgate, e como um aldeado podia recorrer à Justiça? Cite uma lei em cada resposta.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Poder colonial e etnicidade no Chile: territorialização e reestruturação entre os Mapuche da época colonial",
                "a": "Guillaume Boccara",
                "ano": 2007,
                "url": "https://doi.org/10.1590/S1413-77042007000200005",
                "nota": "Um povo que manteve a autonomia frente à Espanha. Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-indigena-9",
            "t": "Do Diretório ao Império",
            "d": "O Diretório pombalino quis transformar aldeados em súditos comuns. No século XIX a disputa passou do trabalho para a terra, enquanto a literatura fazia do índio um símbolo nacional.",
            "onde": "Almeida, caps. 5 e 6",
            "fazer": "Leia a seção do artigo sobre a invisibilidade dos índios e responda em uma página: quem ganhava com a declaração de que uma aldeia já não tinha índios?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Os índios na história do Brasil no século XIX: da invisibilidade ao protagonismo",
                "a": "Maria Regina Celestino de Almeida",
                "ano": 2013,
                "url": "https://doi.org/10.20949/rhhj.v1i2.39",
                "nota": "Como a historiografia recente leu petições e processos de terra."
              }
            ]
          },
          {
            "id": "hist-indigena-10",
            "t": "Século XX e Constituição de 1988",
            "d": "Da tutela do SPI e da Funai ao reconhecimento dos direitos originários sobre as terras, a mudança passou pela organização indígena na Constituinte.",
            "onde": "A queda do céu, cap. 13, 'O tempo da estrada', cap. 15, 'Comedores de terra', e cap. 16, 'O ouro canibal'; Constituição de 1988, artigos 231 e 232",
            "fazer": "Leia os artigos 231 e 232 e assista ao discurso de Ailton Krenak na Constituinte. Que argumento do discurso aparece no texto da lei?",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Índio cidadão? Grito 3: Ailton Krenak",
                "a": "Ailton Krenak",
                "ano": 1987,
                "url": "https://www.youtube.com/watch?v=kWMHiwdbM_Q",
                "nota": "O discurso na Assembleia Nacional Constituinte."
              },
              {
                "tipo": "artigo",
                "t": "As raízes de uma planta que hoje é o Brasil: os índios e o Estado-Nação na era Vargas",
                "a": "Seth Garfield",
                "ano": 2000,
                "url": "https://doi.org/10.1590/S0102-01882000000100002",
                "nota": "Leitura da USP sobre o indigenismo do Estado Novo."
              },
              {
                "tipo": "texto",
                "t": "Constituição da República Federativa do Brasil",
                "a": "Planalto",
                "ano": 1988,
                "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
                "nota": "Texto atualizado; o capítulo dos índios está no título VIII."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0800",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/00%20-%20Hist%C3%B3ria%20ind%C3%ADgena%20-%20programa%202026%20-%20sem%20datas.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/programa%201%20semestre%202025-sem%20datas%20%281%29_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Hist%C3%B3ria%20Ind%C3%ADgena%20-%20Prof.%20Gustavo%20Velloso%20%282026.2%29.pdf",
          "https://www.edusp.com.br/wp-content/uploads/2022/07/sum%C3%A1rio_sob_os_tempos_equinocio_1.pdf",
          "https://www.edusp.com.br/wp-content/uploads/2018/02/9788531404122.pdf"
        ]
      },
      {
        "id": "hist-moderna",
        "titulo": "História moderna",
        "resumo": "De 1450 a 1789: humanismo, reformas, caça às bruxas, crise do século XVII, revoluções inglesas e Luzes, com a Europa ligada ao resto do mundo.",
        "fontes": [
          {
            "t": "Early Modern Europe, 1450–1789",
            "a": "Merry Wiesner-Hanks",
            "tipo": "livro",
            "isbn": "9781009184649",
            "nota": "Cambridge, 3ª edição (2022). Cobre vida cotidiana, política, religião e economia, com um capítulo sobre a Europa no mundo em cada metade do período."
          },
          {
            "t": "A época moderna",
            "a": "André de Melo Araújo e outros (orgs.)",
            "tipo": "livro",
            "isbn": "9788532669940",
            "nota": "Vozes, 2024. Manual de professores brasileiros, usado na USP."
          },
          {
            "t": "O queijo e os vermes",
            "a": "Carlo Ginzburg",
            "tipo": "livro",
            "isbn": "9788535908107",
            "nota": "Companhia de Bolso. O processo de um moleiro friulano na Inquisição, modelo da micro-história."
          },
          {
            "t": "Linhagens do Estado absolutista",
            "a": "Perry Anderson",
            "tipo": "livro",
            "isbn": "9788539306558",
            "nota": "Unesp. Interpretação marxista clássica do absolutismo."
          },
          {
            "t": "World History, Volume 2: from 1400",
            "a": "OpenStax",
            "tipo": "livro",
            "isbn": "9781711471433",
            "url": "https://openstax.org/details/books/world-history-volume-2",
            "livre": true,
            "nota": "Caps. 2, 5 e 7. Manual aberto, em inglês."
          },
          {
            "t": "HIST 202: European Civilization, 1648–1945",
            "a": "John Merriman (Open Yale Courses)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/history/hist-202",
            "livre": true,
            "nota": "As aulas 1 a 5 cobrem o fim do período moderno."
          },
          {
            "t": "HIST 251: Early Modern England",
            "a": "Keith Wrightson (Open Yale Courses)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/history/hist-251",
            "livre": true,
            "nota": "Sociedade, religião e política na Inglaterra dos Tudor e Stuart."
          }
        ],
        "passos": [
          {
            "id": "hist-moderna-1",
            "t": "O que foi a época moderna",
            "d": "Moderno é um rótulo que os próprios humanistas ajudaram a criar ao inventar uma Idade Média. Onde começa e termina o período depende do que se escolhe medir.",
            "onde": "Wiesner-Hanks, introdução e cap. 1, 'Europe in the world of 1450'",
            "fazer": "Monte três cronologias curtas do período: uma política, uma econômica e uma feita a partir do Império Otomano ou da China. Compare as datas de início.",
            "comp": [
              {
                "tipo": "palestra",
                "t": "O que foi a Época Moderna?",
                "a": "Luís Filipe Silvério Lima (Canal História USP)",
                "url": "https://www.youtube.com/watch?v=LCLaCSXZYQc",
                "nota": "Entrevista indicada no programa da USP."
              }
            ]
          },
          {
            "id": "hist-moderna-2",
            "t": "Renascimento e humanismo",
            "d": "Burckhardt viu na Itália o nascimento do indivíduo moderno. A historiografia posterior mostrou continuidades com a Idade Média e perguntou quem ficou de fora, a começar pelas mulheres.",
            "onde": "Wiesner-Hanks, cap. 4 (vida cultural e intelectual, 1450-1600); Burckhardt, partes 1 e 2; A época moderna, p. 345-375 (Renascimento e humanismo)",
            "fazer": "Leia os capítulos XV a XVIII e XXV de O príncipe. Que conselhos contrariam os espelhos de príncipes medievais? Cite três passagens.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Civilisation of the Renaissance in Italy",
                "a": "Jacob Burckhardt",
                "ano": 1860,
                "url": "https://www.gutenberg.org/ebooks/2074",
                "nota": "Tradução inglesa em domínio público. Há edição brasileira da Companhia de Bolso."
              },
              {
                "tipo": "texto",
                "t": "The Prince",
                "a": "Nicolau Maquiavel",
                "ano": 1532,
                "url": "https://www.gutenberg.org/ebooks/1232",
                "nota": "Tradução inglesa em domínio público."
              }
            ]
          },
          {
            "id": "hist-moderna-3",
            "t": "As reformas religiosas",
            "d": "Lutero partiu de uma disputa acadêmica sobre indulgências. Príncipes, cidades e camponeses deram usos diferentes à mensagem, e Roma respondeu com reforma e disciplina próprias.",
            "onde": "Wiesner-Hanks, cap. 5 (reforma e consolidação religiosa, 1450-1600); HIST 251, aula 8, 'Reformation and Division'",
            "fazer": "Leia as 95 teses e agrupe-as por assunto. Quantas atacam as indulgências, quantas o papa, e quantas o papa diretamente?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Disputation on the Power and Efficacy of Indulgences",
                "a": "Martinho Lutero",
                "ano": 1517,
                "url": "https://www.gutenberg.org/ebooks/274",
                "nota": "As 95 teses em inglês."
              },
              {
                "tipo": "texto",
                "t": "Concerning Christian Liberty",
                "a": "Martinho Lutero",
                "ano": 1520,
                "url": "https://www.gutenberg.org/ebooks/1911",
                "nota": "O tratado sobre a liberdade do cristão, leitura da USP. Há edição brasileira da Unesp."
              }
            ]
          },
          {
            "id": "hist-moderna-4",
            "t": "Impérios ibéricos e conexões globais",
            "d": "Portugueses entraram num Índico já cheio de mercadores, e a prata americana acabou em boa parte na China. A Europa de 1500 era uma região entre outras.",
            "onde": "Wiesner-Hanks, cap. 7, 'Europe in the world, 1450–1600'; OpenStax World History, vol. 2, seções 2.2 (Malaca), 5.2 (travessia do Atlântico) e 5.3 (economia mercantilista)",
            "fazer": "Leia o relato da chegada de Vasco da Gama a Calicute. O que os portugueses tinham a oferecer e por que causou riso? Reescreva a cena do ponto de vista de um mercador local.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Vasco da Gama: Round Africa to India, 1497–1498",
                "a": "Modern History Sourcebook (Fordham)",
                "ano": 1498,
                "url": "https://sourcebooks.fordham.edu/mod/1497degama.asp",
                "nota": "Trechos do diário de bordo em inglês."
              }
            ]
          },
          {
            "id": "hist-moderna-5",
            "t": "Cultura popular e Inquisição",
            "d": "Menocchio, moleiro que leu uma dúzia de livros e imaginou o mundo surgindo como um queijo, só é conhecido porque foi julgado. A fonte é o registro de quem o perseguiu.",
            "onde": "Ginzburg, prefácio e caps. 1 (Menocchio), 24 (cultura escrita e cultura oral), 25 (O caos), 46 (Primeira sentença) e 51 (Segundo processo)",
            "fazer": "Liste o que Ginzburg prova com documentos, o que deduz e o que supõe. Escreva um parágrafo sobre o salto mais arriscado do livro."
          },
          {
            "id": "hist-moderna-6",
            "t": "A caça às bruxas",
            "d": "Dezenas de milhares de pessoas foram executadas, a maioria mulheres. Federici liga a perseguição à formação do capitalismo; Levack e outros historiadores dão mais peso ao direito, à religião e às crises locais.",
            "onde": "HIST 251, aula 14, 'Witchcraft and Magic'; Levack, The Witch-Hunt in Early Modern Europe, caps. 3 (fundamentos jurídicos) e 5 (contexto social); Wiesner-Hanks, cap. 11",
            "fazer": "Escreva duas páginas: por que a perseguição foi intensa em algumas regiões e quase ausente em outras? Teste a resposta com a Inglaterra e um território alemão.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Witch-Hunt in Early Modern Europe",
                "a": "Brian Levack",
                "ano": 2015,
                "url": "https://doi.org/10.4324/9781315685526",
                "nota": "Síntese mais usada sobre o assunto, 4ª edição; página da editora, com sumário."
              }
            ]
          },
          {
            "id": "hist-moderna-7",
            "t": "O Estado absolutista em debate",
            "d": "Anderson descreve o absolutismo como reorganização do poder da nobreza. Pesquisas mais recentes mostram reis que governavam negociando, e discutem se o conceito ainda serve.",
            "onde": "Anderson, parte I, cap. 1, 'O Estado absolutista no Ocidente'; HIST 202, aula 2, 'Absolutism and the State'; Wiesner-Hanks, cap. 9",
            "fazer": "Resuma em uma página a tese de Anderson e em outra a posição de Cosandey. Que evidência faria você mudar de lado?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Absolutismo: um conceito não substituído",
                "a": "Fanny Cosandey",
                "ano": 2023,
                "url": "https://doi.org/10.1590/2237-101x02405417",
                "nota": "Balanço do debate em português. Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-moderna-8",
            "t": "A crise do século XVII",
            "d": "Guerra, fome, revolta e queda de população atingiram lugares distantes ao mesmo tempo. Hobsbawm e Trevor-Roper explicaram a crise por caminhos diferentes, e há quem duvide de que tenha sido uma só.",
            "onde": "Wiesner-Hanks, caps. 9 e 12; HIST 202, aula 3, 'Dutch and British Exceptionalism'",
            "fazer": "Leia os artigos iniciais da Paz de Vestfália e anote o que dizem sobre religião e sobre os direitos dos príncipes. A ideia de que ali nasceu o Estado soberano está no texto?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Treaty of Westphalia",
                "a": "Avalon Project (Yale)",
                "ano": 1648,
                "url": "https://avalon.law.yale.edu/17th_century/westphal.asp",
                "nota": "Tradução inglesa do tratado de Münster."
              },
              {
                "tipo": "palestra",
                "t": "In Our Time: The Thirty Years War",
                "a": "BBC Radio 4",
                "ano": 2018,
                "url": "https://www.bbc.com/audio/play/m0001fv2",
                "nota": "Três especialistas discutem causas e efeitos. Indicado pela USP."
              }
            ]
          },
          {
            "id": "hist-moderna-9",
            "t": "As revoluções inglesas",
            "d": "Entre 1640 e 1689 a Inglaterra executou um rei, foi república e terminou com uma monarquia limitada pelo Parlamento. A disputa é se foi revolução social, guerra de religião ou crise de três reinos.",
            "onde": "HIST 251, aulas 20, 'Constitutional Revolution and Civil War', e 21, 'Regicide and Republic'; A época moderna, p. 587-612 (as Ilhas Britânicas)",
            "fazer": "Leia o Bill of Rights de 1689 e separe as cláusulas que limitam o rei das que tratam da sucessão. O que o texto diz sobre os súditos católicos?",
            "comp": [
              {
                "tipo": "texto",
                "t": "English Bill of Rights",
                "a": "Avalon Project (Yale)",
                "ano": 1689,
                "url": "https://avalon.law.yale.edu/17th_century/england.asp",
                "nota": "Texto integral."
              }
            ]
          },
          {
            "id": "hist-moderna-10",
            "t": "Luzes e esfera pública",
            "d": "Jornais, cafés, academias e livros proibidos criaram um público que julgava o governo. A questão em aberto é o que essa leitura teve a ver com 1789.",
            "onde": "HIST 202, aula 5, 'The Enlightenment and the Public Sphere'; Wiesner-Hanks, cap. 10; OpenStax World History, vol. 2, seções 7.1 e 7.2",
            "fazer": "Escolha o capítulo 7 do livro IV de A riqueza das nações e responda em duas páginas: Smith critica as colônias por razões morais, econômicas ou ambas?",
            "comp": [
              {
                "tipo": "texto",
                "t": "An Inquiry into the Nature and Causes of the Wealth of Nations",
                "a": "Adam Smith",
                "ano": 1776,
                "url": "https://www.gutenberg.org/ebooks/3300",
                "nota": "Livro IV, capítulo 7, 'Of Colonies'."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0231",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Programa%20-%20Hist%C3%B3ria%20Moderna%202027.1.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0231HistModerna-Prof-Henrique_0%202026_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/FLH232%20Moderna%20II%202024%20%281%29.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://doi.org/10.1017/9781009160797",
          "https://ocw.mit.edu/courses/21h-141-renaissance-to-revolution-europe-1300-1800-spring-2015/"
        ]
      },
      {
        "id": "hist-americacol",
        "titulo": "América colonial",
        "resumo": "Espanhóis, ingleses, franceses e holandeses nas Américas: conquista, prata, plantations, escravidão e as crises do século XVIII.",
        "fontes": [
          {
            "t": "História da América Latina, vol. 1: América Latina colonial",
            "a": "Leslie Bethell (org.)",
            "tipo": "livro",
            "isbn": "9788531404122",
            "nota": "Edusp. Conquista, governo e Igreja."
          },
          {
            "t": "História da América Latina, vol. 2: América Latina colonial",
            "a": "Leslie Bethell (org.)",
            "tipo": "livro",
            "isbn": "9788531404979",
            "nota": "Edusp. População, minas, fazendas, cidades e vida intelectual."
          },
          {
            "t": "Empires of the Atlantic World: Britain and Spain in America, 1492–1830",
            "a": "J. H. Elliott",
            "tipo": "livro",
            "isbn": "9780300123999",
            "nota": "Yale. Comparação sistemática entre os dois impérios."
          },
          {
            "t": "Capitalismo e escravidão",
            "a": "Eric Williams",
            "tipo": "livro",
            "isbn": "9788535920505",
            "nota": "Companhia das Letras, 2012. Tese de 1944 que ainda organiza o debate sobre escravidão e indústria."
          },
          {
            "t": "Brevíssima relação da destruição das Índias",
            "a": "Bartolomé de Las Casas",
            "tipo": "livro",
            "isbn": "9788532675675",
            "nota": "Vozes. Denúncia escrita para convencer o rei; leia como prova e como propaganda."
          },
          {
            "t": "HIST 116: The American Revolution",
            "a": "Joanne Freeman (Open Yale Courses)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/history/hist-116",
            "livre": true,
            "nota": "As primeiras aulas tratam da vida nas colônias inglesas."
          }
        ],
        "passos": [
          {
            "id": "hist-americacol-1",
            "t": "Descoberta, invenção ou conquista",
            "d": "Colombo morreu convencido de ter chegado à Ásia. A ideia de um continente novo foi construída depois, e cada palavra usada para 1492 carrega uma interpretação.",
            "onde": "Bethell, vol. 1, cap. 4, 'A conquista espanhola e a colonização da América', de J. H. Elliott; Elliott, cap. 1, 'Intrusion and Empire'",
            "fazer": "Leia os trechos do diário de Colombo sobre 11 e 12 de outubro de 1492. Marque o que ele viu, o que esperava ver e o que já planejava fazer.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Christopher Columbus: Extracts from Journal",
                "a": "Medieval Sourcebook (Fordham)",
                "ano": 1492,
                "url": "https://sourcebooks.fordham.edu/source/columbus1.asp",
                "nota": "Em inglês. O original se perdeu; o texto vem do resumo de Las Casas."
              }
            ]
          },
          {
            "id": "hist-americacol-2",
            "t": "A conquista era legítima?",
            "d": "O Requerimento era lido em espanhol a quem não entendia espanhol. Dentro da própria Espanha, Las Casas, Vitoria e Sepúlveda discordaram sobre guerra, conversão e direito.",
            "onde": "Las Casas, Brevíssima relação, prólogo e capítulos sobre a Hispaniola e a Nova Espanha; Elliott, cap. 3, \"Confronting American Peoples\"",
            "fazer": "Reconstrua o argumento do Requerimento em cinco premissas. Depois escreva a resposta de um cacique que tivesse um bom tradutor.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Requerimiento",
                "a": "National Humanities Center",
                "ano": 1510,
                "url": "https://nationalhumanitiescenter.org/pds/amerbegin/contact/text7/requirement.pdf",
                "nota": "Tradução inglesa com introdução."
              },
              {
                "tipo": "texto",
                "t": "A Brief Account of the Destruction of the Indies",
                "a": "Bartolomé de Las Casas",
                "ano": 1552,
                "url": "https://www.gutenberg.org/ebooks/20321",
                "nota": "Tradução inglesa antiga, em domínio público."
              }
            ]
          },
          {
            "id": "hist-americacol-3",
            "t": "A catástrofe demográfica",
            "d": "A população indígena caiu de forma brutal no século XVI. Os números anteriores a 1492 são estimativas muito distantes entre si, e as causas somam doença, guerra, trabalho forçado e fome.",
            "onde": "Bethell, vol. 1, 'Nota sobre as populações americanas às vésperas das invasões europeias' (p. 129), e vol. 2, cap. 1, de Nicolás Sánchez-Albornoz",
            "fazer": "Faça uma tabela com as estimativas para o México central citadas por dois autores. Explique por que diferem tanto e o que nenhuma delas põe em dúvida.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Megadrought and Megadeath in 16th Century Mexico",
                "a": "Rodolfo Acuna-Soto e outros",
                "ano": 2002,
                "url": "https://wwwnc.cdc.gov/eid/article/8/4/01-0175_article",
                "nota": "Relaciona as epidemias de 1545 e 1576 no México à seca e discute se a doença era europeia. Em inglês."
              }
            ]
          },
          {
            "id": "hist-americacol-4",
            "t": "Governar à distância",
            "d": "Vice-reis, audiências e cabildos dividiam poder e se vigiavam. Ordens demoravam meses e muitas eram acatadas sem ser cumpridas.",
            "onde": "Bethell, vol. 1, cap. 7, 'A Espanha e a América nos séculos XVI e XVII'; Elliott, cap. 5, 'Crown and Colonists'",
            "fazer": "Desenhe o organograma do governo da Nova Espanha, do rei ao povoado indígena. Compare com o de Massachusetts em meia página."
          },
          {
            "id": "hist-americacol-5",
            "t": "Potosí: prata e trabalho",
            "d": "A montanha de prata dos Andes ligou o trabalho por turnos dos indígenas ao comércio de Sevilha e Manila. A mita convivia com trabalhadores que vendiam minério por conta própria.",
            "onde": "Bethell, vol. 2, cap. 3, 'A mineração na América espanhola colonial', de Peter Bakewell, e cap. 6, de Murdo MacLeod; vol. 1, cap. 8 (comércio atlântico)",
            "fazer": "Trace o percurso de uma barra de prata de Potosí até a Ásia. Em cada parada, anote quem ficava com uma parte do valor.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Trabajadores indígenas mineros en el Cerro Rico de Potosí",
                "a": "Paula Zagalsky",
                "ano": 2014,
                "url": "https://doi.org/10.5007/1984-9222.2014v6n12p55",
                "nota": "As práticas dos trabalhadores nas minas. Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-americacol-6",
            "t": "Fazendas, cidades e castas",
            "d": "A hacienda cresceu onde havia mercado para abastecer. Nas cidades, a hierarquia de cor existia na lei e nas pinturas, e era contornada no dia a dia.",
            "onde": "Bethell, vol. 2, cap. 2 (cidades), cap. 4 (hacienda na Nova Espanha) e cap. 5 (América do Sul rural); Elliott, cap. 6, 'The Ordering of Society'",
            "fazer": "Assista ao vídeo sobre a série de Clapera e descreva duas cenas. Que regra social cada quadro tenta fixar e para quem foi pintado?",
            "comp": [
              {
                "tipo": "aula",
                "t": "Orgulho e ansiedade na Nova Espanha: pinturas de casta de Francisco Clapera",
                "a": "Smarthistory",
                "url": "https://www.youtube.com/watch?v=Opdr_qnGPcw",
                "nota": "Análise curta de um conjunto completo de dezesseis pinturas."
              }
            ]
          },
          {
            "id": "hist-americacol-7",
            "t": "Povos indígenas sob domínio espanhol e a Igreja",
            "d": "As comunidades reorganizaram terras, governo e santos para sobreviver dentro do império. A Igreja controlava registro, escola e boa parte do crédito.",
            "onde": "Bethell, vol. 2, cap. 7, 'As sociedades indígenas sob o domínio espanhol', de Charles Gibson; vol. 1, cap. 12 (a Igreja); Elliott, cap. 7, 'America as Sacred Space'",
            "fazer": "Escreva duas páginas: o que mudou e o que continuou na vida de um povoado do México central entre 1519 e 1650? Organize por terra, governo e religião."
          },
          {
            "id": "hist-americacol-8",
            "t": "Açúcar e escravidão no Caribe",
            "d": "Barbados, Jamaica e São Domingos viraram fábricas de açúcar movidas por africanos escravizados. Williams ligou esses lucros à indústria inglesa, e a medida desse vínculo é debatida até hoje.",
            "onde": "Williams, cap. 1, 'A origem da escravidão negra', e cap. 5, 'A indústria britânica e o comércio triangular'",
            "fazer": "Leia o Código Negro e separe os artigos que protegem o escravizado dos que o punem. Que situações reais os artigos de punição revelam?",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Code Noir",
                "a": "Center for History and New Media (George Mason University)",
                "ano": 1685,
                "url": "https://revolution.chnm.org/d/335",
                "nota": "Edito de Luís XIV sobre a escravidão nas colônias francesas."
              },
              {
                "tipo": "artigo",
                "t": "O Atlântico escravista: açúcar, escravos e engenhos",
                "a": "Joseph C. Miller",
                "ano": 1997,
                "url": "https://periodicos.ufba.br/index.php/afroasia/article/view/20946",
                "nota": "Leitura da USP, em português."
              }
            ]
          },
          {
            "id": "hist-americacol-9",
            "t": "As colônias inglesas da América do Norte",
            "d": "A Virgínia começou com servos contratados e passou à escravidão hereditária e racial. Morgan pergunta como homens que viviam desse sistema formularam uma teoria da liberdade.",
            "onde": "HIST 116, aula 2, 'Being a British Colonist'; Elliott, cap. 4 e cap. 9, 'Societies on the Move'",
            "fazer": "Leia a lei de 1662 sobre os filhos de mulheres negras. O que ela muda em relação à regra inglesa e quem ganha com a mudança?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Negro womens children to serve according to the condition of the mother",
                "a": "Encyclopedia Virginia",
                "ano": 1662,
                "url": "https://encyclopediavirginia.org/primary-documents/negro-womens-children-to-serve-according-to-the-condition-of-the-mother-1662/",
                "nota": "Texto da lei com contexto."
              },
              {
                "tipo": "artigo",
                "t": "Escravidão e liberdade: o paradoxo americano",
                "a": "Edmund Morgan",
                "ano": 2000,
                "url": "https://doi.org/10.1590/S0103-40142000000100007",
                "nota": "Tradução do ensaio clássico. Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-americacol-10",
            "t": "Reformas bourbônicas e rebeliões",
            "d": "A Coroa espanhola quis cobrar mais e controlar melhor. Nos Andes, a rebelião de Túpac Amaru começou em 1780 e deixou dezenas de milhares de mortos.",
            "onde": "Bethell, vol. 1, cap. 9, 'A Espanha dos Bourbons e seu império americano', de D. A. Brading; Elliott, cap. 10, 'War and Reform', e cap. 11, 'Empires in Crisis'",
            "fazer": "Compare as reformas espanholas e os impostos britânicos depois de 1763 em três pontos: motivo, quem foi atingido e reação. Por que só uma das crises levou logo à independência?",
            "comp": [
              {
                "tipo": "palestra",
                "t": "La rebelión de Túpac Amaru: entrevista",
                "a": "Charles Walker e Manuel Burga (Lugar de la Memoria, Lima)",
                "url": "https://www.youtube.com/watch?v=oQKFCu4ZT_I",
                "nota": "Uma hora com o autor de um dos principais livros recentes sobre a rebelião. Em espanhol."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0643",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Programa%20Am%C3%A9rica%20Colonial%20-%20Marquese.docx%202026_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Gustavo%20Velloso%20-%20Hist%C3%B3ria%20da%20Am%C3%A9rica%20Colonial%20%282026.1%29%20%282%29.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/zeron%2026_0.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://www.edusp.com.br/wp-content/uploads/2018/02/9788531404122.pdf",
          "https://www.edusp.com.br/wp-content/uploads/2018/02/9788531404979.pdf",
          "https://doi.org/10.12987/9780300133554"
        ]
      },
      {
        "id": "hist-brasilcol",
        "titulo": "Brasil colonial",
        "resumo": "De 1500 à crise do sistema colonial: engenho, tráfico, sertão, ouro e as interpretações que disputam o sentido da colonização.",
        "fontes": [
          {
            "t": "História do Brasil",
            "a": "Boris Fausto",
            "tipo": "livro",
            "isbn": "9788531413520",
            "nota": "Edusp. Manual de referência; serve também para Império e República."
          },
          {
            "t": "Brasil: uma biografia",
            "a": "Lilia Moritz Schwarcz e Heloisa Starling",
            "tipo": "livro",
            "isbn": "9788535925661",
            "nota": "Companhia das Letras. Os capítulos 1 a 7 vão até a chegada da corte."
          },
          {
            "t": "Segredos internos: engenhos e escravos na sociedade colonial",
            "a": "Stuart Schwartz",
            "tipo": "livro",
            "isbn": "9788535941616",
            "nota": "Companhia das Letras, nova edição. O estudo mais completo do engenho baiano."
          },
          {
            "t": "O trato dos viventes: formação do Brasil no Atlântico Sul",
            "a": "Luiz Felipe de Alencastro",
            "tipo": "livro",
            "isbn": "9788535900088",
            "nota": "Companhia das Letras. Defende que o Brasil se formou fora do Brasil, junto com Angola."
          },
          {
            "t": "O Antigo Regime nos trópicos: a dinâmica imperial portuguesa, séculos XVI a XVIII",
            "a": "João Fragoso, Maria Fernanda Bicalho e Maria de Fátima Gouvêa (orgs.)",
            "tipo": "livro",
            "isbn": "9788520005644",
            "nota": "Civilização Brasileira, 2001. Marco da leitura que critica a ideia de antigo sistema colonial."
          },
          {
            "t": "Cultura e opulência do Brasil por suas drogas e minas",
            "a": "André João Antonil",
            "tipo": "texto",
            "url": "https://digital.bbm.usp.br/handle/bbm/7461",
            "livre": true,
            "nota": "Publicado em 1711. Edição de 1837 digitalizada pela Biblioteca Brasiliana da USP."
          },
          {
            "t": "História do Brasil Colonial I e II",
            "a": "USP e Univesp TV",
            "tipo": "aulas",
            "url": "https://www.youtube.com/playlist?list=PLxI8Can9yAHcBEu81oZa84rTzUW-IqId4",
            "livre": true,
            "nota": "Curso da graduação da USP gravado em aula. O link abre a primeira parte."
          }
        ],
        "passos": [
          {
            "id": "hist-brasilcol-1",
            "t": "A expansão portuguesa e 1500",
            "d": "Portugal chegou ao Brasil a caminho da Índia e levou três décadas para decidir ocupá-lo. A carta de Caminha só foi publicada no século XIX, quando o país procurava uma certidão de nascimento.",
            "onde": "Fausto, cap. 1, 'As causas da expansão marítima e a chegada dos portugueses ao Brasil'; Schwarcz e Starling, cap. 1, 'Primeiro veio o nome'",
            "fazer": "Leia a carta de Caminha e marque em três cores o que ele observou, o que interpretou por gestos e o que recomendou ao rei.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Carta a el-rei D. Manuel",
                "a": "Pero Vaz de Caminha (Wikisource)",
                "ano": 1500,
                "url": "https://pt.wikisource.org/wiki/Carta_a_El_Rei_D._Manuel",
                "nota": "Texto integral em português atualizado."
              },
              {
                "tipo": "aula",
                "t": "Os portugueses na América: feitorias e capitanias hereditárias, programas 7 a 9",
                "a": "USP e Univesp TV",
                "url": "https://www.youtube.com/watch?v=vFLpcAan9vc",
                "nota": "A ocupação da costa antes do governo-geral."
              }
            ]
          },
          {
            "id": "hist-brasilcol-2",
            "t": "Capitanias, governo-geral e a passagem ao trabalho africano",
            "d": "A Coroa delegou a ocupação, depois centralizou parte dela em Salvador. Nos engenhos o trabalho indígena escravizado veio antes do africano, e a troca durou décadas.",
            "onde": "Fausto, seções 2.4 a 2.8; Schwartz, cap. 2 (agricultura comercial e trabalho indígena) e cap. 3 (da escravidão indígena à africana)",
            "fazer": "Liste as explicações para a passagem do trabalho indígena ao africano (demografia, lei, Igreja, tráfico, técnica). Ordene por peso e justifique em uma página.",
            "comp": [
              {
                "tipo": "aula",
                "t": "Trabalho indígena e trabalho africano, programas 19 a 21",
                "a": "USP e Univesp TV",
                "url": "https://www.youtube.com/watch?v=IvLMHuBiUi0",
                "nota": "A formação do trabalho escravo, aula em três partes."
              }
            ]
          },
          {
            "id": "hist-brasilcol-3",
            "t": "O engenho",
            "d": "O engenho era lavoura e fábrica ao mesmo tempo, com ritmo de safra que varava a noite. Em volta dele viviam senhores, lavradores de cana, artesãos livres e a maioria escravizada.",
            "onde": "Schwartz, cap. 5 (a safra), cap. 6 (trabalhadores na cana e no engenho), cap. 9 (uma sociedade escravista colonial) e cap. 14 (família escrava)",
            "fazer": "Leia os capítulos de Antonil sobre o senhor de engenho e sobre os escravos. Ele descreve, aconselha ou critica? Cite uma frase para cada caso."
          },
          {
            "id": "hist-brasilcol-4",
            "t": "O Atlântico Sul e o tráfico",
            "d": "Navios saíam do Rio e de Salvador direto para a África, sem passar por Lisboa. Alencastro vê as duas margens como um só espaço, com a produção no Brasil e a reprodução da mão de obra em Angola.",
            "onde": "Alencastro, caps. 2, 'Africanos, os escravos de Guiné' (p. 44-76), e 3, 'Lisboa, capital negreira do Ocidente' (p. 77-116)",
            "fazer": "No SlaveVoyages, compare as regiões de embarque de quem desembarcou na Bahia e no Rio no século XVIII. O que os mapas dizem sobre rotas e produtos de troca?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A dinâmica da escravidão no Brasil: resistência, tráfico negreiro e alforrias, séculos XVII a XIX",
                "a": "Rafael Marquese",
                "ano": 2006,
                "url": "https://doi.org/10.1590/S0101-33002006000100007",
                "nota": "Relaciona o volume do tráfico à frequência das alforrias."
              }
            ]
          },
          {
            "id": "hist-brasilcol-5",
            "t": "O Brasil holandês",
            "d": "A Companhia das Índias Ocidentais tomou Olinda em 1630 e ficou até 1654. A disputa envolvia açúcar, a guerra de Portugal e Espanha e os portos negreiros da África.",
            "onde": "Fausto, seção 2.18 (as invasões holandesas); Bethell, História da América Latina, vol. 1, cap. 10, 'Portugal e o Brasil: a estrutura política e econômica do Império, 1580-1750'",
            "fazer": "Monte uma cronologia de 1621 a 1661 com três colunas: Pernambuco, Angola e Europa. Marque os acontecimentos de uma coluna que explicam os de outra.",
            "comp": [
              {
                "tipo": "aula",
                "t": "Os holandeses na América, programas 25 a 27",
                "a": "USP e Univesp TV",
                "url": "https://www.youtube.com/watch?v=dv3QVKe4bmo",
                "nota": "A competição pelo açúcar e a ocupação do Nordeste."
              }
            ]
          },
          {
            "id": "hist-brasilcol-6",
            "t": "Religião, Inquisição e escravidão",
            "d": "Missionários, irmandades e visitações do Santo Ofício organizavam a vida e vigiavam as crenças. Vieira pregou a escravizados comparando o engenho ao calvário, e o sentido político do sermão é discutido.",
            "onde": "História do Brasil Colonial I, programas 22 a 24 (Religião e colonização); Bethell, História da América Latina, vol. 1, cap. 13 (a Igreja no Brasil colonial)",
            "fazer": "Leia o artigo de Pécora e responda: o sermão conforta, justifica ou denuncia a escravidão? Defenda uma resposta com duas passagens do sermão.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A escravidão nos sermões do Padre Antonio Vieira",
                "a": "Alcir Pécora",
                "ano": 2019,
                "url": "https://doi.org/10.1590/s0103-4014.2019.3397.009",
                "nota": "Leitura dos sermões no contexto teológico e político."
              }
            ]
          },
          {
            "id": "hist-brasilcol-7",
            "t": "Sertão, bandeiras e Palmares",
            "d": "As bandeiras buscavam cativos indígenas antes de buscar metais. Palmares resistiu por quase um século, e quase tudo o que se sabe veio de quem o combateu.",
            "onde": "Monteiro, Negros da terra, cap. 2, 'O sertanismo e a criação de uma força de trabalho'; Schwarcz e Starling, cap. 3, 'Toma lá dá cá'",
            "fazer": "Procure no artigo de Lara o que ela diz sobre o acordo de paz de 1678. Escreva dois parágrafos sobre como ele muda a imagem de Palmares como fuga e guerra permanentes.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Palmares & Cucaú: um livro e suas histórias",
                "a": "Silvia Hunold Lara",
                "ano": 2024,
                "url": "https://doi.org/10.5007/1984-9222.2024.e103909",
                "nota": "A autora conta a pesquisa sobre as negociações entre Palmares e a Coroa."
              }
            ]
          },
          {
            "id": "hist-brasilcol-8",
            "t": "Ouro e sociedade nas Minas",
            "d": "O ouro deslocou gente, gado e impostos para o interior e criou uma rede de vilas. Houve mais mobilidade do que no engenho e muita pobreza.",
            "onde": "Fausto, seção 2.21 (ouro e diamantes); Bethell, História da América Latina, vol. 2, cap. 11, \"O Brasil colonial: o ciclo do ouro, c. 1690-1750\"; Schwarcz e Starling, cap. 4",
            "fazer": "Desenhe os caminhos que ligavam as Minas a São Paulo, ao Rio e à Bahia e anote o que entrava e o que saía por cada um. Onde a Coroa punha registros e por quê?",
            "comp": [
              {
                "tipo": "aula",
                "t": "A sociedade das Minas Gerais",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=FvIJx95pBf8",
                "nota": "Segunda aula de História do Brasil Colonial II."
              },
              {
                "tipo": "artigo",
                "t": "Novas tendências da historiografia sobre Minas Gerais no período colonial",
                "a": "Júnia Furtado",
                "ano": 2009,
                "url": "https://doi.org/10.15848/hh.v0i2.11",
                "nota": "Balanço da pesquisa recente."
              }
            ]
          },
          {
            "id": "hist-brasilcol-9",
            "t": "Reformas pombalinas e fronteiras",
            "d": "Companhias de comércio, expulsão dos jesuítas e tratados de limites fazem parte do mesmo esforço de tirar mais da colônia e defendê-la.",
            "onde": "Bethell, História da América Latina, vol. 1, cap. 11 (a reorganização do Império, 1750-1808), e vol. 2, cap. 12 (o período final do Brasil colônia)",
            "fazer": "Leia o alvará de 1785 sobre as manufaturas. Que motivos ele declara e que motivo cala? Compare com a abertura dos portos em 1808.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Alvará de D. Maria I sobre a indústria no Brasil",
                "a": "Wikisource",
                "ano": 1785,
                "url": "https://pt.wikisource.org/wiki/Alvar%C3%A1_de_D._Maria_I_sobre_a_ind%C3%BAstria_no_Brasil",
                "nota": "Proíbe fábricas de tecidos na colônia, com exceção do pano grosso de algodão."
              },
              {
                "tipo": "aula",
                "t": "O Reformismo Ilustrado e a América Portuguesa",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=_WBjMvJ4CQY",
                "nota": "Terceira aula de História do Brasil Colonial II."
              }
            ]
          },
          {
            "id": "hist-brasilcol-10",
            "t": "Sedições e o sentido da colonização",
            "d": "Minas em 1789 e a Bahia em 1798 tiveram projetos e participantes diferentes. Por trás da leitura dessas crises está a disputa entre a tese do antigo sistema colonial, de Fernando Novais, e a da monarquia negociada.",
            "onde": "O Antigo Regime nos trópicos, introdução; Fausto, seções 2.22 a 2.24; aula 8, Motins e sedições, e aula 9, A crise do Antigo Sistema Colonial, de História do Brasil Colonial II",
            "fazer": "Escreva três páginas comparando Novais e os autores de O Antigo Regime nos trópicos: o que cada lado toma como centro da explicação e que tipo de documento usa.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A quebra do paradigma Sentido da Colonização",
                "a": "Ricardo Salles",
                "ano": 2017,
                "url": "https://doi.org/10.1590/2236-463320171507",
                "nota": "Notas sobre o debate entre as duas correntes."
              },
              {
                "tipo": "aula",
                "t": "A crise do Antigo Sistema Colonial: debate historiográfico",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=zSIryzTIeEI",
                "nota": "Nona aula de História do Brasil Colonial II."
              },
              {
                "tipo": "aula",
                "t": "Motins e sedições: os padrões de contestação política",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=70R3TemfR_E",
                "nota": "Oitava aula do mesmo curso."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0241",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Programa%20do%20Curso%20-%20STRUM%20-%20%20Sem%20datas.docx%202026_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Programa%20Brasil%20Colonial%20-%20JP%20Pimenta%202026_0.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://www.edusp.com.br/wp-content/uploads/2018/01/9788531413520.pdf",
          "https://doi.org/10.1017/CBO9780511665271"
        ]
      },
      {
        "id": "hist-seculo19",
        "titulo": "Revoluções e século XIX",
        "resumo": "Da dupla revolução de 1789 ao caminho para 1914: indústria, Haiti, nacionalismo, trabalho e impérios.",
        "fontes": [
          {
            "t": "A era das revoluções: 1789-1848",
            "a": "Eric Hobsbawm",
            "tipo": "livro",
            "isbn": "9788577530991",
            "nota": "Paz e Terra. Primeiro volume da trilogia sobre o longo século XIX."
          },
          {
            "t": "A era do capital: 1848-1875",
            "a": "Eric Hobsbawm",
            "tipo": "livro",
            "isbn": "9788577531004",
            "nota": "Paz e Terra."
          },
          {
            "t": "A era dos impérios: 1875-1914",
            "a": "Eric Hobsbawm",
            "tipo": "livro",
            "isbn": "9788577531011",
            "nota": "Paz e Terra."
          },
          {
            "t": "Os jacobinos negros: Toussaint L’Ouverture e a Revolução de São Domingos",
            "a": "C. L. R. James",
            "tipo": "livro",
            "isbn": "9788585934484",
            "nota": "Boitempo. Escrito em 1938 por um historiador de Trinidad."
          },
          {
            "t": "The Transformation of the World: A Global History of the Nineteenth Century",
            "a": "Jürgen Osterhammel",
            "tipo": "livro",
            "isbn": "9780691169804",
            "nota": "Princeton. Organizado por temas e sem a Europa como medida. Use para corrigir o foco de Hobsbawm."
          },
          {
            "t": "Revolução Francesa",
            "a": "Daniel Gomes de Carvalho",
            "tipo": "livro",
            "isbn": "9786555411645",
            "nota": "Contexto. Síntese recente de um professor da USP, com a historiografia."
          },
          {
            "t": "HIST 202: European Civilization, 1648–1945",
            "a": "John Merriman (Open Yale Courses)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/history/hist-202",
            "livre": true,
            "nota": "As aulas 6 a 16 cobrem o período."
          }
        ],
        "passos": [
          {
            "id": "hist-seculo19-1",
            "t": "A Revolução Industrial",
            "d": "Algodão, carvão e fábrica mudaram a Inglaterra em poucas gerações. Por que ali e naquele momento é uma das perguntas mais discutidas da área, com respostas que vão de instituições a colônias e preço do carvão.",
            "onde": "A era das revoluções, caps. 1, 'O mundo na década de 1780', e 2, 'A Revolução Industrial'; HIST 202, aula 8, 'Industrial Revolutions'",
            "fazer": "Liste cinco explicações para a primazia inglesa e indique, para cada uma, um país onde a mesma condição existia sem indústria. Qual sobrevive ao teste?",
            "comp": [
              {
                "tipo": "aula",
                "t": "1750-1914: A Revolução Industrial; a hegemonia britânica e o colonialismo",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=-Ak6pc_UyV0",
                "nota": "Aula em português, em partes."
              }
            ]
          },
          {
            "id": "hist-seculo19-2",
            "t": "Trabalho, disciplina e classe",
            "d": "Os contemporâneos já discutiam se a indústria melhorava ou piorava a vida dos trabalhadores. Thompson mudou a pergunta ao estudar como eles mesmos se entenderam como classe.",
            "onde": "Thompson, A formação da classe operária inglesa, vol. 2, 'A maldição de Adão', cap. 6 (exploração); A era das revoluções, cap. 11 (o trabalhador pobre); Osterhammel, cap. XIII, 'Labor'",
            "fazer": "Leia três depoimentos ao Comitê Sadler. Registre idade, jornada e castigos, e anote quem fazia as perguntas e o que queria provar.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Life of the Industrial Worker in Nineteenth-Century England",
                "a": "The Victorian Web",
                "ano": 1832,
                "url": "https://victorianweb.org/history/workers1.html",
                "nota": "Trechos dos depoimentos ao Comitê Sadler."
              }
            ]
          },
          {
            "id": "hist-seculo19-3",
            "t": "1789 e a Revolução Francesa",
            "d": "Crise fiscal, fome e disputa de representação derrubaram o Antigo Regime em semanas. A declaração de direitos foi logo cobrada por quem ficou fora dela: mulheres, negros livres, escravizados.",
            "onde": "A era das revoluções, cap. 3, 'A Revolução Francesa'; HIST 202, aula 6, 'Robespierre and the French Revolution'; OpenStax World History, vol. 2, seção 7.3",
            "fazer": "Ponha lado a lado a declaração de 1789 e a de Olympe de Gouges. Escolha quatro artigos e explique o que cada troca de palavras revela.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Declaration of the Rights of Man and Citizen",
                "a": "Center for History and New Media (George Mason University)",
                "ano": 1789,
                "url": "https://revolution.chnm.org/d/295",
                "nota": "Tradução inglesa, em coleção de documentos da Revolução."
              },
              {
                "tipo": "texto",
                "t": "The Declaration of the Rights of Woman",
                "a": "Olympe de Gouges",
                "ano": 1791,
                "url": "https://revolution.chnm.org/d/293",
                "nota": "Na mesma coleção."
              }
            ]
          },
          {
            "id": "hist-seculo19-4",
            "t": "Terror, Napoleão e o debate sobre a Revolução",
            "d": "Para a tradição de Lefebvre e Soboul, a Revolução foi obra de classes sociais. Furet a leu como fenômeno político, com o Terror contido na própria linguagem de 1789. Vovelle respondeu aos dois lados.",
            "onde": "HIST 202, aula 7, 'Napoleon'; A era das revoluções, caps. 4 (A guerra) e 5 (A paz)",
            "fazer": "Escreva duas páginas: o Terror foi resposta à guerra ou consequência das ideias de 1789? Use um argumento de Vovelle e um de Furet.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A Revolução Francesa e seu eco",
                "a": "Michel Vovelle",
                "ano": 1989,
                "url": "https://doi.org/10.1590/S0103-40141989000200003",
                "nota": "Balanço do bicentenário por um defensor da interpretação social."
              },
              {
                "tipo": "artigo",
                "t": "François Furet historiador da Revolução Francesa",
                "a": "Modesto Florenzano",
                "ano": 1995,
                "url": "https://doi.org/10.11606/issn.2316-9141.v0i132p95-109",
                "nota": "Apresenta a tese revisionista e sua recepção."
              }
            ]
          },
          {
            "id": "hist-seculo19-5",
            "t": "A Revolução Haitiana",
            "d": "Escravizados de São Domingos derrotaram franceses, espanhóis e ingleses e fundaram um Estado em 1804. O fato teve pouco espaço nos livros de história europeus por mais de um século.",
            "onde": "James, caps. 1 a 3 ('A propriedade', 'Os proprietários', 'Parlamento e propriedade') e os capítulos finais sobre a independência; OpenStax World History, vol. 2, seção 7.3",
            "fazer": "Leia a Declaração de Independência do Haiti e compare-a com a dos Estados Unidos em três pontos: a quem fala, o que diz do passado e o que promete.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Haiti’s Declaration of Independence",
                "a": "Duke University",
                "ano": 1804,
                "url": "https://today.duke.edu/showcase/haitideclaration/declarationstext.html",
                "nota": "Tradução inglesa do texto impresso encontrado em 2010."
              },
              {
                "tipo": "palestra",
                "t": "Diálogos 14: Revolução Haitiana, a revolução de escravizados que abalou o mundo",
                "a": "Canal História USP",
                "url": "https://www.youtube.com/watch?v=33yCXROKREg",
                "nota": "Debate de duas horas com especialistas."
              }
            ]
          },
          {
            "id": "hist-seculo19-6",
            "t": "1848",
            "d": "Em poucas semanas houve barricadas de Paris a Budapeste, e em um ano e meio quase todos os governos antigos estavam de volta. Marx escreveu no calor da hora para explicar a derrota.",
            "onde": "A era do capital, cap. 1, 'A primavera dos povos'; HIST 202, aula 11, 'Why No Revolution in 1848 in Britain'; Osterhammel, cap. X, 'Revolutions'",
            "fazer": "Leia o capítulo I de O 18 Brumário. Que explicação Marx dá para a repetição de formas do passado? Aponte um trecho de análise e um de polêmica.",
            "comp": [
              {
                "tipo": "texto",
                "t": "O 18 Brumário de Louis Bonaparte",
                "a": "Karl Marx",
                "ano": 1852,
                "url": "https://www.marxists.org/portugues/marx/1852/brumario/index.htm",
                "nota": "Texto integral em português."
              }
            ]
          },
          {
            "id": "hist-seculo19-7",
            "t": "Nações e nacionalismo",
            "d": "A Alemanha e a Itália foram feitas por guerra, diplomacia e administração. Anderson chama a nação de comunidade imaginada e procura suas condições na imprensa e no Estado colonial.",
            "onde": "A era do capital, cap. 5 (a construção das nações); Anderson, Comunidades imaginadas, capítulos sobre as raízes culturais e as origens da consciência nacional; HIST 202, aula 13, 'Nationalism'",
            "fazer": "Escolha um hino, uma bandeira ou um feriado criado no século XIX e descubra quem o propôs, quando e contra quem. Escreva uma página."
          },
          {
            "id": "hist-seculo19-8",
            "t": "Capital, cidades e migrações",
            "d": "Ferrovias, vapores e telégrafos ligaram mercados, e dezenas de milhões de pessoas mudaram de continente. Cidades cresceram mais rápido do que seus esgotos.",
            "onde": "A era do capital, caps. 2 (a grande expansão) e 3 (o mundo unificado); Osterhammel, caps. IV, 'Mobilities', e VI, 'Cities'; HIST 202, aula 12, 'Nineteenth-Century Cities'",
            "fazer": "Monte um mapa com cinco fluxos migratórios entre 1850 e 1914, dois deles fora do Atlântico. Anote volume aproximado, motivo e condição legal dos migrantes."
          },
          {
            "id": "hist-seculo19-9",
            "t": "Imperialismo",
            "d": "Entre 1876 e 1915 cerca de um quarto das terras do planeta foi tomado ou redistribuído por meia dúzia de Estados. As causas propostas incluem investimento, rivalidade política e crises nas próprias periferias.",
            "onde": "A era dos impérios, cap. 3, 'A era dos impérios'; HIST 202, aula 15, 'Imperialists and Boy Scouts'; OpenStax World History, vol. 2, seções 9.2 a 9.4; Davis, Holocaustos coloniais, parte I (a grande seca de 1876-1878)",
            "fazer": "Leia o poema de Kipling de 1899 e encontre uma resposta publicada na época por um crítico do império. Compare o que cada texto supõe sobre os colonizados.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The White Man’s Burden",
                "a": "Rudyard Kipling (Modern History Sourcebook, Fordham)",
                "ano": 1899,
                "url": "https://sourcebooks.fordham.edu/mod/kipling.asp",
                "nota": "O poema foi escrito a propósito da guerra dos Estados Unidos nas Filipinas."
              }
            ]
          },
          {
            "id": "hist-seculo19-10",
            "t": "Política de massas e o caminho para 1914",
            "d": "O voto se ampliou para os homens, sindicatos e partidos socialistas cresceram e as mulheres organizaram campanhas pelo sufrágio. Ao mesmo tempo, as alianças militares ficaram mais rígidas.",
            "onde": "A era dos impérios, caps. 4 (política da democracia), 5 (trabalhadores do mundo), 8 (a nova mulher) e 13 (da paz à guerra); HIST 202, aula 14, 'Radicals'",
            "fazer": "Faça uma tabela com o ano do sufrágio masculino amplo e do feminino em seis países, dois deles latino-americanos. O que a distância entre as datas sugere?"
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0331",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/usphistoriacontemporaneaunificadade2026programa.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Hist%C3%B3ria%20Moderna%202%202026%20-%20Daniel%20Gomes%20de%20Carvalho%20FFLCH%20USP%20-%20Iluminismo%20e%20a%20Era%20das%20Revolu%C3%A7%C3%B5es%20em%20Perspectiva%20Atl%C3%A2ntica_0.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://openlibrary.org/books/OL47751256M",
          "https://openlibrary.org/books/OL32007462M",
          "https://en.wikipedia.org/wiki/The_Age_of_Empire:_1875%E2%80%931914",
          "https://doi.org/10.1515/9781400849949"
        ]
      },
      {
        "id": "hist-brasilimp",
        "titulo": "Brasil Império",
        "resumo": "Independência, construção do Estado, escravidão e abolição entre 1808 e 1889, com leis, relatos e o debate entre historiadores.",
        "fontes": [
          {
            "t": "História do Brasil",
            "a": "Boris Fausto",
            "tipo": "livro",
            "isbn": "9788531413520",
            "nota": "Edusp. Manual de referência; as seções 2.25 a 5.9 cobrem o Império."
          },
          {
            "t": "A construção da ordem e Teatro de sombras",
            "a": "José Murilo de Carvalho",
            "tipo": "livro",
            "isbn": "9788520006184",
            "nota": "Civilização Brasileira. Quem era a elite imperial e como governava."
          },
          {
            "t": "O pacto imperial: origens do federalismo no Brasil",
            "a": "Miriam Dolhnikoff",
            "tipo": "livro",
            "isbn": "9788525040398",
            "nota": "Globo, 2005. Contesta a imagem de um Império centralizado."
          },
          {
            "t": "Rebelião escrava no Brasil: a história do levante dos malês em 1835",
            "a": "João José Reis",
            "tipo": "livro",
            "isbn": "9788535903942",
            "nota": "Companhia das Letras, edição revista. Feito com os autos do processo."
          },
          {
            "t": "A força da escravidão: ilegalidade e costume no Brasil oitocentista",
            "a": "Sidney Chalhoub",
            "tipo": "livro",
            "isbn": "9788535921410",
            "nota": "Companhia das Letras, 2012."
          },
          {
            "t": "Flores, votos e balas: o movimento abolicionista brasileiro",
            "a": "Angela Alonso",
            "tipo": "livro",
            "isbn": "9788535926613",
            "nota": "Companhia das Letras, 2015."
          },
          {
            "t": "Curso Livre Univesp TV: História do Brasil, Independência",
            "a": "João Paulo Pimenta",
            "tipo": "aulas",
            "url": "https://www.youtube.com/watch?v=5pUDP2KUYCY",
            "livre": true,
            "nota": "Aula em blocos de um professor da USP; o link abre o primeiro."
          }
        ],
        "passos": [
          {
            "id": "hist-brasilimp-1",
            "t": "A corte no Rio e a Independência",
            "d": "A transferência da corte em 1808 inverteu a relação entre colônia e metrópole. A separação foi construída entre 1820 e 1823, com guerra na Bahia, no Piauí, no Maranhão e no Pará.",
            "onde": "Fausto, seções 2.25 e 2.26; Schwarcz e Starling, Brasil: uma biografia, caps. 7 a 9",
            "fazer": "Monte uma cronologia de 1808 a 1825 com uma linha para o Rio, uma para a Bahia e outra para o Pará. Em que ano cada lugar ficou independente de fato?",
            "comp": [
              {
                "tipo": "aula",
                "t": "A Independência e a formação do Estado e da Nação",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=97E7i4BM85s",
                "nota": "Aula 11 de História do Brasil Colonial II."
              },
              {
                "tipo": "artigo",
                "t": "Cidadania e participação política na época da Independência do Brasil",
                "a": "Lúcia Maria Bastos P. Neves",
                "ano": 2002,
                "url": "https://doi.org/10.1590/S0101-32622002000300004",
                "nota": "O vocabulário político do período. Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-brasilimp-2",
            "t": "A Constituição de 1824 e o Primeiro Reinado",
            "d": "Dom Pedro fechou a Constituinte e outorgou um texto que reunia liberdades modernas e um quarto poder nas mãos dele. O Nordeste respondeu com a Confederação do Equador.",
            "onde": "Fausto, cap. 3 inteiro (seções 3.1 a 3.6); Dolhnikoff, O pacto imperial, cap. 1, \"Projetos liberais\"",
            "fazer": "Leia os artigos 98 a 101 e 90 a 97 da Constituição. Descreva o Poder Moderador e desenhe quem podia votar e ser votado. Onde aparece a palavra escravo?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Constituição Política do Império do Brazil",
                "a": "Planalto",
                "ano": 1824,
                "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao24.htm",
                "nota": "Texto integral."
              }
            ]
          },
          {
            "id": "hist-brasilimp-3",
            "t": "A Regência e as revoltas provinciais",
            "d": "Nos anos 1830 e 1840 houve guerra do Pará ao Rio Grande do Sul. Os rebeldes iam de fazendeiros a indígenas e escravizados, e o rótulo de revolta regional esconde projetos muito diferentes.",
            "onde": "Fausto, cap. 4 (seções 4.1 a 4.3); Dolhnikoff, O pacto imperial, cap. 2, \"O arranjo institucional\"",
            "fazer": "Compare Cabanagem, Farroupilha, Sabinada e Balaiada em quatro colunas: quem liderou, quem lutou, o que pediam e como terminou.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Cabanagem, cidadania e identidade revolucionária",
                "a": "Magda Ricci",
                "ano": 2007,
                "url": "https://doi.org/10.1590/S1413-77042007000100002",
                "nota": "O patriotismo na Amazônia entre 1835 e 1840. Leitura da USP."
              },
              {
                "tipo": "artigo",
                "t": "Os nomes da revolução: lideranças populares na Insurreição Praieira",
                "a": "Marcus Carvalho",
                "ano": 2003,
                "url": "https://doi.org/10.1590/S0102-01882003000100009",
                "nota": "Quem eram os populares de 1848 no Recife. Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-brasilimp-4",
            "t": "Centralização ou pacto?",
            "d": "Carvalho explica a unidade do país por uma elite treinada em Coimbra e no serviço público. Dolhnikoff vê autonomia das províncias e negociação. O que está em jogo é a origem do Estado brasileiro.",
            "onde": "Carvalho, A construção da ordem, cap. 3, 'Unificação da elite: uma ilha de letrados', e cap. 4, sobre os magistrados; Dolhnikoff, O pacto imperial, caps. 3, 'Os governos provinciais', e 4, 'Conflito e negociação'",
            "fazer": "Escreva duas páginas sobre a pergunta: por que a América portuguesa não se dividiu? Dê o melhor argumento de cada autora e autor antes do seu.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A dinâmica política do Império: instabilidade, gabinetes e Câmara dos Deputados",
                "a": "Sérgio Ferraz",
                "ano": 2017,
                "url": "https://doi.org/10.1590/1678-987317256203",
                "nota": "Testa com dados a ideia de que o imperador fazia e desfazia governos."
              }
            ]
          },
          {
            "id": "hist-brasilimp-5",
            "t": "O tráfico ilegal e a força da escravidão",
            "d": "A lei de 1831 declarou livres os africanos desembarcados dali em diante. Centenas de milhares entraram depois disso e foram escravizados com a tolerância do Estado.",
            "onde": "Chalhoub, cap. 2, 'Escravismo', cap. 3, 'Sob o domínio da ilegalidade', cap. 4, 'Modos de silenciar e de não ver', e cap. 5, sobre 1850",
            "fazer": "Leia as leis de 1831 e 1850 lado a lado. O que a segunda deixou de dizer sobre quem já estava aqui? Escreva uma página sobre as consequências.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Lei de 7 de novembro de 1831",
                "a": "Câmara dos Deputados",
                "ano": 1831,
                "url": "https://www2.camara.leg.br/legin/fed/lei_sn/1824-1899/lei-37659-7-novembro-1831-564776-publicacaooriginal-88704-pl.html",
                "nota": "A lei que declarou livres os africanos importados."
              },
              {
                "tipo": "texto",
                "t": "Lei nº 581, de 4 de setembro de 1850",
                "a": "Planalto",
                "ano": 1850,
                "url": "https://www.planalto.gov.br/ccivil_03/leis/lim/lim581.htm",
                "nota": "A Lei Eusébio de Queirós."
              },
              {
                "tipo": "texto",
                "t": "Representação de José Bonifácio sobre a escravatura",
                "a": "José Bonifácio (Wikisource)",
                "ano": 1825,
                "url": "https://pt.wikisource.org/wiki/Representa%C3%A7%C3%A3o_de_Jos%C3%A9_Bonif%C3%A1cio_sobre_a_escravatura",
                "nota": "Escrita para a Constituinte de 1823. Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-brasilimp-6",
            "t": "Malês e ganhadores: escravidão e revolta nas cidades",
            "d": "Em janeiro de 1835 africanos muçulmanos tomaram as ruas de Salvador por algumas horas. Em 1857 carregadores negros pararam a cidade contra um imposto. Os processos mostram redes de trabalho, língua e fé.",
            "onde": "Reis, Rebelião escrava no Brasil, primeira parte (revoltas livres e escravas antes de 1835) e cap. 8 (p. 246-282)",
            "fazer": "Reconstrua a noite do levante num mapa de Salvador usando o relato de Reis. Para cada informação, anote se a fonte é um réu, uma testemunha ou a polícia.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A greve negra de 1857 na Bahia",
                "a": "João José Reis",
                "ano": 1993,
                "url": "https://doi.org/10.11606/issn.2316-9036.v0i18p6-29",
                "nota": "Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-brasilimp-7",
            "t": "Café, terra e imigração",
            "d": "O café do Vale do Paraíba e do oeste paulista sustentou o Império. Duas semanas depois da lei que acabou com o tráfico, a Lei de Terras de 1850 fixou a compra como forma de acesso à terra pública.",
            "onde": "Fausto, seção 5.6 (estrutura socioeconômica e escravidão); Schwarcz e Starling, Brasil: uma biografia, cap. 11",
            "fazer": "Leia os artigos 1 a 8 da Lei de Terras. Quem podia regularizar posse e quem ficava de fora na prática? Dê três exemplos concretos.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Lei nº 601, de 18 de setembro de 1850",
                "a": "Planalto",
                "ano": 1850,
                "url": "https://www.planalto.gov.br/ccivil_03/leis/l0601-1850.htm",
                "nota": "A Lei de Terras."
              }
            ]
          },
          {
            "id": "hist-brasilimp-8",
            "t": "A Guerra do Paraguai",
            "d": "Foi o maior conflito da América do Sul. A versão que culpava o imperialismo inglês perdeu força diante de pesquisas sobre as disputas no Prata, e o número de mortos paraguaios segue discutido.",
            "onde": "Fausto, seção 5.7; Doratioto, Maldita guerra (leia a introdução e o capítulo sobre as origens)",
            "fazer": "Resuma em um parágrafo cada explicação para a guerra: a imperialista, a das rivalidades regionais e a do governo de Solano López. Que documento decidiria entre elas?",
            "comp": [
              {
                "tipo": "aula",
                "t": "As causas da Guerra do Paraguai",
                "a": "Univesp TV",
                "url": "https://www.youtube.com/watch?v=Q5Yxrh9MX8Q",
                "nota": "Programa de 48 minutos."
              },
              {
                "tipo": "artigo",
                "t": "Maldita guerra: nova história da Guerra do Paraguai",
                "a": "Carlos Eduardo Vidigal",
                "ano": 2002,
                "url": "https://doi.org/10.1590/S0034-73292002000100016",
                "nota": "Resenha do livro de Doratioto."
              }
            ]
          },
          {
            "id": "hist-brasilimp-9",
            "t": "Abolição",
            "d": "A abolição teve associações, jornais, teatro, fugas em massa e votação no Parlamento. Os historiadores discutem quanto pesou cada arena e quanto pesaram os próprios escravizados.",
            "onde": "Alonso, cap. 4, 'A teatralização da política', cap. 7, 'Votos', e cap. 8, 'Balas'; Chalhoub, cap. 9, 'Liberdade precária'",
            "fazer": "Leia a Lei Áurea, que tem dois artigos, e escreva a lista do que ela não diz. Depois procure um projeto da época que dizia.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Lei nº 3.353, de 13 de maio de 1888",
                "a": "Planalto",
                "ano": 1888,
                "url": "https://www.planalto.gov.br/ccivil_03/leis/lim/lim3353.htm",
                "nota": "Texto integral."
              },
              {
                "tipo": "artigo",
                "t": "O abolicionismo como movimento social",
                "a": "Angela Alonso",
                "ano": 2014,
                "url": "https://doi.org/10.1590/S0101-33002014000300007",
                "nota": "A tese do livro em forma de artigo."
              },
              {
                "tipo": "aula",
                "t": "Curso Livre Univesp TV: Abolição",
                "a": "Univesp TV",
                "url": "https://www.youtube.com/watch?v=s5JouX1pQME",
                "nota": "Aula curta gravada em estúdio."
              }
            ]
          },
          {
            "id": "hist-brasilimp-10",
            "t": "O fim da monarquia",
            "d": "Em 1889 um golpe militar derrubou um imperador que ainda tinha prestígio popular. Pesaram a questão militar, a insatisfação dos fazendeiros e a propaganda republicana, e a ordem desses fatores varia com o autor.",
            "onde": "Fausto, seções 5.8 e 5.9; Schwarcz e Starling, Brasil: uma biografia, cap. 12, 'Ela vai cair'",
            "fazer": "Procure na Hemeroteca Digital três jornais de 16 de novembro de 1889, de cidades diferentes. Compare manchetes, palavras usadas e o que cada um diz do povo."
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0341",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/FLH0341-%20Hist.%20Brasil%20Imp%C3%A9rio%20-%20Miriam%20Dolhnikoff%202026_2_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/FLH0341%20-%20Hist.%20Brasil%20Imp%C3%A9rio%20-%20P.%20T.%20Machado%202026_0_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0341BRImperioProfaMariaAriza2026_0_0.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://www.edusp.com.br/wp-content/uploads/2018/01/9788531413520.pdf"
        ]
      },
      {
        "id": "hist-americacont",
        "titulo": "América Latina independente",
        "resumo": "Das guerras de independência às transições democráticas: Estados, terra, povos indígenas, revoluções, política de massas e ditaduras.",
        "fontes": [
          {
            "t": "História da América Latina",
            "a": "Maria Ligia Prado e Gabriela Pellegrino",
            "tipo": "livro",
            "isbn": "9788572448321",
            "nota": "Contexto, 2014. Síntese das professoras da área na USP; boa primeira leitura."
          },
          {
            "t": "História da América Latina, vol. 3: da Independência a 1870",
            "a": "Leslie Bethell (org.)",
            "tipo": "livro",
            "isbn": "9788531405877",
            "nota": "Edusp."
          },
          {
            "t": "História da América Latina, vol. 5: de 1870 a 1930",
            "a": "Leslie Bethell (org.)",
            "tipo": "livro",
            "isbn": "9788531406515",
            "nota": "Edusp. México, América Central, Andes e Prata, país por país."
          },
          {
            "t": "História da América Latina, vol. 7: a América Latina após 1930, Estado e política",
            "a": "Leslie Bethell (org.)",
            "tipo": "livro",
            "isbn": "9788531411427",
            "nota": "Edusp."
          },
          {
            "t": "História da América Latina, vol. 9",
            "a": "Leslie Bethell (org.)",
            "tipo": "livro",
            "isbn": "9788531415012",
            "nota": "Edusp. México, América Central, Cuba e países andinos depois de 1930."
          },
          {
            "t": "A Revolução Mexicana",
            "a": "Carlos Alberto Sampaio Barbosa",
            "tipo": "livro",
            "isbn": "9788539300426",
            "nota": "Unesp. Livro curto, indicado pela USP."
          },
          {
            "t": "História da América Independente I e II",
            "a": "USP (Canal USP)",
            "tipo": "aulas",
            "url": "https://www.youtube.com/playlist?list=PLAudUnJeNg4sHFCZigrLB4DSqcgAIEMT2",
            "livre": true,
            "nota": "Dois cursos da graduação gravados em aula. O link abre o primeiro."
          }
        ],
        "passos": [
          {
            "id": "hist-americacont-1",
            "t": "As independências hispano-americanas",
            "d": "A prisão do rei da Espanha por Napoleão em 1808 abriu uma crise de soberania que virou guerra civil. As leituras nacionalistas falam de nações à espera de libertação; a pesquisa recente vê nações criadas no processo.",
            "onde": "Bethell, vol. 3, cap. 1, 'As origens da independência da América espanhola', cap. 2 (México) e cap. 3 (América do Sul); América Independente I, aulas 2 e 3",
            "fazer": "Na Carta da Jamaica, encontre o diagnóstico de Bolívar sobre o passado colonial e suas previsões para cada região. Quais se cumpriram até 1830?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Revoluções de independência na América Hispânica: uma reflexão historiográfica",
                "a": "Maria Elisa Noronha de Sá Mäder",
                "ano": 2008,
                "url": "https://doi.org/10.11606/issn.2316-9141.v0i159p225-241",
                "nota": "Leitura da USP."
              },
              {
                "tipo": "texto",
                "t": "Carta de Jamaica",
                "a": "Simón Bolívar (Wikisource)",
                "ano": 1815,
                "url": "https://es.wikisource.org/wiki/Carta_de_Jamaica",
                "nota": "Em espanhol."
              }
            ]
          },
          {
            "id": "hist-americacont-2",
            "t": "Estados e caudilhos",
            "d": "Depois da independência, unitários e federalistas brigaram por décadas no Prata, e o México perdeu metade do território. Sarmiento explicou Rosas pela natureza do pampa, e o retrato virou arma política.",
            "onde": "Bethell, vol. 3, cap. 7, 'Política, ideologia e sociedade na América espanhola do pós-Independência', e cap. 13 (as repúblicas do Prata); América Independente I, aula 4",
            "fazer": "Leia a introdução de Facundo e liste os pares de oposição usados por Sarmiento. Qual deles esconde um interesse de partido?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Facundo",
                "a": "Domingo Faustino Sarmiento",
                "ano": 1845,
                "url": "https://www.gutenberg.org/ebooks/33267",
                "nota": "Texto integral em espanhol."
              },
              {
                "tipo": "aula",
                "t": "Federalistas e unitários na formação das Províncias Unidas",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=monK7cWdpiQ",
                "nota": "Aula 4 de América Independente I."
              }
            ]
          },
          {
            "id": "hist-americacont-3",
            "t": "Povos indígenas e reformas liberais",
            "d": "As leis liberais extinguiram terras comunais em nome da igualdade, e os exércitos avançaram sobre a Patagônia e o norte do México. As comunidades responderam com processos, alianças e levantes.",
            "onde": "América Independente I, aulas 5 (México), 6 (Peru) e 7 (Argentina); Bethell, vol. 3, cap. 8, \"O México da Independência a 1867\"",
            "fazer": "Escreva uma página comparando o destino das terras comunais no México e no Peru do século XIX. Que papel teve a lei e que papel teve a força?",
            "comp": [
              {
                "tipo": "aula",
                "t": "Pueblos indígenas e a Reforma Liberal no México",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=j3KS3nFe-2Q",
                "nota": "Aula 5 de América Independente I."
              },
              {
                "tipo": "aula",
                "t": "Indígenas da Argentina no século XIX",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=itgAH8mLWMA",
                "nota": "Aula 7 do mesmo curso."
              }
            ]
          },
          {
            "id": "hist-americacont-4",
            "t": "Exportação, imigração e cidades",
            "d": "Entre 1870 e 1930 trigo, cobre, café e petróleo ligaram a região ao mercado mundial. A Argentina recebeu milhões de imigrantes, e Buenos Aires virou uma metrópole com greves gerais.",
            "onde": "Bethell, vol. 5, cap. 1 (o México de Porfírio Díaz), cap. 9, \"O crescimento da economia argentina, c. 1870-1914\", e cap. 10 (sociedade e política na Argentina)",
            "fazer": "Monte uma tabela com o principal produto de exportação, o comprador e a empresa de transporte de cinco países por volta de 1910. Que dependências aparecem?",
            "comp": [
              {
                "tipo": "aula",
                "t": "Os Científicos e a modernização do México no fim do século XIX",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=yciQJByUqyQ",
                "nota": "Aula 10 de América Independente I."
              }
            ]
          },
          {
            "id": "hist-americacont-5",
            "t": "1898, os Estados Unidos e a ideia de América Latina",
            "d": "Com a guerra em Cuba, os Estados Unidos tomaram o lugar da Espanha no Caribe. Intelectuais responderam com a ideia de uma América comum, que por muito tempo não incluiu o Brasil.",
            "onde": "América Independente I, aula 11 (identidades latino-americanas); América Independente II, aula 1, \"A invenção da ideia de América Latina\"",
            "fazer": "Leia Nuestra América e o Corolário Roosevelt. Escreva a resposta que Martí teria dado ao presidente, usando só argumentos do ensaio.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Nuestra América",
                "a": "José Martí (Wikisource)",
                "ano": 1891,
                "url": "https://es.wikisource.org/wiki/Nuestra_Am%C3%A9rica",
                "nota": "Em espanhol."
              },
              {
                "tipo": "texto",
                "t": "Theodore Roosevelt’s Corollary to the Monroe Doctrine",
                "a": "National Archives (Estados Unidos)",
                "ano": 1904,
                "url": "https://www.archives.gov/milestone-documents/roosevelt-corollary",
                "nota": "Texto com contexto e transcrição."
              },
              {
                "tipo": "artigo",
                "t": "O Brasil e a ideia de América Latina em perspectiva histórica",
                "a": "Leslie Bethell",
                "ano": 2009,
                "url": "https://doi.org/10.1590/S0103-21862009000200001",
                "nota": "Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-americacont-6",
            "t": "A Revolução Mexicana",
            "d": "Dez anos de guerra juntaram liberais que queriam eleições e camponeses que queriam terra. Discute-se se foi revolução popular, vitória de uma nova elite ou as duas coisas em momentos diferentes.",
            "onde": "Barbosa, p. 59-128; Bethell, vol. 5, cap. 2, \"A Revolução Mexicana, 1910-1920\"; América Independente II, aula 2, \"A Revolução Mexicana: narrativas e debates\"",
            "fazer": "Trace num mapa as áreas controladas por Zapata, Villa, Carranza e Obregón em 1914 e em 1917. Explique em uma página o que decidiu a guerra.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Plan de Ayala",
                "a": "Emiliano Zapata e outros (Orden Jurídico Nacional, México)",
                "ano": 1911,
                "url": "https://www.ordenjuridico.gob.mx/Constitucion/CH8.pdf",
                "nota": "O programa agrário zapatista. Leitura da USP."
              },
              {
                "tipo": "aula",
                "t": "A Revolução Mexicana: narrativas e debates",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=CQBHummV4Kg",
                "nota": "Aula 2 de América Independente II."
              }
            ]
          },
          {
            "id": "hist-americacont-7",
            "t": "Política de massas e populismo",
            "d": "Perón, Cárdenas e Vargas incorporaram trabalhadores urbanos com direitos e tutela. Populismo é um termo disputado: conceito para uns, acusação para outros.",
            "onde": "Bethell, vol. 7, cap. 2 (democracia) e cap. 4 (a classe trabalhadora urbana); vol. 9, cap. 1 (México, c. 1930-1946); América Independente II, aula 6, \"Peronismo e política de massas\"",
            "fazer": "Escolha três definições de populismo e aplique cada uma a Perón e a Cárdenas. Alguma serve aos dois sem ajuste?",
            "comp": [
              {
                "tipo": "aula",
                "t": "Peronismo e política de massas",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=KjjG454JuBQ",
                "nota": "Aula 6 de América Independente II."
              }
            ]
          },
          {
            "id": "hist-americacont-8",
            "t": "A Revolução Cubana e as guerrilhas",
            "d": "Cuba passou em três anos da queda de um ditador ao alinhamento com a União Soviética. O exemplo inspirou guerrilhas e serviu de justificativa para golpes em toda a região.",
            "onde": "Bethell, vol. 9, cap. 4 (Cuba, c. 1930-1959) e cap. 5 (Cuba, 1959-c. 1990); vol. 7, cap. 6 (a esquerda)",
            "fazer": "Faça uma cronologia de 1959 a 1962 com decisões de Havana, Washington e Moscou. Discuta se o alinhamento com a União Soviética era previsível em 1959.",
            "comp": [
              {
                "tipo": "texto",
                "t": "History Will Absolve Me",
                "a": "Fidel Castro (Marxists Internet Archive)",
                "ano": 1953,
                "url": "https://www.marxists.org/history/cuba/archive/castro/1953/10/16.htm",
                "nota": "O discurso de defesa, anterior à revolução. Leitura da USP."
              },
              {
                "tipo": "aula",
                "t": "Experiências revolucionárias: Cuba e Nicarágua",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=aOH0pgmRg6I",
                "nota": "Aula 8 de América Independente II."
              },
              {
                "tipo": "artigo",
                "t": "A recepção da Revolução Cubana no Brasil: a historiografia brasileira",
                "a": "Claudia Wasserman",
                "ano": 2007,
                "url": "https://doi.org/10.61490/eial.v18i2.574",
                "nota": "Como historiadores brasileiros escreveram sobre Cuba."
              }
            ]
          },
          {
            "id": "hist-americacont-9",
            "t": "Golpes e terrorismo de Estado",
            "d": "No Chile e na Argentina os militares prometeram ordem e mataram ou fizeram desaparecer milhares de pessoas. Documentos liberados nos Estados Unidos mostram o que Washington sabia e apoiou.",
            "onde": "Bethell, vol. 7, cap. 3 (os militares na política); vol. 9, cap. 14 (Chile, 1958-c. 1990); América Independente II, aulas 10 (Chile) e 11, \"Ditaduras militares: história e memória\"",
            "fazer": "Escolha um documento do arquivo sobre o Chile e descreva autor, destinatário, data e trechos censurados. O que ele prova e o que só sugere?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Chile and the United States: Declassified Documents Relating to the Military Coup",
                "a": "National Security Archive",
                "ano": 1998,
                "url": "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB8/nsaebb8i.htm",
                "nota": "Seleção de documentos digitalizados."
              },
              {
                "tipo": "texto",
                "t": "Últimas palavras à nação",
                "a": "Salvador Allende",
                "ano": 1973,
                "url": "https://www.marxists.org/portugues/allende/1973/09/11.htm",
                "nota": "O discurso de 11 de setembro, em português."
              }
            ]
          },
          {
            "id": "hist-americacont-10",
            "t": "Transições, memória e justiça",
            "d": "As saídas das ditaduras combinaram derrota, pacto e pressão nas ruas. A Argentina julgou as juntas em 1985; o Chile conviveu com Pinochet senador; cada caminho moldou a memória.",
            "onde": "Bethell, vol. 7, cap. 2, \"A democracia na América Latina após 1930\", parte final; Prado e Pellegrino, capítulos finais",
            "fazer": "Leia um capítulo do relatório Nunca más e descreva como os testemunhos são apresentados e verificados. Compare com o método da Comissão da Verdade brasileira em meia página.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Nunca más",
                "a": "Conadep",
                "ano": 1984,
                "url": "http://www.desaparecidos.org/arg/conadep/nuncamas/",
                "nota": "Relatório da comissão argentina sobre desaparecidos, em espanhol."
              },
              {
                "tipo": "artigo",
                "t": "Política e tempo presente na historiografia das ditaduras do Cone Sul da América Latina",
                "a": "Hernán Ramírez",
                "ano": 2012,
                "url": "https://doi.org/10.5965/2175180304012012071",
                "nota": "Balanço dos estudos e de suas disputas."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0351",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0351HistAmContempI%20Profa%20Stella%202026_0_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/2027-Ame%CC%81rica%20Contempora%CC%82nea%20-%20Ju%CC%81lio.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Purdy_Amer_Ind_II_2026.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Programa%20Am%C3%A9rica%20Independente%20II%20-%202o%20sem%202026%20-%20Stella%20Maris%20S%20Franco.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://www.edusp.com.br/wp-content/uploads/2018/02/9788531405877.pdf",
          "https://www.edusp.com.br/wp-content/uploads/2018/02/9788531406515.pdf",
          "https://www.edusp.com.br/wp-content/uploads/2018/02/9788531411427.pdf",
          "https://www.edusp.com.br/wp-content/uploads/2018/02/9788531415012.pdf"
        ]
      },
      {
        "id": "hist-seculo20",
        "titulo": "O século XX",
        "resumo": "Guerras mundiais, revoluções, fascismo, genocídios, Guerra Fria e descolonização, de 1914 ao fim da União Soviética.",
        "fontes": [
          {
            "t": "Era dos extremos: o breve século XX, 1914-1991",
            "a": "Eric Hobsbawm",
            "tipo": "livro",
            "isbn": "9788571644687",
            "nota": "Companhia das Letras. Fio do tópico. O autor era comunista e diz isso; leia com Snyder ao lado."
          },
          {
            "t": "World History, Volume 2: from 1400",
            "a": "OpenStax",
            "tipo": "livro",
            "isbn": "9781711471433",
            "url": "https://openstax.org/details/books/world-history-volume-2",
            "livre": true,
            "nota": "Caps. 11 a 15. Equilibra o peso da Europa nos outros livros. Em inglês."
          },
          {
            "t": "A Revolução Russa",
            "a": "Sheila Fitzpatrick",
            "tipo": "livro",
            "isbn": "9788593828140",
            "nota": "Todavia, 2017. Síntese social e política, de fevereiro de 1917 aos expurgos."
          },
          {
            "t": "Anatomia do fascismo",
            "a": "Robert O. Paxton",
            "tipo": "livro",
            "isbn": "9786555480849",
            "nota": "Paz e Terra, 2ª ed., 2023."
          },
          {
            "t": "Terras de sangue: a Europa entre Hitler e Stalin",
            "a": "Timothy Snyder",
            "tipo": "livro",
            "isbn": "9788501083890",
            "nota": "Record, 2012. Mortes em massa na Polônia, na Ucrânia, na Bielorrússia e nos países bálticos."
          },
          {
            "t": "Homens comuns: o Batalhão de Polícia da Reserva 101 e a Solução Final na Polônia",
            "a": "Christopher R. Browning",
            "tipo": "livro",
            "isbn": "9788595071995",
            "nota": "Estudo de caso sobre como policiais de meia-idade passaram a matar."
          },
          {
            "t": "HIST 202: European Civilization, 1648-1945",
            "a": "John Merriman (Yale)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/history/hist-202",
            "livre": true,
            "nota": "Aulas 16 a 24. Em inglês, com transcrição."
          }
        ],
        "passos": [
          {
            "id": "hist-seculo20-1",
            "t": "As origens da Primeira Guerra",
            "d": "Fritz Fischer atribuiu a guerra aos planos de Berlim. Christopher Clark distribui a responsabilidade entre as capitais, e a discussão continua aberta.",
            "onde": "OpenStax World History, vol. 2, seções 11.1 e 11.2; HIST 202, aula 16, \"The Coming of the Great War\"",
            "fazer": "Faça a cronologia de 28 de junho a 4 de agosto de 1914, com a decisão de cada governo. Marque o último ponto em que a guerra geral ainda era evitável e defenda a escolha.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Cem anos de historiografia da Primeira Guerra Mundial: entre história transnacional e política nacional",
                "a": "Sílvia Correia",
                "ano": 2014,
                "url": "https://doi.org/10.1590/2237-101x015029011",
                "nota": "Mostra como a explicação mudou a cada geração."
              },
              {
                "tipo": "palestra",
                "t": "Sleepwalkers: How Europe Went to War in 1914",
                "a": "Christopher Clark (Gresham College)",
                "url": "https://www.youtube.com/watch?v=6snYQFcyiyg",
                "nota": "A tese dele em uma hora."
              }
            ]
          },
          {
            "id": "hist-seculo20-2",
            "t": "Guerra total e genocídio dos armênios",
            "d": "Trincheiras, economia de guerra e colônias mobilizadas. No Império Otomano, o governo deportou e massacrou os armênios, caso reconhecido como genocídio pelos especialistas e negado até hoje pela Turquia.",
            "onde": "Hobsbawm, cap. 1, 'A era da guerra total'; HIST 202, aula 17, 'War in the Trenches'; OpenStax World History, vol. 2, seções 11.3 e 11.4",
            "fazer": "Escreva uma página sobre como se prova intenção num genocídio, usando o caso armênio. Que tipos de fonte sustentam a conclusão?",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Armenian Genocide (1915-16): Overview",
                "a": "United States Holocaust Memorial Museum",
                "url": "https://encyclopedia.ushmm.org/content/en/article/the-armenian-genocide-1915-16-overview",
                "nota": "Verbete curto, em inglês."
              }
            ]
          },
          {
            "id": "hist-seculo20-3",
            "t": "As revoluções russas de 1917",
            "d": "O czarismo caiu em fevereiro, e os bolcheviques tomaram o poder em outubro. Debate-se quanto houve de golpe de partido e quanto de revolução operária, camponesa e de soldados.",
            "onde": "Fitzpatrick, cap. 2 (as revoluções de fevereiro e outubro) e cap. 3 (a guerra civil); HIST 202, aula 19, \"The Romanovs and the Russian Revolution\"",
            "fazer": "Leia as Teses de Abril e liste o que Lenin rejeita da política do próprio partido. Depois explique por que a posição ganhou apoio entre abril e outubro.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Teses de Abril",
                "a": "Lenin (Marxists Internet Archive)",
                "ano": 1917,
                "url": "https://www.marxists.org/portugues/lenin/1917/04/04_teses.htm",
                "nota": "Título completo: Sobre as tarefas do proletariado na presente revolução."
              }
            ]
          },
          {
            "id": "hist-seculo20-4",
            "t": "Stalinismo, coletivização e fome",
            "d": "A coletivização forçada provocou fome em massa, com milhões de mortos na Ucrânia e no Cazaquistão. Historiadores concordam sobre a responsabilidade do regime e divergem sobre chamá-la de genocídio.",
            "onde": "Fitzpatrick, cap. 5 (a revolução de Stalin); Snyder, cap. 1 (as fomes soviéticas); HIST 202, aula 21, 'Stalinism'",
            "fazer": "Monte dois parágrafos: o argumento de quem usa o termo genocídio para a fome ucraniana e o de quem prefere outro. Diga que documento decidiria a questão.",
            "comp": [
              {
                "tipo": "aula",
                "t": "The Making of Modern Ukraine, class 15: Ukrainization, Famine, Terror",
                "a": "Timothy Snyder (Yale)",
                "ano": 2022,
                "url": "https://www.youtube.com/watch?v=1dy7Mrqy1AY",
                "nota": "Os anos 1920 e 1930 na Ucrânia."
              },
              {
                "tipo": "texto",
                "t": "Speech to the 20th Congress of the C.P.S.U.",
                "a": "Nikita Khrushchev",
                "ano": 1956,
                "url": "https://www.marxists.org/archive/khrushchev/1956/02/24.htm",
                "nota": "O relatório secreto. Observe o que ele denuncia e o que omite."
              }
            ]
          },
          {
            "id": "hist-seculo20-5",
            "t": "Crise liberal e fascismo",
            "d": "A depressão de 1929 acelerou a queda de democracias já fracas. Paxton propõe definir o fascismo pelo que os movimentos fizeram em cada etapa, das ruas ao governo.",
            "onde": "Hobsbawm, cap. 3, 'Rumo ao abismo econômico', e cap. 4, 'A queda do liberalismo'; Paxton, caps. 2 a 5 e cap. 8 ('O que é fascismo?'); HIST 202, aula 22, 'Fascists'",
            "fazer": "Aplique a definição de Paxton à Itália de 1922 e à Alemanha de 1933. Que papel tiveram os conservadores na chegada ao poder em cada caso?",
            "comp": [
              {
                "tipo": "aula",
                "t": "A emergência do fascismo na Europa",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=xZegADR9nx4",
                "nota": "Aula 6 do curso de história das relações internacionais."
              },
              {
                "tipo": "texto",
                "t": "What is Fascism",
                "a": "Benito Mussolini (Fordham)",
                "ano": 1932,
                "url": "https://sourcebooks.fordham.edu/mod/mussolini-fascism.asp",
                "nota": "O regime explicando a si mesmo. Trecho em inglês."
              }
            ]
          },
          {
            "id": "hist-seculo20-6",
            "t": "Segunda Guerra e Holocausto",
            "d": "O extermínio de seis milhões de judeus começou com fuzilamentos no leste e seguiu nas câmaras de gás. Browning explica os executores pela pressão do grupo e pela obediência; Daniel Goldhagen respondeu com o antissemitismo alemão.",
            "onde": "Snyder, caps. 6 a 8; Browning, caps. 7 e 8 (o massacre de Józefów) e cap. 18 (\"Homens comuns\"); OpenStax World History, vol. 2, seção 13.2",
            "fazer": "Leia o protocolo de Wannsee e sublinhe os eufemismos. Escreva uma página sobre o que a linguagem burocrática revela da divisão de tarefas.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Protocolo da Conferência de Wannsee",
                "a": "Avalon Project (Yale)",
                "ano": 1942,
                "url": "https://avalon.law.yale.edu/imt/wannsee.asp",
                "nota": "Tradução inglesa usada em Nuremberg."
              },
              {
                "tipo": "texto",
                "t": "Introdução ao Holocausto",
                "a": "United States Holocaust Memorial Museum",
                "url": "https://encyclopedia.ushmm.org/content/pt-br/article/introduction-to-the-holocaust",
                "nota": "Em português."
              },
              {
                "tipo": "artigo",
                "t": "Historiografia e negação do Holocausto: o caso Lipstadt vs. Irving",
                "a": "Wallace Guilherme Soares de Brito",
                "ano": 2020,
                "url": "https://doi.org/10.14393/reprim-v5n10a2020-58373",
                "nota": "Como um tribunal examinou o método de um negacionista."
              }
            ]
          },
          {
            "id": "hist-seculo20-7",
            "t": "A Guerra Fria",
            "d": "Dois blocos armados evitaram o confronto direto e levaram a guerra para a Coreia, o Vietnã e Angola. O telegrama de George Kennan, de 1946, fundamentou a política americana de contenção.",
            "onde": "Hobsbawm, cap. 8, 'Guerra Fria'; OpenStax World History, vol. 2, seções 14.1 e 14.2",
            "fazer": "No telegrama de Kennan, separe o que é observação do que é inferência sobre as intenções soviéticas. Que fontes soviéticas você pediria para testá-lo?",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Long Telegram",
                "a": "George Kennan (National Security Archive)",
                "ano": 1946,
                "url": "https://nsarchive2.gwu.edu/coldwar/documents/episode-1/kennan.htm",
                "nota": "Texto integral, de fevereiro de 1946."
              },
              {
                "tipo": "aula",
                "t": "As origens da Guerra Fria",
                "a": "Felipe Pereira Loureiro (Canal USP)",
                "url": "https://www.youtube.com/watch?v=HsAf_ObU9aM",
                "nota": "Aula 10 do curso de história das relações internacionais. Cinco partes."
              }
            ]
          },
          {
            "id": "hist-seculo20-8",
            "t": "Descolonização",
            "d": "Entre 1945 e 1975 dezenas de países ficaram independentes, uns por negociação, outros depois de guerras como as da Argélia e de Angola. Bandung tentou abrir um caminho fora dos dois blocos.",
            "onde": "Hobsbawm, cap. 7, 'O fim dos impérios'; OpenStax World History, vol. 2, seções 14.3, 'The Non-Aligned Movement', e 14.4, 'Global Tensions and Decolonization'",
            "fazer": "Faça um mapa com a data de independência dos países africanos e asiáticos e distinga guerra e negociação. Que fatores separam os dois grupos?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Declaration on the Granting of Independence to Colonial Countries and Peoples",
                "a": "Nações Unidas",
                "ano": 1960,
                "url": "https://legal.un.org/avl/ha/dicc/dicc.html",
                "nota": "Resolução 1514 da Assembleia Geral, com histórico em inglês."
              },
              {
                "tipo": "aula",
                "t": "A emergência do Terceiro Mundo e as relações internacionais",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=YBV2liTyLVA",
                "nota": "Aula 12 do curso de história das relações internacionais."
              },
              {
                "tipo": "texto",
                "t": "Discurso de abertura da Conferência de Bandung",
                "a": "Sukarno (Fordham)",
                "ano": 1955,
                "url": "https://sourcebooks.fordham.edu/mod/1955sukarno-bandong.asp",
                "nota": "Em inglês."
              }
            ]
          },
          {
            "id": "hist-seculo20-9",
            "t": "Anos dourados e revolução social",
            "d": "O crescimento do pós-guerra esvaziou o campo em boa parte do mundo, levou mulheres ao trabalho assalariado e multiplicou os estudantes. Foi também a época das revoltas de 1968.",
            "onde": "Hobsbawm, cap. 9, 'Os anos dourados', cap. 10 (a revolução social) e cap. 11 (a revolução cultural)",
            "fazer": "Reúna para o Brasil, entre 1950 e 1980, a população urbana, as matrículas no ensino superior e a participação feminina no trabalho. Compare o ritmo com o que Hobsbawm descreve."
          },
          {
            "id": "hist-seculo20-10",
            "t": "Fim do bloco soviético e novas violências",
            "d": "Em 1989 regimes do leste europeu caíram em poucos meses, e a União Soviética se desfez em 1991. Três anos depois, um genocídio em Ruanda matou centenas de milhares de tutsis diante da inação internacional.",
            "onde": "Hobsbawm, cap. 14 (as décadas de crise) e cap. 16 (o fim do socialismo); HIST 202, aula 24, 'The Collapse of Communism and Global Challenges'; OpenStax World History, vol. 2, seção 14.5",
            "fazer": "Hobsbawm encerra o século em 1991. Escreva um ensaio de duas páginas propondo outro recorte e justificando com três acontecimentos fora da Europa.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Historical background: the genocide in Rwanda",
                "a": "Nações Unidas",
                "url": "https://www.un.org/en/preventgenocide/rwanda/historical-background.shtml",
                "nota": "Inclui o papel da própria ONU."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0331",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/artcurso34.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Datas%20e%20as%20aulas%20previstas%20Histo%CC%81ria%20contempora%CC%82nea%20II%20semestre%202026.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://oyc.yale.edu/history/hist-202",
          "https://openstax.org/details/books/world-history-volume-2",
          "https://en.wikipedia.org/wiki/The_Age_of_Extremes"
        ]
      },
      {
        "id": "hist-brasilrep1",
        "titulo": "Brasil República I: 1889 a 1945",
        "resumo": "Da proclamação ao fim do Estado Novo: cidadania negada, oligarquias, pós-abolição, revoltas, Revolução de 1930 e Era Vargas.",
        "fontes": [
          {
            "t": "História do Brasil",
            "a": "Boris Fausto",
            "tipo": "livro",
            "isbn": "9788531413520",
            "nota": "Edusp, 14ª ed. Caps. 6 e 7."
          },
          {
            "t": "Brasil: uma biografia",
            "a": "Lilia Moritz Schwarcz e Heloisa Starling",
            "tipo": "livro",
            "isbn": "9788535925661",
            "nota": "Companhia das Letras. Caps. 13 e 14."
          },
          {
            "t": "Os bestializados: o Rio de Janeiro e a República que não foi",
            "a": "José Murilo de Carvalho",
            "tipo": "livro",
            "isbn": "9788535930870",
            "nota": "Companhia das Letras. Participação política na capital nos primeiros anos do regime."
          },
          {
            "t": "Coronelismo, enxada e voto",
            "a": "Victor Nunes Leal",
            "tipo": "livro",
            "isbn": "9788535921304",
            "nota": "Companhia das Letras, 7ª ed. Clássico de 1949."
          },
          {
            "t": "A Revolta da Vacina: mentes insanas em corpos rebeldes",
            "a": "Nicolau Sevcenko",
            "tipo": "livro",
            "isbn": "9788539307203",
            "nota": "Unesp, 2018. Curto; a USP pede a leitura integral."
          },
          {
            "t": "A invenção do trabalhismo",
            "a": "Angela de Castro Gomes",
            "tipo": "livro",
            "isbn": "9788522509065",
            "nota": "Editora FGV. O ISBN é do e-book; as páginas citadas são da 3ª ed. impressa, de 2005."
          },
          {
            "t": "História do Brasil Independente II",
            "a": "Marcos Napolitano (Canal USP)",
            "tipo": "aulas",
            "url": "https://www.youtube.com/watch?v=F82MJ4nXiic&list=PLAudUnJeNg4s-4VovmXIdTvgsFberfNEq",
            "livre": true,
            "nota": "Curso da graduação, gravado em aula. Aulas 1 a 5 neste tópico."
          }
        ],
        "passos": [
          {
            "id": "hist-brasilrep1-1",
            "t": "A proclamação e a República sem povo",
            "d": "Militares, fazendeiros e republicanos de várias correntes derrubaram a monarquia com pouca participação popular. Carvalho mostra o povo do Rio longe das urnas e ativo em outros espaços; pesquisas recentes investigam o medo que libertos tinham do novo regime.",
            "onde": "Fausto, cap. 6, 'A Primeira República', seções 6.1 a 6.5; Carvalho, 'República e cidadanias' e 'Cidadãos inativos: a abstenção eleitoral'; Canal USP, aula 1",
            "fazer": "Na Constituição de 1891, encontre quem fica fora do eleitorado. Compare com a regra do Império depois de 1881 e diga o que mudou de fato.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Constituição de 1891",
                "a": "Presidência da República",
                "ano": 1891,
                "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao91.htm",
                "nota": "Veja o artigo 70."
              },
              {
                "tipo": "artigo",
                "t": "Teodoro Sampaio e Rui Barbosa no tabuleiro da política",
                "a": "Wlamyra Albuquerque",
                "ano": 2015,
                "url": "https://doi.org/10.1590/1806-93472015v35n69005",
                "nota": "Homens de cor e alianças na transição. Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-brasilrep1-2",
            "t": "Pós-abolição",
            "d": "Libertos e descendentes disputaram terra, trabalho, escola e respeito num país que preferiu subsidiar imigrantes europeus. Festas, jornais e clubes negros fizeram política fora dos partidos.",
            "onde": "Canal USP, aula 5, 'Variáveis da dupla exclusão: mulheres e negros'; Schwarcz e Starling, cap. 13, 'A Primeira República e o povo nas ruas'",
            "fazer": "Procure notícias do 13 de Maio em jornais de 1890, 1900 e 1910 na Hemeroteca Digital. Quem organiza a festa e que Abolição é celebrada?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "É chegada \"a ocasião da negrada bumbar\": comemorações da abolição, música e política na Primeira República",
                "a": "Martha Abreu e Carolina Vianna Dantas",
                "ano": 2011,
                "url": "https://doi.org/10.1590/S0104-87752011000100005",
                "nota": "Leitura da USP."
              },
              {
                "tipo": "aula",
                "t": "Variáveis da dupla exclusão: mulheres e negros",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=onPCcUA0bsQ",
                "nota": "Aula 5 de História do Brasil Independente II."
              }
            ]
          },
          {
            "id": "hist-brasilrep1-3",
            "t": "Coronelismo e federalismo oligárquico",
            "d": "Leal explica o coronel como sinal de fraqueza: ele troca votos por verbas e cargos do governo estadual. A imagem de um revezamento estável entre São Paulo e Minas também foi revista.",
            "onde": "Leal, cap. 1, 'Indicações sobre a estrutura e o processo do coronelismo'; Fausto, seções 6.7 a 6.9; Canal USP, aula 2",
            "fazer": "Desenhe o circuito de trocas descrito por Leal entre eleitor, coronel, governador e presidente. Em que ponto uma derrota eleitoral quebraria o circuito?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Estado e oligarquias na Primeira República: um balanço das principais tendências historiográficas",
                "a": "Marieta de Moraes Ferreira e Surama Conde Sá Pinto",
                "ano": 2017,
                "url": "https://doi.org/10.1590/TEM-1980-542X2017v230301",
                "nota": "Resume o debate sobre a política do café com leite."
              }
            ]
          },
          {
            "id": "hist-brasilrep1-4",
            "t": "Canudos, Vacina, Chibata",
            "d": "O Exército destruiu Canudos em 1897; a capital se levantou contra a vacinação obrigatória em 1904; marinheiros negros tomaram navios contra o açoite em 1910. Cada caso foi descrito na época como atraso ou loucura.",
            "onde": "Sevcenko, livro inteiro; Fausto, seção 6.11, sobre os movimentos sociais",
            "fazer": "Escolha um trecho de 'A luta', em Os sertões, e mostre onde Euclides da Cunha repete as teorias raciais da época e onde o que ele viu as contraria.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Os sertões",
                "a": "Euclides da Cunha (Wikisource)",
                "ano": 1902,
                "url": "https://pt.wikisource.org/wiki/Os_Sert%C3%B5es",
                "nota": "Três partes: 'A terra', 'O homem' e 'A luta'."
              },
              {
                "tipo": "artigo",
                "t": "A imprensa e o contexto da Revolta da Chibata: história e historiografia",
                "a": "Tania Maria Bessone",
                "ano": 2010,
                "url": "https://doi.org/10.5433/1984-3356.2010v3n0p11",
                "nota": "Compara o que os jornais disseram e o que os historiadores acharam."
              }
            ]
          },
          {
            "id": "hist-brasilrep1-5",
            "t": "Café, imigrantes e operários",
            "d": "O café financiou ferrovias, cidades e fábricas. Trabalhadores nacionais e imigrantes fizeram sindicatos, imprensa própria e a greve geral de 1917 em São Paulo.",
            "onde": "Fausto, seção 6.10, sobre as mudanças socioeconômicas, e 6.11; Gomes, capítulos iniciais, sobre a formação da identidade operária",
            "fazer": "Monte um dossiê da greve de 1917 com um jornal operário e um jornal comercial. Compare número de grevistas, causas e quem é culpado pela violência.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Greve geral de 1917",
                "a": "Matheus Barrientos Ferreira",
                "ano": 2025,
                "url": "https://doi.org/10.53000/hs.v19i27/28.5283",
                "nota": "A greve vista pelo jornal anarquista A Plebe."
              }
            ]
          },
          {
            "id": "hist-brasilrep1-6",
            "t": "Modernismo e identidade nacional",
            "d": "Entre 1922 e os anos 1940, artistas e intelectuais procuraram o que seria brasileiro e foram buscar a resposta no samba, no barroco e na mestiçagem. O Estado adotou parte desse repertório.",
            "onde": "Canal USP, aula 4, 'Intelectuais e brasilidade moderna: do modernismo ao Estado Novo'; Schwarcz e Starling, cap. 14, 'Samba, malandragem e muito autoritarismo na gênese do Brasil moderno'",
            "fazer": "Compare dois sambas gravados entre 1935 e 1942, um sobre malandragem e outro sobre trabalho. Descubra o que a censura exigia e relacione com as letras.",
            "comp": [
              {
                "tipo": "aula",
                "t": "Intelectuais e \"brasilidade moderna\": do modernismo ao Estado Novo",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=MEPaS8-dyvs",
                "nota": "Aula 4 de História do Brasil Independente II."
              }
            ]
          },
          {
            "id": "hist-brasilrep1-7",
            "t": "A crise dos anos 1920 e a Revolução de 1930",
            "d": "Tenentes, oligarquias dissidentes e a quebra do café se juntaram contra São Paulo. A tese de uma revolução da burguesia industrial perdeu força diante de explicações centradas na divisão das elites regionais.",
            "onde": "Fausto, seções 6.12, sobre o processo político dos anos 1920, e 6.13, sobre a Revolução de 1930; Canal USP, aula 3, parte 1",
            "fazer": "Escreva uma página respondendo se 1930 foi uma revolução. Defina o termo na primeira frase e sustente a resposta com dois fatos de antes e dois de depois de outubro.",
            "comp": [
              {
                "tipo": "aula",
                "t": "A Era Vargas 1930-1945",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=UQOdfG8rjXg",
                "nota": "Aula 3 de História do Brasil Independente II."
              }
            ]
          },
          {
            "id": "hist-brasilrep1-8",
            "t": "Voto feminino, Constituinte e radicalização",
            "d": "O Código Eleitoral de 1932 deu o voto às mulheres e criou a Justiça Eleitoral. Entre 1932 e 1937 o país teve guerra civil em São Paulo, uma Constituição, a Ação Integralista e a Aliança Nacional Libertadora.",
            "onde": "Fausto, seções 7.2, sobre a centralização, 7.6, sobre o processo político de 1930 a 1934, e 7.7, sobre a gestação do Estado Novo",
            "fazer": "Faça uma linha do tempo de 1932 a 1937 com avanços e recuos da participação política. Marque o momento em que o fechamento ficou provável e justifique.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Breves considerações sobre a conquista do voto feminino no Brasil",
                "a": "Mônica Karawejczyk",
                "ano": 2010,
                "url": "https://doi.org/10.9771/rvh.v3i1.48903",
                "nota": "Da campanha das sufragistas ao Código Eleitoral de 1932."
              },
              {
                "tipo": "artigo",
                "t": "O pensamento corporativo em Miguel Reale: leituras do fascismo italiano no integralismo brasileiro",
                "a": "João Fábio Bertonha",
                "ano": 2013,
                "url": "https://doi.org/10.1590/S0102-01882013000200013",
                "nota": "Quanto o integralismo deve ao fascismo."
              }
            ]
          },
          {
            "id": "hist-brasilrep1-9",
            "t": "O Estado Novo",
            "d": "Em 1937 Vargas fechou o Congresso com uma Constituição outorgada e um plano comunista forjado como pretexto. Censura, polícia política e propaganda conviveram com siderurgia e legislação social.",
            "onde": "Fausto, seção 7.8, sobre o Estado Novo; Schwarcz e Starling, cap. 14",
            "fazer": "Leia o preâmbulo e os artigos 73 e 186 da Constituição de 1937. Que poderes ela concentra no presidente e como justifica a emergência?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Constituição de 1937",
                "a": "Presidência da República",
                "ano": 1937,
                "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao37.htm",
                "nota": "Texto integral da Carta outorgada."
              }
            ]
          },
          {
            "id": "hist-brasilrep1-10",
            "t": "Trabalhismo",
            "d": "A CLT, de 1943, reuniu leis obtidas em décadas de luta e as apresentou como doação do presidente. Gomes propõe um pacto: os trabalhadores aderiram porque havia ganhos e também porque o discurso retomava valores deles.",
            "onde": "Gomes, 'A lógica do quem tem ofício, tem benefício' (p. 175-188) e 'A invenção do trabalhismo' (p. 211-236); Fausto, seção 7.4, sobre a política trabalhista",
            "fazer": "Escolha um direito da CLT e rastreie leis e greves anteriores que já o pediam. Discuta em uma página quem pode reivindicar a autoria.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Consolidação das Leis do Trabalho",
                "a": "Presidência da República",
                "ano": 1943,
                "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm",
                "nota": "O texto compilado traz as mudanças posteriores."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0342",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0342-2025_2_ProgramaBrasilRepublica_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Hist%C3%B3ria%20do%20Brasil%20Rep%C3%BAblica.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0342GeralBrasilRep-Napolitano.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Programa%20Optativa%20Douglas.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://www.edusp.com.br/wp-content/uploads/2018/01/9788531413520.pdf"
        ]
      },
      {
        "id": "hist-brasilrep2",
        "titulo": "Brasil República II: de 1945 ao presente",
        "resumo": "A democracia de 1946, o golpe de 1964, a ditadura, a Constituição de 1988 e a Nova República, com os debates que seguem abertos.",
        "fontes": [
          {
            "t": "História do Brasil",
            "a": "Boris Fausto",
            "tipo": "livro",
            "isbn": "9788531413520",
            "nota": "Edusp, 14ª ed. Caps. 8 a 12; o 12 é de Sérgio Fausto."
          },
          {
            "t": "Brasil: uma biografia",
            "a": "Lilia Moritz Schwarcz e Heloisa Starling",
            "tipo": "livro",
            "isbn": "9788535925661",
            "nota": "Companhia das Letras. Caps. 15 a 18."
          },
          {
            "t": "1964: história do regime militar brasileiro",
            "a": "Marcos Napolitano",
            "tipo": "livro",
            "isbn": "9788572448260",
            "nota": "Contexto, 2014. Doze capítulos, em ordem quase cronológica."
          },
          {
            "t": "Passados presentes: o golpe de 1964 e a ditadura militar",
            "a": "Rodrigo Patto Sá Motta",
            "tipo": "livro",
            "isbn": "9786559790326",
            "nota": "Zahar, 2021. Cada capítulo responde a uma polêmica pública com pesquisa."
          },
          {
            "t": "História do Brasil contemporâneo: da morte de Vargas aos dias atuais",
            "a": "Carlos Fico",
            "tipo": "livro",
            "isbn": "9788572449359",
            "nota": "Contexto, 2015. Síntese curta."
          },
          {
            "t": "Relatório da Comissão Nacional da Verdade",
            "a": "Comissão Nacional da Verdade",
            "tipo": "texto",
            "url": "https://www.gov.br/memoriasreveladas/pt-br/assuntos/comissoes-da-verdade/cnv",
            "livre": true,
            "nota": "Três volumes, de 2014. O volume 3 traz a ficha de cada morto ou desaparecido reconhecido."
          },
          {
            "t": "História do Brasil Independente II",
            "a": "Marcos Napolitano (Canal USP)",
            "tipo": "aulas",
            "url": "https://www.youtube.com/watch?v=qJnCQXEZyz8&list=PLAudUnJeNg4s-4VovmXIdTvgsFberfNEq",
            "livre": true,
            "nota": "Aulas 6 a 11 neste tópico."
          }
        ],
        "passos": [
          {
            "id": "hist-brasilrep2-1",
            "t": "A democracia de 1946",
            "d": "Voto em expansão, partidos nacionais e sindicatos fortes, com analfabetos sem voto e o Partido Comunista cassado em 1947. Uma linha de interpretação viu ali manipulação populista; outra vê uma democracia que se consolidava.",
            "onde": "Fausto, seções 8.1 a 8.3; Schwarcz e Starling, cap. 15, 'Yes, nós temos democracia'; Canal USP, aula 6",
            "fazer": "Resuma em um parágrafo a tese de Gomes e Ferreira sobre o período. Depois escreva a melhor objeção usando a exclusão dos analfabetos.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Brasil, 1945-1964: uma democracia representativa em consolidação",
                "a": "Angela de Castro Gomes e Jorge Ferreira",
                "ano": 2018,
                "url": "https://doi.org/10.34019/2594-8296.2018.v24.20880",
                "nota": "Leitura da USP."
              },
              {
                "tipo": "texto",
                "t": "Constituição de 1946",
                "a": "Presidência da República",
                "ano": 1946,
                "url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao46.htm",
                "nota": "Texto integral."
              }
            ]
          },
          {
            "id": "hist-brasilrep2-2",
            "t": "De Vargas a Juscelino",
            "d": "O segundo governo Vargas criou a Petrobras e terminou em suicídio. Juscelino governou entre tentativas de golpe, indústria automobilística, Brasília e inflação.",
            "onde": "Fausto, seções 8.4 a 8.6; Fico, trecho sobre o governo Juscelino; Schwarcz e Starling, cap. 16, 'Os anos 1950-1960: a bossa, a democracia e o país subdesenvolvido'",
            "fazer": "Leia a carta-testamento e separe as acusações, os feitos reivindicados e o apelo final. Que grupos políticos ela tenta unir?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Carta-testamento",
                "a": "Getúlio Vargas (Câmara dos Deputados)",
                "ano": 1954,
                "url": "https://www2.camara.leg.br/atividade-legislativa/plenario/discursos/escrevendohistoria/getulio-vargas/carta-testamento-de-getulio-vargas",
                "nota": "Historiadores discutem a participação de José Soares Maciel Filho na redação."
              },
              {
                "tipo": "aula",
                "t": "Cultura e engajamento nos anos 1950 e 1960",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=SFGohmKEccA",
                "nota": "Aula 7 de História do Brasil Independente II."
              }
            ]
          },
          {
            "id": "hist-brasilrep2-3",
            "t": "Jânio, Jango e as reformas de base",
            "d": "A renúncia de Jânio Quadros abriu a crise da posse de Goulart. Reforma agrária, voto do analfabeto e mobilização de sargentos dividiram o país em plena Guerra Fria.",
            "onde": "Fausto, seções 8.8 a 8.10; Napolitano, cap. 1, 'Utopia e agonia do governo Jango'",
            "fazer": "Liste as reformas de base e, para cada uma, quem ganhava e quem perdia. Avalie se havia maioria no Congresso para alguma delas.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A questão agrária, o governo Goulart e o golpe de 1964 meio século depois",
                "a": "Marcus Dezemone",
                "ano": 2016,
                "url": "https://doi.org/10.1590/1806-93472016v36n71_006",
                "nota": "Leitura da USP."
              },
              {
                "tipo": "artigo",
                "t": "O governo João Goulart: novos rumos da produção historiográfica",
                "a": "Marcelo Badaró Mattos",
                "ano": 2008,
                "url": "https://doi.org/10.1590/S0102-01882008000100012",
                "nota": "Critica parte dos balanços recentes."
              }
            ]
          },
          {
            "id": "hist-brasilrep2-4",
            "t": "O golpe de 1964",
            "d": "Tropas depuseram o presidente com apoio de governadores, empresários, imprensa, parte da Igreja e dos Estados Unidos. Os historiadores discutem o peso de cada grupo e se cabe chamar o golpe de civil-militar.",
            "onde": "Motta, cap. 1, 'O golpe de 1964 e o perigo vermelho', cap. 2, sobre as motivações dos golpistas, e cap. 3, sobre os Estados Unidos; Napolitano, cap. 2, 'O carnaval das direitas'; Canal USP, aula 8",
            "fazer": "Leia dois documentos da Operação Brother Sam no arquivo. Escreva o que eles provam sobre o apoio americano e o que deixam em aberto sobre a decisão dos militares brasileiros.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Versões e controvérsias sobre 1964 e a ditadura militar",
                "a": "Carlos Fico",
                "ano": 2004,
                "url": "https://doi.org/10.1590/S0102-01882004000100003",
                "nota": "Mapa do debate até 2004."
              },
              {
                "tipo": "texto",
                "t": "Brazil Marks 40th Anniversary of Military Coup",
                "a": "National Security Archive",
                "ano": 2004,
                "url": "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB118/index.htm",
                "nota": "Telegramas e gravação de Lyndon Johnson."
              }
            ]
          },
          {
            "id": "hist-brasilrep2-5",
            "t": "A construção da ditadura, 1964 a 1968",
            "d": "Atos institucionais, cassações, eleições indiretas e bipartidarismo vieram antes do AI-5. Napolitano usa isso para contestar a ideia de que os primeiros anos foram brandos.",
            "onde": "Napolitano, cap. 3, 'O mito da ditabranda' (p. 69-98); Fausto, seções 9.1 a 9.3; Motta, cap. 4, 'A máquina política da ditadura'; Canal USP, aula 9",
            "fazer": "Compare o AI-1 e o AI-5 artigo por artigo: prazo, poderes do presidente e controle judicial. O que muda de natureza e o que só muda de grau?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Ato Institucional n. 1",
                "a": "Presidência da República",
                "ano": 1964,
                "url": "https://www.planalto.gov.br/ccivil_03/ait/ait-01-64.htm",
                "nota": "Comece pelo preâmbulo."
              },
              {
                "tipo": "texto",
                "t": "Ato Institucional n. 5",
                "a": "Presidência da República",
                "ano": 1968,
                "url": "https://www.planalto.gov.br/ccivil_03/ait/ait-05-68.htm",
                "nota": "Suspende o habeas corpus para crimes políticos."
              },
              {
                "tipo": "artigo",
                "t": "O golpe de 1964 e o regime de 1968: aspectos conjunturais e variáveis históricas",
                "a": "Adriano Codato",
                "ano": 2004,
                "url": "https://doi.org/10.5380/his.v40i0.2735",
                "nota": "Leitura da USP."
              }
            ]
          },
          {
            "id": "hist-brasilrep2-6",
            "t": "Repressão, tortura e desaparecimento",
            "d": "A Comissão da Verdade confirmou 434 mortos e desaparecidos e concluiu que as violações foram política de Estado. Estimou ainda pelo menos 8.350 indígenas mortos, fora dessa lista.",
            "onde": "Relatório da CNV, vol. 1, cap. 18, 'Conclusões e recomendações', e vol. 2, textos 3 (camponeses), 5 (povos indígenas) e 7 (homossexualidades); Motta, cap. 7, sobre a violência repressiva",
            "fazer": "Escolha uma pessoa no volume 3 e compare a versão oficial da época com a conclusão da comissão. Que documentos fizeram a diferença?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Brasil: Nunca Mais Digit@l",
                "a": "Ministério Público Federal",
                "url": "https://bnmdigital.mpf.mp.br/",
                "nota": "Processos da Justiça Militar copiados em segredo durante a ditadura."
              },
              {
                "tipo": "artigo",
                "t": "Lampião da Esquina na mira da ditadura hetero-militar de 1964",
                "a": "Renan Quinalha",
                "ano": 2021,
                "url": "https://doi.org/10.1590/18094449202100610004",
                "nota": "Censura e moral sexual."
              }
            ]
          },
          {
            "id": "hist-brasilrep2-7",
            "t": "Milagre, apoio e acomodação",
            "d": "A economia cresceu em média mais de 10% ao ano entre 1968 e 1973, com arrocho salarial e concentração de renda. Motta mostra que houve resistência e adesão, e que muita gente só se ajustou.",
            "onde": "Motta, cap. 5, 'Uma análise do apoio social à ditadura', cap. 6, 'Aderir, resistir ou acomodar-se?', e cap. 9, sobre o milagre econômico; Fausto, seção 9.5; Canal USP, aula 10",
            "fazer": "Entreviste alguém que viveu os anos 1970, com roteiro e consentimento. Classifique o relato nas categorias de Motta e anote o que não cabe nelas.",
            "comp": [
              {
                "tipo": "aula",
                "t": "A resistência ao regime militar",
                "a": "Canal USP",
                "url": "https://www.youtube.com/watch?v=ia6JpTG-BKU",
                "nota": "Aula 10 de História do Brasil Independente II."
              }
            ]
          },
          {
            "id": "hist-brasilrep2-8",
            "t": "Abertura, anistia e Constituinte",
            "d": "Greves do ABC, movimentos negro e de mulheres e a campanha das Diretas pressionaram uma abertura que os militares queriam lenta. A Lei da Anistia também protegeu torturadores, e a discussão jurídica continua.",
            "onde": "Motta, caps. 10 e 11; Fausto, seções 9.6, 9.7 e 10.4; Schwarcz e Starling, cap. 18, 'No caminho da democracia'",
            "fazer": "Leia o artigo 1º da Lei da Anistia e explique como a expressão crimes conexos foi interpretada. Compare com o julgamento das juntas argentinas.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Lei da Anistia (Lei 6.683)",
                "a": "Presidência da República",
                "ano": 1979,
                "url": "https://www.planalto.gov.br/ccivil_03/leis/l6683.htm",
                "nota": "Curta; leia inteira."
              },
              {
                "tipo": "artigo",
                "t": "Movimento negro brasileiro: alguns apontamentos históricos",
                "a": "Petrônio Domingues",
                "ano": 2007,
                "url": "https://doi.org/10.1590/S1413-77042007000200007",
                "nota": "Da Primeira República aos anos 1980."
              },
              {
                "tipo": "texto",
                "t": "Discurso de promulgação da Constituição",
                "a": "Ulysses Guimarães (Câmara dos Deputados)",
                "ano": 1988,
                "url": "https://www2.camara.leg.br/atividade-legislativa/plenario/discursos/escrevendohistoria/25-anos-da-constituicao-de-1988/constituinte-1987-1988/pdf/Ulysses%20Guimaraes%20-%20DISCURSO%20%20REVISADO.pdf",
                "nota": "Sessão de 5 de outubro de 1988."
              }
            ]
          },
          {
            "id": "hist-brasilrep2-9",
            "t": "Nova República",
            "d": "Impeachment de Collor, Plano Real, ampliação do gasto social e alternância no governo. A saída de Dilma Rousseff em 2016 divide os analistas entre impeachment regular e golpe parlamentar.",
            "onde": "Fausto, cap. 12, 'Modernização pela via democrática', de Sérgio Fausto; Canal USP, aula 11, 'A democracia brasileira pós-1988: contradições e crise política'",
            "fazer": "Escreva dois parágrafos sobre 2016, um com o melhor argumento de cada lado. Em seguida, liste que arquivos, quando abertos, ajudariam a decidir.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Raízes sociais e ideológicas do lulismo",
                "a": "André Singer",
                "ano": 2009,
                "url": "https://doi.org/10.1590/S0101-33002009000300004",
                "nota": "Interpretação de um participante do governo Lula."
              },
              {
                "tipo": "artigo",
                "t": "Bolsonaro presidente: conservadorismo, evangelismo e a crise brasileira",
                "a": "Ronaldo de Almeida",
                "ano": 2019,
                "url": "https://doi.org/10.25091/S01013300201900010010",
                "nota": "Leitura da USP."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0342",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0342-2025_2_ProgramaBrasilRepublica_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Hist%C3%B3ria%20do%20Brasil%20Rep%C3%BAblica.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0342GeralBrasilRep-Napolitano.pdf",
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://www.edusp.com.br/wp-content/uploads/2018/01/9788531413520.pdf"
        ]
      },
      {
        "id": "hist-teoria",
        "titulo": "Teoria e historiografia",
        "resumo": "Como os historiadores pensaram o próprio trabalho, de Ranke à história global: modelos de explicação, narrativa, gênero, crítica pós-colonial e tempo.",
        "fontes": [
          {
            "t": "A Escola dos Annales (1929-1989): a revolução francesa da historiografia",
            "a": "Peter Burke",
            "tipo": "livro",
            "isbn": "9788539300761",
            "nota": "Unesp, 2ª ed., 2010."
          },
          {
            "t": "A escrita da história: novas perspectivas",
            "a": "Peter Burke (org.)",
            "tipo": "livro",
            "isbn": "9788571390270",
            "nota": "Unesp, 1992. Um capítulo por abordagem, escrito por quem a praticava."
          },
          {
            "t": "Costumes em comum: estudos sobre a cultura popular tradicional",
            "a": "E. P. Thompson",
            "tipo": "livro",
            "isbn": "9788571648203",
            "nota": "Companhia das Letras."
          },
          {
            "t": "Futuro passado: contribuição à semântica dos tempos históricos",
            "a": "Reinhart Koselleck",
            "tipo": "livro",
            "isbn": "9788585910839",
            "nota": "Contraponto/PUC-Rio. Denso; leia só os capítulos indicados."
          },
          {
            "t": "Regimes de historicidade: presentismo e experiências do tempo",
            "a": "François Hartog",
            "tipo": "livro",
            "isbn": "9788565381468",
            "nota": "Autêntica, 2013."
          },
          {
            "t": "O que é a história global?",
            "a": "Sebastian Conrad",
            "tipo": "livro",
            "isbn": "9789724423050",
            "nota": "Edições 70, 2020. Edição portuguesa; traz defesas e limites do campo."
          },
          {
            "t": "21H.390: Theories and Methods in the Study of History",
            "a": "Kenda Mutongi (MIT OpenCourseWare)",
            "tipo": "texto",
            "url": "https://ocw.mit.edu/courses/21h-390-theories-and-methods-in-the-study-of-history-fall-2022/",
            "livre": true,
            "nota": "Programa, leituras por semana e trabalhos. Sem vídeo."
          }
        ],
        "passos": [
          {
            "id": "hist-teoria-1",
            "t": "A disciplina no século XIX",
            "d": "Ranke virou símbolo de uma história neutra e sem teoria, retrato que os especialistas contestam. Ele unia crítica de arquivos, convicção religiosa e defesa dos grandes Estados.",
            "onde": "Burke, A Escola dos Annales, cap. 1, sobre o antigo regime na historiografia; Mata, \"Ranke reloaded\", artigo inteiro",
            "fazer": "A frase de Ranke sobre mostrar o que aconteceu é citada em todo manual. Use o artigo de Sérgio da Mata para escrever o que ela queria dizer no contexto e contra quem se dirigia.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Ranke reloaded: entre história da historiografia e história multiversal",
                "a": "Sérgio da Mata",
                "ano": 2011,
                "url": "https://doi.org/10.15848/hh.v0i6.244",
                "nota": "Revista História da Historiografia."
              }
            ]
          },
          {
            "id": "hist-teoria-2",
            "t": "Marx e o materialismo histórico",
            "d": "No 18 Brumário, a luta de classes explica um golpe sem apagar acaso, medo e encenação. A frase sobre os homens que fazem a história em condições que não escolheram orienta o debate sobre estrutura e ação.",
            "onde": "Marx, O 18 Brumário de Luís Bonaparte, cap. I, abertura, e cap. VII, sobre Estado e camponeses",
            "fazer": "Extraia do capítulo VII a explicação para o apoio camponês a Luís Bonaparte. Teste: que fontes confirmariam ou derrubariam essa explicação?",
            "comp": [
              {
                "tipo": "texto",
                "t": "O 18 Brumário de Louis Bonaparte",
                "a": "Karl Marx (Marxists Internet Archive)",
                "ano": 1852,
                "url": "https://www.marxists.org/portugues/marx/1852/brumario/index.htm",
                "nota": "Tradução em português, sete capítulos."
              }
            ]
          },
          {
            "id": "hist-teoria-3",
            "t": "Annales e longa duração",
            "d": "Bloch e Febvre trocaram a narrativa de governos por problemas, com apoio da geografia e da sociologia. Braudel deu o primeiro plano às estruturas lentas, e os críticos perguntaram onde ficavam as pessoas.",
            "onde": "Burke, A Escola dos Annales, cap. 2, sobre os fundadores, cap. 3, sobre a era de Braudel, e cap. 4, sobre a terceira geração",
            "fazer": "Aplique os três tempos de Braudel a um tema brasileiro, como a seca no sertão. O que cada escala mostra e o que esconde?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "História e ciências sociais: a longa duração",
                "a": "Fernand Braudel",
                "ano": 1965,
                "url": "https://doi.org/10.11606/issn.2316-9141.rh.1965.123422",
                "nota": "Tradução publicada pela Revista de História da USP."
              }
            ]
          },
          {
            "id": "hist-teoria-4",
            "t": "História vista de baixo",
            "d": "Historiadores marxistas britânicos foram atrás de tecelões, ladrões de lenha e amotinados. Thompson mostra o relógio e a disciplina do trabalho como resultado de conflito.",
            "onde": "Thompson, \"Tempo, disciplina de trabalho e capitalismo industrial\", em Costumes em comum, p. 267-304; Burke (org.), cap. 2, de Jim Sharpe",
            "fazer": "Encontre três tipos de fonte usados por Thompson no ensaio. Para cada um, diga quem o produziu e como ele contorna o ponto de vista do patrão."
          },
          {
            "id": "hist-teoria-5",
            "t": "Micro-história",
            "d": "Reduzir a escala a uma aldeia ou a um processo permite ver escolhas que a média estatística apaga. Os críticos perguntam o que autoriza a passagem do caso ao geral.",
            "onde": "Burke (org.), cap. 5, de Giovanni Levi, sobre a micro-história",
            "fazer": "Escolha um processo, inventário ou notícia de crime e formule uma pergunta geral que ele ajude a responder. Escreva o argumento que justifica o salto de escala.",
            "comp": [
              {
                "tipo": "palestra",
                "t": "Microhistory",
                "a": "Carlo Ginzburg (Serious Science)",
                "url": "https://www.youtube.com/watch?v=VFh1DdXToyE",
                "nota": "Quinze minutos, em inglês."
              }
            ]
          },
          {
            "id": "hist-teoria-6",
            "t": "Narrativa e verdade",
            "d": "Hayden White sustentou que o historiador dá forma literária ao passado quando escolhe um tipo de enredo. Chartier e Ginzburg aceitam a forma e insistem na prova.",
            "onde": "White, \"Teoria literária e escrita da história\"; Chartier, \"A história hoje: dúvidas, desafios, propostas\"",
            "fazer": "Conte o golpe de 1964 em dois parágrafos, um como tragédia e outro como comédia, com os mesmos fatos. Depois responda: alguma das versões pode ser refutada?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Teoria literária e escrita da história",
                "a": "Hayden White",
                "ano": 1994,
                "url": "https://periodicos.fgv.br/reh/article/view/1978",
                "nota": "Revista Estudos Históricos."
              },
              {
                "tipo": "artigo",
                "t": "A história hoje: dúvidas, desafios, propostas",
                "a": "Roger Chartier",
                "ano": 1994,
                "url": "https://periodicos.fgv.br/reh/article/view/1973",
                "nota": "Estudos Históricos, no mesmo número do artigo de White."
              },
              {
                "tipo": "artigo",
                "t": "Verdade e prova: história, retórica, literatura, memória",
                "a": "Roger Chartier",
                "ano": 2022,
                "url": "https://doi.org/10.11606/issn.2316-9141.rh.2022.181759",
                "nota": "A posição dele décadas depois."
              }
            ]
          },
          {
            "id": "hist-teoria-7",
            "t": "Gênero como categoria",
            "d": "Joan Scott propôs estudar como cada sociedade constrói a diferença entre os sexos e a usa para falar de poder. A proposta foi além de acrescentar mulheres à narrativa existente.",
            "onde": "Scott, \"Gênero: uma categoria útil de análise histórica\"; Burke (org.), cap. 3, também de Scott, sobre a história das mulheres",
            "fazer": "Pegue um discurso político brasileiro do século XX e marque as metáforas de família, honra e virilidade. Que relação de poder elas ajudam a justificar?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Gênero: uma categoria útil de análise histórica",
                "a": "Joan Scott",
                "ano": 1995,
                "url": "https://seer.ufrgs.br/index.php/educacaoerealidade/article/view/71721",
                "nota": "Tradução na revista Educação & Realidade."
              },
              {
                "tipo": "palestra",
                "t": "Conversations with History: Joan Wallach Scott",
                "a": "UC Berkeley Events",
                "url": "https://www.youtube.com/watch?v=MrknwNl818Y",
                "nota": "Uma hora de entrevista, em inglês."
              }
            ]
          },
          {
            "id": "hist-teoria-8",
            "t": "Crítica pós-colonial",
            "d": "Chakrabarty observa que a Europa continua sendo o modelo silencioso das histórias nacionais de outros lugares. Parte dos marxistas respondeu que isso abandona explicações que valem para todos.",
            "onde": "Chakrabarty, \"A pós-colonialidade e o artifício da história\", artigo inteiro",
            "fazer": "Procure num manual escolar brasileiro três períodos definidos por acontecimentos europeus. Proponha outros marcos e diga o que se perde com a troca.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A pós-colonialidade e o artifício da história: quem fala em nome dos passados \"indianos\"?",
                "a": "Dipesh Chakrabarty",
                "ano": 2021,
                "url": "https://doi.org/10.22481/politeia.v19i2.7384",
                "nota": "Tradução de um ensaio de 1992."
              }
            ]
          },
          {
            "id": "hist-teoria-9",
            "t": "Tempo e historicidade",
            "d": "Koselleck analisa a distância crescente entre experiência e expectativa na modernidade. Hartog acha que hoje o presente ocupou quase tudo, hipótese discutida por quem estuda outras sociedades.",
            "onde": "Koselleck, \"Historia magistra vitae\" (p. 41-60) e \"Espaço de experiência e horizonte de expectativa\" (p. 305-327); Hartog, introdução e o capítulo sobre patrimônio",
            "fazer": "Compare o discurso de inauguração de Brasília com um discurso recente sobre clima. Que futuro cada um promete, e que papel tem o passado?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Tempo e patrimônio",
                "a": "François Hartog",
                "ano": 2006,
                "url": "https://doi.org/10.1590/S0104-87752006000200002",
                "nota": "Versão curta do argumento, na Varia Historia."
              },
              {
                "tipo": "palestra",
                "t": "A longa marcha da temporalização do tempo",
                "a": "François Hartog (IEAT/UFMG)",
                "url": "https://www.youtube.com/watch?v=dibgMuvDiss",
                "nota": "Conferência em Belo Horizonte."
              }
            ]
          },
          {
            "id": "hist-teoria-10",
            "t": "História global e conectada",
            "d": "Seguir pessoas, prata ou ideias através de fronteiras mostra ligações que a história nacional corta. Conrad pergunta quando a conexão explica alguma coisa e quando só impressiona.",
            "onde": "Conrad, cap. 1 (introdução), cap. 4, sobre a história global como abordagem própria, e cap. 10, sobre a política da história global",
            "fazer": "Escreva um projeto de duas páginas para estudar uma mercadoria em três continentes. Inclua pergunta, fontes em cada lugar, línguas necessárias e o que o recorte deixa de fora.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Em busca das origens da história global",
                "a": "Sanjay Subrahmanyam",
                "ano": 2017,
                "url": "https://doi.org/10.1590/S2178-1492017000100012",
                "nota": "Aula inaugural no Collège de France, em português."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0401",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/PROGRAMA_TEORIA_DA_HIST%C3%93RIA_final.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Programa%20junho_1.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/FLH0402-Programa_PedroTellesdaSilveira20252_1.pdf",
          "https://ocw.mit.edu/courses/21h-390-theories-and-methods-in-the-study-of-history-fall-2022/"
        ]
      },
      {
        "id": "hist-asia",
        "titulo": "China, Japão e Índia",
        "optativo": true,
        "resumo": "Da China de Confúcio às reformas de Deng, com o Japão dos samurais e da guerra e a Índia dos mogóis à partição.",
        "fontes": [
          {
            "t": "Em busca da China moderna: quatro séculos de história",
            "a": "Jonathan D. Spence",
            "tipo": "livro",
            "isbn": "9788571645103",
            "nota": "Companhia das Letras, 1996. Do fim da dinastia Ming aos anos 1980. Só em sebo ou biblioteca."
          },
          {
            "t": "História concisa do Japão",
            "a": "Brett L. Walker",
            "tipo": "livro",
            "isbn": "9788572839990",
            "nota": "Edipro, 2017. Dá atenção ao meio ambiente."
          },
          {
            "t": "História concisa da Índia moderna",
            "a": "Barbara D. Metcalf e Thomas R. Metcalf",
            "tipo": "livro",
            "isbn": "9788572838191",
            "nota": "Edipro, 2013. Dos sultanatos ao século XXI."
          },
          {
            "t": "World History, Volume 1: to 1500",
            "a": "OpenStax",
            "tipo": "livro",
            "isbn": "9781711471419",
            "url": "https://openstax.org/details/books/world-history-volume-1",
            "livre": true,
            "nota": "Caps. 5, 12 e 14 para o período antigo e medieval. Em inglês."
          },
          {
            "t": "21H.151: Dynastic China",
            "a": "Tristan Brown (MIT OpenCourseWare)",
            "tipo": "aulas",
            "url": "https://ocw.mit.edu/courses/21h-151-dynastic-china-fall-2024/",
            "livre": true,
            "nota": "Programa completo e quatro aulas em vídeo. Em inglês."
          },
          {
            "t": "21H.152: Modern China",
            "a": "MIT OpenCourseWare",
            "tipo": "texto",
            "url": "https://ocw.mit.edu/courses/21h-152-modern-china-spring-2022/",
            "livre": true,
            "nota": "Programa, leituras e perguntas por sessão. Sem vídeo."
          },
          {
            "t": "21H.155: Modern Japan, 1868 to Present",
            "a": "MIT OpenCourseWare",
            "tipo": "texto",
            "url": "https://ocw.mit.edu/courses/21h-155-modern-japan-1868-to-present-spring-2017/",
            "livre": true,
            "nota": "Programa, leituras e slides. Sem vídeo."
          }
        ],
        "passos": [
          {
            "id": "hist-asia-1",
            "t": "A China antiga e o primeiro império",
            "d": "Confucianos, daoistas e legalistas discutiram como governar enquanto reinos guerreavam. A unificação de 221 a.C. durou pouco, e os Han deram forma estável ao império.",
            "onde": "OpenStax World History, vol. 1, seção 5.1, 'Ancient China'; MIT 21H.151, aula 1, 'Introduction to China's History', e o roteiro das sessões 4 a 9",
            "fazer": "Leia os livros 1 e 2 dos Analectos e separe o que é conselho moral do que é regra de governo. Escreva como um legalista responderia a uma das passagens.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Analects",
                "a": "Confúcio (Chinese Text Project)",
                "url": "https://ctext.org/analects",
                "nota": "Chinês com tradução inglesa de James Legge."
              },
              {
                "tipo": "aula",
                "t": "Lecture 1: Introduction to China's History",
                "a": "Tristan Brown (MIT)",
                "ano": 2024,
                "url": "https://www.youtube.com/watch?v=3dT8Wm5oI_o",
                "nota": "Panorama e debate sobre o que chamar de China."
              }
            ]
          },
          {
            "id": "hist-asia-2",
            "t": "Budismo, Tang e a corte japonesa",
            "d": "O budismo atravessou a Ásia Central e mudou a China, a Coreia e o Japão. A corte de Nara e Heian adotou escrita, códigos e cidades de modelo chinês e os modificou.",
            "onde": "OpenStax World History, vol. 1, seções 12.2 e 12.3; Walker, cap. 1, sobre o Estado Yamato, e cap. 2, sobre a era da corte, 710 a 1185",
            "fazer": "Faça um mapa das rotas do budismo com datas aproximadas. Marque três pontos em que a doutrina ou a arte mudou e diga com que tradição local se misturou."
          },
          {
            "id": "hist-asia-3",
            "t": "Song, estepe e Mongóis",
            "d": "A China dos Song teve papel-moeda, imprensa e cidades enormes, e perdeu o norte e depois tudo para povos da estepe. O império mongol ligou o Pacífico ao mar Negro por cerca de um século.",
            "onde": "OpenStax World History, vol. 1, seções 14.1 a 14.3; MIT 21H.151, roteiro das sessões 16 a 20",
            "fazer": "Compare duas imagens dos mongóis, a de destruidores e a de integradores da Eurásia. Liste as fontes que sustentam cada uma e quem as escreveu."
          },
          {
            "id": "hist-asia-4",
            "t": "Ming, Qing e a ordem regional",
            "d": "Embaixadas tributárias regulavam comércio e hierarquia entre vizinhos, num modelo que os historiadores hoje consideram mais flexível do que se dizia. Os manchus dobraram o território e governaram muitos povos.",
            "onde": "Spence, caps. 1 a 6, da queda dos Ming à China no mundo do século XVIII; MIT 21H.151, aulas em vídeo 21 e 23",
            "fazer": "Desenhe as relações da China com Coreia, Japão, Vietnã e Mongólia por volta de 1750. Indique em cada seta o que circulava e quem ganhava com a cerimônia.",
            "comp": [
              {
                "tipo": "aula",
                "t": "Lecture 21: Early Modern? The Ming in the 16th Century",
                "a": "Tristan Brown (MIT)",
                "ano": 2024,
                "url": "https://www.youtube.com/watch?v=mzqKSewPmCM",
                "nota": "Prata, cidades e a pergunta do título."
              },
              {
                "tipo": "aula",
                "t": "Lecture 23: The Qing through Qianlong",
                "a": "Tristan Brown (MIT)",
                "ano": 2024,
                "url": "https://www.youtube.com/watch?v=0pu1DjsDsLU",
                "nota": "A expansão manchu."
              }
            ]
          },
          {
            "id": "hist-asia-5",
            "t": "Índia: mogóis e Companhia",
            "d": "O império mogol governou muçulmanos e hindus por alianças e impostos. Quando enfraqueceu, reinos regionais cresceram, e uma companhia de comércio inglesa tomou Bengala.",
            "onde": "Metcalf, cap. 1 (sultões, mogóis e sociedade pré-colonial), cap. 2 (o crepúsculo mogol) e cap. 3 (o domínio da Companhia, 1772-1850)",
            "fazer": "Responda em uma página se a conquista se explica pela crise mogol ou pela força britânica. Use um fato de antes e um de depois da batalha de Plassey, em 1757."
          },
          {
            "id": "hist-asia-6",
            "t": "Guerras do Ópio e rebeliões",
            "d": "A Grã-Bretanha foi à guerra para vender ópio e abrir portos. A Rebelião Taiping, em seguida, matou dezenas de milhões e quase derrubou os Qing.",
            "onde": "Spence, cap. 7, sobre o primeiro choque com o Ocidente, cap. 8, sobre a crise interna, e cap. 9, sobre a restauração; MIT 21H.152, sessões 5, 6 e 7",
            "fazer": "Leia a carta de Lin Zexu à rainha Vitória. Separe os argumentos morais dos econômicos e escreva a resposta que um comerciante de Cantão mandaria ao Parlamento.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Letter of Advice to Queen Victoria",
                "a": "Lin Zexu (Harvard)",
                "ano": 1839,
                "url": "https://cyber.harvard.edu/ChinaDragon/lin_xexu.html",
                "nota": "Tradução inglesa."
              },
              {
                "tipo": "texto",
                "t": "The First Opium War",
                "a": "MIT Visualizing Cultures",
                "url": "https://visualizingcultures.mit.edu/opium_wars_01/ow1_essay01.html",
                "nota": "Ensaio com gravuras dos dois lados."
              }
            ]
          },
          {
            "id": "hist-asia-7",
            "t": "Tokugawa e Meiji",
            "d": "Dois séculos de paz sob os xoguns produziram cidades, escolas e mercado. Em 1868 samurais de domínios periféricos tomaram o poder em nome do imperador, e discute-se até hoje se houve revolução.",
            "onde": "Walker, cap. 7, sobre o Japão de 1600 a 1800, cap. 8, sobre o nacionalismo imperial, cap. 9, 'Iluminismo Meiji', e cap. 10, sobre os descontentes; MIT 21H.155, aulas 3 a 9",
            "fazer": "Leia os capítulos I e II da Constituição Meiji e marque os direitos concedidos com ressalva. Quem pode limitar cada um?",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Constitution of the Empire of Japan",
                "a": "National Diet Library",
                "ano": 1889,
                "url": "https://www.ndl.go.jp/constitution/e/etc/c02.html",
                "nota": "Tradução inglesa."
              },
              {
                "tipo": "texto",
                "t": "Black Ships and Samurai",
                "a": "MIT Visualizing Cultures",
                "url": "https://visualizingcultures.mit.edu/black_ships_and_samurai/bss_essay01.html",
                "nota": "A chegada de Perry vista por artistas japoneses e americanos."
              },
              {
                "tipo": "artigo",
                "t": "A Restauração Meiji e as origens do marxismo japonês",
                "a": "Gustavo Fonseca",
                "ano": 2025,
                "url": "https://doi.org/10.22409/z61bp507",
                "nota": "A discussão sobre que tipo de mudança ocorreu em 1868."
              }
            ]
          },
          {
            "id": "hist-asia-8",
            "t": "Império japonês e guerra na Ásia",
            "d": "O Japão anexou a Coreia em 1910, ocupou a Manchúria em 1931 e invadiu a China em 1937. O massacre de Nanquim é fato documentado; o número de mortos e sua memória ainda provocam disputa.",
            "onde": "Walker, cap. 11, sobre o Estado imperial, cap. 12, sobre império e democracia, e cap. 13, sobre a Guerra do Pacífico; Spence, cap. 17, sobre a Segunda Guerra; MIT 21H.155, aulas 11 a 17",
            "fazer": "Reúna as explicações dadas em 1945 para lançar as bombas atômicas. Compare com uma crítica feita depois e diga que evidência cada lado considera decisiva.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Atomic Bombings of Hiroshima and Nagasaki",
                "a": "Avalon Project (Yale)",
                "ano": 1946,
                "url": "https://avalon.law.yale.edu/subject_menus/mpmenu.asp",
                "nota": "Relatório do Exército dos Estados Unidos. Observe o que ele não discute."
              }
            ]
          },
          {
            "id": "hist-asia-9",
            "t": "Independência e partição da Índia",
            "d": "Gandhi mobilizou camponeses com desobediência civil; Nehru queria indústria e planejamento; Jinnah pediu garantias para os muçulmanos. A partição de 1947 deslocou mais de dez milhões de pessoas e matou centenas de milhares.",
            "onde": "Metcalf, cap. 6, sobre a crise da ordem colonial, cap. 7, sobre os anos 1940, e cap. 8, sobre o governo do Congresso",
            "fazer": "Ouça ou leia dois relatos do arquivo da partição, de lados diferentes da fronteira. Compare o que contam sobre vizinhos antes e depois da violência.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Hind Swaraj",
                "a": "Mohandas Gandhi",
                "ano": 1909,
                "url": "https://www.mkgandhi.org/hindswaraj/hindswaraj.php",
                "nota": "A crítica dele à civilização moderna. Em inglês."
              },
              {
                "tipo": "texto",
                "t": "The 1947 Partition Archive",
                "a": "1947 Partition Archive",
                "url": "https://www.1947partitionarchive.org/",
                "nota": "História oral recolhida nos dois países e na diáspora."
              }
            ]
          },
          {
            "id": "hist-asia-10",
            "t": "Revolução Chinesa e reformas",
            "d": "O Partido Comunista venceu em 1949 com base no campo. O Grande Salto causou uma fome cujas estimativas vão de cerca de 15 a 45 milhões de mortos; a Revolução Cultural perseguiu milhões, e as reformas de 1978 mudaram de rumo.",
            "onde": "Spence, caps. 18 a 22, da queda do Guomindang à Revolução Cultural, e os capítulos finais, sobre a reabertura; MIT 21H.152, sessões 14 a 19",
            "fazer": "Leia o relatório de Mao sobre Hunan e identifique quem ele considera camponês pobre, médio e rico. Explique por que essa classificação teria consequências depois de 1949.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Report on an Investigation of the Peasant Movement in Hunan",
                "a": "Mao Zedong (Marxists Internet Archive)",
                "ano": 1927,
                "url": "https://www.marxists.org/reference/archive/mao/selected-works/volume-1/mswv1_2.htm",
                "nota": "Em inglês."
              },
              {
                "tipo": "palestra",
                "t": "Mao's Great Famine",
                "a": "Frank Dikötter (GBH Forum Network)",
                "url": "https://www.youtube.com/watch?v=DqFBa9ePWpo",
                "nota": "Defende a estimativa mais alta, com base em arquivos provinciais."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0550",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/programa%20FLH0550%20Leste%20Asi%C3%A1tico_%20Constitui%C3%A7%C3%A3o%20hist%C3%B3rica%20e%20historiogr%C3%A1fica%20de%20uma%20regi%C3%A3o%20%5B5-%20Teoria%2C%20historiografia%20e%20novas%20abordagens%5D%20%20.docx.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/ProgramaFLH0460TerritoriosConectadosHistdaAsia20252_0_0.pdf",
          "https://ocw.mit.edu/courses/21h-151-dynastic-china-fall-2024/",
          "https://ocw.mit.edu/courses/21h-152-modern-china-spring-2022/",
          "https://ocw.mit.edu/courses/21h-155-modern-japan-1868-to-present-spring-2017/"
        ]
      },
      {
        "id": "hist-oriente",
        "titulo": "Islã e Oriente Médio",
        "optativo": true,
        "resumo": "Da formação dos califados às revoltas de 2011: sociedades islâmicas, Império Otomano, colonialismo, nacionalismos, Palestina e Israel, Irã.",
        "fontes": [
          {
            "t": "Uma história dos povos árabes",
            "a": "Albert Hourani",
            "tipo": "livro",
            "isbn": "9788535908671",
            "nota": "Companhia de Bolso. Síntese clássica, dividida em cinco partes e 26 capítulos."
          },
          {
            "t": "Os árabes: uma história",
            "a": "Eugene Rogan",
            "tipo": "livro",
            "isbn": "9786559790203",
            "nota": "Zahar, 2021. Do século XVI à Primavera Árabe, com muitos relatos de época."
          },
          {
            "t": "O Império Otomano: das origens ao século XX",
            "a": "Donald Quataert",
            "tipo": "livro",
            "isbn": "9789724415239",
            "nota": "Edições 70. Ajuda a desmontar a tese de um declínio contínuo."
          },
          {
            "t": "Orientalismo: o Oriente como invenção do Ocidente",
            "a": "Edward W. Said",
            "tipo": "livro",
            "isbn": "9788535910452",
            "nota": "Companhia de Bolso."
          },
          {
            "t": "O mundo muçulmano",
            "a": "Peter Demant",
            "tipo": "livro",
            "isbn": "9788572442558",
            "nota": "Contexto. Introdução escrita por um professor da USP."
          },
          {
            "t": "O conflito Israel-Palestina",
            "a": "Peter Demant (Canal USP)",
            "tipo": "aulas",
            "url": "https://www.youtube.com/playlist?list=PLAudUnJeNg4vGHU6TeAdWgu3Y_MlPJgD_",
            "livre": true,
            "nota": "Curso de 2015 em quatorze aulas, cada uma em várias partes."
          },
          {
            "t": "21H.161: The Middle East in the 20th Century",
            "a": "Abigail Jacobson (MIT OpenCourseWare)",
            "tipo": "texto",
            "url": "https://ocw.mit.edu/courses/21h-161-the-middle-east-in-the-20th-century-fall-2015/",
            "livre": true,
            "nota": "Programa e leituras por sessão. Sem vídeo."
          }
        ],
        "passos": [
          {
            "id": "hist-oriente-1",
            "t": "Muhammad e os califados",
            "d": "Em cem anos a comunidade de Medina virou um império de Córdoba ao Indo. As fontes narrativas islâmicas foram escritas gerações depois, e os historiadores discutem quanto confiar nelas.",
            "onde": "Hourani, caps. 1 a 4, sobre a formação do mundo islâmico entre os séculos VII e X; HIST 210, aulas 14 e 15",
            "fazer": "Monte uma cronologia de 622 a 750 com califas, guerras civis e conquistas. Marque quais conflitos envolveram a sucessão de Muhammad e em que ponto se separaram sunitas e xiitas.",
            "comp": [
              {
                "tipo": "aula",
                "t": "Mohammed and the Arab Conquests",
                "a": "Paul Freedman (Yale)",
                "url": "https://oyc.yale.edu/history/hist-210/lecture-14",
                "nota": "Aula 14 de HIST 210."
              },
              {
                "tipo": "aula",
                "t": "Islamic Conquests and Civil War",
                "a": "Paul Freedman (Yale)",
                "url": "https://oyc.yale.edu/history/hist-210/lecture-15",
                "nota": "Aula 15 de HIST 210."
              }
            ]
          },
          {
            "id": "hist-oriente-2",
            "t": "Sociedades islâmicas medievais",
            "d": "Cidades, peregrinação, direito e língua árabe mantiveram unido um mundo com vários califas. Bagdá traduziu filosofia grega e ciência indiana.",
            "onde": "Hourani, caps. 5 a 12, sobre campo, cidades, ulemás e cortes; HIST 210, aula 16",
            "fazer": "Escolha uma cidade, Bagdá, Cairo ou Fez, e descreva onde ficavam mercado, mesquita e palácio. Que grupo tinha interesse em cada lugar?",
            "comp": [
              {
                "tipo": "aula",
                "t": "The Splendor of the Abbasid Period",
                "a": "Paul Freedman (Yale)",
                "url": "https://oyc.yale.edu/history/hist-210/lecture-16",
                "nota": "Aula 16 de HIST 210."
              }
            ]
          },
          {
            "id": "hist-oriente-3",
            "t": "O Império Otomano",
            "d": "Durante séculos os otomanos governaram cristãos, judeus e muçulmanos de muitas línguas. A ideia de um declínio longo a partir do século XVI vem sendo trocada pela de adaptação.",
            "onde": "Quataert, caps. 1 a 3, sobre por que estudar o império e sobre as fases até 1798; Hourani, caps. 13 a 15; Rogan, cap. 1, \"Do Cairo a Istambul\"",
            "fazer": "Redija a tese do declínio em três frases e a resposta revisionista em outras três. Que tipo de fonte local mudou a discussão?",
            "comp": [
              {
                "tipo": "aula",
                "t": "O Islã e o Império Otomano: emergência e declínio",
                "a": "Peter Demant (Canal USP)",
                "ano": 2013,
                "url": "https://www.youtube.com/watch?v=svLxOB0WlxA",
                "nota": "Aula 8 do curso de história das relações internacionais."
              }
            ]
          },
          {
            "id": "hist-oriente-4",
            "t": "Reformas e primeiro colonialismo",
            "d": "Egito e Istambul tentaram exército, escola e impostos modernos e acabaram endividados. A França invadiu a Argélia em 1830 e a Grã-Bretanha ocupou o Egito em 1882.",
            "onde": "Rogan, cap. 3, 'O Império Egípcio de Muhammad Ali', cap. 4, 'Os perigos da reforma', e cap. 5, sobre a primeira onda de colonialismo; Hourani, caps. 16 a 18",
            "fazer": "Trace a sequência entre dívida, controle financeiro estrangeiro e ocupação no Egito. Em que momento havia alternativa?"
          },
          {
            "id": "hist-oriente-5",
            "t": "Orientalismo e seus críticos",
            "d": "Said argumentou que o saber europeu sobre o Oriente ajudou a dominá-lo. Especialistas como Bernard Lewis responderam que ele ignorou erudição séria e tratou os textos de modo seletivo.",
            "onde": "Said, introdução e cap. 1, sobre o alcance do orientalismo; MIT 21H.161, sessão 4, 'Orientalism and its Critiques'",
            "fazer": "Escolha uma pintura orientalista do século XIX. Escreva uma análise no estilo de Said e, depois, a objeção mais forte a ela."
          },
          {
            "id": "hist-oriente-6",
            "t": "A Primeira Guerra e os mandatos",
            "d": "Londres prometeu a mesma região a árabes, franceses e sionistas em termos vagos. A conferência de paz criou mandatos, e levantes no Egito, na Síria e no Iraque mostraram a recusa local.",
            "onde": "Rogan, cap. 6, 'Dividir para conquistar', cap. 7 e cap. 8, sobre britânicos e franceses; Hourani, cap. 19",
            "fazer": "Compare o acordo Sykes-Picot, a Declaração Balfour e o texto do mandato. Marque num mapa as promessas incompatíveis.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Sykes-Picot Agreement",
                "a": "Avalon Project (Yale)",
                "ano": 1916,
                "url": "https://avalon.law.yale.edu/20th_century/sykes.asp",
                "nota": "Em inglês."
              },
              {
                "tipo": "texto",
                "t": "Balfour Declaration",
                "a": "Avalon Project (Yale)",
                "ano": 1917,
                "url": "https://avalon.law.yale.edu/20th_century/balfour.asp",
                "nota": "Uma carta de três parágrafos."
              },
              {
                "tipo": "texto",
                "t": "The Palestine Mandate",
                "a": "Avalon Project (Yale)",
                "ano": 1922,
                "url": "https://avalon.law.yale.edu/20th_century/palmanda.asp",
                "nota": "Veja o preâmbulo e o artigo 2."
              }
            ]
          },
          {
            "id": "hist-oriente-7",
            "t": "Palestina e Israel, 1917 a 1949",
            "d": "Imigração judaica, revolta árabe, Holocausto e plano de partilha levaram à guerra de 1948. Cerca de 700 mil palestinos fugiram ou foram expulsos; os historiadores divergem sobre quanto houve de plano e quanto de guerra.",
            "onde": "Rogan, cap. 9, 'O desastre palestino e suas consequências'; curso de Demant, aulas 2, 3 e 4; MIT 21H.161, sessão 9",
            "fazer": "Leia a Resolução 181 e a Declaração de Independência de Israel. Escreva como um delegado árabe e um delegado sionista justificariam o voto em 1947.",
            "comp": [
              {
                "tipo": "texto",
                "t": "UN General Assembly Resolution 181",
                "a": "Avalon Project (Yale)",
                "ano": 1947,
                "url": "https://avalon.law.yale.edu/20th_century/res181.asp",
                "nota": "O plano de partilha."
              },
              {
                "tipo": "texto",
                "t": "Declaration of Israel’s Independence",
                "a": "Avalon Project (Yale)",
                "ano": 1948,
                "url": "https://avalon.law.yale.edu/20th_century/israel.asp",
                "nota": "Tradução inglesa."
              },
              {
                "tipo": "aula",
                "t": "Palestina otomana e britânica",
                "a": "Peter Demant (Canal USP)",
                "ano": 2015,
                "url": "https://www.youtube.com/watch?v=BahwwQXpldg",
                "nota": "Aula 4 do curso."
              }
            ]
          },
          {
            "id": "hist-oriente-8",
            "t": "Nacionalismo árabe e petróleo",
            "d": "Nasser nacionalizou Suez em 1956 e virou símbolo regional; a derrota de 1967 abalou o projeto. Em 1973 os exportadores de petróleo descobriram a força do embargo.",
            "onde": "Rogan, caps. 10 a 12, da ascensão do nacionalismo árabe à era do petróleo; Hourani, caps. 24 e 25; MIT 21H.161, sessão 7",
            "fazer": "Analise o discurso de Nasser de setembro de 1956: que argumentos jurídicos e históricos ele usa e que público procura fora do Egito?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Discurso contra a Associação de Usuários do Canal de Suez",
                "a": "Gamal Abdel Nasser (Fordham)",
                "ano": 1956,
                "url": "https://sourcebooks.fordham.edu/mod/1956Nasser-suez1.asp",
                "nota": "De setembro de 1956, dois meses depois da nacionalização. Em inglês."
              }
            ]
          },
          {
            "id": "hist-oriente-9",
            "t": "Irã, de 1953 à Revolução Islâmica",
            "d": "Um golpe apoiado por Washington e Londres derrubou Mossadegh em 1953. Em 1979 uma coalizão de clérigos, esquerdistas e comerciantes derrubou o xá, e Khomeini venceu a disputa seguinte.",
            "onde": "Rogan, cap. 13, 'O poder do islã'; MIT 21H.161, sessão 8, 'The Iranian Revolution and its Impact on the Middle East'",
            "fazer": "Use os documentos da CIA sobre 1953 para montar a cronologia do golpe. Depois avalie quanto ele pesa na explicação de 1979.",
            "comp": [
              {
                "tipo": "texto",
                "t": "CIA Confirms Role in 1953 Iran Coup",
                "a": "National Security Archive",
                "ano": 2013,
                "url": "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB435/",
                "nota": "Documentos liberados sessenta anos depois."
              }
            ]
          },
          {
            "id": "hist-oriente-10",
            "t": "De Oslo às revoltas de 2011",
            "d": "O processo de paz fracassou entre atentados, ocupação e colônias. A Primavera Árabe derrubou governos e abriu guerras na Síria, na Líbia e no Iêmen.",
            "onde": "Rogan, cap. 14, 'Após a Guerra Fria', e cap. 15, 'Os árabes no século XXI'; curso de Demant, aulas 7, 8 e 10; MIT 21H.161, sessão 14",
            "fazer": "Escolha Tunísia, Egito ou Síria. Compare 2010 e 2014 em quatro itens: quem governa, papel do exército, economia e imprensa.",
            "comp": [
              {
                "tipo": "aula",
                "t": "O processo de paz e suas desavenças",
                "a": "Peter Demant (Canal USP)",
                "ano": 2015,
                "url": "https://www.youtube.com/watch?v=D-CLEZEocKI",
                "nota": "Aula 7 do curso, de Oslo a Camp David."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0550",
          "https://ocw.mit.edu/courses/21h-161-the-middle-east-in-the-20th-century-fall-2015/",
          "https://ocw.mit.edu/courses/21h-601-islam-the-middle-east-and-the-west-fall-2006/",
          "https://oyc.yale.edu/history/hist-210",
          "https://www.youtube.com/playlist?list=PLAudUnJeNg4vGHU6TeAdWgu3Y_MlPJgD_"
        ]
      },
      {
        "id": "hist-eua",
        "titulo": "História dos Estados Unidos",
        "optativo": true,
        "resumo": "Colônias, independência, escravidão, guerra civil, indústria, império e direitos civis, com a questão racial como fio condutor.",
        "fontes": [
          {
            "t": "História dos Estados Unidos: das origens ao século XXI",
            "a": "Leandro Karnal, Sean Purdy, Luiz Estevam Fernandes e Marcus Vinícius de Morais",
            "tipo": "livro",
            "isbn": "9788572443616",
            "nota": "Contexto. Síntese brasileira, da colonização ao começo do século XXI."
          },
          {
            "t": "U.S. History",
            "a": "P. Scott Corbett e outros (OpenStax)",
            "tipo": "livro",
            "isbn": "9781938168369",
            "url": "https://openstax.org/details/books/us-history",
            "livre": true,
            "nota": "Manual aberto, 32 capítulos. Em inglês."
          },
          {
            "t": "Reconstrução negra",
            "a": "W. E. B. Du Bois",
            "tipo": "livro",
            "isbn": "9786557175392",
            "nota": "Boitempo e Editora da Unicamp, 2026. Publicado em 1935, mudou a história da Reconstrução."
          },
          {
            "t": "Enterrem meu coração na curva do rio",
            "a": "Dee Brown",
            "tipo": "livro",
            "isbn": "9786556661414",
            "nota": "L&PM. A conquista do Oeste contada pelos povos indígenas, com discursos e registros de tratados."
          },
          {
            "t": "HIST 116: The American Revolution",
            "a": "Joanne Freeman (Yale)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/history/hist-116",
            "livre": true,
            "nota": "25 aulas. Em inglês, com transcrição."
          },
          {
            "t": "HIST 119: The Civil War and Reconstruction Era, 1845-1877",
            "a": "David Blight (Yale)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/history/hist-119",
            "livre": true,
            "nota": "27 aulas. Em inglês, com transcrição."
          },
          {
            "t": "21H.102: American History since 1865",
            "a": "MIT OpenCourseWare",
            "tipo": "texto",
            "url": "https://ocw.mit.edu/courses/21h-102-american-history-since-1865-spring-2018/",
            "livre": true,
            "nota": "Programa, leituras e notas de aula."
          }
        ],
        "passos": [
          {
            "id": "hist-eua-1",
            "t": "Colônias, terra e trabalho",
            "d": "Virgínia plantou tabaco com servos e depois com africanos escravizados; a Nova Inglaterra formou cidades de famílias religiosas. As duas cresceram sobre terras indígenas.",
            "onde": "OpenStax, seções 3.3, 'English Settlements in America', 3.4, 'The Impact of Colonization', e 4.3, 'An Empire of Slavery and the Consumer Revolution'; HIST 116, aula 2, 'Being a British Colonist'",
            "fazer": "Compare Virgínia e Massachusetts por volta de 1680 em trabalho, família, religião e relação com vizinhos indígenas. Explique uma diferença pela economia e outra pela religião."
          },
          {
            "id": "hist-eua-2",
            "t": "A Revolução Americana",
            "d": "Impostos, representação e medo de conspiração levaram súditos leais à ruptura. Uma linha de historiadores destaca as ideias, outra os conflitos internos entre colonos, escravizados e indígenas.",
            "onde": "OpenStax, caps. 5 e 6; HIST 116, aula 5, 'The Stamp Act Crisis', aula 8, 'The Logic of Resistance', aula 9, sobre os lealistas, e aula 10, 'Common Sense'",
            "fazer": "Separe na Declaração os princípios gerais e as queixas. Qual das queixas fala de indígenas e de revoltas escravas, e o que isso revela?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Declaration of Independence",
                "a": "Avalon Project (Yale)",
                "ano": 1776,
                "url": "https://avalon.law.yale.edu/18th_century/declare.asp",
                "nota": "Em inglês."
              }
            ]
          },
          {
            "id": "hist-eua-3",
            "t": "Constituição e jovem república",
            "d": "A Constituição criou um governo forte e protegeu a escravidão sem usar a palavra. Madison achava que uma república grande controlaria melhor as facções.",
            "onde": "OpenStax, seção 7.4, 'The Constitutional Convention and Federal Constitution', e cap. 8; HIST 116, aulas 22 e 23",
            "fazer": "Reconstrua em cinco frases o argumento de Madison no Federalista 10. Teste a previsão dele com um partido atual de qualquer país.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Federalist Papers: No. 10",
                "a": "Avalon Project (Yale)",
                "ano": 1787,
                "url": "https://avalon.law.yale.edu/18th_century/fed10.asp",
                "nota": "Em inglês."
              }
            ]
          },
          {
            "id": "hist-eua-4",
            "t": "Remoção indígena e fronteira",
            "d": "Nos anos 1830 o governo expulsou os Cherokee e outros povos do Sudeste para abrir terra ao algodão. Depois da guerra civil, o Exército e a destruição dos bisões fecharam as planícies.",
            "onde": "OpenStax, seções 10.4, 'Indian Removal', 11.4, 'The Mexican-American War', e 17.4, 'The Assault on American Indian Life and Culture'; Brown, caps. 1, 12 e 19",
            "fazer": "Leia a Lei Dawes e explique como a divisão em lotes familiares reduziu o território indígena. Compare com as leis liberais do México ou do Peru.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Dawes Act",
                "a": "National Archives (Estados Unidos)",
                "ano": 1887,
                "url": "https://www.archives.gov/milestone-documents/dawes-act",
                "nota": "Texto e contexto."
              }
            ]
          },
          {
            "id": "hist-eua-5",
            "t": "Algodão e escravidão",
            "d": "Em 1860 quase quatro milhões de pessoas eram escravizadas, e o algodão liderava as exportações. Discute-se quanto a riqueza do Norte e da Inglaterra dependeu desse trabalho.",
            "onde": "Karnal e outros, trecho sobre o Sul escravista e a Guerra Civil; OpenStax, seções 12.1, 'The Economics of Cotton', e 12.2, 'African Americans in the Antebellum United States'; HIST 119, aulas 2, 3 e 5",
            "fazer": "Analise dois capítulos da autobiografia de Douglass. Como ele descreve a violência para um leitor branco do Norte e o que evita contar sobre a fuga?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Narrative of the Life of Frederick Douglass",
                "a": "Frederick Douglass (Project Gutenberg)",
                "ano": 1845,
                "url": "https://www.gutenberg.org/ebooks/23",
                "nota": "Texto integral em inglês."
              }
            ]
          },
          {
            "id": "hist-eua-6",
            "t": "Por que houve guerra civil",
            "d": "A expansão para o oeste recolocou a escravidão no centro da política a cada novo território. Vários dos estados que saíram da União declararam por escrito que defendiam a escravidão.",
            "onde": "OpenStax, cap. 14 e seção 15.1; HIST 119, aula 7, sobre a Lei Kansas-Nebraska, aula 8, sobre Dred Scott, e aula 11, 'What Caused the Civil War?'",
            "fazer": "Conte na declaração da Carolina do Sul as menções a escravidão e a direitos dos estados. Use o resultado para avaliar a versão de que a guerra foi por autonomia estadual.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Declaration of the Immediate Causes of Secession (South Carolina)",
                "a": "Avalon Project (Yale)",
                "ano": 1860,
                "url": "https://avalon.law.yale.edu/19th_century/csa_scarsec.asp",
                "nota": "Em inglês."
              }
            ]
          },
          {
            "id": "hist-eua-7",
            "t": "Emancipação e Reconstrução",
            "d": "Centenas de milhares fugiram das fazendas durante a guerra, o que Du Bois chamou de greve geral. Homens negros votaram e foram eleitos até que a violência e um acordo político encerraram a experiência em 1877.",
            "onde": "Du Bois, cap. 4, 'A greve geral', e cap. 17, 'A propaganda da história'; HIST 119, aula 23, sobre a Reconstrução negra, e aula 25, sobre o fim; OpenStax, cap. 16",
            "fazer": "No capítulo 17, Du Bois acusa historiadores de seu tempo. Escolha uma acusação e descreva como você a verificaria hoje.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Emancipation Proclamation",
                "a": "National Archives (Estados Unidos)",
                "ano": 1863,
                "url": "https://www.archives.gov/milestone-documents/emancipation-proclamation",
                "nota": "Repare em que lugares ela não valia."
              }
            ]
          },
          {
            "id": "hist-eua-8",
            "t": "Indústria, imigração e império",
            "d": "Ferrovias, aço e petróleo criaram fortunas e greves sangrentas. O país recebeu milhões de europeus, proibiu a entrada de trabalhadores chineses e tomou Porto Rico e as Filipinas.",
            "onde": "OpenStax, seções 18.3, 'Building Industrial America on the Backs of Labor', 19.2 e 22.2, 'The Spanish-American War and Overseas Empire'; MIT 21H.102, aulas 6 a 9",
            "fazer": "Compare a Lei de Exclusão dos Chineses com a política brasileira de imigração da mesma década. Que trabalhadores cada Estado queria e por quê?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Chinese Exclusion Act",
                "a": "National Archives (Estados Unidos)",
                "ano": 1882,
                "url": "https://www.archives.gov/milestone-documents/chinese-exclusion-act",
                "nota": "Texto e contexto."
              }
            ]
          },
          {
            "id": "hist-eua-9",
            "t": "Depressão, New Deal e Guerra Fria",
            "d": "Roosevelt ampliou o Estado sem desafiar a segregação do Sul. Depois de 1945 o país manteve bases, alianças e um orçamento militar permanente.",
            "onde": "Karnal e outros, parte 'O século americano', de Sean Purdy; OpenStax, caps. 26 e 28; MIT 21H.102, aulas 11 a 14",
            "fazer": "No discurso de despedida de Eisenhower, isole o aviso sobre o complexo industrial-militar. Procure números do orçamento de defesa em 1940, 1950 e 1960 e avalie o aviso.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Farewell Address",
                "a": "Dwight Eisenhower (Miller Center)",
                "ano": 1961,
                "url": "https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address",
                "nota": "Transcrição e vídeo."
              }
            ]
          },
          {
            "id": "hist-eua-10",
            "t": "Direitos civis e reação conservadora",
            "d": "Boicotes, ocupações e marchas derrubaram a segregação legal entre 1954 e 1965. A versão curta da história termina em 1968; a versão longa começa nos anos 1930 e inclui sindicatos, o Norte e o Black Power.",
            "onde": "OpenStax, seções 28.5, 29.3 e 31.1, 'The Reagan Revolution'; MIT 21H.102, aula 16, 'The Long Civil Rights Movement'",
            "fazer": "Analise a carta de King da prisão: quem são os moderados criticados e que desobediência ele considera legítima? Compare com uma posição de Malcolm X apresentada por Carson.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Letter from a Birmingham Jail",
                "a": "Martin Luther King Jr. (University of Pennsylvania)",
                "ano": 1963,
                "url": "https://www.africa.upenn.edu/Articles_Gen/Letter_Birmingham.html",
                "nota": "Em inglês."
              },
              {
                "tipo": "texto",
                "t": "Brown v. Board of Education",
                "a": "National Archives (Estados Unidos)",
                "ano": 1954,
                "url": "https://www.archives.gov/milestone-documents/brown-v-board-of-education",
                "nota": "A decisão contra a segregação nas escolas."
              },
              {
                "tipo": "aula",
                "t": "Lecture 12: Malcolm X and his Ambiguous Legacy",
                "a": "Clayborne Carson (Stanford)",
                "ano": 2007,
                "url": "https://www.youtube.com/watch?v=V0dUAnBWY_A",
                "nota": "Do curso African-American History: Modern Freedom Struggle."
              }
            ]
          }
        ],
        "base": [
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/Purdy_Course_Outline_Civil_Rights.pdf",
          "https://oyc.yale.edu/history/hist-116",
          "https://oyc.yale.edu/history/hist-119",
          "https://ocw.mit.edu/courses/21h-102-american-history-since-1865-spring-2018/",
          "https://openstax.org/details/books/us-history"
        ]
      },
      {
        "id": "hist-ciencia",
        "titulo": "História das ciências e da saúde",
        "optativo": true,
        "resumo": "Como o conhecimento da natureza foi produzido em cada época: Bagdá, Galileu, o mundo colonial, micróbios, eugenia e bomba atômica. A filosofia da ciência fica na trilha de Filosofia.",
        "fontes": [
          {
            "t": "The Scientific Revolution",
            "a": "Steven Shapin",
            "tipo": "livro",
            "isbn": "9780226398341",
            "nota": "University of Chicago Press, 2ª edição, 2018. Três capítulos: o que se sabia, como se sabia e para quê."
          },
          {
            "t": "Cidade febril: cortiços e epidemias na Corte imperial",
            "a": "Sidney Chalhoub",
            "tipo": "livro",
            "isbn": "9788535930092",
            "nota": "Companhia das Letras. Febre amarela, varíola e política no Rio do século XIX."
          },
          {
            "t": "Imperialismo ecológico",
            "a": "Alfred W. Crosby",
            "tipo": "livro",
            "isbn": "9788535918595",
            "nota": "Companhia de Bolso. Plantas, animais e doenças na expansão europeia."
          },
          {
            "t": "A hora da eugenia: raça, gênero e nação na América Latina",
            "a": "Nancy Leys Stepan",
            "tipo": "livro",
            "isbn": "9788589697057",
            "nota": "Editora Fiocruz, 2005. Compara Brasil, Argentina e México."
          },
          {
            "t": "A recepção do darwinismo no Brasil",
            "a": "Heloisa Domingues, Magali Romero Sá e Thomas Glick (orgs.)",
            "tipo": "livro",
            "isbn": "9788575414965",
            "url": "https://doi.org/10.7476/9788575414965",
            "livre": true,
            "nota": "Editora Fiocruz, aberto na SciELO Livros."
          },
          {
            "t": "HIST 234: Epidemics in Western Society since 1600",
            "a": "Frank Snowden (Yale)",
            "tipo": "aulas",
            "url": "https://oyc.yale.edu/history/hist-234",
            "livre": true,
            "nota": "26 aulas. Em inglês, com transcrição."
          },
          {
            "t": "STS.002 e STS.003: da Antiguidade à ciência moderna",
            "a": "David Kaiser e David Jones (MIT)",
            "tipo": "texto",
            "url": "https://ocw.mit.edu/courses/sts-003-the-rise-of-modern-science-fall-2010/",
            "livre": true,
            "nota": "O link é de STS.003, com slides por aula; o calendário de STS.002 está no primeiro passo."
          }
        ],
        "passos": [
          {
            "id": "hist-ciencia-1",
            "t": "Ciência árabe e universidades medievais",
            "d": "Entre os séculos VIII e XI, Bagdá traduziu e corrigiu Ptolomeu, Galeno e Euclides. Parte desse trabalho chegou à Europa latina por traduções feitas em Toledo e na Sicília.",
            "onde": "MIT STS.002, aula 9, 'Arabic Science', e aula 10, 'Medieval European Universities'; STS.003, slides da aula 6",
            "fazer": "Escolha álgebra, óptica ou medicina e refaça o percurso de uma obra: língua original, tradução árabe, crítica, tradução latina. Onde entrou conhecimento novo?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Toward the Scientific Revolution: calendário do curso",
                "a": "David Kaiser (MIT)",
                "ano": 2003,
                "url": "https://ocw.mit.edu/courses/sts-002-toward-the-scientific-revolution-fall-2003/",
                "nota": "Lista de aulas e leituras de STS.002."
              }
            ]
          },
          {
            "id": "hist-ciencia-2",
            "t": "Houve uma revolução científica?",
            "d": "Shapin abre o livro duvidando de que tenha havido um evento único, embora reconheça mudanças profundas nas práticas. Outros historiadores ainda defendem o termo para o período de Copérnico a Newton.",
            "onde": "Shapin, introdução e cap. 1, 'What Was Known?'; STS.003, slides da aula 18, sobre Copérnico",
            "fazer": "Faça duas cronologias de 1500 a 1700, uma que sustente a ideia de ruptura e outra que a enfraqueça. Que fatos aparecem nas duas?"
          },
          {
            "id": "hist-ciencia-3",
            "t": "Galileu e a Igreja",
            "d": "O conflito envolveu astronomia, interpretação da Bíblia, disputas de corte e o clima da Contrarreforma. A versão de uma guerra simples entre ciência e religião foi montada no século XIX.",
            "onde": "STS.002, aula 18, 'Interpreting Scripture and the Heavens'; Shapin, cap. 3, 'What Was the Knowledge For?'",
            "fazer": "Leia a carta de Galileu a Cristina de Lorena. Que regra ele propõe quando a Escritura parece contradizer uma observação? Como um teólogo de 1616 poderia responder?",
            "comp": [
              {
                "tipo": "texto",
                "t": "Letter to the Grand Duchess Christina",
                "a": "Galileu Galilei (Fordham)",
                "ano": 1615,
                "url": "https://sourcebooks.fordham.edu/mod/galileo-tuscany.asp",
                "nota": "Em inglês."
              }
            ]
          },
          {
            "id": "hist-ciencia-4",
            "t": "Experimento, instrumentos e sociedades",
            "d": "No século XVII, a Royal Society publicou experimentos para que leitores distantes confiassem no relato. Microscópio e bomba de ar criaram fatos que poucos podiam ver.",
            "onde": "Shapin, cap. 2, 'How Was It Known?'; STS.002, aula 24, 'England’s Royal Society'",
            "fazer": "No prefácio e em uma observação da Micrographia, marque os recursos usados por Hooke para convencer: imagem, medida, testemunho, modéstia.",
            "comp": [
              {
                "tipo": "texto",
                "t": "Micrographia",
                "a": "Robert Hooke (Project Gutenberg)",
                "ano": 1665,
                "url": "https://www.gutenberg.org/ebooks/15491",
                "nota": "Em inglês, com as gravuras."
              }
            ]
          },
          {
            "id": "hist-ciencia-5",
            "t": "Conhecimento nos impérios coloniais",
            "d": "Médicos, curandeiros, jesuítas e pilotos trocaram plantas, mapas e remédios entre Ásia, África e América. A ideia de que a ciência saiu pronta da Europa perdeu força.",
            "onde": "Crosby, caps. 7 a 9, 'Ervas', 'Animais' e 'Doenças'; STS.003, slides da aula 7, 'Exploring, collecting, classifying'",
            "fazer": "Compare o modelo de difusão de Basalla, de 1967, com a crítica de Cañizares-Esguerra. Aplique os dois à quina ou ao tabaco.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Spread of Western Science",
                "a": "George Basalla",
                "ano": 1967,
                "url": "https://doi.org/10.1126/science.156.3775.611",
                "nota": "Publicado na Science. O modelo em três fases que os trabalhos posteriores criticam; acesso pago."
              },
              {
                "tipo": "artigo",
                "t": "Iberian Science in the Renaissance: Ignored How Much Longer?",
                "a": "Jorge Cañizares-Esguerra",
                "ano": 2004,
                "url": "https://doi.org/10.1162/106361404773843355",
                "nota": "Publicado em Perspectives on Science."
              }
            ]
          },
          {
            "id": "hist-ciencia-6",
            "t": "Darwin e sua recepção",
            "d": "A seleção natural foi lida de modos diferentes por naturalistas, políticos e religiosos. No Brasil, Fritz Müller testou a teoria com crustáceos, enquanto outros a usaram para hierarquizar raças.",
            "onde": "STS.003, slides da aula 8, 'Evolution and the origin of species'; A recepção do darwinismo no Brasil, capítulos 'Fritz Müller e a comprovação da Teoria de Darwin' e 'O espetáculo da miscigenação'",
            "fazer": "Leia o capítulo sobre seleção natural em A origem das espécies. Escolha um autor brasileiro citado no livro da Fiocruz e aponte o que ele mudou ou cortou da teoria.",
            "comp": [
              {
                "tipo": "texto",
                "t": "On the Origin of Species",
                "a": "Charles Darwin (Project Gutenberg)",
                "ano": 1859,
                "url": "https://www.gutenberg.org/ebooks/1228",
                "nota": "Primeira edição."
              }
            ]
          },
          {
            "id": "hist-ciencia-7",
            "t": "Micróbios e medicina tropical",
            "d": "Pasteur e Koch mudaram a explicação das doenças, e a medicina tropical cresceu junto com os impérios. Saneamento e renda também reduziram a mortalidade; historiadores discutem o peso de cada fator.",
            "onde": "HIST 234, aula 11, sobre o movimento sanitário, aula 14, 'The Germ Theory of Disease', e aula 15, 'Tropical Medicine as a Discipline'",
            "fazer": "Explique um surto de cólera do século XIX com a teoria dos miasmas e com a dos germes. Que medidas práticas coincidem?",
            "comp": [
              {
                "tipo": "aula",
                "t": "The Germ Theory of Disease",
                "a": "Frank Snowden (Yale)",
                "url": "https://oyc.yale.edu/history/hist-234/lecture-14",
                "nota": "Aula 14 de HIST 234."
              }
            ]
          },
          {
            "id": "hist-ciencia-8",
            "t": "Epidemias, vacina e ciência no Brasil",
            "d": "Chalhoub mostra higienistas tratando cortiços como focos de doença e a varíola sendo combatida em meio à desconfiança popular. Manguinhos se tornou centro de pesquisa no início do século XX.",
            "onde": "Chalhoub, cap. 1, 'Cortiços', cap. 2, 'Febre amarela', e cap. 3, 'Varíola, vacina e \"vacinophobia\"'",
            "fazer": "Com base no capítulo 3, liste as razões dadas pela população para evitar a vacina. Separe medo de efeitos, crença religiosa e reação à coerção.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Os dilemas de uma tradição científica",
                "a": "Nara Azevedo e Luiz Otávio Ferreira",
                "ano": 2012,
                "url": "https://doi.org/10.1590/S0104-59702012000200013",
                "nota": "Ensino superior, ciência e saúde pública no Instituto Oswaldo Cruz, 1908 a 1953."
              }
            ]
          },
          {
            "id": "hist-ciencia-9",
            "t": "Eugenia",
            "d": "Entre 1900 e 1945, médicos e políticos de muitos países propuseram controlar a reprodução em nome da ciência. Stepan mostra que na América Latina predominou uma versão ligada ao saneamento, com grupos favoráveis a medidas mais duras.",
            "onde": "Stepan, introdução e a parte sobre o Brasil; STS.003, slides da aula 16, 'Models of inheritance and genetics'",
            "fazer": "Compare Renato Kehl e Roquette-Pinto no artigo indicado. Em que ponto discordam sobre raça e o que os dois aceitam?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "A eugenia brasileira e suas conexões internacionais",
                "a": "Vanderlei Sebastião de Souza",
                "ano": 2016,
                "url": "https://doi.org/10.1590/s0104-59702016000500006",
                "nota": "A controvérsia entre Kehl e Roquette-Pinto, de 1920 a 1930."
              }
            ]
          },
          {
            "id": "hist-ciencia-10",
            "t": "Ciência, guerra e ética",
            "d": "O Projeto Manhattan reuniu Estado, indústria e universidade. O estudo de Tuskegee deixou homens negros com sífilis sem tratamento de 1932 a 1972 e levou a novas regras de pesquisa.",
            "onde": "HIST 234, aula 21, 'The Tuskegee Experiment'; STS.003, slides da aula 20, 'Einstein, gravity, and politics'; OpenStax World History, vol. 2, seção 15.3",
            "fazer": "Use dois documentos do dossiê do National Security Archive para avaliar a decisão de lançar a bomba: um que apoie a tese da necessidade militar e outro que a enfraqueça.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Atomic Bomb and the End of World War II",
                "a": "National Security Archive",
                "ano": 2020,
                "url": "https://nsarchive.gwu.edu/briefing-book/nuclear-vault/2020-08-04/atomic-bomb-end-world-war-ii",
                "nota": "Dossiê de documentos americanos e japoneses."
              },
              {
                "tipo": "artigo",
                "t": "Entre a bomba atômica e os crimes de guerra",
                "a": "Mario Marcello Neto",
                "ano": 2021,
                "url": "https://doi.org/10.1590/1806-93472021v42n87-04",
                "nota": "Negacionismo e historiografia japonesa."
              }
            ]
          }
        ],
        "base": [
          "https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=FLH0444",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/PROGRAMA%20-%20HIST.%20DA%20CI%C3%8ANCIA%20E%20DA%20T%C3%89CNICA%20-%20FRANCISCO%20QUEIROZ%202026_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/gisele%20conceicao%2026_0.pdf",
          "https://historia.fflch.usp.br/sites/historia.fflch.usp.br/files/inline-files/FLH0444%20-%20Hist%C3%B3ria%20da%20Ci%C3%AAncia%20e%20da%20T%C3%A9cnica%20-%20Profa%20M%C3%A1rcia%20Barros%202026_0.pdf",
          "https://ocw.mit.edu/courses/sts-002-toward-the-scientific-revolution-fall-2003/",
          "https://ocw.mit.edu/courses/sts-003-the-rise-of-modern-science-fall-2010/",
          "https://oyc.yale.edu/history/hist-234"
        ]
      },
      {
        "id": "hist-economica",
        "titulo": "História econômica",
        "optativo": true,
        "resumo": "Por que algumas regiões enriqueceram antes: população, comércio, escravidão, indústria, instituições e desenvolvimento, com o Brasil no conjunto.",
        "fontes": [
          {
            "t": "História econômica global",
            "a": "Robert C. Allen",
            "tipo": "livro",
            "isbn": "9788525436740",
            "nota": "L&PM, 2017. Nove capítulos curtos, bom ponto de partida."
          },
          {
            "t": "The British Industrial Revolution in Global Perspective",
            "a": "Robert C. Allen",
            "tipo": "livro",
            "isbn": "9780521687850",
            "nota": "Cambridge, 2009. A tese dos salários altos e da energia barata."
          },
          {
            "t": "The Great Divergence",
            "a": "Kenneth Pomeranz",
            "tipo": "livro",
            "isbn": "9780691217185",
            "nota": "Princeton, reedição de 2021. Compara a Inglaterra com o delta do Yangzi."
          },
          {
            "t": "Capitalismo e escravidão",
            "a": "Eric Williams",
            "tipo": "livro",
            "isbn": "9788535920505",
            "nota": "Companhia das Letras, 2012. Publicado em 1944."
          },
          {
            "t": "Formação econômica do Brasil",
            "a": "Celso Furtado",
            "tipo": "livro",
            "isbn": "9788535909524",
            "nota": "Companhia das Letras. Publicado em 1959."
          },
          {
            "t": "World Economic History before the Industrial Revolution",
            "a": "Gregory Clark (UC Davis)",
            "tipo": "aulas",
            "url": "https://www.youtube.com/playlist?list=PL_w_qWAQZtAYqD1KnrMdZ5vpxyNUlq_rr",
            "livre": true,
            "nota": "26 aulas de 2009. O autor defende uma posição controversa sobre cultura e seleção; leia como parte do debate."
          },
          {
            "t": "African History through the Lens of Economics",
            "a": "Wheeler Institute (London Business School)",
            "tipo": "aulas",
            "url": "https://www.youtube.com/playlist?list=PLyoTmPKQf7D4Zq13-oBP9i5XjND-3I2Kp",
            "livre": true,
            "nota": "Aulas de vários economistas e historiadores."
          }
        ],
        "passos": [
          {
            "id": "hist-economica-1",
            "t": "Medir economias do passado",
            "d": "Salários, preços e altura de esqueletos permitem estimar padrões de vida antes das contas nacionais. No modelo malthusiano, ganhos de técnica viravam população maior em vez de renda maior.",
            "onde": "Allen, História econômica global, cap. 1, sobre a grande divergência; Clark, aulas 2 a 4, sobre a lógica do modelo malthusiano, e aula 6, 'Stagnating Living Standards before 1800'",
            "fazer": "Com a base Maddison, faça um gráfico do PIB por habitante de Reino Unido, China, Índia e Brasil. Anote em que anos há lacuna e quanto confia nos números antes de 1800.",
            "comp": [
              {
                "tipo": "prática",
                "t": "GDP per capita: Maddison Project Database",
                "a": "Our World in Data",
                "url": "https://ourworldindata.org/grapher/gdp-per-capita-maddison",
                "nota": "Gráfico interativo com dados para baixar."
              },
              {
                "tipo": "texto",
                "t": "An Essay on the Principle of Population",
                "a": "Thomas Malthus (Project Gutenberg)",
                "ano": 1798,
                "url": "https://www.gutenberg.org/ebooks/4239",
                "nota": "Em inglês."
              }
            ]
          },
          {
            "id": "hist-economica-2",
            "t": "Comércio e Estados mercantis",
            "d": "Entre 1500 e 1800 o comércio atlântico deslocou renda para o noroeste da Europa. Companhias com monopólio, tarifas e marinha de guerra faziam parte desse comércio.",
            "onde": "Allen, História econômica global, cap. 2, sobre a ascensão do Ocidente; OpenStax World History, vol. 2, seções 5.3, 'The Mercantilist Economy', e 6.2, 'The Rise of a Global Economy'",
            "fazer": "Leia o capítulo em que Adam Smith critica o sistema mercantil. Resuma a ideia de riqueza que ele ataca e diga que grupos, segundo ele, ganhavam com ela.",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Wealth of Nations",
                "a": "Adam Smith (Project Gutenberg)",
                "ano": 1776,
                "url": "https://www.gutenberg.org/ebooks/3300",
                "nota": "Livro IV, capítulo 1, sobre o sistema mercantil."
              }
            ]
          },
          {
            "id": "hist-economica-3",
            "t": "Por que a Revolução Industrial foi britânica",
            "d": "Allen responde com salários altos e carvão barato, que tornavam lucrativo trocar gente por máquina. Jane Humphries contesta os dados de salário, que deixam de fora mulheres e crianças.",
            "onde": "Allen, The British Industrial Revolution, capítulos 'The high-wage economy of pre-industrial Britain', 'The cheap energy economy' e 'Why was the Industrial Revolution British?'; Clark, aulas 23 e 24",
            "fazer": "Monte um quadro com a tese de Allen, a objeção de Humphries e a tese das instituições. Que dado decidiria entre elas?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Industrial Revolution and the Industrious Revolution",
                "a": "Jan de Vries",
                "ano": 1994,
                "url": "https://doi.org/10.1017/s0022050700014467",
                "nota": "As famílias passaram a trabalhar mais para consumir. Acesso pago."
              },
              {
                "tipo": "aula",
                "t": "Theories of the Industrial Revolution",
                "a": "Gregory Clark (UC Davis)",
                "ano": 2009,
                "url": "https://www.youtube.com/watch?v=3EnfFzRxRpU",
                "nota": "Aula 23 do curso."
              }
            ]
          },
          {
            "id": "hist-economica-4",
            "t": "A grande divergência",
            "d": "Pomeranz sustenta que, por volta de 1750, o delta do Yangzi e a Inglaterra tinham níveis de vida parecidos. Carvão e terras americanas teriam aberto a distância; outros autores encontram diferença já no século XVII.",
            "onde": "Pomeranz, cap. 5, 'Shared Constraints', e cap. 6, 'Abolishing the Land Constraint'",
            "fazer": "Explique o conceito de hectares fantasmas e refaça a conta do apêndice D com os valores que o autor usa. O resultado depende de que suposição?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The early modern great divergence",
                "a": "Stephen Broadberry e Bishnupriya Gupta",
                "ano": 2005,
                "url": "https://doi.org/10.1111/j.1468-0289.2005.00331.x",
                "nota": "Salários e preços de 1500 a 1800, com conclusão contrária à de Pomeranz. Acesso pago."
              }
            ]
          },
          {
            "id": "hist-economica-5",
            "t": "Escravidão e capitalismo",
            "d": "Williams ligou lucros do tráfico e do açúcar à industrialização britânica e atribuiu a abolição ao declínio das colônias. A segunda tese foi muito contestada; a primeira voltou ao debate.",
            "onde": "Williams, cap. 3, 'O comércio britânico e o comércio marítimo triangular', cap. 5 e cap. 7, 'O desenvolvimento do capitalismo britânico, 1783-1833'",
            "fazer": "Formule as duas teses de Williams em uma frase cada. Use o artigo de Marquese para dizer o que a pesquisa posterior fez com cada uma.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Capitalismo & escravidão e a historiografia sobre a escravidão nas Américas",
                "a": "Rafael Marquese",
                "ano": 2012,
                "url": "https://doi.org/10.1590/s0103-40142012000200023",
                "nota": "Publicado em Estudos Avançados."
              }
            ]
          },
          {
            "id": "hist-economica-6",
            "t": "África na economia mundial",
            "d": "O tráfico levou mais de doze milhões de pessoas embarcadas pelo Atlântico e alterou as sociedades de origem. Depois vieram as culturas de exportação e a infraestrutura voltada para os portos.",
            "onde": "Allen, História econômica global, cap. 7, sobre a África; Wheeler Institute, semana 4, sessões 1 e 2, sobre o tráfico, e semana 7, sessão 1, sobre infraestrutura e extração",
            "fazer": "Desenhe num mapa as ferrovias coloniais de um país africano, com minas, plantações e portos. O traçado atendia a que comércio?",
            "comp": [
              {
                "tipo": "aula",
                "t": "The Slave Trades",
                "a": "Wheeler Institute",
                "url": "https://www.youtube.com/watch?v=V2S7fo2uOAY",
                "nota": "Semana 4, sessão 1, do curso de história africana."
              }
            ]
          },
          {
            "id": "hist-economica-7",
            "t": "Américas, instituições e desigualdade",
            "d": "México, Peru e Nova Inglaterra seguiram caminhos muito diferentes depois da conquista. Acemoglu, Johnson e Robinson explicam a distância por instituições; David Albouy criticou a qualidade dos dados de mortalidade que sustentam o teste.",
            "onde": "Allen, História econômica global, cap. 6, sobre as Américas; artigo de Acemoglu, Johnson e Robinson, introdução e seção sobre a hipótese",
            "fazer": "Escreva a cadeia causal do artigo em quatro setas. Aponte em qual delas a história do Brasil colonial encaixa mal.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "The Colonial Origins of Comparative Development",
                "a": "Daron Acemoglu, Simon Johnson e James Robinson",
                "ano": 2001,
                "url": "https://economics.mit.edu/sites/default/files/publications/colonial-origins-of-comparative-development.pdf",
                "nota": "PDF na página do departamento de Economia do MIT."
              }
            ]
          },
          {
            "id": "hist-economica-8",
            "t": "O Brasil de Furtado",
            "d": "Furtado leu a história brasileira como sucessão de economias exportadoras com pouca diversificação interna. Pesquisas posteriores deram mais peso ao mercado interno colonial.",
            "onde": "Furtado, parte 1, 'Fundamentos econômicos da ocupação territorial', e cap. 20, 'Gestação da economia cafeeira'",
            "fazer": "Desenhe o fluxo de renda da economia açucareira segundo Furtado. Acrescente o que ele deixa de fora: alimentos, tropas, pequenos produtores.",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Formação econômica do Brasil, cinquenta anos depois",
                "a": "Alexandre de Freitas Barbosa",
                "ano": 2010,
                "url": "https://doi.org/10.11606/issn.2316-901x.v0i50p145-162",
                "nota": "Publicado na Revista do IEB."
              }
            ]
          },
          {
            "id": "hist-economica-9",
            "t": "Crise de 1929 e indústria brasileira",
            "d": "Para Furtado, a compra de café pelo governo sustentou a renda e empurrou a indústria nos anos 1930. Outros autores encontram crescimento industrial relevante antes de 1930.",
            "onde": "Furtado, caps. 30 a 33, sobre a crise do café e o deslocamento do centro dinâmico; OpenStax World History, vol. 2, seção 12.3, 'The Great Depression'",
            "fazer": "Compare a explicação de Furtado com as reunidas por Suzigan. Qual série estatística você usaria para testar cada uma?",
            "comp": [
              {
                "tipo": "artigo",
                "t": "Industrialização brasileira em perspectiva histórica",
                "a": "Wilson Suzigan",
                "ano": 2000,
                "url": "https://doi.org/10.29182/hehe.v3i2.143",
                "nota": "Publicado em História Econômica & História de Empresas."
              }
            ]
          },
          {
            "id": "hist-economica-10",
            "t": "Desenvolvimento depois de 1945",
            "d": "Bretton Woods criou regras para câmbio e crédito. Japão, Coreia do Sul e China cresceram com planejamento e indústria, enquanto a América Latina entrou em crise de dívida nos anos 1980.",
            "onde": "Allen, História econômica global, cap. 8, sobre industrialização tardia, e cap. 9, sobre o grande impulso; OpenStax World History, vol. 2, seção 15.1, 'A Global Economy'",
            "fazer": "Compare Brasil e Coreia do Sul entre 1960 e 2000 em escolaridade, exportação de manufaturados e inflação. Que diferença apareceu primeiro?",
            "comp": [
              {
                "tipo": "texto",
                "t": "The Bretton Woods Agreements",
                "a": "Avalon Project (Yale)",
                "ano": 1944,
                "url": "https://avalon.law.yale.edu/20th_century/decad047.asp",
                "nota": "Texto dos acordos, em inglês."
              }
            ]
          }
        ],
        "base": [
          "https://www.dac.unicamp.br/sistemas/catalogos/grad/catalogo2026/disciplinas/hh.html",
          "https://ocw.mit.edu/courses/21h-383-technology-and-the-global-economy-1000-2000-fall-2016/",
          "https://ocw.mit.edu/courses/14-731-economic-history-spring-2009/",
          "https://ocw.mit.edu/courses/sts-025j-making-the-modern-world-the-industrial-revolution-in-global-perspective-fall-2009/",
          "https://www.youtube.com/playlist?list=PL_w_qWAQZtAYqD1KnrMdZ5vpxyNUlq_rr",
          "https://www.youtube.com/playlist?list=PLyoTmPKQf7D4Zq13-oBP9i5XjND-3I2Kp"
        ]
      }
    ]
  }
];
