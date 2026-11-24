// src/lib/quiz/question-bank.ts
//
// To add questions, append a row to EN_ROWS or HA_ROWS:
//   [question, [4 options], indexOfCorrectOption, difficulty, english explanation, hausa explanation]
// IDs are generated, and options are shuffled on every test, so the position
// of the correct answer in a row does not matter.

export type Subject = "english" | "hausa";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: { en: string; ha: string };
  difficulty: Difficulty;
}

type Row = [string, string[], number, Difficulty, string, string];

const build = (rows: Row[], startId: number): Question[] =>
  rows.map(([question, options, correctIndex, difficulty, en, ha], i) => ({
    id: startId + i,
    question,
    options,
    correctIndex,
    difficulty,
    explanation: { en, ha },
  }));

// ─── English test (questions in English, for Hausa speakers) ─────────────────
const EN_ROWS: Row[] = [
  // Beginner
  ["Choose the correct sentence:", ["She don't like tea.", "She doesn't likes tea.", "She doesn't like tea.", "She not like tea."], 2, "beginner", "We use 'doesn't' + the base verb (like) with she, he and it.", "Muna amfani da 'doesn't' tare da 'like' idan muna magana kan She, He ko It."],
  ["What is the past tense of 'go'?", ["Goed", "Gone", "Went", "Going"], 2, "beginner", "'Go' is irregular. Its past tense is 'went'.", "'Go' ba ya bin ƙa'ida; a baya yana zama 'went'."],
  ["Fill in the blank: 'I ___ a student.'", ["am", "is", "are", "be"], 0, "beginner", "We use 'am' with 'I'.", "Muna amfani da 'am' tare da 'I'."],
  ["Fill in the blank: 'They ___ playing football.'", ["is", "are", "am", "be"], 1, "beginner", "'They' takes 'are'.", "'They' yana tare da 'are'."],
  ["What is the plural of 'child'?", ["Childs", "Childrens", "Children", "Childes"], 2, "beginner", "'Child' has an irregular plural: 'children'.", "Jam'in 'child' shi ne 'children', ba a ƙara 's' ba."],
  ["Which word is the opposite of 'hot'?", ["Warm", "Cold", "Wet", "Dry"], 1, "beginner", "'Cold' is the opposite of 'hot'.", "'Cold' shi ne akasin 'hot'."],
  ["Fill in the blank: 'He ___ to school every day.'", ["go", "goes", "going", "gone"], 1, "beginner", "With he, she and it in the present simple, add -s or -es: 'goes'.", "Da He, She, It a present simple, ana ƙara -s ko -es: 'goes'."],
  ["Fill in the blank: 'She has ___ apple.'", ["a", "an", "the", "some"], 1, "beginner", "Use 'an' before a vowel sound.", "Ana amfani da 'an' kafin wasali (a, e, i, o, u)."],
  ["Fill in the blank: 'There ___ two books on the table.'", ["is", "are", "am", "be"], 1, "beginner", "'Two books' is plural, so we use 'are'.", "'Two books' jam'i ne, don haka 'are'."],
  ["Fill in the blank: 'I live ___ Kano.'", ["in", "on", "at", "to"], 0, "beginner", "We use 'in' for cities and countries.", "Muna amfani da 'in' ga birane da ƙasashe."],
  ["Which sentence is correct?", ["What is your name?", "What are your name?", "What do your name?", "What am your name?"], 0, "beginner", "'Name' is singular, so we say 'What is your name?'", "'Name' ɗaya ne, don haka 'What is your name?'"],
  ["What is the plural of 'man'?", ["Mans", "Men", "Manes", "Mens"], 1, "beginner", "'Man' becomes 'men'.", "'Man' yana zama 'men'."],
  ["Fill in the blank: 'I ___ breakfast every morning.'", ["eat", "eats", "eating", "ate"], 0, "beginner", "With 'I' in the present simple we use the base verb: 'eat'.", "Da 'I' a present simple muna amfani da 'eat' ba tare da ƙari ba."],
  ["What is the past tense of 'eat'?", ["Eated", "Eaten", "Ate", "Eating"], 2, "beginner", "'Eat' is irregular: eat, ate, eaten.", "'Eat' ba ya bin ƙa'ida: eat, ate, eaten."],
  ["Fill in the blank: 'This is my sister. ___ name is Aisha.'", ["His", "Her", "Their", "My"], 1, "beginner", "'Her' refers to a woman or girl.", "'Her' yana nufin mace."],
  ["Fill in the blank: 'How many ___ do you have?'", ["book", "books", "a book", "booking"], 1, "beginner", "After 'how many' we use a plural noun.", "Bayan 'how many' muna amfani da jam'i."],
  ["Fill in the blank: 'We ___ happy today.'", ["is", "am", "are", "be"], 2, "beginner", "'We' takes 'are'.", "'We' yana tare da 'are'."],
  ["Which word is the opposite of 'big'?", ["Large", "Small", "Tall", "Long"], 1, "beginner", "'Small' is the opposite of 'big'.", "'Small' shi ne akasin 'big'."],
  ["Fill in the blank: 'My mother ___ cooking now.'", ["is", "are", "am", "do"], 0, "beginner", "For an action happening now we use 'is' + verb-ing.", "Don aikin da ake yi yanzu muna amfani da 'is' + verb-ing."],
  ["Fill in the blank: 'Monday comes ___ Tuesday.'", ["before", "after", "on", "in"], 0, "beginner", "Monday comes before Tuesday.", "Litinin tana zuwa kafin Talata ('before')."],

  // Intermediate
  ["Fill in the blank: 'If I ___ rich, I would build a school.'", ["am", "was", "were", "been"], 2, "intermediate", "In hypothetical (second conditional) sentences we use 'were' for all subjects.", "A jumlar tunani ko kaddara (second conditional) muna amfani da 'were' ga kowa."],
  ["Which word is a synonym of 'help'?", ["Hinder", "Assist", "Ignore", "Delay"], 1, "intermediate", "'Assist' means to give help.", "'Assist' yana nufin taimako kamar 'help'."],
  ["Choose the correct preposition: 'She is good ___ English.'", ["in", "at", "on", "with"], 1, "intermediate", "We say 'good at' a subject or skill.", "Muna cewa 'good at' ga fanni ko ƙwarewa."],
  ["Fill in the blank: 'She is ___ than her brother.'", ["tall", "taller", "tallest", "more tall"], 1, "intermediate", "Short adjectives add -er to compare two people: 'taller'.", "Gajerun siffofi suna ɗaukar -er idan ana kwatanta mutum biyu: 'taller'."],
  ["Fill in the blank: 'I have lived here ___ 2015.'", ["since", "for", "from", "at"], 0, "intermediate", "'Since' goes with a point in time (2015).", "'Since' yana tare da takamaiman lokaci (2015)."],
  ["Fill in the blank: 'He has been waiting ___ two hours.'", ["since", "for", "from", "during"], 1, "intermediate", "'For' goes with a length of time.", "'For' yana tare da tsawon lokaci."],
  ["Choose the correct sentence:", ["The book reads by millions.", "The book is read by millions.", "The book is reading by millions.", "The book read by millions."], 1, "intermediate", "The passive voice is 'is/are' + past participle.", "Passive voice shi ne 'is/are' + past participle."],
  ["Fill in the blank: 'If it rains, we ___ at home.'", ["stay", "will stay", "would stay", "stayed"], 1, "intermediate", "First conditional: if + present, will + verb.", "First conditional: if + present, will + verb."],
  ["Fill in the blank: 'I'm looking forward ___ you.'", ["to see", "to seeing", "see", "seeing"], 1, "intermediate", "'Look forward to' is followed by verb-ing.", "'Look forward to' ana bin sa da verb-ing."],
  ["Choose the correct sentence:", ["She asked me where was I going.", "She asked me where I was going.", "She asked me where did I go.", "She asked me where I going."], 1, "intermediate", "In reported questions the word order is normal: subject + verb.", "A tambayar da aka ruwaito tsarin kalmomi na al'ada ne: subject + verb."],
  ["Fill in the blank: 'Neither of the boys ___ here.'", ["is", "are", "were", "have"], 0, "intermediate", "In careful English, 'neither of' takes a singular verb.", "A Turanci na ƙa'ida, 'neither of' yana ɗaukar kalmar aiki ta mufuradi."],
  ["Fill in the blank: 'I didn't see ___ at the party.'", ["nobody", "anybody", "somebody", "none"], 1, "intermediate", "After a negative verb we use 'anybody', not 'nobody'.", "Bayan kalmar aiki ta korewa muna amfani da 'anybody', ba 'nobody' ba."],
  ["Which word is the opposite of 'generous'?", ["Kind", "Selfish", "Rich", "Honest"], 1, "intermediate", "'Selfish' is the opposite of 'generous'.", "'Selfish' shi ne akasin 'generous'."],
  ["Fill in the blank: 'This is the ___ film I have ever seen.'", ["better", "best", "good", "well"], 1, "intermediate", "The superlative of 'good' is 'best'.", "Superlative na 'good' shi ne 'best'."],
  ["Fill in the blank: 'She suggested ___ early.'", ["to leave", "leaving", "leave", "left"], 1, "intermediate", "'Suggest' is followed by verb-ing.", "'Suggest' ana bin sa da verb-ing."],
  ["Fill in the blank: 'I wish I ___ more time.'", ["have", "had", "has", "will have"], 1, "intermediate", "'Wish' + past tense expresses a present regret.", "'Wish' + past tense yana nuna nadama kan abin da ke faruwa yanzu."],
  ["Which word is a noun?", ["Happiness", "Quickly", "Beautiful", "Run"], 0, "intermediate", "'Happiness' names a feeling, so it is a noun.", "'Happiness' sunan ji ne, don haka noun ne."],
  ["Fill in the blank: 'The match was cancelled ___ the rain.'", ["because", "because of", "although", "so"], 1, "intermediate", "'Because of' is followed by a noun.", "'Because of' ana bin sa da suna (noun)."],
  ["Fill in the blank: 'He speaks English ___.'", ["fluent", "fluently", "fluency", "fluenting"], 1, "intermediate", "We need an adverb to describe the verb: 'fluently'.", "Muna buƙatar adverb don bayyana kalmar aiki: 'fluently'."],
  ["Fill in the blank: 'By the time we arrived, the film ___.'", ["has started", "had started", "starts", "was start"], 1, "intermediate", "Past perfect shows an action finished before another past action.", "Past perfect yana nuna aikin da ya ƙare kafin wani aikin baya."],

  // Advanced
  ["Fill in the blank: 'Had I known, I ___ come.'", ["would have", "will have", "would", "had"], 0, "advanced", "Third conditional (inverted): had + subject, would have + past participle.", "Third conditional: had + subject, would have + past participle."],
  ["Choose the correct sentence:", ["Not only he was late, but he also forgot his books.", "Not only was he late, but he also forgot his books.", "Not only he is late, but he forgot his books.", "Not only was he late, but also forgot his books."], 1, "advanced", "After 'Not only' at the start, we invert the subject and auxiliary: 'was he'.", "Bayan 'Not only' a farko, ana juya tsari: 'was he'."],
  ["Fill in the blank: 'She insisted that he ___ on time.'", ["is", "be", "was", "will be"], 1, "advanced", "After 'insist that', formal English uses the base form (subjunctive): 'be'.", "Bayan 'insist that' ana amfani da base form (subjunctive): 'be'."],
  ["What does 'ubiquitous' mean?", ["Rare", "Found everywhere", "Dangerous", "Very old"], 1, "advanced", "'Ubiquitous' means present everywhere.", "'Ubiquitous' yana nufin abin da ke ko'ina."],
  ["What does 'ephemeral' mean?", ["Lasting a very short time", "Very important", "Hard to understand", "Extremely large"], 0, "advanced", "'Ephemeral' describes something that lasts only a short time.", "'Ephemeral' abu ne da ke ɗaukar ɗan lokaci kaɗan."],
  ["What does the idiom 'break the ice' mean?", ["Break something cold", "Start a conversation in a tense or new situation", "End a friendship", "Be very angry"], 1, "advanced", "It means to ease tension and start talking.", "Yana nufin fara magana don kawar da jin kunya ko tsoro."],
  ["What does 'a blessing in disguise' mean?", ["A secret gift", "Something good that seemed bad at first", "A lucky guess", "A hidden problem"], 1, "advanced", "It is a good thing that first looked like bad luck.", "Abu ne mai kyau wanda da farko ya yi kama da mara kyau."],
  ["Fill in the blank: 'Hardly had he sat down ___ the phone rang.'", ["than", "when", "then", "that"], 1, "advanced", "'Hardly ... when' is the correct pair.", "'Hardly ... when' su ne abokan juna daidai."],
  ["Choose the correct sentence:", ["Each of the students have a book.", "Each of the students has a book.", "Each of the students are having a book.", "Each of the student has a book."], 1, "advanced", "'Each' is singular, so it takes 'has'.", "'Each' mufuradi ne, don haka 'has'."],
  ["Fill in the blank: 'There are ___ cars on the road today than yesterday.'", ["less", "fewer", "little", "lesser"], 1, "advanced", "Use 'fewer' with countable nouns like cars.", "Ana amfani da 'fewer' da abubuwan da ake ƙirgawa kamar motoci."],
  ["Fill in the blank: 'He is accustomed ___ early.'", ["to wake", "to waking", "waking", "wake"], 1, "advanced", "'Be accustomed to' is followed by verb-ing.", "'Be accustomed to' ana bin sa da verb-ing."],
  ["Fill in the blank: 'I'd rather you ___ smoke here.'", ["didn't", "don't", "won't", "not"], 0, "advanced", "'I'd rather you' is followed by the past tense for a present preference.", "Bayan 'I'd rather you' ana amfani da past tense don bayyana abin da ake so a yanzu."],
  ["Fill in the blank: 'The new law will ___ everyone.'", ["affect", "effect", "affects", "effects"], 0, "advanced", "'Affect' is a verb meaning to influence; 'effect' is usually a noun.", "'Affect' kalmar aiki ce (yin tasiri); 'effect' yawanci suna ne."],
  ["Fill in the blank: '___ did you give the letter to?'", ["Who", "Whom", "Whose", "Which"], 1, "advanced", "'Whom' is the formal object form, especially after a preposition.", "'Whom' siffar abin da aka yi wa aiki ce a Turancin ƙa'ida, musamman bayan preposition."],
  ["Fill in the blank: 'She is senior ___ me.'", ["than", "to", "from", "of"], 1, "advanced", "'Senior', 'junior' and 'superior' take 'to', not 'than'.", "'Senior', 'junior' da 'superior' suna ɗaukar 'to', ba 'than' ba."],
  ["Fill in the blank: 'The more you practise, ___ you become.'", ["better", "the better", "the best", "best"], 1, "advanced", "The structure is 'the more ..., the better'.", "Tsarin shi ne 'the more ..., the better'."],
  ["Fill in the blank: 'He denied ___ the money.'", ["to steal", "stealing", "steal", "to stole"], 1, "advanced", "'Deny' is followed by verb-ing.", "'Deny' ana bin sa da verb-ing."],
  ["What does 'reluctant' mean?", ["Eager", "Unwilling", "Careless", "Powerful"], 1, "advanced", "'Reluctant' means unwilling or hesitant.", "'Reluctant' yana nufin rashin yarda ko jinkiri."],
  ["Fill in the blank: 'If he ___ harder, he would have passed.'", ["studied", "had studied", "would study", "has studied"], 1, "advanced", "Third conditional: if + past perfect, would have + past participle.", "Third conditional: if + past perfect, would have + past participle."],
  ["Fill in the blank: 'Despite ___ tired, he finished the race.'", ["he was", "being", "of being", "is"], 1, "advanced", "'Despite' is followed by a noun or verb-ing.", "'Despite' ana bin sa da suna ko verb-ing."],
];

