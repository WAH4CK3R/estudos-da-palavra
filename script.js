
function removerAcentos(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function buscarConteudo() {

    let campo = document.getElementById("campoBusca");

   let termo = removerAcentos(campo.value.toLowerCase());

    let resultado = document.getElementById("resultadoBusca");

    let conteudos = [
        {
            nome: "Estudo de Davi",
            endereco: "estudos/davi.html"
        },
        {
            nome: "Estudo de José",
            endereco: "estudos/jose.html"
        },
        {
            nome: "Reflexão: Confie no Senhor",
            endereco: "reflexoes/confiar-em-deus.html"
        },
        {
            nome: "Reflexão: A força da esperança",
            endereco: "reflexoes/forca-da-esperanca.html"
        },
        {
            nome: "Oração de Gratidão",
            endereco: "oracoes/oracao-gratidao.html"
        },
        {
            nome: "Oração por Sabedoria",
            endereco: "oracoes/oracao-sabedoria.html"
        },
        {
            nome: "Oração nos Momentos Difíceis",
            endereco: "oracoes/oracao-momentos-dificeis.html"
        }
    ];

    let encontrados = conteudos.filter(function(item) {
        let nome = removerAcentos(item.nome.toLowerCase());

        return nome.includes(termo);
    });

    if (termo === "") {
        resultado.innerHTML = "Digite uma palavra para pesquisar.";
        return;
    }

    if (encontrados.length === 0) {
        resultado.innerHTML = "Nenhum conteúdo encontrado.";
        return;
    }

    resultado.innerHTML = encontrados.map(function(item) {
        return `<p><a href="${item.endereco}">${item.nome}</a></p>`;
    }).join("");

}

// VERSÍCULO DO DIA

const versiculos = [
    {
        texto: "O Senhor é o meu pastor; nada me faltará.",
        referencia: "Salmos 23:1"
    },
    {
        texto: "Posso todas as coisas naquele que me fortalece.",
        referencia: "Filipenses 4:13"
    },
    {
        texto: "Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento.",
        referencia: "Provérbios 3:5"
    },
    {
        texto: "Lâmpada para os meus pés é tua palavra e luz, para o meu caminho.",
        referencia: "Salmos 119:105"
    },
    {
        texto: "Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus; eu te esforço, e te ajudo, e te sustento com a destra da minha justiça.",
        referencia: "Isaías 41:10"
    },
    {
        texto: "Entrega o teu caminho ao Senhor; confia nele, e ele tudo fará.",
        referencia: "Salmos 37:5"
    },
    {
        texto: "Mas buscai primeiro o Reino de Deus, e a sua justiça, e todas essas coisas vos serão acrescentadas.",
        referencia: "Mateus 6:33"
    },
    {
        texto: "Alegrai-vos na esperança, sede pacientes na tribulação, perseverai na oração.",
        referencia: "Romanos 12:12"
    },
    {
        texto: "Porque a sua ira dura só um momento; no seu favor está a vida; o choro pode durar uma noite, mas a alegria vem pela manhã.",
        referencia: "Salmos 30:5"
    },
    {
        texto: "O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a força da minha vida; de quem me recearei?",
        referencia: "Salmos 27:1"
    },
    {
        texto: "Misericordioso e piedoso é o Senhor; longânimo e grande em benignidade.",
        referencia: "Salmos 103:8"
    },
    {
        texto: "O Senhor é o meu rochedo, e o meu lugar forte, e o meu libertador; o meu Deus, a minha fortaleza, em quem confio; o meu escudo, a força da minha salvação e o meu alto refúgio.",
        referencia: "Salmos 18:2"
    },
    {
        texto: "A minha porção é o Senhor, diz a minha alma; portanto, esperarei nele.",
        referencia: "Lamentações 3:24"
    },
    {
        texto: "O Senhor é a minha força e o meu escudo; nele confiou o meu coração, e fui socorrido; pelo que o meu coração salta de prazer, e com o meu canto o louvarei.",
        referencia: "Salmos 28:7"
    },
    {
        texto: "E a esperança não traz confusão, porquanto o amor de Deus está derramado em nosso coração pelo Espírito Santo que nos foi dado.",
        referencia: "Romanos 5:5"
    },
    {
        texto: "O Senhor aperfeiçoará o que me concerne; a tua benignidade, ó Senhor, é para sempre; não desampares as obras das tuas mãos.",
        referencia: "Salmos 138:8"
    },
    {
        texto: "Deixo-vos a paz, a minha paz vos dou; não vo-la dou como o mundo a dá. Não se turbe o vosso coração, nem se atemorize.",
        referencia: "João 14:27"
    },
    {
        texto: "E disse-me: A minha graça te basta, porque o meu poder se aperfeiçoa na fraqueza. De boa vontade, pois, me gloriarei nas minhas fraquezas, para que em mim habite o poder de Cristo.",
        referencia: "2 Coríntios 12:9"
    },
    {
        texto: "Não to mandei eu? Esforça-te e tem bom ânimo; não pasmes, nem te espantes, porque o Senhor, teu Deus, é contigo, por onde quer que andares.",
        referencia: "Josué 1:9"
    },
    {
        texto: "Deus é o nosso refúgio e fortaleza, socorro bem-presente na angústia.",
        referencia: "Salmos 46:1"
    },
    {
        texto: "Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.",
        referencia: "1 Pedro 5:7"
    },
    {
        texto: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",
        referencia: "João 3:16"
    },
    {
        texto: "Torre forte é o nome do Senhor; para ela correrá o justo e estará em alto retiro.",
        referencia: "Provérbios 18:10"
    },
    {
        texto: "Provai e vede que o Senhor é bom; bem-aventurado o homem que nele confia.",
        referencia: "Salmos 34:8"
    },
    {
        texto: "Porque eu bem sei os pensamentos que penso de vós, diz o Senhor; pensamentos de paz e não de mal, para vos dar o fim que esperais.",
        referencia: "Jeremias 29:11"
    },
    {
        texto: "Deleita-te também no Senhor, e ele te concederá o que deseja o teu coração.",
        referencia: "Salmos 37:4"
    },
    {
        texto: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.",
        referencia: "Mateus 11:28"
    },
    {
        texto: "Lança o teu cuidado sobre o Senhor, e ele te susterá; nunca permitirá que o justo seja abalado.",
        referencia: "Salmos 55:22"
    },
    {
        texto: "E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus, daqueles que são chamados por seu decreto.",
        referencia: "Romanos 8:28"
    },
    {
        texto: "Tenho posto o Senhor continuamente diante de mim; por isso que ele está à minha mão direita, nunca vacilarei.",
        referencia: "Salmos 16:8"
    },
    {
        texto: "Tu conservarás em paz aquele cuja mente está firme em ti; porque ele confia em ti.",
        referencia: "Isaías 26:3"
    },
    {
        texto: "A minha alma espera somente em Deus; dele vem a minha salvação.",
        referencia: "Salmos 62:1"
    },
    {
        texto: "Ora, a fé é o firme fundamento das coisas que se esperam e a prova das coisas que se não veem.",
        referencia: "Hebreus 11:1"
    },
    {
        texto: "Aquietai-vos e sabei que eu sou Deus; serei exaltado entre as nações; serei exaltado sobre a terra.",
        referencia: "Salmos 46:10"
    },
    {
        texto: "Tenho-vos dito isso, para que em mim tenhais paz; no mundo tereis aflições, mas tende bom ânimo; eu venci o mundo.",
        referencia: "João 16:33"
    },
    {
        texto: "Perto está o Senhor de todos os que o invocam, de todos os que o invocam em verdade.",
        referencia: "Salmos 145:18"
    },
    {
        texto: "Regozijai-vos sempre. Orai sem cessar. Em tudo dai graças, porque esta é a vontade de Deus em Cristo Jesus para convosco.",
        referencia: "1 Tessalonicenses 5:16-18"
    },
    {
        texto: "Sejam agradáveis as palavras da minha boca e a meditação do meu coração perante a tua face, Senhor, rocha minha e libertador meu!",
        referencia: "Salmos 19:14"
    },
    {
        texto: "Ele te declarou, ó homem, o que é bom; e que é o que o Senhor pede de ti, senão que pratiques a justiça, e ames a beneficência, e andes humildemente com o teu Deus?",
        referencia: "Miqueias 6:8"
    },
    {
        texto: "Escondi a tua palavra no meu coração, para eu não pecar contra ti.",
        referencia: "Salmos 119:11"
    },
    {
        texto: "Porque Deus não nos deu o espírito de temor, mas de fortaleza, e de amor, e de moderação.",
        referencia: "2 Timóteo 1:7"
    },
    {
        texto: "Sonda-me, ó Deus, e conhece o meu coração; prova-me e conhece os meus pensamentos. E vê se há em mim algum caminho mau e guia-me pelo caminho eterno.",
        referencia: "Salmos 139:23-24"
    },
    {
        texto: "No demais, irmãos meus, fortalecei-vos no Senhor e na força do seu poder.",
        referencia: "Efésios 6:10"
    },
    {
        texto: "Sobre tudo o que se deve guardar, guarda o teu coração, porque dele procedem as saídas da vida.",
        referencia: "Provérbios 4:23"
    },
    {
        texto: "Bem-aventurado o varão que não anda segundo o conselho dos ímpios, nem se detém no caminho dos pecadores, nem se assenta na roda dos escarnecedores.",
        referencia: "Salmos 1:1"
    },
    {
        texto: "Antes, tem o seu prazer na lei do Senhor, e na sua lei medita de dia e de noite.",
        referencia: "Salmos 1:2"
    },
    {
        texto: "Pois será como a árvore plantada junto a ribeiros de águas, a qual dá o seu fruto na estação própria, e cujas folhas não caem, e tudo quanto fizer prosperará.",
        referencia: "Salmos 1:3"
    },
    {
        texto: "Espera no Senhor, anima-te, e ele fortalecerá o teu coração; espera, pois, no Senhor.",
        referencia: "Salmos 27:14"
    },
    {
        texto: "Esforçai-vos, e ele fortalecerá o vosso coração, vós todos os que esperais no Senhor.",
        referencia: "Salmos 31:24"
    },
    {
        texto: "Esperei com paciência no Senhor, e ele se inclinou para mim, e ouviu o meu clamor.",
        referencia: "Salmos 40:1"
    },
    {
        texto: "Por que estás abatida, ó minha alma, e por que te perturbas dentro de mim? Espera em Deus, pois ainda o louvarei. Ele é a salvação da minha face e o meu Deus.",
        referencia: "Salmos 42:11"
    },
    {
        texto: "Cria em mim, ó Deus, um coração puro e renova em mim um espírito reto.",
        referencia: "Salmos 51:10"
    },
    {
        texto: "Ó Deus, tu és o meu Deus; de madrugada te buscarei; a minha alma tem sede de ti; a minha carne te deseja muito em uma terra seca e cansada, onde não há água,",
        referencia: "Salmos 63:1"
    },
    {
        texto: "A minha carne e o meu coração desfalecem; mas Deus é a fortaleza do meu coração e a minha porção para sempre.",
        referencia: "Salmos 73:26"
    },
    {
        texto: "Porque o Senhor Deus é um sol e escudo; o Senhor dará graça e glória; não negará bem algum aos que andam na retidão.",
        referencia: "Salmos 84:11"
    },
    {
        texto: "Ensina-nos a contar os nossos dias, de tal maneira que alcancemos coração sábio.",
        referencia: "Salmos 90:12"
    },
    {
        texto: "Entrai pelas portas dele com louvor e em seus átrios, com hinos; louvai-o e bendizei o seu nome.",
        referencia: "Salmos 100:4"
    },
    {
        texto: "Louvai ao Senhor, porque ele é bom, porque a sua benignidade é para sempre.",
        referencia: "Salmos 107:1"
    },
    {
        texto: "Não temerá maus rumores; o seu coração está firme, confiando no Senhor.",
        referencia: "Salmos 112:7"
    },
    {
        texto: "Como purificará o jovem o seu caminho? Observando-o conforme a tua palavra.",
        referencia: "Salmos 119:9"
    },
    {
        texto: "Os teus testemunhos tenho eu tomado por herança para sempre, pois são o gozo do meu coração.",
        referencia: "Salmos 119:111"
    },
    {
        texto: "Tu és o meu refúgio e o meu escudo; espero na tua palavra.",
        referencia: "Salmos 119:114"
    },
    {
        texto: "Muita paz têm os que amam a tua lei, e para eles não há tropeço.",
        referencia: "Salmos 119:165"
    },
    {
        texto: "O Senhor te guardará de todo mal; ele guardará a tua alma.",
        referencia: "Salmos 121:7"
    },
    {
        texto: "Os que semeiam em lágrimas segarão com alegria.",
        referencia: "Salmos 126:5"
    },
    {
        texto: "Se o Senhor não edificar a casa, em vão trabalham os que edificam; se o Senhor não guardar a cidade, em vão vigia a sentinela.",
        referencia: "Salmos 127:1"
    },
    {
        texto: "Aguardo o Senhor; a minha alma o aguarda, e espero na sua palavra.",
        referencia: "Salmos 130:5"
    },
    {
        texto: "Eu te louvarei, porque de um modo terrível e tão maravilhoso fui formado; maravilhosas são as tuas obras, e a minha alma o sabe muito bem.",
        referencia: "Salmos 139:14"
    },
    {
        texto: "O temor do Senhor é o princípio da ciência; os loucos desprezam a sabedoria e a instrução.",
        referencia: "Provérbios 1:7"
    },
    {
        texto: "Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.",
        referencia: "Provérbios 3:6"
    },
    {
        texto: "A sabedoria é a coisa principal; adquire, pois, a sabedoria; sim, com tudo o que possuis, adquire o conhecimento.",
        referencia: "Provérbios 4:7"
    },
    {
        texto: "O temor do Senhor é o princípio da sabedoria, e a ciência do Santo, a prudência.",
        referencia: "Provérbios 9:10"
    },
    {
        texto: "O ódio excita contendas, mas o amor cobre todas as transgressões.",
        referencia: "Provérbios 10:12"
    },
    {
        texto: "A alma generosa engordará, e o que regar também será regado.",
        referencia: "Provérbios 11:25"
    },
    {
        texto: "A solicitude no coração do homem o abate, mas uma boa palavra o alegra.",
        referencia: "Provérbios 12:25"
    },
    {
        texto: "A resposta branda desvia o furor, mas a palavra dura suscita a ira.",
        referencia: "Provérbios 15:1"
    },
    {
        texto: "O coração do homem considera o seu caminho, mas o Senhor lhe dirige os passos.",
        referencia: "Provérbios 16:9"
    },
    {
        texto: "Em todo o tempo ama o amigo; e na angústia nasce o irmão.",
        referencia: "Provérbios 17:17"
    },
    {
        texto: "O que acha uma mulher acha uma coisa boa e alcançou a benevolência do Senhor.",
        referencia: "Provérbios 18:22"
    },
    {
        texto: "Muitos propósitos há no coração do homem, mas o conselho do Senhor permanecerá.",
        referencia: "Provérbios 19:21"
    },
    {
        texto: "O que segue a justiça e a bondade achará a vida, a justiça e a honra.",
        referencia: "Provérbios 21:21a"
    },
    {
        texto: "Instrui o menino no caminho em que deve andar, e, até quando envelhecer, não se desviará dele.",
        referencia: "Provérbios 22:6"
    },
    {
        texto: "Como o ferro com o ferro se aguça, assim o homem afia o rosto do seu amigo.",
        referencia: "Provérbios 27:17"
    },
    {
        texto: "Tudo tem o seu tempo determinado, e há tempo para todo o propósito debaixo do céu:",
        referencia: "Eclesiastes 3:1"
    },
    {
        texto: "Melhor é o fim das coisas do que o princípio delas; melhor é o longânimo do que o altivo de coração.",
        referencia: "Eclesiastes 7:8"
    },
    {
        texto: "Confiai no Senhor perpetuamente; porque o Senhor Deus é uma rocha eterna.",
        referencia: "Isaías 26:4"
    },
    {
        texto: "Dá vigor ao cansado e multiplica as forças ao que não tem nenhum vigor.",
        referencia: "Isaías 40:29"
    },
    {
        texto: "Quando passares pelas águas, estarei contigo, e, quando pelos rios, eles não te submergirão; quando passares pelo fogo, não te queimarás, nem a chama arderá em ti.",
        referencia: "Isaías 43:2"
    },
    {
        texto: "Porque eu, o Senhor, teu Deus, te tomo pela tua mão direita e te digo: não temas, que eu te ajudo.",
        referencia: "Isaías 41:13"
    },
    {
        texto: "Porque as montanhas se desviarão e os outeiros tremerão; mas a minha benignidade não se desviará de ti, e o concerto da minha paz não mudará, diz o Senhor, que se compadece de ti.",
        referencia: "Isaías 54:10"
    },
    {
        texto: "Há muito que o Senhor me apareceu, dizendo: Com amor eterno te amei; também com amável benignidade te atraí.",
        referencia: "Jeremias 31:3"
    },
    {
        texto: "Clama a mim, e responder-te-ei e anunciar-te-ei coisas grandes e firmes, que não sabes.",
        referencia: "Jeremias 33:3"
    },
    {
        texto: "As misericórdias do Senhor são a causa de não sermos consumidos; porque as suas misericórdias não têm fim. Novas são cada manhã; grande é a tua fidelidade.",
        referencia: "Lamentações 3:22-23"
    },
    {
        texto: "Ele livra, e salva, e opera sinais e maravilhas no céu e na terra; ele livrou Daniel do poder dos leões.",
        referencia: "Daniel 6:27"
    },
    {
        texto: "Eu, porém, esperarei no Senhor; esperei no Deus da minha salvação; o meu Deus me ouvirá.",
        referencia: "Miqueias 7:7"
    },
    {
        texto: "O Senhor é bom, uma fortaleza no dia da angústia, e conhece os que confiam nele.",
        referencia: "Naum 1:7"
    },
    {
        texto: "Jeová, o Senhor, é minha força, e fará os meus pés como os das cervas, e me fará andar sobre as minhas alturas. (Para o cantor-mor sobre os meus instrumentos de música.)",
        referencia: "Habacuque 3:19"
    },
    {
        texto: "O Senhor, teu Deus, está no meio de ti, poderoso para te salvar; ele se deleitará em ti com alegria; calar-se-á por seu amor, regozijar-se-á em ti com júbilo.",
        referencia: "Sofonias 3:17"
    },
    {
        texto: "E respondeu e me falou, dizendo: Esta é a palavra do Senhor a Zorobabel, dizendo: Não por força, nem por violência, mas pelo meu Espírito, diz o Senhor dos Exércitos.",
        referencia: "Zacarias 4:6"
    },
    {
        texto: "Assim resplandeça a vossa luz diante dos homens, para que vejam as vossas boas obras e glorifiquem o vosso Pai, que está nos céus.",
        referencia: "Mateus 5:16"
    },
    {
        texto: "Porque onde estiver o vosso tesouro, aí estará também o vosso coração.",
        referencia: "Mateus 6:21"
    },
    {
        texto: "Pedi, e dar-se-vos-á; buscai e encontrareis; batei, e abrir-se-vos-á.",
        referencia: "Mateus 7:7"
    },
    {
        texto: "E Jesus, olhando para eles, disse-lhes: Aos homens é isso impossível, mas a Deus tudo é possível.",
        referencia: "Mateus 19:26"
    },
    {
        texto: "E Jesus disse-lhe: Amarás o Senhor, teu Deus, de todo o teu coração, e de toda a tua alma, e de todo o teu pensamento.",
        referencia: "Mateus 22:37"
    },
    {
        texto: "Portanto, ide, ensinai todas as nações, batizando-as em nome do Pai, e do Filho, e do Espírito Santo; ensinando-as a guardar todas as coisas que eu vos tenho mandado; e eis que eu estou convosco todos os dias, até à consumação dos séculos. Amém!",
        referencia: "Mateus 28:19-20"
    },
    {
        texto: "E Jesus disse-lhe: Se tu podes crer; tudo é possível ao que crê.",
        referencia: "Marcos 9:23"
    },
    {
        texto: "Jesus, porém, olhando para eles, disse: Para os homens é impossível, mas não para Deus, porque para Deus todas as coisas são possíveis.",
        referencia: "Marcos 10:27"
    },
    {
        texto: "Por isso, vos digo que tudo o que pedirdes, orando, crede que o recebereis e tê-lo-eis.",
        referencia: "Marcos 11:24"
    },
    {
        texto: "Amarás, pois, ao Senhor, teu Deus, de todo o teu coração, e de toda a tua alma, e de todo o teu entendimento, e de todas as tuas forças; este é o primeiro mandamento.",
        referencia: "Marcos 12:30"
    },
    {
        texto: "Porque para Deus nada é impossível.",
        referencia: "Lucas 1:37"
    },
    {
        texto: "E como vós quereis que os homens vos façam, da mesma maneira fazei-lhes vós também.",
        referencia: "Lucas 6:31"
    },
    {
        texto: "E eu vos digo a vós: Pedi, e dar-se-vos-á; buscai, e achareis; batei, e abrir-se-vos-á;",
        referencia: "Lucas 11:9"
    },
    {
        texto: "Não temas, ó pequeno rebanho, porque a vosso Pai agradou dar-vos o Reino.",
        referencia: "Lucas 12:32"
    },
    {
        texto: "Mas ele respondeu: As coisas que são impossíveis aos homens são possíveis a Deus.",
        referencia: "Lucas 18:27"
    },
    {
        texto: "Falou-lhes, pois, Jesus outra vez, dizendo: Eu sou a luz do mundo; quem me segue não andará em trevas, mas terá a luz da vida.",
        referencia: "João 8:12"
    },
    {
        texto: "Disse-lhe Jesus: Eu sou a ressurreição e a vida; quem crê em mim, ainda que esteja morto, viverá;",
        referencia: "João 11:25"
    },
    {
        texto: "Disse-lhe Jesus: Eu sou o caminho, e a verdade, e a vida. Ninguém vem ao Pai senão por mim.",
        referencia: "João 14:6"
    },
    {
        texto: "Não vos deixarei órfãos; voltarei para vós.",
        referencia: "João 14:18"
    },
    {
        texto: "Eu sou a videira, vós, as varas; quem está em mim, e eu nele, este dá muito fruto, porque sem mim nada podereis fazer.",
        referencia: "João 15:5"
    },
    {
        texto: "Até agora, nada pedistes em meu nome; pedi e recebereis, para que a vossa alegria se cumpra.",
        referencia: "João 16:24"
    },
    {
        texto: "Mas recebereis a virtude do Espírito Santo, que há de vir sobre vós; e ser-me-eis testemunhas tanto em Jerusalém como em toda a Judeia e Samaria e até aos confins da terra.",
        referencia: "Atos 1:8"
    },
    {
        texto: "Porque não me envergonho do evangelho de Cristo, pois é o poder de Deus para salvação de todo aquele que crê, primeiro do judeu e também do grego.",
        referencia: "Romanos 1:16"
    },
    {
        texto: "Sendo, pois, justificados pela fé, temos paz com Deus por nosso Senhor Jesus Cristo;",
        referencia: "Romanos 5:1"
    },
    {
        texto: "Portanto, agora, nenhuma condenação há para os que estão em Cristo Jesus, que não andam segundo a carne, mas segundo o espírito.",
        referencia: "Romanos 8:1"
    },
    {
        texto: "Que diremos, pois, a estas coisas? Se Deus é por nós, quem será contra nós?",
        referencia: "Romanos 8:31"
    },
    {
        texto: "Porque estou certo de que nem a morte, nem a vida, nem os anjos, nem os principados, nem as potestades, nem o presente, nem o porvir, nem a altura, nem a profundidade, nem alguma outra criatura nos poderá separar do amor de Deus, que está em Cristo Jesus, nosso Senhor!",
        referencia: "Romanos 8:38-39"
    },
    {
        texto: "A saber: Se, com a tua boca, confessares ao Senhor Jesus e, em teu coração, creres que Deus o ressuscitou dos mortos, serás salvo.",
        referencia: "Romanos 10:9"
    },
    {
        texto: "De sorte que a fé é pelo ouvir, e o ouvir pela palavra de Deus.",
        referencia: "Romanos 10:17"
    },
    {
        texto: "E não vos conformeis com este mundo, mas transformai-vos pela renovação do vosso entendimento, para que experimenteis qual seja a boa, agradável e perfeita vontade de Deus.",
        referencia: "Romanos 12:2"
    },
    {
        texto: "Ora, o Deus de esperança vos encha de todo o gozo e paz em crença, para que abundeis em esperança pela virtude do Espírito Santo.",
        referencia: "Romanos 15:13"
    },
    {
        texto: "Não veio sobre vós tentação, senão humana; mas fiel é Deus, que vos não deixará tentar acima do que podeis; antes, com a tentação dará também o escape, para que a possais suportar.",
        referencia: "1 Coríntios 10:13"
    },
    {
        texto: "Agora, pois, permanecem a fé, a esperança e o amor, estes três; mas o maior destes é o amor.",
        referencia: "1 Coríntios 13:13"
    },
    {
        texto: "Todas as vossas coisas sejam feitas com amor.",
        referencia: "1 Coríntios 16:14"
    },
    {
        texto: "Por isso, não desfalecemos; mas, ainda que o nosso homem exterior se corrompa, o interior, contudo, se renova de dia em dia.",
        referencia: "2 Coríntios 4:16"
    },
    {
        texto: "Porque andamos por fé e não por vista.",
        referencia: "2 Coríntios 5:7"
    },
    {
        texto: "Assim que, se alguém está em Cristo, nova criatura é: as coisas velhas já passaram; eis que tudo se fez novo.",
        referencia: "2 Coríntios 5:17"
    },
    {
        texto: "Cada um contribua segundo propôs no seu coração, não com tristeza ou por necessidade; porque Deus ama ao que dá com alegria.",
        referencia: "2 Coríntios 9:7"
    },
    {
        texto: "Já estou crucificado com Cristo; e vivo, não mais eu, mas Cristo vive em mim; e a vida que agora vivo na carne vivo-a na fé do Filho de Deus, o qual me amou e se entregou a si mesmo por mim.",
        referencia: "Gálatas 2:20"
    },
    {
        texto: "Mas o fruto do Espírito é: amor, gozo, paz, longanimidade, benignidade, bondade, fé, mansidão, temperança. Contra essas coisas não há lei.",
        referencia: "Gálatas 5:22-23"
    },
    {
        texto: "Porque pela graça sois salvos, por meio da fé; e isso não vem de vós; é dom de Deus. Não vem das obras, para que ninguém se glorie.",
        referencia: "Efésios 2:8-9"
    },
    {
        texto: "Ora, àquele que é poderoso para fazer tudo muito mais abundantemente além daquilo que pedimos ou pensamos, segundo o poder que em nós opera,",
        referencia: "Efésios 3:20"
    },
    {
        texto: "Antes, sede uns para com os outros benignos, misericordiosos, perdoando-vos uns aos outros, como também Deus vos perdoou em Cristo.",
        referencia: "Efésios 4:32"
    },
    {
        texto: "Revesti-vos de toda a armadura de Deus, para que possais estar firmes contra as astutas ciladas do diabo;",
        referencia: "Efésios 6:11"
    },
    {
        texto: "Tendo por certo isto mesmo: que aquele que em vós começou a boa obra a aperfeiçoará até ao Dia de Jesus Cristo.",
        referencia: "Filipenses 1:6"
    },
    {
        texto: "Nada façais por contenda ou por vanglória, mas por humildade; cada um considere os outros superiores a si mesmo.",
        referencia: "Filipenses 2:3"
    },
    {
        texto: "Prossigo para o alvo, pelo prêmio da soberana vocação de Deus em Cristo Jesus.",
        referencia: "Filipenses 3:14"
    },
    {
        texto: "O meu Deus, segundo as suas riquezas, suprirá todas as vossas necessidades em glória, por Cristo Jesus.",
        referencia: "Filipenses 4:19"
    },
    {
        texto: "Pensai nas coisas que são de cima e não nas que são da terra;",
        referencia: "Colossenses 3:2"
    },
    {
        texto: "E, tudo quanto fizerdes, fazei-o de todo o coração, como ao Senhor e não aos homens,",
        referencia: "Colossenses 3:23"
    },
    {
        texto: "E a paz de Deus, para a qual também fostes chamados em um corpo, domine em vossos corações; e sede agradecidos.",
        referencia: "Colossenses 3:15"
    },
    {
        texto: "Fiel é o que vos chama, o qual também o fará.",
        referencia: "1 Tessalonicenses 5:24"
    },
    {
        texto: "Mas fiel é o Senhor, que vos confortará e guardará do maligno.",
        referencia: "2 Tessalonicenses 3:3"
    },
    {
        texto: "Ninguém despreze a tua mocidade; mas sê o exemplo dos fiéis, na palavra, no trato, no amor, no espírito, na fé, na pureza.",
        referencia: "1 Timóteo 4:12"
    },
    {
        texto: "Toda Escritura divinamente inspirada é proveitosa para ensinar, para redarguir, para corrigir, para instruir em justiça, para que o homem de Deus seja perfeito e perfeitamente instruído para toda boa obra.",
        referencia: "2 Timóteo 3:16-17"
    },
    {
        texto: "Porque a palavra de Deus é viva, e eficaz, e mais penetrante do que qualquer espada de dois gumes, e penetra até à divisão da alma, e do espírito, e das juntas e medulas, e é apta para discernir os pensamentos e intenções do coração.",
        referencia: "Hebreus 4:12"
    },
    {
        texto: "Retenhamos firmes a confissão da nossa esperança, porque fiel é o que prometeu.",
        referencia: "Hebreus 10:23"
    },
    {
        texto: "Ora, sem fé é impossível agradar-lhe, porque é necessário que aquele que se aproxima de Deus creia que ele existe e que é galardoador dos que o buscam.",
        referencia: "Hebreus 11:6"
    },
    {
        texto: "Portanto, nós também, pois, que estamos rodeados de uma tão grande nuvem de testemunhas, deixemos todo embaraço e o pecado que tão de perto nos rodeia e corramos, com paciência, a carreira que nos está proposta, olhando para Jesus, autor e consumador da fé, o qual, pelo gozo que lhe estava proposto, suportou a cruz, desprezando a afronta, e assentou-se à destra do trono de Deus.",
        referencia: "Hebreus 12:1-2"
    },
    {
        texto: "Sejam vossos costumes sem avareza, contentando-vos com o que tendes; porque ele disse: Não te deixarei, nem te desampararei.",
        referencia: "Hebreus 13:5"
    },
    {
        texto: "E, se algum de vós tem falta de sabedoria, peça-a a Deus, que a todos dá liberalmente e não o lança em rosto; e ser-lhe-á dada.",
        referencia: "Tiago 1:5"
    },
    {
        texto: "Bem-aventurado o varão que sofre a tentação; porque, quando for provado, receberá a coroa da vida, a qual o Senhor tem prometido aos que o amam.",
        referencia: "Tiago 1:12"
    },
    {
        texto: "Toda boa dádiva e todo dom perfeito vêm do alto, descendo do Pai das luzes, em quem não há mudança, nem sombra de variação.",
        referencia: "Tiago 1:17"
    },
    {
        texto: "Sujeitai-vos, pois, a Deus; resisti ao diabo, e ele fugirá de vós.",
        referencia: "Tiago 4:7"
    },
    {
        texto: "Confessai as vossas culpas uns aos outros e orai uns pelos outros, para que sareis; a oração feita por um justo pode muito em seus efeitos.",
        referencia: "Tiago 5:16"
    },
    {
        texto: "Mas vós sois a geração eleita, o sacerdócio real, a nação santa, o povo adquirido, para que anuncieis as virtudes daquele que vos chamou das trevas para a sua maravilhosa luz;",
        referencia: "1 Pedro 2:9"
    },
    {
        texto: "E o Deus de toda a graça, que em Cristo Jesus vos chamou à sua eterna glória, depois de haverdes padecido um pouco, ele mesmo vos aperfeiçoará, confirmará, fortificará e fortalecerá.",
        referencia: "1 Pedro 5:10"
    },
    {
        texto: "Visto como o seu divino poder nos deu tudo o que diz respeito à vida e piedade, pelo conhecimento daquele que nos chamou por sua glória e virtude, pelas quais ele nos tem dado grandíssimas e preciosas promessas, para que por elas fiqueis participantes da natureza divina, havendo escapado da corrupção, que, pela concupiscência, há no mundo,",
        referencia: "2 Pedro 1:3-4"
    },
    {
        texto: "O Senhor não retarda a sua promessa, ainda que alguns a têm por tardia; mas é longânimo para convosco, não querendo que alguns se percam, senão que todos venham a arrepender-se.",
        referencia: "2 Pedro 3:9"
    },
    {
        texto: "Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados e nos purificar de toda injustiça.",
        referencia: "1 João 1:9"
    },
    {
        texto: "Vede quão grande amor nos tem concedido o Pai: que fôssemos chamados filhos de Deus. Por isso, o mundo não nos conhece, porque não conhece a ele.",
        referencia: "1 João 3:1"
    },
    {
        texto: "Amados, amemo-nos uns aos outros, porque o amor é de Deus; e qualquer que ama é nascido de Deus e conhece a Deus. Aquele que não ama não conhece a Deus, porque Deus é amor.",
        referencia: "1 João 4:7-8"
    },
    {
        texto: "No amor, não há temor; antes, o perfeito amor lança fora o temor; porque o temor tem consigo a pena, e o que teme não é perfeito em amor. Nós o amamos porque ele nos amou primeiro.",
        referencia: "1 João 4:18-19"
    },
    {
        texto: "Porque todo o que é nascido de Deus vence o mundo; e esta é a vitória que vence o mundo: a nossa fé.",
        referencia: "1 João 5:4"
    },
    {
        texto: "E esta é a confiança que temos nele: que, se pedirmos alguma coisa, segundo a sua vontade, ele nos ouve.",
        referencia: "1 João 5:14"
    },
    {
        texto: "Ora, àquele que é poderoso para vos guardar de tropeçar e apresentar-vos irrepreensíveis, com alegria, perante a sua glória,",
        referencia: "Judas 1:24"
    },
    {
        texto: "Eu sou o Alfa e o Ômega, o Princípio e o Fim, diz o Senhor, que é, e que era, e que há de vir, o Todo-Poderoso.",
        referencia: "Apocalipse 1:8"
    },
    {
        texto: "Eis que estou à porta e bato; se alguém ouvir a minha voz e abrir a porta, entrarei em sua casa e com ele cearei, e ele, comigo.",
        referencia: "Apocalipse 3:20"
    },
    {
        texto: "E Deus limpará de seus olhos toda lágrima, e não haverá mais morte, nem pranto, nem clamor, nem dor, porque já as primeiras coisas são passadas.",
        referencia: "Apocalipse 21:4"
    },
    {
        texto: "Eu sou o Alfa e o Ômega, o Princípio e o Fim, o Primeiro e o Derradeiro.",
        referencia: "Apocalipse 22:13"
    },
    {
        texto: "Elevo os olhos para os montes: de onde me virá o socorro? O meu socorro vem do Senhor, que fez o céu e a terra.",
        referencia: "Salmos 121:1-2"
    },
    {
        texto: "Confia ao Senhor as tuas obras, e teus pensamentos serão estabelecidos.",
        referencia: "Provérbios 16:3"
    },
    {
        texto: "E criou Deus o homem à sua imagem; à imagem de Deus o criou; macho e fêmea os criou.",
        referencia: "Gênesis 1:27"
    },
    {
        texto: "E far-te-ei uma grande nação, e abençoar-te-ei, e engrandecerei o teu nome, e tu serás uma bênção.",
        referencia: "Gênesis 12:2"
    },
    {
        texto: "O Senhor é a minha força e o meu cântico; ele me foi por salvação; este é o meu Deus; portanto, lhe farei uma habitação; ele é o Deus de meu pai; por isso, o exaltarei.",
        referencia: "Êxodo 15:2"
    },
    {
        texto: "O Senhor, pois, é aquele que vai adiante de ti; ele será contigo, não te deixará, nem te desamparará; não temas, nem te espantes.",
        referencia: "Deuteronômio 31:8"
    },
    {
        texto: "Porém o Senhor disse a Samuel: Não atentes para a sua aparência, nem para a altura da sua estatura, porque o tenho rejeitado; porque o Senhor não vê como vê o homem. Pois o homem vê o que está diante dos olhos, porém o Senhor olha para o coração.",
        referencia: "1 Samuel 16:7"
    },
    {
        texto: "E se o meu povo, que se chama pelo meu nome, se humilhar, e orar, e buscar a minha face, e se converter dos seus maus caminhos, então, eu ouvirei dos céus, e perdoarei os seus pecados, e sararei a sua terra.",
        referencia: "2 Crônicas 7:14"
    },
    {
        texto: "Porque eu sei que o meu Redentor vive, e que por fim se levantará sobre a terra.",
        referencia: "Jó 19:25"
    },
    {
        texto: "No dia em que eu temer, hei de confiar em ti.",
        referencia: "Salmos 56:3"
    },
    {
        texto: "Não temas, pois, porque estou contigo; trarei a tua semente desde o Oriente e te ajuntarei desde o Ocidente.",
        referencia: "Isaías 43:5"
    },
    {
        texto: "Porque os meus pensamentos não são os vossos pensamentos, nem os vossos caminhos, os meus caminhos, diz o Senhor. Porque, assim como os céus são mais altos do que a terra, assim são os meus caminhos mais altos do que os vossos caminhos, e os meus pensamentos, mais altos do que os vossos pensamentos.",
        referencia: "Isaías 55:8-9"
    },
    {
        texto: "Bendito o varão que confia no Senhor, e cuja esperança é o Senhor. Porque ele será como a árvore plantada junto às águas, que estende as suas raízes para o ribeiro e não receia quando vem o calor, mas a sua folha fica verde; e, no ano de sequidão, não se afadiga nem deixa de dar fruto.",
        referencia: "Jeremias 17:7-8"
    },
    {
        texto: "E vos darei um coração novo e porei dentro de vós um espírito novo; e tirarei o coração de pedra da vossa carne e vos darei um coração de carne.",
        referencia: "Ezequiel 36:26"
    },
    {
        texto: "Falou Daniel e disse: Seja bendito o nome de Deus para todo o sempre, porque dele é a sabedoria e a força; ele muda os tempos e as horas; ele remove os reis e estabelece os reis; ele dá sabedoria aos sábios e ciência aos inteligentes.",
        referencia: "Daniel 2:20-21"
    },
    {
        texto: "E rasgai o vosso coração, e não as vossas vestes, e convertei-vos ao Senhor, vosso Deus; porque ele é misericordioso, e compassivo, e tardio em irar-se, e grande em beneficência e se arrepende do mal.",
        referencia: "Joel 2:13"
    },
    {
        texto: "Corra, porém, o juízo como as águas, e a justiça, como o ribeiro impetuoso.",
        referencia: "Amós 5:24"
    },
    {
        texto: "Porque a visão é ainda para o tempo determinado, e até ao fim falará, e não mentirá; se tardar, espera-o, porque certamente virá, não tardará.",
        referencia: "Habacuque 2:3"
    },
    {
        texto: "Bem-aventurados os pacificadores, porque eles serão chamados filhos de Deus;",
        referencia: "Mateus 5:9"
    },
    {
        texto: "Não se vendem dois passarinhos por um ceitil? E nenhum deles cairá em terra sem a vontade de vosso Pai. E até mesmo os cabelos da vossa cabeça estão todos contados. Não temais, pois; mais valeis vós do que muitos passarinhos.",
        referencia: "Mateus 10:29-31"
    },
    {
        texto: "Porque onde estiverem dois ou três reunidos em meu nome, aí estou eu no meio deles.",
        referencia: "Mateus 18:20"
    },
    {
        texto: "O céu e a terra passarão, mas as minhas palavras não hão de passar.",
        referencia: "Mateus 24:35"
    },
    {
        texto: "Pois que aproveitaria ao homem ganhar todo o mundo e perder a sua alma?",
        referencia: "Marcos 8:36"
    },
    {
        texto: "E, respondendo ele, disse: Amarás ao Senhor, teu Deus, de todo o teu coração, e de toda a tua alma, e de todas as tuas forças, e de todo o teu entendimento e ao teu próximo como a ti mesmo.",
        referencia: "Lucas 10:27"
    },
    {
        texto: "Não se vendem cinco passarinhos por dois ceitis? E nenhum deles está esquecido diante de Deus. E até os cabelos da vossa cabeça estão todos contados. Não temais, pois; mais valeis vós do que muitos passarinhos.",
        referencia: "Lucas 12:6-7"
    },
    {
        texto: "E contou-lhes também uma parábola sobre o dever de orar sempre e nunca desfalecer,",
        referencia: "Lucas 18:1"
    },
    {
        texto: "E Jesus lhes disse: Eu sou o pão da vida; aquele que vem a mim não terá fome; e quem crê em mim nunca terá sede.",
        referencia: "João 6:35"
    },
    {
        texto: "O ladrão não vem senão a roubar, a matar e a destruir; eu vim para que tenham vida e a tenham com abundância.",
        referencia: "João 10:10"
    },
    {
        texto: "Um novo mandamento vos dou: Que vos ameis uns aos outros; como eu vos amei a vós, que também vós uns aos outros vos ameis. Nisto todos conhecerão que sois meus discípulos, se vos amardes uns aos outros.",
        referencia: "João 13:34-35"
    },
    {
        texto: "Se vós estiverdes em mim, e as minhas palavras estiverem em vós, pedireis tudo o que quiserdes, e vos será feito.",
        referencia: "João 15:7"
    },
    {
        texto: "E eles disseram: Crê no Senhor Jesus Cristo e serás salvo, tu e a tua casa.",
        referencia: "Atos 16:31"
    },
    {
        texto: "Não te deixes vencer do mal, mas vence o mal com o bem.",
        referencia: "Romanos 12:21"
    },
    {
        texto: "Porque tudo que dantes foi escrito para nosso ensino foi escrito, para que, pela paciência e consolação das Escrituras, tenhamos esperança.",
        referencia: "Romanos 15:4"
    },
    {
        texto: "Mas, como está escrito: As coisas que o olho não viu, e o ouvido não ouviu, e não subiram ao coração do homem são as que Deus preparou para os que o amam.",
        referencia: "1 Coríntios 2:9"
    },
    {
        texto: "Portanto, meus amados irmãos, sede firmes e constantes, sempre abundantes na obra do Senhor, sabendo que o vosso trabalho não é vão no Senhor.",
        referencia: "1 Coríntios 15:58"
    },
    {
        texto: "E não nos cansemos de fazer o bem, porque a seu tempo ceifaremos, se não houvermos desfalecido.",
        referencia: "Gálatas 6:9"
    },
    {
        texto: "Com toda a humildade e mansidão, com longanimidade, suportando-vos uns aos outros em amor,",
        referencia: "Efésios 4:2"
    },
    {
        texto: "Não estejais inquietos por coisa alguma; antes, as vossas petições sejam em tudo conhecidas diante de Deus, pela oração e súplicas, com ação de graças. E a paz de Deus, que excede todo o entendimento, guardará os vossos corações e os vossos sentimentos em Cristo Jesus.",
        referencia: "Filipenses 4:6-7"
    },
    {
        texto: "A palavra de Cristo habite em vós abundantemente, em toda a sabedoria, ensinando-vos e admoestando-vos uns aos outros, com salmos, hinos e cânticos espirituais; cantando ao Senhor com graça em vosso coração.",
        referencia: "Colossenses 3:16"
    },
    {
        texto: "Perseverai em oração, velando nela com ação de graças;",
        referencia: "Colossenses 4:2"
    },
    {
        texto: "Porque o mesmo Senhor descerá do céu com alarido, e com voz de arcanjo, e com a trombeta de Deus; e os que morreram em Cristo ressuscitarão primeiro; depois, nós, os que ficarmos vivos, seremos arrebatados juntamente com eles nas nuvens, a encontrar o Senhor nos ares, e assim estaremos sempre com o Senhor.",
        referencia: "1 Tessalonicenses 4:16-17"
    },
    {
        texto: "Pelo que exortai-vos uns aos outros e edificai-vos uns aos outros, como também o fazeis.",
        referencia: "1 Tessalonicenses 5:11"
    },
    {
        texto: "E o próprio nosso Senhor Jesus Cristo, e nosso Deus e Pai, que nos amou e em graça nos deu uma eterna consolação e boa esperança, console o vosso coração e vos conforte em toda boa palavra e obra.",
        referencia: "2 Tessalonicenses 2:16-17"
    },
    {
        texto: "Milita a boa milícia da fé, toma posse da vida eterna, para a qual também foste chamado, tendo já feito boa confissão diante de muitas testemunhas.",
        referencia: "1 Timóteo 6:12"
    },
    {
        texto: "Tu, pois, meu filho, fortifica-te na graça que há em Cristo Jesus.",
        referencia: "2 Timóteo 2:1"
    },
    {
        texto: "Combati o bom combate, acabei a carreira, guardei a fé.",
        referencia: "2 Timóteo 4:7"
    },
    {
        texto: "Porque a graça de Deus se há manifestado, trazendo salvação a todos os homens, ensinando-nos que, renunciando à impiedade e às concupiscências mundanas, vivamos neste presente século sóbria, justa e piamente,",
        referencia: "Tito 2:11-12"
    },
    {
        texto: "Porque Deus não é injusto para se esquecer da vossa obra e do trabalho de amor que, para com o seu nome, mostrastes, enquanto servistes aos santos e ainda servis.",
        referencia: "Hebreus 6:10"
    },
    {
        texto: "Não rejeiteis, pois, a vossa confiança, que tem grande e avultado galardão. Porque necessitais de paciência, para que, depois de haverdes feito a vontade de Deus, possais alcançar a promessa.",
        referencia: "Hebreus 10:35-36"
    },
    {
        texto: "Segui a paz com todos e a santificação, sem a qual ninguém verá o Senhor,",
        referencia: "Hebreus 12:14"
    },
    {
        texto: "Jesus Cristo é o mesmo ontem, e hoje, e eternamente.",
        referencia: "Hebreus 13:8"
    },
    {
        texto: "Sabeis isto, meus amados irmãos; mas todo o homem seja pronto para ouvir, tardio para falar, tardio para se irar.",
        referencia: "Tiago 1:19"
    },
    {
        texto: "Mas a sabedoria que vem do alto é, primeiramente, pura, depois, pacífica, moderada, tratável, cheia de misericórdia e de bons frutos, sem parcialidade e sem hipocrisia.",
        referencia: "Tiago 3:17"
    },
    {
        texto: "Chegai-vos a Deus, e ele se chegará a vós. Limpai as mãos, pecadores; e, vós de duplo ânimo, purificai o coração.",
        referencia: "Tiago 4:8"
    },
    {
        texto: "Bendito seja o Deus e Pai de nosso Senhor Jesus Cristo, que, segundo a sua grande misericórdia, nos gerou de novo para uma viva esperança, pela ressurreição de Jesus Cristo dentre os mortos,",
        referencia: "1 Pedro 1:3"
    },
    {
        texto: "Antes, santificai a Cristo, como Senhor, em vosso coração; e estai sempre preparados para responder com mansidão e temor a qualquer que vos pedir a razão da esperança que há em vós,",
        referencia: "1 Pedro 3:15"
    },
    {
        texto: "Antes, crescei na graça e conhecimento de nosso Senhor e Salvador Jesus Cristo. A ele seja dada a glória, assim agora como no dia da eternidade. Amém!",
        referencia: "2 Pedro 3:18"
    },
    {
        texto: "Filhinhos, sois de Deus e já os tendes vencido, porque maior é o que está em vós do que o que está no mundo.",
        referencia: "1 João 4:4"
    },
    {
        texto: "Amados, se Deus assim nos amou, também nós devemos amar uns aos outros.",
        referencia: "1 João 4:11"
    },
    {
        texto: "Porque este é o amor de Deus: que guardemos os seus mandamentos; e os seus mandamentos não são pesados.",
        referencia: "1 João 5:3"
    },
    {
        texto: "E o testemunho é este: que Deus nos deu a vida eterna; e esta vida está em seu Filho. Quem tem o Filho tem a vida; quem não tem o Filho de Deus não tem a vida.",
        referencia: "1 João 5:11-12"
    },
    {
        texto: "E o amor é este: que andemos segundo os seus mandamentos. Este é o mandamento, como já desde o princípio ouvistes: que andeis nele.",
        referencia: "2 João 1:6"
    },
    {
        texto: "Não tenho maior gozo do que este: o de ouvir que os meus filhos andam na verdade.",
        referencia: "3 João 1:4"
    },
    {
        texto: "Mas vós, amados, edificando-vos a vós mesmos sobre a vossa santíssima fé, orando no Espírito Santo, conservai a vós mesmos no amor de Deus, esperando a misericórdia de nosso Senhor Jesus Cristo, para a vida eterna.",
        referencia: "Judas 1:20-21"
    },
    {
        texto: "Nada temas das coisas que hás de padecer. Eis que o diabo lançará alguns de vós na prisão, para que sejais tentados; e tereis uma tribulação de dez dias. Sê fiel até à morte, e dar-te-ei a coroa da vida.",
        referencia: "Apocalipse 2:10"
    },
    {
        texto: "O que vencer será vestido de vestes brancas, e de maneira nenhuma riscarei o seu nome do livro da vida; e confessarei o seu nome diante de meu Pai e diante dos seus anjos.",
        referencia: "Apocalipse 3:5"
    },
    {
        texto: "Eis que venho sem demora; guarda o que tens, para que ninguém tome a tua coroa.",
        referencia: "Apocalipse 3:11"
    },
    {
        texto: "Porque o Cordeiro que está no meio do trono os apascentará e lhes servirá de guia para as fontes das águas da vida; e Deus limpará de seus olhos toda lágrima.",
        referencia: "Apocalipse 7:17"
    },
    {
        texto: "E o que estava assentado sobre o trono disse: Eis que faço novas todas as coisas. E disse-me: Escreve, porque estas palavras são verdadeiras e fiéis.",
        referencia: "Apocalipse 21:5"
    },
    {
        texto: "Depois destas coisas veio a palavra do Senhor a Abrão em visão, dizendo: Não temas, Abrão, eu sou o teu escudo, o teu grandíssimo galardão.",
        referencia: "Gênesis 15:1"
    },
    {
        texto: "O Senhor pelejará por vós, e vos calareis.",
        referencia: "Êxodo 14:14"
    },
    {
        texto: "Amarás, pois, o Senhor, teu Deus, de todo o teu coração, e de toda a tua alma, e de todo o teu poder.",
        referencia: "Deuteronômio 6:5"
    },
    {
        texto: "Porém, se vos parece mal aos vossos olhos servir ao Senhor, escolhei hoje a quem sirvais: se os deuses a quem serviram vossos pais, que estavam dalém do rio, ou os deuses dos amorreus, em cuja terra habitais; porém eu e a minha casa serviremos ao Senhor.",
        referencia: "Josué 24:15"
    },
    {
        texto: "Tão somente temei ao Senhor e servi-o fielmente com todo o vosso coração, porque vede quão grandiosas coisas vos fez.",
        referencia: "1 Samuel 12:24"
    },
    {
        texto: "Buscai o Senhor e a sua força; buscai a sua face continuamente.",
        referencia: "1 Crônicas 16:11"
    },
    {
        texto: "E Jaaziel disse: Dai ouvidos todo o Judá, e vós, moradores de Jerusalém, e tu, ó rei Josafá. Assim o Senhor vos diz: Não temais, nem vos assusteis por causa desta grande multidão, pois a peleja não é vossa, senão de Deus.",
        referencia: "2 Crônicas 20:15"
    },
    {
        texto: "Instruir-te-ei e ensinar-te-ei o caminho que deves seguir; guiar-te-ei com os meus olhos.",
        referencia: "Salmos 32:8"
    },
    {
        texto: "A nossa alma espera no Senhor; ele é o nosso auxílio e o nosso escudo. Pois nele se alegra o nosso coração, porquanto temos confiado no seu santo nome.",
        referencia: "Salmos 33:20-21"
    },
    {
        texto: "Porque a tua benignidade é melhor do que a vida; os meus lábios te louvarão.",
        referencia: "Salmos 63:3"
    },
    {
        texto: "Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará. Direi do Senhor: Ele é o meu Deus, o meu refúgio, a minha fortaleza, e nele confiarei.",
        referencia: "Salmos 91:1-2"
    },
    {
        texto: "Bendize, ó minha alma, ao Senhor, e não te esqueças de nenhum de seus benefícios. É ele que perdoa todas as tuas iniquidades e sara todas as tuas enfermidades; quem redime a tua vida da perdição e te coroa de benignidade e de misericórdia; quem enche a tua boca de bens, de sorte que a tua mocidade se renova como a águia.",
        referencia: "Salmos 103:2-5"
    },
    {
        texto: "Este é o dia que fez o Senhor; regozijemo-nos e alegremo-nos nele.",
        referencia: "Salmos 118:24"
    },
    {
        texto: "A morte e a vida estão no poder da língua; e aquele que a ama comerá do seu fruto.",
        referencia: "Provérbios 18:21"
    },
    {
        texto: "Melhor é serem dois do que um, porque têm melhor paga do seu trabalho. Porque, se um cair, o outro levanta o seu companheiro; mas ai do que estiver só; pois, caindo, não haverá outro que o levante.",
        referencia: "Eclesiastes 4:9-10"
    },
    {
        texto: "Eis que Deus é a minha salvação; eu confiarei e não temerei porque o Senhor Jeová é a minha força e o meu cântico e se tornou a minha salvação.",
        referencia: "Isaías 12:2"
    },
    {
        texto: "Ó Senhor, tu és o meu Deus; exaltar-te-ei e louvarei o teu nome, porque fizeste maravilhas; os teus conselhos antigos são verdade e firmeza.",
        referencia: "Isaías 25:1"
    },
    {
        texto: "E os teus ouvidos ouvirão a palavra que está por detrás de ti, dizendo: Este é o caminho; andai nele, sem vos desviardes nem para a direita nem para a esquerda.",
        referencia: "Isaías 30:21"
    },
    {
        texto: "E o efeito da justiça será paz, e a operação da justiça, repouso e segurança, para sempre.",
        referencia: "Isaías 32:17"
    },
    {
        texto: "Seca-se a erva, e caem as flores, mas a palavra de nosso Deus subsiste eternamente.",
        referencia: "Isaías 40:8"
    },
    {
        texto: "Mas os que esperam no Senhor renovarão as suas forças e subirão com asas como águias; correrão e não se cansarão; caminharão e não se fatigarão.",
        referencia: "Isaías 40:31"
    },
    {
        texto: "Desfaço as tuas transgressões como a névoa, e os teus pecados, como a nuvem; torna-te para mim, porque eu te remi.",
        referencia: "Isaías 44:22"
    },
    {
        texto: "E até à velhice eu serei o mesmo e ainda até às cãs eu vos trarei; eu o fiz, e eu vos levarei, e eu vos trarei e vos guardarei.",
        referencia: "Isaías 46:4"
    },
    {
        texto: "Pode uma mulher esquecer-se tanto do filho que cria, que se não compadeça dele, do filho do seu ventre? Mas, ainda que esta se esquecesse, eu, todavia, me não esquecerei de ti. Eis que, na palma das minhas mãos, te tenho gravado; os teus muros estão continuamente perante mim.",
        referencia: "Isaías 49:15-16"
    },
    {
        texto: "E o Senhor te guiará continuamente, e fartará a tua alma em lugares secos, e fortificará teus ossos; e serás como um jardim regado e como um manancial cujas águas nunca faltam.",
        referencia: "Isaías 58:11"
    },
    {
        texto: "Antes que eu te formasse no ventre, eu te conheci; e, antes que saísses da madre, te santifiquei e às nações te dei por profeta.",
        referencia: "Jeremias 1:5"
    },
    {
        texto: "Grande em conselho e magnífico em obras; porque os teus olhos estão abertos sobre todos os caminhos dos filhos dos homens, para dar a cada um segundo os seus caminhos e segundo o fruto das suas obras.",
        referencia: "Jeremias 32:19"
    },
    {
        texto: "Eis que eu sou o Senhor, o Deus de toda a carne. Acaso, seria qualquer coisa maravilhosa demais para mim?",
        referencia: "Jeremias 32:27"
    },
    {
        texto: "Então, me invocareis, e ireis, e orareis a mim, e eu vos ouvirei. E buscar-me-eis e me achareis quando me buscardes de todo o vosso coração.",
        referencia: "Jeremias 29:12-13"
    },
    {
        texto: "E lhe darei um mesmo coração, e um espírito novo porei dentro deles; e tirarei da sua carne o coração de pedra e lhes darei um coração de carne;",
        referencia: "Ezequiel 11:19"
    },
    {
        texto: "E a elas e aos lugares ao redor do meu outeiro, eu porei por bênção; e farei descer a chuva a seu tempo; chuvas de bênção serão.",
        referencia: "Ezequiel 34:26"
    },
    {
        texto: "Conheçamos e prossigamos em conhecer o Senhor: como a alva, será a sua saída; e ele a nós virá como a chuva, como chuva serôdia que rega a terra.",
        referencia: "Oseias 6:3"
    },
    {
        texto: "E restituir-vos-ei os anos que foram consumidos pelo gafanhoto, e a locusta, e o pulgão, e a oruga, o meu grande exército que enviei contra vós.",
        referencia: "Joel 2:25"
    },
    {
        texto: "Voltai à fortaleza, ó presos de esperança; também hoje vos anuncio que vos recompensarei em dobro.",
        referencia: "Zacarias 9:12"
    },
    {
        texto: "Trazei todos os dízimos à casa do tesouro, para que haja mantimento na minha casa, e depois fazei prova de mim, diz o Senhor dos Exércitos, se eu não vos abrir as janelas do céu e não derramar sobre vós uma bênção tal, que dela vos advenha a maior abastança.",
        referencia: "Malaquias 3:10"
    },
    {
        texto: "Ele, porém, respondendo, disse: Está escrito: Nem só de pão viverá o homem, mas de toda a palavra que sai da boca de Deus.",
        referencia: "Mateus 4:4"
    },
    {
        texto: "E, vendo a multidão, teve grande compaixão deles, porque andavam desgarrados e errantes como ovelhas que não têm pastor.",
        referencia: "Mateus 9:36"
    },
    {
        texto: "Então, disse Jesus aos seus discípulos: Se alguém quiser vir após mim, renuncie-se a si mesmo, tome sobre si a sua cruz e siga-me;",
        referencia: "Mateus 16:24"
    },
    {
        texto: "Então, Pedro, aproximando-se dele, disse: Senhor, até quantas vezes pecará meu irmão contra mim, e eu lhe perdoarei? Até sete? Jesus lhe disse: Não te digo que até sete, mas até setenta vezes sete.",
        referencia: "Mateus 18:21-22"
    },
    {
        texto: "E ele, despertando, repreendeu o vento e disse ao mar: Cala-te, aquieta-te. E o vento se aquietou, e houve grande bonança.",
        referencia: "Marcos 4:39"
    },
    {
        texto: "Porém ele retirava-se para os desertos e ali orava.",
        referencia: "Lucas 5:16"
    },
    {
        texto: "Digo-vos que assim haverá alegria no céu por um pecador que se arrepende, mais do que por noventa e nove justos que não necessitam de arrependimento.",
        referencia: "Lucas 15:7"
    },
    {
        texto: "Deus é Espírito, e importa que os que o adoram o adorem em espírito e em verdade.",
        referencia: "João 4:24"
    },
    {
        texto: "Jesus dizia, pois, aos judeus que criam nele: Se vós permanecerdes na minha palavra, verdadeiramente, sereis meus discípulos e conhecereis a verdade, e a verdade vos libertará.",
        referencia: "João 8:31-32"
    },
    {
        texto: "Tenho-vos mostrado em tudo que, trabalhando assim, é necessário auxiliar os enfermos e recordar as palavras do Senhor Jesus, que disse: Mais bem-aventurada coisa é dar do que receber.",
        referencia: "Atos 20:35"
    },
    {
        texto: "Mas Deus prova o seu amor para conosco em que Cristo morreu por nós, sendo nós ainda pecadores.",
        referencia: "Romanos 5:8"
    },
    {
        texto: "Porque o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna, por Cristo Jesus, nosso Senhor.",
        referencia: "Romanos 6:23"
    },
    {
        texto: "O amor é sofredor, é benigno; o amor não é invejoso; o amor não trata com leviandade, não se ensoberbece, não se porta com indecência, não busca os seus interesses, não se irrita, não suspeita mal; não folga com a injustiça, mas folga com a verdade; tudo sofre, tudo crê, tudo espera, tudo suporta.",
        referencia: "1 Coríntios 13:4-7"
    },
    {
        texto: "Bendito seja o Deus e Pai de nosso Senhor Jesus Cristo, o Pai das misericórdias e o Deus de toda consolação, que nos consola em toda a nossa tribulação, para que também possamos consolar os que estiverem em alguma tribulação, com a consolação com que nós mesmos somos consolados de Deus.",
        referencia: "2 Coríntios 1:3-4"
    },
    {
        texto: "E o Espírito e a esposa dizem: Vem! E quem ouve diga: Vem! E quem tem sede venha; e quem quiser tome de graça da água da vida.",
        referencia: "Apocalipse 22:17"
    },
    {
        texto: "Mas deixarei no meio de ti um povo humilde e pobre; e eles confiarão no nome do Senhor.",
        referencia: "Sofonias 3:12"
    },

];

function salvarDados(chave, valor) {
    try {
        localStorage.setItem(chave, JSON.stringify(valor));
        return true;
    } catch (erro) {
        console.warn("Não foi possível salvar os dados:", erro);
        return false;
    }
}

function carregarDados(chave, valorPadrao) {
    try {
        const dados = localStorage.getItem(chave);

        return dados !== null
            ? JSON.parse(dados)
            : valorPadrao;

    } catch (erro) {
        console.warn("Não foi possível carregar os dados:", erro);
        return valorPadrao;
    }
}

function exibirVersiculoDoDia() {

    const chave = "versiculosJaExibidos";
    const chaveData = "dataVersiculoDoDia";
    const chaveIndice = "indiceVersiculoDoDia";

    const hoje = new Date();

    const dataHoje =
        hoje.getFullYear() + "-" +
        String(hoje.getMonth() + 1).padStart(2, "0") + "-" +
        String(hoje.getDate()).padStart(2, "0");

    let exibidos = carregarDados(chave, []);

    exibidos = exibidos.filter(indice =>
        Number.isInteger(indice) &&
        indice >= 0 &&
        indice < versiculos.length
    );

    let indice;

    const dataSalva = carregarDados(chaveData, null);
    const indiceSalvo = carregarDados(chaveIndice, null);
    console.log("Data salva:", dataSalva);
    console.log("Índice salvo:", indiceSalvo);
    console.log("Data de hoje:", dataHoje);

    // Se já existe um versículo escolhido para hoje, mantém o mesmo
    if (
        dataSalva === dataHoje &&
        Number.isInteger(indiceSalvo) &&
        indiceSalvo >= 0 &&
        indiceSalvo < versiculos.length
    ) {

        indice = indiceSalvo;

    } else {

        // Se todos já foram exibidos, inicia um novo ciclo
        if (exibidos.length >= versiculos.length) {
            exibidos = [];
        }

        // Identifica os versículos ainda disponíveis
        const disponiveis = versiculos
            .map((versiculo, indice) => indice)
            .filter(indice => !exibidos.includes(indice));

        // Escolhe um versículo aleatoriamente
        const sorteio = Math.floor(Math.random() * disponiveis.length);

        indice = disponiveis[sorteio];

        // Registra o versículo escolhido
        exibidos.push(indice);

        salvarDados(chave, exibidos);
        salvarDados(chaveData, dataHoje);
        salvarDados(chaveIndice, indice);
    }

    const versiculoEscolhido = versiculos[indice];
    console.log("Índice utilizado:", indice);
    console.log("Versículo escolhido:", versiculoEscolhido);

    document.getElementById("texto-versiculo").textContent =
        versiculoEscolhido.texto;

    document.getElementById("referencia-versiculo").textContent =
        versiculoEscolhido.referencia;
}

exibirVersiculoDoDia();

// MENU RESPONSIVO

const botaoMenu = document.getElementById("menuToggle");

const linksMenu = document.getElementById("linksMenu");

botaoMenu.addEventListener("click", function() {

    linksMenu.classList.toggle("aberto");

    const aberto = linksMenu.classList.contains("aberto");

    botaoMenu.setAttribute("aria-expanded", String(aberto));

});

// FECHAR MENU AO CLICAR EM UM LINK

linksMenu.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        linksMenu.classList.remove("aberto");

        botaoMenu.setAttribute("aria-expanded", "false");

    });

});