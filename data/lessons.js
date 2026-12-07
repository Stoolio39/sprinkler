// Sprinkler lesson content. Loaded as a plain script so the app works from file://.
// Facts are kept to well-documented, verifiable claims. No direct quotations are used.
window.SPRINKLER_LESSONS = [
  {
    id: "alberti",
    title: "Alberti and the Window of Painting",
    period: "Early Renaissance · 1435–1436",
    focus: "Hedging and academic caution",
    passage: [
      "In 1435 Leon Battista Alberti completed <em>De pictura</em> (On Painting), a Latin treatise that is widely regarded as the first theoretical text in the Western tradition to set out linear perspective systematically. An Italian version, <em>Della pittura</em>, followed in 1436 and carried a dedication to Filippo Brunelleschi, whose perspective demonstrations in Florence had preceded the text.",
      "Alberti likened the picture plane to an open window through which the <em>istoria</em>, the narrative subject of the painting, is viewed. Scholars have long debated how far the treatise describes existing workshop practice and how far it prescribes an ideal that few painters followed to the letter. Its method nonetheless helped to reframe painting as an intellectual pursuit grounded in geometry, comparable to the liberal arts, rather than a purely mechanical craft.",
      "For a modern reader the treatise is notable for its rhetorical structure. Alberti borrows from classical rhetoric, notably the concept of <em>compositio</em>, to argue that a painting is assembled hierarchically: surfaces make up members, and members make up bodies, much as words make up clauses and clauses make up periods. Michael Baxandall's <em>Giotto and the Orators</em> (1971) traced this debt to humanist rhetoric in detail."
    ],
    vocab: [
      { term: "treatise", pos: "n.", def: "A formal, systematic written work on a subject.", example: "Alberti's treatise circulated first in Latin." },
      { term: "picture plane", pos: "n.", def: "The imaginary flat surface of a picture, treated as a transparent boundary between viewer and depicted space.", example: "Figures appear to recede behind the picture plane." },
      { term: "prescribe", pos: "v.", def: "To state authoritatively what should be done.", example: "The text prescribes a method rather than recording one." },
      { term: "liberal arts", pos: "n.", def: "In medieval and Renaissance education, the intellectual disciplines (such as geometry and rhetoric) as opposed to manual crafts.", example: "Painters sought to place their art among the liberal arts." },
      { term: "hierarchically", pos: "adv.", def: "Arranged in ordered levels, each containing the one below.", example: "The composition is built hierarchically from small units." },
      { term: "debt", pos: "n.", def: "(Academic) An intellectual influence owed to an earlier source.", example: "Scholars have traced Alberti's debt to Cicero and Quintilian." }
    ],
    mcq: [
      { q: "When did the Italian version of the treatise appear?", options: ["1435", "1436", "1471", "It never did"], answer: 1 },
      { q: "In the passage, <em>istoria</em> refers to…", options: ["the history of art", "the narrative subject of a painting", "the frame of a window", "a workshop technique"], answer: 1 },
      { q: "What is the scholarly debate described in paragraph 2 about?", options: ["Whether Alberti wrote the text", "Whether the treatise describes practice or prescribes an ideal", "Whether Brunelleschi read Latin", "Whether perspective is accurate"], answer: 1 }
    ],
    gaps: [
      { text: "The text does not merely record workshop habits; it ___ an ideal method.", answer: ["prescribes"] },
      { text: "Alberti's ___ to classical rhetoric is visible in the idea of compositio.", answer: ["debt"] },
      { text: "Alberti treats the ___ as an open window onto the depicted scene.", answer: ["picture plane"] }
    ],
    language: {
      task: "Hedging: rewrite this overconfident claim in cautious academic English. <br><strong>“De pictura is the first text on perspective.”</strong>",
      model: "<em>De pictura</em> is widely regarded as the first text to set out linear perspective systematically. / It is arguably the earliest systematic account of perspective."
    },
    discuss: [
      "Is the window a helpful metaphor for painting, or does it hide the materiality of the picture surface?",
      "Why might Renaissance painters have wanted their craft classed among the liberal arts?",
      "How does borrowing a model from rhetoric shape what Alberti values in a painting?"
    ],
    teacher: "Elicit hedging devices already in the passage: <em>widely regarded</em>, <em>long debated</em>, <em>how far</em>, <em>nonetheless</em>. Extension reading: Erwin Panofsky, <em>Perspective as Symbolic Form</em> (1927), for a contrasting account of perspective as a cultural convention."
  },
  {
    id: "caravaggio",
    title: "Caravaggio's Light in San Luigi dei Francesi",
    period: "Baroque · 1599–1600",
    focus: "Reporting verbs",
    passage: [
      "Between 1599 and 1600 Michelangelo Merisi da Caravaggio painted <em>The Calling of Saint Matthew</em> for the Contarelli Chapel in the church of San Luigi dei Francesi in Rome. It was his first major public commission, and it established his reputation in the city.",
      "A raking light enters from the upper right and falls across a group of figures in contemporary dress seated at a table, at the moment Christ points towards the tax collector Matthew. Christ's gesture has often been compared with that of Adam in Michelangelo's Sistine Chapel ceiling, although how deliberate the echo was remains contested.",
      "Scholars also disagree about which seated figure is Matthew. The bearded man has traditionally been identified as the saint, apparently pointing to himself; some art historians have argued instead that the saint is the young man hunched over the coins at the end of the table. The painting exemplifies tenebrism, a dramatic contrast of light and dark, which spread through the work of the so-called Caravaggisti across Europe in the following decades."
    ],
    vocab: [
      { term: "commission", pos: "n.", def: "A formal order for a work of art, usually with agreed terms and payment.", example: "The chapel commission brought him public fame." },
      { term: "raking light", pos: "n.", def: "Light falling at a low, oblique angle across a surface, emphasising relief.", example: "Raking light picks out every fold of the drapery." },
      { term: "tenebrism", pos: "n.", def: "A painting style using violent contrasts of light and dark, with large areas in shadow.", example: "Tenebrism heightens the drama of the scene." },
      { term: "contested", pos: "adj.", def: "Subject to scholarly disagreement.", example: "The attribution remains contested." },
      { term: "echo", pos: "n.", def: "A visual reference that recalls an earlier work.", example: "The pose is an echo of a classical sculpture." },
      { term: "Caravaggisti", pos: "n. pl.", def: "Painters who adopted Caravaggio's style and lighting in the early seventeenth century.", example: "The Utrecht Caravaggisti carried the style north." }
    ],
    mcq: [
      { q: "Where is the painting located?", options: ["The Sistine Chapel", "The Contarelli Chapel, San Luigi dei Francesi", "The Prado", "The Uffizi"], answer: 1 },
      { q: "Which point does the passage present as unresolved?", options: ["The date of the painting", "Which figure is Matthew", "Who commissioned the Sistine ceiling", "The meaning of tenebrism"], answer: 1 },
      { q: "Christ's gesture is compared with…", options: ["Adam's hand in Michelangelo's Sistine ceiling", "a gesture in Leonardo's Last Supper", "Matthew's coins", "a classical statue of Apollo"], answer: 0 }
    ],
    gaps: [
      { text: "The ___ falls from the upper right, isolating the figures from the dark wall.", answer: ["raking light", "light"] },
      { text: "The identity of the saint remains ___ among specialists.", answer: ["contested"] },
      { text: "Painters across Europe adopted his ___, with its stark oppositions of light and shadow.", answer: ["tenebrism"] }
    ],
    language: {
      task: "Reporting verbs: choose a verb that shows your stance. Rewrite: <strong>“Some scholars say the young man is Matthew.”</strong> Use one of: <em>argue, contend, suggest, claim, maintain</em>, and explain the nuance.",
      model: "Some scholars have argued / contended that the young man is Matthew. (<em>argue/contend</em> = a reasoned position; <em>claim</em> can signal the writer's doubt; <em>suggest</em> is more tentative.)"
    },
    discuss: [
      "How does the lighting direct the viewer's reading of the narrative?",
      "Does the ambiguity over Matthew's identity weaken or enrich the painting?",
      "What did it mean to set a sacred scene among figures in contemporary dress?"
    ],
    teacher: "Contrast neutral reporting verbs (<em>state, note</em>) with evaluative ones (<em>claim, allege</em>). Point out the concessive structure <em>although … remains contested</em>. The figure-identification debate gained prominence in the late twentieth century; ask the learner to describe both readings using hedged language."
  },
  {
    id: "meninas",
    title: "Las Meninas and the Problem of Representation",
    period: "Spanish Golden Age · 1656",
    focus: "Nominalisation",
    passage: [
      "Diego Velázquez painted <em>Las Meninas</em> in 1656; it hangs today in the Museo del Prado in Madrid. At its centre stands the Infanta Margarita Teresa, attended by maids of honour, while Velázquez depicts himself at a large canvas whose face is turned away from us. A mirror on the back wall reflects King Philip IV and Queen Mariana, apparently standing where the viewer stands.",
      "The red cross of the Order of Santiago on the painter's chest was added after his admission to the order in 1659, three years after the painting was completed. The detail has encouraged readings of the work as a claim for the nobility of painting.",
      "In 1966 Michel Foucault opened <em>Les Mots et les choses</em> (published in English as <em>The Order of Things</em>) with an analysis of the painting, treating it as an image of classical representation in which the sovereign subject who organises the scene is present only as a reflection. Art historians have since questioned the optics of that reading, debating whether the mirror shows the royal couple themselves or the canvas on which the painter is working."
    ],
    vocab: [
      { term: "infanta", pos: "n.", def: "A daughter of the king of Spain or Portugal who is not heir to the throne.", example: "The infanta occupies the luminous centre of the canvas." },
      { term: "maids of honour", pos: "n. pl.", def: "Young noblewomen attending a princess; in Spanish, <em>meninas</em>.", example: "The maids of honour lean towards the infanta." },
      { term: "self-portrait", pos: "n.", def: "A depiction of an artist by that artist.", example: "The self-portrait is placed at the edge of the scene." },
      { term: "sovereign", pos: "adj./n.", def: "Holding supreme authority; (theory) the subject who grounds or orders meaning.", example: "The sovereign viewer is absent from the visible scene." },
      { term: "optics", pos: "n.", def: "The physical behaviour of light and vision; here, what the mirror could geometrically reflect.", example: "The optics of the mirror are disputed." },
      { term: "reading", pos: "n.", def: "(Academic) An interpretation of a text or image.", example: "Foucault's reading has been highly influential." }
    ],
    mcq: [
      { q: "Why is the Santiago cross significant for dating?", options: ["It was painted before 1656", "It was added after 1659, later than the painting", "It proves Philip IV painted it", "It was removed in 1966"], answer: 1 },
      { q: "In Foucault's reading, the sovereign subject appears…", options: ["at the centre of the canvas", "only as a reflection", "as the painter", "not at all, even indirectly"], answer: 1 },
      { q: "What do art historians debate about the mirror?", options: ["Its frame", "Whether it reflects the royal couple or the painter's canvas", "Whether it was added in 1659", "Whether it is a window"], answer: 1 }
    ],
    gaps: [
      { text: "The ___ Margarita Teresa stands at the centre of the composition.", answer: ["infanta"] },
      { text: "Foucault's ___ of the painting has shaped decades of theory.", answer: ["reading"] },
      { text: "Critics questioned the ___ of the mirror, asking what it could physically reflect.", answer: ["optics"] }
    ],
    language: {
      task: "Nominalisation: turn the verbs into nouns to make this sentence more academic. <br><strong>“Velázquez was admitted to the order in 1659, so the cross was added later.”</strong>",
      model: "His admission to the order in 1659 necessitated the later addition of the cross. / The addition of the cross postdates his admission to the order in 1659."
    },
    discuss: [
      "Where are we, as viewers, positioned in relation to the scene?",
      "Is it legitimate for philosophy to use a painting as an illustration of an argument?",
      "What claims about the status of painting might the work make?"
    ],
    teacher: "Nominalisation is central to C1 academic writing; push for <em>admission, addition, analysis, reflection, depiction</em>. Ask the learner to summarise Foucault's argument in three sentences, then to state one art-historical objection to it."
  },
  {
    id: "olympia",
    title: "Olympia and the Scandal of Modernity",
    period: "Modernism · 1863–1865",
    focus: "Concession and contrast",
    passage: [
      "Édouard Manet painted <em>Olympia</em> in 1863 but did not exhibit it until the Paris Salon of 1865, where it provoked hostile criticism. Now in the Musée d'Orsay, it reworks the pose of Titian's <em>Venus of Urbino</em> (1538), replacing a mythologised nude with a woman whose name and gaze many contemporaries associated with prostitution. The model was Victorine Meurent, who also posed for other works by Manet and later exhibited as a painter in her own right.",
      "Critics objected not only to the subject but also to the handling: the flat lighting and abrupt tonal transitions denied the smooth modelling expected of academic painting. In <em>The Painting of Modern Life</em>, T. J. Clark interpreted the scandal in terms of class, arguing that the picture made visible social relations that the Salon public preferred to leave unspoken.",
      "Recent scholarship has turned to the figure of the Black maid who presents the flowers, a woman recorded as Laure. Denise Murrell's exhibition <em>Posing Modernity</em> (Wallach Art Gallery, Columbia University, 2018) argued that such figures had been marginalised in accounts of modernism, and expanded versions travelled to the Musée d'Orsay in 2019."
    ],
    vocab: [
      { term: "Salon", pos: "n.", def: "The official, juried art exhibition of the Académie des Beaux-Arts in Paris.", example: "Rejection by the Salon could damage a career." },
      { term: "handling", pos: "n.", def: "The way an artist applies and manipulates paint.", example: "Critics disliked the abrupt handling." },
      { term: "modelling", pos: "n.", def: "The representation of three-dimensional form through gradations of light and shade.", example: "Academic modelling produced smooth, rounded flesh." },
      { term: "academic", pos: "adj.", def: "(Art) Conforming to the standards of official art academies.", example: "The picture rejected academic finish." },
      { term: "marginalise", pos: "v.", def: "To treat as peripheral or unimportant.", example: "Earlier histories marginalised the maid's presence." },
      { term: "rework", pos: "v.", def: "To adapt an earlier work or motif into a new form.", example: "Manet reworks a Renaissance prototype." }
    ],
    mcq: [
      { q: "When was Olympia first exhibited?", options: ["1538", "1863", "1865", "2018"], answer: 2 },
      { q: "Critics objected to the painting's handling because it…", options: ["copied Titian too closely", "lacked the smooth modelling expected by academies", "was too small", "used too much shadow"], answer: 1 },
      { q: "What is the main point of paragraph 3?", options: ["Manet's technique", "Recent attention to the maid, Laure", "Titian's influence", "Victorine Meurent's career"], answer: 1 }
    ],
    gaps: [
      { text: "The picture was shown at the ___ of 1865.", answer: ["salon"] },
      { text: "Earlier accounts tended to ___ the maid, treating her as an accessory.", answer: ["marginalise", "marginalize"] },
      { text: "The flat lighting undermined conventional ___ of the body.", answer: ["modelling", "modeling"] }
    ],
    language: {
      task: "Concession: combine these ideas in one sentence using <em>although</em>, <em>while</em> or <em>despite</em>. <br><strong>Olympia borrows Titian's pose. It overturns the conventions of the idealised nude.</strong>",
      model: "Although <em>Olympia</em> borrows Titian's pose, it overturns the conventions of the idealised nude. / Despite borrowing Titian's pose, <em>Olympia</em> overturns…"
    },
    discuss: [
      "Was the scandal mainly about subject matter, technique, or class?",
      "How does attention to Laure change the way the painting is taught?",
      "What is gained and lost by reading Olympia against Titian?"
    ],
    teacher: "Check that the learner distinguishes <em>despite + noun/-ing</em> from <em>although + clause</em>. Note the spelling variants <em>marginalise/marginalize</em>, <em>modelling/modeling</em> (both accepted). Exhibition dates: Wallach Art Gallery, 2018; Musée d'Orsay (as <em>Le Modèle noir</em>), 2019."
  },
  {
    id: "fountain",
    title: "Duchamp's Fountain and the Readymade",
    period: "Dada · 1917",
    focus: "Passive voice for objectivity",
    passage: [
      "In 1917 a porcelain urinal signed “R. Mutt 1917” was submitted to the first exhibition of the Society of Independent Artists in New York, which had promised to show every work whose fee was paid. It was nevertheless not displayed. The object, titled <em>Fountain</em> and attributed to Marcel Duchamp, was photographed by Alfred Stieglitz, and the photograph appeared in the second issue of the little magazine <em>The Blind Man</em>.",
      "The original was lost. The works seen in museums today are replicas, most of them from an edition authorised by Duchamp and produced with the Milan dealer Arturo Schwarz in 1964. <em>Fountain</em> is the best-known example of the readymade: a manufactured object designated as art by the artist's choice rather than by skill of hand.",
      "The work has become central to philosophical debates about how art is defined, including institutional theories associated with George Dickie. Its authorship has also been questioned: some writers have proposed that the Dada artist Elsa von Freytag-Loringhoven was involved, a claim that most Duchamp specialists reject but which continues to be debated."
    ],
    vocab: [
      { term: "readymade", pos: "n.", def: "An everyday manufactured object presented as a work of art.", example: "The readymade challenged the role of craft." },
      { term: "replica", pos: "n.", def: "An exact copy, especially one made under the artist's authority.", example: "Several authorised replicas exist." },
      { term: "edition", pos: "n.", def: "A set of identical copies produced at one time.", example: "The 1964 edition was made in Milan." },
      { term: "attribute", pos: "v.", def: "To regard a work as made by a particular person.", example: "The piece is attributed to Duchamp." },
      { term: "designate", pos: "v.", def: "To officially name or assign a status to something.", example: "The artist designates the object as art." },
      { term: "institutional", pos: "adj.", def: "Relating to the social structures (museums, critics, galleries) that confer status.", example: "Institutional theories locate art in the artworld." }
    ],
    mcq: [
      { q: "What happened at the 1917 exhibition?", options: ["Fountain won a prize", "Fountain was not displayed", "Fountain was sold", "Fountain was destroyed by critics"], answer: 1 },
      { q: "Most museum examples of Fountain are…", options: ["the 1917 original", "replicas from a 1964 edition", "photographs", "fakes"], answer: 1 },
      { q: "According to the passage, the Freytag-Loringhoven claim is…", options: ["universally accepted", "rejected by most specialists but still debated", "proven by Stieglitz's photograph", "irrelevant"], answer: 1 }
    ],
    gaps: [
      { text: "The urinal was ___ as art by an act of choice.", answer: ["designated"] },
      { text: "Museums display ___ rather than the lost original.", answer: ["replicas"] },
      { text: "The work is conventionally ___ to Marcel Duchamp.", answer: ["attributed"] }
    ],
    language: {
      task: "Passive voice: rewrite in the passive to foreground the object, not the agent. <br><strong>“The Society did not display the work, and Stieglitz photographed it.”</strong>",
      model: "The work was not displayed by the Society, but it was photographed by Alfred Stieglitz. (Agent may be omitted where unknown or unimportant: <em>The work was not displayed.</em>)"
    },
    discuss: [
      "Can an object become art solely through an act of choice?",
      "Does it matter that the original is lost and we see replicas?",
      "How should scholars weigh contested authorship claims?"
    ],
    teacher: "The passage itself uses agentless passives (<em>was submitted, was not displayed, was lost</em>); ask why the agent is omitted. Encourage precise hedging on the authorship debate. Avoid presenting any single authorship position as settled."
  },
  {
    id: "panofsky",
    title: "Panofsky and the Strata of Meaning",
    period: "Historiography · 1939",
    focus: "Defining and classifying",
    passage: [
      "In <em>Studies in Iconology</em> (1939) Erwin Panofsky set out a method for interpreting works of art in three levels. The first, pre-iconographical description, identifies forms and motifs: a man, a knife, a gesture. The second, iconographical analysis, connects these motifs to themes and concepts known from texts and conventions, recognising, for instance, a particular saint by his attributes.",
      "The third level, iconological interpretation, seeks the intrinsic meaning or content of the work: the underlying attitudes of a nation, period, class or belief system that the work reveals, often without the artist's conscious intention. Panofsky, who emigrated from Germany to the United States in the 1930s, was closely associated with the Warburg circle in Hamburg, and his method shaped the discipline in the English-speaking world.",
      "Critics have argued that iconology can privilege texts over visual experience and risks over-interpretation, discovering hidden symbolism where none was intended. Others defend it as a disciplined way of situating images within the intellectual history of their time."
    ],
    vocab: [
      { term: "iconography", pos: "n.", def: "The identification and study of subjects, symbols and motifs in art.", example: "Iconography explains why the saint holds a wheel." },
      { term: "iconology", pos: "n.", def: "Panofsky's interpretive level that seeks a work's intrinsic meaning within its culture.", example: "Iconology moves from symbol to worldview." },
      { term: "attribute", pos: "n.", def: "An object conventionally associated with and identifying a figure.", example: "Keys are Saint Peter's attribute." },
      { term: "motif", pos: "n.", def: "A recurring element, figure or pattern in a work.", example: "The motif recurs throughout the cycle." },
      { term: "intrinsic", pos: "adj.", def: "Belonging to the essential nature of something.", example: "He sought the intrinsic meaning of the image." },
      { term: "privilege", pos: "v.", def: "(Academic) To give priority or special status to one thing over another.", example: "The method privileges textual sources." }
    ],
    mcq: [
      { q: "Recognising a saint by his attributes belongs to which level?", options: ["Pre-iconographical description", "Iconographical analysis", "Iconological interpretation", "Formal analysis"], answer: 1 },
      { q: "Iconological interpretation looks for…", options: ["the artist's signature", "intrinsic meaning revealing the attitudes of a culture", "the physical condition of the work", "the work's market value"], answer: 1 },
      { q: "One criticism of iconology is that it…", options: ["ignores texts", "can privilege texts and over-interpret", "only applies to sculpture", "was never published"], answer: 1 }
    ],
    gaps: [
      { text: "Saint Catherine is identified by her ___, the wheel.", answer: ["attribute"] },
      { text: "Critics say the method can ___ written sources over visual experience.", answer: ["privilege"] },
      { text: "A recurring ___ of a skull may signal mortality.", answer: ["motif"] }
    ],
    language: {
      task: "Defining and classifying: write a one-sentence formal definition of <strong>iconology</strong> using the pattern <em>X is a [category] that/which [distinguishing feature]</em>.",
      model: "Iconology is an interpretive method which seeks the intrinsic meaning of a work of art by relating it to the broader attitudes of its culture."
    },
    discuss: [
      "Apply the three levels to an artwork you know well.",
      "Where does iconology end and over-interpretation begin?",
      "How did émigré scholars change art history in the United States?"
    ],
    teacher: "Note the homograph <em>attribute</em> (v. /əˈtrɪbjuːt/ in the Duchamp lesson; n. /ˈætrɪbjuːt/ here) and practise the stress shift. Classification language: <em>falls into, comprises, is divided into, the first/second/third level</em>."
  },
  {
    id: "gentileschi",
    title: "Artemisia Gentileschi and Feminist Art History",
    period: "Baroque / Historiography · 1610s and 1971",
    focus: "Evaluative language",
    passage: [
      "Artemisia Gentileschi was trained in the Roman workshop of her father, Orazio Gentileschi, a follower of Caravaggio. In 1612 Orazio brought a case against the painter Agostino Tassi for raping her, and the trial records survive. In 1616 she became the first woman admitted to the Accademia delle Arti del Disegno in Florence.",
      "Her <em>Judith Slaying Holofernes</em> exists in two principal versions: an earlier canvas in the Museo di Capodimonte, Naples, generally dated around 1612–13, and a later one in the Uffizi, Florence, generally dated to around 1620. The physical effort of the women and the unflinching depiction of violence distinguish these works from many contemporary treatments of the subject.",
      "Linda Nochlin's 1971 essay in <em>ARTnews</em>, “Why Have There Been No Great Women Artists?”, argued that the answer lay in institutions, such as access to training and the nude model, rather than in individual genius. Mary D. Garrard's monograph <em>Artemisia Gentileschi</em> (1989) later became a cornerstone of feminist scholarship on the painter, while subsequent scholars have cautioned against reading the paintings primarily through her biography."
    ],
    vocab: [
      { term: "monograph", pos: "n.", def: "A detailed scholarly book on a single subject, often one artist.", example: "Her monograph reshaped the field." },
      { term: "unflinching", pos: "adj.", def: "Not showing fear or hesitation in facing something difficult.", example: "The scene is rendered with unflinching directness." },
      { term: "version", pos: "n.", def: "One of several forms of the same composition by an artist.", example: "The Uffizi version is the later one." },
      { term: "cornerstone", pos: "n.", def: "A basic, foundational element.", example: "The study became a cornerstone of the discipline." },
      { term: "caution against", pos: "v.", def: "To warn against doing something.", example: "Scholars caution against purely biographical readings." },
      { term: "institution", pos: "n.", def: "An established organisation or practice, such as an academy or the art market.", example: "Nochlin focused on institutions, not genius." }
    ],
    mcq: [
      { q: "What distinction did Gentileschi achieve in 1616?", options: ["She painted the Uffizi Judith", "She was the first woman admitted to the Florentine Accademia delle Arti del Disegno", "She published a treatise", "She opened a school in Naples"], answer: 1 },
      { q: "Nochlin located the cause of the absence of 'great' women artists in…", options: ["lack of talent", "institutions and access to training", "the art market alone", "religious law"], answer: 1 },
      { q: "What do some later scholars warn against?", options: ["Studying Baroque art", "Reading the paintings primarily through her biography", "Using archival trial records", "Comparing her to Caravaggio"], answer: 1 }
    ],
    gaps: [
      { text: "Garrard's ___ of 1989 is a foundational study of the painter.", answer: ["monograph"] },
      { text: "The later ___ of the composition is in the Uffizi.", answer: ["version"] },
      { text: "Some scholars ___ purely biographical interpretations.", answer: ["caution against"] }
    ],
    language: {
      task: "Evaluative language: write two sentences assessing Nochlin's essay, one positive and one critical, using evaluative adjectives (e.g. <em>seminal, incisive, influential, reductive, limited</em>).",
      model: "Nochlin's seminal essay incisively shifted attention from genius to institutions. Its structural focus, however, may be thought limited in accounting for the achievements of individual artists who succeeded despite those barriers."
    },
    discuss: [
      "What are the risks and benefits of biographical interpretation?",
      "Does Nochlin's question still need asking today?",
      "How do the two versions of Judith differ, and why might that matter?"
    ],
    teacher: "Handle the biographical material with care and let the learner set the tone of discussion. Draw attention to dating hedges (<em>generally dated, around</em>). Evaluative adjectives should be paired with evidence; ask the learner to justify each one."
  },
  {
    id: "vermeer",
    title: "Vermeer and the Question of Optics",
    period: "Dutch Golden Age · c. 1665",
    focus: "Speculating about the past (modal perfects)",
    passage: [
      "Johannes Vermeer (1632–1675) spent his career in Delft, and only about three dozen paintings are now generally attributed to him. <em>Girl with a Pearl Earring</em>, painted around 1665 and held by the Mauritshuis in The Hague, is not a portrait in the conventional sense but a <em>tronie</em>: a study of a face, expression or costume type, a genre popular in the Dutch Republic. The sitter's identity is unknown.",
      "The luminous effects in Vermeer's pictures have long prompted speculation about his working methods. In <em>Vermeer's Camera</em> (2001), Philip Steadman argued that Vermeer may have used a camera obscura, an optical device that projects an image onto a surface. Others contend that the evidence is circumstantial and that the optical qualities could equally have been achieved by careful observation. No documents confirm that he owned such a device.",
      "Technical study continues to refine our picture of his practice. Researchers have also suggested that the famous 'pearl' may not be a real pearl at all, given its size, but perhaps glass or polished tin. In 2023 the Rijksmuseum in Amsterdam assembled twenty-eight of his paintings, the largest Vermeer exhibition ever held."
    ],
    vocab: [
      { term: "tronie", pos: "n.", def: "A Dutch genre of painting depicting a face, character type or expression rather than an identifiable sitter.", example: "The work is a tronie, not a commissioned portrait." },
      { term: "camera obscura", pos: "n.", def: "A darkened box or room in which light through a small hole or lens projects an image of the outside scene.", example: "Some scholars link his effects to the camera obscura." },
      { term: "circumstantial", pos: "adj.", def: "(Of evidence) suggesting something indirectly rather than proving it.", example: "The case for optical aids remains circumstantial." },
      { term: "luminous", pos: "adj.", def: "Full of or giving off light; glowing.", example: "The luminous wall seems to vibrate with light." },
      { term: "sitter", pos: "n.", def: "A person who poses for a painting or portrait.", example: "The sitter's identity is unknown." },
      { term: "speculation", pos: "n.", def: "The forming of theories without firm evidence.", example: "His methods have prompted much speculation." }
    ],
    mcq: [
      { q: "Why is the painting described as a tronie rather than a portrait?", options: ["It shows a known patron", "It studies a face or type rather than an identified sitter", "It was painted in Italy", "It is a sculpture"], answer: 1 },
      { q: "What did Philip Steadman argue?", options: ["Vermeer never lived in Delft", "Vermeer may have used a camera obscura", "The pearl is definitely real", "Vermeer painted 200 pictures"], answer: 1 },
      { q: "What happened in 2023?", options: ["A new Vermeer was painted", "The Rijksmuseum held the largest Vermeer exhibition ever", "The camera obscura was found", "The sitter was identified"], answer: 1 }
    ],
    gaps: [
      { text: "The case for the device is largely ___, since no documents confirm it.", answer: ["circumstantial"] },
      { text: "The identity of the ___ remains a mystery.", answer: ["sitter"] },
      { text: "His working methods have prompted much ___ among scholars.", answer: ["speculation"] }
    ],
    language: {
      task: "Speculating about the past: rewrite using <em>may have / might have / could have / must have</em>. <br><strong>“Perhaps Vermeer used a camera obscura. It is also possible that he simply observed very carefully.”</strong>",
      model: "Vermeer may have used a camera obscura, although he could equally have achieved these effects through careful observation. (<em>Must have</em> would be too certain here.)"
    },
    discuss: [
      "Does it matter to our judgement of a painting whether the artist used optical aids?",
      "Why might a tronie be easier for later audiences to romanticise than a portrait?",
      "What kinds of evidence would settle the camera obscura debate?"
    ],
    teacher: "Map degrees of certainty: <em>must have</em> (strong), <em>may/might/could have</em> (possible), <em>can't have</em> (impossible). Note the passage's hedges: <em>generally attributed, may have, perhaps</em>. Extension: compare David Hockney's optical thesis in <em>Secret Knowledge</em> (2001)."
  },
  {
    id: "hokusai",
    title: "Hokusai's Wave and Japonisme",
    period: "Edo Japan / Europe · c. 1831 onward",
    focus: "Comparison and contrast",
    passage: [
      "Katsushika Hokusai (1760–1849) designed <em>Under the Wave off Kanagawa</em>, usually known as <em>The Great Wave</em>, around 1830–32 as part of the series <em>Thirty-six Views of Mount Fuji</em>. It is a polychrome woodblock print, made in a collaborative process in which a designer, block carvers, printers and a publisher each played a part, and it was produced in large numbers for a popular market. Its striking blues include imported Prussian blue, a synthetic pigment that was then fashionable in Japan.",
      "Such prints belonged to <em>ukiyo-e</em>, 'pictures of the floating world', a genre associated with urban entertainment, actors, courtesans and travel. After Japan's ports were opened to Western trade in the 1850s, prints reached Europe in quantity. The critic Philippe Burty coined the term <em>japonisme</em> in 1872 to describe the resulting enthusiasm for Japanese art.",
      "European artists responded in different ways. Van Gogh made painted copies of prints by Hiroshige in 1887, while Monet collected Japanese prints and displayed them in his house at Giverny. Flattened space, bold outlines, cropped compositions and high viewpoints all left their mark on modern European painting, although scholars now stress that this was a selective and often romanticised reading of Japanese culture."
    ],
    vocab: [
      { term: "woodblock print", pos: "n.", def: "A print made by carving an image into a wooden block, inking it and pressing it onto paper.", example: "Each colour required a separate woodblock." },
      { term: "polychrome", pos: "adj.", def: "Made in several colours.", example: "Polychrome prints required great technical skill." },
      { term: "pigment", pos: "n.", def: "A coloured substance used to make paint or ink.", example: "Prussian blue was a synthetic pigment." },
      { term: "japonisme", pos: "n.", def: "The influence of, and fashion for, Japanese art in nineteenth-century Europe.", example: "Japonisme transformed Parisian taste." },
      { term: "cropped", pos: "adj.", def: "Cut off at the edges, so that parts of the subject lie outside the frame.", example: "Degas used cropped compositions." },
      { term: "romanticised", pos: "adj.", def: "Presented as more idealised or attractive than the reality.", example: "Europe held a romanticised image of Japan." }
    ],
    mcq: [
      { q: "Which series does The Great Wave belong to?", options: ["Fifty-three Stations of the Tōkaidō", "Thirty-six Views of Mount Fuji", "One Hundred Views of Edo", "The Floating World"], answer: 1 },
      { q: "Who coined the term japonisme?", options: ["Van Gogh", "Monet", "Philippe Burty", "Hokusai"], answer: 2 },
      { q: "What caveat do scholars now add about japonisme?", options: ["It never happened", "It was a selective and often romanticised reading of Japan", "It only affected sculpture", "It began in 1950"], answer: 1 }
    ],
    gaps: [
      { text: "The ___ print was produced by a team of designer, carvers and printers.", answer: ["woodblock"] },
      { text: "Prussian blue was a synthetic ___ imported into Japan.", answer: ["pigment"] },
      { text: "Painters adopted ___ compositions in which figures are cut off by the frame.", answer: ["cropped"] }
    ],
    language: {
      task: "Comparison and contrast: write two sentences comparing how Van Gogh and Monet engaged with Japanese prints. Use <em>whereas, while, similarly, by contrast</em>.",
      model: "Whereas Van Gogh made painted copies of prints by Hiroshige, Monet collected Japanese prints and displayed them at home. Both artists, however, absorbed features such as flattened space and bold design."
    },
    discuss: [
      "How does a mass-produced print challenge Western ideas of the unique masterpiece?",
      "Is 'influence' the right word for japonisme, or does it hide an unequal exchange?",
      "What does the collaborative making of ukiyo-e suggest about authorship?"
    ],
    teacher: "Check the punctuation of <em>whereas/while</em> (subordinating, one sentence) against <em>by contrast/similarly</em> (adverbials, often after a full stop). Link to the Evolution of Art tab (Impressionism, Post-Impressionism) for context."
  },
  {
    id: "impressionism",
    title: "1874: The First Impressionist Exhibition",
    period: "Impressionism · 1872–1886",
    focus: "Cause and effect",
    passage: [
      "On 15 April 1874 a group of artists who called themselves the Société anonyme des artistes peintres, sculpteurs, graveurs opened an independent exhibition at 35 boulevard des Capucines in Paris, in the former studio of the photographer Nadar. Some thirty artists took part, including Claude Monet, Pierre-Auguste Renoir, Edgar Degas, Camille Pissarro, Paul Cézanne and Berthe Morisot.",
      "By exhibiting independently, the group bypassed the jury of the official Salon, which had repeatedly rejected or poorly hung their work. Among Monet's entries was <em>Impression, Sunrise</em> (1872), a loosely painted view of the port of Le Havre. The critic Louis Leroy seized on its title in a satirical review in the journal <em>Le Charivari</em>, mocking the painters as 'Impressionists'. The label, intended as an insult, was soon adopted by the artists themselves.",
      "The group went on to hold eight exhibitions between 1874 and 1886. Its members never shared a single programme: Degas, for example, disliked painting outdoors and rejected the Impressionist label. Historians therefore treat Impressionism less as a unified style than as a loose and shifting alliance united by independence from official institutions."
    ],
    vocab: [
      { term: "independent", pos: "adj.", def: "Not controlled or organised by an official authority.", example: "They staged an independent exhibition." },
      { term: "bypass", pos: "v.", def: "To avoid or go around an obstacle or authority.", example: "The artists bypassed the Salon jury." },
      { term: "satirical", pos: "adj.", def: "Using humour, irony or exaggeration to criticise or mock.", example: "Leroy wrote a satirical review." },
      { term: "label", pos: "n.", def: "A name or description given to a person or group, often a simplification.", example: "The label stuck." },
      { term: "alliance", pos: "n.", def: "A union of people or groups for mutual benefit.", example: "The group was a loose alliance." },
      { term: "programme", pos: "n.", def: "(Art) A shared set of aims or principles.", example: "They had no single programme." }
    ],
    mcq: [
      { q: "Where was the first exhibition held?", options: ["At the official Salon", "In the former studio of the photographer Nadar", "In Le Havre", "At the Louvre"], answer: 1 },
      { q: "How did the name 'Impressionists' originate?", options: ["Monet chose it in a manifesto", "A critic used it mockingly after Monet's painting", "The Salon jury awarded it", "Degas invented it"], answer: 1 },
      { q: "Why do historians call the group a 'loose alliance'?", options: ["They never exhibited", "Members had different aims and styles", "They were all realists", "They only met once"], answer: 1 }
    ],
    gaps: [
      { text: "Exhibiting alone allowed the group to ___ the Salon jury.", answer: ["bypass"] },
      { text: "Leroy's ___ review mocked the painters.", answer: ["satirical"] },
      { text: "The insulting ___ was soon adopted proudly by the artists.", answer: ["label"] }
    ],
    language: {
      task: "Cause and effect: link these ideas in one sentence using <em>as a result, consequently, which led to, because of</em>. <br><strong>The Salon rejected their work. They organised their own exhibition.</strong>",
      model: "Because the Salon repeatedly rejected their work, they organised their own exhibition. / The Salon repeatedly rejected their work; as a result, they organised an independent exhibition."
    },
    discuss: [
      "Can a movement exist without a shared style?",
      "Why might an insult become a badge of identity?",
      "What did independence from the Salon make possible, and what did it risk?"
    ],
    teacher: "Distinguish conjunctions (<em>because, so</em>) from sentence adverbials (<em>consequently, as a result</em>) and prepositions (<em>because of, owing to</em> + noun). Pairs well with the <em>Olympia</em> lesson on the Salon."
  },
  {
    id: "benjamin",
    title: "Benjamin and the Aura of the Artwork",
    period: "Critical theory · 1935–1936",
    focus: "Summarising an argument",
    passage: [
      "Walter Benjamin wrote his essay usually translated as 'The Work of Art in the Age of Mechanical Reproduction' in 1935; it was first published, in French translation, in 1936. Benjamin argued that even the most perfect reproduction lacks one element: the artwork's unique presence in time and place, which he called its aura.",
      "For Benjamin, technologies such as photography and film detached the work from tradition and from the ritual contexts in which art had originally functioned. Reproduction brought images closer to the masses, allowing them to be seen anywhere and in any number. The decline of the aura was therefore not simply a loss; it opened up new political possibilities for art, at a time when Benjamin feared the aestheticisation of politics under fascism.",
      "The essay has become one of the most cited texts in art history, media studies and museum studies. Critics have questioned whether the aura really declined: the celebrity of famous originals, such as crowds before a single painting in a museum, might suggest that reproduction intensifies the aura rather than destroying it."
    ],
    vocab: [
      { term: "aura", pos: "n.", def: "(Benjamin) The unique presence of an original artwork in time and space, tied to its history and tradition.", example: "A reproduction lacks the aura of the original." },
      { term: "reproduction", pos: "n.", def: "A copy of a work of art, especially one made by a mechanical or photographic process.", example: "Reproductions bring images to the masses." },
      { term: "ritual", pos: "n./adj.", def: "Relating to religious or ceremonial practice.", example: "Art once served ritual functions." },
      { term: "detach", pos: "v.", def: "To separate something from its context or support.", example: "Photography detaches the image from its setting." },
      { term: "aestheticisation", pos: "n.", def: "The act of treating something (such as politics) primarily in terms of style or beauty.", example: "He warned against the aestheticisation of politics." },
      { term: "intensify", pos: "v.", def: "To make or become stronger.", example: "Fame may intensify the aura." }
    ],
    mcq: [
      { q: "What does Benjamin say a reproduction lacks?", options: ["Colour", "The work's unique presence in time and place", "A frame", "A signature"], answer: 1 },
      { q: "Why was the decline of the aura not simply a loss for Benjamin?", options: ["It made art more expensive", "It opened new political possibilities", "It ended photography", "It restored ritual"], answer: 1 },
      { q: "What criticism is mentioned in paragraph 3?", options: ["The essay was never published", "Reproduction may intensify the aura of famous originals", "Benjamin ignored film", "Photography is not art"], answer: 1 }
    ],
    gaps: [
      { text: "Benjamin called the original's unique presence its ___.", answer: ["aura"] },
      { text: "Photography can ___ an image from its original setting.", answer: ["detach"] },
      { text: "Crowds around famous paintings may ___ rather than diminish the aura.", answer: ["intensify"] }
    ],
    language: {
      task: "Summarising: summarise Benjamin's argument in no more than 40 words, using a reporting structure (<em>Benjamin argues/contends that…</em>) and your own words.",
      model: "Benjamin contends that mechanical reproduction strips artworks of their aura, their unique existence in time and place, but argues that this loss also democratises art and creates new political potential."
    },
    discuss: [
      "Does seeing a famous painting in person still feel different from seeing a reproduction? Why?",
      "How might Benjamin's argument apply to digital images today?",
      "Is the aura a property of the object or of our attitude towards it?"
    ],
    teacher: "Teach a summary routine: identify the claim, the reasons and the implication; then paraphrase with synonyms and changed structures. Avoid copying phrases from the passage. Note the present tense for reporting arguments (<em>Benjamin argues</em>)."
  },
  {
    id: "kahlo",
    title: "Frida Kahlo and the Politics of the Self",
    period: "Mexican modernism · 1925–1954",
    focus: "Relative clauses",
    passage: [
      "Frida Kahlo (1907–1954) was born in Coyoacán, Mexico City. In 1925 a collision between the bus she was travelling on and a tram left her with severe injuries, and she began to paint during her long recovery. In 1929 she married the muralist Diego Rivera, with whom she had a famously turbulent relationship.",
      "Many of her works are self-portraits that combine Mexican folk traditions, pre-Columbian imagery and Catholic devotional painting. <em>The Two Fridas</em> (1939), now in the Museo de Arte Moderno in Mexico City, shows two versions of the artist seated side by side, their hearts exposed and joined by a single artery; it is often read in relation to her divorce from Rivera that year and to her mixed European and Mexican heritage.",
      "André Breton claimed her as a Surrealist, but Kahlo rejected the label, insisting that she painted her own reality rather than dreams. Her reputation grew dramatically after her death, helped by feminist art history and by Hayden Herrera's biography <em>Frida</em> (1983). Some scholars now warn that her popular fame risks reducing complex paintings to illustrations of her life."
    ],
    vocab: [
      { term: "muralist", pos: "n.", def: "An artist who paints large works directly on walls.", example: "Rivera was a celebrated muralist." },
      { term: "turbulent", pos: "adj.", def: "Characterised by conflict, disorder or instability.", example: "Their marriage was turbulent." },
      { term: "pre-Columbian", pos: "adj.", def: "Relating to the Americas before the arrival of Columbus in 1492.", example: "She drew on pre-Columbian imagery." },
      { term: "devotional", pos: "adj.", def: "Used in or relating to religious worship.", example: "Catholic devotional painting shaped her style." },
      { term: "heritage", pos: "n.", def: "Traditions, ancestry or culture passed down from previous generations.", example: "The painting explores her mixed heritage." },
      { term: "reduce", pos: "v.", def: "(Academic) To simplify something complex into something narrower or lesser.", example: "Fame can reduce paintings to biography." }
    ],
    mcq: [
      { q: "What happened in 1925?", options: ["She married Rivera", "She was badly injured in a bus accident", "She painted The Two Fridas", "She met Breton"], answer: 1 },
      { q: "How did Kahlo respond to being called a Surrealist?", options: ["She embraced it", "She rejected the label", "She wrote a manifesto", "She ignored Breton"], answer: 1 },
      { q: "What warning do some scholars give?", options: ["Her works are forgeries", "Fame may reduce her paintings to illustrations of her life", "She never painted self-portraits", "Rivera painted her works"], answer: 1 }
    ],
    gaps: [
      { text: "Diego Rivera was a famous ___ who painted public walls.", answer: ["muralist"] },
      { text: "She combined folk art with ___ imagery from before 1492.", answer: ["pre-Columbian"] },
      { text: "The painting reflects her mixed European and Mexican ___.", answer: ["heritage"] }
    ],
    language: {
      task: "Relative clauses: combine into one sentence using <em>who, which, whose</em> or <em>with whom</em>. <br><strong>Kahlo married Diego Rivera. She had a turbulent relationship with him.</strong>",
      model: "In 1929 Kahlo married Diego Rivera, with whom she had a turbulent relationship. (Formal register prefers <em>with whom</em> to <em>who … with</em>.)"
    },
    discuss: [
      "Is it possible, or desirable, to separate Kahlo's art from her biography?",
      "Why might Kahlo have resisted the Surrealist label?",
      "What does 'Fridamania' reveal about how art becomes popular?"
    ],
    teacher: "Contrast defining and non-defining relative clauses (commas), and formal preposition-fronting (<em>with whom, in which</em>). Links to the Gentileschi lesson on biographical readings."
  },
  {
    id: "critics",
    title: "Greenberg, Rosenberg and Abstract Expressionism",
    period: "New York School · 1939–1960",
    focus: "Comparing critical positions",
    passage: [
      "In the decades after the Second World War, two New York critics offered rival accounts of the new American painting. Clement Greenberg, whose essay 'Avant-Garde and Kitsch' appeared in <em>Partisan Review</em> in 1939, championed a formalist view. In 'Modernist Painting' (1960) he argued that each art should explore what is unique to its own medium; for painting, this meant an emphasis on the flatness of the picture surface.",
      "Harold Rosenberg took a different approach. In 'The American Action Painters', published in <em>ARTnews</em> in 1952, he described the canvas as an arena in which to act, rather than a space in which to reproduce or design an object. For Rosenberg, what mattered was the event of painting and the artist's existential encounter with it.",
      "Jackson Pollock and Willem de Kooning were central to both accounts, although the two critics valued them for different reasons. Greenberg's formalism dominated much American criticism into the 1960s, but later artists and historians criticised it for excluding content, politics and context. Rosenberg's emphasis on the act, meanwhile, anticipated later performance and process-based art."
    ],
    vocab: [
      { term: "formalist", pos: "adj./n.", def: "Focusing on the formal qualities of art (line, colour, surface) rather than subject or context.", example: "Greenberg's formalist criticism prized flatness." },
      { term: "medium", pos: "n.", def: "The material or technique an artist uses, such as oil paint or sculpture.", example: "Each art should explore its own medium." },
      { term: "flatness", pos: "n.", def: "The two-dimensional quality of the picture surface.", example: "Modernist painting acknowledged its flatness." },
      { term: "champion", pos: "v.", def: "To support or defend a cause or person publicly.", example: "He championed abstract painting." },
      { term: "arena", pos: "n.", def: "A space of action or conflict.", example: "The canvas became an arena." },
      { term: "anticipate", pos: "v.", def: "To come before and foreshadow a later development.", example: "His ideas anticipated performance art." }
    ],
    mcq: [
      { q: "What did Greenberg emphasise as unique to painting?", options: ["Narrative", "Flatness of the picture surface", "Political content", "Performance"], answer: 1 },
      { q: "How did Rosenberg describe the canvas?", options: ["As a window", "As an arena in which to act", "As a mirror", "As a flat design"], answer: 1 },
      { q: "What criticism of Greenberg's formalism is mentioned?", options: ["It excluded content, politics and context", "It ignored Pollock", "It was never influential", "It praised realism"], answer: 0 }
    ],
    gaps: [
      { text: "Greenberg's ___ approach focused on form rather than subject.", answer: ["formalist"] },
      { text: "For Rosenberg, the canvas was an ___ for action.", answer: ["arena"] },
      { text: "Rosenberg's ideas ___ later performance art.", answer: ["anticipated"] }
    ],
    language: {
      task: "Comparing critical positions: write two to three sentences contrasting Greenberg and Rosenberg. Use <em>for X…, for Y…; while; in contrast; both…</em>.",
      model: "For Greenberg, the value of Pollock's painting lay in its acknowledgement of the flat surface, while for Rosenberg it lay in the act of painting itself. Both critics, however, regarded the new American painting as historically decisive."
    },
    discuss: [
      "Which critic's account is more useful for looking at a Pollock today?",
      "Can criticism create a movement as much as describe one?",
      "What is lost when art is discussed only in terms of form?"
    ],
    teacher: "Encourage precise attribution (<em>Greenberg argued…; in Rosenberg's view…</em>) and avoidance of false balance. Link to the Evolution of Art tab (Abstract Expressionism). Extension: Rosalind Krauss and later critiques of Greenbergian modernism."
  }
];

window.SPRINKLER_CHEERS = {
  correct: [
    "Beautifully put. That's exactly right.",
    "Precise and confident: well done.",
    "Spot on. Your reading is sharp.",
    "Excellent. That's scholarly English.",
    "Yes! Every lesson adds another brushstroke."
  ],
  wrong: [
    "Not quite, but a good attempt. Look again at the passage.",
    "Close. Re-read the paragraph and try once more.",
    "Mistakes are part of the process. Have another look.",
    "Good thinking. The answer is in the text; try again."
  ],
  complete: [
    "Lesson complete! Your English is growing with every page.",
    "Wonderful work. Another chapter of art history in your English.",
    "Finished! Take a moment to enjoy your progress."
  ]
};
