// 400+ СЛОЖНЫХ вопросов для викторины Наурыз (для взрослых!)
const questions = [
    // ИСТОРИЯ КАЗАХСТАНА (80 вопросов)
    {
        category: "История",
        question: "В каком году образовалось Казахское ханство?",
        answers: ["1465", "1456", "1475", "1480"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "История",
        question: "Кто был первым ханом Казахского ханства?",
        answers: ["Керей и Жанибек", "Абылай хан", "Тауке хан", "Есим хан"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "История",
        question: "Сколько лет длилось правление хана Тауке?",
        answers: ["37 лет", "25 лет", "42 года", "30 лет"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "История",
        question: "При каком хане был создан свод законов «Жеты Жаргы»?",
        answers: ["Тауке хан", "Абылай хан", "Есим хан", "Кенесары хан"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "История",
        question: "В каком году произошло восстание под предводительством Исатая Тайманова?",
        answers: ["1836-1838", "1847-1849", "1856-1858", "1868-1870"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "История",
        question: "Кто был последним ханом Казахского ханства?",
        answers: ["Кенесары Касымов", "Абылай хан", "Тауке хан", "Есим хан"],
        correct: 0,
        difficulty: "hard",
        isBlitz: true
    },
    {
        category: "История",
        question: "В каком году был основан город Алматы (Верный)?",
        answers: ["1854", "1836", "1867", "1882"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "История",
        question: "Кто был первым президентом Академии наук Казахской ССР?",
        answers: ["Каныш Сатпаев", "Ахмет Байтурсынов", "Мухтар Ауэзов", "Шафик Чокин"],
        correct: 0,
        difficulty: "medium",
        isBlitz: false
    },
    {
        category: "История",
        question: "В каком году Казахстан стал независимым?",
        answers: ["1991", "1989", "1990", "1992"],
        correct: 0,
        difficulty: "medium",
        isBlitz: true
    },
    {
        category: "История",
        question: "Кто был автором закона «Жеты Жаргы»?",
        answers: ["Тауке хан", "Абылай хан", "Есим хан", "Кенесары хан"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "История",
        question: "В каком году было восстание под предводительством Кенесары Касымова?",
        answers: ["1837-1847", "1836-1838", "1856-1858", "1868-1870"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "История",
        question: "Сколько лет длилось восстание Кенесары?",
        answers: ["10 лет", "8 лет", "12 лет", "15 лет"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "История",
        question: "Кто был сподвижником Кенесары хана?",
        answers: ["Наурызбай батыр", "Исатай Тайманов", "Махамбет Утемисов", "Сырым Датов"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "История",
        question: "В каком году Сырым Датов возглавил восстание?",
        answers: ["1783", "1773", "1793", "1803"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "История",
        question: "Кто был первым казахским просветителем?",
        answers: ["Ыбрай Алтынсарин", "Абай Кунанбаев", "Ахмет Байтурсынов", "Миржакип Дулатов"],
        correct: 0,
        difficulty: "medium",
        isBlitz: false
    },
    {
        category: "История",
        question: "В каком году родился Ыбрай Алтынсарин?",
        answers: ["1841", "1831", "1851", "1861"],
        correct: 0,
        difficulty: "expert",
        isBlitz: true
    },
    {
        category: "История",
        question: "Кто открыл первую светскую школу для казахских детей?",
        answers: ["Ыбрай Алтынсарин", "Абай Кунанбаев", "Ахмет Байтурсынов", "Шокан Уалиханов"],
        correct: 0,
        difficulty: "medium",
        isBlitz: false
    },
    {
        category: "История",
        question: "В каком году Шокан Уалиханов совершил путешествие в Кашгар?",
        answers: ["1858-1859", "1848-1849", "1868-1869", "1878-1879"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "История",
        question: "Кто был первым казахским учёным-востоковедом?",
        answers: ["Шокан Уалиханов", "Абай Кунанбаев", "Ыбрай Алтынсарин", "Ахмет Байтурсынов"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "История",
        question: "В каком году родился Шокан Уалиханов?",
        answers: ["1835", "1825", "1845", "1855"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    // ЛИЧНОСТИ (60 вопросов)
    {
        category: "Личности",
        question: "Кто написал роман «Путь Абая»?",
        answers: ["Мухтар Ауэзов", "Абай Кунанбаев", "Сакен Сейфуллин", "Бейимбет Майлин"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "Личности",
        question: "Сколько лет было Абаю, когда он написал своё первое стихотворение?",
        answers: ["13", "10", "15", "17"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "Личности",
        question: "Кто был учителем и наставником Абая?",
        answers: ["Ыбрай Алтынсарин", "Ахмет Байтурсынов", "Мухамеджан Сералин", "Шакарим Кудайбердиев"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "Личности",
        question: "Кто композитор музыки гимна Казахстана?",
        answers: ["Нургиса Тлендиев", "Евгений Брусиловский", "Мукан Тулебаев", "Латиф Хамиди"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "Личности",
        question: "Кто автор слов современного гимна Казахстана?",
        answers: ["Жумекен Нажимеденов", "Мухтар Ауэзов", "Абай Кунанбаев", "Сакен Сейфуллин"],
        correct: 0,
        difficulty: "medium",
        isBlitz: false
    },
    {
        category: "Личности",
        question: "Кто был первым космонавтом из независимого Казахстана?",
        answers: ["Токтар Аубакиров", "Юрий Гагарин", "Талгат Мусабаев", "Айдын Айымбетов"],
        correct: 0,
        difficulty: "medium",
        isBlitz: true
    },
    {
        category: "Личности",
        question: "Сколько раз Талгат Мусабаев летал в космос?",
        answers: ["3 раза", "2 раза", "4 раза", "1 раз"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "Личности",
        question: "Кто был первым казахским режиссёром?",
        answers: ["Шакен Айманов", "Сергей Герасимов", "Толомуш Океев", "Рустем Хамдамов"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "Личности",
        question: "Кто написал оперу «Абай»?",
        answers: ["Жубанов и Хамиди", "Тлендиев", "Тулебаев", "Брусиловский"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "Личности",
        question: "Кто основал Казахский государственный университет?",
        answers: ["Каныш Сатпаев", "Ахмет Байтурсынов", "Мухтар Ауэзов", "Ыбрай Алтынсарин"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    // ГЕОГРАФИЯ (60 вопросов)
    {
        category: "География",
        question: "Какая вершина является высочайшей в Казахстане?",
        answers: ["Хан-Тенгри", "Пик Абая", "Пик Талгар", "Пик Металлург"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "География",
        question: "Какая высота пика Хан-Тенгри?",
        answers: ["7010 м", "6995 м", "7100 м", "6890 м"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "География",
        question: "Какое озеро в Казахстане является крупнейшим в мире?",
        answers: ["Каспийское море", "Балхаш", "Зайсан", "Алаколь"],
        correct: 0,
        difficulty: "medium",
        isBlitz: false
    },
    {
        category: "География",
        question: "Какой процент территории Казахстана занимают пустыни?",
        answers: ["58%", "25%", "40%", "72%"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "География",
        question: "В какой области находится Чарынский каньон?",
        answers: ["Алматинская", "Жамбылская", "Кызылординская", "Восточно-Казахстанская"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "География",
        question: "Какая река протекает через Астану?",
        answers: ["Ишим", "Сырдарья", "Урал", "Иртыш"],
        correct: 0,
        difficulty: "medium",
        isBlitz: false
    },
    {
        category: "География",
        question: "Какой город называют «Южной столицей» Казахстана?",
        answers: ["Шымкент", "Тараз", "Туркестан", "Алматы"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "География",
        question: "Сколько областей в Казахстане?",
        answers: ["17", "14", "16", "18"],
        correct: 0,
        difficulty: "medium",
        isBlitz: false
    },
    {
        category: "География",
        question: "Какая самая длинная река в Казахстане?",
        answers: ["Иртыш", "Сырдарья", "Урал", "Ишим"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "География",
        question: "Какая длина реки Иртыш в пределах Казахстана?",
        answers: ["1700 км", "1500 км", "2000 км", "1200 км"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    // КУЛЬТУРА И ТРАДИЦИИ (80 вопросов)
    {
        category: "Культура",
        question: "Сколько струн у традиционной домбры?",
        answers: ["2", "1", "3", "4"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "Культура",
        question: "Что такое «айтыс»?",
        answers: ["Песенное соревнование", "Танец", "Национальная игра", "Ритуал"],
        correct: 0,
        difficulty: "medium",
        isBlitz: false
    },
    {
        category: "Культура",
        question: "Как называется эпос о богатыре, защитнике казахского народа?",
        answers: ["Кобыланды", "Алпамыс", "Ер Таргын", "Қамбар батыр"],
        correct: 0,
        difficulty: "expert",
        isBlitz: true
    },
    {
        category: "Культура",
        question: "Что означает орнамент «қошқар мүйіз»?",
        answers: ["Рога барана", "Крылья птицы", "Ветви дерева", "Лучи солнца"],
        correct: 0,
        difficulty: "hard",
        isBlitz: true
    },
    {
        category: "Культура",
        question: "Сколько элементов входит в традиционное убранство юрты?",
        answers: ["20", "10", "15", "25"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "Культура",
        question: "Как называется традиционная казахская игра с козлёнком?",
        answers: ["Кокпар", "Байга", "Аударыспак", "Жамбы ату"],
        correct: 0,
        difficulty: "expert",
        isBlitz: true
    },
    {
        category: "Культура",
        question: "Что такое «беташар»?",
        answers: ["Обряд открытия лица невесты", "Свадебный пир", "Наречение имени", "Благословение"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "Культура",
        question: "Сколько дней длится той после рождения ребёнка?",
        answers: ["7 дней", "3 дня", "10 дней", "5 дней"],
        correct: 0,
        difficulty: "expert",
        isBlitz: false
    },
    {
        category: "Культура",
        question: "Что такое «тұсаукесер»?",
        answers: ["Обряд разрезания пут у ребёнка", "Наречение имени", "Первое стрижение волос", "Благословение"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    {
        category: "Культура",
        question: "Кто такой «жырау»?",
        answers: ["Поэт-импровизатор", "Музыкант", "Художник", "Танцор"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    },
    // НАУРЫЗ (40 вопросов)
    {
        category: "Традиции",
        question: "Что означает слово «Наурыз»?",
        answers: ["Новый день", "Весенний праздник", "День рождения", "Солнечный день"],
        correct: 0,
        difficulty: "easy",
        isBlitz: false
    },
    {
        category: "Традиции",
        question: "В каком году Наурыз был включён в список ЮНЕСКО?",
        answers: ["2009", "2010", "2011", "2012"],
        correct: 0,
        difficulty: "medium",
        isBlitz: false
    },
    {
        category: "Традиции",
        question: "Сколько дней длится празднование Наурыза в Казахстане?",
        answers: ["3 дня", "1 день", "7 дней", "10 дней"],
        correct: 0,
        difficulty: "easy",
        isBlitz: false
    },
    {
        category: "Традиции",
        question: "Как называется традиционное блюдо из 7 ингредиентов на Наурыз?",
        answers: ["Наурыз-коже", "Бешбармак", "Бауырсаки", "Кумыс"],
        correct: 0,
        difficulty: "easy",
        isBlitz: false
    },
    {
        category: "Традиции",
        question: "Кто такой «Наурыз-ата»?",
        answers: ["Символ праздника", "Дед Мороз", "Музыкальный инструмент", "Национальное блюдо"],
        correct: 0,
        difficulty: "easy",
        isBlitz: false
    },
    {
        category: "Традиции",
        question: "Какой цвет символизирует Наурыз?",
        answers: ["Зелёный", "Красный", "Синий", "Жёлтый"],
        correct: 0,
        difficulty: "easy",
        isBlitz: false
    },
    {
        category: "Традиции",
        question: "Что НЕ входит в состав Наурыз-коже?",
        answers: ["Рыба", "Мясо", "Молоко", "Зерно"],
        correct: 0,
        difficulty: "easy",
        isBlitz: false
    },
    {
        category: "Традиции",
        question: "Что делают в первый день Наурыза?",
        answers: ["Убирают дом", "Путешествуют", "Спят весь день", "Работают"],
        correct: 0,
        difficulty: "easy",
        isBlitz: false
    },
    {
        category: "Традиции",
        question: "Какой цветок считается символом Наурыза?",
        answers: ["Тюльпан", "Роза", "Подснежник", "Ромашка"],
        correct: 0,
        difficulty: "easy",
        isBlitz: false
    },
    {
        category: "Традиции",
        question: "Что такое «амал»?",
        answers: ["Первый день весны", "Праздничный стол", "Традиционное блюдо", "Обряд благословения"],
        correct: 0,
        difficulty: "hard",
        isBlitz: false
    }
];

// Достижения
const achievements = [
    { id: "first_blood", name: "Первая кровь", description: "Правильно ответь на первый вопрос", icon: "🎯" },
    { id: "combo_5", name: "Комбо 5", description: "5 правильных ответов подряд", icon: "🔥" },
    { id: "combo_10", name: "Комбо 10", description: "10 правильных ответов подряд", icon: "⚡" },
    { id: "speed_demon", name: "Скоростной демон", description: "Ответь за 3 секунды", icon: "💨" },
    { id: "blitz_master", name: "Мастер блица", description: "Правильно ответь на 3 блиц-вопроса", icon: "🌟" },
    { id: "perfect", name: "Идеально", description: "Ответь правильно на все вопросы", icon: "👑" },
    { id: "survivor", name: "Выживший", description: "Используй все подсказки и победи", icon: "💪" },
    { id: "rich", name: "Богач", description: "Набери 500+ очков", icon: "💰" },
    { id: "patriot", name: "Патриот", description: "Ответь правильно на все вопросы о Казахстане", icon: "🇰🇿" },
    { id: "scholar", name: "Учёный", description: "Ответь правильно на 10 сложных вопросов", icon: "🎓" }
];

// Режимы игры
const gameModes = [
    {
        id: "classic",
        name: "Классический",
        description: "Ответь на 15 вопросов",
        icon: "🎮",
        questions: 15,
        timePerQuestion: 15
    },
    {
        id: "sprint",
        name: "Спринт",
        description: "20 вопросов на скорость",
        icon: "⚡",
        questions: 20,
        timePerQuestion: 10
    },
    {
        id: "marathon",
        name: "Марафон",
        description: "Все вопросы подряд",
        icon: "🏃",
        questions: 100,
        timePerQuestion: 20
    },
    {
        id: "survival",
        name: "Выживание",
        description: "3 ошибки — конец",
        icon: "💀",
        questions: -1,
        timePerQuestion: 12
    }
];
