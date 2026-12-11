// Rounds for Two Truths & a Track. Each round is about one artist or song and
// is tied to a Spotify track from data/tracks.js (`trackId`). Exactly one
// statement is false. Every true statement carries the source it was checked
// against; the explanation is shown after the reveal.
// explanationSource is where the correction in the explanation was checked.
// Statements are shuffled per round by the game, so their order here is free.
module.exports = [
  {
    trackId: '1zkv7xawuzN0qkzaab1vmu', // Anda estragar-me os planos
    subject: 'Salvador Sobral',
    statements: [
      { text: 'He won the Eurovision Song Contest 2017 with 758 points, a record for a winner under the current voting system.', true: true,
        source: 'https://en.wikipedia.org/wiki/Salvador_Sobral' },
      { text: 'He studied music at the Taller de Músics school in Barcelona.', true: true,
        source: 'https://en.wikipedia.org/wiki/Salvador_Sobral' },
      { text: 'He is a member of Alexander Search, a band whose music is inspired by the work of Fernando Pessoa.', true: true,
        source: 'https://en.wikipedia.org/wiki/Salvador_Sobral' },
      { text: 'He wrote his Eurovision winner, “Amar pelos dois”, himself.', true: false },
    ],
    explanation: '“Amar pelos dois” was written and composed by his sister, Luísa Sobral.',
    explanationSource: 'https://en.wikipedia.org/wiki/Salvador_Sobral',
  },
  {
    trackId: '1oeNCfrMm1nweKvYNYX0fi', // Só Um Beijo
    subject: 'Luísa Sobral',
    statements: [
      { text: 'She graduated from Berklee College of Music in Boston in 2009.', true: true,
        source: 'https://en.wikipedia.org/wiki/Lu%C3%ADsa_Sobral' },
      { text: 'Her debut album, released in 2011, is called “The Cherry on My Cake”.', true: true,
        source: 'https://en.wikipedia.org/wiki/Lu%C3%ADsa_Sobral' },
      { text: 'In 2018 she and her brother Salvador were both made Commanders of Portugal’s Order of Merit.', true: true,
        source: 'https://en.wikipedia.org/wiki/Lu%C3%ADsa_Sobral' },
      { text: 'She won the first season of Ídolos, the Portuguese version of Idols, in 2003.', true: false },
    ],
    explanation: 'She auditioned for the first season of Ídolos at 16 and finished third.',
    explanationSource: 'https://en.wikipedia.org/wiki/Lu%C3%ADsa_Sobral',
  },
  {
    trackId: '4KSdMPaJC89L9NkPgybCDb', // Carolina, Carol Bela
    subject: '“Carolina, Carol Bela” (Toquinho & Jorge Ben)',
    statements: [
      { text: 'Its vocals and guitar were sampled in “LK”, a 2002 drum and bass hit by DJ Marky & XRS that reached No. 17 in the UK.', true: true,
        source: 'https://en.wikipedia.org/wiki/LK_(Carolina_Carol_Bela)' },
      { text: 'It was the B-side of “Que Maravilha”, another Toquinho and Jorge Ben song.', true: true,
        source: 'https://en.wikipedia.org/wiki/LK_(Carolina_Carol_Bela)' },
      { text: 'Toquinho later worked with poet Vinicius de Moraes for 11 years, on around 120 songs.', true: true,
        source: 'https://en.wikipedia.org/wiki/Toquinho' },
      { text: 'Toquinho was born in Rio de Janeiro.', true: false },
    ],
    explanation: 'Toquinho (Antônio Pecci Filho) was born in São Paulo in 1946. It’s Jorge Ben who is from Rio.',
    explanationSource: 'https://en.wikipedia.org/wiki/Toquinho',
  },
  {
    trackId: '4KSdMPaJC89L9NkPgybCDb', // Carolina, Carol Bela
    subject: 'Jorge Ben Jor',
    statements: [
      { text: 'He was born in Rio de Janeiro in 1939.', true: true,
        source: 'https://en.wikipedia.org/wiki/Jorge_Ben_Jor' },
      { text: 'He wrote “Mas que Nada” in 1963, the year of his debut album “Samba Esquema Novo”.', true: true,
        source: 'https://en.wikipedia.org/wiki/Jorge_Ben_Jor' },
      { text: '“País Tropical” is one of his most famous compositions.', true: true,
        source: 'https://en.wikipedia.org/wiki/Jorge_Ben_Jor' },
      { text: 'He has recorded as “Jorge Ben Jor” ever since his first album.', true: false },
    ],
    explanation: 'He was known as Jorge Ben for decades and only changed it to Jorge Ben Jor in 1989.',
    explanationSource: 'https://en.wikipedia.org/wiki/Jorge_Ben_Jor',
  },
  {
    trackId: '05ZUxHiGT7VR6ShJjhwJxn', // Down the Line
    subject: 'Beach Fossils',
    statements: [
      { text: 'Dustin Payseur started Beach Fossils in Brooklyn in 2009.', true: true,
        source: 'https://en.wikipedia.org/wiki/Beach_Fossils' },
      { text: '“Down the Line” is on “Somersault” (2017), their first album on Payseur’s own label, Bayonet Records.', true: true,
        source: 'https://en.wikipedia.org/wiki/Somersault_(Beach_Fossils_album)' },
      { text: 'Zachary Cole Smith played in the band before leaving to form DIIV.', true: true,
        source: 'https://en.wikipedia.org/wiki/Beach_Fossils' },
      { text: '“Somersault” was produced by Kevin Parker of Tame Impala.', true: false },
    ],
    explanation: '“Somersault” was produced by Dustin Payseur and Jonathan Rado of Foxygen.',
    explanationSource: 'https://en.wikipedia.org/wiki/Somersault_(Beach_Fossils_album)',
  },
  {
    trackId: '3Yvk0ZLxMlt6ioasvdN6vB', // Lemon Boy
    subject: 'Cavetown',
    statements: [
      { text: 'Cavetown is the project of Robin Skinner, who started a YouTube channel in November 2012.', true: true,
        source: 'https://en.wikipedia.org/wiki/Cavetown' },
      { text: '“Lemon Boy” was Cavetown’s third album, self-released in January 2018.', true: true,
        source: 'https://en.wikipedia.org/wiki/Cavetown' },
      { text: 'The single “Lemon Boy” is certified Gold by the RIAA.', true: true,
        source: 'https://en.wikipedia.org/wiki/Cavetown' },
      { text: 'Cavetown grew up in Manchester.', true: false },
    ],
    explanation: 'Robin Skinner was born in Oxford and raised in Cambridge, England.',
    explanationSource: 'https://en.wikipedia.org/wiki/Cavetown',
  },
  {
    trackId: '5I0FpjL8ntcB3Z6MA4F1IH', // Larme à gauche
    subject: 'Vendredi sur Mer',
    statements: [
      { text: 'Vendredi sur Mer is the stage name of Charline Mignot, who started out as a photographer, working with Hermès.', true: true,
        source: 'https://fr.wikipedia.org/wiki/Vendredi_sur_Mer' },
      { text: '“Larme à gauche” is on her first EP, “Marée basse” (2017).', true: true,
        source: 'https://fr.wikipedia.org/wiki/Vendredi_sur_Mer' },
      { text: 'Her first album, “Premiers émois”, came out in 2019.', true: true,
        source: 'https://fr.wikipedia.org/wiki/Vendredi_sur_Mer' },
      { text: 'She is from Brussels, Belgium.', true: false },
    ],
    explanation: 'Charline Mignot is Swiss: she was born in Geneva in 1995.',
    explanationSource: 'https://fr.wikipedia.org/wiki/Vendredi_sur_Mer',
  },
  {
    trackId: '7M3HuQRRAm1QD4kftmq0bb', // Amour plastique
    subject: 'Videoclub',
    statements: [
      { text: 'Videoclub was formed in Nantes in 2018 by Adèle Castillon and Matthieu Reynaud.', true: true,
        source: 'https://en.wikipedia.org/wiki/Videoclub' },
      { text: 'Before the duo, Adèle Castillon was an actress with her own YouTube channel.', true: true,
        source: 'https://en.wikipedia.org/wiki/Videoclub' },
      { text: 'The duo announced their split in March 2021.', true: true,
        source: 'https://en.wikipedia.org/wiki/Videoclub' },
      { text: 'Their album “Euphories” came out in 2018.', true: false },
    ],
    explanation: '“Euphories” was released on 29 January 2021, two months before the duo split.',
    explanationSource: 'https://en.wikipedia.org/wiki/Videoclub',
  },
  {
    trackId: '4iTCY29czaXBLj9luDoDDU', // O Navio Dela
    subject: 'Manel Cruz',
    statements: [
      { text: 'He was the singer of Ornatos Violeta, whose album “O Monstro Precisa de Amigos” came out in 1999.', true: true,
        source: 'https://pt.wikipedia.org/wiki/Manel_Cruz' },
      { text: '“O Navio Dela” was one of the singles from his album “Vida Nova”.', true: true,
        source: 'https://www.ccvf.pt/en/detail-eventos/2021.10.26-manel-cruz/' },
      { text: '“Vida Nova” has 12 songs and comes with a book that complements it.', true: true,
        source: 'https://www.ccvf.pt/en/detail-eventos/2021.10.26-manel-cruz/' },
      { text: 'He wrote most of “Vida Nova” on the accordion.', true: false },
    ],
    explanation: '“Vida Nova” was composed mainly on the ukulele.',
    explanationSource: 'https://www.ccvf.pt/en/detail-eventos/2021.10.26-manel-cruz/',
  },
  {
    trackId: '5sPQZv8GaaGrRFLa5dDzRK', // Haul
    subject: 'Christian Löffler',
    statements: [
      { text: 'He founded the label Ki Records in 2009.', true: true,
        source: 'https://en.wikipedia.org/wiki/Christian_L%C3%B6ffler' },
      { text: 'To make his debut album “A Forest” he retreated to the Baltic island of Usedom for three months.', true: true,
        source: 'https://en.wikipedia.org/wiki/Christian_L%C3%B6ffler' },
      { text: 'Mohna sings on four tracks of his 2016 album “Mare” as well as on the 2017 single “Haul”.', true: true,
        source: 'https://en.wikipedia.org/wiki/Christian_L%C3%B6ffler' },
      { text: 'He was born in Vienna, Austria.', true: false },
    ],
    explanation: 'Christian Löffler was born in Greifswald, in the former East Germany.',
    explanationSource: 'https://en.wikipedia.org/wiki/Christian_L%C3%B6ffler',
  },
  {
    trackId: '6MuBu77oRvjqViktfnwtBf', // Ahhhhh
    subject: 'Bruno Pernadas',
    statements: [
      { text: '“Ahhhhh” opens his first album, “How Can We Be Joyful in a World Full of Knowledge?” (2014).', true: true,
        source: 'https://www.shazam.com/song/839602191/ahhhhh' },
      { text: 'He produced the fourth album by the Japanese psych band Kikagaku Moyo.', true: true,
        source: 'https://esns.nl/en/festival/artists/bruno-pernadas' },
      { text: 'He composed the score for the Portuguese Netflix series “Glória”.', true: true,
        source: 'https://esns.nl/en/festival/artists/bruno-pernadas' },
      { text: '“Ahhhhh” is a short interlude, under two minutes long.', true: false },
    ],
    explanation: '“Ahhhhh” runs 8 minutes 49 seconds, the album’s opening track.',
    explanationSource: 'https://www.deezer.com/artist/5624112',
  },
  {
    trackId: '5MIWSBgVPyHoT3PG4ScjR6', // Guimarães
    subject: 'Mano a Mano',
    statements: [
      { text: 'Mano a Mano is a guitar duo of two brothers, André and Bruno Santos.', true: true,
        source: 'https://www.timeout.pt/lisboa/pt/noticias/mano-a-mano-a-historia-de-guitarras-dos-irmaos-santos-041919' },
      { text: '“Guimarães” was written during an artist residency in that city.', true: true,
        source: 'https://www.timeout.pt/lisboa/pt/noticias/mano-a-mano-a-historia-de-guitarras-dos-irmaos-santos-041919' },
      { text: 'A rubber duck plays a central part in the intro of “Guimarães”.', true: true,
        source: 'https://www.timeout.pt/lisboa/pt/noticias/mano-a-mano-a-historia-de-guitarras-dos-irmaos-santos-041919' },
      { text: 'Bruno Santos arrived from the Azores in 1998.', true: false },
    ],
    explanation: 'Bruno came from Madeira, not the Azores, in 1998.',
    explanationSource: 'https://www.timeout.pt/lisboa/pt/noticias/mano-a-mano-a-historia-de-guitarras-dos-irmaos-santos-041919',
  },
  {
    trackId: '0jcHQTvfHCH1LETpdMdHJo', // Let Me In
    subject: 'Snowmine',
    statements: [
      { text: 'Snowmine is an indie pop band from Brooklyn, formed in 2010.', true: true,
        source: 'https://en.wikipedia.org/wiki/Snowmine' },
      { text: 'They self-released their debut album, “Laminate Pet Animal”, in 2011.', true: true,
        source: 'https://en.wikipedia.org/wiki/Snowmine' },
      { text: 'Their second album, “Dialects”, came out in 2014 on Mystery Buildings.', true: true,
        source: 'https://en.wikipedia.org/wiki/Snowmine' },
      { text: 'Snowmine formed in Melbourne, Australia.', true: false },
    ],
    explanation: 'Snowmine are based in Brooklyn, New York.',
    explanationSource: 'https://en.wikipedia.org/wiki/Snowmine',
  },
  {
    trackId: '5a3xaU8Xq6mtUnnFD1kAUZ', // Rita
    subject: 'Primeira Dama',
    statements: [
      { text: 'Primeira Dama is the stage name of Lisbon songwriter Manuel Lourenço.', true: true,
        source: 'https://www.timeout.pt/lisboa/pt/musica/as-lagrimas-pop-de-primeira-dama' },
      { text: 'He co-founded the label Xita Records.', true: true,
        source: 'https://observador.pt/2018/01/05/ele-e-primeira-dama-e-lena-dagua-e-a-rainha-e-o-super-ballet/' },
      { text: 'In January 2018 he shared a Lisbon concert with 1980s pop singer Lena d’Água.', true: true,
        source: 'https://observador.pt/2018/01/05/ele-e-primeira-dama-e-lena-dagua-e-a-rainha-e-o-super-ballet/' },
      { text: '“Rita” comes from his 2020 album “Superstar Desilusão”.', true: false },
    ],
    explanation: '“Rita” was already one of 2017’s standout Portuguese songs; “Superstar Desilusão” (2020) doesn’t include it.',
    explanationSource: 'https://primeiradama.bandcamp.com/',
  },
  {
    trackId: '3a9djmE79knuLMyGjiWdhf', // Valsa
    subject: 'Leo Middea',
    statements: [
      { text: 'He is from Taquara, in the west zone of Rio de Janeiro.', true: true,
        source: 'https://dnbrasil.dn.pt/leo-middea-lisboa-e-uma-cidade-que-me-gerou-frutos-inexplicaveis' },
      { text: 'He moved from Rio to Lisbon in 2017.', true: true,
        source: 'https://dnbrasil.dn.pt/leo-middea-lisboa-e-uma-cidade-que-me-gerou-frutos-inexplicaveis' },
      { text: 'He was the first Brazilian to reach the final of Portugal’s Festival da Canção.', true: true,
        source: 'https://dnbrasil.dn.pt/leo-middea-lisboa-e-uma-cidade-que-me-gerou-frutos-inexplicaveis' },
      { text: 'He won Festival da Canção 2024 and represented Portugal at Eurovision.', true: false },
    ],
    explanation: 'He finished third in the 2024 final with “Doce mistério”; Iolanda won with “Grito”.',
    explanationSource: 'https://en.wikipedia.org/wiki/Festival_da_Can%C3%A7%C3%A3o_2024',
  },
];
