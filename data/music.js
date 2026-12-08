// Music tab: artist profiles and trivia. Facts are limited to well-documented
// dates, releases and events. No lyrics are reproduced.
window.SPRINKLER_MUSIC = {
  vocab: [
    { term: "synth-pop", def: "Pop music built mainly on synthesisers and electronic sounds, popular from the late 1970s." },
    { term: "post-punk", def: "Darker, more experimental music that grew out of punk around 1978–1984." },
    { term: "singer-songwriter", def: "An artist who writes and performs their own songs, often on piano or guitar." },
    { term: "debut", def: "A first public release or performance: a debut album." },
    { term: "cover version", def: "A new recording of a song first recorded by someone else." },
    { term: "remix", def: "A new version of a recording, made by changing or adding to the original parts." },
    { term: "frontman", def: "The lead singer and most visible member of a band." },
    { term: "back catalogue", def: "All the earlier recordings an artist has released." },
    { term: "critically acclaimed", def: "Praised by critics." },
    { term: "collaborator", def: "Someone who works with another person to create something." }
  ],
  prompts: [
    "Which of these three artists would you choose as the soundtrack to an art exhibition, and which exhibition?",
    "All three artists have long careers. What helps an artist stay relevant for forty years?",
    "Is a cover version a new work of art or a tribute? Use 'Personal Jesus' or 'The Mercy Seat' as an example.",
    "Album covers and music videos are visual art too. How important is an artist's image to their music?"
  ],
  artists: [
    {
      id: "depeche-mode",
      name: "Depeche Mode",
      tagline: "Synth-pop pioneers from Basildon, England",
      colour: "#3d3a4b",
      facts: [
        ["Formed", "1980, Basildon, Essex, England"],
        ["Members", "Dave Gahan (vocals) and Martin Gore (songs, guitar, keyboards). Earlier: Vince Clarke, Andy Fletcher, Alan Wilder"],
        ["Genre", "Synth-pop, electronic, alternative rock"],
        ["Label", "Mute Records, founded by Daniel Miller"],
        ["Honours", "Rock and Roll Hall of Fame, 2020"]
      ],
      about: [
        "Depeche Mode formed in Basildon in 1980. The name was borrowed from a French fashion magazine. Their first album, Speak & Spell (1981), was written mostly by Vince Clarke, who then left to form Yazoo and later Erasure.",
        "Martin Gore became the main songwriter, and the sound grew darker and richer through the 1980s with albums such as Black Celebration (1986) and Music for the Masses (1987). Alan Wilder, a member from 1982 to 1995, shaped much of the band's production.",
        "Violator (1990), with 'Personal Jesus' and 'Enjoy the Silence', made them a stadium band around the world. The Dutch photographer and director Anton Corbijn has created much of their visual identity since the mid-1980s. After Andy Fletcher died in 2022, Gahan and Gore continued as a duo and released Memento Mori in 2023."
      ],
      albums: [
        ["1981", "Speak & Spell"], ["1986", "Black Celebration"], ["1987", "Music for the Masses"],
        ["1990", "Violator"], ["1993", "Songs of Faith and Devotion"], ["1997", "Ultra"],
        ["2005", "Playing the Angel"], ["2023", "Memento Mori"]
      ],
      songs: [
        ["Just Can't Get Enough", "1981", "Early bright synth-pop, written by Vince Clarke."],
        ["Everything Counts", "1983", "A sharper, more political sound."],
        ["Never Let Me Down Again", "1987", "A concert favourite from Music for the Masses."],
        ["Personal Jesus", "1989", "Bluesy guitar riff over electronics; covered by Johnny Cash and Marilyn Manson."],
        ["Enjoy the Silence", "1990", "Their best-known song; it won the BRIT Award for Best British Single."],
        ["Walking in My Shoes", "1993", "From Songs of Faith and Devotion, which reached No. 1 in the UK and US."]
      ],
      quiz: [
        { q: "In which English town was Depeche Mode formed?", options: ["Manchester", "Basildon", "Sheffield", "Liverpool"], answer: 1 },
        { q: "Which founding member left after the first album and went on to form Yazoo and Erasure?", options: ["Alan Wilder", "Andy Fletcher", "Vince Clarke", "Martin Gore"], answer: 2 },
        { q: "Where did the band's name come from?", options: ["A French fashion magazine", "A Berlin nightclub", "A German train timetable", "A film title"], answer: 0 },
        { q: "Which independent record label, founded by Daniel Miller, has released their music?", options: ["Factory", "Rough Trade", "4AD", "Mute"], answer: 3 },
        { q: "Which 1990 album includes 'Enjoy the Silence'?", options: ["Violator", "Ultra", "Black Celebration", "Exciter"], answer: 0 },
        { q: "Which country music legend recorded a cover of 'Personal Jesus'?", options: ["Willie Nelson", "Johnny Cash", "Dolly Parton", "Kris Kristofferson"], answer: 1 },
        { q: "Which Dutch photographer and director has shaped the band's visual image?", options: ["Michel Gondry", "Spike Jonze", "Anton Corbijn", "Jean-Baptiste Mondino"], answer: 2 },
        { q: "The 1989 concert film '101' was filmed mainly at which venue?", options: ["Wembley Stadium", "Madison Square Garden", "The Hollywood Bowl", "The Rose Bowl, Pasadena"], answer: 3 },
        { q: "In which year did Depeche Mode enter the Rock and Roll Hall of Fame?", options: ["2000", "2010", "2020", "2023"], answer: 2 }
      ]
    },
    {
      id: "tori-amos",
      name: "Tori Amos",
      tagline: "Piano-led singer-songwriter from North Carolina",
      colour: "#b0413e",
      facts: [
        ["Born", "Myra Ellen Amos, 22 August 1963, Newton, North Carolina, USA"],
        ["Instrument", "Piano (famously a Bösendorfer), harpsichord, keyboards"],
        ["Genre", "Alternative, singer-songwriter, baroque pop"],
        ["Labels", "Atlantic, then Epic, Deutsche Grammophon, Decca and others"],
        ["Also", "Co-founder of RAINN, a US network supporting survivors of sexual violence (1994)"]
      ],
      about: [
        "Tori Amos began playing piano as a small child. At five she won a place at the Peabody Institute in Baltimore, one of its youngest students ever, but she later left. As a teenager she played piano in bars and clubs.",
        "After a synth-rock album with the band Y Kant Tori Read (1988), she released Little Earthquakes (1992), a piano-led album of personal songs that made her name. Under the Pink (1994) and Boys for Pele (1996), recorded partly in a church in Ireland with a harpsichord, followed.",
        "On stage she often sits sideways on the piano stool and plays piano and a second keyboard at the same time. Her later work includes Strange Little Girls (2001), songs by male artists reimagined, and Night of Hunters (2011), based on classical pieces. She also wrote the music for The Light Princess, a musical staged at London's National Theatre in 2013."
      ],
      albums: [
        ["1992", "Little Earthquakes"], ["1994", "Under the Pink"], ["1996", "Boys for Pele"],
        ["1998", "From the Choirgirl Hotel"], ["2001", "Strange Little Girls"], ["2002", "Scarlet's Walk"],
        ["2011", "Night of Hunters"], ["2021", "Ocean to Ocean"]
      ],
      songs: [
        ["Silent All These Years", "1992", "The song that introduced her: just voice, piano and strings."],
        ["Winter", "1992", "A gentle ballad about growing up, from Little Earthquakes."],
        ["Cornflake Girl", "1994", "One of her biggest hits, from Under the Pink."],
        ["Caught a Lite Sneeze", "1996", "Harpsichord-driven lead single from Boys for Pele."],
        ["Professional Widow", "1996", "A dance remix by Armand van Helden reached No. 1 in the UK in 1997."],
        ["A Sorta Fairytale", "2002", "A road-trip song from Scarlet's Walk."]
      ],
      quiz: [
        { q: "In which US state was Tori Amos born?", options: ["North Carolina", "Tennessee", "California", "New York"], answer: 0 },
        { q: "At the age of five she won a place at which music school?", options: ["Juilliard", "The Peabody Institute", "Berklee", "The Curtis Institute"], answer: 1 },
        { q: "What is the name of her 1992 debut solo album?", options: ["Under the Pink", "Boys for Pele", "Little Earthquakes", "Scarlet's Walk"], answer: 2 },
        { q: "Which hit single comes from Under the Pink (1994)?", options: ["Winter", "Crucify", "Spark", "Cornflake Girl"], answer: 3 },
        { q: "Which 1996 album, full of harpsichord, was partly recorded in a church in Ireland?", options: ["Boys for Pele", "The Beekeeper", "From the Choirgirl Hotel", "Native Invader"], answer: 0 },
        { q: "Which song became a UK No. 1 in a dance remix by Armand van Helden?", options: ["Cornflake Girl", "Professional Widow", "Silent All These Years", "God"], answer: 1 },
        { q: "What is Strange Little Girls (2001)?", options: ["A live album", "A Christmas album", "Songs by male artists, reimagined", "A film soundtrack"], answer: 2 },
        { q: "In 1994 she co-founded RAINN. What does it do?", options: ["Protects rainforests", "Funds music schools", "Campaigns for musicians' pay", "Supports survivors of sexual violence"], answer: 3 },
        { q: "Which writer is a close friend whose work she often refers to?", options: ["Neil Gaiman", "Stephen King", "Margaret Atwood", "Salman Rushdie"], answer: 0 }
      ]
    },
    {
      id: "nick-cave",
      name: "Nick Cave",
      tagline: "Australian singer, songwriter, author and screenwriter",
      colour: "#7a1f2b",
      facts: [
        ["Born", "22 September 1957, Warracknabeal, Victoria, Australia"],
        ["Bands", "The Birthday Party; Nick Cave and the Bad Seeds (from 1983); Grinderman"],
        ["Key collaborator", "Warren Ellis (violin, multi-instrumentalist)"],
        ["Genre", "Post-punk, rock, gothic rock, ballads"],
        ["Also", "Novelist, screenwriter, and film composer with Warren Ellis"]
      ],
      about: [
        "Nick Cave grew up in rural Victoria and Melbourne. His band The Boys Next Door became The Birthday Party and moved to London in 1980, where its wild, noisy shows won a cult following. After it split, he formed Nick Cave and the Bad Seeds in 1983 with Mick Harvey and Blixa Bargeld. Like Depeche Mode, they recorded for Mute Records.",
        "The Bad Seeds moved between violent story-songs and tender ballads. Murder Ballads (1996) included 'Where the Wild Roses Grow', a duet with Kylie Minogue that became his biggest hit, while The Boatman's Call (1997) was quiet and personal. 'Red Right Hand' (1994) later became the theme of the TV series Peaky Blinders.",
        "Cave has written novels, including And the Ass Saw the Angel (1989), and the screenplays for the films The Proposition (2005) and Lawless (2012). With Warren Ellis he has scored many films. Since 2018 he has answered fans' questions in a newsletter called The Red Hand Files. Later albums such as Skeleton Tree (2016) and Ghosteen (2019) were widely acclaimed."
      ],
      albums: [
        ["1984", "From Her to Eternity"], ["1988", "Tender Prey"], ["1994", "Let Love In"],
        ["1996", "Murder Ballads"], ["1997", "The Boatman's Call"], ["2013", "Push the Sky Away"],
        ["2019", "Ghosteen"], ["2024", "Wild God"]
      ],
      songs: [
        ["The Mercy Seat", "1988", "A tense, building epic; Johnny Cash recorded a cover in 2000."],
        ["The Weeping Song", "1990", "A duet with Blixa Bargeld, from The Good Son."],
        ["Red Right Hand", "1994", "Dark and slow; the theme music of Peaky Blinders."],
        ["Where the Wild Roses Grow", "1995", "His duet with Kylie Minogue, from Murder Ballads."],
        ["Into My Arms", "1997", "A simple piano ballad that opens The Boatman's Call."],
        ["Jubilee Street", "2013", "A slow-building song from Push the Sky Away."]
      ],
      quiz: [
        { q: "In which country was Nick Cave born?", options: ["New Zealand", "Ireland", "Australia", "Scotland"], answer: 2 },
        { q: "Which band, before the Bad Seeds, moved to London in 1980?", options: ["The Birthday Party", "The Saints", "The Go-Betweens", "Dead Can Dance"], answer: 0 },
        { q: "Which song was his duet with Kylie Minogue?", options: ["Into My Arms", "Henry Lee", "Red Right Hand", "Where the Wild Roses Grow"], answer: 3 },
        { q: "'Red Right Hand' is the theme music of which TV series?", options: ["The Sopranos", "Peaky Blinders", "True Detective", "Breaking Bad"], answer: 1 },
        { q: "Which violinist is his long-time collaborator?", options: ["Warren Ellis", "Mick Harvey", "Blixa Bargeld", "Thomas Wydler"], answer: 0 },
        { q: "In which 1987 Wim Wenders film do Nick Cave and the Bad Seeds appear on stage?", options: ["Paris, Texas", "Wings of Desire", "Until the End of the World", "Buena Vista Social Club"], answer: 1 },
        { q: "What is The Red Hand Files?", options: ["A crime novel", "A box set of B-sides", "His newsletter answering fans' questions", "A documentary series"], answer: 2 },
        { q: "Which record label released music by both Nick Cave and the Bad Seeds and Depeche Mode?", options: ["Factory", "4AD", "Creation", "Mute"], answer: 3 },
        { q: "Cave wrote the screenplay for which 2005 Australian western?", options: ["The Proposition", "Mad Max", "Lantana", "Animal Kingdom"], answer: 0 }
      ]
    }
  ]
};
