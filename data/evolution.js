// The evolution of art: a chronological survey of major periods and movements (mainly the Western canon).
// Date ranges are conventional approximations; periodisation itself is contested by historians.
// `lesson` links an era to a Sprinkler lesson id where one exists.
window.SPRINKLER_EVOLUTION = [
  {
    name: "Prehistoric art",
    dates: "c. 40,000 – c. 3000 BCE",
    colour: "#8d6e63",
    summary: "The earliest surviving images and objects: cave paintings, carved figurines and megaliths, made long before writing.",
    traits: ["Animals and human figures", "Natural pigments such as ochre and charcoal", "Ritual or unknown purposes"],
    artists: ["Anonymous makers"],
    works: [
      { title: "Venus of Willendorf", date: "c. 30,000 years ago", place: "Naturhistorisches Museum, Vienna" },
      { title: "Lascaux cave paintings", date: "c. 17,000 years ago", place: "Dordogne, France" }
    ]
  },
  {
    name: "Ancient Egypt",
    dates: "c. 3100 – 30 BCE",
    colour: "#c49a3a",
    summary: "Art in the service of kingship, religion and the afterlife, governed by conventions that stayed remarkably stable for millennia.",
    traits: ["Composite view of the body (profile head, frontal eye and shoulders)", "Hierarchical scale", "Funerary and temple art"],
    artists: ["Thutmose (workshop credited with the Nefertiti bust)"],
    works: [
      { title: "Narmer Palette", date: "c. 3100 BCE", place: "Egyptian Museum, Cairo" },
      { title: "Bust of Nefertiti", date: "c. 1345 BCE", place: "Neues Museum, Berlin" }
    ]
  },
  {
    name: "Classical Greece and Rome",
    dates: "c. 800 BCE – c. 400 CE",
    colour: "#5c8fb8",
    summary: "From Archaic stiffness to Classical idealism and Hellenistic drama; Rome adapted Greek forms for portraiture, architecture and imperial display.",
    traits: ["Idealised human body and contrapposto", "Mathematical proportion", "Realistic Roman portraiture"],
    artists: ["Phidias", "Praxiteles", "Polykleitos"],
    works: [
      { title: "Parthenon", date: "447–432 BCE", place: "Acropolis, Athens" },
      { title: "Augustus of Prima Porta", date: "early 1st century CE", place: "Vatican Museums" }
    ]
  },
  {
    name: "Byzantine and Medieval",
    dates: "c. 330 – c. 1400",
    colour: "#7a4f9c",
    summary: "Christian art from Constantinople to Northern Europe: icons, mosaics, illuminated manuscripts and the great Romanesque and Gothic churches.",
    traits: ["Spiritual rather than naturalistic space", "Gold grounds and mosaics", "Stained glass and pointed arches (Gothic)"],
    artists: ["Cimabue", "Giotto (bridging to the Renaissance)"],
    works: [
      { title: "Hagia Sophia", date: "532–537", place: "Istanbul" },
      { title: "Book of Kells", date: "c. 800", place: "Trinity College Dublin" },
      { title: "Chartres Cathedral (rebuilding)", date: "begun 1194", place: "Chartres, France" }
    ]
  },
  {
    name: "Renaissance",
    dates: "c. 1400 – 1600",
    colour: "#d9824b",
    lesson: "alberti",
    summary: "A revival of classical models, linear perspective and anatomical study, first in Florence and then across Europe; the artist rises in status.",
    traits: ["Linear perspective", "Classical proportion and anatomy", "Oil painting refined in the Netherlands"],
    artists: ["Masaccio", "Jan van Eyck", "Leonardo da Vinci", "Michelangelo", "Raphael"],
    works: [
      { title: "Arnolfini Portrait (van Eyck)", date: "1434", place: "National Gallery, London" },
      { title: "Mona Lisa (Leonardo)", date: "c. 1503–1519", place: "Louvre, Paris" },
      { title: "Sistine Chapel ceiling (Michelangelo)", date: "1508–1512", place: "Vatican City" }
    ]
  },
  {
    name: "Mannerism",
    dates: "c. 1520 – 1600",
    colour: "#b5657a",
    summary: "A self-conscious, artificial style after the High Renaissance, favouring elongated figures, complex poses and unsettling space.",
    traits: ["Elongated, serpentine figures", "Ambiguous space", "Sophisticated, courtly taste"],
    artists: ["Pontormo", "Parmigianino", "Bronzino"],
    works: [
      { title: "Deposition (Pontormo)", date: "1525–1528", place: "Santa Felicita, Florence" },
      { title: "Madonna with the Long Neck (Parmigianino)", date: "c. 1534–1540", place: "Uffizi, Florence" }
    ]
  },
  {
    name: "Baroque",
    dates: "c. 1600 – 1750",
    colour: "#8c2f39",
    lesson: "caravaggio",
    summary: "Dramatic, emotional and theatrical art, closely tied to the Counter-Reformation and to absolutist courts, with a parallel Dutch tradition of everyday subjects.",
    traits: ["Strong contrasts of light and dark", "Movement and theatricality", "Fusion of painting, sculpture and architecture"],
    artists: ["Caravaggio", "Artemisia Gentileschi", "Bernini", "Rembrandt", "Velázquez", "Vermeer"],
    works: [
      { title: "The Calling of Saint Matthew (Caravaggio)", date: "1599–1600", place: "San Luigi dei Francesi, Rome", lesson: "caravaggio" },
      { title: "The Night Watch (Rembrandt)", date: "1642", place: "Rijksmuseum, Amsterdam" },
      { title: "Girl with a Pearl Earring (Vermeer)", date: "c. 1665", place: "Mauritshuis, The Hague", lesson: "vermeer" },
      { title: "Ecstasy of Saint Teresa (Bernini)", date: "1647–1652", place: "Santa Maria della Vittoria, Rome" },
      { title: "Las Meninas (Velázquez)", date: "1656", place: "Museo del Prado, Madrid", lesson: "meninas" }
    ]
  },
  {
    name: "Rococo",
    dates: "c. 1720 – 1780",
    colour: "#e3a1b5",
    summary: "A lighter, playful and decorative style born in Paris, suited to aristocratic interiors and themes of love and leisure.",
    traits: ["Pastel colours", "Asymmetrical ornament", "Intimate, pleasurable subjects"],
    artists: ["Antoine Watteau", "François Boucher", "Jean-Honoré Fragonard"],
    works: [
      { title: "Pilgrimage to Cythera (Watteau)", date: "1717", place: "Louvre, Paris" },
      { title: "The Swing (Fragonard)", date: "c. 1767", place: "Wallace Collection, London" }
    ]
  },
  {
    name: "Neoclassicism",
    dates: "c. 1760 – 1830",
    colour: "#7f8c8d",
    summary: "A return to the clarity and moral seriousness of antiquity, stimulated by excavations at Herculaneum and Pompeii and by Enlightenment ideals.",
    traits: ["Clear outlines and balanced composition", "Classical subjects and civic virtue", "Restrained colour"],
    artists: ["Jacques-Louis David", "Antonio Canova", "Jean-Auguste-Dominique Ingres"],
    works: [
      { title: "Oath of the Horatii (David)", date: "1784–1785", place: "Louvre, Paris" },
      { title: "Psyche Revived by Cupid's Kiss (Canova)", date: "1787–1793", place: "Louvre, Paris" }
    ]
  },
  {
    name: "Romanticism",
    dates: "c. 1790 – 1850",
    colour: "#355c7d",
    summary: "Art of emotion, imagination and the sublime, responding to revolution, nationalism and the power of nature.",
    traits: ["The sublime in nature", "Intense emotion and individualism", "Contemporary tragedy and political themes"],
    artists: ["Caspar David Friedrich", "Théodore Géricault", "Eugène Delacroix", "J. M. W. Turner", "Francisco Goya"],
    works: [
      { title: "Wanderer above the Sea of Fog (Friedrich)", date: "c. 1818", place: "Hamburger Kunsthalle" },
      { title: "The Raft of the Medusa (Géricault)", date: "1818–1819", place: "Louvre, Paris" },
      { title: "Liberty Leading the People (Delacroix)", date: "1830", place: "Louvre, Paris" }
    ]
  },
  {
    name: "Realism",
    dates: "c. 1840 – 1880",
    colour: "#6b705c",
    lesson: "olympia",
    summary: "A commitment to depicting contemporary life, including ordinary and working people, without idealisation; Manet extends it towards modernism.",
    traits: ["Everyday and modern subjects", "Rejection of academic idealisation", "Social and political edge"],
    artists: ["Gustave Courbet", "Jean-François Millet", "Honoré Daumier", "Édouard Manet"],
    works: [
      { title: "A Burial at Ornans (Courbet)", date: "1849–1850", place: "Musée d'Orsay, Paris" },
      { title: "Olympia (Manet)", date: "1863", place: "Musée d'Orsay, Paris", lesson: "olympia" }
    ]
  },
  {
    name: "Impressionism",
    lesson: "impressionism",
    dates: "c. 1867 – 1886",
    colour: "#6fb3c8",
    summary: "Painters outside the official Salon pursued fleeting effects of light and modern leisure, holding eight independent exhibitions between 1874 and 1886.",
    traits: ["Visible, broken brushwork", "Painting outdoors (en plein air)", "Modern urban and suburban life"],
    artists: ["Claude Monet", "Pierre-Auguste Renoir", "Berthe Morisot", "Edgar Degas", "Camille Pissarro"],
    works: [
      { title: "Impression, Sunrise (Monet)", date: "1872", place: "Musée Marmottan Monet, Paris", lesson: "impressionism" },
      { title: "Bal du moulin de la Galette (Renoir)", date: "1876", place: "Musée d'Orsay, Paris" }
    ]
  },
  {
    name: "Post-Impressionism",
    dates: "c. 1886 – 1905",
    colour: "#e0b23f",
    summary: "A loose term for artists who built on Impressionism but sought structure, symbolism or expressive colour.",
    traits: ["Structured form (Cézanne)", "Expressive colour and line (Van Gogh, Gauguin)", "Scientific colour theory (Seurat)"],
    artists: ["Paul Cézanne", "Vincent van Gogh", "Paul Gauguin", "Georges Seurat"],
    works: [
      { title: "A Sunday on La Grande Jatte (Seurat)", date: "1884–1886", place: "Art Institute of Chicago" },
      { title: "The Starry Night (Van Gogh)", date: "1889", place: "Museum of Modern Art, New York" }
    ]
  },
  {
    name: "Fauvism and Expressionism",
    dates: "c. 1905 – 1920",
    colour: "#e2574c",
    summary: "Colour and distortion used for emotional force: the Fauves in Paris, and German groups such as Die Brücke (founded in Dresden, 1905) and Der Blaue Reiter.",
    traits: ["Non-naturalistic colour", "Distortion for emotional effect", "Rough, energetic handling"],
    artists: ["Henri Matisse", "André Derain", "Ernst Ludwig Kirchner", "Wassily Kandinsky", "Edvard Munch (forerunner)"],
    works: [
      { title: "The Scream (Munch)", date: "1893", place: "National Museum, Oslo" },
      { title: "The Dance (Matisse)", date: "1910", place: "Hermitage Museum, St Petersburg" }
    ]
  },
  {
    name: "Cubism",
    dates: "c. 1907 – 1920s",
    colour: "#9c7a54",
    summary: "Picasso and Braque broke objects into planes seen from several viewpoints, then introduced collage and real materials into painting.",
    traits: ["Multiple viewpoints", "Fragmented planes", "Collage and papier collé"],
    artists: ["Pablo Picasso", "Georges Braque", "Juan Gris"],
    works: [
      { title: "Les Demoiselles d'Avignon (Picasso)", date: "1907", place: "Museum of Modern Art, New York" },
      { title: "Still Life with Chair Caning (Picasso)", date: "1912", place: "Musée Picasso, Paris" }
    ]
  },
  {
    name: "Dada and Surrealism",
    dates: "c. 1916 – 1940s",
    colour: "#4b4e6d",
    lesson: "fountain",
    summary: "Dada, born at the Cabaret Voltaire in Zurich in 1916, attacked art and reason after the First World War; Surrealism, launched by André Breton's manifesto of 1924, explored dreams and the unconscious.",
    traits: ["Chance, provocation and the readymade", "Dream imagery", "Automatism"],
    artists: ["Marcel Duchamp", "Hannah Höch", "Max Ernst", "René Magritte", "Salvador Dalí"],
    works: [
      { title: "Fountain (Duchamp)", date: "1917", place: "Original lost; replicas in several museums", lesson: "fountain" },
      { title: "The Persistence of Memory (Dalí)", date: "1931", place: "Museum of Modern Art, New York" }
    ]
  },
  {
    name: "Abstract Expressionism",
    lesson: "critics",
    dates: "c. 1943 – 1960",
    colour: "#2f4858",
    summary: "The first American movement of international influence, centred in New York: large gestural or colour-field abstractions.",
    traits: ["Large scale", "Gesture and process (action painting)", "Colour fields"],
    artists: ["Jackson Pollock", "Willem de Kooning", "Mark Rothko", "Lee Krasner"],
    works: [
      { title: "Autumn Rhythm (Number 30) (Pollock)", date: "1950", place: "Metropolitan Museum of Art, New York" }
    ]
  },
  {
    name: "Pop Art",
    dates: "c. 1955 – 1970",
    colour: "#f28f3b",
    summary: "Artists in Britain and the United States took imagery from advertising, comics and mass production.",
    traits: ["Consumer and media imagery", "Commercial techniques such as screen printing", "Irony and repetition"],
    artists: ["Richard Hamilton", "Andy Warhol", "Roy Lichtenstein"],
    works: [
      { title: "Campbell's Soup Cans (Warhol)", date: "1962", place: "Museum of Modern Art, New York" },
      { title: "Whaam! (Lichtenstein)", date: "1963", place: "Tate Modern, London" }
    ]
  },
  {
    name: "Minimalism and Conceptual Art",
    dates: "c. 1960 – 1980",
    colour: "#9aa5b1",
    summary: "Minimalism reduced art to simple forms and industrial materials; Conceptual Art made the idea itself the work.",
    traits: ["Geometric, serial forms", "Industrial fabrication", "Language and ideas as art"],
    artists: ["Donald Judd", "Agnes Martin", "Sol LeWitt", "Joseph Kosuth"],
    works: [
      { title: "One and Three Chairs (Kosuth)", date: "1965", place: "Museum of Modern Art, New York" }
    ]
  },
  {
    name: "Contemporary art",
    dates: "c. 1980 – present",
    colour: "#3a9d8f",
    summary: "A plural, global field spanning installation, performance, video and digital media, with sustained attention to identity, politics and institutions.",
    traits: ["Installation and new media", "Global and diverse voices", "Critique of institutions and history"],
    artists: ["Louise Bourgeois", "Ai Weiwei", "Kara Walker", "Yayoi Kusama"],
    works: [
      { title: "Maman (Bourgeois)", date: "1999", place: "Editions in several cities" },
      { title: "Sunflower Seeds (Ai Weiwei)", date: "2010", place: "First shown at Tate Modern, London" }
    ]
  }
];
