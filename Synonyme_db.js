// База данных синонимов (глаголы, прилагательные и существительные с примерами)
// Источник: видео '500 wichtige Synonyme, die jeder kennen sollte! | Verben, Nomen & Adjektive' (https://www.youtube.com/watch?v=zNaD2DeqMNw)
const antonymsDatabase = [
  {
    level: "A1",
    front: {
      de: "machen",
      ru: "делать",
      deSentence: "Ich <span class=\"verb-red\">mache</span> meine Hausaufgaben.",
      ruSentence: "Я делаю домашнее задание.",
    },
    back: {
      de: "erledigen",
      ru: "выполнять / делать",
      deSentence: "Ich <span class=\"verb-red\">erledige</span> meine Hausaufgaben.",
      ruSentence: "Я выполняю домашнее задание.",
    },
  },
  {
    level: "A1",
    front: {
      de: "gehen",
      ru: "идти",
      deSentence: "Ich <span class=\"verb-red\">gehe</span> zur Schule.",
      ruSentence: "Я иду в школу.",
    },
    back: {
      de: "sich begeben",
      ru: "направляться / идти",
      deSentence: "Ich <span class=\"verb-red\">begebe</span> mich zur Schule.",
      ruSentence: "Я направляюсь в школу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sehen",
      ru: "видеть / смотреть",
      deSentence: "Ich <span class=\"verb-red\">sehe</span> den Film.",
      ruSentence: "Я смотрю фильм.",
    },
    back: {
      de: "anschauen",
      ru: "смотреть / просматривать",
      deSentence: "Ich <sp<span class=\"verb-red\">an</span> class=\"verb-red\">schaue</span> mir den Film an.",
      ruSentence: "Я смотрю фильм.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sagen",
      ru: "говорить / сказать",
      deSentence: "Er <span class=\"verb-red\">sagt</span> die Wahrheit.",
      ruSentence: "Он говорит правду.",
    },
    back: {
      de: "äußern",
      ru: "высказывать / выражать",
      deSentence: "Er <span class=\"verb-red\">äußert</span> die Wahrheit.",
      ruSentence: "Он высказывает правду.",
    },
  },
  {
    level: "A1",
    front: {
      de: "essen",
      ru: "есть",
      deSentence: "Wir <span class=\"verb-red\">essen</span> Pizza.",
      ruSentence: "Мы едим пиццу.",
    },
    back: {
      de: "verzehren",
      ru: "употреблять в пищу / съедать",
      deSentence: "Wir <span class=\"verb-red\">verzehren</span> eine Pizza.",
      ruSentence: "Мы съедаем пиццу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "trinken",
      ru: "пить",
      deSentence: "Sie <span class=\"verb-red\">trinkt</span> Wasser.",
      ruSentence: "Она пьёт воду.",
    },
    back: {
      de: "konsumieren",
      ru: "потреблять / пить",
      deSentence: "Sie <span class=\"verb-red\">konsumiert</span> Wasser.",
      ruSentence: "Она употребляет воду.",
    },
  },
  {
    level: "A1",
    front: {
      de: "kaufen",
      ru: "покупать",
      deSentence: "Ich <span class=\"verb-red\">kaufe</span> ein Auto.",
      ruSentence: "Я покупаю машину.",
    },
    back: {
      de: "erwerben",
      ru: "приобретать",
      deSentence: "Ich <span class=\"verb-red\">erwerbe</span> ein Auto.",
      ruSentence: "Я приобретаю машину.",
    },
  },
  {
    level: "A1",
    front: {
      de: "denken",
      ru: "думать",
      deSentence: "Ich <span class=\"verb-red\">denke</span> an dich.",
      ruSentence: "Я думаю о тебе.",
    },
    back: {
      de: "nachdenken",
      ru: "размышлять / обдумывать",
      deSentence: "Ich <span class=\"verb-red\">denke</span> über dich <span class=\"verb-red\">nach</span>.",
      ruSentence: "Я размышляю о тебе.",
    },
  },
  {
    level: "A1",
    front: {
      de: "fragen",
      ru: "спрашивать",
      deSentence: "Ich <span class=\"verb-red\">frage</span> den Lehrer.",
      ruSentence: "Я спрашиваю учителя.",
    },
    back: {
      de: "sich erkundigen",
      ru: "осведомляться / справляться",
      deSentence: "Ich <span class=\"verb-red\">erkundige</span> mich beim Lehrer.",
      ruSentence: "Я справляюсь у учителя.",
    },
  },
  {
    level: "A1",
    front: {
      de: "helfen",
      ru: "помогать",
      deSentence: "Ich <span class=\"verb-red\">helfe</span> meinem Freund.",
      ruSentence: "Я помогаю своему другу.",
    },
    back: {
      de: "unterstützen",
      ru: "поддерживать / помогать",
      deSentence: "Ich <span class=\"verb-red\">unterstütze</span> meinen Freund.",
      ruSentence: "Я поддерживаю своего друга.",
    },
  },
  {
    level: "A1",
    front: {
      de: "arbeiten",
      ru: "работать",
      deSentence: "Ich <span class=\"verb-red\">arbeite</span> im Büro.",
      ruSentence: "Я работаю в офисе.",
    },
    back: {
      de: "tätig sein",
      ru: "быть занятым / работать",
      deSentence: "Ich bin im Büro <span class=\"verb-red\">tätig</span>.",
      ruSentence: "Я работаю в офисе.",
    },
  },
  {
    level: "A1",
    front: {
      de: "beginnen",
      ru: "начинать(ся)",
      deSentence: "Der Kurs <span class=\"verb-red\">beginnt</span> um 8 Uhr.",
      ruSentence: "Курс начинается в 8 часов.",
    },
    back: {
      de: "anfangen",
      ru: "начинать(ся)",
      deSentence: "Der Kurs <span class=\"verb-red\">an</span> ; <span class=\"verb-red\">fängt</span> um 8 Uhr an.",
      ruSentence: "Курс начинается в 8 часов.",
    },
  },
  {
    level: "A1",
    front: {
      de: "fahren",
      ru: "ехать",
      deSentence: "Ich <span class=\"verb-red\">fahre</span> nach Berlin.",
      ruSentence: "Я еду в Берлин.",
    },
    back: {
      de: "reisen",
      ru: "путешествовать / ехать",
      deSentence: "Ich <span class=\"verb-red\">reise</span> nach Berlin.",
      ruSentence: "Я еду в Берлин.",
    },
  },
  {
    level: "A1",
    front: {
      de: "wohnen",
      ru: "жить / проживать",
      deSentence: "Ich <span class=\"verb-red\">wohne</span> in München.",
      ruSentence: "Я живу в Мюнхене.",
    },
    back: {
      de: "leben",
      ru: "жить",
      deSentence: "Ich <span class=\"verb-red\">lebe</span> in München.",
      ruSentence: "Я живу в Мюнхене.",
    },
  },
  {
    level: "A1",
    front: {
      de: "geben",
      ru: "давать",
      deSentence: "Er <span class=\"verb-red\">gibt</span> mir das Buch.",
      ruSentence: "Он даёт мне книгу.",
    },
    back: {
      de: "überreichen",
      ru: "вручать / передавать",
      deSentence: "Er <span class=\"verb-red\">überreicht</span> mir das Buch.",
      ruSentence: "Он вручает мне книгу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lernen",
      ru: "учить / изучать",
      deSentence: "Ich <span class=\"verb-red\">lerne</span> Deutsch.",
      ruSentence: "Я учу немецкий.",
    },
    back: {
      de: "sich aneignen",
      ru: "усваивать / овладевать",
      deSentence: "Ich <sp<span class=\"verb-red\">an</span> class=\"verb-red\">eigne</span> mir Deutsch an.",
      ruSentence: "Я осваиваю немецкий язык.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lesen",
      ru: "читать",
      deSentence: "Ich <span class=\"verb-red\">lese</span> ein Buch.",
      ruSentence: "Я читаю книгу.",
    },
    back: {
      de: "durchlesen",
      ru: "прочитывать от начала до конца",
      deSentence: "Ich <span class=\"verb-red\">lese</span> das Buch <span class=\"verb-red\">durch</span>.",
      ruSentence: "Я прочитываю книгу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schreiben",
      ru: "писать",
      deSentence: "Ich <span class=\"verb-red\">schreibe</span> einen Brief.",
      ruSentence: "Я пишу письмо.",
    },
    back: {
      de: "verfassen",
      ru: "составлять / писать",
      deSentence: "Ich <span class=\"verb-red\">verfasse</span> einen Brief.",
      ruSentence: "Я составляю письмо.",
    },
  },
  {
    level: "A1",
    front: {
      de: "hören",
      ru: "слышать / слушать",
      deSentence: "Ich <span class=\"verb-red\">höre</span> Musik.",
      ruSentence: "Я слушаю музыку.",
    },
    back: {
      de: "lauschen",
      ru: "прислушиваться / слушать",
      deSentence: "Ich <span class=\"verb-red\">lausche</span> der Musik.",
      ruSentence: "Я прислушиваюсь к музыке.",
    },
  },
  {
    level: "A1",
    front: {
      de: "antworten",
      ru: "отвечать",
      deSentence: "Ich <span class=\"verb-red\">antworte</span> dem Lehrer.",
      ruSentence: "Я отвечаю учителю.",
    },
    back: {
      de: "erwidern",
      ru: "возражать / отвечать",
      deSentence: "Ich <span class=\"verb-red\">erwidere</span> dem Lehrer.",
      ruSentence: "Я отвечаю учителю.",
    },
  },
  {
    level: "A1",
    front: {
      de: "bleiben",
      ru: "оставаться",
      deSentence: "Ich <span class=\"verb-red\">bleibe</span> zu Hause.",
      ruSentence: "Я остаюсь дома.",
    },
    back: {
      de: "verweilen",
      ru: "задерживаться / находиться",
      deSentence: "Ich <span class=\"verb-red\">verweile</span> zu Hause.",
      ruSentence: "Я остаюсь дома.",
    },
  },
  {
    level: "A1",
    front: {
      de: "laufen",
      ru: "бежать / идти",
      deSentence: "Ich <span class=\"verb-red\">laufe</span> im Park.",
      ruSentence: "Я бегаю в парке.",
    },
    back: {
      de: "joggen",
      ru: "совершать пробежку / бегать",
      deSentence: "Ich <span class=\"verb-red\">jogge</span> im Park.",
      ruSentence: "Я бегаю трусцой в парке.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schlafen",
      ru: "спать",
      deSentence: "Ich <span class=\"verb-red\">schlafe</span> gut.",
      ruSentence: "Я хорошо сплю.",
    },
    back: {
      de: "sich ausruhen",
      ru: "отдыхать / высыпаться",
      deSentence: "Ich <span class=\"verb-red\">ruhe</span> mich gut <span class=\"verb-red\">aus</span>.",
      ruSentence: "Я хорошо отдыхаю.",
    },
  },
  {
    level: "A1",
    front: {
      de: "spielen",
      ru: "играть",
      deSentence: "Ich <span class=\"verb-red\">spiele</span> Fußball.",
      ruSentence: "Я играю в футбол.",
    },
    back: {
      de: "sich beschäftigen mit",
      ru: "заниматься чем-либо",
      deSentence: "Ich <span class=\"verb-red\">beschäftige</span> mich mit Fußball.",
      ruSentence: "Я занимаюсь футболом.",
    },
  },
  {
    level: "A1",
    front: {
      de: "tragen",
      ru: "нести / носить",
      deSentence: "Ich <span class=\"verb-red\">trage</span> eine Tasche.",
      ruSentence: "Я несу сумку.",
    },
    back: {
      de: "transportieren",
      ru: "перевозить / переносить",
      deSentence: "Ich <span class=\"verb-red\">transportiere</span> eine Tasche.",
      ruSentence: "Я перевожу сумку.",
    },
  },
  {
    level: "A1",
    front: {
      de: "stellen",
      ru: "ставить",
      deSentence: "Ich <span class=\"verb-red\">stelle</span> den Stuhl hier.",
      ruSentence: "Я ставлю стул сюда.",
    },
    back: {
      de: "platzieren",
      ru: "размещать / ставить",
      deSentence: "Ich <span class=\"verb-red\">platziere</span> den Stuhl hier.",
      ruSentence: "Я размещаю стул здесь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "liegen",
      ru: "лежать",
      deSentence: "Das Buch <span class=\"verb-red\">liegt</span> auf dem Tisch.",
      ruSentence: "Книга лежит на столе.",
    },
    back: {
      de: "sich befinden",
      ru: "находиться / располагаться",
      deSentence: "Das Buch <span class=\"verb-red\">befindet</span> sich auf dem Tisch.",
      ruSentence: "Книга находится на столе.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sitzen",
      ru: "сидеть",
      deSentence: "Ich <span class=\"verb-red\">sitze</span> auf dem Stuhl.",
      ruSentence: "Я сижу на стуле.",
    },
    back: {
      de: "Platz nehmen",
      ru: "садиться / занимать место",
      deSentence: "Ich <span class=\"verb-red\">nehme</span> auf dem Stuhl <span class=\"verb-red\">Platz</span>.",
      ruSentence: "Я сажусь на стул.",
    },
  },
  {
    level: "A1",
    front: {
      de: "stehen",
      ru: "стоять",
      deSentence: "Ich <span class=\"verb-red\">stehe</span> an der Haltestelle.",
      ruSentence: "Я стою на остановке.",
    },
    back: {
      de: "verweilen",
      ru: "задерживаться / находиться",
      deSentence: "Ich <span class=\"verb-red\">verweile</span> an der Haltestelle.",
      ruSentence: "Я нахожусь на остановке.",
    },
  },
  {
    level: "A1",
    front: {
      de: "finden",
      ru: "находить",
      deSentence: "Ich <span class=\"verb-red\">finde</span> meine Schlüssel.",
      ruSentence: "Я нахожу свои ключи.",
    },
    back: {
      de: "ausfindig machen",
      ru: "разыскивать / обнаруживать",
      deSentence: "Ich <span class=\"verb-red\">mache</span> meine Schlüssel <span class=\"verb-red\">ausfindig</span>.",
      ruSentence: "Я нахожу свои ключи.",
    },
  },
  {
    level: "A1",
    front: {
      de: "verlieren",
      ru: "терять",
      deSentence: "Ich <span class=\"verb-red\">verliere</span> meine Tasche.",
      ruSentence: "Я теряю свою сумку.",
    },
    back: {
      de: "verlegen",
      ru: "закладывать / терять (вещь)",
      deSentence: "Ich habe meine Tasche <span class=\"verb-red\">verlegt</span>.",
      ruSentence: "Я заложил куда-то свою сумку.",
    },
  },
  {
    level: "A1",
    front: {
      de: "nehmen",
      ru: "брать",
      deSentence: "Ich <span class=\"verb-red\">nehme</span> das Buch.",
      ruSentence: "Я беру книгу.",
    },
    back: {
      de: "sich schnappen",
      ru: "хватать / брать",
      deSentence: "Ich <span class=\"verb-red\">schnappe</span> mir das Buch.",
      ruSentence: "Я беру книгу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "treffen",
      ru: "встречать",
      deSentence: "Ich <span class=\"verb-red\">treffe</span> meine Freunde.",
      ruSentence: "Я встречаю своих друзей.",
    },
    back: {
      de: "sich verabreden",
      ru: "договариваться о встрече",
      deSentence: "Ich <span class=\"verb-red\">verabrede</span> mich mit meinen Freunden.",
      ruSentence: "Я встречаюсь со своими друзьями.",
    },
  },
  {
    level: "A1",
    front: {
      de: "bezahlen",
      ru: "оплачивать",
      deSentence: "Ich <span class=\"verb-red\">bezahle</span> die Rechnung.",
      ruSentence: "Я оплачиваю счёт.",
    },
    back: {
      de: "begleichen",
      ru: "погашать / оплачивать (счёт)",
      deSentence: "Ich <span class=\"verb-red\">begleiche</span> die Rechnung.",
      ruSentence: "Я оплачиваю счёт.",
    },
  },
  {
    level: "A1",
    front: {
      de: "verkaufen",
      ru: "продавать",
      deSentence: "Ich <span class=\"verb-red\">verkaufe</span> mein Auto.",
      ruSentence: "Я продаю свою машину.",
    },
    back: {
      de: "veräußern",
      ru: "отчуждать / продавать (имущество)",
      deSentence: "Ich <span class=\"verb-red\">veräußere</span> mein Auto.",
      ruSentence: "Я продаю свою машину.",
    },
  },
  {
    level: "A1",
    front: {
      de: "brauchen",
      ru: "нуждаться / требоваться",
      deSentence: "Ich <span class=\"verb-red\">brauche</span> Hilfe.",
      ruSentence: "Мне нужна помощь.",
    },
    back: {
      de: "benötigen",
      ru: "нуждаться в / требовать",
      deSentence: "Ich <span class=\"verb-red\">benötige</span> Hilfe.",
      ruSentence: "Мне требуется помощь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "öffnen",
      ru: "открывать",
      deSentence: "Ich <span class=\"verb-red\">öffne</span> das Fenster.",
      ruSentence: "Я открываю окно.",
    },
    back: {
      de: "aufsperren",
      ru: "отпирать / открывать",
      deSentence: "Ich <span class=\"verb-red\">sperre</span> das Fenster <span class=\"verb-red\">auf</span>.",
      ruSentence: "Я открываю окно.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schließen",
      ru: "закрывать",
      deSentence: "Ich <span class=\"verb-red\">schließe</span> die Tür.",
      ruSentence: "Я закрываю дверь.",
    },
    back: {
      de: "zuschließen",
      ru: "запирать / закрывать",
      deSentence: "Ich <span class=\"verb-red\">schließe</span> die Tür <span class=\"verb-red\">zu</span>.",
      ruSentence: "Я закрываю дверь.",
    },
  },
  {
    level: "A2",
    front: {
      de: "erklären",
      ru: "объяснять",
      deSentence: "Ich <span class=\"verb-red\">erkläre</span> das Problem.",
      ruSentence: "Я объясняю проблему.",
    },
    back: {
      de: "darlegen",
      ru: "излагать / разъяснять",
      deSentence: "Ich <span class=\"verb-red\">lege</span> das Problem <span class=\"verb-red\">dar</span>.",
      ruSentence: "Я излагаю проблему.",
    },
  },
  {
    level: "A1",
    front: {
      de: "suchen",
      ru: "искать",
      deSentence: "Ich <span class=\"verb-red\">suche</span> meine Brille.",
      ruSentence: "Я ищу свои очки.",
    },
    back: {
      de: "nachforschen",
      ru: "разыскивать / исследовать",
      deSentence: "Ich <span class=\"verb-red\">forsche</span> nach meiner Brille.",
      ruSentence: "Я ищу свои очки.",
    },
  },
  {
    level: "A1",
    front: {
      de: "kochen",
      ru: "готовить / варить",
      deSentence: "Ich <span class=\"verb-red\">koche</span> das Mittagessen.",
      ruSentence: "Я готовлю обед.",
    },
    back: {
      de: "zubereiten",
      ru: "приготавливать",
      deSentence: "Ich <span class=\"verb-red\">bereite</span> das Mittagessen <span class=\"verb-red\">zu</span>.",
      ruSentence: "Я приготавливаю обед.",
    },
  },
  {
    level: "A1",
    front: {
      de: "putzen",
      ru: "убирать / чистить",
      deSentence: "Ich <span class=\"verb-red\">putze</span> mein Zimmer.",
      ruSentence: "Я убираю свою комнату.",
    },
    back: {
      de: "reinigen",
      ru: "очищать / убирать",
      deSentence: "Ich <span class=\"verb-red\">reinige</span> mein Zimmer.",
      ruSentence: "Я убираю свою комнату.",
    },
  },
  {
    level: "A1",
    front: {
      de: "duschen",
      ru: "принимать душ",
      deSentence: "Ich <span class=\"verb-red\">dusche</span> jeden Morgen.",
      ruSentence: "Я принимаю душ каждое утро.",
    },
    back: {
      de: "sich abduschen",
      ru: "ополаскиваться под душем",
      deSentence: "Ich <span class=\"verb-red\">dusche</span> mich jeden Morgen <span class=\"verb-red\">ab</span>.",
      ruSentence: "Я принимаю душ каждое утро.",
    },
  },
  {
    level: "A1",
    front: {
      de: "waschen",
      ru: "мыть",
      deSentence: "Ich <span class=\"verb-red\">wasche</span> meine Hände.",
      ruSentence: "Я мою руки.",
    },
    back: {
      de: "sich reinigen",
      ru: "очищать / мыть",
      deSentence: "Ich <span class=\"verb-red\">reinige</span> meine Hände.",
      ruSentence: "Я очищаю руки.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zeichnen",
      ru: "рисовать",
      deSentence: "Ich <span class=\"verb-red\">zeichne</span> ein Bild.",
      ruSentence: "Я рисую картину.",
    },
    back: {
      de: "skizzieren",
      ru: "делать набросок / схематично рисовать",
      deSentence: "Ich <span class=\"verb-red\">skizziere</span> ein Bild.",
      ruSentence: "Я делаю набросок рисунка.",
    },
  },
  {
    level: "A1",
    front: {
      de: "bauen",
      ru: "строить",
      deSentence: "Ich <span class=\"verb-red\">baue</span> ein Haus.",
      ruSentence: "Я строю дом.",
    },
    back: {
      de: "errichten",
      ru: "возводить / строить",
      deSentence: "Ich <span class=\"verb-red\">errichte</span> ein Haus.",
      ruSentence: "Я возвожу дом.",
    },
  },
  {
    level: "A2",
    front: {
      de: "reparieren",
      ru: "чинить / ремонтировать",
      deSentence: "Ich <span class=\"verb-red\">repariere</span> mein Fahrrad.",
      ruSentence: "Я чиню свой велосипед.",
    },
    back: {
      de: "instand setzen",
      ru: "приводить в исправность / ремонтировать",
      deSentence: "Ich <span class=\"verb-red\">setze</span> mein Fahrrad <span class=\"verb-red\">instand</span>.",
      ruSentence: "Я привожу велосипед в порядок.",
    },
  },
  {
    level: "A2",
    front: {
      de: "mieten",
      ru: "снимать / арендовать",
      deSentence: "Ich <span class=\"verb-red\">miete</span> ein Auto.",
      ruSentence: "Я арендую машину.",
    },
    back: {
      de: "anmieten",
      ru: "арендовать / брать внаём",
      deSentence: "Ich <sp<span class=\"verb-red\">an</span> class=\"verb-red\">miete</span> ein Auto an.",
      ruSentence: "Я арендую машину.",
    },
  },
  {
    level: "A1",
    front: {
      de: "telefonieren",
      ru: "звонить по телефону",
      deSentence: "Ich <span class=\"verb-red\">telefoniere</span> mit meiner Mutter.",
      ruSentence: "Я разговариваю по телефону с мамой.",
    },
    back: {
      de: "anrufen",
      ru: "звонить кому-либо",
      deSentence: "Ich <sp<span class=\"verb-red\">an</span> class=\"verb-red\">rufe</span> meine Mutter an.",
      ruSentence: "Я звоню своей маме.",
    },
  },
  {
    level: "A1",
    front: {
      de: "leben",
      ru: "жить",
      deSentence: "Ich <span class=\"verb-red\">lebe</span> in Deutschland.",
      ruSentence: "Я живу в Германии.",
    },
    back: {
      de: "wohnen",
      ru: "жить / проживать",
      deSentence: "Ich <span class=\"verb-red\">wohne</span> in Deutschland.",
      ruSentence: "Я живу в Германии.",
    },
  },
  {
    level: "A1",
    front: {
      de: "bitten",
      ru: "просить",
      deSentence: "Ich <span class=\"verb-red\">bitte</span> um Hilfe.",
      ruSentence: "Я прошу о помощи.",
    },
    back: {
      de: "anfragen",
      ru: "запрашивать / обращаться с просьбой",
      deSentence: "Ich <sp<span class=\"verb-red\">an</span> class=\"verb-red\">frage</span> nach Hilfe an.",
      ruSentence: "Я запрашиваю помощь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "laufen",
      ru: "бежать",
      deSentence: "Ich <span class=\"verb-red\">laufe</span> zur Schule.",
      ruSentence: "Я бегу в школу.",
    },
    back: {
      de: "rennen",
      ru: "бежать / мчаться",
      deSentence: "Ich <span class=\"verb-red\">renne</span> zur Schule.",
      ruSentence: "Я бегу в школу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "studieren",
      ru: "учиться в вузе / изучать",
      deSentence: "Ich <span class=\"verb-red\">studiere</span> an der Uni.",
      ruSentence: "Я учусь в университете.",
    },
    back: {
      de: "sich einschreiben",
      ru: "записываться / поступать (в вуз)",
      deSentence: "Ich <span class=\"verb-red\">schreibe</span> mich an der Uni <span class=\"verb-red\">ein</span>.",
      ruSentence: "Я записываюсь в университет.",
    },
  },
  {
    level: "A1",
    front: {
      de: "warten",
      ru: "ждать",
      deSentence: "Ich <span class=\"verb-red\">warte</span> auf den Bus.",
      ruSentence: "Я жду автобус.",
    },
    back: {
      de: "abwarten",
      ru: "выжидать / дожидаться",
      deSentence: "Ich <span class=\"verb-red\">warte</span> den Bus <span class=\"verb-red\">ab</span>.",
      ruSentence: "Я дожидаюсь автобуса.",
    },
  },
  {
    level: "A1",
    front: {
      de: "weinen",
      ru: "плакать",
      deSentence: "Das Kind <span class=\"verb-red\">weint</span>.",
      ruSentence: "Ребёнок плачет.",
    },
    back: {
      de: "in Tränen ausbrechen",
      ru: "разрыдаться / расплакаться",
      deSentence: "Das Kind <span class=\"verb-red\">bricht</span> in Tränen aus.",
      ruSentence: "Ребёнок расплакался.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lachen",
      ru: "смеяться",
      deSentence: "Wir <span class=\"verb-red\">lachen</span> laut.",
      ruSentence: "Мы громко смеёмся.",
    },
    back: {
      de: "kichern",
      ru: "хихикать / тихо смеяться",
      deSentence: "Wir <span class=\"verb-red\">kichern</span> leise.",
      ruSentence: "Мы тихо хихикаем.",
    },
  },
  {
    level: "A1",
    front: {
      de: "reisen",
      ru: "путешествовать / ехать",
      deSentence: "Ich <span class=\"verb-red\">reise</span> nach Frankreich.",
      ruSentence: "Я еду во Францию.",
    },
    back: {
      de: "verreisen",
      ru: "уезжать в поездку",
      deSentence: "Ich <span class=\"verb-red\">verreise</span> nach Frankreich.",
      ruSentence: "Я уезжаю во Францию.",
    },
  },
  {
    level: "A1",
    front: {
      de: "fliegen",
      ru: "лететь",
      deSentence: "Ich <span class=\"verb-red\">fliege</span> nach Spanien.",
      ruSentence: "Я лечу в Испанию.",
    },
    back: {
      de: "abheben",
      ru: "взлетать / вылетать",
      deSentence: "Ich <span class=\"verb-red\">hebe</span> nach Spanien <span class=\"verb-red\">ab</span>.",
      ruSentence: "Я вылетаю в Испанию.",
    },
  },
  {
    level: "A1",
    front: {
      de: "erzählen",
      ru: "рассказывать",
      deSentence: "Ich <span class=\"verb-red\">erzähle</span> eine Geschichte.",
      ruSentence: "Я рассказываю историю.",
    },
    back: {
      de: "berichten",
      ru: "сообщать / рассказывать",
      deSentence: "Ich <span class=\"verb-red\">berichte</span> eine Geschichte.",
      ruSentence: "Я излагаю историю.",
    },
  },
  {
    level: "A1",
    front: {
      de: "verstehen",
      ru: "понимать",
      deSentence: "Ich <span class=\"verb-red\">verstehe</span> die Aufgabe.",
      ruSentence: "Я понимаю задание.",
    },
    back: {
      de: "begreifen",
      ru: "постигать / понимать",
      deSentence: "Ich <span class=\"verb-red\">begreife</span> die Aufgabe.",
      ruSentence: "Я постигаю задание.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lieben",
      ru: "любить",
      deSentence: "Ich <span class=\"verb-red\">liebe</span> dich.",
      ruSentence: "Я тебя люблю.",
    },
    back: {
      de: "verehren",
      ru: "обожать / почитать",
      deSentence: "Ich <span class=\"verb-red\">verehre</span> dich.",
      ruSentence: "Я тебя обожаю.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hassen",
      ru: "ненавидеть",
      deSentence: "Ich <span class=\"verb-red\">hasse</span> Krieg.",
      ruSentence: "Я ненавижу войну.",
    },
    back: {
      de: "verabscheuen",
      ru: "пита́ть отвращение / ненавидеть",
      deSentence: "Ich <span class=\"verb-red\">verabscheue</span> Krieg.",
      ruSentence: "Я испытываю отвращение к войне.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schicken",
      ru: "отправлять",
      deSentence: "Ich <span class=\"verb-red\">schicke</span> einen Brief.",
      ruSentence: "Я отправляю письмо.",
    },
    back: {
      de: "absenden",
      ru: "отсылать / отправлять",
      deSentence: "Ich <span class=\"verb-red\">sende</span> einen Brief <span class=\"verb-red\">ab</span>.",
      ruSentence: "Я отсылаю письмо.",
    },
  },
  {
    level: "A1",
    front: {
      de: "bekommen",
      ru: "получать",
      deSentence: "Ich <span class=\"verb-red\">bekomme</span> ein Geschenk.",
      ruSentence: "Я получаю подарок.",
    },
    back: {
      de: "erhalten",
      ru: "получать",
      deSentence: "Ich <span class=\"verb-red\">erhalte</span> ein Geschenk.",
      ruSentence: "Я получаю подарок.",
    },
  },
  {
    level: "A1",
    front: {
      de: "verlieren",
      ru: "терять",
      deSentence: "Ich <span class=\"verb-red\">verliere</span> mein Handy.",
      ruSentence: "Я теряю свой телефон.",
    },
    back: {
      de: "einbüßen",
      ru: "терять / лишаться",
      deSentence: "Ich <span class=\"verb-red\">büße</span> m<span class=\"verb-red\">ein</span> Handy ein.",
      ruSentence: "Я лишаюсь своего телефона.",
    },
  },
  {
    level: "A2",
    front: {
      de: "beginnen",
      ru: "начинать",
      deSentence: "Ich <span class=\"verb-red\">beginne</span> das Projekt.",
      ruSentence: "Я начинаю проект.",
    },
    back: {
      de: "initiieren",
      ru: "инициировать / запускать",
      deSentence: "Ich <span class=\"verb-red\">initiiere</span> das Projekt.",
      ruSentence: "Я запускаю проект.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sagen",
      ru: "говорить / высказывать",
      deSentence: "Ich <span class=\"verb-red\">sage</span> meine Meinung.",
      ruSentence: "Я говорю своё мнение.",
    },
    back: {
      de: "mitteilen",
      ru: "сообщать / делиться мнением",
      deSentence: "Ich <span class=\"verb-red\">teile</span> meine Meinung <span class=\"verb-red\">mit</span>.",
      ruSentence: "Я сообщаю своё мнение.",
    },
  },
  {
    level: "A1",
    front: {
      de: "machen",
      ru: "делать / совершать",
      deSentence: "Ich <span class=\"verb-red\">mache</span> einen Fehler.",
      ruSentence: "Я делаю ошибку.",
    },
    back: {
      de: "begehen",
      ru: "совершать (ошибку / проступок)",
      deSentence: "Ich <span class=\"verb-red\">begehe</span> einen Fehler.",
      ruSentence: "Я совершаю ошибку.",
    },
  },
  {
    level: "A1",
    front: {
      de: "gehen",
      ru: "идти",
      deSentence: "Ich <span class=\"verb-red\">gehe</span> ins Büro.",
      ruSentence: "Я иду в офис.",
    },
    back: {
      de: "aufsuchen",
      ru: "наведываться / посещать",
      deSentence: "Ich <span class=\"verb-red\">suche</span> das Büro <span class=\"verb-red\">auf</span>.",
      ruSentence: "Я направляюсь в офис.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sehen",
      ru: "видеть",
      deSentence: "Ich <span class=\"verb-red\">sehe</span> einen Mann.",
      ruSentence: "Я вижу мужчину.",
    },
    back: {
      de: "erblicken",
      ru: "увидеть / заметить",
      deSentence: "Ich <span class=\"verb-red\">erblicke</span> einen Mann.",
      ruSentence: "Я замечаю мужчину.",
    },
  },
  {
    level: "A1",
    front: {
      de: "stehen",
      ru: "стоять",
      deSentence: "Ich <span class=\"verb-red\">stehe</span> hier.",
      ruSentence: "Я стою здесь.",
    },
    back: {
      de: "verharren",
      ru: "застывать / оставаться неподвижно",
      deSentence: "Ich <span class=\"verb-red\">verharre</span> hier.",
      ruSentence: "Я остаюсь здесь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sitzen",
      ru: "сидеть",
      deSentence: "Ich <span class=\"verb-red\">sitze</span> am Tisch.",
      ruSentence: "Я сижу за столом.",
    },
    back: {
      de: "verweilen",
      ru: "задерживаться / находиться",
      deSentence: "Ich <span class=\"verb-red\">verweile</span> am Tisch.",
      ruSentence: "Я сижу за столом.",
    },
  },
  {
    level: "A1",
    front: {
      de: "fragen",
      ru: "спрашивать",
      deSentence: "Ich <span class=\"verb-red\">frage</span> nach dem Weg.",
      ruSentence: "Я спрашиваю дорогу.",
    },
    back: {
      de: "anfragen",
      ru: "запрашивать",
      deSentence: "Ich <sp<span class=\"verb-red\">an</span> class=\"verb-red\">frage</span> den Weg an.",
      ruSentence: "Я узнаю путь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "hören",
      ru: "слышать",
      deSentence: "Ich <span class=\"verb-red\">höre</span> die Musik.",
      ruSentence: "Я слышу музыку.",
    },
    back: {
      de: "vernehmen",
      ru: "улавливать / слышать",
      deSentence: "Ich <span class=\"verb-red\">vernehme</span> die Musik.",
      ruSentence: "Я слышу музыку.",
    },
  },
  {
    level: "A1",
    front: {
      de: "arbeiten",
      ru: "работать",
      deSentence: "Ich <span class=\"verb-red\">arbeite</span> zu Hause.",
      ruSentence: "Я работаю дома.",
    },
    back: {
      de: "wirken",
      ru: "трудиться / действовать",
      deSentence: "Ich <span class=\"verb-red\">wirke</span> zu Hause.",
      ruSentence: "Я тружусь дома.",
    },
  },
  {
    level: "A1",
    front: {
      de: "denken",
      ru: "думать",
      deSentence: "Ich <span class=\"verb-red\">denke</span> an das Problem.",
      ruSentence: "Я думаю о проблеме.",
    },
    back: {
      de: "reflektieren",
      ru: "осмыслять / рефлексировать",
      deSentence: "Ich <span class=\"verb-red\">reflektiere</span> über das Problem.",
      ruSentence: "Я размышляю над проблемой.",
    },
  },
  {
    level: "A1",
    front: {
      de: "warten",
      ru: "ждать",
      deSentence: "Ich <span class=\"verb-red\">warte</span> auf den Bus.",
      ruSentence: "Я жду автобус.",
    },
    back: {
      de: "erwarten",
      ru: "ожидать",
      deSentence: "Ich <span class=\"verb-red\">erwarte</span> den Bus.",
      ruSentence: "Я ожидаю автобус.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sehen",
      ru: "видеть",
      deSentence: "Ich <span class=\"verb-red\">sehe</span> einen Vogel.",
      ruSentence: "Я вижу птицу.",
    },
    back: {
      de: "wahrnehmen",
      ru: "воспринимать / замечать",
      deSentence: "Ich <span class=\"verb-red\">nehme</span> einen Vogel <span class=\"verb-red\">wahr</span>.",
      ruSentence: "Я замечаю птицу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "leben",
      ru: "жить",
      deSentence: "Ich <span class=\"verb-red\">lebe</span> in Österreich.",
      ruSentence: "Я живу в Австрии.",
    },
    back: {
      de: "sich aufhalten",
      ru: "находиться / пребывать",
      deSentence: "Ich <span class=\"verb-red\">halte</span> mich in Österreich <span class=\"verb-red\">auf</span>.",
      ruSentence: "Я нахожусь в Австрии.",
    },
  },
  {
    level: "A1",
    front: {
      de: "laufen",
      ru: "идти / бежать",
      deSentence: "Ich <span class=\"verb-red\">laufe</span> zum Bahnhof.",
      ruSentence: "Я иду к вокзалу.",
    },
    back: {
      de: "sich fortbewegen",
      ru: "передвигаться",
      deSentence: "Ich <span class=\"verb-red\">bewege</span> mich zum Bahnhof <span class=\"verb-red\">fort</span>.",
      ruSentence: "Я передвигаюсь к вокзалу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "rufen",
      ru: "звать / звонить",
      deSentence: "Ich <span class=\"verb-red\">rufe</span> meinen Freund.",
      ruSentence: "Я зову своего друга.",
    },
    back: {
      de: "kontaktieren",
      ru: "связываться / контактировать",
      deSentence: "Ich <span class=\"verb-red\">kontaktiere</span> meinen Freund.",
      ruSentence: "Я связываюсь со своим другом.",
    },
  },
  {
    level: "A1",
    front: {
      de: "gehen",
      ru: "уходить",
      deSentence: "Ich <span class=\"verb-red\">gehe</span> weg.",
      ruSentence: "Я ухожу.",
    },
    back: {
      de: "verlassen",
      ru: "покидать",
      deSentence: "Ich <span class=\"verb-red\">verlasse</span> den Ort.",
      ruSentence: "Я покидаю это место.",
    },
  },
  {
    level: "A1",
    front: {
      de: "holen",
      ru: "приносить / брать",
      deSentence: "Ich <span class=\"verb-red\">hole</span> einen Stuhl.",
      ruSentence: "Я приношу стул.",
    },
    back: {
      de: "beschaffen",
      ru: "доставать / добывать",
      deSentence: "Ich <span class=\"verb-red\">beschaffe</span> einen Stuhl.",
      ruSentence: "Я достаю стул.",
    },
  },
  {
    level: "A1",
    front: {
      de: "beginnen",
      ru: "начинать",
      deSentence: "Ich <span class=\"verb-red\">beginne</span> mit dem Training.",
      ruSentence: "Я начинаю тренировку.",
    },
    back: {
      de: "starten",
      ru: "стартовать / начинать",
      deSentence: "Ich <span class=\"verb-red\">starte</span> mit dem Training.",
      ruSentence: "Я начинаю тренировку.",
    },
  },
  {
    level: "A1",
    front: {
      de: "studieren",
      ru: "изучать",
      deSentence: "Ich <span class=\"verb-red\">studiere</span> Physik.",
      ruSentence: "Я изучаю физику.",
    },
    back: {
      de: "sich befassen mit",
      ru: "заниматься чем-либо / изучать",
      deSentence: "Ich <span class=\"verb-red\">befasse</span> mich mit Physik.",
      ruSentence: "Я занимаюсь физикой.",
    },
  },
  {
    level: "A1",
    front: {
      de: "essen",
      ru: "есть",
      deSentence: "Ich <span class=\"verb-red\">esse</span> einen Apfel.",
      ruSentence: "Я ем яблоко.",
    },
    back: {
      de: "verspeisen",
      ru: "съедать / уплетать",
      deSentence: "Ich <span class=\"verb-red\">verspeise</span> einen Apfel.",
      ruSentence: "Я съедаю яблоко.",
    },
  },
  {
    level: "A1",
    front: {
      de: "reisen",
      ru: "ехать / путешествовать",
      deSentence: "Ich <span class=\"verb-red\">reise</span> nach Italien.",
      ruSentence: "Я еду в Италию.",
    },
    back: {
      de: "unterwegs sein",
      ru: "быть в пути",
      deSentence: "Ich bin nach Italien <span class=\"verb-red\">unterwegs</span>.",
      ruSentence: "Я в пути в Италию.",
    },
  },
  {
    level: "A1",
    front: {
      de: "fragen",
      ru: "спрашивать / просить",
      deSentence: "Ich <span class=\"verb-red\">frage</span> nach Hilfe.",
      ruSentence: "Я прошу о помощи.",
    },
    back: {
      de: "um Hilfe bitten",
      ru: "обращаться за помощью",
      deSentence: "Ich <span class=\"verb-red\">bitte</span> um Hilfe.",
      ruSentence: "Я прошу о помощи.",
    },
  },
  {
    level: "A2",
    front: {
      de: "erklären",
      ru: "объяснять",
      deSentence: "Ich <span class=\"verb-red\">erkläre</span> die Übung.",
      ruSentence: "Я объясняю упражнение.",
    },
    back: {
      de: "verdeutlichen",
      ru: "разъяснять / делать наглядным",
      deSentence: "Ich <span class=\"verb-red\">verdeutliche</span> die Übung.",
      ruSentence: "Я разъясняю упражнение.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sehen",
      ru: "видеть / смотреть",
      deSentence: "Ich <span class=\"verb-red\">sehe</span> das Meer.",
      ruSentence: "Я вижу море.",
    },
    back: {
      de: "blicken auf",
      ru: "смотреть на",
      deSentence: "Ich <span class=\"verb-red\">blicke</span> auf das Meer.",
      ruSentence: "Я смотрю на море.",
    },
  },
  {
    level: "A1",
    front: {
      de: "haben",
      ru: "иметь",
      deSentence: "Ich <span class=\"verb-red\">habe</span> ein Auto.",
      ruSentence: "У меня есть машина.",
    },
    back: {
      de: "besitzen",
      ru: "владеть / обладать",
      deSentence: "Ich <span class=\"verb-red\">besitze</span> ein Auto.",
      ruSentence: "Я владею машиной.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lieben",
      ru: "любить",
      deSentence: "Ich <span class=\"verb-red\">liebe</span> das Leben.",
      ruSentence: "Я люблю жизнь.",
    },
    back: {
      de: "genießen",
      ru: "наслаждаться",
      deSentence: "Ich <span class=\"verb-red\">genieße</span> das Leben.",
      ruSentence: "Я наслаждаюсь жизнью.",
    },
  },
  {
    level: "A2",
    front: {
      de: "wünschen",
      ru: "желать",
      deSentence: "Ich <span class=\"verb-red\">wünsche</span> mir ein Geschenk.",
      ruSentence: "Я желаю получить подарок.",
    },
    back: {
      de: "erhoffen",
      ru: "надеяться на / ожидать",
      deSentence: "Ich <span class=\"verb-red\">erhoffe</span> ein Geschenk.",
      ruSentence: "Я надеюсь на подарок.",
    },
  },
  {
    level: "A1",
    front: {
      de: "verstehen",
      ru: "понимать",
      deSentence: "Ich <span class=\"verb-red\">verstehe</span> dich.",
      ruSentence: "Я тебя понимаю.",
    },
    back: {
      de: "nachvollziehen",
      ru: "понимать / разделять (чьи-то чувства)",
      deSentence: "Ich kann dich <span class=\"verb-red\">nachvollziehen</span>.",
      ruSentence: "Я могу тебя понять.",
    },
  },
  {
    level: "A1",
    front: {
      de: "denken",
      ru: "думать",
      deSentence: "Ich <span class=\"verb-red\">denke</span> über das Leben <span class=\"verb-red\">nach</span>.",
      ruSentence: "Я размышляю о жизни.",
    },
    back: {
      de: "grübeln",
      ru: "раздумывать / ломать голову",
      deSentence: "Ich <span class=\"verb-red\">grüble</span> über das Leben.",
      ruSentence: "Я раздумываю над жизнью.",
    },
  },
  {
    level: "A1",
    front: {
      de: "verlieren",
      ru: "терять",
      deSentence: "Ich <span class=\"verb-red\">verliere</span> mein Geld.",
      ruSentence: "Я теряю деньги.",
    },
    back: {
      de: "einbüßen",
      ru: "терять / лишаться",
      deSentence: "Ich <span class=\"verb-red\">büße</span> m<span class=\"verb-red\">ein</span> Geld ein.",
      ruSentence: "Я теряю свои деньги.",
    },
  },
  {
    level: "A1",
    front: {
      de: "halten",
      ru: "держать",
      deSentence: "Ich <span class=\"verb-red\">halte</span> die Tasse.",
      ruSentence: "Я держу чашку.",
    },
    back: {
      de: "festhalten",
      ru: "крепко держать / удерживать",
      deSentence: "Ich <span class=\"verb-red\">halte</span> die Tasse <span class=\"verb-red\">fest</span>.",
      ruSentence: "Я крепко держу чашку.",
    },
  },
  {
    level: "A1",
    front: {
      de: "gehen",
      ru: "идти",
      deSentence: "Ich <span class=\"verb-red\">gehe</span> durch den Park.",
      ruSentence: "Я иду через парк.",
    },
    back: {
      de: "durchqueren",
      ru: "пересекать / проходить насквозь",
      deSentence: "Ich <span class=\"verb-red\">durchquere</span> den Park.",
      ruSentence: "Я пересекаю парк.",
    },
  },
  {
    level: "A1",
    front: {
      de: "stehen",
      ru: "стоять",
      deSentence: "Ich <span class=\"verb-red\">stehe</span> im Stau.",
      ruSentence: "Я стою в пробке.",
    },
    back: {
      de: "festsitzen",
      ru: "застревать / стоять на месте",
      deSentence: "Ich <span class=\"verb-red\">sitze</span> im Stau <span class=\"verb-red\">fest</span>.",
      ruSentence: "Я застрял в пробке.",
    },
  },
  {
    level: "A1",
    front: {
      de: "fahren",
      ru: "ехать",
      deSentence: "Ich <span class=\"verb-red\">fahre</span> mit dem Auto.",
      ruSentence: "Я еду на машине.",
    },
    back: {
      de: "unterwegs sein",
      ru: "быть в дороге / ехать",
      deSentence: "Ich bin mit dem Auto <span class=\"verb-red\">unterwegs</span>.",
      ruSentence: "Я в пути на машине.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lernen",
      ru: "учиться",
      deSentence: "Ich <span class=\"verb-red\">lerne</span> jeden Tag.",
      ruSentence: "Я учусь каждый день.",
    },
    back: {
      de: "sich weiterbilden",
      ru: "повышать квалификацию / самообразовываться",
      deSentence: "Ich <span class=\"verb-red\">bilde</span> mich jeden Tag <span class=\"verb-red\">weiter</span>.",
      ruSentence: "Я каждый день занимаюсь самообразованием.",
    },
  },
  {
    level: "A1",
    front: {
      de: "tragen",
      ru: "нести",
      deSentence: "Ich <span class=\"verb-red\">trage</span> schwere Taschen.",
      ruSentence: "Я несу тяжёлые сумки.",
    },
    back: {
      de: "schleppen",
      ru: "тащить / волочить (тяжёлое)",
      deSentence: "Ich <span class=\"verb-red\">schleppe</span> schwere Taschen.",
      ruSentence: "Я тащу тяжёлые сумки.",
    },
  },
  {
    level: "A1",
    front: {
      de: "helfen",
      ru: "помогать",
      deSentence: "Ich <span class=\"verb-red\">helfe</span> dem Mann.",
      ruSentence: "Я помогаю мужчине.",
    },
    back: {
      de: "beistehen",
      ru: "поддерживать / приходить на помощь",
      deSentence: "Ich <span class=\"verb-red\">stehe</span> dem Mann <span class=\"verb-red\">bei</span>.",
      ruSentence: "Я оказываю мужчине поддержку.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schauen",
      ru: "смотреть",
      deSentence: "Ich <span class=\"verb-red\">schaue</span> Fernsehen.",
      ruSentence: "Я смотрю телевизор.",
    },
    back: {
      de: "beobachten",
      ru: "наблюдать / следить",
      deSentence: "Ich <span class=\"verb-red\">beobachte</span> den Fernseher.",
      ruSentence: "Я наблюдаю за телевизором.",
    },
  },
  {
    level: "A1",
    front: {
      de: "gehen",
      ru: "входить / идти",
      deSentence: "Ich <span class=\"verb-red\">gehe</span> ins Zimmer.",
      ruSentence: "Я захожу в комнату.",
    },
    back: {
      de: "eintreten",
      ru: "входить / заходить",
      deSentence: "Ich <span class=\"verb-red\">trete</span> ins Zimmer <span class=\"verb-red\">ein</span>.",
      ruSentence: "Я вхожу в комнату.",
    },
  },
  {
    level: "A1",
    front: {
      de: "leben",
      ru: "жить",
      deSentence: "Ich <span class=\"verb-red\">lebe</span> allein.",
      ruSentence: "Я живу один.",
    },
    back: {
      de: "existieren",
      ru: "существовать / жить",
      deSentence: "Ich <span class=\"verb-red\">existiere</span> allein.",
      ruSentence: "Я живу один.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sagen",
      ru: "говорить / произносить",
      deSentence: "Ich <span class=\"verb-red\">sage</span> die Antwort.",
      ruSentence: "Я говорю ответ.",
    },
    back: {
      de: "aussprechen",
      ru: "произносить / высказывать",
      deSentence: "Ich <span class=\"verb-red\">spreche</span> die Antwort <span class=\"verb-red\">aus</span>.",
      ruSentence: "Я произношу ответ.",
    },
  },
  {
    level: "A2",
    front: {
      de: "ziehen",
      ru: "переезжать",
      deSentence: "Ich <span class=\"verb-red\">ziehe</span> in eine neue Wohnung.",
      ruSentence: "Я переезжаю в новую квартиру.",
    },
    back: {
      de: "umziehen",
      ru: "переезжать (на новое место)",
      deSentence: "Ich <span class=\"verb-red\">ziehe</span> in eine neue Wohnung <span class=\"verb-red\">um</span>.",
      ruSentence: "Я переезжаю в новую квартиру.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lassen",
      ru: "оставлять",
      deSentence: "Ich <span class=\"verb-red\">lasse</span> das Buch hier.",
      ruSentence: "Я оставляю книгу здесь.",
    },
    back: {
      de: "zurücklassen",
      ru: "оставлять после себя",
      deSentence: "Ich <span class=\"verb-red\">lasse</span> das Buch <span class=\"verb-red\">zurück</span>.",
      ruSentence: "Я оставляю книгу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "laufen",
      ru: "бежать",
      deSentence: "Ich <span class=\"verb-red\">laufe</span> schnell.",
      ruSentence: "Я быстро бегу.",
    },
    back: {
      de: "rasen",
      ru: "мчаться / нестись",
      deSentence: "Ich <span class=\"verb-red\">rase</span>.",
      ruSentence: "Я мчусь.",
    },
  },
  {
    level: "A2",
    front: {
      de: "denken",
      ru: "думать",
      deSentence: "Ich <span class=\"verb-red\">denke</span> positiv.",
      ruSentence: "Я мыслю позитивно.",
    },
    back: {
      de: "positiv einstellen",
      ru: "настраивать на позитив",
      deSentence: "Ich <span class=\"verb-red\">stelle</span> mich positiv <span class=\"verb-red\">ein</span>.",
      ruSentence: "Я настраиваюсь позитивно.",
    },
  },
  {
    level: "A1",
    front: {
      de: "reden",
      ru: "говорить / общаться",
      deSentence: "Ich <span class=\"verb-red\">rede</span> mit ihr.",
      ruSentence: "Я разговариваю с ней.",
    },
    back: {
      de: "kommunizieren",
      ru: "общаться / коммуницировать",
      deSentence: "Ich <span class=\"verb-red\">kommuniziere</span> mit ihr.",
      ruSentence: "Я общаюсь с ней.",
    },
  },
  {
    level: "A2",
    front: {
      de: "machen",
      ru: "делать / создавать",
      deSentence: "Ich <span class=\"verb-red\">mache</span> Lärm.",
      ruSentence: "Я шумлю.",
    },
    back: {
      de: "verursachen",
      ru: "вызывать / причинять",
      deSentence: "Ich <span class=\"verb-red\">verursache</span> Lärm.",
      ruSentence: "Я создаю шум.",
    },
  },
  {
    level: "A1",
    front: {
      de: "stellen",
      ru: "задавать (вопрос)",
      deSentence: "Ich <span class=\"verb-red\">stelle</span> eine Frage.",
      ruSentence: "Я задаю вопрос.",
    },
    back: {
      de: "formulieren",
      ru: "формулировать",
      deSentence: "Ich <span class=\"verb-red\">formuliere</span> eine Frage.",
      ruSentence: "Я формулирую вопрос.",
    },
  },
  {
    level: "A1",
    front: {
      de: "antworten",
      ru: "отвечать",
      deSentence: "Ich <span class=\"verb-red\">antworte</span> ehrlich.",
      ruSentence: "Я отвечаю честно.",
    },
    back: {
      de: "erwidern",
      ru: "отвечать / возражать",
      deSentence: "Ich <span class=\"verb-red\">erwidere</span> ehrlich.",
      ruSentence: "Я отвечаю честно.",
    },
  },
  {
    level: "A1",
    front: {
      de: "rufen",
      ru: "кричать / звать",
      deSentence: "Ich <span class=\"verb-red\">rufe</span> laut.",
      ruSentence: "Я громко кричу.",
    },
    back: {
      de: "schreien",
      ru: "кричать",
      deSentence: "Ich <span class=\"verb-red\">schreie</span> laut.",
      ruSentence: "Я громко кричу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "wissen",
      ru: "знать",
      deSentence: "Ich <span class=\"verb-red\">weiß</span> die Lösung.",
      ruSentence: "Я знаю решение.",
    },
    back: {
      de: "kennen",
      ru: "знать / быть знакомым",
      deSentence: "Ich <span class=\"verb-red\">kenne</span> die Lösung.",
      ruSentence: "Я знаю решение.",
    },
  },
  {
    level: "A1",
    front: {
      de: "bauen",
      ru: "строить / собирать",
      deSentence: "Ich <span class=\"verb-red\">baue</span> ein Regal.",
      ruSentence: "Я собираю полку.",
    },
    back: {
      de: "konstruieren",
      ru: "конструировать / собирать",
      deSentence: "Ich <span class=\"verb-red\">konstruiere</span> ein Regal.",
      ruSentence: "Я конструирую полку.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schreiben",
      ru: "писать",
      deSentence: "Ich <span class=\"verb-red\">schreibe</span> einen Aufsatz.",
      ruSentence: "Я пишу сочинение.",
    },
    back: {
      de: "verfassen",
      ru: "составлять / писать",
      deSentence: "Ich <span class=\"verb-red\">verfasse</span> einen Aufsatz.",
      ruSentence: "Я пишу сочинение.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sagen",
      ru: "говорить / произносить",
      deSentence: "Ich <span class=\"verb-red\">sage</span> ein Wort.",
      ruSentence: "Я говорю слово.",
    },
    back: {
      de: "äußern",
      ru: "произносить / высказывать",
      deSentence: "Ich <span class=\"verb-red\">äußere</span> ein Wort.",
      ruSentence: "Я произношу слово.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sehen",
      ru: "видеть",
      deSentence: "Ich <span class=\"verb-red\">sehe</span> das Haus.",
      ruSentence: "Я вижу дом.",
    },
    back: {
      de: "erkennen",
      ru: "узнавать / различать",
      deSentence: "Ich <span class=\"verb-red\">erkenne</span> das Haus.",
      ruSentence: "Я узнаю дом.",
    },
  },
  {
    level: "A1",
    front: {
      de: "halten",
      ru: "держать",
      deSentence: "Ich <span class=\"verb-red\">halte</span> das Kind.",
      ruSentence: "Я держу ребёнка.",
    },
    back: {
      de: "umarmen",
      ru: "обнимать",
      deSentence: "Ich <span class=\"verb-red\">umarme</span> das Kind.",
      ruSentence: "Я обнимаю ребёнка.",
    },
  },
  {
    level: "A1",
    front: {
      de: "bringen",
      ru: "приносить",
      deSentence: "Ich <span class=\"verb-red\">bringe</span> das Geschenk.",
      ruSentence: "Я приношу подарок.",
    },
    back: {
      de: "liefern",
      ru: "доставлять / приносить",
      deSentence: "Ich <span class=\"verb-red\">liefere</span> das Geschenk.",
      ruSentence: "Я доставляю подарок.",
    },
  },
  {
    level: "A1",
    front: {
      de: "tragen",
      ru: "носить (одежду)",
      deSentence: "Ich <span class=\"verb-red\">trage</span> ein Kleid.",
      ruSentence: "Я ношу платье.",
    },
    back: {
      de: "anziehen",
      ru: "надевать",
      deSentence: "Ich <sp<span class=\"verb-red\">an</span> class=\"verb-red\">ziehe</span> ein Kleid an.",
      ruSentence: "Я надеваю платье.",
    },
  },
  {
    level: "A1",
    front: {
      de: "kochen",
      ru: "варить / готовить",
      deSentence: "Ich <span class=\"verb-red\">koche</span> Suppe.",
      ruSentence: "Я варю суп.",
    },
    back: {
      de: "zubereiten",
      ru: "приготавливать",
      deSentence: "Ich <span class=\"verb-red\">bereite</span> Suppe <span class=\"verb-red\">zu</span>.",
      ruSentence: "Я приготавливаю суп.",
    },
  },
  {
    level: "A1",
    front: {
      de: "suchen",
      ru: "искать",
      deSentence: "Ich <span class=\"verb-red\">suche</span> den Schlüssel.",
      ruSentence: "Я ищу ключ.",
    },
    back: {
      de: "durchsuchen",
      ru: "обыскивать / тщательно искать",
      deSentence: "Ich <span class=\"verb-red\">durchsuche</span> das Zimmer.",
      ruSentence: "Я обыскиваю комнату.",
    },
  },
  {
    level: "A1",
    front: {
      de: "finden",
      ru: "находить",
      deSentence: "Ich <span class=\"verb-red\">finde</span> die Lösung.",
      ruSentence: "Я нахожу решение.",
    },
    back: {
      de: "herausfinden",
      ru: "выяснять / находить",
      deSentence: "Ich <span class=\"verb-red\">finde</span> die Lösung <span class=\"verb-red\">heraus</span>.",
      ruSentence: "Я нахожу решение.",
    },
  },
  {
    level: "A1",
    front: {
      de: "laufen",
      ru: "идти / шагать",
      deSentence: "Ich <span class=\"verb-red\">laufe</span> zur Schule.",
      ruSentence: "Я иду в школу.",
    },
    back: {
      de: "marschieren",
      ru: "маршировать / бодро идти",
      deSentence: "Ich <span class=\"verb-red\">marschiere</span> zur Schule.",
      ruSentence: "Я бодро шагаю в школу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lesen",
      ru: "читать",
      deSentence: "Ich <span class=\"verb-red\">lese</span> die Zeitung.",
      ruSentence: "Я читаю газету.",
    },
    back: {
      de: "überfliegen",
      ru: "бегло просматривать",
      deSentence: "Ich <span class=\"verb-red\">überfliege</span> die Zeitung.",
      ruSentence: "Я бегло просматриваю газету.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sagen",
      ru: "называть / говорить",
      deSentence: "Ich <span class=\"verb-red\">sage</span> meinen Namen.",
      ruSentence: "Я называю своё имя.",
    },
    back: {
      de: "nennen",
      ru: "называть",
      deSentence: "Ich <span class=\"verb-red\">nenne</span> meinen Namen.",
      ruSentence: "Я называю своё имя.",
    },
  },
  {
    level: "A1",
    front: {
      de: "kommen",
      ru: "приходить",
      deSentence: "Ich <span class=\"verb-red\">komme</span> spät.",
      ruSentence: "Я прихожу поздно.",
    },
    back: {
      de: "erscheinen",
      ru: "появляться / приходить",
      deSentence: "Ich <span class=\"verb-red\">erscheine</span> spät.",
      ruSentence: "Я появляюсь поздно.",
    },
  },
  {
    level: "A1",
    front: {
      de: "stehen",
      ru: "стоять",
      deSentence: "Ich <span class=\"verb-red\">stehe</span> auf dem Balkon.",
      ruSentence: "Я стою на балконе.",
    },
    back: {
      de: "sich aufhalten",
      ru: "находиться / пребывать",
      deSentence: "Ich <span class=\"verb-red\">halte</span> mich <span class=\"verb-red\">auf</span> dem Balkon auf.",
      ruSentence: "Я нахожусь на балконе.",
    },
  },
  {
    level: "A1",
    front: {
      de: "nehmen",
      ru: "ехать (на транспорте) / брать",
      deSentence: "Ich <span class=\"verb-red\">nehme</span> den Bus.",
      ruSentence: "Я еду на автобусе.",
    },
    back: {
      de: "benutzen",
      ru: "пользоваться / ехать на",
      deSentence: "Ich <span class=\"verb-red\">benutze</span> den Bus.",
      ruSentence: "Я пользуюсь автобусом.",
    },
  },
  {
    level: "A1",
    front: {
      de: "helfen",
      ru: "помогать",
      deSentence: "Ich <span class=\"verb-red\">helfe</span> dir.",
      ruSentence: "Я помогаю тебе.",
    },
    back: {
      de: "unterstützen",
      ru: "поддерживать",
      deSentence: "Ich <span class=\"verb-red\">unterstütze</span> dich.",
      ruSentence: "Я поддерживаю тебя.",
    },
  },
  {
    level: "A1",
    front: {
      de: "legen",
      ru: "класть",
      deSentence: "Ich <span class=\"verb-red\">lege</span> das Buch <span class=\"verb-red\">hin</span>.",
      ruSentence: "Я кладу книгу.",
    },
    back: {
      de: "platzieren",
      ru: "размещать / класть",
      deSentence: "Ich <span class=\"verb-red\">platziere</span> das Buch.",
      ruSentence: "Я размещаю книгу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "steigen",
      ru: "выходить / подниматься",
      deSentence: "Ich <span class=\"verb-red\">steige</span> aus dem Bus.",
      ruSentence: "Я выхожу из автобуса.",
    },
    back: {
      de: "aussteigen",
      ru: "выходить (из транспорта)",
      deSentence: "Ich <span class=\"verb-red\">steige</span> <span class=\"verb-red\">aus</span> dem Bus aus.",
      ruSentence: "Я выхожу из автобуса.",
    },
  },
  {
    level: "A1",
    front: {
      de: "fahren",
      ru: "ездить",
      deSentence: "Ich <span class=\"verb-red\">fahre</span> zur Arbeit.",
      ruSentence: "Я езжу на работу.",
    },
    back: {
      de: "pendeln",
      ru: "ездить на работу (регулярно)",
      deSentence: "Ich <span class=\"verb-red\">pendle</span> zur Arbeit.",
      ruSentence: "Я регулярно езжу на работу.",
    },
  },
  {
    level: "A1",
    front: {
      de: "essen",
      ru: "есть",
      deSentence: "Ich <span class=\"verb-red\">esse</span> Brot.",
      ruSentence: "Я ем хлеб.",
    },
    back: {
      de: "frühstücken",
      ru: "завтракать",
      deSentence: "Ich <span class=\"verb-red\">frühstücke</span> mit Brot.",
      ruSentence: "Я завтракаю хлебом.",
    },
  },
  {
    level: "A1",
    front: {
      de: "gehen",
      ru: "идти",
      deSentence: "Ich <span class=\"verb-red\">gehe</span> in die Küche.",
      ruSentence: "Я иду на кухню.",
    },
    back: {
      de: "sich begeben",
      ru: "направляться",
      deSentence: "Ich <span class=\"verb-red\">begebe</span> mich in die Küche.",
      ruSentence: "Я направляюсь на кухню.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sagen",
      ru: "говорить",
      deSentence: "Ich <span class=\"verb-red\">sage</span> etwas Wichtiges.",
      ruSentence: "Я говорю что-то важное.",
    },
    back: {
      de: "betonen",
      ru: "подчёркивать / выделять",
      deSentence: "Ich <span class=\"verb-red\">betone</span> etwas Wichtiges.",
      ruSentence: "Я подчёркиваю что-то важное.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sehen",
      ru: "видеть / смотреть",
      deSentence: "Ich <span class=\"verb-red\">sehe</span> die Sonne.",
      ruSentence: "Я вижу солнце.",
    },
    back: {
      de: "beobachten",
      ru: "наблюдать",
      deSentence: "Ich <span class=\"verb-red\">beobachte</span> die Sonne.",
      ruSentence: "Я наблюдаю за солнцем.",
    },
  },
  {
    level: "A1",
    front: {
      de: "warten",
      ru: "ждать",
      deSentence: "Ich <span class=\"verb-red\">warte</span> lange.",
      ruSentence: "Я долго жду.",
    },
    back: {
      de: "verzögern",
      ru: "задерживать / оттягивать",
      deSentence: "Ich <span class=\"verb-red\">verzögere</span> den Start.",
      ruSentence: "Я задерживаю старт.",
    },
  },
  {
    level: "A2",
    front: {
      de: "denken",
      ru: "думать / размышлять",
      deSentence: "Ich <span class=\"verb-red\">denke</span> über dich <span class=\"verb-red\">nach</span>.",
      ruSentence: "Я размышляю о тебе.",
    },
    back: {
      de: "sinnieren",
      ru: "предаваться раздумьям / размышлять",
      deSentence: "Ich <span class=\"verb-red\">sinniere</span> über dich.",
      ruSentence: "Я размышляю о тебе.",
    },
  },
  {
    level: "A1",
    front: {
      de: "arbeiten",
      ru: "работать",
      deSentence: "Ich <span class=\"verb-red\">arbeite</span> heute.",
      ruSentence: "Я сегодня работаю.",
    },
    back: {
      de: "beschäftigt sein",
      ru: "быть занятым работой",
      deSentence: "Ich bin heute <span class=\"verb-red\">beschäftigt</span>.",
      ruSentence: "Сегодня я занят.",
    },
  },
  {
    level: "A1",
    front: {
      de: "fragen",
      ru: "спрашивать",
      deSentence: "Ich <span class=\"verb-red\">frage</span> etwas.",
      ruSentence: "Я о чём-то спрашиваю.",
    },
    back: {
      de: "sich interessieren für",
      ru: "интересоваться чем-либо",
      deSentence: "Ich <span class=\"verb-red\">interessiere</span> mich für etwas.",
      ruSentence: "Я чем-то интересуюсь.",
    },
  },
  {
    level: "A2",
    front: {
      de: "antworten",
      ru: "отвечать",
      deSentence: "Ich <span class=\"verb-red\">antworte</span> auf die E-Mail.",
      ruSentence: "Я отвечаю на письмо.",
    },
    back: {
      de: "reagieren",
      ru: "реагировать / отвечать",
      deSentence: "Ich <span class=\"verb-red\">reagiere</span> auf die E-Mail.",
      ruSentence: "Я реагирую на письмо.",
    },
  },
  {
    level: "A1",
    front: {
      de: "spielen",
      ru: "играть",
      deSentence: "Ich <span class=\"verb-red\">spiele</span> Karten.",
      ruSentence: "Я играю в карты.",
    },
    back: {
      de: "sich vergnügen",
      ru: "развлекаться / проводить время за игрой",
      deSentence: "Ich <span class=\"verb-red\">vergnüge</span> mich mit Karten.",
      ruSentence: "Я развлекаюсь за картами.",
    },
  },
  {
    level: "A1",
    front: {
      de: "ziehen",
      ru: "тянуть",
      deSentence: "Ich <span class=\"verb-red\">ziehe</span> die Tür.",
      ruSentence: "Я тяну дверь.",
    },
    back: {
      de: "öffnen",
      ru: "открывать",
      deSentence: "Ich <span class=\"verb-red\">öffne</span> die Tür.",
      ruSentence: "Я открываю дверь.",
    },
  },
  {
    level: "A2",
    front: {
      de: "stehen",
      ru: "стоять",
      deSentence: "Ich <span class=\"verb-red\">stehe</span> im Weg.",
      ruSentence: "Я стою на пути.",
    },
    back: {
      de: "blockieren",
      ru: "блокировать / преграждать",
      deSentence: "Ich <span class=\"verb-red\">blockiere</span> den Weg.",
      ruSentence: "Я преграждаю путь.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hören",
      ru: "слышать",
      deSentence: "Ich <span class=\"verb-red\">höre</span> einen Ton.",
      ruSentence: "Я слышу звук.",
    },
    back: {
      de: "erlauschen",
      ru: "услышать / подслушать звук",
      deSentence: "Ich <span class=\"verb-red\">erlausche</span> einen Ton.",
      ruSentence: "Я улавливаю звук.",
    },
  },
  {
    level: "A2",
    front: {
      de: "fragen",
      ru: "спрашивать",
      deSentence: "Ich <span class=\"verb-red\">frage</span> den Mann.",
      ruSentence: "Я спрашиваю мужчину.",
    },
    back: {
      de: "sich wenden an",
      ru: "обращаться к кому-либо",
      deSentence: "Ich <span class=\"verb-red\">wende</span> mich an den Mann.",
      ruSentence: "Я обращаюсь к мужчине.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sagen",
      ru: "говорить",
      deSentence: "Ich <span class=\"verb-red\">sage</span> nichts.",
      ruSentence: "Я ничего не говорю.",
    },
    back: {
      de: "schweigen",
      ru: "молчать",
      deSentence: "Ich <span class=\"verb-red\">schweige</span>.",
      ruSentence: "Я молчу.",
    },
  },
  {
    level: "A2",
    front: {
      de: "nehmen",
      ru: "принимать",
      deSentence: "Ich <sp<span class=\"verb-red\">an</span> class=\"verb-red\">nehme</span> das Angebot an.",
      ruSentence: "Я принимаю предложение.",
    },
    back: {
      de: "akzeptieren",
      ru: "принимать / соглашаться",
      deSentence: "Ich <span class=\"verb-red\">akzeptiere</span> das Angebot.",
      ruSentence: "Я принимаю предложение.",
    },
  },
  {
    level: "A2",
    front: {
      de: "verstehen",
      ru: "понимать",
      deSentence: "Ich <span class=\"verb-red\">verstehe</span> die Sprache.",
      ruSentence: "Я понимаю язык.",
    },
    back: {
      de: "beherrschen",
      ru: "владеть (языком)",
      deSentence: "Ich <span class=\"verb-red\">beherrsche</span> die Sprache.",
      ruSentence: "Я владею языком.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lernen",
      ru: "учить",
      deSentence: "Ich <span class=\"verb-red\">lerne</span> neue Wörter.",
      ruSentence: "Я учу новые слова.",
    },
    back: {
      de: "sich aneignen",
      ru: "усваивать / изучать",
      deSentence: "Ich <sp<span class=\"verb-red\">an</span> class=\"verb-red\">eigne</span> mir neue Wörter an.",
      ruSentence: "Я усваиваю новые слова.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sitzen",
      ru: "сидеть",
      deSentence: "Ich <span class=\"verb-red\">sitze</span> still.",
      ruSentence: "Я сижу тихо.",
    },
    back: {
      de: "verharren",
      ru: "замирать / оставаться неподвижным",
      deSentence: "Ich <span class=\"verb-red\">verharre</span> still.",
      ruSentence: "Я сижу неподвижно.",
    },
  },
  {
    level: "A2",
    front: {
      de: "essen",
      ru: "есть",
      deSentence: "Ich <span class=\"verb-red\">esse</span> ein Stück Kuchen.",
      ruSentence: "Я ем кусок торта.",
    },
    back: {
      de: "naschen",
      ru: "лакомиться / есть сладкое",
      deSentence: "Ich <span class=\"verb-red\">nasche</span> ein Stück Kuchen.",
      ruSentence: "Я лакомлюсь кусочком торта.",
    },
  },
  {
    level: "A2",
    front: {
      de: "tragen",
      ru: "нести (ответственность)",
      deSentence: "Ich <span class=\"verb-red\">trage</span> Verantwortung.",
      ruSentence: "Я несу ответственность.",
    },
    back: {
      de: "übernehmen",
      ru: "брать на себя (ответственность)",
      deSentence: "Ich <span class=\"verb-red\">übernehme</span> Verantwortung.",
      ruSentence: "Я беру на себя ответственность.",
    },
  },
  {
    level: "A1",
    front: {
      de: "reisen",
      ru: "путешествовать",
      deSentence: "Ich <span class=\"verb-red\">reise</span> viel.",
      ruSentence: "Я много путешествую.",
    },
    back: {
      de: "sich bewegen",
      ru: "двигаться / перемещаться",
      deSentence: "Ich <span class=\"verb-red\">bewege</span> mich viel.",
      ruSentence: "Я много перемещаюсь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "suchen",
      ru: "искать",
      deSentence: "Ich <span class=\"verb-red\">suche</span> meine Tasche.",
      ruSentence: "Я ищу свою сумку.",
    },
    back: {
      de: "nachschauen",
      ru: "посмотреть / поискать",
      deSentence: "Ich <span class=\"verb-red\">schaue</span> nach meiner Tasche.",
      ruSentence: "Я смотрю, где моя сумка.",
    },
  },
  {
    level: "A2",
    front: {
      de: "antworten",
      ru: "отвечать",
      deSentence: "Ich <span class=\"verb-red\">antworte</span> nicht sofort.",
      ruSentence: "Я отвечаю не сразу.",
    },
    back: {
      de: "zögern",
      ru: "медлить / колебаться",
      deSentence: "Ich <span class=\"verb-red\">zögere</span> mit der Antwort.",
      ruSentence: "Я медлю с ответом.",
    },
  },
  {
    level: "A1",
    front: {
      de: "gut",
      ru: "хороший / вкусный",
      deSentence: "Der Kaffee schmeckt <span class=\"verb-red\">gut</span>.",
      ruSentence: "Кофе вкусный.",
    },
    back: {
      de: "ausgezeichnet",
      ru: "отличный / превосходный",
      deSentence: "Der Kaffee schmeckt <span class=\"verb-red\">ausgezeichnet</span> wie aus Italien.",
      ruSentence: "Кофе превосходный, прямо как из Италии.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schlecht",
      ru: "плохой",
      deSentence: "Das Wetter ist heute <span class=\"verb-red\">schlecht</span>.",
      ruSentence: "Погода сегодня плохая.",
    },
    back: {
      de: "katastrophal",
      ru: "катастрофический",
      deSentence: "Das Wetter ist heute <span class=\"verb-red\">katastrophal</span>: Sturm und Regen.",
      ruSentence: "Погода сегодня катастрофическая — шторм и дождь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "groß",
      ru: "большой",
      deSentence: "Der Hund ist <span class=\"verb-red\">groß</span>.",
      ruSentence: "Собака большая.",
    },
    back: {
      de: "riesig",
      ru: "огромный / гигантский",
      deSentence: "Der Hund ist <span class=\"verb-red\">riesig</span>, fast wie ein Bär.",
      ruSentence: "Собака огромная, почти как медведь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "klein",
      ru: "маленький",
      deSentence: "Mein Zimmer ist <span class=\"verb-red\">klein</span>.",
      ruSentence: "Моя комната маленькая.",
    },
    back: {
      de: "winzig",
      ru: "крошечный",
      deSentence: "Mein Zimmer ist <span class=\"verb-red\">winzig</span>, ich stoße überall an.",
      ruSentence: "Моя комната крошечная, я всюду натыкаюсь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schön",
      ru: "красивый",
      deSentence: "Der Garten ist <span class=\"verb-red\">schön</span>.",
      ruSentence: "Сад красивый.",
    },
    back: {
      de: "atemberaubend",
      ru: "захватывающий дух / потрясающий",
      deSentence: "Der Garten ist <span class=\"verb-red\">atemberaubend</span> bei Sonnenuntergang.",
      ruSentence: "На закате сад потрясающий.",
    },
  },
  {
    level: "A1",
    front: {
      de: "alt",
      ru: "старый",
      deSentence: "Die Uhr ist <span class=\"verb-red\">alt</span>.",
      ruSentence: "Часы старые.",
    },
    back: {
      de: "historisch",
      ru: "исторический",
      deSentence: "Die Uhr ist <span class=\"verb-red\">historisch</span> und hat großen Wert.",
      ruSentence: "Часы исторические и представляют большую ценность.",
    },
  },
  {
    level: "A1",
    front: {
      de: "neu",
      ru: "новый",
      deSentence: "Das Handy ist <span class=\"verb-red\">neu</span>.",
      ruSentence: "Телефон новый.",
    },
    back: {
      de: "innovativ",
      ru: "инновационный",
      deSentence: "Das neue Handy ist technisch sehr <span class=\"verb-red\">innovativ</span>.",
      ruSentence: "Новый телефон технически очень инновационный.",
    },
  },
  {
    level: "A1",
    front: {
      de: "langsam",
      ru: "медленный",
      deSentence: "Mein PC ist <span class=\"verb-red\">langsam</span>.",
      ruSentence: "Мой ПК медленный.",
    },
    back: {
      de: "träge",
      ru: "медлительный / тормозящий",
      deSentence: "Mein PC ist <span class=\"verb-red\">träge</span> und braucht Minuten zum Starten.",
      ruSentence: "Мой ПК тормозит и запускается несколько минут.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schnell",
      ru: "быстрый",
      deSentence: "Das Auto ist <span class=\"verb-red\">schnell</span>.",
      ruSentence: "Машина быстрая.",
    },
    back: {
      de: "blitzschnell",
      ru: "молниеносный",
      deSentence: "Das Auto beschleunigt <span class=\"verb-red\">blitzschnell</span> auf 100 km/h.",
      ruSentence: "Машина молниеносно разгоняется до 100 км/ч.",
    },
  },
  {
    level: "A1",
    front: {
      de: "nett",
      ru: "милый / любезный",
      deSentence: "Die Lehrerin ist <span class=\"verb-red\">nett</span>.",
      ruSentence: "Учительница милая.",
    },
    back: {
      de: "zuvorkommend",
      ru: "предупредительный / любезный",
      deSentence: "Die Lehrerin war äußerst <span class=\"verb-red\">zuvorkommend</span> und hilfsbereit.",
      ruSentence: "Учительница была крайне предупредительной и отзывчивой.",
    },
  },
  {
    level: "A1",
    front: {
      de: "ruhig",
      ru: "спокойный / тихий",
      deSentence: "Der See ist <span class=\"verb-red\">ruhig</span>.",
      ruSentence: "Озеро спокойное.",
    },
    back: {
      de: "friedlich",
      ru: "мирный / умиротворённый",
      deSentence: "Der See liegt <span class=\"verb-red\">friedlich</span> im Abendlicht.",
      ruSentence: "Озеро мирно лежит в вечернем свете.",
    },
  },
  {
    level: "A1",
    front: {
      de: "laut",
      ru: "громкий",
      deSentence: "Die Musik ist <span class=\"verb-red\">laut</span>.",
      ruSentence: "Музыка громкая.",
    },
    back: {
      de: "ohrenbetäubend",
      ru: "оглушительный",
      deSentence: "Die Musik war <span class=\"verb-red\">ohrenbetäubend</span> und unangenehm.",
      ruSentence: "Музыка была оглушительной и неприятной.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sauber",
      ru: "чистый",
      deSentence: "Die Küche ist <span class=\"verb-red\">sauber</span>.",
      ruSentence: "Кухня чистая.",
    },
    back: {
      de: "makellos",
      ru: "безупречный / безукоризненно чистый",
      deSentence: "Die Küche ist <span class=\"verb-red\">makellos</span> wie neu.",
      ruSentence: "Кухня безупречна, как новая.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schmutzig",
      ru: "грязный",
      deSentence: "Der Boden ist <span class=\"verb-red\">schmutzig</span>.",
      ruSentence: "Пол грязный.",
    },
    back: {
      de: "verdreckt",
      ru: "испачканный / заляпанный",
      deSentence: "Der Boden war völlig <span class=\"verb-red\">verdreckt</span> nach dem Regen.",
      ruSentence: "После дождя пол был совершенно грязным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "müde",
      ru: "уставший",
      deSentence: "Ich bin <span class=\"verb-red\">müde</span>.",
      ruSentence: "Я устал.",
    },
    back: {
      de: "erschöpft",
      ru: "измождённый / истощённый",
      deSentence: "Ich bin völlig <span class=\"verb-red\">erschöpft</span> vom Wandern.",
      ruSentence: "Я совершенно вымотался от похода.",
    },
  },
  {
    level: "A1",
    front: {
      de: "wach",
      ru: "бодрый / неспящий",
      deSentence: "Ich bin <span class=\"verb-red\">wach</span>.",
      ruSentence: "Я не сплю / бодрствую.",
    },
    back: {
      de: "energiegeladen",
      ru: "полный энергии / заряженный энергией",
      deSentence: "Ich bin heute früh <span class=\"verb-red\">energiegeladen</span> aufgestanden.",
      ruSentence: "Сегодня утром я встал полным энергии.",
    },
  },
  {
    level: "A1",
    front: {
      de: "freundlich",
      ru: "дружелюбный",
      deSentence: "Der Nachbar ist <span class=\"verb-red\">freundlich</span>.",
      ruSentence: "Сосед дружелюбный.",
    },
    back: {
      de: "herzlich",
      ru: "сердечный / радушный",
      deSentence: "Der Nachbar begrüßte uns <span class=\"verb-red\">herzlich</span> mit einem Lächeln.",
      ruSentence: "Сосед сердечно поприветствовал нас с улыбкой.",
    },
  },
  {
    level: "A1",
    front: {
      de: "unfreundlich",
      ru: "недружелюбный",
      deSentence: "Die Frau war <span class=\"verb-red\">unfreundlich</span>.",
      ruSentence: "Женщина была недружелюбной.",
    },
    back: {
      de: "grob",
      ru: "грубый",
      deSentence: "Die Frau antwortete <span class=\"verb-red\">grob</span> und genervt.",
      ruSentence: "Женщина ответила грубо и с раздражением.",
    },
  },
  {
    level: "A1",
    front: {
      de: "glücklich",
      ru: "счастливый",
      deSentence: "Sie ist <span class=\"verb-red\">glücklich</span>.",
      ruSentence: "Она счастлива.",
    },
    back: {
      de: "überglücklich",
      ru: "безмерно счастливый",
      deSentence: "Sie war <span class=\"verb-red\">überglücklich</span> über das Ergebnis.",
      ruSentence: "Она была безмерно счастлива результату.",
    },
  },
  {
    level: "A1",
    front: {
      de: "traurig",
      ru: "грустный",
      deSentence: "Ich bin <span class=\"verb-red\">traurig</span>.",
      ruSentence: "Мне грустно.",
    },
    back: {
      de: "niedergeschlagen",
      ru: "подавленный / удручённый",
      deSentence: "Ich war <span class=\"verb-red\">niedergeschlagen</span> nach dem Gespräch.",
      ruSentence: "Я был подавлен после разговора.",
    },
  },
  {
    level: "A1",
    front: {
      de: "einfach",
      ru: "простой",
      deSentence: "Die Lösung ist <span class=\"verb-red\">einfach</span>.",
      ruSentence: "Решение простое.",
    },
    back: {
      de: "unkompliziert",
      ru: "несложный / беспроблемный",
      deSentence: "Die Anmeldung verlief völlig <span class=\"verb-red\">unkompliziert</span>.",
      ruSentence: "Регистрация прошла совершенно просто.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schwer",
      ru: "трудный / сложный",
      deSentence: "Die Aufgabe ist <span class=\"verb-red\">schwer</span>.",
      ruSentence: "Задание трудное.",
    },
    back: {
      de: "herausfordernd",
      ru: "сложный / бросающий вызов",
      deSentence: "Die Aufgabe war sehr <span class=\"verb-red\">herausfordernd</span>, aber machbar.",
      ruSentence: "Задание было сложным, но выполнимым.",
    },
  },
  {
    level: "A1",
    front: {
      de: "billig",
      ru: "дешёвый",
      deSentence: "Das Buch war <span class=\"verb-red\">billig</span>.",
      ruSentence: "Книга была дешёвой.",
    },
    back: {
      de: "preiswert",
      ru: "недорогой / выгодный по цене",
      deSentence: "Das Buch war <span class=\"verb-red\">preiswert</span> und dennoch hochwertig.",
      ruSentence: "Книга была недорогой и при этом качественной.",
    },
  },
  {
    level: "A1",
    front: {
      de: "teuer",
      ru: "дорогой",
      deSentence: "Das Ticket war <span class=\"verb-red\">teuer</span>.",
      ruSentence: "Билет был дорогим.",
    },
    back: {
      de: "überteuert",
      ru: "завышенный в цене / чересчур дорогой",
      deSentence: "Das Ticket war <span class=\"verb-red\">überteuert</span> für diese Leistung.",
      ruSentence: "Билет был завышен по цене для такой услуги.",
    },
  },
  {
    level: "A1",
    front: {
      de: "heiß",
      ru: "горячий",
      deSentence: "Der Tee ist <span class=\"verb-red\">heiß</span>.",
      ruSentence: "Чай горячий.",
    },
    back: {
      de: "glühend",
      ru: "раскалённый / обжигающий",
      deSentence: "Der Tee war <span class=\"verb-red\">glühend</span>, ich konnte ihn kaum trinken.",
      ruSentence: "Чай был обжигающе горячим, я едва мог его пить.",
    },
  },
  {
    level: "A1",
    front: {
      de: "kalt",
      ru: "холодный",
      deSentence: "Das Wasser ist <span class=\"verb-red\">kalt</span>.",
      ruSentence: "Вода холодная.",
    },
    back: {
      de: "eisig",
      ru: "ледяной",
      deSentence: "Das Wasser war <span class=\"verb-red\">eisig</span>, fast gefroren.",
      ruSentence: "Вода была ледяной, почти замёрзшей.",
    },
  },
  {
    level: "A1",
    front: {
      de: "interessant",
      ru: "интересный",
      deSentence: "Der Film war <span class=\"verb-red\">interessant</span>.",
      ruSentence: "Фильм был интересным.",
    },
    back: {
      de: "fesselnd",
      ru: "захватывающий",
      deSentence: "Der Film war <span class=\"verb-red\">fesselnd</span>, ich konnte nicht wegsehen.",
      ruSentence: "Фильм был захватывающим, я не мог оторвать взгляд.",
    },
  },
  {
    level: "A1",
    front: {
      de: "langweilig",
      ru: "скучный",
      deSentence: "Der Kurs war <span class=\"verb-red\">langweilig</span>.",
      ruSentence: "Курс был скучным.",
    },
    back: {
      de: "eintönig",
      ru: "монотонный / однообразный",
      deSentence: "Der Kurs war <span class=\"verb-red\">eintönig</span> und ohne Abwechslung.",
      ruSentence: "Курс был монотонным и без разнообразия.",
    },
  },
  {
    level: "A2",
    front: {
      de: "altmodisch",
      ru: "старомодный",
      deSentence: "Das Kleid ist <span class=\"verb-red\">altmodisch</span>.",
      ruSentence: "Платье старомодное.",
    },
    back: {
      de: "veraltet",
      ru: "устаревший",
      deSentence: "Das Design ist völlig <span class=\"verb-red\">veraltet</span>.",
      ruSentence: "Дизайн полностью устарел.",
    },
  },
  {
    level: "A1",
    front: {
      de: "modern",
      ru: "современный",
      deSentence: "Die Wohnung ist <span class=\"verb-red\">modern</span>.",
      ruSentence: "Квартира современная.",
    },
    back: {
      de: "zeitgemäß",
      ru: "современный / актуальный",
      deSentence: "Die Ausstattung ist sehr <span class=\"verb-red\">zeitgemäß</span> und funktional.",
      ruSentence: "Оснащение очень современное и функциональное.",
    },
  },
  {
    level: "A1",
    front: {
      de: "gesund",
      ru: "здоровый",
      deSentence: "Er ist <span class=\"verb-red\">gesund</span>.",
      ruSentence: "Он здоров.",
    },
    back: {
      de: "vital",
      ru: "жизнерадостный / энергичный",
      deSentence: "Er wirkt sehr <span class=\"verb-red\">vital</span> und sportlich.",
      ruSentence: "Он выглядит очень энергичным и спортивным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "krank",
      ru: "больной",
      deSentence: "Ich bin <span class=\"verb-red\">krank</span>.",
      ruSentence: "Я болен.",
    },
    back: {
      de: "angeschlagen",
      ru: "нездоровый / ослабленный",
      deSentence: "Ich fühle mich <span class=\"verb-red\">angeschlagen</span> und ohne Energie.",
      ruSentence: "Я чувствую себя неважно и без сил.",
    },
  },
  {
    level: "A1",
    front: {
      de: "stark",
      ru: "сильный / крепкий",
      deSentence: "Er ist <span class=\"verb-red\">stark</span>.",
      ruSentence: "Он сильный.",
    },
    back: {
      de: "kräftig",
      ru: "крепкий / рослый",
      deSentence: "Er ist <span class=\"verb-red\">kräftig</span> gebaut und hebt mühelos die Kiste.",
      ruSentence: "Он крепкого телосложения и без труда поднимает ящик.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schwach",
      ru: "слабый",
      deSentence: "Ich bin <span class=\"verb-red\">schwach</span>.",
      ruSentence: "Я слаб.",
    },
    back: {
      de: "kraftlos",
      ru: "бессильный / обессиленный",
      deSentence: "Ich fühlte mich <span class=\"verb-red\">kraftlos</span> nach dem Training.",
      ruSentence: "После тренировки я чувствовал себя обессиленным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "bekannt",
      ru: "известный",
      deSentence: "Der Sänger ist <span class=\"verb-red\">bekannt</span>.",
      ruSentence: "Певец известен.",
    },
    back: {
      de: "berühmt",
      ru: "знаменитый",
      deSentence: "Der Sänger ist <span class=\"verb-red\">berühmt</span> in ganz Europa.",
      ruSentence: "Певец знаменит по всей Европе.",
    },
  },
  {
    level: "A2",
    front: {
      de: "neuartig",
      ru: "новинка / новый по типу",
      deSentence: "Die Idee ist <span class=\"verb-red\">neu</span>.",
      ruSentence: "Идея новая.",
    },
    back: {
      de: "revolutionär",
      ru: "революционный",
      deSentence: "Die Technologie war <span class=\"verb-red\">revolutionär</span> für ihre Zeit.",
      ruSentence: "Технология была революционной для своего времени.",
    },
  },
  {
    level: "A2",
    front: {
      de: "altbekannt",
      ru: "давний / хорошо известный",
      deSentence: "Das Rezept ist <span class=\"verb-red\">alt</span>.",
      ruSentence: "Рецепт старый.",
    },
    back: {
      de: "traditionell",
      ru: "традиционный",
      deSentence: "Das Gericht ist ein <span class=\"verb-red\">traditionell</span>es Familienrezept.",
      ruSentence: "Блюдо — традиционный семейный рецепт.",
    },
  },
  {
    level: "A1",
    front: {
      de: "beschäftigt",
      ru: "занятый",
      deSentence: "Ich bin <span class=\"verb-red\">beschäftigt</span>.",
      ruSentence: "Я занят.",
    },
    back: {
      de: "ausgelastet",
      ru: "полностью загруженный",
      deSentence: "Ich war die ganze Woche komplett <span class=\"verb-red\">ausgelastet</span>.",
      ruSentence: "Всю неделю я был полностью загружен.",
    },
  },
  {
    level: "A1",
    front: {
      de: "frei",
      ru: "свободный",
      deSentence: "Der Raum ist <span class=\"verb-red\">frei</span>.",
      ruSentence: "Помещение свободно.",
    },
    back: {
      de: "verfügbar",
      ru: "доступный / свободный",
      deSentence: "Der Raum ist ab 15 Uhr <span class=\"verb-red\">verfügbar</span> für das Meeting.",
      ruSentence: "Помещение доступно для встречи с 15 часов.",
    },
  },
  {
    level: "A1",
    front: {
      de: "leer",
      ru: "пустой",
      deSentence: "Der Raum ist <span class=\"verb-red\">leer</span>.",
      ruSentence: "Комната пуста.",
    },
    back: {
      de: "verlassen",
      ru: "заброшенный / опустевший",
      deSentence: "Der Raum wirkte <span class=\"verb-red\">verlassen</span> und trostlos.",
      ruSentence: "Комната казалась заброшенной и унылой.",
    },
  },
  {
    level: "A1",
    front: {
      de: "voll",
      ru: "полный / переполненный",
      deSentence: "Der Bus ist <span class=\"verb-red\">voll</span>.",
      ruSentence: "Автобус полный.",
    },
    back: {
      de: "überfüllt",
      ru: "переполненный",
      deSentence: "Der Bus war <span class=\"verb-red\">überfüllt</span> zur Stoßzeit.",
      ruSentence: "В час пик автобус был переполнен.",
    },
  },
  {
    level: "A1",
    front: {
      de: "hart",
      ru: "твёрдый / жёсткий",
      deSentence: "Das Brot ist <span class=\"verb-red\">hart</span>.",
      ruSentence: "Хлеб твёрдый.",
    },
    back: {
      de: "steinhart",
      ru: "каменный / очень твёрдый",
      deSentence: "Das Brot war <span class=\"verb-red\">steinhart</span> und kaum essbar.",
      ruSentence: "Хлеб был твёрдым как камень и почти несъедобным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "weich",
      ru: "мягкий",
      deSentence: "Das Kissen ist <span class=\"verb-red\">weich</span>.",
      ruSentence: "Подушка мягкая.",
    },
    back: {
      de: "samtig",
      ru: "бархатистый / мягкий как бархат",
      deSentence: "Das Kissen war <span class=\"verb-red\">samtig</span> und sehr bequem.",
      ruSentence: "Подушка была бархатистой и очень удобной.",
    },
  },
  {
    level: "A1",
    front: {
      de: "dunkel",
      ru: "тёмный",
      deSentence: "Der Flur ist <span class=\"verb-red\">dunkel</span>.",
      ruSentence: "Коридор тёмный.",
    },
    back: {
      de: "düster",
      ru: "мрачный",
      deSentence: "Der Flur wirkte <span class=\"verb-red\">düster</span> und unheimlich.",
      ruSentence: "Коридор казался мрачным и жутким.",
    },
  },
  {
    level: "A1",
    front: {
      de: "hell",
      ru: "светлый / яркий",
      deSentence: "Das Licht ist <span class=\"verb-red\">hell</span>.",
      ruSentence: "Свет яркий.",
    },
    back: {
      de: "leuchtend",
      ru: "сияющий / светящийся",
      deSentence: "Das Licht war <span class=\"verb-red\">leuchtend</span> und klar.",
      ruSentence: "Свет был ярким и чистым.",
    },
  },
  {
    level: "A1",
    front: {
      de: "nah",
      ru: "близкий",
      deSentence: "Die Schule ist <span class=\"verb-red\">nah</span>.",
      ruSentence: "Школа близко.",
    },
    back: {
      de: "unmittelbar",
      ru: "непосредственный / совсем рядом",
      deSentence: "Die Schule liegt in <span class=\"verb-red\">unmittelbar</span>er Nähe.",
      ruSentence: "Школа находится в непосредственной близости.",
    },
  },
  {
    level: "A2",
    front: {
      de: "fern",
      ru: "далёкий",
      deSentence: "Das Dorf ist <span class=\"verb-red\">fern</span>.",
      ruSentence: "Деревня далеко.",
    },
    back: {
      de: "abgelegen",
      ru: "отдалённый / уединённый",
      deSentence: "Das Dorf liegt sehr <span class=\"verb-red\">abgelegen</span> in den Bergen.",
      ruSentence: "Деревня расположена очень уединённо в горах.",
    },
  },
  {
    level: "A1",
    front: {
      de: "hoch",
      ru: "высокий",
      deSentence: "Der Berg ist <span class=\"verb-red\">hoch</span>.",
      ruSentence: "Гора высокая.",
    },
    back: {
      de: "enorm",
      ru: "огромный / колоссальный",
      deSentence: "Der Berg ist <span class=\"verb-red\">enorm</span> und beeindruckend.",
      ruSentence: "Гора огромная и впечатляющая.",
    },
  },
  {
    level: "A1",
    front: {
      de: "niedrig",
      ru: "низкий",
      deSentence: "Der Tisch ist <span class=\"verb-red\">niedrig</span>.",
      ruSentence: "Стол низкий.",
    },
    back: {
      de: "gering",
      ru: "незначительный / низкий",
      deSentence: "Die Temperatur blieb den ganzen Tag <span class=\"verb-red\">gering</span>.",
      ruSentence: "Температура весь день оставалась низкой.",
    },
  },
  {
    level: "A1",
    front: {
      de: "arm",
      ru: "бедный",
      deSentence: "Der Mann ist <span class=\"verb-red\">arm</span>.",
      ruSentence: "Мужчина беден.",
    },
    back: {
      de: "mittellos",
      ru: "неимущий / без средств",
      deSentence: "Der Mann war <span class=\"verb-red\">mittellos</span> und auf Hilfe angewiesen.",
      ruSentence: "Мужчина был без средств к существованию и нуждался в помощи.",
    },
  },
  {
    level: "A1",
    front: {
      de: "reich",
      ru: "богатый",
      deSentence: "Sie ist <span class=\"verb-red\">reich</span>.",
      ruSentence: "Она богата.",
    },
    back: {
      de: "wohlhabend",
      ru: "состоятельный / зажиточный",
      deSentence: "Sie stammt aus einer <span class=\"verb-red\">wohlhabend</span>en Familie.",
      ruSentence: "Она происходит из состоятельной семьи.",
    },
  },
  {
    level: "A1",
    front: {
      de: "dick",
      ru: "толстый / упитанный",
      deSentence: "Die Katze ist <span class=\"verb-red\">dick</span>.",
      ruSentence: "Кошка толстая.",
    },
    back: {
      de: "kräftig",
      ru: "крепкий / плотный",
      deSentence: "Die Katze ist <span class=\"verb-red\">kräftig</span>, aber gesund.",
      ruSentence: "Кошка плотная, но здоровая.",
    },
  },
  {
    level: "A1",
    front: {
      de: "dünn",
      ru: "худой / тонкий",
      deSentence: "Sie ist <span class=\"verb-red\">dünn</span>.",
      ruSentence: "Она худая.",
    },
    back: {
      de: "schlank",
      ru: "стройный",
      deSentence: "Sie ist sehr <span class=\"verb-red\">schlank</span> und sportlich.",
      ruSentence: "Она очень стройная и спортивная.",
    },
  },
  {
    level: "A2",
    front: {
      de: "bekannt",
      ru: "известный",
      deSentence: "Die Marke ist <span class=\"verb-red\">bekannt</span>.",
      ruSentence: "Марка известна.",
    },
    back: {
      de: "renommiert",
      ru: "авторитетный / знаменитый",
      deSentence: "Die Marke ist international <span class=\"verb-red\">renommiert</span>.",
      ruSentence: "Марка пользуется международной известностью.",
    },
  },
  {
    level: "A1",
    front: {
      de: "gefährlich",
      ru: "опасный",
      deSentence: "Das Spiel ist <span class=\"verb-red\">gefährlich</span>.",
      ruSentence: "Игра опасна.",
    },
    back: {
      de: "riskant",
      ru: "рискованный",
      deSentence: "Das Unterfangen war äußerst <span class=\"verb-red\">riskant</span>.",
      ruSentence: "Предприятие было крайне рискованным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sicher",
      ru: "безопасный / надёжный",
      deSentence: "Das Auto ist <span class=\"verb-red\">sicher</span>.",
      ruSentence: "Машина безопасна.",
    },
    back: {
      de: "zuverlässig",
      ru: "надёжный",
      deSentence: "Das System ist technisch <span class=\"verb-red\">zuverlässig</span> und sicher.",
      ruSentence: "Система технически надёжна и безопасна.",
    },
  },
  {
    level: "A1",
    front: {
      de: "traurig",
      ru: "грустный / печальный",
      deSentence: "Sie ist <span class=\"verb-red\">traurig</span>.",
      ruSentence: "Она грустна.",
    },
    back: {
      de: "betrübt",
      ru: "опечаленный",
      deSentence: "Sie war sichtbar <span class=\"verb-red\">betrübt</span> nach der Nachricht.",
      ruSentence: "После этой новости она была явно опечалена.",
    },
  },
  {
    level: "A1",
    front: {
      de: "froh",
      ru: "радостный / довольный",
      deSentence: "Ich bin <span class=\"verb-red\">froh</span>.",
      ruSentence: "Я рад.",
    },
    back: {
      de: "erleichtert",
      ru: "испытывающий облегчение",
      deSentence: "Ich war <span class=\"verb-red\">erleichtert</span>, als die Prüfung vorbei war.",
      ruSentence: "Я испытал облегчение, когда экзамен закончился.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lecker",
      ru: "вкусный",
      deSentence: "Das Essen ist <span class=\"verb-red\">lecker</span>.",
      ruSentence: "Еда вкусная.",
    },
    back: {
      de: "delikat",
      ru: "изысканный / восхитительный",
      deSentence: "Das Essen war <span class=\"verb-red\">delikat</span> und fein gewürzt.",
      ruSentence: "Еда была изысканной и тонко приправленной.",
    },
  },
  {
    level: "A1",
    front: {
      de: "hässlich",
      ru: "некрасивый / уродливый",
      deSentence: "Das Bild ist <span class=\"verb-red\">hässlich</span>.",
      ruSentence: "Картина некрасивая.",
    },
    back: {
      de: "abstoßend",
      ru: "отталкивающий",
      deSentence: "Das Gemälde wirkte auf mich <span class=\"verb-red\">abstoßend</span>.",
      ruSentence: "Картина показалась мне отталкивающей.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schön",
      ru: "красивый",
      deSentence: "Das Kleid ist <span class=\"verb-red\">schön</span>.",
      ruSentence: "Платье красивое.",
    },
    back: {
      de: "elegant",
      ru: "элегантный",
      deSentence: "Das Kleid ist <span class=\"verb-red\">elegant</span> und stilvoll.",
      ruSentence: "Платье элегантное и стильное.",
    },
  },
  {
    level: "A1",
    front: {
      de: "einfach",
      ru: "простой",
      deSentence: "Die Frage ist <span class=\"verb-red\">einfach</span>.",
      ruSentence: "Вопрос простой.",
    },
    back: {
      de: "banal",
      ru: "банальный / элементарный",
      deSentence: "Die Lösung war fast <span class=\"verb-red\">banal</span>.",
      ruSentence: "Решение было почти банальным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "kompliziert",
      ru: "сложный",
      deSentence: "Das Thema ist <span class=\"verb-red\">kompliziert</span>.",
      ruSentence: "Тема сложная.",
    },
    back: {
      de: "komplex",
      ru: "комплексный / многогранный",
      deSentence: "Das Thema war sehr <span class=\"verb-red\">komplex</span> und tiefgründig.",
      ruSentence: "Тема была очень комплексной и глубокой.",
    },
  },
  {
    level: "A1",
    front: {
      de: "offen",
      ru: "открытый",
      deSentence: "Er ist <span class=\"verb-red\">offen</span>.",
      ruSentence: "Он открыт.",
    },
    back: {
      de: "aufgeschlossen",
      ru: "отзывчивый / открытый новому",
      deSentence: "Er ist sehr <span class=\"verb-red\">aufgeschlossen</span> für neue Ideen.",
      ruSentence: "Он очень открыт новым идеям.",
    },
  },
  {
    level: "A1",
    front: {
      de: "geschlossen",
      ru: "закрытый",
      deSentence: "Die Tür ist <span class=\"verb-red\">geschlossen</span>.",
      ruSentence: "Дверь закрыта.",
    },
    back: {
      de: "verschlossen",
      ru: "запертый",
      deSentence: "Die Tür war <span class=\"verb-red\">verschlossen</span> und kein Schlüssel auffindbar.",
      ruSentence: "Дверь была заперта, и ключа нигде не было.",
    },
  },
  {
    level: "A1",
    front: {
      de: "klar",
      ru: "ясный / чёткий",
      deSentence: "Die Aussage ist <span class=\"verb-red\">klar</span>.",
      ruSentence: "Высказывание ясно.",
    },
    back: {
      de: "deutlich",
      ru: "чёткий / явный",
      deSentence: "Die Erklärung war sehr <span class=\"verb-red\">deutlich</span> und nachvollziehbar.",
      ruSentence: "Объяснение было очень чётким и понятным.",
    },
  },
  {
    level: "A2",
    front: {
      de: "unklar",
      ru: "неясный",
      deSentence: "Die Regel ist <span class=\"verb-red\">unklar</span>.",
      ruSentence: "Правило неясно.",
    },
    back: {
      de: "vage",
      ru: "расплывчатый / неясный",
      deSentence: "Die Anweisung war ziemlich <span class=\"verb-red\">vage</span> formuliert.",
      ruSentence: "Инструкция была сформулирована довольно расплывчато.",
    },
  },
  {
    level: "A1",
    front: {
      de: "ruhig",
      ru: "спокойный",
      deSentence: "Er ist <span class=\"verb-red\">ruhig</span>.",
      ruSentence: "Он спокоен.",
    },
    back: {
      de: "gelassen",
      ru: "невозмутимый / хладнокровный",
      deSentence: "Er blieb <span class=\"verb-red\">gelassen</span>, obwohl alle gestresst waren.",
      ruSentence: "Он сохранял невозмутимость, хотя все нервничали.",
    },
  },
  {
    level: "A1",
    front: {
      de: "nervös",
      ru: "нервный",
      deSentence: "Ich bin <span class=\"verb-red\">nervös</span>.",
      ruSentence: "Я нервничаю.",
    },
    back: {
      de: "angespannt",
      ru: "напряжённый",
      deSentence: "Ich war vor dem Auftritt extrem <span class=\"verb-red\">angespannt</span>.",
      ruSentence: "Перед выступлением я был крайне напряжён.",
    },
  },
  {
    level: "A1",
    front: {
      de: "stark",
      ru: "прочный / крепкий",
      deSentence: "Der Stuhl ist <span class=\"verb-red\">stark</span>.",
      ruSentence: "Стул крепкий.",
    },
    back: {
      de: "robust",
      ru: "прочный / надёжный",
      deSentence: "Der Stuhl ist <span class=\"verb-red\">robust</span> und langlebig.",
      ruSentence: "Стул прочный и долговечный.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schwach",
      ru: "слабый / неустойчивый",
      deSentence: "Die Lampe ist <span class=\"verb-red\">schwach</span>.",
      ruSentence: "Лампа слабая.",
    },
    back: {
      de: "instabil",
      ru: "неустойчивый / шаткий",
      deSentence: "Die Konstruktion war <span class=\"verb-red\">instabil</span> und wackelte.",
      ruSentence: "Конструкция была неустойчивой и шаталась.",
    },
  },
  {
    level: "A1",
    front: {
      de: "freundlich",
      ru: "дружелюбный",
      deSentence: "Der Verkäufer ist <span class=\"verb-red\">freundlich</span>.",
      ruSentence: "Продавец дружелюбен.",
    },
    back: {
      de: "entgegenkommend",
      ru: "идущий навстречу / любезный",
      deSentence: "Der Verkäufer war sehr <span class=\"verb-red\">entgegenkommend</span> bei der Rückgabe.",
      ruSentence: "Продавец был очень любезен при возврате.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schlecht",
      ru: "плохой",
      deSentence: "Der Test war <span class=\"verb-red\">schlecht</span>.",
      ruSentence: "Тест был плохим.",
    },
    back: {
      de: "miserabel",
      ru: "отвратительный / никуда не годный",
      deSentence: "Das Ergebnis war <span class=\"verb-red\">miserabel</span>, ich war enttäuscht.",
      ruSentence: "Результат был отвратительным, я был разочарован.",
    },
  },
  {
    level: "A1",
    front: {
      de: "gut",
      ru: "хороший",
      deSentence: "Das Konzert war <span class=\"verb-red\">gut</span>.",
      ruSentence: "Концерт был хорошим.",
    },
    back: {
      de: "hervorragend",
      ru: "превосходный / блестящий",
      deSentence: "Das Konzert war <span class=\"verb-red\">hervorragend</span> organisiert.",
      ruSentence: "Концерт был превосходно организован.",
    },
  },
  {
    level: "A1",
    front: {
      de: "neu",
      ru: "новый",
      deSentence: "Das Projekt ist <span class=\"verb-red\">neu</span>.",
      ruSentence: "Проект новый.",
    },
    back: {
      de: "bahnbrechend",
      ru: "новаторский / прорывной",
      deSentence: "Die Forschung ist <span class=\"verb-red\">bahnbrechend</span> in ihrem Bereich.",
      ruSentence: "Исследование является прорывным в своей области.",
    },
  },
  {
    level: "A1",
    front: {
      de: "alt",
      ru: "старый",
      deSentence: "Das Gerät ist <span class=\"verb-red\">alt</span>.",
      ruSentence: "Прибор старый.",
    },
    back: {
      de: "veraltet",
      ru: "устаревший",
      deSentence: "Das Modell ist längst <span class=\"verb-red\">veraltet</span> und ineffizient.",
      ruSentence: "Модель давно устарела и неэффективна.",
    },
  },
  {
    level: "A1",
    front: {
      de: "einfach",
      ru: "простой",
      deSentence: "Die Anleitung ist <span class=\"verb-red\">einfach</span>.",
      ruSentence: "Инструкция простая.",
    },
    back: {
      de: "selbsterklärend",
      ru: "интуитивно понятный / не требующий пояснений",
      deSentence: "Die Bedienung war <span class=\"verb-red\">selbsterklärend</span> und intuitiv.",
      ruSentence: "Управление было интуитивно понятным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schwierig",
      ru: "сложный / трудный",
      deSentence: "Die Lage ist <span class=\"verb-red\">schwierig</span>.",
      ruSentence: "Положение сложное.",
    },
    back: {
      de: "verzwickt",
      ru: "запутанный / щекотливый",
      deSentence: "Die Lage war ziemlich <span class=\"verb-red\">verzwickt</span> und heikel.",
      ruSentence: "Ситуация была довольно запутанной и щекотливой.",
    },
  },
  {
    level: "A1",
    front: {
      de: "hell",
      ru: "яркий",
      deSentence: "Das Licht ist <span class=\"verb-red\">hell</span>.",
      ruSentence: "Свет яркий.",
    },
    back: {
      de: "blendend",
      ru: "ослепительный",
      deSentence: "Das Licht war so <span class=\"verb-red\">blendend</span>, dass ich kaum sehen konnte.",
      ruSentence: "Свет был настолько ослепительным, что я почти ничего не видел.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schwer",
      ru: "тяжёлый / трудный",
      deSentence: "Der Koffer ist <span class=\"verb-red\">schwer</span>.",
      ruSentence: "Чемодан тяжёлый.",
    },
    back: {
      de: "mühsam",
      ru: "утомительный / нелёгкий",
      deSentence: "Der Aufstieg war <span class=\"verb-red\">mühsam</span> und kräftezehrend.",
      ruSentence: "Подъём был утомительным и отнимал много сил.",
    },
  },
  {
    level: "A1",
    front: {
      de: "leicht",
      ru: "лёгкий",
      deSentence: "Die Aufgabe ist <span class=\"verb-red\">leicht</span>.",
      ruSentence: "Задание лёгкое.",
    },
    back: {
      de: "locker",
      ru: "непринуждённый / лёгкий",
      deSentence: "Das Gespräch verlief <span class=\"verb-red\">locker</span> und entspannt.",
      ruSentence: "Разговор прошёл непринуждённо и расслабленно.",
    },
  },
  {
    level: "A1",
    front: {
      de: "heiß",
      ru: "горячий",
      deSentence: "Der Ofen ist <span class=\"verb-red\">heiß</span>.",
      ruSentence: "Печь горячая.",
    },
    back: {
      de: "brennend",
      ru: "пылающий / обжигающий",
      deSentence: "Der Ofen war <span class=\"verb-red\">brennend</span> heiß, ich habe mich fast verbrannt.",
      ruSentence: "Печь была обжигающе горячей, я чуть не обжёгся.",
    },
  },
  {
    level: "A1",
    front: {
      de: "kühl",
      ru: "прохладный",
      deSentence: "Der Wind ist <span class=\"verb-red\">kühl</span>.",
      ruSentence: "Ветер прохладный.",
    },
    back: {
      de: "frisch",
      ru: "свежий",
      deSentence: "Am Morgen war die Luft <span class=\"verb-red\">frisch</span> und angenehm.",
      ruSentence: "Утром воздух был свежим и приятным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lang",
      ru: "длинный / долгий",
      deSentence: "Der Weg ist <span class=\"verb-red\">lang</span>.",
      ruSentence: "Путь долгий.",
    },
    back: {
      de: "ausgedehnt",
      ru: "протяжённый / долгий",
      deSentence: "Die Reise war <span class=\"verb-red\">ausgedehnt</span>, aber lohnenswert.",
      ruSentence: "Поездка была долгой, но стоящей.",
    },
  },
  {
    level: "A1",
    front: {
      de: "kurz",
      ru: "короткий",
      deSentence: "Die Pause ist <span class=\"verb-red\">kurz</span>.",
      ruSentence: "Перерыв короткий.",
    },
    back: {
      de: "knapp",
      ru: "сжатый / в обрез",
      deSentence: "Die Zeit war <span class=\"verb-red\">knapp</span>, wir mussten uns beeilen.",
      ruSentence: "Времени было в обрез, нам пришлось поторопиться.",
    },
  },
  {
    level: "A1",
    front: {
      de: "neu",
      ru: "новый / свежий",
      deSentence: "Der Duft ist <span class=\"verb-red\">neu</span>.",
      ruSentence: "Аромат новый.",
    },
    back: {
      de: "frisch",
      ru: "свежий",
      deSentence: "Der Salat war <span class=\"verb-red\">frisch</span> zubereitet.",
      ruSentence: "Салат был свежеприготовленным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "alt",
      ru: "старый",
      deSentence: "Der Schrank ist <span class=\"verb-red\">alt</span>.",
      ruSentence: "Шкаф старый.",
    },
    back: {
      de: "angestaubt",
      ru: "устаревший / покрывшийся пылью времени",
      deSentence: "Das Konzept wirkt mittlerweile etwas <span class=\"verb-red\">angestaubt</span>.",
      ruSentence: "Концепция выглядит теперь немного устаревшей.",
    },
  },
  {
    level: "A1",
    front: {
      de: "dumm",
      ru: "глупый",
      deSentence: "Das war eine <span class=\"verb-red\">dumme</span> Idee.",
      ruSentence: "Это была глупая идея.",
    },
    back: {
      de: "töricht",
      ru: "безрассудный / глупый",
      deSentence: "Es war eine <span class=\"verb-red\">törichte</span> Entscheidung ohne Nachdenken.",
      ruSentence: "Это было безрассудное решение без раздумий.",
    },
  },
  {
    level: "A1",
    front: {
      de: "klug",
      ru: "умный",
      deSentence: "Der Schüler ist <span class=\"verb-red\">klug</span>.",
      ruSentence: "Ученик умный.",
    },
    back: {
      de: "weise",
      ru: "мудрый",
      deSentence: "Seine Antwort war <span class=\"verb-red\">weise</span> und gut durchdacht.",
      ruSentence: "Его ответ был мудрым и хорошо продуманным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sicher",
      ru: "уверенный",
      deSentence: "Ich bin <span class=\"verb-red\">sicher</span>.",
      ruSentence: "Я уверен.",
    },
    back: {
      de: "gewiss",
      ru: "твёрдо уверенный / несомненный",
      deSentence: "Ich bin mir dessen absolut <span class=\"verb-red\">gewiss</span>.",
      ruSentence: "Я в этом абсолютно уверен.",
    },
  },
  {
    level: "A1",
    front: {
      de: "unsicher",
      ru: "неуверенный",
      deSentence: "Sie ist <span class=\"verb-red\">unsicher</span>.",
      ruSentence: "Она неуверенна.",
    },
    back: {
      de: "schwankend",
      ru: "колеблющийся / неуверенный",
      deSentence: "Sie gab eine <span class=\"verb-red\">schwankende</span> Antwort.",
      ruSentence: "Она дала неуверенный ответ.",
    },
  },
  {
    level: "A1",
    front: {
      de: "pünktlich",
      ru: "пунктуальный / вовремя",
      deSentence: "Der Bus war <span class=\"verb-red\">pünktlich</span>.",
      ruSentence: "Автобус пришёл вовремя.",
    },
    back: {
      de: "termingerecht",
      ru: "в срок / своевременный",
      deSentence: "Das Paket wurde <span class=\"verb-red\">termingerecht</span> geliefert.",
      ruSentence: "Посылка была доставлена в срок.",
    },
  },
  {
    level: "A1",
    front: {
      de: "spät",
      ru: "поздний / с опозданием",
      deSentence: "Der Zug kam <span class=\"verb-red\">spät</span>.",
      ruSentence: "Поезд пришёл поздно.",
    },
    back: {
      de: "verzögert",
      ru: "задержанный",
      deSentence: "Der Flug war wegen Unwetter <span class=\"verb-red\">verzögert</span>.",
      ruSentence: "Рейс был задержан из-за непогоды.",
    },
  },
  {
    level: "A1",
    front: {
      de: "eng",
      ru: "тесный",
      deSentence: "Das Auto ist <span class=\"verb-red\">eng</span>.",
      ruSentence: "Машина тесная.",
    },
    back: {
      de: "kompakt",
      ru: "компактный",
      deSentence: "Der Wagen ist <span class=\"verb-red\">kompakt</span> und ideal für die Stadt.",
      ruSentence: "Автомобиль компактный и идеально подходит для города.",
    },
  },
  {
    level: "A2",
    front: {
      de: "weit",
      ru: "широкий / просторный",
      deSentence: "Der Strand ist <span class=\"verb-red\">weit</span>.",
      ruSentence: "Пляж широкий.",
    },
    back: {
      de: "ausgedehnt",
      ru: "обширный / протяжённый",
      deSentence: "Die Landschaft ist weit und <span class=\"verb-red\">ausgedehnt</span>.",
      ruSentence: "Пейзаж широкий и обширный.",
    },
  },
  {
    level: "A1",
    front: {
      de: "leer",
      ru: "пустой / свободный",
      deSentence: "Der Platz ist <span class=\"verb-red\">leer</span>.",
      ruSentence: "Место свободно.",
    },
    back: {
      de: "unbesetzt",
      ru: "незанятый / свободный",
      deSentence: "Der Sitz war noch <span class=\"verb-red\">unbesetzt</span>, also setzten wir uns.",
      ruSentence: "Место было ещё свободно, поэтому мы сели.",
    },
  },
  {
    level: "A2",
    front: {
      de: "voll",
      ru: "полный / загруженный",
      deSentence: "Die Straße ist <span class=\"verb-red\">voll</span>.",
      ruSentence: "Улица заполнена.",
    },
    back: {
      de: "ausgelastet",
      ru: "полностью загруженный",
      deSentence: "Die Kapazität des Hotels war komplett <span class=\"verb-red\">ausgelastet</span>.",
      ruSentence: "Номерной фонд отеля был загружен полностью.",
    },
  },
  {
    level: "A1",
    front: {
      de: "normal",
      ru: "обычный / нормальный",
      deSentence: "Das Wetter ist <span class=\"verb-red\">normal</span>.",
      ruSentence: "Погода обычная.",
    },
    back: {
      de: "gewöhnlich",
      ru: "обыкновенный / привычный",
      deSentence: "Es war ein ganz <span class=\"verb-red\">gewöhnlicher</span> Tag im Herbst.",
      ruSentence: "Это был самый обыкновенный осенний день.",
    },
  },
  {
    level: "A1",
    front: {
      de: "komisch",
      ru: "странный",
      deSentence: "Der Mann war <span class=\"verb-red\">komisch</span>.",
      ruSentence: "Мужчина был странным.",
    },
    back: {
      de: "seltsam",
      ru: "странный / чудной",
      deSentence: "Der Mann hatte ein <span class=\"verb-red\">seltsam</span> distanziertes Verhalten.",
      ruSentence: "Мужчина вёл себя странно отстранённо.",
    },
  },
  {
    level: "A1",
    front: {
      de: "wichtig",
      ru: "важный",
      deSentence: "Die Prüfung ist <span class=\"verb-red\">wichtig</span>.",
      ruSentence: "Экзамен важен.",
    },
    back: {
      de: "zentral",
      ru: "центральный / ключевой",
      deSentence: "Die Entscheidung war <span class=\"verb-red\">zentral</span> für den Erfolg.",
      ruSentence: "Это решение было ключевым для успеха.",
    },
  },
  {
    level: "A2",
    front: {
      de: "unwichtig",
      ru: "неважный",
      deSentence: "Das Detail ist <span class=\"verb-red\">unwichtig</span>.",
      ruSentence: "Деталь неважна.",
    },
    back: {
      de: "nebensächlich",
      ru: "второстепенный / несущественный",
      deSentence: "Diese Information ist im Zusammenhang eher <span class=\"verb-red\">nebensächlich</span>.",
      ruSentence: "Эта информация в данном контексте скорее второстепенна.",
    },
  },
  {
    level: "A1",
    front: {
      de: "laut",
      ru: "громкий",
      deSentence: "Das Geräusch war <span class=\"verb-red\">laut</span>.",
      ruSentence: "Звук был громким.",
    },
    back: {
      de: "schrill",
      ru: "пронзительный / визгливый",
      deSentence: "Der Alarmton war so <span class=\"verb-red\">schrill</span>, dass ich zusammenzuckte.",
      ruSentence: "Звук сирены был таким пронзительным, что я вздрогнул.",
    },
  },
  {
    level: "A1",
    front: {
      de: "leise",
      ru: "тихий",
      deSentence: "Die Musik ist <span class=\"verb-red\">leise</span>.",
      ruSentence: "Музыка тихая.",
    },
    back: {
      de: "gedämpft",
      ru: "приглушённый",
      deSentence: "Die Musik war angenehm <span class=\"verb-red\">gedämpft</span> im Hintergrund.",
      ruSentence: "На фоне приятно звучала приглушённая музыка.",
    },
  },
  {
    level: "A1",
    front: {
      de: "beschäftigt",
      ru: "занятый",
      deSentence: "Ich bin <span class=\"verb-red\">beschäftigt</span>.",
      ruSentence: "Я занят.",
    },
    back: {
      de: "eingespannt",
      ru: "сильно загруженный делами",
      deSentence: "Ich bin diese Woche beruflich stark <span class=\"verb-red\">eingespannt</span>.",
      ruSentence: "На этой неделе я сильно загружен по работе.",
    },
  },
  {
    level: "A1",
    front: {
      de: "frei",
      ru: "свободный",
      deSentence: "Ich bin <span class=\"verb-red\">frei</span>.",
      ruSentence: "Я свободен.",
    },
    back: {
      de: "unabhängig",
      ru: "независимый",
      deSentence: "Sie ist finanziell völlig <span class=\"verb-red\">unabhängig</span>.",
      ruSentence: "Она финансово полностью независима.",
    },
  },
  {
    level: "A1",
    front: {
      de: "neu",
      ru: "новый",
      deSentence: "Die Nachricht ist <span class=\"verb-red\">neu</span>.",
      ruSentence: "Новость новая.",
    },
    back: {
      de: "aktuell",
      ru: "актуальный / свежий",
      deSentence: "Die Informationen sind sehr <span class=\"verb-red\">aktuell</span> und zuverlässig.",
      ruSentence: "Информация очень актуальна и надёжна.",
    },
  },
  {
    level: "A2",
    front: {
      de: "alt",
      ru: "старый",
      deSentence: "Die Technik ist <span class=\"verb-red\">alt</span>.",
      ruSentence: "Техника старая.",
    },
    back: {
      de: "überholt",
      ru: "устаревший / изживший себя",
      deSentence: "Die Methode gilt als <span class=\"verb-red\">überholt</span> und ineffektiv.",
      ruSentence: "Этот метод считается устаревшим и неэффективным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "klug",
      ru: "умный",
      deSentence: "Das Kind ist <span class=\"verb-red\">klug</span>.",
      ruSentence: "Ребёнок умный.",
    },
    back: {
      de: "schlau",
      ru: "сообразительный / хитрый",
      deSentence: "Der Junge war <span class=\"verb-red\">schlau</span> und wusste immer eine Lösung.",
      ruSentence: "Мальчик был сообразительным и всегда находил решение.",
    },
  },
  {
    level: "A1",
    front: {
      de: "ängstlich",
      ru: "боязливый / пугливый",
      deSentence: "Das Kind ist <span class=\"verb-red\">ängstlich</span>.",
      ruSentence: "Ребёнок пугливый.",
    },
    back: {
      de: "unsicher",
      ru: "неуверенный / робкий",
      deSentence: "Der Hund wirkt <span class=\"verb-red\">unsicher</span> in fremder Umgebung.",
      ruSentence: "В незнакомой обстановке собака ведёт себя неуверенно.",
    },
  },
  {
    level: "A1",
    front: {
      de: "ruhig",
      ru: "спокойный",
      deSentence: "Der Arzt ist <span class=\"verb-red\">ruhig</span>.",
      ruSentence: "Врач спокоен.",
    },
    back: {
      de: "besonnen",
      ru: "рассудительный / хладнокровный",
      deSentence: "Der Arzt reagierte <span class=\"verb-red\">besonnen</span> auf die Situation.",
      ruSentence: "Врач отреагировал на ситуацию рассудительно.",
    },
  },
  {
    level: "A2",
    front: {
      de: "aggressiv",
      ru: "агрессивный",
      deSentence: "Der Hund ist <span class=\"verb-red\">aggressiv</span>.",
      ruSentence: "Собака агрессивна.",
    },
    back: {
      de: "angriffslustig",
      ru: "агрессивно настроенный / задиристый",
      deSentence: "Der Ton des Kunden war <span class=\"verb-red\">angriffslustig</span> und unhöflich.",
      ruSentence: "Тон клиента был агрессивным и невежливым.",
    },
  },
  {
    level: "A2",
    front: {
      de: "langsam",
      ru: "медленный",
      deSentence: "Der Fluss ist <span class=\"verb-red\">langsam</span>.",
      ruSentence: "Река течёт медленно.",
    },
    back: {
      de: "gemächlich",
      ru: "неторопливый / плавный",
      deSentence: "Der Fluss floss <span class=\"verb-red\">gemächlich</span> durchs Tal.",
      ruSentence: "Река неторопливо текла по долине.",
    },
  },
  {
    level: "A2",
    front: {
      de: "schnell",
      ru: "быстрый",
      deSentence: "Der Service ist <span class=\"verb-red\">schnell</span>.",
      ruSentence: "Обслуживание быстрое.",
    },
    back: {
      de: "zügig",
      ru: "скорый / спорый",
      deSentence: "Die Bedienung verlief <span class=\"verb-red\">zügig</span> und freundlich.",
      ruSentence: "Обслуживание прошло быстро и приветливо.",
    },
  },
  {
    level: "A1",
    front: {
      de: "hell",
      ru: "светлый",
      deSentence: "Das Büro ist <span class=\"verb-red\">hell</span>.",
      ruSentence: "Офис светлый.",
    },
    back: {
      de: "lichtdurchflutet",
      ru: "залитый светом",
      deSentence: "Das Büro ist <span class=\"verb-red\">lichtdurchflutet</span> mit großen Fenstern.",
      ruSentence: "Офис с большими окнами залит светом.",
    },
  },
  {
    level: "A2",
    front: {
      de: "dunkel",
      ru: "тёмный",
      deSentence: "Das Zimmer ist <span class=\"verb-red\">dunkel</span>.",
      ruSentence: "Комната тёмная.",
    },
    back: {
      de: "schummrig",
      ru: "полутёмный / приглушённый",
      deSentence: "Das Licht im Restaurant war angenehm <span class=\"verb-red\">schummrig</span>.",
      ruSentence: "В ресторане был приятный полумрак.",
    },
  },
  {
    level: "A2",
    front: {
      de: "bekannt",
      ru: "известный",
      deSentence: "Die Marke ist <span class=\"verb-red\">bekannt</span>.",
      ruSentence: "Марка известна.",
    },
    back: {
      de: "etabliert",
      ru: "утвердившийся / прочно занявший позиции",
      deSentence: "Das Unternehmen ist seit Jahren <span class=\"verb-red\">etabliert</span> am Markt.",
      ruSentence: "Компания уже много лет прочно работает на рынке.",
    },
  },
  {
    level: "A1",
    front: {
      de: "freundlich",
      ru: "дружелюбный",
      deSentence: "Die Dame war <span class=\"verb-red\">freundlich</span>.",
      ruSentence: "Дама была дружелюбной.",
    },
    back: {
      de: "entgegenkommend",
      ru: "любезный / готовый помочь",
      deSentence: "Die Mitarbeiterin war sehr <span class=\"verb-red\">entgegenkommend</span> bei meiner Reklamation.",
      ruSentence: "Сотрудница была очень любезна при рассмотрении моей жалобы.",
    },
  },
  {
    level: "A1",
    front: {
      de: "traurig",
      ru: "грустный",
      deSentence: "Er ist <span class=\"verb-red\">traurig</span>.",
      ruSentence: "Он грустен.",
    },
    back: {
      de: "deprimiert",
      ru: "подавленный / в депрессии",
      deSentence: "Nach dem Verlust wirkte sie völlig <span class=\"verb-red\">deprimiert</span>.",
      ruSentence: "После утраты она выглядела совершенно подавленной.",
    },
  },
  {
    level: "A2",
    front: {
      de: "froh",
      ru: "радостный",
      deSentence: "Ich bin <span class=\"verb-red\">froh</span>.",
      ruSentence: "Я рад.",
    },
    back: {
      de: "beglückt",
      ru: "счастливый / обрадованный",
      deSentence: "Ich war innerlich <span class=\"verb-red\">beglückt</span> über die guten Nachrichten.",
      ruSentence: "В душе я был счастлив хорошим новостям.",
    },
  },
  {
    level: "A2",
    front: {
      de: "traurig",
      ru: "грустный / расстроенный",
      deSentence: "Sie ist <span class=\"verb-red\">traurig</span>.",
      ruSentence: "Она расстроена.",
    },
    back: {
      de: "geknickt",
      ru: "удручённый / павший духом",
      deSentence: "Nach dem Streit wirkte sie sehr <span class=\"verb-red\">geknickt</span>.",
      ruSentence: "После ссоры она выглядела очень удручённой.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lustig",
      ru: "весёлый / смешной",
      deSentence: "Der Film war <span class=\"verb-red\">lustig</span>.",
      ruSentence: "Фильм был смешным.",
    },
    back: {
      de: "witzig",
      ru: "остроумный / забавный",
      deSentence: "Der Vortrag war angenehm <span class=\"verb-red\">witzig</span> und informativ.",
      ruSentence: "Доклад был приятно остроумным и информативным.",
    },
  },
  {
    level: "A2",
    front: {
      de: "langweilig",
      ru: "скучный",
      deSentence: "Der Kurs war <span class=\"verb-red\">langweilig</span>.",
      ruSentence: "Курс был скучным.",
    },
    back: {
      de: "einschläfernd",
      ru: "усыпляющий / наводящий скуку",
      deSentence: "Der Kurs war <span class=\"verb-red\">einschläfernd</span>, kaum jemand blieb wach.",
      ruSentence: "Курс был усыпляющим, почти никто не оставался бодрым.",
    },
  },
  {
    level: "A1",
    front: {
      de: "hilfreich",
      ru: "полезный / помогающий",
      deSentence: "Das Buch war <span class=\"verb-red\">hilfreich</span>.",
      ruSentence: "Книга была полезной.",
    },
    back: {
      de: "unterstützend",
      ru: "поддерживающий / оказывающий помощь",
      deSentence: "Die Tipps waren äußerst <span class=\"verb-red\">unterstützend</span> bei der Entscheidung.",
      ruSentence: "Советы очень помогли при принятии решения.",
    },
  },
  {
    level: "A2",
    front: {
      de: "gefährlich",
      ru: "опасный",
      deSentence: "Der Unfall war <span class=\"verb-red\">gefährlich</span>.",
      ruSentence: "Авария была опасной.",
    },
    back: {
      de: "lebensbedrohlich",
      ru: "угрожающий жизни",
      deSentence: "Die Verletzung war <span class=\"verb-red\">lebensbedrohlich</span>, er kam auf die Intensivstation.",
      ruSentence: "Травма угрожала жизни, он попал в реанимацию.",
    },
  },
  {
    level: "A2",
    front: {
      de: "schön",
      ru: "красивый",
      deSentence: "Der Ort war <span class=\"verb-red\">schön</span>.",
      ruSentence: "Место было красивым.",
    },
    back: {
      de: "malerisch",
      ru: "живописный",
      deSentence: "Das Dorf liegt <span class=\"verb-red\">malerisch</span> zwischen Hügeln und Fluss.",
      ruSentence: "Деревня живописно расположена между холмами и рекой.",
    },
  },
  {
    level: "A2",
    front: {
      de: "schlecht",
      ru: "плохой",
      deSentence: "Das Ergebnis war <span class=\"verb-red\">schlecht</span>.",
      ruSentence: "Результат был плохим.",
    },
    back: {
      de: "erbärmlich",
      ru: "жалкий / никуда не годный",
      deSentence: "Seine Leistung war schlichtweg <span class=\"verb-red\">erbärmlich</span>.",
      ruSentence: "Его результат был просто жалким.",
    },
  },
  {
    level: "A2",
    front: {
      de: "laut",
      ru: "громкий",
      deSentence: "Die Kinder waren <span class=\"verb-red\">laut</span>.",
      ruSentence: "Дети шумели.",
    },
    back: {
      de: "kreischend",
      ru: "пронзительно кричащий / визгливый",
      deSentence: "Die Geräusche waren <span class=\"verb-red\">kreischend</span> und unangenehm.",
      ruSentence: "Звуки были визгливыми и неприятными.",
    },
  },
  {
    level: "A1",
    front: {
      de: "leise",
      ru: "тихий",
      deSentence: "Sie sprach <span class=\"verb-red\">leise</span>.",
      ruSentence: "Она говорила тихо.",
    },
    back: {
      de: "flüsternd",
      ru: "шёпотом / тихий как шёпот",
      deSentence: "Sie sprach <span class=\"verb-red\">flüsternd</span>, um niemanden zu stören.",
      ruSentence: "Она говорила шёпотом, чтобы никому не помешать.",
    },
  },
  {
    level: "A2",
    front: {
      de: "stark",
      ru: "стойкий / твёрдый",
      deSentence: "Sie war <span class=\"verb-red\">stark</span>.",
      ruSentence: "Она была сильной.",
    },
    back: {
      de: "standhaft",
      ru: "стойкий / непоколебимый",
      deSentence: "Trotz Kritik blieb sie <span class=\"verb-red\">standhaft</span> bei ihrer Meinung.",
      ruSentence: "Несмотря на критику, она осталась твёрдой в своём мнении.",
    },
  },
  {
    level: "A2",
    front: {
      de: "schwach",
      ru: "слабый",
      deSentence: "Ich fühlte mich <span class=\"verb-red\">schwach</span>.",
      ruSentence: "Я чувствовал себя слабым.",
    },
    back: {
      de: "entkräftet",
      ru: "обессиленный / изнурённый",
      deSentence: "Nach dem Fieber war ich völlig <span class=\"verb-red\">entkräftet</span>.",
      ruSentence: "После температуры я был совершенно обессилен.",
    },
  },
  {
    level: "A2",
    front: {
      de: "gesund",
      ru: "здоровый",
      deSentence: "Der Patient ist <span class=\"verb-red\">gesund</span>.",
      ruSentence: "Пациент здоров.",
    },
    back: {
      de: "wohlauf",
      ru: "в добром здравии / в порядке",
      deSentence: "Der Patient war <span class=\"verb-red\">wohlauf</span> und konnte entlassen werden.",
      ruSentence: "Пациент был в порядке и мог быть выписан.",
    },
  },
  {
    level: "A2",
    front: {
      de: "krank",
      ru: "больной",
      deSentence: "Das Kind ist <span class=\"verb-red\">krank</span>.",
      ruSentence: "Ребёнок болен.",
    },
    back: {
      de: "fiebrig",
      ru: "лихорадочный / с температурой",
      deSentence: "Das Kind war <span class=\"verb-red\">fiebrig</span> und schlapp.",
      ruSentence: "У ребёнка была температура и слабость.",
    },
  },
  {
    level: "A2",
    front: {
      de: "laut",
      ru: "шумный / громкий",
      deSentence: "Der Raum war <span class=\"verb-red\">laut</span>.",
      ruSentence: "В помещении было шумно.",
    },
    back: {
      de: "lärmend",
      ru: "шумный / гремящий",
      deSentence: "Die Baustelle war den ganzen Tag <span class=\"verb-red\">lärmend</span> aktiv.",
      ruSentence: "Стройка весь день шумно работала.",
    },
  },
  {
    level: "A2",
    front: {
      de: "ruhig",
      ru: "спокойный / молчаливый",
      deSentence: "Er war <span class=\"verb-red\">ruhig</span>.",
      ruSentence: "Он был спокоен.",
    },
    back: {
      de: "schweigsam",
      ru: "молчаливый / немногословный",
      deSentence: "Nach dem Vorfall blieb er ungewöhnlich <span class=\"verb-red\">schweigsam</span>.",
      ruSentence: "После происшествия он оставался необычно молчаливым.",
    },
  },
  {
    level: "A1",
    front: {
      de: "freundlich",
      ru: "дружелюбный",
      deSentence: "Der Gast war <span class=\"verb-red\">freundlich</span>.",
      ruSentence: "Гость был дружелюбен.",
    },
    back: {
      de: "höflich",
      ru: "вежливый",
      deSentence: "Der Gast war sehr <span class=\"verb-red\">höflich</span> und respektvoll.",
      ruSentence: "Гость был очень вежлив и уважителен.",
    },
  },
  {
    level: "A1",
    front: {
      de: "unfreundlich",
      ru: "недружелюбный",
      deSentence: "Der Ton war <span class=\"verb-red\">unfreundlich</span>.",
      ruSentence: "Тон был недружелюбным.",
    },
    back: {
      de: "ruppig",
      ru: "резкий / грубоватый",
      deSentence: "Der Kollege antwortete <span class=\"verb-red\">ruppig</span> und ungeduldig.",
      ruSentence: "Коллега ответил резко и нетерпеливо.",
    },
  },
  {
    level: "A2",
    front: {
      de: "intelligent",
      ru: "умный / интеллигентный",
      deSentence: "Der Schüler ist <span class=\"verb-red\">intelligent</span>.",
      ruSentence: "Ученик умён.",
    },
    back: {
      de: "geistreich",
      ru: "остроумный",
      deSentence: "Der Kommentar war <span class=\"verb-red\">geistreich</span> und originell.",
      ruSentence: "Комментарий был остроумным и оригинальным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "dumm",
      ru: "глупый",
      deSentence: "Das war <span class=\"verb-red\">dumm</span>.",
      ruSentence: "Это было глупо.",
    },
    back: {
      de: "einfältig",
      ru: "простоватый / наивно-глупый",
      deSentence: "Die Idee wirkte etwas <span class=\"verb-red\">einfältig</span>.",
      ruSentence: "Идея показалась немного наивной.",
    },
  },
  {
    level: "A2",
    front: {
      de: "alt",
      ru: "старый / пожилой",
      deSentence: "Mein Opa ist <span class=\"verb-red\">alt</span>.",
      ruSentence: "Мой дедушка старый.",
    },
    back: {
      de: "betagt",
      ru: "преклонного возраста / пожилой",
      deSentence: "Mein Großvater ist schon sehr <span class=\"verb-red\">betagt</span>, aber geistig fit.",
      ruSentence: "Мой дедушка уже очень пожилой, но умственно бодр.",
    },
  },
  {
    level: "A2",
    front: {
      de: "neu",
      ru: "новый",
      deSentence: "Das Gerät ist <span class=\"verb-red\">neu</span>.",
      ruSentence: "Прибор новый.",
    },
    back: {
      de: "neuwertig",
      ru: "как новый / в отличном состоянии",
      deSentence: "Die Ware war gebraucht, aber noch <span class=\"verb-red\">neuwertig</span>.",
      ruSentence: "Товар был б/у, но выглядел как новый.",
    },
  },
  {
    level: "A2",
    front: {
      de: "klein",
      ru: "маленький / миниатюрный",
      deSentence: "Die Blume ist <span class=\"verb-red\">klein</span>.",
      ruSentence: "Цветок маленький.",
    },
    back: {
      de: "zierlich",
      ru: "изящный / хрупкий",
      deSentence: "Die Tänzerin ist <span class=\"verb-red\">zierlich</span> gebaut.",
      ruSentence: "Танцовщица изящного телосложения.",
    },
  },
  {
    level: "A2",
    front: {
      de: "groß",
      ru: "большой / высокий",
      deSentence: "Das Haus ist <span class=\"verb-red\">groß</span>.",
      ruSentence: "Дом большой.",
    },
    back: {
      de: "mächtig",
      ru: "мощный / величественный",
      deSentence: "Das Gebäude wirkte <span class=\"verb-red\">mächtig</span> und einschüchternd.",
      ruSentence: "Здание выглядело мощным и внушительным.",
    },
  },
  {
    level: "A2",
    front: {
      de: "jung",
      ru: "молодой",
      deSentence: "Die Lehrerin ist <span class=\"verb-red\">jung</span>.",
      ruSentence: "Учительница молода.",
    },
    back: {
      de: "frisch",
      ru: "свежий / недавно приступивший",
      deSentence: "Die neue Kollegin ist noch sehr <span class=\"verb-red\">frisch</span> im Beruf.",
      ruSentence: "Новая коллега ещё совсем недавно в профессии.",
    },
  },
  {
    level: "A2",
    front: {
      de: "alt",
      ru: "старый",
      deSentence: "Der Hund ist <span class=\"verb-red\">alt</span>.",
      ruSentence: "Собака старая.",
    },
    back: {
      de: "gealtert",
      ru: "постаревший",
      deSentence: "Der Hund ist deutlich <span class=\"verb-red\">gealtert</span> in den letzten Monaten.",
      ruSentence: "За последние месяцы собака заметно постарела.",
    },
  },
  {
    level: "A2",
    front: {
      de: "sicher",
      ru: "безопасный",
      deSentence: "Der Weg ist <span class=\"verb-red\">sicher</span>.",
      ruSentence: "Путь безопасен.",
    },
    back: {
      de: "risikofrei",
      ru: "безрисковый",
      deSentence: "Die Investition gilt als nahezu <span class=\"verb-red\">risikofrei</span>.",
      ruSentence: "Инвестиция считается почти безрисковой.",
    },
  },
  {
    level: "A2",
    front: {
      de: "gefährlich",
      ru: "опасный",
      deSentence: "Der Plan ist <span class=\"verb-red\">gefährlich</span>.",
      ruSentence: "План опасен.",
    },
    back: {
      de: "heikel",
      ru: "деликатный / щекотливый / рискованный",
      deSentence: "Die Verhandlung war politisch äußerst <span class=\"verb-red\">heikel</span>.",
      ruSentence: "Переговоры были политически крайне щекотливыми.",
    },
  },
  {
    level: "A2",
    front: {
      de: "faul",
      ru: "ленивый",
      deSentence: "Er ist <span class=\"verb-red\">faul</span>.",
      ruSentence: "Он ленив.",
    },
    back: {
      de: "arbeitsscheu",
      ru: "избегающий работы / ленивый",
      deSentence: "Er gilt als <span class=\"verb-red\">arbeitsscheu</span> und meidet Verantwortung.",
      ruSentence: "Он слывёт не любящим работать и избегает ответственности.",
    },
  },
  {
    level: "A1",
    front: {
      de: "fleißig",
      ru: "прилежный / трудолюбивый",
      deSentence: "Sie ist <span class=\"verb-red\">fleißig</span>.",
      ruSentence: "Она прилежна.",
    },
    back: {
      de: "strebsam",
      ru: "целеустремлённый / усердный",
      deSentence: "Sie ist sehr <span class=\"verb-red\">strebsam</span> und zielgerichtet.",
      ruSentence: "Она очень усердна и целеустремлённа.",
    },
  },
  {
    level: "A2",
    front: {
      de: "langsam",
      ru: "медленный",
      deSentence: "Der Prozess war <span class=\"verb-red\">langsam</span>.",
      ruSentence: "Процесс шёл медленно.",
    },
    back: {
      de: "schleppend",
      ru: "вялый / медленный / затяжной",
      deSentence: "Der Fortschritt verlief äußerst <span class=\"verb-red\">schleppend</span>.",
      ruSentence: "Прогресс шёл крайне медленно.",
    },
  },
  {
    level: "A2",
    front: {
      de: "schnell",
      ru: "быстрый",
      deSentence: "Die Katze ist <span class=\"verb-red\">schnell</span>.",
      ruSentence: "Кошка быстрая.",
    },
    back: {
      de: "flink",
      ru: "проворный / шустрый",
      deSentence: "Die Katze war <span class=\"verb-red\">flink</span> und kaum zu fangen.",
      ruSentence: "Кошка была шустрой, её почти невозможно поймать.",
    },
  },
  {
    level: "A1",
    front: {
      de: "süß",
      ru: "милый",
      deSentence: "Das Baby ist <span class=\"verb-red\">süß</span>.",
      ruSentence: "Малыш милый.",
    },
    back: {
      de: "niedlich",
      ru: "миловидный / очаровательный",
      deSentence: "Das Kätzchen war einfach nur <span class=\"verb-red\">niedlich</span>.",
      ruSentence: "Котёнок был просто очарователен.",
    },
  },
  {
    level: "A2",
    front: {
      de: "hässlich",
      ru: "некрасивый",
      deSentence: "Der Raum ist <span class=\"verb-red\">hässlich</span>.",
      ruSentence: "Помещение некрасивое.",
    },
    back: {
      de: "abstoßend",
      ru: "отталкивающий",
      deSentence: "Die Tapete war geradezu <span class=\"verb-red\">abstoßend</span>.",
      ruSentence: "Обои были прямо-таки отталкивающими.",
    },
  },
  {
    level: "A1",
    front: {
      de: "mutig",
      ru: "смелый",
      deSentence: "Der Junge ist <span class=\"verb-red\">mutig</span>.",
      ruSentence: "Мальчик смелый.",
    },
    back: {
      de: "tapfer",
      ru: "храбрый / мужественный",
      deSentence: "Das Mädchen kämpfte <span class=\"verb-red\">tapfer</span> gegen ihre Angst.",
      ruSentence: "Девочка храбро боролась со своим страхом.",
    },
  },
  {
    level: "A1",
    front: {
      de: "ängstlich",
      ru: "боязливый",
      deSentence: "Der Junge war <span class=\"verb-red\">ängstlich</span>.",
      ruSentence: "Мальчик был боязливым.",
    },
    back: {
      de: "furchtsam",
      ru: "робкий / пугливый",
      deSentence: "Das Kind schaute <span class=\"verb-red\">furchtsam</span> zur Tür.",
      ruSentence: "Ребёнок робко посмотрел на дверь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "ehrlich",
      ru: "честный",
      deSentence: "Sie war <span class=\"verb-red\">ehrlich</span>.",
      ruSentence: "Она была честна.",
    },
    back: {
      de: "aufrichtig",
      ru: "искренний",
      deSentence: "Ihr Ton war direkt und <span class=\"verb-red\">aufrichtig</span>.",
      ruSentence: "Её тон был прямым и искренним.",
    },
  },
  {
    level: "A1",
    front: {
      de: "unehrlich",
      ru: "нечестный",
      deSentence: "Er war <span class=\"verb-red\">unehrlich</span>.",
      ruSentence: "Он был нечестен.",
    },
    back: {
      de: "verlogen",
      ru: "лживый / фальшивый",
      deSentence: "Sein Verhalten war durch und durch <span class=\"verb-red\">verlogen</span>.",
      ruSentence: "Его поведение было насквозь лживым.",
    },
  },
  {
    level: "A1",
    front: {
      de: "hungrig",
      ru: "голодный",
      deSentence: "Ich bin <span class=\"verb-red\">hungrig</span>.",
      ruSentence: "Я голоден.",
    },
    back: {
      de: "ausgehungert",
      ru: "проголодавшийся / голодный как волк",
      deSentence: "Nach dem Lauf war ich regelrecht <span class=\"verb-red\">ausgehungert</span>.",
      ruSentence: "После пробежки я был буквально зверски голоден.",
    },
  },
  {
    level: "A1",
    front: {
      de: "durstig",
      ru: "испытывающий жажду",
      deSentence: "Ich bin <span class=\"verb-red\">durstig</span>.",
      ruSentence: "Я хочу пить.",
    },
    back: {
      de: "dehydriert",
      ru: "обезвоженный",
      deSentence: "Ich war <span class=\"verb-red\">dehydriert</span> nach dem Wandern in der Sonne.",
      ruSentence: "После похода на солнце у меня было обезвоживание.",
    },
  },
  {
    level: "A1",
    front: {
      de: "beschäftigt",
      ru: "занятый",
      deSentence: "Ich bin <span class=\"verb-red\">beschäftigt</span>.",
      ruSentence: "Я занят.",
    },
    back: {
      de: "überfordert",
      ru: "перегруженный / не справляющийся",
      deSentence: "Diese Woche war ich völlig <span class=\"verb-red\">überfordert</span> mit der Arbeit.",
      ruSentence: "На этой неделе я был полностью перегружен работой.",
    },
  },
  {
    level: "A1",
    front: {
      de: "zufrieden",
      ru: "довольный",
      deSentence: "Ich bin <span class=\"verb-red\">zufrieden</span>.",
      ruSentence: "Я доволен.",
    },
    back: {
      de: "ausgeglichen",
      ru: "уравновешенный",
      deSentence: "Er wirkt sehr <span class=\"verb-red\">ausgeglichen</span> in seinem neuen Job.",
      ruSentence: "На новой работе он выглядит очень уравновешенным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "unzufrieden",
      ru: "недовольный",
      deSentence: "Sie ist <span class=\"verb-red\">unzufrieden</span>.",
      ruSentence: "Она недовольна.",
    },
    back: {
      de: "enttäuscht",
      ru: "разочарованный",
      deSentence: "Die Kundin war <span class=\"verb-red\">enttäuscht</span> vom schlechten Service.",
      ruSentence: "Клиентка была разочарована плохим сервисом.",
    },
  },
  {
    level: "A1",
    front: {
      de: "fit",
      ru: "в хорошей форме / бодрый",
      deSentence: "Ich bin <span class=\"verb-red\">fit</span>.",
      ruSentence: "Я в форме.",
    },
    back: {
      de: "leistungsfähig",
      ru: "работоспособный / выносливый",
      deSentence: "Heute bin ich besonders <span class=\"verb-red\">leistungsfähig</span> beim Training.",
      ruSentence: "Сегодня на тренировке я особенно вынослив.",
    },
  },
  {
    level: "A1",
    front: {
      de: "müde",
      ru: "уставший",
      deSentence: "Ich bin <span class=\"verb-red\">müde</span>.",
      ruSentence: "Я устал.",
    },
    back: {
      de: "schläfrig",
      ru: "сонный",
      deSentence: "Ich war so <span class=\"verb-red\">schläfrig</span>, dass ich im Bus eingeschlafen bin.",
      ruSentence: "Я был настолько сонным, что уснул в автобусе.",
    },
  },
  {
    level: "A1",
    front: {
      de: "freundlich",
      ru: "дружелюбный / приятный",
      deSentence: "Die Stimme war <span class=\"verb-red\">freundlich</span>.",
      ruSentence: "Голос был дружелюбным.",
    },
    back: {
      de: "wohltuend",
      ru: "благотворный / успокаивающий",
      deSentence: "Die Stimme des Arztes war <span class=\"verb-red\">wohltuend</span> und beruhigend.",
      ruSentence: "Голос врача был благотворным и успокаивающим.",
    },
  },
  {
    level: "A1",
    front: {
      de: "laut",
      ru: "громкий",
      deSentence: "Das Geräusch war <span class=\"verb-red\">laut</span>.",
      ruSentence: "Шум был громким.",
    },
    back: {
      de: "durchdringend",
      ru: "пронзительный",
      deSentence: "Der Alarm war <span class=\"verb-red\">durchdringend</span> und kaum auszuhalten.",
      ruSentence: "Сигнал тревоги был пронзительным и едва выносимым.",
    },
  },
  {
    level: "A1",
    front: {
      de: "leise",
      ru: "тихий",
      deSentence: "Sie spricht <span class=\"verb-red\">leise</span>.",
      ruSentence: "Она говорит тихо.",
    },
    back: {
      de: "kaum hörbar",
      ru: "едва слышный",
      deSentence: "Ihre Stimme war <span class=\"verb-red\">kaum hörbar</span> im großen Saal.",
      ruSentence: "В большом зале её голос был едва слышен.",
    },
  },
  {
    level: "A1",
    front: {
      de: "klein",
      ru: "небольшой",
      deSentence: "Das Fest war <span class=\"verb-red\">klein</span>.",
      ruSentence: "Праздник был небольшим.",
    },
    back: {
      de: "überschaubar",
      ru: "небольшой / камерный / обозримый",
      deSentence: "Das Event war <span class=\"verb-red\">überschaubar</span> und familiär.",
      ruSentence: "Мероприятие было камерным и уютным, по-семейному.",
    },
  },
  {
    level: "A1",
    front: {
      de: "groß",
      ru: "большой",
      deSentence: "Der Turm ist <span class=\"verb-red\">groß</span>.",
      ruSentence: "Башня большая.",
    },
    back: {
      de: "monumental",
      ru: "монументальный",
      deSentence: "Der Bau war <span class=\"verb-red\">monumental</span> und eindrucksvoll.",
      ruSentence: "Сооружение было монументальным и впечатляющим.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schön",
      ru: "красивый",
      deSentence: "Das Bild ist <span class=\"verb-red\">schön</span>.",
      ruSentence: "Картина красивая.",
    },
    back: {
      de: "ansprechend",
      ru: "привлекательный / приятный глазу",
      deSentence: "Das Design ist schlicht und <span class=\"verb-red\">ansprechend</span>.",
      ruSentence: "Дизайн лаконичный и привлекательный.",
    },
  },
  {
    level: "A2",
    front: {
      de: "schlecht",
      ru: "плохой",
      deSentence: "Das Produkt war <span class=\"verb-red\">schlecht</span>.",
      ruSentence: "Товар был плохим.",
    },
    back: {
      de: "mangelhaft",
      ru: "неудовлетворительный / с дефектами",
      deSentence: "Die Verarbeitung war eindeutig <span class=\"verb-red\">mangelhaft</span>.",
      ruSentence: "Исполнение было явно неудовлетворительным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "wichtig",
      ru: "важный",
      deSentence: "Die Prüfung ist <span class=\"verb-red\">wichtig</span>.",
      ruSentence: "Экзамен важен.",
    },
    back: {
      de: "entscheidend",
      ru: "решающий",
      deSentence: "Diese Phase ist <span class=\"verb-red\">entscheidend</span> für den Erfolg.",
      ruSentence: "Этот этап решающий для успеха.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lustig",
      ru: "весёлый / смешной",
      deSentence: "Der Clown war <span class=\"verb-red\">lustig</span>.",
      ruSentence: "Клоун был смешным.",
    },
    back: {
      de: "humorvoll",
      ru: "с чувством юмора / весёлый",
      deSentence: "Der Redner war sehr <span class=\"verb-red\">humorvoll</span> und lebendig.",
      ruSentence: "Оратор был очень весёлым и живым.",
    },
  },
  {
    level: "A1",
    front: {
      de: "traurig",
      ru: "грустный",
      deSentence: "Der Film war <span class=\"verb-red\">traurig</span>.",
      ruSentence: "Фильм был грустным.",
    },
    back: {
      de: "herzzerreißend",
      ru: "душераздирающий",
      deSentence: "Die Szene war einfach <span class=\"verb-red\">herzzerreißend</span>.",
      ruSentence: "Эта сцена была просто душераздирающей.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sicher",
      ru: "надёжный / устойчивый",
      deSentence: "Das Haus ist <span class=\"verb-red\">sicher</span>.",
      ruSentence: "Дом надёжен.",
    },
    back: {
      de: "stabil",
      ru: "устойчивый / прочный",
      deSentence: "Die Konstruktion war <span class=\"verb-red\">stabil</span> trotz des Sturms.",
      ruSentence: "Конструкция выстояла и осталась устойчивой несмотря на шторм.",
    },
  },
  {
    level: "A1",
    front: {
      de: "gefährlich",
      ru: "опасный",
      deSentence: "Die Straße ist <span class=\"verb-red\">gefährlich</span>.",
      ruSentence: "Дорога опасна.",
    },
    back: {
      de: "brenzlig",
      ru: "опасный / критический",
      deSentence: "Die Situation wurde <span class=\"verb-red\">brenzlig</span> und unübersichtlich.",
      ruSentence: "Ситуация стала опасной и запутанной.",
    },
  },
  {
    level: "A1",
    front: {
      de: "lecker",
      ru: "вкусный",
      deSentence: "Das Eis ist <span class=\"verb-red\">lecker</span>.",
      ruSentence: "Мороженое вкусное.",
    },
    back: {
      de: "exquisit",
      ru: "изысканный",
      deSentence: "Das Menü war <span class=\"verb-red\">exquisit</span> wie in einem Gourmetlokal.",
      ruSentence: "Меню было изысканным, как в ресторане высокой кухни.",
    },
  },
  {
    level: "A1",
    front: {
      de: "sauber",
      ru: "чистый",
      deSentence: "Die Küche ist <span class=\"verb-red\">sauber</span>.",
      ruSentence: "Кухня чистая.",
    },
    back: {
      de: "hygienisch",
      ru: "гигиеничный",
      deSentence: "Die Praxis ist sehr <span class=\"verb-red\">hygienisch</span> geführt.",
      ruSentence: "В клинике очень строго соблюдается гигиена.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schmutzig",
      ru: "грязный",
      deSentence: "Der Teppich ist <span class=\"verb-red\">schmutzig</span>.",
      ruSentence: "Ковёр грязный.",
    },
    back: {
      de: "ungepflegt",
      ru: "неухоженный / запущенный",
      deSentence: "Die Anlage wirkte insgesamt <span class=\"verb-red\">ungepflegt</span>.",
      ruSentence: "Территория в целом выглядела неухоженной.",
    },
  },
  {
    level: "A1",
    front: {
      de: "leicht",
      ru: "лёгкий / простой",
      deSentence: "Die Aufgabe ist <span class=\"verb-red\">leicht</span>.",
      ruSentence: "Задание лёгкое.",
    },
    back: {
      de: "simpel",
      ru: "простой / незамысловатый",
      deSentence: "Die Anwendung war technisch sehr <span class=\"verb-red\">simpel</span>.",
      ruSentence: "Приложение было технически очень простым.",
    },
  },
  {
    level: "A1",
    front: {
      de: "schwer",
      ru: "сложный / трудоёмкий",
      deSentence: "Das Projekt ist <span class=\"verb-red\">schwer</span>.",
      ruSentence: "Проект сложный.",
    },
    back: {
      de: "aufwendig",
      ru: "трудоёмкий / затратный",
      deSentence: "Die Renovierung war <span class=\"verb-red\">aufwendig</span> und teuer.",
      ruSentence: "Ремонт был трудоёмким и дорогим.",
    },
  },
  {
    level: "A1",
    front: {
      de: "früh",
      ru: "рано",
      deSentence: "Ich bin <span class=\"verb-red\">früh</span> aufgestanden.",
      ruSentence: "Я встал рано.",
    },
    back: {
      de: "zeitig",
      ru: "заблаговременно / рано",
      deSentence: "Ich kam heute sehr <span class=\"verb-red\">zeitig</span> ins Büro.",
      ruSentence: "Сегодня я пришёл в офис очень рано.",
    },
  },
  {
    level: "A1",
    front: {
      de: "spät",
      ru: "поздний / с опозданием",
      deSentence: "Der Zug war <span class=\"verb-red\">spät</span>.",
      ruSentence: "Поезд опоздал.",
    },
    back: {
      de: "verspätet",
      ru: "запоздалый / с опозданием",
      deSentence: "Das Paket wurde stark <span class=\"verb-red\">verspätet</span> geliefert.",
      ruSentence: "Посылка была доставлена со значительным опозданием.",
    },
  },
  {
    level: "A1",
    front: {
      de: "freundlich",
      ru: "добрый / ласковый",
      deSentence: "Das Kind ist <span class=\"verb-red\">freundlich</span>.",
      ruSentence: "Ребёнок добрый.",
    },
    back: {
      de: "sanft",
      ru: "нежный / мягкий",
      deSentence: "Das Baby hat ein sehr <span class=\"verb-red\">sanft</span>es Wesen.",
      ruSentence: "У малыша очень нежный характер.",
    },
  },
  {
    level: "A1",
    front: {
      de: "unfreundlich",
      ru: "недружелюбный",
      deSentence: "Der Mann war <span class=\"verb-red\">unfreundlich</span>.",
      ruSentence: "Мужчина был недружелюбным.",
    },
    back: {
      de: "abweisend",
      ru: "отчуждённый / неприязненный",
      deSentence: "Sie reagierte kalt und <span class=\"verb-red\">abweisend</span>.",
      ruSentence: "Она отреагировала холодно и отчуждённо.",
    },
  },
  {
    level: "A1",
    front: {
      de: "groß",
      ru: "большой",
      deSentence: "Der Baum ist <span class=\"verb-red\">groß</span>.",
      ruSentence: "Дерево большое.",
    },
    back: {
      de: "eindrucksvoll",
      ru: "впечатляющий",
      deSentence: "Der Baum war wirklich <span class=\"verb-red\">eindrucksvoll</span> in seiner Größe.",
      ruSentence: "Дерево было действительно впечатляющим по своим размерам.",
    },
  },
  {
    level: "A1",
    front: {
      de: "klein",
      ru: "маленький / ограниченный",
      deSentence: "Der Raum ist <span class=\"verb-red\">klein</span>.",
      ruSentence: "Пространство небольшое.",
    },
    back: {
      de: "begrenzt",
      ru: "ограниченный",
      deSentence: "Die Auswahl war stark <span class=\"verb-red\">begrenzt</span>.",
      ruSentence: "Выбор был сильно ограничен.",
    },
  },
  {
    level: "A1",
    front: {
      de: "müde",
      ru: "уставший",
      deSentence: "Ich bin <span class=\"verb-red\">müde</span>.",
      ruSentence: "Я устал.",
    },
    back: {
      de: "ausgelaugt",
      ru: "выжатый / истощённый",
      deSentence: "Ich fühlte mich völlig <span class=\"verb-red\">ausgelaugt</span> nach der Arbeit.",
      ruSentence: "После работы я чувствовал себя полностью выжатым.",
    },
  },
  {
    level: "A1",
    front: {
      de: "wach",
      ru: "бодрый / внимательный",
      deSentence: "Ich bin <span class=\"verb-red\">wach</span>.",
      ruSentence: "Я бодр.",
    },
    back: {
      de: "aufnahmefähig",
      ru: "восприимчивый / соображающий",
      deSentence: "Heute früh war ich besonders <span class=\"verb-red\">aufnahmefähig</span> im Unterricht.",
      ruSentence: "Сегодня утром на уроке я был особенно восприимчив.",
    },
  },
  {
    level: "A1",
    front: {
      de: "arm",
      ru: "бедный",
      deSentence: "Er ist <span class=\"verb-red\">arm</span>.",
      ruSentence: "Он беден.",
    },
    back: {
      de: "hilfsbedürftig",
      ru: "нуждающийся в помощи",
      deSentence: "Die Familie ist <span class=\"verb-red\">hilfsbedürftig</span> und bekommt Unterstützung.",
      ruSentence: "Семья нуждается в помощи и получает поддержку.",
    },
  },
  {
    level: "A1",
    front: {
      de: "reich",
      ru: "богатый",
      deSentence: "Sie ist <span class=\"verb-red\">reich</span>.",
      ruSentence: "Она богата.",
    },
    back: {
      de: "vermögend",
      ru: "состоятельный",
      deSentence: "Die Unternehmerin ist sehr <span class=\"verb-red\">vermögend</span>.",
      ruSentence: "Предпринимательница очень состоятельна.",
    },
  },
  {
    level: "A2",
    front: {
      de: "stabil",
      ru: "прочный / устойчивый",
      deSentence: "Das Regal ist <span class=\"verb-red\">stabil</span>.",
      ruSentence: "Полка устойчива.",
    },
    back: {
      de: "dauerhaft",
      ru: "долговременный / прочный",
      deSentence: "Die Lösung ist <span class=\"verb-red\">dauerhaft</span> tragfähig.",
      ruSentence: "Это решение жизнеспособно в долгосрочной перспективе.",
    },
  },
  {
    level: "A2",
    front: {
      de: "zerbrechlich",
      ru: "хрупкий",
      deSentence: "Das Glas ist <span class=\"verb-red\">zerbrechlich</span>.",
      ruSentence: "Стекло хрупкое.",
    },
    back: {
      de: "empfindlich",
      ru: "чувствительный / хрупкий",
      deSentence: "Das Gerät ist technisch sehr <span class=\"verb-red\">empfindlich</span>.",
      ruSentence: "Прибор технически очень чувствителен.",
    },
  },
  {
    level: "A1",
    front: {
      de: "ehrlich",
      ru: "честный",
      deSentence: "Er ist <span class=\"verb-red\">ehrlich</span>.",
      ruSentence: "Он честен.",
    },
    back: {
      de: "transparent",
      ru: "прозрачный / открытый",
      deSentence: "Die Kommunikation war offen und <span class=\"verb-red\">transparent</span>.",
      ruSentence: "Коммуникация была открытой и прозрачной.",
    },
  },
  {
    level: "A1",
    front: {
      de: "unehrlich",
      ru: "нечестный",
      deSentence: "Der Junge war <span class=\"verb-red\">unehrlich</span>.",
      ruSentence: "Мальчик был нечестен.",
    },
    back: {
      de: "manipulativ",
      ru: "манипулятивный",
      deSentence: "Der Verkäufer war <span class=\"verb-red\">manipulativ</span> und intransparent.",
      ruSentence: "Продавец действовал манипулятивно и непрозрачно.",
    },
  },
  {
    level: "A1",
    front: {
      de: "höflich",
      ru: "вежливый",
      deSentence: "Die Dame war <span class=\"verb-red\">höflich</span>.",
      ruSentence: "Дама была вежлива.",
    },
    back: {
      de: "respektvoll",
      ru: "уважительный",
      deSentence: "Die Antwort war ruhig und <span class=\"verb-red\">respektvoll</span> formuliert.",
      ruSentence: "Ответ был сформулирован спокойно и уважительно.",
    },
  },
  {
    level: "A1",
    front: {
      de: "unhöflich",
      ru: "невежливый",
      deSentence: "Die Antwort war <span class=\"verb-red\">unhöflich</span>.",
      ruSentence: "Ответ был невежливым.",
    },
    back: {
      de: "verletzend",
      ru: "обидный / ранящий",
      deSentence: "Seine Bemerkung war <span class=\"verb-red\">verletzend</span> und taktlos.",
      ruSentence: "Его замечание было обидным и бестактным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "alt",
      ru: "старый / старинный",
      deSentence: "Das Rezept ist <span class=\"verb-red\">alt</span>.",
      ruSentence: "Рецепт старый.",
    },
    back: {
      de: "traditionell",
      ru: "традиционный",
      deSentence: "Es ist ein <span class=\"verb-red\">traditionell</span>es Gericht aus der Region.",
      ruSentence: "Это традиционное блюдо этого региона.",
    },
  },
  {
    level: "A1",
    front: {
      de: "neu",
      ru: "новый",
      deSentence: "Die Wohnung ist <span class=\"verb-red\">neu</span>.",
      ruSentence: "Квартира новая.",
    },
    back: {
      de: "modernisiert",
      ru: "модернизированный / обновлённый",
      deSentence: "Die Anlage wurde komplett <span class=\"verb-red\">modernisiert</span>.",
      ruSentence: "Комплекс был полностью модернизирован.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Auto",
      ru: "автомобиль / машина",
      deSentence: "Das <span class=\"verb-red\">Auto</span> steht vor dem Haus.",
      ruSentence: "Машина стоит перед домом.",
    },
    back: {
      de: "das Fahrzeug",
      ru: "транспортное средство",
      deSentence: "Das <span class=\"verb-red\">Fahrzeug</span> steht vor dem Haus.",
      ruSentence: "Транспортное средство стоит перед домом.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Schule",
      ru: "школа",
      deSentence: "Die <span class=\"verb-red\">Schule</span> ist geschlossen.",
      ruSentence: "Школа закрыта.",
    },
    back: {
      de: "die Bildungseinrichtung",
      ru: "учебное заведение",
      deSentence: "Die <span class=\"verb-red\">Bildungseinrichtung</span> ist geschlossen.",
      ruSentence: "Учебное заведение закрыто.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Arbeit",
      ru: "работа",
      deSentence: "Ich habe viel <span class=\"verb-red\">Arbeit</span>.",
      ruSentence: "У меня много работы.",
    },
    back: {
      de: "die Beschäftigung",
      ru: "занятие / трудовая деятельность",
      deSentence: "Ich habe viel <span class=\"verb-red\">Beschäftigung</span>.",
      ruSentence: "У меня много дел и занятий.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Geld",
      ru: "деньги",
      deSentence: "Ich brauche <span class=\"verb-red\">Geld</span>.",
      ruSentence: "Мне нужны деньги.",
    },
    back: {
      de: "die finanziellen Mittel",
      ru: "финансовые средства",
      deSentence: "Ich brauche finanzielle Mittel.",
      ruSentence: "Мне нужны финансовые средства.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Buch",
      ru: "книга",
      deSentence: "Ich lese ein spannendes <span class=\"verb-red\">Buch</span>.",
      ruSentence: "Я читаю увлекательную книгу.",
    },
    back: {
      de: "die Lektüre",
      ru: "чтение / книга для чтения",
      deSentence: "Ich lese eine spannende <span class=\"verb-red\">Lektüre</span>.",
      ruSentence: "Я читаю увлекательное чтиво.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Weg",
      ru: "путь / дорога",
      deSentence: "Der <span class=\"verb-red\">Weg</span> ist lang.",
      ruSentence: "Путь долгий.",
    },
    back: {
      de: "die Route",
      ru: "маршрут",
      deSentence: "Die <span class=\"verb-red\">Route</span> ist lang.",
      ruSentence: "Маршрут долгий.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Haus",
      ru: "дом",
      deSentence: "Das <span class=\"verb-red\">Haus</span> hat drei Zimmer.",
      ruSentence: "В доме три комнаты.",
    },
    back: {
      de: "die Immobilie",
      ru: "недвижимость / объект недвижимости",
      deSentence: "Die <span class=\"verb-red\">Immobilie</span> hat drei Zimmer.",
      ruSentence: "В этом объекте недвижимости три комнаты.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Essen",
      ru: "еда",
      deSentence: "Das <span class=\"verb-red\">Essen</span> ist gesund.",
      ruSentence: "Еда полезная.",
    },
    back: {
      de: "die Ernährung",
      ru: "питание",
      deSentence: "Die <span class=\"verb-red\">Ernährung</span> ist gesund.",
      ruSentence: "Питание полезное.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Zeit",
      ru: "время",
      deSentence: "Ich habe keine <span class=\"verb-red\">Zeit</span>.",
      ruSentence: "У меня нет времени.",
    },
    back: {
      de: "der Zeitraum",
      ru: "промежуток времени / период",
      deSentence: "Ich habe keinen <span class=\"verb-red\">Zeitraum</span>.",
      ruSentence: "У меня нет свободного периода времени.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Sprache",
      ru: "язык",
      deSentence: "Die <span class=\"verb-red\">Sprache</span> ist schwer zu lernen.",
      ruSentence: "Язык трудно учить.",
    },
    back: {
      de: "die Ausdrucksweise",
      ru: "манера выражаться / язык",
      deSentence: "Die <span class=\"verb-red\">Ausdrucksweise</span> ist schwer zu lernen.",
      ruSentence: "Манеру выражения трудно освоить.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Freund",
      ru: "друг",
      deSentence: "Mein <span class=\"verb-red\">Freund</span> ist nett.",
      ruSentence: "Мой друг милый.",
    },
    back: {
      de: "der Bekannte",
      ru: "знакомый",
      deSentence: "Mein <span class=\"verb-red\">Bekannte</span>r ist nett.",
      ruSentence: "Мой знакомый милый.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Kleidung",
      ru: "одежда",
      deSentence: "Die <span class=\"verb-red\">Kleidung</span> ist teuer.",
      ruSentence: "Одежда дорогая.",
    },
    back: {
      de: "die Bekleidung",
      ru: "одежда / одеяние",
      deSentence: "Die <span class=\"verb-red\">Bekleidung</span> ist teuer.",
      ruSentence: "Одежда дорогая.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Zimmer",
      ru: "комната",
      deSentence: "Das <span class=\"verb-red\">Zimmer</span> ist groß.",
      ruSentence: "Комната большая.",
    },
    back: {
      de: "der Raum",
      ru: "помещение / комната",
      deSentence: "Der <span class=\"verb-red\">Raum</span> ist groß.",
      ruSentence: "Помещение большое.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Bild",
      ru: "картина / изображение",
      deSentence: "Das <span class=\"verb-red\">Bild</span> hängt an der Wand.",
      ruSentence: "Картина висит на стене.",
    },
    back: {
      de: "die Abbildung",
      ru: "изображение / иллюстрация",
      deSentence: "Die <span class=\"verb-red\">Abbildung</span> hängt an der Wand.",
      ruSentence: "Изображение висит на стене.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Stadt",
      ru: "город",
      deSentence: "Die <span class=\"verb-red\">Stadt</span> ist laut.",
      ruSentence: "Город шумный.",
    },
    back: {
      de: "das Stadtgebiet",
      ru: "городская территория / черте города",
      deSentence: "Das <span class=\"verb-red\">Stadtgebiet</span> ist laut.",
      ruSentence: "В черте города шумно.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Lehrer",
      ru: "учитель",
      deSentence: "Der <span class=\"verb-red\">Lehrer</span> ist freundlich.",
      ruSentence: "Учитель дружелюбен.",
    },
    back: {
      de: "die Lehrkraft",
      ru: "преподаватель / педагог",
      deSentence: "Die <span class=\"verb-red\">Lehrkraft</span> ist freundlich.",
      ruSentence: "Преподаватель дружелюбен.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Chef",
      ru: "начальник / шеф",
      deSentence: "Der <span class=\"verb-red\">Chef</span> ist streng.",
      ruSentence: "Начальник строг.",
    },
    back: {
      de: "die Führungskraft",
      ru: "руководитель",
      deSentence: "Die <span class=\"verb-red\">Führungskraft</span> ist streng.",
      ruSentence: "Руководитель строг.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Hilfe",
      ru: "помощь",
      deSentence: "Ich brauche <span class=\"verb-red\">Hilfe</span>.",
      ruSentence: "Мне нужна помощь.",
    },
    back: {
      de: "die Unterstützung",
      ru: "поддержка",
      deSentence: "Ich brauche <span class=\"verb-red\">Unterstützung</span>.",
      ruSentence: "Мне нужна поддержка.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Flugzeug",
      ru: "самолёт",
      deSentence: "Das <span class=\"verb-red\">Flugzeug</span> landet bald.",
      ruSentence: "Самолёт скоро приземлится.",
    },
    back: {
      de: "die Maschine",
      ru: "самолёт / машина",
      deSentence: "Die <span class=\"verb-red\">Maschine</span> landet bald.",
      ruSentence: "Самолёт скоро приземлится.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Fehler",
      ru: "ошибка",
      deSentence: "Ich habe einen <span class=\"verb-red\">Fehler</span> gemacht.",
      ruSentence: "Я совершил ошибку.",
    },
    back: {
      de: "die Ungenauigkeit",
      ru: "неточность",
      deSentence: "Ich habe eine <span class=\"verb-red\">Ungenauigkeit</span> gemacht.",
      ruSentence: "Я допустил неточность.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Frage",
      ru: "вопрос",
      deSentence: "Ich habe eine <span class=\"verb-red\">Frage</span>.",
      ruSentence: "У меня есть вопрос.",
    },
    back: {
      de: "die Anfrage",
      ru: "запрос",
      deSentence: "Ich habe eine <span class=\"verb-red\">Anfrage</span>.",
      ruSentence: "У меня есть запрос.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Urlaub",
      ru: "отпуск",
      deSentence: "Ich mache <span class=\"verb-red\">Urlaub</span> in Spanien.",
      ruSentence: "Я провожу отпуск в Испании.",
    },
    back: {
      de: "die Ferienreise",
      ru: "каникулярная поездка / отпускная поездка",
      deSentence: "Ich mache eine <span class=\"verb-red\">Ferienreise</span> nach Spanien.",
      ruSentence: "Я совершаю поездку на отдых в Испанию.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Problem",
      ru: "проблема",
      deSentence: "Ich habe ein <span class=\"verb-red\">Problem</span>.",
      ruSentence: "У меня проблема.",
    },
    back: {
      de: "die Schwierigkeit",
      ru: "трудность / сложность",
      deSentence: "Ich habe eine <span class=\"verb-red\">Schwierigkeit</span>.",
      ruSentence: "У меня возникла трудность.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Test",
      ru: "тест / контрольная",
      deSentence: "Ich schreibe einen <span class=\"verb-red\">Test</span>.",
      ruSentence: "Я пишу тест.",
    },
    back: {
      de: "die Prüfung",
      ru: "экзамен / проверка",
      deSentence: "Ich schreibe eine <span class=\"verb-red\">Prüfung</span>.",
      ruSentence: "Я сдаю экзамен.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Antwort",
      ru: "ответ",
      deSentence: "Ich kenne die <span class=\"verb-red\">Antwort</span>.",
      ruSentence: "Я знаю ответ.",
    },
    back: {
      de: "die Rückmeldung",
      ru: "отклик / обратная связь / ответ",
      deSentence: "Ich kenne die <span class=\"verb-red\">Rückmeldung</span>.",
      ruSentence: "Мне известен ответ.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Idee",
      ru: "идея",
      deSentence: "Ich habe eine gute <span class=\"verb-red\">Idee</span>.",
      ruSentence: "У меня хорошая идея.",
    },
    back: {
      de: "das Konzept",
      ru: "концепция",
      deSentence: "Ich habe ein gutes <span class=\"verb-red\">Konzept</span>.",
      ruSentence: "У меня хорошая концепция.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Plan",
      ru: "план",
      deSentence: "Ich habe einen <span class=\"verb-red\">Plan</span>.",
      ruSentence: "У меня есть план.",
    },
    back: {
      de: "die Strategie",
      ru: "стратегия",
      deSentence: "Ich habe eine <span class=\"verb-red\">Strategie</span>.",
      ruSentence: "У меня есть стратегия.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Meinung",
      ru: "мнение",
      deSentence: "Das ist meine <span class=\"verb-red\">Meinung</span>.",
      ruSentence: "Это моё мнение.",
    },
    back: {
      de: "die Ansicht",
      ru: "точка зрения / взгляд",
      deSentence: "Das ist meine <span class=\"verb-red\">Ansicht</span>.",
      ruSentence: "Такова моя точка зрения.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Beruf",
      ru: "профессия",
      deSentence: "Mein <span class=\"verb-red\">Beruf</span> ist Lehrer.",
      ruSentence: "Моя профессия — учитель.",
    },
    back: {
      de: "die Tätigkeit",
      ru: "деятельность / род занятий",
      deSentence: "Meine <span class=\"verb-red\">Tätigkeit</span> ist Lehrer.",
      ruSentence: "Моя деятельность связана с преподаванием.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Aufgabe",
      ru: "задача / задание",
      deSentence: "Ich mache meine <span class=\"verb-red\">Aufgabe</span>.",
      ruSentence: "Я выполняю своё задание.",
    },
    back: {
      de: "die Verpflichtung",
      ru: "обязательство / обязанность",
      deSentence: "Ich erfülle meine <span class=\"verb-red\">Verpflichtung</span>.",
      ruSentence: "Я выполняю своё обязательство.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Anfang",
      ru: "начало",
      deSentence: "Der <span class=\"verb-red\">Anfang</span> war schwer.",
      ruSentence: "Начало было трудным.",
    },
    back: {
      de: "der Beginn",
      ru: "начало",
      deSentence: "Der <span class=\"verb-red\">Beginn</span> war schwer.",
      ruSentence: "Начало было трудным.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Ende",
      ru: "конец",
      deSentence: "Das <span class=\"verb-red\">Ende</span> ist nah.",
      ruSentence: "Конец близок.",
    },
    back: {
      de: "der Abschluss",
      ru: "завершение / окончание",
      deSentence: "Der <span class=\"verb-red\">Abschluss</span> ist nah.",
      ruSentence: "Завершение уже близко.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Straße",
      ru: "улица",
      deSentence: "Ich wohne in dieser <span class=\"verb-red\">Straße</span>.",
      ruSentence: "Я живу на этой улице.",
    },
    back: {
      de: "die Fahrbahn",
      ru: "проезжая часть / дорога",
      deSentence: "Ich wohne an dieser <span class=\"verb-red\">Fahrbahn</span>.",
      ruSentence: "Я живу у этой проезжей части.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Bahnhof",
      ru: "вокзал / станция",
      deSentence: "Ich bin am <span class=\"verb-red\">Bahnhof</span>.",
      ruSentence: "Я на вокзале.",
    },
    back: {
      de: "die Bahnstation",
      ru: "железнодорожная станция",
      deSentence: "Ich bin an der <span class=\"verb-red\">Bahnstation</span>.",
      ruSentence: "Я на железнодорожной станции.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Reise",
      ru: "поездка / путешествие",
      deSentence: "Die <span class=\"verb-red\">Reise</span> war schön.",
      ruSentence: "Поездка была прекрасной.",
    },
    back: {
      de: "die Fahrt",
      ru: "поездка / езда",
      deSentence: "Die <span class=\"verb-red\">Fahrt</span> war schön.",
      ruSentence: "Поездка была хорошей.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Wetter",
      ru: "погода",
      deSentence: "Das <span class=\"verb-red\">Wetter</span> ist schön.",
      ruSentence: "Погода хорошая.",
    },
    back: {
      de: "die Wetterlage",
      ru: "погодная обстановка / погода",
      deSentence: "Die <span class=\"verb-red\">Wetterlage</span> ist schön.",
      ruSentence: "Погодная обстановка хорошая.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Termin",
      ru: "встреча / назначенное время",
      deSentence: "Ich habe einen <span class=\"verb-red\">Termin</span>.",
      ruSentence: "У меня назначена встреча.",
    },
    back: {
      de: "die Verabredung",
      ru: "договорённость о встрече",
      deSentence: "Ich habe eine <span class=\"verb-red\">Verabredung</span>.",
      ruSentence: "У меня назначена встреча.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Preis",
      ru: "цена",
      deSentence: "Der <span class=\"verb-red\">Preis</span> ist hoch.",
      ruSentence: "Цена высокая.",
    },
    back: {
      de: "die Kosten",
      ru: "расходы / затраты",
      deSentence: "Die <span class=\"verb-red\">Kosten</span> sind hoch.",
      ruSentence: "Расходы высокие.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Nachricht",
      ru: "сообщение / новость",
      deSentence: "Ich habe eine <span class=\"verb-red\">Nachricht</span> bekommen.",
      ruSentence: "Я получил сообщение.",
    },
    back: {
      de: "die Mitteilung",
      ru: "уведомление / сообщение",
      deSentence: "Ich habe eine <span class=\"verb-red\">Mitteilung</span> bekommen.",
      ruSentence: "Я получил уведомление.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Wohnung",
      ru: "квартира",
      deSentence: "Ich miete eine <span class=\"verb-red\">Wohnung</span>.",
      ruSentence: "Я снимаю квартиру.",
    },
    back: {
      de: "die Unterkunft",
      ru: "жильё / размещение",
      deSentence: "Ich miete eine <span class=\"verb-red\">Unterkunft</span>.",
      ruSentence: "Я снимаю жильё.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Mensch",
      ru: "человек",
      deSentence: "Der <span class=\"verb-red\">Mensch</span> ist freundlich.",
      ruSentence: "Человек дружелюбен.",
    },
    back: {
      de: "die Person",
      ru: "персона / человек",
      deSentence: "Die <span class=\"verb-red\">Person</span> ist freundlich.",
      ruSentence: "Этот человек дружелюбен.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Tier",
      ru: "животное",
      deSentence: "Das <span class=\"verb-red\">Tier</span> schläft.",
      ruSentence: "Животное спит.",
    },
    back: {
      de: "das Lebewesen",
      ru: "живое существо",
      deSentence: "Das <span class=\"verb-red\">Lebewesen</span> schläft.",
      ruSentence: "Живое существо спит.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Pflanze",
      ru: "растение",
      deSentence: "Die <span class=\"verb-red\">Pflanze</span> wächst schnell.",
      ruSentence: "Растение быстро растёт.",
    },
    back: {
      de: "das Gewächs",
      ru: "растение / поросль",
      deSentence: "Das <span class=\"verb-red\">Gewächs</span> wächst schnell.",
      ruSentence: "Растение быстро растёт.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Baum",
      ru: "дерево",
      deSentence: "Der <span class=\"verb-red\">Baum</span> ist alt.",
      ruSentence: "Дерево старое.",
    },
    back: {
      de: "das Gehölz",
      ru: "древесное растение / кустарник",
      deSentence: "Das <span class=\"verb-red\">Gehölz</span> ist alt.",
      ruSentence: "Дерево старое.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Hund",
      ru: "собака",
      deSentence: "Der <span class=\"verb-red\">Hund</span> bellt.",
      ruSentence: "Собака лает.",
    },
    back: {
      de: "das Haustier",
      ru: "домашнее животное",
      deSentence: "Das <span class=\"verb-red\">Haustier</span> bellt.",
      ruSentence: "Домашний питомец лает.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Katze",
      ru: "кошка",
      deSentence: "Die <span class=\"verb-red\">Katze</span> schläft.",
      ruSentence: "Кошка спит.",
    },
    back: {
      de: "die Hauskatze",
      ru: "домашняя кошка",
      deSentence: "Die <span class=\"verb-red\">Hauskatze</span> schläft.",
      ruSentence: "Домашняя кошка спит.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Familie",
      ru: "семья",
      deSentence: "Meine <span class=\"verb-red\">Familie</span> ist groß.",
      ruSentence: "Моя семья большая.",
    },
    back: {
      de: "die Verwandtschaft",
      ru: "родня / родственники",
      deSentence: "Meine <span class=\"verb-red\">Verwandtschaft</span> ist groß.",
      ruSentence: "Моя родня большая.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Kind",
      ru: "ребёнок",
      deSentence: "Das <span class=\"verb-red\">Kind</span> spielt.",
      ruSentence: "Ребёнок играет.",
    },
    back: {
      de: "der Nachwuchs",
      ru: "потомство / дети",
      deSentence: "Der <span class=\"verb-red\">Nachwuchs</span> spielt.",
      ruSentence: "Дети играют.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Bruder",
      ru: "брат",
      deSentence: "Mein <span class=\"verb-red\">Bruder</span> ist älter.",
      ruSentence: "Мой брат старше.",
    },
    back: {
      de: "das Geschwister",
      ru: "брат или сестра",
      deSentence: "Mein <span class=\"verb-red\">Geschwister</span> ist älter.",
      ruSentence: "Мой брат или сестра старше.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Schwester",
      ru: "сестра",
      deSentence: "Meine <span class=\"verb-red\">Schwester</span> singt gern.",
      ruSentence: "Моя сестра любит петь.",
    },
    back: {
      de: "das Geschwisterkind",
      ru: "родной брат или сестра",
      deSentence: "Mein <span class=\"verb-red\">Geschwisterkind</span> singt gern.",
      ruSentence: "Мой брат/сестра любит петь.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Freundin",
      ru: "подруга",
      deSentence: "Meine <span class=\"verb-red\">Freundin</span> liest gern.",
      ruSentence: "Моя подруга любит читать.",
    },
    back: {
      de: "die Bekannte",
      ru: "знакомая",
      deSentence: "Meine <span class=\"verb-red\">Bekannte</span> liest gern.",
      ruSentence: "Моя знакомая любит читать.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Zeitung",
      ru: "газета",
      deSentence: "Ich lese die <span class=\"verb-red\">Zeitung</span>.",
      ruSentence: "Я читаю газету.",
    },
    back: {
      de: "das Presseerzeugnis",
      ru: "печатное издание / пресса",
      deSentence: "Ich lese das <span class=\"verb-red\">Presseerzeugnis</span>.",
      ruSentence: "Я читаю печатное издание.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Handy",
      ru: "мобильный телефон",
      deSentence: "Mein <span class=\"verb-red\">Handy</span> ist neu.",
      ruSentence: "Мой телефон новый.",
    },
    back: {
      de: "das Mobiltelefon",
      ru: "мобильный телефон",
      deSentence: "Mein <span class=\"verb-red\">Mobiltelefon</span> ist neu.",
      ruSentence: "Мой мобильный телефон новый.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Computer",
      ru: "компьютер",
      deSentence: "Der <span class=\"verb-red\">Computer</span> funktioniert nicht.",
      ruSentence: "Компьютер не работает.",
    },
    back: {
      de: "der Rechner",
      ru: "компьютер / вычислительная машина",
      deSentence: "Der <span class=\"verb-red\">Rechner</span> funktioniert nicht.",
      ruSentence: "Компьютер не работает.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Fernseher",
      ru: "телевизор",
      deSentence: "Der <span class=\"verb-red\">Fernseher</span> ist laut.",
      ruSentence: "Телевизор громкий.",
    },
    back: {
      de: "das Fernsehgerät",
      ru: "телевизионный приёмник / телевизор",
      deSentence: "Das <span class=\"verb-red\">Fernsehgerät</span> ist laut.",
      ruSentence: "Телевизор работает громко.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Licht",
      ru: "свет",
      deSentence: "Das <span class=\"verb-red\">Licht</span> ist aus.",
      ruSentence: "Свет выключен.",
    },
    back: {
      de: "die Beleuchtung",
      ru: "освещение",
      deSentence: "Die <span class=\"verb-red\">Beleuchtung</span> ist aus.",
      ruSentence: "Освещение выключено.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Tisch",
      ru: "стол",
      deSentence: "Der <span class=\"verb-red\">Tisch</span> ist rund.",
      ruSentence: "Стол круглый.",
    },
    back: {
      de: "die Tischplatte",
      ru: "столешница",
      deSentence: "Die <span class=\"verb-red\">Tischplatte</span> ist rund.",
      ruSentence: "Столешница круглая.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Stuhl",
      ru: "стул",
      deSentence: "Der <span class=\"verb-red\">Stuhl</span> ist hart.",
      ruSentence: "Стул жёсткий.",
    },
    back: {
      de: "der Sitz",
      ru: "сиденье",
      deSentence: "Der <span class=\"verb-red\">Sitz</span> ist hart.",
      ruSentence: "Сиденье жёсткое.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Bett",
      ru: "кровать",
      deSentence: "Das <span class=\"verb-red\">Bett</span> ist bequem.",
      ruSentence: "Кровать удобная.",
    },
    back: {
      de: "die Schlafstätte",
      ru: "спальное место",
      deSentence: "Die <span class=\"verb-red\">Schlafstätte</span> ist bequem.",
      ruSentence: "Спальное место удобное.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Fenster",
      ru: "окно",
      deSentence: "Das <span class=\"verb-red\">Fenster</span> ist offen.",
      ruSentence: "Окно открыто.",
    },
    back: {
      de: "die Fensterscheibe",
      ru: "оконное стекло / окно",
      deSentence: "Die <span class=\"verb-red\">Fensterscheibe</span> ist offen.",
      ruSentence: "Оконное стекло открыто.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Tür",
      ru: "дверь",
      deSentence: "Die <span class=\"verb-red\">Tür</span> ist geschlossen.",
      ruSentence: "Дверь закрыта.",
    },
    back: {
      de: "der Eingang",
      ru: "вход",
      deSentence: "Der <span class=\"verb-red\">Eingang</span> ist geschlossen.",
      ruSentence: "Вход закрыт.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Papier",
      ru: "бумага",
      deSentence: "Das <span class=\"verb-red\">Papier</span> ist weiß.",
      ruSentence: "Бумага белая.",
    },
    back: {
      de: "das Dokument",
      ru: "документ",
      deSentence: "Das <span class=\"verb-red\">Dokument</span> ist weiß.",
      ruSentence: "Документ белый.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Brief",
      ru: "письмо",
      deSentence: "Ich schreibe einen <span class=\"verb-red\">Brief</span>.",
      ruSentence: "Я пишу письмо.",
    },
    back: {
      de: "das Schreiben",
      ru: "письмо / письменное обращение",
      deSentence: "Ich schreibe ein <span class=\"verb-red\">Schreiben</span>.",
      ruSentence: "Я пишу официальное письмо.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Uhr",
      ru: "часы",
      deSentence: "Die <span class=\"verb-red\">Uhr</span> zeigt 8 Uhr.",
      ruSentence: "Часы показывают 8 часов.",
    },
    back: {
      de: "die Zeitangabe",
      ru: "указание времени / время",
      deSentence: "Die <span class=\"verb-red\">Zeitangabe</span> zeigt 8 Uhr.",
      ruSentence: "Время на часах — 8 часов.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Gruppe",
      ru: "группа",
      deSentence: "Die <span class=\"verb-red\">Gruppe</span> ist laut.",
      ruSentence: "Группа шумная.",
    },
    back: {
      de: "das Team",
      ru: "команда",
      deSentence: "Das <span class=\"verb-red\">Team</span> ist laut.",
      ruSentence: "Команда шумная.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Laden",
      ru: "магазин / лавка",
      deSentence: "Der <span class=\"verb-red\">Laden</span> ist geschlossen.",
      ruSentence: "Магазин закрыт.",
    },
    back: {
      de: "das Geschäft",
      ru: "магазин / торговая точка",
      deSentence: "Das <span class=\"verb-red\">Geschäft</span> ist geschlossen.",
      ruSentence: "Магазин закрыт.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Wasser",
      ru: "вода",
      deSentence: "Ich trinke <span class=\"verb-red\">Wasser</span>.",
      ruSentence: "Я пью воду.",
    },
    back: {
      de: "die Flüssigkeit",
      ru: "жидкость",
      deSentence: "Ich trinke die <span class=\"verb-red\">Flüssigkeit</span>.",
      ruSentence: "Я пью жидкость.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Milch",
      ru: "молоко",
      deSentence: "Ich kaufe <span class=\"verb-red\">Milch</span>.",
      ruSentence: "Я покупаю молоко.",
    },
    back: {
      de: "das Milchprodukt",
      ru: "молочный продукт",
      deSentence: "Ich kaufe ein <span class=\"verb-red\">Milchprodukt</span>.",
      ruSentence: "Я покупаю молочный продукт.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Brot",
      ru: "хлеб",
      deSentence: "Ich esse <span class=\"verb-red\">Brot</span> zum Frühstück.",
      ruSentence: "Я ем хлеб на завтрак.",
    },
    back: {
      de: "das Gebäck",
      ru: "выпечка",
      deSentence: "Ich esse <span class=\"verb-red\">Gebäck</span> zum Frühstück.",
      ruSentence: "Я ем выпечку на завтрак.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Suppe",
      ru: "суп",
      deSentence: "Die <span class=\"verb-red\">Suppe</span> ist heiß.",
      ruSentence: "Суп горячий.",
    },
    back: {
      de: "das Gericht",
      ru: "блюдо",
      deSentence: "Das <span class=\"verb-red\">Gericht</span> ist heiß.",
      ruSentence: "Блюдо горячее.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Fleisch",
      ru: "мясо",
      deSentence: "Das <span class=\"verb-red\">Fleisch</span> ist frisch.",
      ruSentence: "Мясо свежее.",
    },
    back: {
      de: "das Produkt",
      ru: "продукт",
      deSentence: "Das <span class=\"verb-red\">Produkt</span> ist frisch.",
      ruSentence: "Продукт свежий.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Einladung",
      ru: "приглашение",
      deSentence: "Ich habe eine <span class=\"verb-red\">Einladung</span> bekommen.",
      ruSentence: "Я получил приглашение.",
    },
    back: {
      de: "die Aufforderung",
      ru: "призыв / предложение / требование",
      deSentence: "Ich habe eine <span class=\"verb-red\">Aufforderung</span> bekommen.",
      ruSentence: "Я получил приглашение / обращение.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Geschenk",
      ru: "подарок",
      deSentence: "Ich habe ein <span class=\"verb-red\">Geschenk</span> bekommen.",
      ruSentence: "Я получил подарок.",
    },
    back: {
      de: "die Gabe",
      ru: "дар / подношение",
      deSentence: "Ich habe eine <span class=\"verb-red\">Gabe</span> bekommen.",
      ruSentence: "Я получил дар.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Geburtstag",
      ru: "день рождения",
      deSentence: "Mein <span class=\"verb-red\">Geburtstag</span> ist im Mai.",
      ruSentence: "Мой день рождения в мае.",
    },
    back: {
      de: "das Jubiläum",
      ru: "юбилей / годовщина",
      deSentence: "Mein <span class=\"verb-red\">Jubiläum</span> ist im Mai.",
      ruSentence: "Мой юбилей в мае.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Telefonnummer",
      ru: "номер телефона",
      deSentence: "Ich brauche deine <span class=\"verb-red\">Telefonnummer</span>.",
      ruSentence: "Мне нужен твой номер телефона.",
    },
    back: {
      de: "die Rufnummer",
      ru: "номер вызова / телефонный номер",
      deSentence: "Ich brauche deine <span class=\"verb-red\">Rufnummer</span>.",
      ruSentence: "Мне нужен твой номер телефона.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die E-Mail",
      ru: "электронное письмо",
      deSentence: "Ich schreibe eine <span class=\"verb-red\">E-Mail</span>.",
      ruSentence: "Я пишу электронное письмо.",
    },
    back: {
      de: "die elektronische Nachricht",
      ru: "электронное сообщение",
      deSentence: "Ich schreibe eine <span class=\"verb-red\">elektronische Nachricht</span>.",
      ruSentence: "Я пишу электронное сообщение.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Lehrer",
      ru: "учитель",
      deSentence: "Der <span class=\"verb-red\">Lehrer</span> erklärt gut.",
      ruSentence: "Учитель хорошо объясняет.",
    },
    back: {
      de: "der Dozent",
      ru: "преподаватель вуза / лектор",
      deSentence: "Der <span class=\"verb-red\">Dozent</span> erklärt gut.",
      ruSentence: "Преподаватель хорошо объясняет.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Schülerin",
      ru: "ученица / школьница",
      deSentence: "Die <span class=\"verb-red\">Schülerin</span> liest laut.",
      ruSentence: "Ученица читает вслух.",
    },
    back: {
      de: "die Lernende",
      ru: "учащаяся",
      deSentence: "Die <span class=\"verb-red\">Lernende</span> liest laut.",
      ruSentence: "Учащаяся читает вслух.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Heft",
      ru: "тетрадь",
      deSentence: "Ich schreibe ins <span class=\"verb-red\">Heft</span>.",
      ruSentence: "Я пишу в тетрадь.",
    },
    back: {
      de: "das Notizbuch",
      ru: "блокнот / записная книжка",
      deSentence: "Ich schreibe ins <span class=\"verb-red\">Notizbuch</span>.",
      ruSentence: "Я пишу в блокнот.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Stift",
      ru: "ручка / карандаш",
      deSentence: "Ich benutze einen <span class=\"verb-red\">Stift</span>.",
      ruSentence: "Я использую ручку.",
    },
    back: {
      de: "das Schreibgerät",
      ru: "пишущий инструмент",
      deSentence: "Ich benutze ein <span class=\"verb-red\">Schreibgerät</span>.",
      ruSentence: "Я использую пишущий инструмент.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Unterricht",
      ru: "урок / занятия",
      deSentence: "Der <span class=\"verb-red\">Unterricht</span> beginnt um 8 Uhr.",
      ruSentence: "Урок начинается в 8 часов.",
    },
    back: {
      de: "die Lehrveranstaltung",
      ru: "учебное занятие / курс",
      deSentence: "Die <span class=\"verb-red\">Lehrveranstaltung</span> beginnt um 8 Uhr.",
      ruSentence: "Занятие начинается в 8 часов.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Prüfung",
      ru: "экзамен",
      deSentence: "Ich bestehe die <span class=\"verb-red\">Prüfung</span>.",
      ruSentence: "Я сдаю экзамен.",
    },
    back: {
      de: "die Leistungsbewertung",
      ru: "оценка успеваемости / аттестация",
      deSentence: "Ich bestehe die <span class=\"verb-red\">Leistungsbewertung</span>.",
      ruSentence: "Я успешно прохожу проверку знаний.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Student",
      ru: "студент",
      deSentence: "Der <span class=\"verb-red\">Student</span> lernt viel.",
      ruSentence: "Студент много учится.",
    },
    back: {
      de: "der Studierende",
      ru: "студент / обучающийся",
      deSentence: "Der <span class=\"verb-red\">Studierende</span> lernt viel.",
      ruSentence: "Студент много учится.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Fach",
      ru: "предмет",
      deSentence: "Mein Lieblingsfach ist Mathe.",
      ruSentence: "Мой любимый предмет — математика.",
    },
    back: {
      de: "das Unterrichtsfach",
      ru: "учебный предмет",
      deSentence: "Mein Lieblingsunterrichtsfach ist Mathe.",
      ruSentence: "Мой любимый учебный предмет — математика.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Hobby",
      ru: "хобби",
      deSentence: "Mein <span class=\"verb-red\">Hobby</span> ist Schwimmen.",
      ruSentence: "Моё хобби — плавание.",
    },
    back: {
      de: "die Freizeitbeschäftigung",
      ru: "занятие в свободное время / досуг",
      deSentence: "Meine <span class=\"verb-red\">Freizeitbeschäftigung</span> ist Schwimmen.",
      ruSentence: "Моё занятие в свободное время — плавание.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Sport",
      ru: "спорт",
      deSentence: "Ich mache gern <span class=\"verb-red\">Sport</span>.",
      ruSentence: "Я люблю заниматься спортом.",
    },
    back: {
      de: "die sportliche Aktivität",
      ru: "спортивная активность",
      deSentence: "Ich mache gern eine <span class=\"verb-red\">sportliche Aktivität</span>.",
      ruSentence: "Я люблю физическую активность.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Spiel",
      ru: "игра / матч",
      deSentence: "Das <span class=\"verb-red\">Spiel</span> ist spannend.",
      ruSentence: "Игра увлекательная.",
    },
    back: {
      de: "die Partie",
      ru: "партия / игра",
      deSentence: "Die <span class=\"verb-red\">Partie</span> ist spannend.",
      ruSentence: "Партия увлекательная.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Film",
      ru: "фильм",
      deSentence: "Der <span class=\"verb-red\">Film</span> war toll.",
      ruSentence: "Фильм был отличным.",
    },
    back: {
      de: "die Produktion",
      ru: "постановка / кинопродукция",
      deSentence: "Die <span class=\"verb-red\">Produktion</span> war toll.",
      ruSentence: "Постановка была отличной.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Musik",
      ru: "музыка",
      deSentence: "Ich höre gern <span class=\"verb-red\">Musik</span>.",
      ruSentence: "Я люблю слушать музыку.",
    },
    back: {
      de: "die Melodie",
      ru: "мелодия",
      deSentence: "Ich höre gern die <span class=\"verb-red\">Melodie</span>.",
      ruSentence: "Я с удовольствием слушаю мелодию.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Lied",
      ru: "песня",
      deSentence: "Das <span class=\"verb-red\">Lied</span> gefällt mir.",
      ruSentence: "Мне нравится эта песня.",
    },
    back: {
      de: "der Song",
      ru: "песня / композиция",
      deSentence: "Der <span class=\"verb-red\">Song</span> gefällt mir.",
      ruSentence: "Мне нравится эта песня.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Sänger",
      ru: "певец",
      deSentence: "Der <span class=\"verb-red\">Sänger</span> hat Talent.",
      ruSentence: "У певца есть талант.",
    },
    back: {
      de: "der Musiker",
      ru: "музыкант",
      deSentence: "Der <span class=\"verb-red\">Musiker</span> hat Talent.",
      ruSentence: "У музыканта есть талант.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Reise",
      ru: "путешествие / поездка",
      deSentence: "Wir machen eine <span class=\"verb-red\">Reise</span> nach Wien.",
      ruSentence: "Мы совершаем поездку в Вену.",
    },
    back: {
      de: "die Tour",
      ru: "поездка / тур",
      deSentence: "Wir machen eine <span class=\"verb-red\">Tour</span> nach Wien.",
      ruSentence: "Мы отправляемся в поездку в Вену.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Auto",
      ru: "автомобиль",
      deSentence: "Ich fahre ein <span class=\"verb-red\">Auto</span>.",
      ruSentence: "Я вожу машину.",
    },
    back: {
      de: "der Pkw",
      ru: "легковой автомобиль",
      deSentence: "Ich fahre einen <span class=\"verb-red\">Pkw</span>.",
      ruSentence: "Я вожу легковой автомобиль.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Bus",
      ru: "автобус",
      deSentence: "Ich nehme den <span class=\"verb-red\">Bus</span>.",
      ruSentence: "Я еду на автобусе.",
    },
    back: {
      de: "das öffentliche Verkehrsmittel",
      ru: "общественный транспорт",
      deSentence: "Ich nehme das <span class=\"verb-red\">öffentliche Verkehrsmittel</span>.",
      ruSentence: "Я еду на общественном транспорте.",
    },
  },
  {
    level: "A1",
    front: {
      de: "die Fahrkarte",
      ru: "билет (на проезд)",
      deSentence: "Ich kaufe eine <span class=\"verb-red\">Fahrkarte</span>.",
      ruSentence: "Я покупаю проездной билет.",
    },
    back: {
      de: "das Ticket",
      ru: "билет",
      deSentence: "Ich kaufe ein <span class=\"verb-red\">Ticket</span>.",
      ruSentence: "Я покупаю билет.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Flughafen",
      ru: "аэропорт",
      deSentence: "Ich bin am <span class=\"verb-red\">Flughafen</span>.",
      ruSentence: "Я в аэропорту.",
    },
    back: {
      de: "das Terminal",
      ru: "терминал",
      deSentence: "Ich bin am <span class=\"verb-red\">Terminal</span>.",
      ruSentence: "Я в терминале.",
    },
  },
  {
    level: "A1",
    front: {
      de: "der Pass",
      ru: "паспорт",
      deSentence: "Ich habe meinen <span class=\"verb-red\">Pass</span> vergessen.",
      ruSentence: "Я забыл свой паспорт.",
    },
    back: {
      de: "der Reisepass",
      ru: "загранпаспорт / паспорт",
      deSentence: "Ich habe meinen <span class=\"verb-red\">Reisepass</span> vergessen.",
      ruSentence: "Я забыл свой паспорт.",
    },
  },
  {
    level: "A1",
    front: {
      de: "das Hotel",
      ru: "отель / гостиница",
      deSentence: "Das <span class=\"verb-red\">Hotel</span> ist modern.",
      ruSentence: "Отель современный.",
    },
    back: {
      de: "die Unterkunft",
      ru: "жильё / размещение",
      deSentence: "Die <span class=\"verb-red\">Unterkunft</span> ist modern.",
      ruSentence: "Место размещения современное.",
    },
  },
];