// ─── Hausa test (questions in Hausa, for English speakers) ───────────────────
const HA_ROWS: Row[] = [
  // Beginner
  ["Mene ne ma'anar 'Ina kwana' a Turanci?", ["Good afternoon", "Good night", "Good morning", "Goodbye"], 2, "beginner", "'Ina kwana' is the traditional Hausa morning greeting.", "'Ina kwana' gaisuwar safe ce ta Hausa."],
  ["Zaɓi kalmar da ke nufin 'Water':", ["Abinci", "Ruwa", "Wuta", "Gida"], 1, "beginner", "'Ruwa' means 'water'.", "'Ruwa' shi ne 'Water' a Turanci."],
  ["Mene ne fassarar 'Sannu da zuwa'?", ["Welcome", "Thank you", "Excuse me", "Safe journey"], 0, "beginner", "'Sannu da zuwa' welcomes a visitor.", "Ana amfani da 'Sannu da zuwa' wajen marabtar baƙo."],
  ["Mene ne ma'anar 'Na gode'?", ["Sorry", "Thank you", "Please", "Goodbye"], 1, "beginner", "'Na gode' means 'thank you'.", "'Na gode' yana nufin 'thank you'."],
  ["Mene ne 'Abinci' a Turanci?", ["Food", "Water", "House", "Money"], 0, "beginner", "'Abinci' means 'food'.", "'Abinci' shi ne 'food'."],
  ["Mene ne 'Gida' a Turanci?", ["School", "House", "Market", "Road"], 1, "beginner", "'Gida' means 'house' or 'home'.", "'Gida' yana nufin 'house' ko 'home'."],
  ["Mene ne 'Biyar' a Turanci?", ["Three", "Four", "Five", "Six"], 2, "beginner", "'Biyar' is the number five.", "'Biyar' lamba ce ta 5."],
  ["Mene ne 'Goma' a Turanci?", ["Eight", "Nine", "Ten", "Twelve"], 2, "beginner", "'Goma' is the number ten.", "'Goma' lamba ce ta 10."],
  ["Zaɓi kalmar da ke nufin 'Woman':", ["Namiji", "Mace", "Yaro", "Aboki"], 1, "beginner", "'Mace' means 'woman'; 'namiji' means 'man'.", "'Mace' tana nufin 'woman'; 'namiji' kuma 'man'."],
  ["Mene ne 'Fari' a Turanci (launi)?", ["Red", "Black", "White", "Green"], 2, "beginner", "'Fari' means 'white'.", "'Fari' shi ne 'white'."],
  ["Mene ne 'Lafiya lau' a Turanci?", ["I am fine", "I am hungry", "I am tired", "I am going"], 0, "beginner", "'Lafiya lau' means 'I am fine' or 'all is well'.", "'Lafiya lau' yana nufin 'I am fine'."],
  ["Mene ne 'Sai an jima'?", ["See you later", "Good morning", "Thank you", "Welcome"], 0, "beginner", "'Sai an jima' means 'see you later'.", "'Sai an jima' yana nufin 'see you later'."],

  // Intermediate
  ["Mene ne siffar jam'i (plural) ta kalmar 'Yaro'?", ["Yarinya", "Yara", "Yaye", "Mutane"], 1, "intermediate", "'Yara' is the plural of 'yaro' (boy).", "Jam'in 'yaro' shi ne 'yara'."],
  ["Mene ne jam'in kalmar 'Mace'?", ["Maza", "Mata", "Yara", "Mutane"], 1, "intermediate", "The plural of 'mace' (woman) is 'mata'.", "Jam'in 'mace' shi ne 'mata'."],
  ["Mene ne jam'in kalmar 'Gida'?", ["Gidaje", "Gidawa", "Gidaye", "Gidanni"], 0, "intermediate", "The plural of 'gida' is 'gidaje'.", "Jam'in 'gida' shi ne 'gidaje'."],
  ["Mene ne 'Laraba' a Turanci?", ["Monday", "Tuesday", "Wednesday", "Thursday"], 2, "intermediate", "'Laraba' is Wednesday.", "'Laraba' ita ce Wednesday."],
  ["Mene ne 'Jumma'a' a Turanci?", ["Friday", "Sunday", "Saturday", "Monday"], 0, "intermediate", "'Jumma'a' is Friday.", "'Jumma'a' ita ce Friday."],
  ["Mene ne 'Makaranta' a Turanci?", ["Market", "Hospital", "School", "Mosque"], 2, "intermediate", "'Makaranta' means 'school'.", "'Makaranta' tana nufin 'school'."],
  ["Mene ne ma'anar 'Ina zuwa kasuwa'?", ["I am going to the market", "I am coming from school", "I have sold the goods", "I am at home"], 0, "intermediate", "'Ina zuwa' means 'I am going'; 'kasuwa' means market.", "'Ina zuwa' = 'I am going'; 'kasuwa' = market."],
  ["Mene ne ma'anar 'Nawa ne?'", ["How much is it?", "Where is it?", "Who is it?", "When is it?"], 0, "intermediate", "'Nawa ne?' asks the price.", "'Nawa ne?' tambaya ce kan farashi."],
  ["Mene ne ma'anar 'Yaushe'?", ["Where", "When", "Why", "Who"], 1, "intermediate", "'Yaushe' means 'when'.", "'Yaushe' yana nufin 'when'."],
  ["Mene ne 'Mu' a Turanci (karin magana)?", ["They", "We", "You", "I"], 1, "intermediate", "'Mu' means 'we'.", "'Mu' yana nufin 'we'."],
  ["Yaya ake cewa 'I want water' da Hausa?", ["Ina son ruwa", "Ina ruwa son", "Son ina ruwa", "Ruwa son ina"], 0, "intermediate", "'Ina son ruwa' means 'I want water'.", "'Ina son ruwa' = 'I want water'."],
  ["Idan aka ce maka 'Ina kwana?', amsar da ta dace ita ce:", ["Lafiya lau", "Sai an jima", "Ban sani ba", "Na gode da zuwa"], 0, "intermediate", "We answer a greeting with 'Lafiya lau' (fine).", "Ana amsa gaisuwa da 'Lafiya lau'."],

  // Advanced
  ["Mene ne ma'anar 'Tana girki'?", ["She is cooking", "She is sleeping", "She is walking", "She is reading"], 0, "advanced", "'Tana' means 'she is' (continuous); 'girki' means cooking.", "'Tana' = 'she is'; 'girki' = cooking."],
  ["Mene ne ma'anar 'Ta zo'?", ["She came", "She will come", "She is coming", "She did not come"], 0, "advanced", "'Ta zo' is the completed form: 'she came'.", "'Ta zo' aiki ne da ya riga ya faru: 'she came'."],
  ["Mene ne ma'anar 'Zan tafi gobe'?", ["I went yesterday", "I will go tomorrow", "I am going now", "I have not gone"], 1, "advanced", "'Zan' marks the future; 'gobe' means tomorrow.", "'Zan' yana nuna gaba; 'gobe' = tomorrow."],
  ["Mene ne ma'anar 'Gidanmu'?", ["My house", "Your house", "Our house", "Their house"], 2, "advanced", "'-mu' after a noun means 'our'.", "'-mu' bayan suna yana nufin 'our'."],
  ["Mene ne ma'anar 'Ban sani ba'?", ["I know", "I do not know", "I will know", "I knew"], 1, "advanced", "'Ban ... ba' makes the sentence negative.", "'Ban ... ba' yana korar jumla."],
  ["Mene ne ma'anar 'Ba ni da kuɗi'?", ["I have money", "I do not have money", "I want money", "I gave money"], 1, "advanced", "'Ba ni da' means 'I do not have'.", "'Ba ni da' yana nufin 'I do not have'."],
  ["Mene ne ma'anar karin maganar 'Hakuri maganin zaman duniya'?", ["Patience is the remedy for life's troubles", "Money solves everything", "Travel brings wisdom", "Silence is weakness"], 0, "advanced", "The proverb teaches that patience helps you cope with life.", "Karin maganar tana koyar da cewa haƙuri shi ne maganin matsalolin rayuwa."],
  ["Mene ne ma'anar karin maganar 'Gaskiya ta fi kwabo'?", ["Honesty is worth more than money", "A kobo is very valuable", "Truth is hard to find", "Money is truth"], 0, "advanced", "The proverb says truth is worth more than a small coin.", "Karin maganar tana nufin gaskiya ta fi kuɗi daraja."],
  ["Mene ne ma'anar 'Suna wasa'?", ["They are playing", "They played", "They will play", "They do not play"], 0, "advanced", "'Suna' means 'they are' (continuous).", "'Suna' = 'they are'."],
  ["Zaɓi jumlar da ta dace da 'He is reading a book':", ["Yana karanta littafi", "Shi karanta littafi yana", "Yana littafi karanta", "Karanta yana littafi"], 0, "advanced", "'Yana karanta littafi' has the correct word order.", "'Yana karanta littafi' ita ce tsarin kalmomi daidai."],
  ["Mene ne ma'anar 'Ta tafi kasuwa jiya'?", ["She went to the market yesterday", "She will go to the market", "She is going to the market", "She never goes to the market"], 0, "advanced", "'Ta tafi' (she went) + 'jiya' (yesterday).", "'Ta tafi' (she went) + 'jiya' (yesterday)."],
  ["Mene ne ma'anar 'Ba za mu tafi ba'?", ["We went", "We will not go", "We are going", "We have gone"], 1, "advanced", "'Ba za mu ... ba' is the negative future: 'we will not'.", "'Ba za mu ... ba' korewar gaba ce: 'we will not'."],
];

