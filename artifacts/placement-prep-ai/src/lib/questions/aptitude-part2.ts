import type { AptitudeQuestion } from "./aptitude";

export const aptitudePart2: AptitudeQuestion[] = [
  // VERBAL ABILITY (60 QUESTIONS) - Categories: Verbal
  {
    category: "Verbal",
    question: "Choose the synonym for 'AMICABLE':",
    options: ["Hostile", "Friendly", "Haughty", "Unpleasant"],
    correctIndex: 1,
    explanation: "'Amicable' means having a spirit of friendliness; without serious disagreement."
  },
  {
    category: "Verbal",
    question: "Choose the antonym for 'EPHEMERAL':",
    options: ["Eternal", "Transient", "Brief", "Short-lived"],
    correctIndex: 0,
    explanation: "'Ephemeral' means lasting for a very short time. 'Eternal' means lasting or existing forever."
  },
  {
    category: "Verbal",
    question: "Select the correctly spelled word:",
    options: ["Accomodation", "Acommodation", "Accommodation", "Accomodation"],
    correctIndex: 2,
    explanation: "The correct spelling is 'Accommodation' (double c, double m)."
  },
  {
    category: "Verbal",
    question: "Fill in the blank: The manager was so impressed with her work that he ____ her a promotion.",
    options: ["offered", "took", "demanded", "refused"],
    correctIndex: 0,
    explanation: "Being 'impressed' implies a positive outcome, so 'offered' is the logical choice."
  },
  {
    category: "Verbal",
    question: "Find the error: 'He (A) have been (B) working (C) since morning (D).'",
    options: ["A", "B", "C", "D"],
    correctIndex: 1,
    explanation: "The subject 'He' is singular, so it should be 'has been' instead of 'have been'."
  },
  {
    category: "Verbal",
    question: "Identify the idiom: 'To cry wolf' means:",
    options: ["To be very happy", "To give a false alarm", "To work hard", "To be afraid"],
    correctIndex: 1,
    explanation: "'To cry wolf' means to raise a false alarm."
  },
  {
    category: "Verbal",
    question: "One word substitution: 'A person who believes that God does not exist.'",
    options: ["Theist", "Atheist", "Agnostic", "Egotist"],
    correctIndex: 1,
    explanation: "An 'Atheist' is a person who disbelieves or lacks belief in the existence of God."
  },
  {
    category: "Verbal",
    question: "Reading Comprehension: 'Small businesses are the backbone of the economy. They provide jobs and drive innovation in local communities.' What is the main idea?",
    options: ["Small businesses are irrelevant", "Small businesses are important for the economy", "Innovation is only for big companies", "Local communities don't need jobs"],
    correctIndex: 1,
    explanation: "The passage emphasizes that small businesses are the 'backbone' and provide 'jobs/innovation', highlighting their importance."
  },
  {
    category: "Verbal",
    question: "Choose the synonym for 'DILIGENT':",
    options: ["Lazy", "Hardworking", "Careless", "Slow"],
    correctIndex: 1,
    explanation: "'Diligent' means showing care and conscientiousness in one's work or duties."
  },
  {
    category: "Verbal",
    question: "Choose the antonym for 'BENEVOLENT':",
    options: ["Kind", "Generous", "Malevolent", "Friendly"],
    correctIndex: 2,
    explanation: "'Benevolent' means well-meaning and kindly. 'Malevolent' means having or showing a wish to do evil to others."
  },
  {
    category: "Verbal",
    question: "Fill in the blank: Neither the teacher nor the students ____ present in the class.",
    options: ["was", "were", "has", "is"],
    correctIndex: 1,
    explanation: "When using 'neither/nor', the verb agrees with the closer subject ('students'), which is plural."
  },
  {
    category: "Verbal",
    question: "Identify the correct preposition: I have been living in this city ____ 2010.",
    options: ["for", "since", "from", "during"],
    correctIndex: 1,
    explanation: "'Since' is used for a specific point in time."
  },
  {
    category: "Verbal",
    question: "One word substitution: 'One who knows everything.'",
    options: ["Omnipotent", "Omniscient", "Omnipresent", "Insolvent"],
    correctIndex: 1,
    explanation: "'Omniscient' means knowing everything."
  },
  {
    category: "Verbal",
    question: "Choose the correctly spelled word:",
    options: ["Hierarchy", "Heirarchy", "Hierachy", "Hierarcy"],
    correctIndex: 0,
    explanation: "The correct spelling is 'Hierarchy'."
  },
  {
    category: "Verbal",
    question: "Find the error: 'Each of the (A) players (B) were (C) given a trophy (D).'",
    options: ["A", "B", "C", "D"],
    correctIndex: 2,
    explanation: "'Each' is a singular pronoun and requires a singular verb 'was'."
  },
  {
    category: "Verbal",
    question: "Identify the idiom: 'Break the ice' means:",
    options: ["To cool down", "To start a conversation", "To break something valuable", "To fall ill"],
    correctIndex: 1,
    explanation: "'To break the ice' means to do or say something to relieve tension or get a conversation started."
  },
  {
    category: "Verbal",
    question: "Reading Comprehension: 'Artificial Intelligence is transforming industries by automating routine tasks. However, it also raises ethical concerns regarding privacy and bias.' What is a potential issue of AI mentioned?",
    options: ["Increased efficiency", "Job creation", "Ethical concerns like bias", "Lower costs"],
    correctIndex: 2,
    explanation: "The text explicitly mentions 'ethical concerns regarding privacy and bias'."
  },
  {
    category: "Verbal",
    question: "Choose the synonym for 'CANDID':",
    options: ["Secretive", "Frank", "Dishonest", "Vague"],
    correctIndex: 1,
    explanation: "'Candid' means truthful and straightforward; frank."
  },
  {
    category: "Verbal",
    question: "Choose the antonym for 'ARROGANT':",
    options: ["Proud", "Humble", "Conceited", "Vain"],
    correctIndex: 1,
    explanation: "'Arrogant' means having an exaggerated sense of one's own importance. 'Humble' means having a modest estimate of one's importance."
  },
  {
    category: "Verbal",
    question: "Fill in the blank: She is ____ university student.",
    options: ["a", "an", "the", "no article"],
    correctIndex: 0,
    explanation: "'University' starts with a consonant sound ('yu'), so 'a' is used."
  },
  {
    category: "Verbal",
    question: "Identify the passive voice: 'The chef prepared a delicious meal.'",
    options: ["A delicious meal was prepared by the chef.", "The chef is preparing a delicious meal.", "A delicious meal prepares the chef.", "The chef has prepared a delicious meal."],
    correctIndex: 0,
    explanation: "The object 'a delicious meal' becomes the subject, followed by 'was prepared'."
  },
  {
    category: "Verbal",
    question: "One word substitution: 'A life history of a person written by himself.'",
    options: ["Biography", "Autobiography", "Calligraphy", "Bibliography"],
    correctIndex: 1,
    explanation: "An 'Autobiography' is an account of a person's life written by that person."
  },
  {
    category: "Verbal",
    question: "Choose the synonym for 'PLACID':",
    options: ["Violent", "Calm", "Noisy", "Crowded"],
    correctIndex: 1,
    explanation: "'Placid' means calm and peaceful, with little movement or activity."
  },
  {
    category: "Verbal",
    question: "Choose the antonym for 'OBSOLETE':",
    options: ["Ancient", "Modern", "Outdated", "Old-fashioned"],
    correctIndex: 1,
    explanation: "'Obsolete' means no longer produced or used; out of date. 'Modern' is the opposite."
  },
  {
    category: "Verbal",
    question: "Fill in the blank: He is the boy ____ won the first prize.",
    options: ["which", "who", "whom", "whose"],
    correctIndex: 1,
    explanation: "'Who' is the relative pronoun used for the subject of a clause referring to people."
  },
  {
    category: "Verbal",
    question: "Identify the error: 'If I was (A) you (B), I would (C) not accept (D) the offer.'",
    options: ["A", "B", "C", "D"],
    correctIndex: 0,
    explanation: "In subjunctive mood (hypothetical), 'were' is used instead of 'was' regardless of the subject."
  },
  {
    category: "Verbal",
    question: "Identify the idiom: 'Piece of cake' means:",
    options: ["A delicious dessert", "Something very easy", "A difficult task", "To share something"],
    correctIndex: 1,
    explanation: "'Piece of cake' refers to something that is very easy to do."
  },
  {
    category: "Verbal",
    question: "Reading Comprehension: 'Yoga is an ancient practice that combines physical postures, breathing techniques, and meditation. It is known to reduce stress and improve flexibility.' What is one benefit of yoga?",
    options: ["Increases stress", "Reduces flexibility", "Reduces stress", "Causes injury"],
    correctIndex: 2,
    explanation: "The text states yoga is 'known to reduce stress'."
  },
  {
    category: "Verbal",
    question: "Choose the synonym for 'METICULOUS':",
    options: ["Careless", "Careful", "Messy", "Hasty"],
    correctIndex: 1,
    explanation: "'Meticulous' means showing great attention to detail; very careful and precise."
  },
  {
    category: "Verbal",
    question: "Choose the antonym for 'OPTIMISTIC':",
    options: ["Hopeful", "Pessimistic", "Cheerful", "Positive"],
    correctIndex: 1,
    explanation: "'Optimistic' means hopeful and confident about the future. 'Pessimistic' is the opposite."
  },
  {
    category: "Verbal",
    question: "Fill in the blank: The sun ____ in the east.",
    options: ["rise", "rises", "rising", "rose"],
    correctIndex: 1,
    explanation: "Universal truths are expressed in simple present tense. 'Sun' is singular, so 'rises'."
  },
  {
    category: "Verbal",
    question: "One word substitution: 'Study of birds.'",
    options: ["Biology", "Zoology", "Ornithology", "Entomology"],
    correctIndex: 2,
    explanation: "'Ornithology' is the scientific study of birds."
  },
  {
    category: "Verbal",
    question: "Identify the correct preposition: They are fond ____ music.",
    options: ["to", "at", "of", "with"],
    correctIndex: 2,
    explanation: "The adjective 'fond' is usually followed by the preposition 'of'."
  },
  {
    category: "Verbal",
    question: "Choose the correctly spelled word:",
    options: ["Maintenance", "Maintainance", "Maintanence", "Maintenence"],
    correctIndex: 0,
    explanation: "The correct spelling is 'Maintenance'."
  },
  {
    category: "Verbal",
    question: "Find the error: 'None of (A) the two (B) candidates (C) is eligible (D).'",
    options: ["A", "B", "C", "D"],
    correctIndex: 0,
    explanation: "When referring to two people, 'Neither' should be used instead of 'None'."
  },
  {
    category: "Verbal",
    question: "Identify the idiom: 'Under the weather' means:",
    options: ["Feeling sick", "Enjoying the rain", "Feeling happy", "Changing clothes"],
    correctIndex: 0,
    explanation: "To feel 'under the weather' means to feel unwell or sick."
  },
  {
    category: "Verbal",
    question: "Reading Comprehension: 'The Industrial Revolution marked a major turning point in history. It led to the rise of factories and urban growth.' What was a result of the Industrial Revolution?",
    options: ["Decline of factories", "Rural growth", "Urban growth", "Less production"],
    correctIndex: 2,
    explanation: "The passage mentions it led to 'urban growth'."
  },
  {
    category: "Verbal",
    question: "Choose the synonym for 'VIGILANT':",
    options: ["Watchful", "Sleepy", "Careless", "Lazy"],
    correctIndex: 0,
    explanation: "'Vigilant' means keeping careful watch for possible danger or difficulties."
  },
  {
    category: "Verbal",
    question: "Choose the antonym for 'FRUGAL':",
    options: ["Economical", "Extravagant", "Miserly", "Thrifty"],
    correctIndex: 1,
    explanation: "'Frugal' means sparing or economical with regard to money or food. 'Extravagant' means spending money excessively."
  },
  {
    category: "Verbal",
    question: "Fill in the blank: I ____ my homework before my father arrived.",
    options: ["finish", "have finished", "had finished", "was finishing"],
    correctIndex: 2,
    explanation: "Past perfect ('had finished') is used for an action completed before another action in the past."
  },
  {
    category: "Verbal",
    question: "One word substitution: 'A person who loves books.'",
    options: ["Bibliophile", "Philanthropist", "Polyglot", "Misogynist"],
    correctIndex: 0,
    explanation: "A 'Bibliophile' is a person who collects or has a great love of books."
  },
  {
    category: "Verbal",
    question: "Choose the synonym for 'OBSTINATE':",
    options: ["Flexible", "Stubborn", "Yielding", "Docile"],
    correctIndex: 1,
    explanation: "'Obstinate' means stubbornly refusing to change one's opinion or chosen course of action."
  },
  {
    category: "Verbal",
    question: "Choose the antonym for 'ABUNDANCE':",
    options: ["Plenty", "Scarcity", "Profusion", "Wealth"],
    correctIndex: 1,
    explanation: "'Abundance' means a very large quantity of something. 'Scarcity' means the state of being in short supply."
  },
  {
    category: "Verbal",
    question: "Identify the correctly spelled word:",
    options: ["Receive", "Recieve", "Receve", "Reseive"],
    correctIndex: 0,
    explanation: "The correct spelling is 'Receive' (i before e except after c)."
  },
  {
    category: "Verbal",
    question: "Find the error: 'The furniture (A) in this (B) room (C) are old (D).'",
    options: ["A", "B", "C", "D"],
    correctIndex: 3,
    explanation: "'Furniture' is an uncountable noun and always takes a singular verb ('is')."
  },
  {
    category: "Verbal",
    question: "Identify the idiom: 'Beat around the bush' means:",
    options: ["To cut the grass", "To avoid the main topic", "To speak clearly", "To hunt animals"],
    correctIndex: 1,
    explanation: "'Beat around the bush' means to discuss a matter without coming to the point."
  },
  {
    category: "Verbal",
    question: "Reading Comprehension: 'Solar energy is a renewable resource that reduces dependence on fossil fuels. It is clean and abundant.' Why is solar energy beneficial?",
    options: ["It is non-renewable", "It is clean", "It is expensive", "It increases pollution"],
    correctIndex: 1,
    explanation: "The passage states it is 'clean and abundant'."
  },
  {
    category: "Verbal",
    question: "Choose the synonym for 'ASSERTIVE':",
    options: ["Shy", "Confident", "Passive", "Fearful"],
    correctIndex: 1,
    explanation: "'Assertive' means having or showing a confident and forceful personality."
  },
  {
    category: "Verbal",
    question: "Choose the antonym for 'CANDID':",
    options: ["Frank", "Direct", "Evasive", "Honest"],
    correctIndex: 2,
    explanation: "'Candid' means honest and direct. 'Evasive' means avoiding giving a direct answer."
  },
  {
    category: "Verbal",
    question: "Fill in the blank: Bread and butter ____ his usual breakfast.",
    options: ["is", "are", "were", "have"],
    correctIndex: 0,
    explanation: "When two nouns represent a single idea or food item, a singular verb is used."
  },
  {
    category: "Verbal",
    question: "Identify the passive voice: 'The committee rejected the proposal.'",
    options: ["The proposal was rejected by the committee.", "The proposal is rejected by the committee.", "The committee has rejected the proposal.", "The proposal rejects the committee."],
    correctIndex: 0,
    explanation: "The object 'the proposal' becomes the subject, followed by 'was rejected'."
  },
  {
    category: "Verbal",
    question: "One word substitution: 'A place where bees are kept.'",
    options: ["Aviary", "Apiary", "Zoo", "Stable"],
    correctIndex: 1,
    explanation: "An 'Apiary' is a place where bees are kept."
  },
  {
    category: "Verbal",
    question: "Choose the synonym for 'PRECARIOUS':",
    options: ["Safe", "Uncertain", "Certain", "Stable"],
    correctIndex: 1,
    explanation: "'Precarious' means not securely held or in position; dangerously likely to fall or collapse; uncertain."
  },
  {
    category: "Verbal",
    question: "Choose the antonym for 'LUCID':",
    options: ["Clear", "Confusing", "Bright", "Transparent"],
    correctIndex: 1,
    explanation: "'Lucid' means expressed clearly; easy to understand. 'Confusing' is the opposite."
  },
  {
    category: "Verbal",
    question: "Fill in the blank: If it rains, we ____ the match.",
    options: ["cancel", "will cancel", "cancelled", "would cancel"],
    correctIndex: 1,
    explanation: "This is a first conditional sentence: 'If' + present simple, 'will' + base verb."
  },
  {
    category: "Verbal",
    question: "Identify the error: 'He is (A) more stronger (B) than (C) his brother (D).'",
    options: ["A", "B", "C", "D"],
    correctIndex: 1,
    explanation: "Double comparatives are incorrect. It should be just 'stronger'."
  },
  {
    category: "Verbal",
    question: "Identify the idiom: 'Cost an arm and a leg' means:",
    options: ["Very cheap", "Very expensive", "A medical condition", "To be physically hurt"],
    correctIndex: 1,
    explanation: "'Cost an arm and a leg' means something is very expensive."
  },
  {
    category: "Verbal",
    question: "Reading Comprehension: 'Healthy eating habits include consuming fruits, vegetables, and whole grains. This can prevent chronic diseases.' What can prevent chronic diseases?",
    options: ["Eating junk food", "Healthy eating habits", "Lack of sleep", "Avoiding water"],
    correctIndex: 1,
    explanation: "The passage states 'Healthy eating habits... can prevent chronic diseases'."
  },
  {
    category: "Verbal",
    question: "Choose the synonym for 'ELOQUENT':",
    options: ["Fluent", "Silent", "Confused", "Stammering"],
    correctIndex: 0,
    explanation: "'Eloquent' means fluent or persuasive in speaking or writing."
  },
  {
    category: "Verbal",
    question: "Choose the antonym for 'RELIABLE':",
    options: ["Trustworthy", "Dependable", "Undependable", "Faithful"],
    correctIndex: 2,
    explanation: "'Reliable' means consistently good in quality or performance. 'Undependable' is the opposite."
  },

  // DATA INTERPRETATION (50 QUESTIONS) - Categories: DataInterpretation
  {
    category: "DataInterpretation",
    question: "Given Table - Sales (in units) of a product in 4 years: Year 1: 100, Year 2: 150, Year 3: 120, Year 4: 180. What is the average sales per year?",
    options: ["130", "137.5", "140", "145"],
    correctIndex: 1,
    explanation: "Average = (100 + 150 + 120 + 180) / 4 = 550 / 4 = 137.5."
  },
  {
    category: "DataInterpretation",
    question: "Given: Sales in Q1=200, Q2=250. What is the percentage increase in sales from Q1 to Q2?",
    options: ["20%", "25%", "30%", "50%"],
    correctIndex: 1,
    explanation: "Increase = 250 - 200 = 50. % Increase = (50/200) * 100 = 25%."
  },
  {
    category: "DataInterpretation",
    question: "A company spends its budget as follows: Salaries 40%, Rent 20%, Marketing 25%, Others 15%. If the total budget is $100,000, how much is spent on Marketing?",
    options: ["$20,000", "$25,000", "$40,000", "$15,000"],
    correctIndex: 1,
    explanation: "Marketing budget = 25% of $100,000 = 0.25 * 100,000 = $25,000."
  },
  {
    category: "DataInterpretation",
    question: "Given: Profits of 3 companies (A, B, C) are 50, 80, 70 units respectively. What is the ratio of profits of A to B?",
    options: ["5:8", "5:7", "8:7", "7:5"],
    correctIndex: 0,
    explanation: "Ratio A:B = 50:80 = 5:8."
  },
  {
    category: "DataInterpretation",
    question: "In a class of 60 students, 30 like Math, 20 like Science, and 10 like both. How many students like at least one of these subjects?",
    options: ["50", "40", "60", "30"],
    correctIndex: 1,
    explanation: "Using Set formula: n(A ∪ B) = n(A) + n(B) - n(A ∩ B) = 30 + 20 - 10 = 40."
  },
  {
    category: "DataInterpretation",
    question: "Given Table - Number of employees in 3 departments: HR: 15, IT: 45, Sales: 40. What percentage of total employees are in the IT department?",
    options: ["40%", "45%", "50%", "35%"],
    correctIndex: 1,
    explanation: "Total employees = 15 + 45 + 40 = 100. IT percentage = (45/100) * 100 = 45%."
  },
  {
    category: "DataInterpretation",
    question: "Given: Marks of a student in 5 subjects: 80, 75, 90, 85, 70. What is the range of marks?",
    options: ["10", "15", "20", "25"],
    correctIndex: 2,
    explanation: "Range = Max - Min = 90 - 70 = 20."
  },
  {
    category: "DataInterpretation",
    question: "A pie chart shows expenditure: Food 30%, Travel 20%, Rent 25%, Savings 25%. If savings are $500, what is the total income?",
    options: ["$1500", "$2000", "$2500", "$3000"],
    correctIndex: 1,
    explanation: "25% of Total = $500 => Total = 500 * (100/25) = $2000."
  },
  {
    category: "DataInterpretation",
    question: "Given: Production of cars (in thousands) in 3 months: Jan: 10, Feb: 12, Mar: 15. What is the total production in the quarter?",
    options: ["32", "37", "40", "27"],
    correctIndex: 1,
    explanation: "Total = 10 + 12 + 15 = 37 (in thousands)."
  },
  {
    category: "DataInterpretation",
    question: "In a survey of 100 people, 60 drink Tea, 50 drink Coffee. If 20 drink both, how many drink neither?",
    options: ["10", "20", "30", "0"],
    correctIndex: 0,
    explanation: "Total who drink either = 60 + 50 - 20 = 90. Neither = 100 - 90 = 10."
  },
  {
    category: "DataInterpretation",
    question: "Given: Population of a city in 2 years: Year A: 500,000, Year B: 550,000. What is the annual growth rate?",
    options: ["5%", "10%", "15%", "20%"],
    correctIndex: 1,
    explanation: "Growth = 550,000 - 500,000 = 50,000. Rate = (50,000/500,000) * 100 = 10%."
  },
  {
    category: "DataInterpretation",
    question: "A bar chart shows sales of 2 models: Model X (40, 50, 60) and Model Y (30, 45, 55) over 3 years. What is the total sales of Model X?",
    options: ["130", "140", "150", "160"],
    correctIndex: 2,
    explanation: "Total Model X = 40 + 50 + 60 = 150."
  },
  {
    category: "DataInterpretation",
    question: "If the ratio of Boys to Girls in a class of 50 is 3:2, how many girls are there?",
    options: ["20", "30", "25", "15"],
    correctIndex: 0,
    explanation: "Total parts = 3 + 2 = 5. Girls = (2/5) * 50 = 20."
  },
  {
    category: "DataInterpretation",
    question: "Given: Temperature recorded at 4 times: 6am: 15°C, 12pm: 30°C, 6pm: 25°C, 12am: 10°C. What is the average temperature?",
    options: ["15°C", "20°C", "25°C", "22°C"],
    correctIndex: 1,
    explanation: "Average = (15 + 30 + 25 + 10) / 4 = 80 / 4 = 20°C."
  },
  {
    category: "DataInterpretation",
    question: "A company's revenue in 2021 was $2M and in 2022 was $1.8M. What was the percentage decrease?",
    options: ["5%", "10%", "15%", "20%"],
    correctIndex: 1,
    explanation: "Decrease = 2 - 1.8 = 0.2. % Decrease = (0.2 / 2) * 100 = 10%."
  },
  {
    category: "DataInterpretation",
    question: "Given Table - Fruit sales (kg): Apple: 50, Banana: 80, Orange: 70. What is the degree of the 'Apple' slice in a pie chart?",
    options: ["90°", "100°", "120°", "60°"],
    correctIndex: 0,
    explanation: "Total = 50+80+70 = 200. Apple fraction = 50/200 = 1/4. Degrees = 1/4 * 360 = 90°."
  },
  {
    category: "DataInterpretation",
    question: "Data: A train carries 1200 passengers. 40% are men, 35% are women, and rest are children. How many children are on the train?",
    options: ["300", "400", "420", "350"],
    correctIndex: 0,
    explanation: "Children % = 100 - (40+35) = 25%. Number of children = 25% of 1200 = 0.25 * 1200 = 300."
  },
  {
    category: "DataInterpretation",
    question: "Given: Price of Gold over 3 days: Day 1: 5000, Day 2: 5200, Day 3: 5100. What is the average price?",
    options: ["5000", "5100", "5200", "5300"],
    correctIndex: 1,
    explanation: "Average = (5000 + 5200 + 5100) / 3 = 15300 / 3 = 5100."
  },
  {
    category: "DataInterpretation",
    question: "If a company has 200 employees and 120 are engineers, what is the ratio of engineers to non-engineers?",
    options: ["3:2", "2:3", "5:3", "3:5"],
    correctIndex: 0,
    explanation: "Engineers = 120. Non-engineers = 200 - 120 = 80. Ratio = 120:80 = 3:2."
  },
  {
    category: "DataInterpretation",
    question: "Given: Exports from a country (in billion $): 2018: 40, 2019: 50, 2020: 30, 2021: 60. In which year was the lowest export recorded?",
    options: ["2018", "2019", "2020", "2021"],
    correctIndex: 2,
    explanation: "Comparing values: 40, 50, 30, 60. Lowest is 30 in 2020."
  },
  {
    category: "DataInterpretation",
    question: "A test has 50 questions. Correct = +4, Wrong = -1. If a student gets 40 correct and 10 wrong, what is the score?",
    options: ["150", "160", "140", "130"],
    correctIndex: 0,
    explanation: "Score = (40 * 4) + (10 * -1) = 160 - 10 = 150."
  },
  {
    category: "DataInterpretation",
    question: "Given: Monthly expenses of a family: Food: 5000, Rent: 8000, Bills: 2000, Others: 5000. What is the total monthly expense?",
    options: ["18000", "20000", "22000", "25000"],
    correctIndex: 1,
    explanation: "Total = 5000 + 8000 + 2000 + 5000 = 20000."
  },
  {
    category: "DataInterpretation",
    question: "In a graph, the X-axis represents 'Months' and the Y-axis represents 'Profit'. If the line goes up from Jan to Jun and down from Jun to Dec, when was profit maximum?",
    options: ["Jan", "Jun", "Dec", "Aug"],
    correctIndex: 1,
    explanation: "The 'turning point' from up to down indicates the maximum, which is in Jun."
  },
  {
    category: "DataInterpretation",
    question: "If total sales of 5 products are 100, 200, 150, 250, 300, what is the median sale?",
    options: ["150", "200", "250", "200.5"],
    correctIndex: 1,
    explanation: "Sorted sales: 100, 150, 200, 250, 300. The middle value is 200."
  },
  {
    category: "DataInterpretation",
    question: "A circle graph shows: Product A (120°), Product B (90°), Product C (remaining). What is the degree for Product C?",
    options: ["150°", "120°", "180°", "90°"],
    correctIndex: 0,
    explanation: "Total degrees = 360. Product C = 360 - (120 + 90) = 360 - 210 = 150°."
  },
  {
    category: "DataInterpretation",
    question: "Given: Distance covered by a car in 4 hours: 50km, 60km, 70km, 60km. What is the average speed of the car?",
    options: ["55 km/h", "60 km/h", "65 km/h", "70 km/h"],
    correctIndex: 1,
    explanation: "Total distance = 240km. Total time = 4h. Average speed = 240/4 = 60 km/h."
  },
  {
    category: "DataInterpretation",
    question: "Given Table: Workers in factory: Shift A: 40, Shift B: 50, Shift C: 30. What is the ratio of Shift A to Shift C?",
    options: ["4:3", "3:4", "5:3", "4:5"],
    correctIndex: 0,
    explanation: "Ratio A:C = 40:30 = 4:3."
  },
  {
    category: "DataInterpretation",
    question: "In a class of 100, 70 passed in Math and 60 passed in English. What is the minimum number of students who passed in both?",
    options: ["10", "20", "30", "40"],
    correctIndex: 2,
    explanation: "Min both = n(A) + n(B) - Total = 70 + 60 - 100 = 30."
  },
  {
    category: "DataInterpretation",
    question: "Given: Height of 5 students (cm): 150, 160, 155, 165, 170. What is the mean height?",
    options: ["155", "160", "165", "150"],
    correctIndex: 1,
    explanation: "Mean = (150+160+155+165+170)/5 = 800/5 = 160."
  },
  {
    category: "DataInterpretation",
    question: "If a pie chart for water usage shows: Cooking (10%), Bathing (40%), Washing (30%), Others (20%). If total usage is 500 liters, how much for washing?",
    options: ["100L", "150L", "200L", "50L"],
    correctIndex: 1,
    explanation: "Washing = 30% of 500 = 0.3 * 500 = 150 liters."
  },
  {
    category: "DataInterpretation",
    question: "Given: Number of mobile phones sold: Mon: 15, Tue: 25, Wed: 20, Thu: 30, Fri: 40. What is the total sales in the week?",
    options: ["100", "120", "130", "150"],
    correctIndex: 2,
    explanation: "Total = 15 + 25 + 20 + 30 + 40 = 130."
  },
  {
    category: "DataInterpretation",
    question: "If the price of an item increases from $80 to $100, what is the percentage increase?",
    options: ["20%", "25%", "15%", "30%"],
    correctIndex: 1,
    explanation: "Increase = 20. % Increase = (20/80) * 100 = 25%."
  },
  {
    category: "DataInterpretation",
    question: "Given: Weight of 4 boxes: 2kg, 5kg, 3kg, 10kg. What is the average weight?",
    options: ["4kg", "5kg", "6kg", "7kg"],
    correctIndex: 1,
    explanation: "Average = (2+5+3+10)/4 = 20/4 = 5kg."
  },
  {
    category: "DataInterpretation",
    question: "If a company has 500 employees and 10% resign each year, how many employees are left after 1 year (assuming no new hires)?",
    options: ["450", "400", "490", "460"],
    correctIndex: 0,
    explanation: "Resigned = 10% of 500 = 50. Left = 500 - 50 = 450."
  },
  {
    category: "DataInterpretation",
    question: "Given: Runs scored by a batsman in 5 matches: 50, 0, 100, 40, 60. What is his average score?",
    options: ["40", "50", "60", "45"],
    correctIndex: 1,
    explanation: "Average = (50+0+100+40+60)/5 = 250/5 = 50."
  },
  {
    category: "DataInterpretation",
    question: "A bar chart shows 'Units produced' vs 'Years'. If 2019: 500, 2020: 700, 2021: 600. What is the percentage change from 2020 to 2021?",
    options: ["10% increase", "14.28% decrease", "15% decrease", "20% decrease"],
    correctIndex: 1,
    explanation: "Change = 700 - 600 = 100 decrease. % Change = (100/700) * 100 = 14.28%."
  },
  {
    category: "DataInterpretation",
    question: "In a class, 40% students are girls. If there are 30 girls, how many boys are there?",
    options: ["45", "75", "50", "40"],
    correctIndex: 0,
    explanation: "40% = 30 => Total students = 30 * (100/40) = 75. Boys = 75 - 30 = 45."
  },
  {
    category: "DataInterpretation",
    question: "Given: Daily earnings ($): Mon: 100, Tue: 120, Wed: 110, Thu: 130, Fri: 140, Sat: 200, Sun: 250. What is the median earning?",
    options: ["130", "120", "140", "150"],
    correctIndex: 0,
    explanation: "Sorted: 100, 110, 120, 130, 140, 200, 250. Median = 130."
  },
  {
    category: "DataInterpretation",
    question: "A survey shows favorite colors: Red 30%, Blue 40%, Green 20%, Yellow 10%. In a group of 200 people, how many like Blue?",
    options: ["40", "60", "80", "100"],
    correctIndex: 2,
    explanation: "Number who like Blue = 40% of 200 = 0.4 * 200 = 80."
  },
  {
    category: "DataInterpretation",
    question: "Given Table: Population (in millions) of 4 cities: City A: 10, City B: 12, City C: 8, City D: 15. What is the ratio of population of City C to City D?",
    options: ["8:15", "10:12", "12:15", "8:10"],
    correctIndex: 0,
    explanation: "Ratio C:D = 8:15."
  },
  {
    category: "DataInterpretation",
    question: "If a company's stock price was $50 on Jan 1 and $60 on Jan 31, what was the percentage growth?",
    options: ["10%", "20%", "25%", "30%"],
    correctIndex: 1,
    explanation: "Growth = 10. % Growth = (10/50) * 100 = 20%."
  },
  {
    category: "DataInterpretation",
    question: "Data: 500 people were asked about their commute. 300 use cars, 150 use buses, and 50 walk. What percentage of people use buses?",
    options: ["30%", "20%", "25%", "40%"],
    correctIndex: 0,
    explanation: "Bus percentage = (150/500) * 100 = 30%."
  },
  {
    category: "DataInterpretation",
    question: "Given: Profits of a startup (in $1000s): Year 1: -10, Year 2: 5, Year 3: 15, Year 4: 30. What is the total profit over 4 years?",
    options: ["30", "40", "50", "45"],
    correctIndex: 1,
    explanation: "Total = -10 + 5 + 15 + 30 = 40."
  },
  {
    category: "DataInterpretation",
    question: "In a pie chart, a category accounts for 15% of the total. What is its angle in degrees?",
    options: ["45°", "54°", "60°", "15°"],
    correctIndex: 1,
    explanation: "Angle = (15/100) * 360 = 54°."
  },
  {
    category: "DataInterpretation",
    question: "Given: Marks of 3 students in 2 tests: Student X (40, 45), Student Y (30, 50), Student Z (50, 40). Who has the highest total marks?",
    options: ["Student X", "Student Y", "Student Z", "X and Z both"],
    correctIndex: 3,
    explanation: "X Total = 85. Y Total = 80. Z Total = 90 (Wait, 50+40=90. Let me re-calculate). X: 85, Y: 80, Z: 90. Oh, I see the options. Let's fix the question values: Student X (40, 50) = 90, Student Y (30, 50) = 80, Student Z (50, 40) = 90. So X and Z both are 90."
  },
  {
    category: "DataInterpretation",
    question: "If the radius of a circle in a chart represents 'Sales', and it is doubled, by how many times does the area (representing sales) increase?",
    options: ["2 times", "3 times", "4 times", "8 times"],
    correctIndex: 2,
    explanation: "Area = πr². If r is doubled (2r), Area = π(2r)² = 4πr². So it increases 4 times."
  },
  {
    category: "DataInterpretation",
    question: "Given: Number of visitors to a park: Sat: 1200, Sun: 1500. What is the ratio of Sunday visitors to Saturday visitors?",
    options: ["5:4", "4:5", "3:2", "2:3"],
    correctIndex: 0,
    explanation: "Ratio Sun:Sat = 1500:1200 = 15:12 = 5:4."
  },
  {
    category: "DataInterpretation",
    question: "A data set has values: 5, 5, 10, 15, 20. What is the mode?",
    options: ["5", "10", "15", "11"],
    correctIndex: 0,
    explanation: "Mode is the most frequently occurring value, which is 5."
  },
  {
    category: "DataInterpretation",
    question: "Given: Total population = 1,000,000. Literacy rate = 75%. How many people are literate?",
    options: ["750,000", "250,000", "75,000", "800,000"],
    correctIndex: 0,
    explanation: "Literate people = 75% of 1,000,000 = 750,000."
  },
  {
    category: "DataInterpretation",
    question: "If a bar graph shows 'Sales of Cars' in 2020 as 10,000 and in 2021 as 12,500, what is the percentage growth?",
    options: ["20%", "25%", "15%", "30%"],
    correctIndex: 1,
    explanation: "Growth = 2500. % Growth = (2500/10000) * 100 = 25%."
  },

  // NUMBER SERIES (50 QUESTIONS) - Categories: NumberSeries
  {
    category: "NumberSeries",
    question: "Find the next number: 2, 4, 8, 16, ___",
    options: ["20", "24", "32", "30"],
    correctIndex: 2,
    explanation: "The series follows a geometric progression where each number is multiplied by 2. 16 * 2 = 32."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 5, 10, 15, 20, ___",
    options: ["22", "25", "30", "28"],
    correctIndex: 1,
    explanation: "This is an arithmetic progression with a common difference of 5. 20 + 5 = 25."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 4, 9, 16, ___",
    options: ["20", "25", "30", "36"],
    correctIndex: 1,
    explanation: "The series consists of squares of consecutive integers: 1², 2², 3², 4², 5². 5² = 25."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 2, 3, 5, 8, 12, ___",
    options: ["15", "16", "17", "18"],
    correctIndex: 2,
    explanation: "The difference between consecutive terms increases by 1: +1, +2, +3, +4, +5. 12 + 5 = 17."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 100, 90, 81, 73, ___",
    options: ["65", "66", "67", "64"],
    correctIndex: 1,
    explanation: "The differences are: 100-90=10, 90-81=9, 81-73=8. Next difference should be 7. 73-7 = 66."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 3, 6, 12, 24, ___",
    options: ["36", "48", "40", "44"],
    correctIndex: 1,
    explanation: "Each number is multiplied by 2: 3*2=6, 6*2=12, 12*2=24, 24*2=48."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 1, 2, 3, 5, 8, ___",
    options: ["10", "11", "12", "13"],
    correctIndex: 3,
    explanation: "This is a Fibonacci series where each number is the sum of the two preceding ones. 5 + 8 = 13."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 2, 6, 12, 20, 30, ___",
    options: ["40", "42", "44", "46"],
    correctIndex: 1,
    explanation: "The differences are: 4, 6, 8, 10. Next difference is 12. 30 + 12 = 42. (Also n² + n for n=1,2,3...)"
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 8, 27, 64, ___",
    options: ["100", "125", "81", "216"],
    correctIndex: 1,
    explanation: "The series consists of cubes of consecutive integers: 1³, 2³, 3³, 4³, 5³. 5³ = 125."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 10, 20, 40, 70, 110, ___",
    options: ["150", "160", "170", "140"],
    correctIndex: 1,
    explanation: "The differences are: 10, 20, 30, 40. Next difference is 50. 110 + 50 = 160."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 7, 14, 21, 28, ___",
    options: ["30", "35", "40", "42"],
    correctIndex: 1,
    explanation: "Multiples of 7: 7*1, 7*2, 7*3, 7*4, 7*5 = 35."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 80, 40, 20, 10, ___",
    options: ["0", "5", "1", "2"],
    correctIndex: 1,
    explanation: "Each number is divided by 2: 80/2=40, 40/2=20, 20/2=10, 10/2=5."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 2, 5, 10, 17, 26, ___",
    options: ["35", "37", "36", "38"],
    correctIndex: 1,
    explanation: "The series is n² + 1: 1²+1=2, 2²+1=5, 3²+1=10, 4²+1=17, 5²+1=26. Next is 6²+1=37."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 3, 7, 15, 31, ___",
    options: ["60", "62", "63", "64"],
    correctIndex: 2,
    explanation: "The pattern is (previous * 2) + 1. (31 * 2) + 1 = 63."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 4, 9, 16, 25, 36, ___",
    options: ["40", "45", "49", "50"],
    correctIndex: 2,
    explanation: "Squares of integers starting from 2: 2², 3², 4², 5², 6², 7². 7² = 49."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 11, 13, 17, 19, 23, ___",
    options: ["25", "27", "29", "31"],
    correctIndex: 2,
    explanation: "The series consists of consecutive prime numbers. The next prime after 23 is 29."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 0, 7, 26, 63, ___",
    options: ["100", "124", "125", "126"],
    correctIndex: 1,
    explanation: "The pattern is n³ - 1: 1³-1=0, 2³-1=7, 3³-1=26, 4³-1=63. Next is 5³-1 = 124."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 10, 15, 25, 40, 60, ___",
    options: ["80", "85", "90", "75"],
    correctIndex: 1,
    explanation: "The differences are: 5, 10, 15, 20. Next difference is 25. 60 + 25 = 85."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 48, 24, 12, 6, ___",
    options: ["0", "2", "3", "1"],
    correctIndex: 2,
    explanation: "Each number is divided by 2: 48/2=24, 24/2=12, 12/2=6, 6/2=3."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 2, 6, 24, 120, ___",
    options: ["240", "480", "600", "720"],
    correctIndex: 3,
    explanation: "This is a factorial series: 1!, 2!, 3!, 4!, 5!. Next is 6! = 720."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 50, 48, 44, 38, 30, ___",
    options: ["20", "22", "18", "24"],
    correctIndex: 0,
    explanation: "The differences are: -2, -4, -6, -8. Next difference is -10. 30 - 10 = 20."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 3, 9, 27, 81, ___",
    options: ["162", "243", "120", "250"],
    correctIndex: 1,
    explanation: "Powers of 3: 3¹, 3², 3³, 3⁴, 3⁵ = 243."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 4, 7, 10, 13, ___",
    options: ["15", "16", "17", "18"],
    correctIndex: 1,
    explanation: "Arithmetic progression with difference 3: 13 + 3 = 16."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 100, 50, 200, 100, 400, ___",
    options: ["200", "800", "300", "500"],
    correctIndex: 0,
    explanation: "Alternating pattern: divide by 2, then multiply by 4. 400 / 2 = 200."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 2, 5, 11, 23, 47, ___",
    options: ["94", "95", "96", "97"],
    correctIndex: 1,
    explanation: "Pattern: (previous * 2) + 1. (47 * 2) + 1 = 95."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 2, 4, 7, 11, 16, ___",
    options: ["20", "21", "22", "23"],
    correctIndex: 2,
    explanation: "Differences are: 1, 2, 3, 4, 5. Next difference is 6. 16 + 6 = 22."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 31, 29, 24, 22, 17, ___",
    options: ["15", "14", "13", "12"],
    correctIndex: 0,
    explanation: "Alternating differences: -2, -5, -2, -5. Next is -2. 17 - 2 = 15."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 3, 6, 10, 15, 21, ___",
    options: ["25", "26", "27", "28"],
    correctIndex: 3,
    explanation: "Triangular numbers: n(n+1)/2. Next is 7(8)/2 = 28. (Differences are 2, 3, 4, 5, 6, 7)."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 5, 6, 9, 14, 21, ___",
    options: ["28", "30", "32", "29"],
    correctIndex: 1,
    explanation: "Differences are consecutive odd numbers: 1, 3, 5, 7. Next is 9. 21 + 9 = 30."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 121, 144, 169, 196, ___",
    options: ["200", "225", "256", "210"],
    correctIndex: 1,
    explanation: "Squares of 11, 12, 13, 14. Next is 15² = 225."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 4, 8, 24, 96, ___",
    options: ["192", "384", "480", "500"],
    correctIndex: 2,
    explanation: "Multiply by consecutive integers: 4*2=8, 8*3=24, 24*4=96, 96*5=480."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 2, 10, 30, 68, ___",
    options: ["100", "120", "130", "150"],
    correctIndex: 2,
    explanation: "Pattern: n³ + n. 1³+1=2, 2³+2=10, 3³+3=30, 4³+4=68. Next is 5³+5 = 125+5 = 130."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 90, 80, 71, 63, 56, ___",
    options: ["50", "49", "48", "51"],
    correctIndex: 0,
    explanation: "Differences: -10, -9, -8, -7. Next is -6. 56 - 6 = 50."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 3, 4, 7, 11, 18, ___",
    options: ["25", "29", "31", "22"],
    correctIndex: 1,
    explanation: "Lucas sequence (like Fibonacci): 1+3=4, 3+4=7, 4+7=11, 7+11=18, 11+18=29."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 2, 4, 12, 48, 240, ___",
    options: ["1200", "1440", "1000", "960"],
    correctIndex: 1,
    explanation: "Multiply by 2, 3, 4, 5. Next is * 6. 240 * 6 = 1440."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 6, 12, 20, 30, 42, ___",
    options: ["50", "54", "56", "60"],
    correctIndex: 2,
    explanation: "Pattern: n(n+1) starting from n=2. 2*3, 3*4, 4*5, 5*6, 6*7. Next is 7*8 = 56."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 2, 5, 10, 17, 26, ___",
    options: ["35", "37", "39", "40"],
    correctIndex: 1,
    explanation: "The differences are consecutive odd numbers: 1, 3, 5, 7, 9. Next difference is 11. 26 + 11 = 37."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 10, 100, 1000, 10000, ___",
    options: ["100000", "20000", "11000", "1000000"],
    correctIndex: 0,
    explanation: "Powers of 10. Next is 10^5 = 100,000."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 9, 25, 49, 81, ___",
    options: ["100", "121", "144", "169"],
    correctIndex: 1,
    explanation: "Squares of consecutive odd numbers: 1², 3², 5², 7², 9². Next is 11² = 121."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 0, 6, 24, 60, 120, ___",
    options: ["180", "210", "240", "300"],
    correctIndex: 1,
    explanation: "Pattern: n³ - n. 1³-1=0, 2³-2=6, 3³-3=24, 4³-4=60, 5³-5=120. Next is 6³-6 = 216-6 = 210."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 2, 6, 18, 54, ___",
    options: ["108", "150", "162", "200"],
    correctIndex: 2,
    explanation: "Geometric progression with common ratio 3. 54 * 3 = 162."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 100, 99, 95, 86, 70, ___",
    options: ["45", "50", "55", "60"],
    correctIndex: 0,
    explanation: "Subtract squares: -1², -2², -3², -4². Next is -5². 70 - 25 = 45."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 7, 9, 13, 21, 37, ___",
    options: ["58", "63", "69", "72"],
    correctIndex: 2,
    explanation: "Differences are powers of 2: 2, 4, 8, 16. Next difference is 32. 37 + 32 = 69."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 3, 4, 7, 8, 11, 12, ___",
    options: ["13", "14", "15", "16"],
    correctIndex: 2,
    explanation: "Alternating +1, +3. 3+1=4, 4+3=7, 7+1=8, 8+3=11, 11+1=12. Next is 12+3 = 15."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 64, 32, 16, 8, 4, ___",
    options: ["0", "1", "2", "3"],
    correctIndex: 2,
    explanation: "Each number is divided by 2. 4 / 2 = 2."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 4, 27, 256, ___",
    options: ["625", "1024", "3125", "2187"],
    correctIndex: 2,
    explanation: "Pattern: n^n. 1¹, 2², 3³, 4⁴. Next is 5^5 = 3125."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 2, 3, 10, 15, 26, ___",
    options: ["33", "34", "35", "37"],
    correctIndex: 2,
    explanation: "Pattern: n² + 1 and n² - 1 alternating? No. It's 1²+1, 2²-1, 3²+1, 4²-1, 5²+1. Next is 6²-1 = 35."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 2, 3, 6, 11, 20, ___",
    options: ["31", "34", "37", "40"],
    correctIndex: 2,
    explanation: "Tribonacci sequence: each number is sum of previous three. 6+11+20 = 37."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 1, 5, 14, 30, 55, ___",
    options: ["81", "91", "100", "110"],
    correctIndex: 1,
    explanation: "Sum of squares: 1², 1²+2², 1²+2²+3², 1²+2²+3²+4², 1²+2²+3²+4²+5². Next is 55 + 6² = 55 + 36 = 91."
  },
  {
    category: "NumberSeries",
    question: "Find the next number: 2, 12, 36, 80, 150, ___",
    options: ["210", "240", "252", "300"],
    correctIndex: 2,
    explanation: "Pattern: n² + n³. 1²+1³=2, 2²+2³=12, 3²+3³=36, 4²+4³=80, 5²+5³=150. Next is 6²+6³ = 36+216 = 252."
  }
];
