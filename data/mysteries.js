// Famous murder mystery stories. Summaries are original paraphrases (no quotations from the texts).
// Solutions are hidden behind a reveal button in the app because they contain spoilers.
window.SPRINKLER_MYSTERIES = [
  {
    id: "rue-morgue",
    title: "The Murders in the Rue Morgue",
    author: "Edgar Allan Poe",
    year: 1841,
    published: "Graham's Magazine",
    detective: "C. Auguste Dupin",
    setup: [
      "In Paris, an unnamed narrator lives with C. Auguste Dupin, a young man of remarkable analytical powers. The newspapers report a horrifying crime: Madame L'Espanaye and her daughter have been brutally killed in their fourth-floor apartment on the Rue Morgue.",
      "The room appears to have been locked from the inside. Neighbours who rushed upstairs heard two voices: one clearly French, the other shrill and strange. Each witness, of a different nationality, believed the strange voice spoke a foreign language that he himself did not understand. Money was left behind in the room. Dupin, with permission from the Prefect of Police, examines the scene himself."
    ],
    vocab: [
      { term: "analytical", def: "Using careful, logical examination to understand something." },
      { term: "witness", def: "A person who sees or hears an event and can describe it." },
      { term: "locked-room mystery", def: "A crime that seems impossible because the scene was sealed from the inside." }
    ],
    mcq: [
      { q: "Where were the victims found?", options: ["In a fourth-floor apartment", "In a garden", "On a ship", "In a church tower"], answer: 0 },
      { q: "What was strange about the witnesses' evidence?", options: ["They all saw the killer's face", "Each thought the shrill voice spoke a language he did not know", "They heard nothing at all", "They all spoke the same language"], answer: 1 },
      { q: "Why is the missing motive important?", options: ["Money was left in the room, so robbery seems unlikely", "The daughter was rich", "The police found a will", "Dupin was a banker"], answer: 0 }
    ],
    discuss: [
      "Why might Poe have chosen witnesses from many different countries?",
      "What makes a locked room so appealing to readers of mysteries?"
    ],
    solution: "Dupin works out that no human could have climbed in through the window or made the inhuman voice. The killer was an orangutan that had escaped from a sailor. Dupin places a newspaper advertisement about a captured orangutan, and the sailor comes forward and confirms the story. Poe's tale is widely regarded as the first modern detective story."
  },
  {
    id: "study-in-scarlet",
    title: "A Study in Scarlet",
    author: "Arthur Conan Doyle",
    year: 1887,
    published: "Beeton's Christmas Annual",
    detective: "Sherlock Holmes",
    setup: [
      "Dr John Watson, an army doctor recently returned from Afghanistan, needs cheap lodgings in London. A friend introduces him to Sherlock Holmes, and the two men share rooms at 221B Baker Street.",
      "Soon a Scotland Yard detective asks Holmes for help. An American, Enoch Drebber, has been found dead in an empty house at Lauriston Gardens, Brixton. There is blood in the room but no wound on the body, and a German word, RACHE, is written in blood on the wall. The police believe it is an unfinished woman's name. Later, Drebber's secretary, Joseph Stangerson, is also found murdered."
    ],
    vocab: [
      { term: "lodgings", def: "A rented room or rooms in someone else's house." },
      { term: "inquiry", def: "An official investigation." },
      { term: "revenge", def: "Harm done to someone in return for a wrong they did." }
    ],
    mcq: [
      { q: "Why does Watson move in with Holmes?", options: ["He needs cheaper lodgings", "He is investigating Holmes", "He is Holmes's cousin", "He has been arrested"], answer: 0 },
      { q: "What is written on the wall?", options: ["A woman's full name", "The German word RACHE", "An address in Utah", "Nothing"], answer: 1 },
      { q: "How do the police interpret the word?", options: ["As a German word for revenge", "As an unfinished woman's name", "As a code", "As a signature"], answer: 1 }
    ],
    discuss: [
      "This is the first meeting of Holmes and Watson. Why is a narrator-companion useful in detective fiction?",
      "The police dismiss Holmes's methods. What does this rivalry add to the story?"
    ],
    solution: "The killer is Jefferson Hope, now working as a London cab driver. Years earlier in Utah, Drebber and Stangerson were involved in the deaths of the woman he loved, Lucy Ferrier, and her father. RACHE does mean revenge in German. Holmes traps Hope by sending for a cab and handcuffing the driver when he arrives. Hope dies of an aortic aneurysm before he can be tried."
  },
  {
    id: "speckled-band",
    title: "The Adventure of the Speckled Band",
    author: "Arthur Conan Doyle",
    year: 1892,
    published: "The Strand Magazine",
    detective: "Sherlock Holmes",
    setup: [
      "Early one morning a frightened young woman, Helen Stoner, visits Holmes. She lives with her violent stepfather, Dr Grimesby Roylott, at Stoke Moran, an old family house in Surrey.",
      "Two years earlier, shortly before her wedding, Helen's twin sister Julia died suddenly in the night. Before she died she spoke of a speckled band. Julia had heard a low whistle at night in the weeks before her death. Now Helen herself is engaged, and builders have forced her to move into her dead sister's bedroom, where she has just heard the same whistle."
    ],
    vocab: [
      { term: "stepfather", def: "The husband of a person's mother, who is not their biological father." },
      { term: "inheritance", def: "Money or property received from someone who has died." },
      { term: "ventilator", def: "An opening that lets air move between rooms." }
    ],
    mcq: [
      { q: "Who is Dr Grimesby Roylott?", options: ["Helen's stepfather", "Helen's fiancé", "A police inspector", "Julia's doctor"], answer: 0 },
      { q: "What did Julia mention before she died?", options: ["A locked door", "A speckled band", "A stolen jewel", "A stranger's name"], answer: 1 },
      { q: "Why is Helen especially afraid now?", options: ["She is sleeping in Julia's room and heard the whistle", "She has lost her money", "Holmes refused to help", "Her stepfather has left"], answer: 0 }
    ],
    discuss: [
      "Both sisters were in danger just before marriage. What motive might that suggest?",
      "Which details in the setup seem most important, and why?"
    ],
    solution: "Roylott wanted to stop his stepdaughters marrying, because marriage would give each a share of their late mother's money. In Julia's room, the bell-pull is a dummy, the bed is fixed to the floor, and a ventilator connects to Roylott's room. He sent a venomous snake, a swamp adder, through the ventilator and down the bell-pull, then called it back with a whistle. Holmes and Watson wait in the dark, Holmes strikes at the snake, and it returns and kills Roylott."
  },
  {
    id: "silver-blaze",
    title: "Silver Blaze",
    author: "Arthur Conan Doyle",
    year: 1892,
    published: "The Strand Magazine",
    detective: "Sherlock Holmes",
    setup: [
      "Silver Blaze, a famous racehorse and favourite for an important race, has disappeared from his stables at King's Pyland on Dartmoor. His trainer, John Straker, has been found dead on the moor with a terrible head wound.",
      "The stable boy who was guarding the horse was drugged with powdered opium hidden in his supper of curried mutton. A stranger, Fitzroy Simpson, had been seen near the stables that evening and is arrested. Holmes notices that the stable dog did not bark during the night."
    ],
    vocab: [
      { term: "favourite", def: "(Racing) The horse most expected to win." },
      { term: "suspect", def: "A person thought to be possibly guilty of a crime." },
      { term: "alibi", def: "Evidence that a person was somewhere else when a crime happened." }
    ],
    mcq: [
      { q: "How was the stable boy drugged?", options: ["Opium in curried mutton", "Poison in his tea", "A blow to the head", "He was not drugged"], answer: 0 },
      { q: "Who is arrested by the police?", options: ["John Straker", "Fitzroy Simpson", "The stable boy", "Holmes"], answer: 1 },
      { q: "Why might the silent dog matter?", options: ["The intruder was someone the dog knew", "The dog was asleep", "The dog had run away", "The dog belonged to Simpson"], answer: 0 }
    ],
    discuss: [
      "Why would strong curry be a good way to hide a drug?",
      "How can the absence of an event be evidence?"
    ],
    solution: "The dog stayed silent because it knew the person who took the horse out: the trainer, Straker, himself. Straker, who was in debt, put the opium in the curry and led the horse onto the moor to injure it slightly so it would lose the race. The horse, startled, kicked him in the head and killed him. Silver Blaze is found, disguised, at a neighbouring stable and runs in the race. Simpson is innocent."
  },
  {
    id: "hammer-of-god",
    title: "The Hammer of God",
    author: "G. K. Chesterton",
    year: 1910,
    published: "The Saturday Evening Post; collected in The Innocence of Father Brown (1911)",
    detective: "Father Brown",
    setup: [
      "In the village of Bohun Beacon live two brothers: Colonel Norman Bohun, a drinker and womaniser, and the Reverend Wilfred Bohun, a devout curate. The Colonel is having an affair with the wife of the village blacksmith, Simeon Barnes.",
      "One morning the Colonel is found dead outside the blacksmith's forge, his skull crushed by a single blow from a very small hammer. The blacksmith, a strong man with good reason for anger, is the obvious suspect, but he has an alibi. Father Brown, a quiet Catholic priest, is present at the scene."
    ],
    vocab: [
      { term: "curate", def: "An assistant priest in a parish." },
      { term: "forge", def: "A blacksmith's workshop, where metal is heated and shaped." },
      { term: "devout", def: "Deeply religious." }
    ],
    mcq: [
      { q: "What is surprising about the weapon?", options: ["It is a very small hammer", "It is a sword", "It was never found", "It is a gun"], answer: 0 },
      { q: "Why is the blacksmith suspected?", options: ["The Colonel was having an affair with his wife", "He owed money", "He was a stranger", "He confessed"], answer: 0 },
      { q: "Who is the detective?", options: ["Sherlock Holmes", "Father Brown", "Hercule Poirot", "Dupin"], answer: 1 }
    ],
    discuss: [
      "Why would a small hammer cause a fatal wound? What does this suggest about how it was used?",
      "Chesterton's detective is a priest. How might that shape his method?"
    ],
    solution: "Father Brown realises the hammer fell from a great height. The curate, Wilfred Bohun, had been praying high in the church tower; looking down at his sinful brother, he dropped the hammer on him. Father Brown persuades him to confess, warning him of the spiritual danger of looking down on others from on high."
  },
  {
    id: "styles",
    title: "The Mysterious Affair at Styles",
    author: "Agatha Christie",
    year: 1920,
    published: "First published in the United States in 1920; UK edition 1921",
    detective: "Hercule Poirot",
    setup: [
      "Captain Arthur Hastings, home from the First World War, stays at Styles Court in Essex with his friend John Cavendish. John's wealthy stepmother, Emily Inglethorp, has recently married a much younger man, Alfred Inglethorp, whom the family distrusts.",
      "One night Emily dies in convulsions: she has been poisoned with strychnine. Her door was locked. Suspicion falls immediately on her new husband, who stands to inherit, but he seems to have evidence that he was elsewhere. Hastings calls on an old acquaintance, a retired Belgian detective, Hercule Poirot, who is living as a refugee in the village."
    ],
    vocab: [
      { term: "strychnine", def: "A very bitter, highly poisonous substance." },
      { term: "refugee", def: "A person who has left their country to escape war or danger." },
      { term: "will", def: "A legal document saying who receives a person's property after death." }
    ],
    mcq: [
      { q: "This novel introduced which detective?", options: ["Miss Marple", "Hercule Poirot", "Father Brown", "Dupin"], answer: 1 },
      { q: "Why is Alfred Inglethorp the obvious suspect?", options: ["He stands to inherit", "He is a doctor", "He found the body", "He is Belgian"], answer: 0 },
      { q: "Why is Poirot in England?", options: ["He is a refugee from the war", "He is on holiday", "He was hired by the police", "He is Hastings's brother"], answer: 0 }
    ],
    discuss: [
      "Is the most obvious suspect ever guilty in a detective story? Why might an author play with this expectation?",
      "Why might Christie have made her detective a refugee?"
    ],
    solution: "Alfred Inglethorp is guilty after all, working with his secret lover, Evelyn Howard, who had pretended to hate him. Bromide added to Emily's strychnine-containing tonic made the strychnine settle at the bottom of the bottle, so the last dose was fatal. The couple deliberately made Alfred look guilty early, hoping that a collapsed first case would protect him from being tried again. Poirot waits until he has enough evidence to convict them both."
  },
  {
    id: "ackroyd",
    title: "The Murder of Roger Ackroyd",
    author: "Agatha Christie",
    year: 1926,
    published: "William Collins, Sons (UK)",
    detective: "Hercule Poirot",
    setup: [
      "In the village of King's Abbot, the narrator, Dr James Sheppard, reports the death of Mrs Ferrars, a widow rumoured to have poisoned her husband. Shortly afterwards, the wealthy Roger Ackroyd, who had hoped to marry her, is stabbed to death in his study.",
      "That evening Ackroyd had received a letter from Mrs Ferrars, written before her death, naming the person who had been blackmailing her. Several members of the household had reasons to want money, and Ackroyd's stepson, Ralph Paton, has disappeared. Poirot, who has retired to the village to grow vegetable marrows, agrees to investigate, and Dr Sheppard assists him."
    ],
    vocab: [
      { term: "blackmail", def: "Demanding money from someone by threatening to reveal a secret." },
      { term: "narrator", def: "The person who tells the story." },
      { term: "widow", def: "A woman whose husband has died." }
    ],
    mcq: [
      { q: "Who tells the story?", options: ["Hastings", "Dr James Sheppard", "Poirot", "Ralph Paton"], answer: 1 },
      { q: "What did Mrs Ferrars's letter reveal?", options: ["The name of her blackmailer", "Her will", "A secret marriage", "Nothing"], answer: 0 },
      { q: "Why is Ralph Paton suspected?", options: ["He has disappeared", "He found the body", "He is a doctor", "He wrote the letter"], answer: 0 }
    ],
    discuss: [
      "How much should readers trust a narrator?",
      "Is it fair for a mystery writer to hide the truth in plain sight?"
    ],
    solution: "The murderer is the narrator, Dr Sheppard. He was Mrs Ferrars's blackmailer and killed Ackroyd to stop the letter being read. He used a dictaphone to make it seem Ackroyd was alive after the doctor had left. His account is technically truthful but leaves out key moments. Poirot gives him the chance to avoid public disgrace, and the book ends with his confession. The twist made the novel one of the most debated in the genre."
  }
];