export const ENGLISH_QUESTIONS: Question[] = build(EN_ROWS, 1);
export const HAUSA_QUESTIONS: Question[] = build(HA_ROWS, 101);

const shuffle = <T,>(items: T[]): T[] => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Shuffle options and re-point correctIndex, so the right answer is not always in the same slot */
const shuffleOptions = (q: Question): Question => {
  const order = shuffle(q.options.map((_, i) => i));
  return {
    ...q,
    options: order.map((i) => q.options[i]),
    correctIndex: order.indexOf(q.correctIndex),
  };
};

/**
 * A balanced test: about 40% beginner, 30% intermediate, 30% advanced,
 * drawn at random without repeats, ordered easy to hard, with options shuffled.
 */
export function getRandomQuestions(subject: Subject, count: number = 10): Question[] {
  const bank = subject === "english" ? ENGLISH_QUESTIONS : HAUSA_QUESTIONS;
  const beginner = Math.ceil(count * 0.4);
  const intermediate = Math.round(count * 0.3);
  const plan: Record<Difficulty, number> = {
    beginner,
    intermediate,
    advanced: Math.max(count - beginner - intermediate, 0),
  };

  const picked: Question[] = [];
  (["beginner", "intermediate", "advanced"] as Difficulty[]).forEach((level) => {
    picked.push(...shuffle(bank.filter((q) => q.difficulty === level)).slice(0, plan[level]));
  });

  // If a level has too few questions, top up from whatever is left
  if (picked.length < count) {
    const used = new Set(picked.map((q) => q.id));
    picked.push(...shuffle(bank.filter((q) => !used.has(q.id))).slice(0, count - picked.length));
  }

  const rank: Record<Difficulty, number> = { beginner: 0, intermediate: 1, advanced: 2 };
  return picked.sort((a, b) => rank[a.difficulty] - rank[b.difficulty]).map(shuffleOptions);
}

export function levelFromScore(score: number, total: number): Difficulty {
  const pct = total ? score / total : 0;
  if (pct >= 0.75) return "advanced";
  if (pct >= 0.4) return "intermediate";
  return "beginner";
}