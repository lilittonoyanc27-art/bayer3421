/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  numberToSpanish,
  numberToRussian,
  numberToArmenian,
  getSpellingBreakdown,
  rulesRU,
  rulesAM,
} from "./spanishNumbers";
import { djSynth } from "./djSynth";
import { INSTRUMENTS_STORE, Instrument, Language, GameMode } from "./types";
import {
  Volume2,
  VolumeX,
  BookOpen,
  Heart,
  RefreshCw,
  Play,
  Check,
  X,
  Trophy,
  Award,
  Music,
  ChevronRight,
  Sparkles,
  HelpCircle,
  Clock,
  ThumbsUp,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";

// Translations dictionary
const translations = {
  ru: {
    title: "DJ de los números",
    subtitle: "Учи испанские числа под зажигательный DJ-бит!",
    warmup: "Разминка (1–50)",
    playGame: "Микс-Игра (1–3000)",
    rules: "📘 Правила чисел",
    highScore: "Рекорд",
    correct: "Правильно! ¡Excelente!",
    wrong: "Ошибка! ¡Incorrecto!",
    next: "Продолжить",
    repeatAudio: "Повторить произношение 🔊",
    points: "очков",
    lives: "Жизни",
    restart: "Начать уровень заново",
    backMenu: "Выйти в меню",
    level: "Уровень",
    levelUp: "Уровень пройден! Сведение готово!",
    gameOver: "Упс! Пластинка запилилась (Жизни кончились)",
    tryAgain: "Попробовать еще раз",
    explanation: "Разбор ошибки",
    score: "Счёт",
    mistakesCount: "Ошибок",
    successRate: "Точность",
    toRepeat: "Рекомендуем повторить",
    continue: "Далее к шоу",
    unlockedItems: "Инструменты на сцене",
    // Warmup
    warmupTitle: "Разминка: Числа 1–50",
    task1Title: "Задание 1. Выберите правильный перевод",
    task2Title: "Задание 2. Напишите число словами",
    task3Title: "Задание 3. Услышьте и выберите цифру",
    task4Title: "Задание 4. Быстрый DJ-Блиц (60 сек)",
    blitzStart: "Запустить вертушки (Старт)",
    blitzDesc: "Дай как можно больше верных ответов за 60 секунд. Поехали!",
    blitzTime: "Время блица",
    // DJ Game
    djTitle: "DJ de los números — Диджей чисел",
    djIntro: "Главный концерт года! Чтобы включать новые треки, прожекторы и басы, решай числовые задания. Чем выше уровень, тем сложнее числа!",
    game1Title: "Игра 1. Собери число из кирпичиков",
    game1Desc: "Расставь испанские слова в правильном порядке:",
    game2Title: "Игра 2. Музыкальный микшер",
    game2Desc: "Какой трек соответствует числу?",
    game3Title: "Игра 3. Исправь ошибку диджея",
    game3Desc: "Диджей запутался в пульте! Найди и исправь ошибку:",
    game3Btn: "Исправить микс",
    game4Title: "Игра 4. Числовой баттл с DJ",
    game4Desc: "Переведи это число на испанский:",
    game5Title: "Игра 5. Какое число звучит?",
    game5Desc: "Послушай внимательно диджея и напиши число цифрами:",
    game6Title: "Игра 6. Музыкальная память",
    game6Desc: "Найди пары между цифрами и их испанским написанием. Открывай карточки!",
    game7Title: "Игра 7. Продолжи музыкальный ритм",
    game7Desc: "Какое число логически продолжает эту последовательность?",
    game8Title: "Игра 8. Поймай летящую пластинку!",
    game8Desc: "Кликни по винилу, который означает:",
    game9Title: "Игра 9. Магазин инструментов",
    game9Desc: "Купи новый инструмент на сцену! Ответь правильно на цену:",
    shopQuestion: "Цена инструмента:",
    buyBtn: "Купить и выставить на сцену",
    alreadyOwned: "Уже играет на сцене!",
    insufficientPoints: "Недостаточно музыкальных очков",
    accentHelper: "Испанские буквы с ударением:",
    correctAnswerIs: "Верный ответ:",
    yourAnswer: "Твой ответ:",
    submit: "Отправить ответ",
    blitzEnd: "Блиц завершен!",
    blitzIntro: "Разминка пройдена! Теперь ты готов зажечь на диджейском пульте в основной игре от 1 до 3000!",
    enterMainGame: "Перейти к Основной игре ⚡",
    whyWrong: "Почему так:",
  },
  am: {
    title: "DJ de los números",
    subtitle: "Սովորիր իսպաներեն թվերը ռիթմիկ DJ-բիթի տակ:",
    warmup: "Տաքացում (1–50)",
    playGame: "Միքս-Խաղ (1–3000)",
    rules: "📘 Թվերի կանոնները",
    highScore: "Ռեկորդ",
    correct: "Ճիշտ է! ¡Excelente!",
    wrong: "Սխալ! ¡Incorrecto!",
    next: "Շարունակել",
    repeatAudio: "Կրկնել արտասանությունը 🔊",
    points: "միավոր",
    lives: "Կյանքեր",
    restart: "Վերսկսել մակարդակը",
    backMenu: "Մենյու",
    level: "Մակարդակ",
    levelUp: "Մակարդակն անցա՛ծ է: Միքսը պատրաստ է:",
    gameOver: "Ափսոս! Սկավառակը փչացավ (Կյանքերը վերջացան)",
    tryAgain: "Նորից փորձել",
    explanation: "Սխալի վերլուծություն",
    score: "Միավորներ",
    mistakesCount: "Սխալներ",
    successRate: "Ճշգրտություն",
    toRepeat: "Խորհուրդ է տրվում կրկնել",
    continue: "Անցնել շոուին",
    unlockedItems: "Գործիքները բեմում",
    // Warmup
    warmupTitle: "Տաքացում: Թվեր 1–50",
    task1Title: "Առաջադրանք 1. Ընտրիր ճիշտ թարգմանությունը",
    task2Title: "Առաջադրանք 2. Գրիր թիվը բառերով",
    task3Title: "Առաջադրանք 3. Լսիր և ընտրիր թիվը",
    task4Title: "Առաջադրանք 4. Արագ DJ-Բլից (60 վրկ)",
    blitzStart: "Միացնել սկավառակները (Սկսել)",
    blitzDesc: "Տուր հնարավորինս շատ ճիշտ պատասխաններ 60 վայրկյանում: Գնացինք!",
    blitzTime: "Բլիցի ժամանակը",
    // DJ Game
    djTitle: "DJ de los números — Թվերի դիջեյ",
    djIntro: "Տարվա գլխավոր համերգը: Նոր երգեր, լույսեր և բասեր միացնելու համար լուծիր թվային առաջադրանքները: Ինչքան բարձր է մակարդակը, այնքան բարդ են թվերը:",
    game1Title: "Խաղ 1. Հավաքիր թիվը կտորներից",
    game1Desc: "Դասավորիր իսպաներեն բառերը ճիշտ հերթականությամբ.",
    game2Title: "Խաղ 2. Երաժշտական միքշեր",
    game2Desc: "Ո՞ր թրեքն է համապատասխանում թվին.",
    game3Title: "Խաղ 3. Ուղղիր դիջեյի սխալը",
    game3Desc: "Դիջեյը սխալվել է վահանակի վրա: Գտիր և ուղղիր սխալը.",
    game3Btn: "Ուղղել միքսը",
    game4Title: "Խաղ 4. Թվային մարտ DJ-ի հետ",
    game4Desc: "Թարգմանիր այս թիվը իսպաներեն.",
    game5Title: "Խաղ 5. Ո՞ր թիվն է հնչում",
    game5Desc: "Ուշադիր լսիր դիջեյին և գրիր թիվը թվանշաններով.",
    game6Title: "Խաղ 6. Երաժշտական հիշողություն",
    game6Desc: "Գտիր զույգերը թվերի և դրանց իսպաներեն գրելաձևի միջև: Բացիր քարտերը:",
    game7Title: "Խաղ 7. Շարունակիր երաժշտական ռիթմը",
    game7Desc: "Ո՞ր թիվն է տրամաբանորեն շարունակում այս հաջորդականությունը:",
    game8Title: "Խաղ 8. Բռնիր թռչող սկավառակը",
    game8Desc: "Կտտացրու այն սկավառակի վրա, որի արժեքն է.",
    game9Title: "Խաղ 9. Երաժշտական գործիքների խանութ",
    game9Desc: "Գնիր նոր գործիք բեմի համար: Ճիշտ նշիր գինը.",
    shopQuestion: "Գործիքի գինը՝",
    buyBtn: "Գնել և տեղադրել բեմում",
    alreadyOwned: "Արդեն բեմի վրա է և նվագում է:",
    insufficientPoints: "Անբավարար երաժշտական միավորներ",
    accentHelper: "Իսպաներեն շեշտադրված տառերը՝",
    correctAnswerIs: "Ճիշտ պատասխանը՝",
    yourAnswer: "Քո պատասխանը՝",
    submit: "Ուղարկել",
    blitzEnd: "Բլիցն ավարտվեց:",
    blitzIntro: "Տաքացումն անցած է: Այժմ դու պատրաստ ես կառավարել դիջեյական վահանակը հիմնական խաղում՝ 1-ից 3000 թվերով:",
    enterMainGame: "Անցնել Հիմնական խաղին ⚡",
    whyWrong: "Ինչու է այդպես՝",
  }
};

export default function App() {
  const [lang, setLang] = useState<Language>("ru");
  const [mode, setMode] = useState<GameMode>("menu");
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [highScore, setHighScore] = useState<number>(0);
  const [unlockedInstruments, setUnlockedInstruments] = useState<string[]>([]);
  const [accentTarget, setAccentTarget] = useState<string>("");

  // Equalizer heights simulation
  const [eqHeights, setEqHeights] = useState<number[]>([40, 20, 60, 80, 50, 30, 90, 45, 75, 10]);

  // General App states
  const t = translations[lang];

  // Load high score and unlocked items
  useEffect(() => {
    const savedScore = localStorage.getItem("dj_numbers_highscore");
    if (savedScore) setHighScore(parseInt(savedScore, 10));

    const savedUnlocks = localStorage.getItem("dj_numbers_unlocks");
    if (savedUnlocks) {
      try {
        setUnlockedInstruments(JSON.parse(savedUnlocks));
      } catch (e) {
        setUnlockedInstruments([]);
      }
    }
  }, []);

  // Equalizer effect when music is playing
  useEffect(() => {
    let interval: any = null;
    if (!isMuted) {
      interval = setInterval(() => {
        setEqHeights(Array.from({ length: 12 }, () => Math.floor(Math.random() * 90) + 10));
      }, 150);
    } else {
      setEqHeights([20, 15, 20, 25, 15, 20, 15, 25, 20, 15, 20, 15]);
    }
    return () => clearInterval(interval);
  }, [isMuted]);

  const handleMuteToggle = () => {
    const newMuted = djSynth.toggleMute();
    setIsMuted(newMuted);
  };

  const speak = (text: string) => {
    djSynth.speakSpanish(text);
  };

  // Sound effects wrapper
  const triggerCorrectSfx = () => {
    djSynth.playCorrect();
    // trigger visual light flash
    setLightFlash(true);
    setTimeout(() => setLightFlash(false), 500);
  };

  const triggerWrongSfx = () => {
    djSynth.playIncorrect();
  };

  // Visual lasers state
  const [laserActive, setLaserActive] = useState<boolean>(false);
  const [lightFlash, setLightFlash] = useState<boolean>(false);

  // --- WARMUP MODE STATE ---
  const [warmupStep, setWarmupStep] = useState<number>(1); // 1 to 4 tasks, 5 = summary
  const [warmupTaskData, setWarmupTaskData] = useState<any>(null);
  const [warmupScore, setWarmupScore] = useState<number>(0);
  const [warmupUserAnswer, setWarmupUserAnswer] = useState<string>("");
  const [warmupAnswerStatus, setWarmupAnswerStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [warmupMistakes, setWarmupMistakes] = useState<any[]>([]);

  // Blitz specific
  const [blitzTimeLeft, setBlitzTimeLeft] = useState<number>(60);
  const [blitzActive, setBlitzActive] = useState<boolean>(false);
  const [blitzHistory, setBlitzHistory] = useState<{ number: number; spanish: string; isCorrect: boolean }[]>([]);

  // Timer ref
  const blitzTimerRef = useRef<any>(null);

  // --- MAIN GAME STATE ---
  const [gameLevel, setGameLevel] = useState<number>(1); // 1 to 6
  const [gameLives, setGameLives] = useState<number>(3);
  const [gameScore, setGameScore] = useState<number>(0);
  const [gameTaskType, setGameTaskType] = useState<number>(1); // 1 to 9 mini games
  const [gameTaskData, setGameTaskData] = useState<any>(null);
  const [gameUserAnswer, setGameUserAnswer] = useState<any>(null);
  const [gameAnswerStatus, setGameAnswerStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [gameExplanation, setGameExplanation] = useState<string>("");
  const [levelMistakes, setLevelMistakes] = useState<any[]>([]);
  const [showLevelSummary, setShowLevelSummary] = useState<boolean>(false);
  const [showGameOver, setShowGameOver] = useState<boolean>(false);

  // Falling vinyl items (Game 8)
  const [fallingVinyls, setFallingVinyls] = useState<{ id: number; value: number; x: number; speed: number }[]>([]);

  // Memory cards (Game 6)
  const [memoryCards, setMemoryCards] = useState<{ id: number; type: "digit" | "text"; value: string; num: number; isFlipped: boolean; isMatched: boolean }[]>([]);
  const [flippedCardIndices, setFlippedCardIndices] = useState<number[]>([]);

  // Scrambled blocks (Game 1)
  const [scrambledBlocks, setScrambledBlocks] = useState<{ id: number; word: string; isSelected: boolean }[]>([]);
  const [assembledWords, setAssembledWords] = useState<string[]>([]);

  // --- VINYL QUIZ STATE ---
  const [vinylQuizNumber, setVinylQuizNumber] = useState<number>(0);
  const [vinylQuizSpanish, setVinylQuizSpanish] = useState<string>("");
  const [vinylQuizOptions, setVinylQuizOptions] = useState<string[]>([]);
  const [vinylQuizIndex, setVinylQuizIndex] = useState<number>(1); // 1 to 20
  const [vinylQuizScore, setVinylQuizScore] = useState<number>(0);
  const [vinylQuizAnswerStatus, setVinylQuizAnswerStatus] = useState<"idle" | "correct" | "wrong">("idle");
  const [vinylQuizUserAnswer, setVinylQuizUserAnswer] = useState<string>("");
  const [vinylQuizMistakes, setVinylQuizMistakes] = useState<{ number: number; spanish: string }[]>([]);
  const [showVinylQuizSummary, setShowVinylQuizSummary] = useState<boolean>(false);

  // Generate Vinyl Quiz Question
  const generateVinylQuizQuestion = (nextIndex: number) => {
    // Range grows dynamically as question index increases:
    // Q1-5: 1-50
    // Q6-10: 51-200
    // Q11-15: 201-500
    // Q16-20: 501-1000
    let min = 1, max = 50;
    if (nextIndex > 15) { min = 501; max = 1000; }
    else if (nextIndex > 10) { min = 201; max = 500; }
    else if (nextIndex > 5) { min = 51; max = 200; }

    const correctNum = Math.floor(Math.random() * (max - min + 1)) + min;
    const spanish = numberToSpanish(correctNum);

    const optionsSet = new Set<string>();
    optionsSet.add(spanish);
    while (optionsSet.size < 4) {
      const rNum = Math.floor(Math.random() * (max - min + 1)) + min;
      optionsSet.add(numberToSpanish(rNum));
    }
    const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);

    setVinylQuizNumber(correctNum);
    setVinylQuizSpanish(spanish);
    setVinylQuizOptions(options);
    setVinylQuizAnswerStatus("idle");
    setVinylQuizUserAnswer("");
  };

  // Check Vinyl Quiz Answer
  const checkVinylQuizAnswer = (answer: string) => {
    if (vinylQuizAnswerStatus !== "idle") return;

    const isCorrect = answer === vinylQuizSpanish;
    setVinylQuizUserAnswer(answer);

    if (isCorrect) {
      setVinylQuizAnswerStatus("correct");
      setVinylQuizScore((prev) => prev + 1);
      triggerCorrectSfx();
    } else {
      setVinylQuizAnswerStatus("wrong");
      triggerWrongSfx();
      setVinylQuizMistakes((prev) => {
        if (prev.some((m) => m.number === vinylQuizNumber)) return prev;
        return [...prev, { number: vinylQuizNumber, spanish: vinylQuizSpanish }];
      });
    }
  };

  // Dynamic Vinyl Label
  const getVinylCenterLabel = () => {
    if (mode === "warmup") {
      return warmupTaskData?.number || "1";
    }
    if (mode === "game") {
      if (!gameTaskData) return gameLevel;
      if (gameTaskType === 6) {
        return gameTaskData.num1 || "?";
      }
      if (gameTaskType === 7) {
        return gameTaskData.correctAns || "?";
      }
      if (gameTaskType === 8) {
        return gameTaskData.correctVal || "?";
      }
      if (gameTaskType === 9) {
        return gameTaskData.price || "?";
      }
      return gameTaskData.number || "?";
    }
    if (mode === "vinyl_quiz") {
      return vinylQuizNumber || "?";
    }
    return "DJ";
  };

  // --- GENERATING TASKS ---

  // Generate Warmup Task 1 (Choice, 1-50)
  const generateWarmupTask1 = () => {
    const correctNum = Math.floor(Math.random() * 50) + 1;
    const spanish = numberToSpanish(correctNum);
    const translation = lang === "ru" ? numberToRussian(correctNum) : numberToArmenian(correctNum);

    // Get 3 incorrect options
    const optionsSet = new Set<string>();
    optionsSet.add(spanish);
    while (optionsSet.size < 4) {
      const randNum = Math.floor(Math.random() * 50) + 1;
      optionsSet.add(numberToSpanish(randNum));
    }
    const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);

    setWarmupTaskData({
      number: correctNum,
      spanish,
      translation,
      options,
    });
    setWarmupUserAnswer("");
    setWarmupAnswerStatus("idle");
  };

  // Generate Warmup Task 2 (Write, 1-50)
  const generateWarmupTask2 = () => {
    const correctNum = Math.floor(Math.random() * 50) + 1;
    const spanish = numberToSpanish(correctNum);
    const translation = lang === "ru" ? numberToRussian(correctNum) : numberToArmenian(correctNum);

    setWarmupTaskData({
      number: correctNum,
      spanish,
      translation,
    });
    setWarmupUserAnswer("");
    setWarmupAnswerStatus("idle");
  };

  // Generate Warmup Task 3 (Listen & Select digits, 1-50)
  const generateWarmupTask3 = () => {
    const correctNum = Math.floor(Math.random() * 50) + 1;
    const spanish = numberToSpanish(correctNum);

    // Get 3 incorrect digit options
    const optionsSet = new Set<number>();
    optionsSet.add(correctNum);
    while (optionsSet.size < 4) {
      const randNum = Math.floor(Math.random() * 50) + 1;
      optionsSet.add(randNum);
    }
    const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);

    setWarmupTaskData({
      number: correctNum,
      spanish,
      options,
    });
    setWarmupUserAnswer("");
    setWarmupAnswerStatus("idle");

    // Speak instantly
    setTimeout(() => {
      speak(spanish);
    }, 300);
  };

  // Generate Blitz Question (Warmup Task 4)
  const generateBlitzQuestion = () => {
    const correctNum = Math.floor(Math.random() * 50) + 1;
    const spanish = numberToSpanish(correctNum);
    const translation = lang === "ru" ? numberToRussian(correctNum) : numberToArmenian(correctNum);

    // Mix of Choice and Write to keep it fast
    const isChoice = Math.random() > 0.4;
    let options: string[] = [];

    if (isChoice) {
      const optionsSet = new Set<string>();
      optionsSet.add(spanish);
      while (optionsSet.size < 3) {
        const randNum = Math.floor(Math.random() * 50) + 1;
        optionsSet.add(numberToSpanish(randNum));
      }
      options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
    }

    setWarmupTaskData({
      number: correctNum,
      spanish,
      translation,
      isChoice,
      options,
    });
    setWarmupUserAnswer("");
    setWarmupAnswerStatus("idle");
  };

  // Start Blitz
  const startBlitz = () => {
    setBlitzTimeLeft(60);
    setBlitzActive(true);
    setBlitzHistory([]);
    setWarmupScore(0);
    generateBlitzQuestion();

    if (blitzTimerRef.current) clearInterval(blitzTimerRef.current);
    blitzTimerRef.current = setInterval(() => {
      setBlitzTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(blitzTimerRef.current);
          setBlitzActive(false);
          // Play Level completion sound
          djSynth.playLevelUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Handle Blitz Answer Submission
  const handleBlitzAnswer = (selectedOrTyped: string) => {
    const isCorrect = selectedOrTyped.trim().toLowerCase() === warmupTaskData.spanish.toLowerCase();
    const sound = isCorrect ? triggerCorrectSfx() : triggerWrongSfx();

    if (isCorrect) {
      setWarmupScore((prev) => prev + 1);
    } else {
      setWarmupMistakes((prev) => {
        // Prevent duplicate recommendation additions
        if (prev.some((m) => m.number === warmupTaskData.number)) return prev;
        return [...prev, { number: warmupTaskData.number, spanish: warmupTaskData.spanish }];
      });
    }

    setBlitzHistory((prev) => [
      ...prev,
      { number: warmupTaskData.number, spanish: warmupTaskData.spanish, isCorrect },
    ]);

    // Next Blitz Question immediately
    generateBlitzQuestion();
  };

  // Helper to generate a number in a level's range
  const getLevelRange = (lvl: number): { min: number; max: number } => {
    switch (lvl) {
      case 1: return { min: 1, max: 50 };
      case 2: return { min: 51, max: 100 };
      case 3: return { min: 101, max: 500 };
      case 4: return { min: 501, max: 1000 };
      case 5: return { min: 1001, max: 2000 };
      case 6: return { min: 2001, max: 3000 };
      default: return { min: 1, max: 50 };
    }
  };

  // Generate DJ Game Task
  const generateDJTask = () => {
    const range = getLevelRange(gameLevel);
    const diff = range.max - range.min;
    const correctNum = Math.floor(Math.random() * (diff + 1)) + range.min;
    const spanish = numberToSpanish(correctNum);
    const translation = lang === "ru" ? numberToRussian(correctNum) : numberToArmenian(correctNum);

    // Pick a mini game from 1 to 9 based on index
    const gType = gameTaskType;

    // Reset user responses
    setGameUserAnswer(null);
    setGameAnswerStatus("idle");
    setGameExplanation("");

    switch (gType) {
      case 1: {
        // Game 1: Assemble Number
        const words = spanish.split(" ");
        // Give unique id to handle duplicates like "mil", "dos", "y"
        const blocks = words
          .map((w, idx) => ({ id: idx, word: w, isSelected: false }))
          .sort(() => Math.random() - 0.5);

        setScrambledBlocks(blocks);
        setAssembledWords([]);
        setGameTaskData({ number: correctNum, spanish, translation });
        break;
      }
      case 2: {
        // Game 2: Mixer (4 options)
        const optionsSet = new Set<string>();
        optionsSet.add(spanish);
        while (optionsSet.size < 4) {
          const rNum = Math.floor(Math.random() * (diff + 1)) + range.min;
          optionsSet.add(numberToSpanish(rNum));
        }
        const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
        setGameTaskData({ number: correctNum, spanish, translation, options });
        break;
      }
      case 3: {
        // Game 3: Correct DJ Mistake
        // Generate a common mistake
        let wrongSpanish = spanish;
        let explanationText = "";

        if (correctNum > 100 && correctNum < 200 && correctNum % 100 !== 0) {
          // e.g. 150 -> cien cincuenta (should be ciento cincuenta)
          wrongSpanish = spanish.replace("ciento", "cien");
          explanationText = lang === "ru"
            ? "Слово 'cien' используется только для точного числа 100. Для 101-199 используется форма 'ciento'."
            : "'cien'-ը օգտագործվում է միայն ճշգրիտ 100 թվի համար: 101-199-ի համար օգտագործվում է 'ciento'-ն:";
        } else if (spanish.includes("quinientos")) {
          // e.g. quinientos -> cincocientos
          wrongSpanish = spanish.replace("quinientos", "cincocientos");
          explanationText = lang === "ru"
            ? "Число 500 имеет неправильную форму 'quinientos'. Формы 'cincocientos' не существует!"
            : "500 թիվն ունի անկանոն 'quinientos' ձևը: 'cincocientos' գոյություն չունի:";
        } else if (spanish.includes("setecientos")) {
          wrongSpanish = spanish.replace("setecientos", "sietecientos");
          explanationText = lang === "ru"
            ? "Число 700 имеет неправильную форму 'setecientos'. Формы 'sietecientos' не существует!"
            : "700 թիվն ունի անկանոն 'setecientos' ձևը: 'sietecientos' գոյություն չունի:";
        } else if (spanish.includes("novecientos")) {
          wrongSpanish = spanish.replace("novecientos", "nuevecientos");
          explanationText = lang === "ru"
            ? "Число 900 имеет неправильную форму 'novecientos'. Формы 'nuevecientos' не существует!"
            : "900 թիվն ունի անկանոն 'novecientos' ձևը: 'nuevecientos' գոյություն չունի:";
        } else if (correctNum % 10 !== 0 && correctNum % 100 > 30 && !spanish.includes(" y ")) {
          // missing 'y'
          // We force write a missing y version if possible
          const correctWithY = numberToSpanish(correctNum);
          wrongSpanish = correctWithY.replace(" y ", " ");
          explanationText = lang === "ru"
            ? "Союз 'y' обязательно ставится между десятками и единицами от 31 до 99."
            : "'y' շաղկապը պարտադիր դրվում է տասնյակների և միավորների միջև 31-ից 99 թվերի համար:";
        } else {
          // general digit swap or letter swap
          wrongSpanish = spanish.replace("seis", "sesenta").replace("tres", "treinta");
          if (wrongSpanish === spanish) {
            wrongSpanish = spanish + " y uno";
          }
          explanationText = lang === "ru"
            ? "Диджей запутался в разрядах чисел! Будьте внимательны с десятками и единицами."
            : "Դիջեյը շփոթել է թվերի կարգերը: Ուշադիր եղեք տասնյակների և միավորների հետ:";
        }

        setGameTaskData({
          number: correctNum,
          correctSpanish: spanish,
          wrongSpanish,
          explanationText,
        });
        setGameUserAnswer("");
        break;
      }
      case 4: {
        // Game 4: Number Battle (translate Ru/Am words to Spanish choice)
        const optionsSet = new Set<string>();
        optionsSet.add(spanish);
        while (optionsSet.size < 4) {
          const rNum = Math.floor(Math.random() * (diff + 1)) + range.min;
          optionsSet.add(numberToSpanish(rNum));
        }
        const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);

        setGameTaskData({
          number: correctNum,
          spanish,
          translation,
          options,
        });
        break;
      }
      case 5: {
        // Game 5: What number is playing (listen to Spanish, write digits)
        setGameTaskData({
          number: correctNum,
          spanish,
        });
        setGameUserAnswer("");
        setTimeout(() => speak(spanish), 400);
        break;
      }
      case 6: {
        // Game 6: Memory Game
        // Pick 2 numbers from range
        const num1 = correctNum;
        let num2 = Math.floor(Math.random() * (diff + 1)) + range.min;
        while (num2 === num1) {
          num2 = Math.floor(Math.random() * (diff + 1)) + range.min;
        }

        const cardsPool = [
          { id: 1, type: "digit" as const, value: String(num1), num: num1, isFlipped: false, isMatched: false },
          { id: 2, type: "text" as const, value: numberToSpanish(num1), num: num1, isFlipped: false, isMatched: false },
          { id: 3, type: "digit" as const, value: String(num2), num: num2, isFlipped: false, isMatched: false },
          { id: 4, type: "text" as const, value: numberToSpanish(num2), num: num2, isFlipped: false, isMatched: false },
        ].sort(() => Math.random() - 0.5);

        setMemoryCards(cardsPool);
        setFlippedCardIndices([]);
        setGameTaskData({ num1, num2 });
        break;
      }
      case 7: {
        // Game 7: Continue rhythm sequence
        let seq: number[] = [];
        let seqType = "";

        if (gameLevel === 1) {
          // 5, 10, 15, 20...
          const start = Math.floor(Math.random() * 5) + 1;
          seq = [start * 5, (start + 1) * 5, (start + 2) * 5, (start + 3) * 5];
          seqType = "5s";
        } else if (gameLevel === 2) {
          // 10, 20, 30...
          seq = [10, 20, 30, 40];
        } else if (gameLevel === 3 || gameLevel === 4) {
          // 100, 200, 300...
          seq = [100, 200, 300, 400];
        } else {
          // 1000, 1500, 2000, 2500...
          seq = [1000, 1500, 2000, 2500];
        }

        const correctAns = seq[3];
        const displaySeq = seq.slice(0, 3);
        const correctSpanish = numberToSpanish(correctAns);

        const optionsSet = new Set<string>();
        optionsSet.add(correctSpanish);
        while (optionsSet.size < 4) {
          const randNum = Math.floor(Math.random() * (diff + 1)) + range.min;
          optionsSet.add(numberToSpanish(randNum));
        }
        const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);

        setGameTaskData({
          displaySeq,
          correctAns,
          correctSpanish,
          options,
        });
        break;
      }
      case 8: {
        // Game 8: Catch falling vinyl
        // Spawn 3 vinyl records with random speed and random numbers
        const correctSpanish = spanish;
        const correctVal = correctNum;

        const generatedVals = new Set<number>();
        generatedVals.add(correctVal);
        while (generatedVals.size < 3) {
          const r = Math.floor(Math.random() * (diff + 1)) + range.min;
          generatedVals.add(r);
        }

        const values = Array.from(generatedVals);
        const list = values.map((val, idx) => ({
          id: idx,
          value: val,
          x: 15 + idx * 30 + Math.floor(Math.random() * 10), // distributed across lanes
          speed: 4 + Math.random() * 4,
        }));

        setFallingVinyls(list);
        setGameTaskData({
          correctVal,
          correctSpanish,
        });
        break;
      }
      case 9: {
        // Game 9: Shop instruments
        // Pick a random instrument the player hasn't unlocked, or any
        const index = Math.floor(Math.random() * INSTRUMENTS_STORE.length);
        const instrument = INSTRUMENTS_STORE[index];

        const price = correctNum; // price is the number we learn!
        const correctSpanish = numberToSpanish(price);

        const optionsSet = new Set<string>();
        optionsSet.add(correctSpanish);
        while (optionsSet.size < 4) {
          const r = Math.floor(Math.random() * (diff + 1)) + range.min;
          optionsSet.add(numberToSpanish(r));
        }
        const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);

        setGameTaskData({
          instrument,
          price,
          correctSpanish,
          options,
        });
        break;
      }
    }
  };

  // Trigger DJ Game Task Initializer when level or mini-game index changes
  useEffect(() => {
    if (mode === "game" && !showLevelSummary && !showGameOver) {
      generateDJTask();
    }
  }, [mode, gameLevel, gameTaskType, showLevelSummary, showGameOver]);

  // Handle Level Up / Game Level Completion
  const advanceDJLevel = () => {
    setLaserActive(true);
    setTimeout(() => setLaserActive(false), 3000);

    if (gameLevel < 6) {
      setGameLevel((prev) => prev + 1);
      setGameTaskType(1); // Back to Game 1
      setLevelMistakes([]);
      setShowLevelSummary(false);
      // Play level win melody
      djSynth.playLevelUp();
      // Increase music intensity
      djSynth.setIntensity(gameLevel + 1);
    } else {
      // Completed all 6 levels! Epic win!
      alert(lang === "ru" ? "🎉 ПОЗДРАВЛЯЕМ! Вы прошли все уровни и стали абсолютным DJ Чисел!" : "🎉 ՇՆՈՐՀԱՎՈՐԱՆՔՆԵՐ: Դուք անցաք բոլոր մակարդակները և դարձաք Թվերի իսկական Դիջեյ:");
      setMode("menu");
    }
  };

  // --- SUBMISSION ACTIONS ---

  // Verify Standard Choices & Writes
  const checkWarmupAnswer = (answer: string) => {
    if (warmupAnswerStatus !== "idle") return;

    const isCorrect = answer.trim().toLowerCase() === warmupTaskData.spanish.toLowerCase();
    setWarmupUserAnswer(answer);

    if (isCorrect) {
      setWarmupAnswerStatus("correct");
      setWarmupScore((prev) => prev + 1);
      triggerCorrectSfx();
    } else {
      setWarmupAnswerStatus("wrong");
      triggerWrongSfx();
      setWarmupMistakes((prev) => {
        if (prev.some((m) => m.number === warmupTaskData.number)) return prev;
        return [...prev, { number: warmupTaskData.number, spanish: warmupTaskData.spanish }];
      });
    }
  };

  // Check DJ Game Answers
  const submitDJAnswer = (answer: any) => {
    if (gameAnswerStatus !== "idle") return;

    let isCorrect = false;
    let explanationStr = "";

    if (gameTaskType === 1) {
      // Assemble game
      const assembledSentence = assembledWords.join(" ");
      isCorrect = assembledSentence.toLowerCase() === gameTaskData.spanish.toLowerCase();
      explanationStr = `${t.correctAnswerIs} ${gameTaskData.spanish}.`;
    } else if (gameTaskType === 2 || gameTaskType === 4 || gameTaskType === 7 || gameTaskType === 9) {
      // Choices
      isCorrect = answer.toLowerCase() === gameTaskData.correctSpanish?.toLowerCase() ||
                  answer.toLowerCase() === gameTaskData.spanish?.toLowerCase();
      const rightAns = gameTaskData.correctSpanish || gameTaskData.spanish;
      explanationStr = `${t.correctAnswerIs} "${rightAns}".`;
    } else if (gameTaskType === 3) {
      // DJ Mistake correction
      isCorrect = answer.trim().toLowerCase() === gameTaskData.correctSpanish.toLowerCase();
      explanationStr = `${gameTaskData.explanationText} ${t.correctAnswerIs} "${gameTaskData.correctSpanish}".`;
    } else if (gameTaskType === 5) {
      // Hear & Write Digits
      isCorrect = parseInt(answer, 10) === gameTaskData.number;
      explanationStr = `${t.correctAnswerIs} ${gameTaskData.number} (${gameTaskData.spanish}).`;
    }

    setGameUserAnswer(answer);

    if (isCorrect) {
      setGameAnswerStatus("correct");
      // Add dynamic points based on level
      const pointsEarned = gameLevel * 30 + 10;
      setGameScore((prev) => {
        const newScore = prev + pointsEarned;
        if (newScore > highScore) {
          setHighScore(newScore);
          localStorage.setItem("dj_numbers_highscore", String(newScore));
        }
        return newScore;
      });

      triggerCorrectSfx();

      // If they bought an instrument, save it to stage unlocks!
      if (gameTaskType === 9) {
        const instId = gameTaskData.instrument.id;
        if (!unlockedInstruments.includes(instId)) {
          const newUnlocks = [...unlockedInstruments, instId];
          setUnlockedInstruments(newUnlocks);
          localStorage.setItem("dj_numbers_unlocks", JSON.stringify(newUnlocks));
        }
      }
    } else {
      setGameAnswerStatus("wrong");
      setGameExplanation(explanationStr);
      triggerWrongSfx();

      // Track mistakes for review
      setLevelMistakes((prev) => {
        const num = gameTaskData.number || gameTaskData.correctAns || gameTaskData.price;
        const span = gameTaskData.spanish || gameTaskData.correctSpanish || gameTaskData.correctText;
        if (!num) return prev;
        if (prev.some((m) => m.number === num)) return prev;
        return [...prev, { number: num, spanish: span || numberToSpanish(num), explanation: explanationStr }];
      });

      // Take a life
      setGameLives((prev) => {
        const nextLives = prev - 1;
        if (nextLives <= 0) {
          setShowGameOver(true);
          djSynth.playGameOver();
        }
        return nextLives;
      });
    }
  };

  // Memory card click (Game 6)
  const handleMemoryCardClick = (index: number) => {
    if (gameAnswerStatus !== "idle") return;
    if (memoryCards[index].isMatched || memoryCards[index].isFlipped) return;
    if (flippedCardIndices.length >= 2) return;

    // Flip card
    const updated = [...memoryCards];
    updated[index].isFlipped = true;
    setMemoryCards(updated);

    const nextFlipped = [...flippedCardIndices, index];
    setFlippedCardIndices(nextFlipped);

    // If 2 cards are flipped, verify match
    if (nextFlipped.length === 2) {
      const idx1 = nextFlipped[0];
      const idx2 = nextFlipped[1];
      const card1 = memoryCards[idx1];
      const card2 = memoryCards[idx2];

      if (card1.num === card2.num) {
        // MATCH!
        setTimeout(() => {
          const matched = [...memoryCards];
          matched[idx1].isMatched = true;
          matched[idx2].isMatched = true;
          setMemoryCards(matched);
          setFlippedCardIndices([]);
          triggerCorrectSfx();

          // Check if all matched
          if (matched.every((c) => c.isMatched)) {
            setGameAnswerStatus("correct");
            setGameScore((prev) => prev + 50);
          }
        }, 600);
      } else {
        // MISMATCH
        setTimeout(() => {
          const resetCards = [...memoryCards];
          resetCards[idx1].isFlipped = false;
          resetCards[idx2].isFlipped = false;
          setMemoryCards(resetCards);
          setFlippedCardIndices([]);
          triggerWrongSfx();
        }, 1200);
      }
    }
  };

  // Falling vinyl click (Game 8)
  const handleVinylClick = (value: number) => {
    if (gameAnswerStatus !== "idle") return;

    const isCorrect = value === gameTaskData.correctVal;

    if (isCorrect) {
      setGameUserAnswer(value);
      setGameAnswerStatus("correct");
      setGameScore((prev) => prev + 40);
      triggerCorrectSfx();
    } else {
      setGameUserAnswer(value);
      setGameAnswerStatus("wrong");
      const explanationStr = `${t.correctAnswerIs} ${gameTaskData.correctVal} (${gameTaskData.correctSpanish}).`;
      setGameExplanation(explanationStr);
      triggerWrongSfx();

      setLevelMistakes((prev) => [
        ...prev,
        { number: gameTaskData.correctVal, spanish: gameTaskData.correctSpanish, explanation: explanationStr },
      ]);

      setGameLives((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          setShowGameOver(true);
          djSynth.playGameOver();
        }
        return next;
      });
    }
  };

  // --- RENDERING VIEWS ---

  // 1. HEADER & CONTROLS
  const renderHeader = () => (
    <header className="w-full max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 p-4 mb-4 bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl relative z-10">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-purple-600/20 border border-purple-500/30 rounded-xl text-purple-400 shadow-lg shadow-purple-500/10 animate-pulse-slow">
          <Music className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-display font-black tracking-tighter uppercase italic bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent flex items-center gap-2">
            <span>DJ de los números</span>
            <span className="text-pink-500 font-mono text-xs uppercase font-semibold bg-pink-500/10 px-2 py-0.5 rounded border border-pink-500/20">
              v1.0
            </span>
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-500">{t.subtitle}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* Language Switches */}
        <div className="flex items-center bg-zinc-900 p-1 rounded-full border border-white/5">
          <button
            onClick={() => setLang("am")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
              lang === "am"
                ? "bg-white/10 text-white"
                : "text-zinc-500 hover:text-white"
            }`}
          >
            🇦🇲 AM
          </button>
          <button
            onClick={() => setLang("ru")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
              lang === "ru"
                ? "bg-white/10 text-white"
                : "text-zinc-500 hover:text-white"
            }`}
          >
            🇷🇺 RU
          </button>
        </div>

        {/* Music toggle */}
        <button
          onClick={handleMuteToggle}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all border ${
            isMuted
              ? "bg-zinc-900 border-white/5 text-zinc-500 hover:text-white"
              : "bg-zinc-900 border-purple-500/30 text-purple-400 shadow-md shadow-purple-500/10"
          }`}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-zinc-500" /> : <Volume2 className="w-4 h-4 text-purple-400" />}
          <span>{isMuted ? "MUSIC: OFF" : "MUSIC: ON"}</span>
        </button>

        {/* Cheat rules button */}
        <button
          onClick={() => setMode("rules")}
          className="flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-blue-400 border border-blue-500/30 rounded-full text-xs font-bold transition-all"
        >
          <BookOpen className="w-4 h-4 text-blue-400" />
          <span>{t.rules}</span>
        </button>
      </div>
    </header>
  );

  // 2. STAGE VISUAL (Visual feedback with Spinning Vinyl, Equalizers, lasers, lights)
  const renderStage = () => {
    return (
      <div className={`w-full max-w-5xl mx-auto relative overflow-hidden bg-black/20 backdrop-blur-sm border border-white/5 rounded-3xl p-6 shadow-2xl mb-6 transition-all duration-300 relative z-10 ${lightFlash ? 'ring-2 ring-purple-500/50 bg-purple-950/10' : ''}`}>
        {/* Laser Lights */}
        {laserActive && (
          <>
            <div className="absolute top-0 left-1/4 w-1 h-96 bg-gradient-to-b from-purple-500 via-pink-500/30 to-transparent blur-xs origin-top animate-laser"></div>
            <div className="absolute top-0 right-1/4 w-1 h-96 bg-gradient-to-b from-blue-500 via-purple-500/30 to-transparent blur-xs origin-top animate-laser [animation-delay:1.5s]"></div>
          </>
        )}

        {/* Spotlights */}
        <div className="absolute top-0 left-0 right-0 h-40 flex justify-between pointer-events-none px-12 z-0">
          <div className="w-24 h-40 bg-gradient-to-b from-purple-600/10 via-transparent to-transparent blur-xl rounded-full transform -rotate-12 animate-float"></div>
          <div className="w-32 h-40 bg-gradient-to-b from-pink-600/10 via-transparent to-transparent blur-xl rounded-full transform rotate-12 animate-float [animation-delay:2s]"></div>
        </div>

        {/* Main Console Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center relative z-10">
          {/* Left Speaker */}
          <div className="hidden md:flex flex-col items-center p-4 bg-zinc-900/40 rounded-2xl border border-white/5">
            <div className="w-24 h-24 rounded-full bg-zinc-950 border-4 border-zinc-800 flex items-center justify-center relative shadow-inner">
              <div className={`w-16 h-16 rounded-full bg-zinc-900 border-2 border-purple-500/30 transition-transform duration-100 ${!isMuted ? 'scale-105 shadow-[0_0_15px_rgba(168,85,247,0.3)]' : ''}`}></div>
            </div>
            <div className="w-32 h-32 mt-4 rounded-full bg-zinc-950 border-4 border-zinc-800 flex items-center justify-center relative shadow-inner">
              <div className={`w-24 h-24 rounded-full bg-zinc-900 border-2 border-pink-500/30 transition-transform duration-100 ${!isMuted ? 'scale-110 shadow-[0_0_20px_rgba(236,72,153,0.3)]' : ''}`}></div>
            </div>
            <span className="text-[9px] font-mono text-zinc-500 mt-3 tracking-[0.2em] uppercase font-bold">BASS SUBWOOFER</span>
          </div>

          {/* Center: Spinning Vinyl & Pitch Slider */}
          <div className="flex flex-col items-center justify-center p-4 bg-zinc-900/60 rounded-3xl border border-white/5 shadow-lg relative">
            <div className="relative">
              {/* Spinning Ring */}
              <div className="relative w-44 h-44 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-8 border-zinc-800 shadow-[0_0_30px_rgba(0,0,0,0.6)]"></div>
                <div 
                  className={`absolute inset-2 rounded-full border border-white/10 ${!isMuted ? 'animate-spin-fast' : 'animate-spin-slow'}`} 
                  style={{ background: 'repeating-radial-gradient(circle, #18181b 0, #18181b 2px, #09090b 4px, #09090b 6px)' }}
                ></div>
                <div className="absolute inset-[30%] bg-purple-600 rounded-full border-4 border-black flex items-center justify-center flex-col shadow-inner">
                  <div className="text-white font-black text-2xl tracking-tighter shadow-sm">
                    {getVinylCenterLabel()}
                  </div>
                  <div className="text-[7px] text-white/70 font-bold uppercase tracking-wider">VINYL</div>
                </div>
              </div>

              {/* DJ Turntable Needle arm */}
              <div className="absolute -top-3 right-0 w-12 h-16 origin-top-left transform rotate-12 pointer-events-none transition-transform duration-300">
                <svg width="30" height="60" viewBox="0 0 40 80" fill="none" className="transform rotate-12">
                  <path d="M5 5 L30 10 L35 50 L20 70" stroke="#71717a" strokeWidth="4" strokeLinecap="round" />
                  <rect x="15" y="65" width="10" height="12" rx="2" fill="#ec4899" />
                </svg>
              </div>
            </div>

            {/* Current DJ Beat visualizer */}
            <div className="mt-4 flex items-end gap-1 h-12 w-full justify-center px-4">
              {eqHeights.map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="w-1.5 rounded-full bg-gradient-to-t from-purple-500 via-pink-500 to-pink-400 transition-all duration-150"
                ></div>
              ))}
            </div>

            {/* Stage Unlocks panel */}
            <div className="w-full mt-3 pt-3 border-t border-white/5 flex justify-center gap-1.5">
              {INSTRUMENTS_STORE.map((inst) => {
                const isOwned = unlockedInstruments.includes(inst.id);
                return (
                  <span
                    key={inst.id}
                    title={lang === "ru" ? inst.nameRu : inst.nameAm}
                    className={`text-base p-1 rounded-lg border transition-all ${
                      isOwned
                        ? "bg-purple-600/20 border-purple-500/40 text-purple-400 scale-105 shadow-[0_0_10px_rgba(168,85,247,0.2)]"
                        : "bg-zinc-950 border-white/5 text-zinc-700 grayscale"
                    }`}
                  >
                    {inst.icon}
                  </span>
                );
              })}
            </div>
            <p className="text-[9px] font-mono text-zinc-500 mt-2 uppercase tracking-widest font-bold">
              {t.unlockedItems} ({unlockedInstruments.length} / 8)
            </p>
          </div>

          {/* Right Speaker & Stage Stats */}
          <div className="flex flex-col items-center justify-center p-4 bg-zinc-900/40 rounded-2xl border border-white/5 h-full">
            <div className="w-full text-center">
              <span className="text-[9px] font-mono text-zinc-500 tracking-[0.2em] uppercase font-bold block mb-1">
                STUDIO STATUS
              </span>
              <div className="bg-zinc-950 py-1.5 px-3 rounded-full border border-white/5 inline-flex items-center gap-2 mb-3 shadow-inner">
                <span className={`w-2 h-2 rounded-full ${isMuted ? 'bg-amber-500 animate-pulse' : 'bg-purple-500 animate-ping'}`}></span>
                <span className="font-mono text-[9px] text-zinc-300 uppercase font-bold tracking-wider">
                  {isMuted ? "Beat Idle" : "Beat Playing"}
                </span>
              </div>
            </div>

            {/* Score & Level Display */}
            <div className="grid grid-cols-2 gap-3 w-full mt-2">
              <div className="bg-zinc-950 border border-white/5 p-2.5 rounded-xl text-center">
                <span className="text-[9px] text-zinc-500 block font-bold uppercase tracking-wider">{t.score}</span>
                <span className="text-lg font-black text-purple-400 tabular-nums leading-tight">
                  {mode === "game" ? gameScore : mode === "vinyl_quiz" ? vinylQuizScore : warmupScore}
                </span>
              </div>
              <div className="bg-zinc-950 border border-white/5 p-2.5 rounded-xl text-center">
                <span className="text-[9px] text-zinc-500 block font-bold uppercase tracking-wider">{t.highScore}</span>
                <span className="text-lg font-black text-pink-500 tabular-nums leading-tight">
                  {highScore}
                </span>
              </div>
            </div>

            {/* Lives indicator if in Game mode */}
            {mode === "game" && (
              <div className="w-full mt-4 flex items-center justify-between px-2">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">{t.lives}:</span>
                <div className="flex gap-1">
                  {[1, 2, 3].map((heart) => (
                    <Heart
                      key={heart}
                      className={`w-4 h-4 transition-transform duration-300 ${
                        heart <= gameLives
                          ? "text-pink-500 fill-pink-500 scale-110 filter drop-shadow-[0_0_4px_rgba(236,72,153,0.4)]"
                          : "text-zinc-800 scale-90"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // 3. MAIN MENU VIEW
  const renderMenu = () => (
    <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center shadow-2xl relative z-10">
      <div className="flex justify-center mb-4">
        <div className="p-4 bg-purple-600/10 border border-purple-500/20 rounded-full animate-float">
          <Award className="w-16 h-16 text-purple-400" />
        </div>
      </div>
      <h2 className="text-3xl font-display font-black tracking-tight text-white mb-2">
        {lang === "ru" ? "DJ de los números — Диджей чисел" : "DJ de los números — Թվերի դիջեյ"}
      </h2>
      <p className="text-zinc-400 text-sm max-w-md mx-auto mb-8 leading-relaxed">
        {lang === "ru"
          ? "Добро пожаловать в музыкальную студию испанских чисел! Угадай 20 случайных чисел от 1 до 50 по их значению на крутящемся виниле."
          : "Բարի գալուստ իսպաներեն թվերի երաժշտական ստուդիա: Գուշակիր 20 պատահական թվեր 1-ից 50-ը՝ պտտվող սկավառակի վրայի արժեքով:"}
      </p>

      <div className="max-w-md mx-auto">
        <button
          onClick={() => {
            setMode("warmup");
            setWarmupStep(1);
            setWarmupScore(0);
            setWarmupMistakes([]);
            generateWarmupTask1();
          }}
          className="w-full group relative flex flex-col items-center justify-between p-6 bg-purple-600 hover:bg-purple-500 border border-purple-500/40 rounded-2xl text-center transition-all hover:-translate-y-1 shadow-lg hover:shadow-purple-500/20 cursor-pointer text-white"
        >
          <div className="w-full flex justify-center items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-white animate-pulse" />
            <span className="text-lg font-black tracking-wide uppercase">
              {lang === "ru" ? "Начать разминку 1–50" : "Սկսել տաքացումը 1–50"}
            </span>
          </div>
          <p className="text-xs text-purple-100">
            {lang === "ru"
              ? "20 вопросов с выбором из 4 испанских вариантов. Докажи, что ты лучший DJ!"
              : "20 հարց՝ 4 իսպաներեն տարբերակներով: Ապացուցիր, որ դու լավագույն DJ-ն ես:"}
          </p>
        </button>
      </div>

      {/* Accents help box inside menu */}
      <div className="mt-8 p-4 bg-zinc-950/80 border border-white/5 rounded-2xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-left">
          <HelpCircle className="w-5 h-5 text-purple-400 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-white">{t.accentHelper}</h4>
            <p className="text-[11px] text-zinc-500">
              {lang === "ru"
                ? "Используй эти буквы при вводе испанских чисел: "
                : "Օգտագործիր այս տառերը իսպաներեն թվերը գրելիս՝ "}
              <strong className="text-purple-400">á, é, í, ó, ú, ñ</strong>
            </p>
          </div>
        </div>
        <div className="flex gap-1.5">
          {["á", "é", "í", "ó", "ú", "ñ"].map((char) => (
            <button
              key={char}
              onClick={() => {
                setAccentTarget(char);
                speak(char === "ñ" ? "eñe" : char);
              }}
              className="w-7 h-7 flex items-center justify-center bg-zinc-900 hover:bg-zinc-800 border border-white/5 hover:border-white/10 rounded-lg text-xs font-mono font-bold text-white active:scale-95 transition-all cursor-pointer"
            >
              {char}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // 4. RULES/EDUCATIONAL SECTION
  const renderRulesView = () => {
    const list = lang === "ru" ? rulesRU : rulesAM;
    return (
      <div className="w-full max-w-4xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl relative z-10">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
          <h2 className="text-2xl font-display font-black uppercase tracking-tight text-white flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-amber-400" />
            <span>{t.rules}</span>
          </h2>
          <button
            onClick={() => setMode("menu")}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 border border-white/10 text-white rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer"
          >
            ← {t.backMenu}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto max-h-[60vh] pr-2">
          {list.map((sec, idx) => (
            <div
              key={idx}
              className="p-5 bg-zinc-900/60 rounded-2xl border border-white/5 flex flex-col justify-between hover:border-purple-500/20 transition-colors"
            >
              <div>
                <h3 className="text-base font-black text-purple-400 mb-2 border-b border-white/5 pb-1">
                  {sec.title}
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                  {sec.explanation}
                </p>
              </div>

              <div className="bg-zinc-950 border border-white/5 p-3 rounded-xl">
                <span className="text-[9px] font-mono text-zinc-500 uppercase block mb-1.5 tracking-wider">
                  {lang === "ru" ? "ПРИМЕРЫ:" : "ՕՐԻՆԱԿՆԵՐ՝"}
                </span>
                <div className="space-y-1.5">
                  {sec.examples.map((ex, exIdx) => (
                    <div key={exIdx} className="flex justify-between items-center text-xs">
                      <span className="font-mono text-zinc-500">{ex.num}</span>
                      <button
                        onClick={() => speak(ex.spanish)}
                        className="font-semibold text-pink-400 hover:text-pink-300 flex items-center gap-1 bg-pink-500/5 hover:bg-pink-500/10 px-2 py-0.5 rounded border border-pink-500/10 cursor-pointer"
                      >
                        {ex.spanish} 🔊
                      </button>
                      <span className="text-zinc-400">{ex.translation}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // 5. WARMUP MODE RENDERER
  const renderWarmup = () => {
    // If warmupStep is 21, show the summary view!
    if (warmupStep === 21) {
      const rate = Math.round((warmupScore / 20) * 100);

      // Save high score if higher
      if (warmupScore > highScore) {
        setHighScore(warmupScore);
        localStorage.setItem("dj_numbers_highscore_warmup_1_50", warmupScore.toString());
      }

      return (
        <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl text-center relative z-10 animate-float">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-full">
              <Award className="w-12 h-12 text-green-400" />
            </div>
          </div>
          <h3 className="text-2xl font-display font-black uppercase tracking-tight text-white mb-1">
            {lang === "ru" ? "Викторина завершена!" : "Վիկտորինան ավարտվեց:"}
          </h3>
          <p className="text-xs text-zinc-400 mb-6">
            {lang === "ru"
              ? "Отличный сет! Ты проверил свои знания испанских чисел от 1 до 50."
              : "Հիանալի սեթ: Դու ստուգեցիր քո իսպաներեն թվերի գիտելիքները 1-ից 50-ը:"}
          </p>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">
                {lang === "ru" ? "Правильно" : "Ճիշտ պատասխաններ"}
              </span>
              <span className="text-2xl font-black text-white">{warmupScore} / 20</span>
            </div>
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">
                {t.mistakesCount}
              </span>
              <span className="text-2xl font-black text-white">{warmupMistakes.length}</span>
            </div>
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">
                {t.successRate}
              </span>
              <span className="text-2xl font-black text-white">{rate}%</span>
            </div>
          </div>

          {warmupMistakes.length > 0 && (
            <div className="bg-zinc-950/80 p-4 border border-white/5 rounded-2xl mb-6 text-left">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" />
                <span>{t.toRepeat}:</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs max-h-48 overflow-y-auto max-h-48">
                {warmupMistakes.map((m, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-zinc-900/60 p-2.5 rounded border border-white/5 font-mono">
                    <span className="text-zinc-400 font-bold">{m.number}</span>
                    <button
                      onClick={() => speak(m.spanish)}
                      className="text-[11px] text-pink-400 hover:text-pink-300 font-bold cursor-pointer"
                    >
                      {m.spanish} 🔊
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                setWarmupStep(1);
                setWarmupScore(0);
                setWarmupMistakes([]);
                generateWarmupTask1();
              }}
              className="flex-1 py-3.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-xl border border-white/5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t.restart}</span>
            </button>
            <button
              onClick={() => setMode("menu")}
              className="flex-1 py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.backMenu}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    if (!warmupTaskData) return null;

    return (
      <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/5">
          <div>
            <span className="text-xs font-mono font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20 mr-2">
              {lang === "ru" ? "РАЗМИНКА 1–50" : "ՏԱՔԱՑՈՒՄ 1–50"}
            </span>
            <span className="text-xs font-mono font-bold text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded border border-pink-500/20">
              {lang === "ru" ? "Вопрос" : "Հարց"} {warmupStep} / 20
            </span>
          </div>
          <button
            onClick={() => setMode("menu")}
            className="text-xs text-zinc-400 hover:text-white font-bold cursor-pointer"
          >
            {t.backMenu}
          </button>
        </div>

        {/* Task description */}
        <div className="text-center mb-6">
          <h3 className="text-lg font-bold text-white mb-1">
            {lang === "ru" ? "Какое число крутится на виниле?" : "Ի՞նչ թիվ է պտտվում սկավառակի վրա:"}
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-md mx-auto">
            {lang === "ru"
              ? "Посмотри на число в центре виниловой пластинки выше и выбери правильный перевод на испанский."
              : "Նայիր վերևում գտնվող սկավառակի կենտրոնում գրված թվին և ընտրիր ճիշտ իսպաներեն թարգմանությունը:"}
          </p>
        </div>

        {/* Close-up Container */}
        <div className="flex flex-col items-center justify-center py-6 mb-6 bg-zinc-950/80 border border-white/5 rounded-2xl">
          <div className="text-6xl font-display font-black text-purple-400 text-glow animate-pulse-slow">
            {warmupTaskData.number}
          </div>
          <button
            onClick={() => speak(warmupTaskData.spanish)}
            className="mt-3 text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-white/5 rounded-xl cursor-pointer"
          >
            <span>🔊 {lang === "ru" ? "Послушать произношение" : "Լսել արտասանությունը"}</span>
          </button>
        </div>

        {/* 4 Choices Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {warmupTaskData.options && warmupTaskData.options.map((opt: string) => {
            const isSelected = warmupUserAnswer === opt;
            const isCorrect = opt === warmupTaskData.spanish;
            let btnStyle = "bg-zinc-900/80 hover:bg-purple-950/20 border-white/5 text-white";

            if (warmupAnswerStatus !== "idle") {
              if (isCorrect) btnStyle = "bg-green-500/15 border-green-500 text-green-400";
              else if (isSelected) btnStyle = "bg-red-500/15 border-red-500 text-red-400";
              else btnStyle = "bg-zinc-950/40 border-white/5 text-zinc-600 opacity-40 cursor-not-allowed";
            }

            return (
              <button
                key={opt}
                disabled={warmupAnswerStatus !== "idle"}
                onClick={() => {
                  if (warmupAnswerStatus !== "idle") return;
                  const isRight = opt === warmupTaskData.spanish;
                  setWarmupUserAnswer(opt);
                  if (isRight) {
                    setWarmupAnswerStatus("correct");
                    const newScore = warmupScore + 1;
                    setWarmupScore(newScore);
                    triggerCorrectSfx();
                    
                    // Unlock more instruments dynamically
                    const count = Math.min(8, Math.floor(newScore / 2));
                    const unlockedIds = INSTRUMENTS_STORE.slice(0, count).map((i) => i.id);
                    setUnlockedInstruments(unlockedIds);
                  } else {
                    setWarmupAnswerStatus("wrong");
                    triggerWrongSfx();
                    setWarmupMistakes((prev) => {
                      if (prev.some((m) => m.number === warmupTaskData.number)) return prev;
                      return [...prev, { number: warmupTaskData.number, spanish: warmupTaskData.spanish }];
                    });
                  }
                }}
                className={`py-4 px-4 rounded-xl border text-xs font-mono font-bold transition-all text-left flex justify-between items-center cursor-pointer ${btnStyle}`}
              >
                <span>{opt}</span>
                {warmupAnswerStatus !== "idle" && isCorrect && <Check className="w-4 h-4 text-green-400" />}
                {warmupAnswerStatus !== "idle" && isSelected && !isCorrect && <X className="w-4 h-4 text-red-400" />}
              </button>
            );
          })}
        </div>

        {/* Explanation Area */}
        {warmupAnswerStatus !== "idle" && (
          <div className="p-4 bg-zinc-950/95 border border-white/5 rounded-2xl mb-6">
            <p className="text-xs text-zinc-400 flex items-center gap-1.5 mb-2 font-bold uppercase tracking-wider">
              <span>{warmupAnswerStatus === "correct" ? t.correct : t.wrong}</span>
            </p>
            <div className="text-sm font-bold flex justify-between items-center mb-2">
              <span className="text-pink-400 font-mono text-base">
                {warmupTaskData.number} = {warmupTaskData.spanish}
              </span>
              <button
                onClick={() => speak(warmupTaskData.spanish)}
                className="text-xs text-pink-400 hover:text-pink-300 flex items-center gap-1 px-3 py-1 bg-pink-500/5 hover:bg-pink-500/10 rounded-lg border border-pink-500/10 cursor-pointer"
              >
                🔊 {lang === "ru" ? "Слушать" : "Լսել"}
              </button>
            </div>
            {warmupAnswerStatus === "wrong" && (
              <div className="text-xs text-amber-400 border-t border-white/5 pt-2 mt-2 font-sans">
                <strong>{lang === "ru" ? "Подсказка:" : "Հուշում՝"} </strong>
                <span>{getSpellingBreakdown(warmupTaskData.number) || `${warmupTaskData.number} = ${warmupTaskData.spanish}`}</span>
              </div>
            )}
          </div>
        )}

        {/* Next Question / Finish Button */}
        {warmupAnswerStatus !== "idle" && (
          <button
            onClick={() => {
              if (warmupStep < 20) {
                const nextStep = warmupStep + 1;
                setWarmupStep(nextStep);
                generateWarmupTask1();
              } else {
                setWarmupStep(21);
              }
            }}
            className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer animate-pulse-glow"
          >
            <span>{warmupStep < 20 ? t.next : (lang === "ru" ? "Завершить разминку" : "Ավարտել")}</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    );
  };

  const renderWarmupLegacy = () => {
    // Warmup task 1: Choice (1-50)
    if (warmupStep === 1) {
      if (!warmupTaskData) return null;
      return (
        <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl relative z-10">
          <div className="flex justify-between items-center mb-6 pb-3 border-b border-white/5">
            <span className="text-xs font-mono font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20">
              {t.warmupTitle} (1/4)
            </span>
            <button
              onClick={() => setMode("menu")}
              className="text-xs font-bold text-zinc-400 hover:text-white"
            >
              {t.backMenu}
            </button>
          </div>

          <h3 className="text-lg font-display font-black uppercase tracking-tight text-white mb-2">{t.task1Title}</h3>
          <p className="text-zinc-400 text-xs mb-6">
            {lang === "ru" ? "Укажи испанский перевод для цифры ниже." : "Նշիր ստորև նշված թվի իսպաներեն թարգմանությունը:"}
          </p>

          <div className="flex flex-col items-center justify-center py-6 mb-6 bg-zinc-950/80 rounded-2xl border border-white/5">
            <span className="text-6xl font-display font-black text-white tracking-tighter text-glow animate-pulse-slow">
              {warmupTaskData.number}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {warmupTaskData.options.map((opt: string) => {
              const isSelected = warmupUserAnswer === opt;
              const isCorrect = opt === warmupTaskData.spanish;
              let btnStyle = "bg-zinc-900/80 hover:bg-zinc-800 border-white/5 hover:border-white/10 text-white";

              if (warmupAnswerStatus !== "idle") {
                if (isCorrect) btnStyle = "bg-green-500/15 border-green-500 text-green-400";
                else if (isSelected) btnStyle = "bg-red-500/15 border-red-500 text-red-400";
                else btnStyle = "bg-zinc-950/40 border-white/5 text-zinc-600 cursor-not-allowed";
              }

              return (
                <button
                  key={opt}
                  disabled={warmupAnswerStatus !== "idle"}
                  onClick={() => checkWarmupAnswer(opt)}
                  className={`py-3.5 px-4 rounded-xl border font-bold text-sm transition-all flex items-center justify-between cursor-pointer ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {warmupAnswerStatus !== "idle" && isCorrect && <Check className="w-4 h-4 text-green-400" />}
                  {warmupAnswerStatus !== "idle" && isSelected && !isCorrect && <X className="w-4 h-4 text-red-400" />}
                </button>
              );
            })}
          </div>

          {warmupAnswerStatus !== "idle" && (
            <div className="p-4 bg-zinc-950/80 border border-white/5 rounded-2xl mb-6">
              <p className="text-xs text-zinc-400 flex items-center gap-2 mb-1">
                <ThumbsUp className="w-4 h-4 text-purple-400" />
                <span>{warmupAnswerStatus === "correct" ? t.correct : t.wrong}</span>
              </p>
              <div className="flex justify-between items-center text-sm font-bold">
                <span className="text-white">{warmupTaskData.spanish} = {warmupTaskData.translation}</span>
                <button
                  onClick={() => speak(warmupTaskData.spanish)}
                  className="text-xs text-pink-400 hover:text-pink-300 flex items-center gap-1 px-3 py-1 bg-pink-500/5 hover:bg-pink-500/10 rounded-lg border border-pink-500/10 cursor-pointer"
                >
                  🔊 {lang === "ru" ? "Слушать" : "Լսել"}
                </button>
              </div>
            </div>
          )}

          {warmupAnswerStatus !== "idle" && (
            <button
              onClick={() => {
                setWarmupStep(2);
                generateWarmupTask2();
              }}
              className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.next}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      );
    }

    // Warmup task 2: Write (1-50)
    if (warmupStep === 2) {
      if (!warmupTaskData) return null;
      return (
        <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl relative z-10">
          <div className="flex justify-between items-center mb-6 pb-3 border-b border-white/5">
            <span className="text-xs font-mono font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20">
              {t.warmupTitle} (2/4)
            </span>
            <button
              onClick={() => setMode("menu")}
              className="text-xs font-bold text-zinc-400 hover:text-white"
            >
              {t.backMenu}
            </button>
          </div>

          <h3 className="text-lg font-display font-black uppercase tracking-tight text-white mb-2">{t.task2Title}</h3>
          <p className="text-zinc-400 text-xs mb-6">
            {lang === "ru"
              ? "Напиши число буквами на испанском языке. Соблюдай правила и ударения!"
              : "Գրիր թիվը իսպաներեն տառերով: Պահպանիր կանոնները և շեշտադրումները:"}
          </p>

          <div className="flex flex-col items-center justify-center py-6 mb-6 bg-zinc-950/80 rounded-2xl border border-white/5">
            <span className="text-5xl font-display font-black text-white tracking-tighter">
              {warmupTaskData.number}
            </span>
            <span className="text-xs text-zinc-500 mt-2 font-mono uppercase">
              ({warmupTaskData.translation})
            </span>
          </div>

          <div className="mb-4">
            <input
              type="text"
              disabled={warmupAnswerStatus !== "idle"}
              value={warmupUserAnswer}
              onChange={(e) => setWarmupUserAnswer(e.target.value)}
              placeholder="E.g. veintitrés"
              className="w-full p-4 bg-zinc-950 border-2 border-white/5 rounded-xl text-center text-lg font-mono text-white focus:outline-none focus:border-purple-500 placeholder-zinc-850 uppercase"
            />
          </div>

          {/* Accent helpers */}
          <div className="flex justify-center gap-1.5 mb-6">
            {["á", "é", "í", "ó", "ú", "ñ"].map((char) => (
              <button
                key={char}
                disabled={warmupAnswerStatus !== "idle"}
                onClick={() => setWarmupUserAnswer((prev) => prev + char)}
                className="w-8 h-8 flex items-center justify-center bg-zinc-800 hover:bg-zinc-750 border border-white/5 rounded-lg text-xs font-mono font-bold text-white cursor-pointer"
              >
                {char}
              </button>
            ))}
          </div>

          {warmupAnswerStatus === "idle" && (
            <button
              onClick={() => checkWarmupAnswer(warmupUserAnswer)}
              className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg cursor-pointer"
            >
              {t.submit}
            </button>
          )}

          {warmupAnswerStatus !== "idle" && (
            <div className="p-4 bg-zinc-950/80 border border-white/5 rounded-2xl mb-6">
              <p className="text-xs text-zinc-400 flex items-center gap-2 mb-2">
                <ThumbsUp className="w-4 h-4 text-purple-400" />
                <span>{warmupAnswerStatus === "correct" ? t.correct : t.wrong}</span>
              </p>
              <div className="text-sm font-bold mb-2">
                <span className="text-zinc-500">{t.correctAnswerIs} </span>
                <span className="text-pink-400 font-mono text-lg">{warmupTaskData.spanish}</span>
              </div>
              {warmupAnswerStatus === "wrong" && (
                <div className="text-xs text-amber-400 border-t border-white/5 pt-2 mt-2">
                  <strong>{lang === "ru" ? "Подсказка:" : "Հուշում՝"} </strong>
                  <span>{getSpellingBreakdown(warmupTaskData.number) || `${warmupTaskData.number} = ${warmupTaskData.spanish}`}</span>
                </div>
              )}
            </div>
          )}

          {warmupAnswerStatus !== "idle" && (
            <button
              onClick={() => {
                setWarmupStep(3);
                generateWarmupTask3();
              }}
              className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.next}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      );
    }

    // Warmup task 3: Hear and Choose (1-50)
    if (warmupStep === 3) {
      if (!warmupTaskData) return null;
      return (
        <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl relative z-10">
          <div className="flex justify-between items-center mb-6 pb-3 border-b border-white/5">
            <span className="text-xs font-mono font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20">
              {t.warmupTitle} (3/4)
            </span>
            <button
              onClick={() => setMode("menu")}
              className="text-xs font-bold text-zinc-400 hover:text-white"
            >
              {t.backMenu}
            </button>
          </div>

          <h3 className="text-lg font-display font-black uppercase tracking-tight text-white mb-2">{t.task3Title}</h3>
          <p className="text-zinc-400 text-xs mb-6">
            {lang === "ru"
              ? "Прослушай произношение числа диджеем и выбери верную цифру!"
              : "Լսիր դիջեյի արտասանությունը և ընտրիր ճիշտ թիվը:"}
          </p>

          <div className="flex flex-col items-center justify-center py-8 mb-6 bg-zinc-950/80 rounded-2xl border border-white/5">
            <button
              onClick={() => speak(warmupTaskData.spanish)}
              className="w-16 h-16 flex items-center justify-center bg-pink-500 hover:bg-pink-400 text-white rounded-full shadow-lg hover:shadow-pink-500/20 active:scale-95 transition-all mb-3 cursor-pointer"
            >
              <Volume2 className="w-8 h-8" />
            </button>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest font-bold">
              {t.repeatAudio}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {warmupTaskData.options.map((opt: number) => {
              const isSelected = parseInt(warmupUserAnswer, 10) === opt;
              const isCorrect = opt === warmupTaskData.number;
              let btnStyle = "bg-zinc-900/80 hover:bg-zinc-800 border-white/5 hover:border-white/10 text-white";

              if (warmupAnswerStatus !== "idle") {
                if (isCorrect) btnStyle = "bg-green-500/15 border-green-500 text-green-400";
                else if (isSelected) btnStyle = "bg-red-500/15 border-red-500 text-red-400";
                else btnStyle = "bg-zinc-950/40 border-white/5 text-zinc-600 cursor-not-allowed";
              }

              return (
                <button
                  key={opt}
                  disabled={warmupAnswerStatus !== "idle"}
                  onClick={() => {
                    setWarmupUserAnswer(String(opt));
                    const isRight = opt === warmupTaskData.number;
                    if (isRight) {
                      setWarmupAnswerStatus("correct");
                      setWarmupScore((prev) => prev + 1);
                      triggerCorrectSfx();
                    } else {
                      setWarmupAnswerStatus("wrong");
                      triggerWrongSfx();
                      setWarmupMistakes((prev) => {
                        if (prev.some((m) => m.number === warmupTaskData.number)) return prev;
                        return [...prev, { number: warmupTaskData.number, spanish: warmupTaskData.spanish }];
                      });
                    }
                  }}
                  className={`py-4 rounded-xl border text-xl font-mono font-bold transition-all cursor-pointer ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {warmupAnswerStatus !== "idle" && (
            <div className="p-4 bg-zinc-950/80 border border-white/5 rounded-2xl mb-6">
              <p className="text-xs text-zinc-400 mb-1">{warmupAnswerStatus === "correct" ? t.correct : t.wrong}</p>
              <p className="text-sm font-bold">
                <span className="text-pink-400 font-mono text-lg">{warmupTaskData.spanish}</span> = <span className="text-white">{warmupTaskData.number}</span>
              </p>
            </div>
          )}

          {warmupAnswerStatus !== "idle" && (
            <button
              onClick={() => {
                setWarmupStep(4);
              }}
              className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.next}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      );
    }

    // Warmup task 4: Blitz Intro & Active Play
    if (warmupStep === 4) {
      if (!blitzActive && blitzTimeLeft === 60 && blitzHistory.length === 0) {
        // Blitz intro screen
        return (
          <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center shadow-2xl relative z-10">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-pink-500/10 border border-pink-500/20 rounded-full">
                <Clock className="w-12 h-12 text-pink-400" />
              </div>
            </div>
            <h3 className="text-2xl font-display font-black uppercase tracking-tight text-white mb-2">{t.task4Title}</h3>
            <p className="text-zinc-400 text-sm max-w-md mx-auto mb-8 leading-relaxed">
              {t.blitzDesc}
            </p>

            <button
              onClick={startBlitz}
              className="px-8 py-4 bg-pink-500 hover:bg-pink-400 text-white font-bold text-lg rounded-2xl shadow-lg shadow-pink-500/25 active:scale-95 transition-all cursor-pointer"
            >
              🚀 {t.blitzStart}
            </button>
          </div>
        );
      }

      // Active Blitz mode
      if (blitzActive) {
        if (!warmupTaskData) return null;
        return (
          <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl relative z-10">
            <div className="flex justify-between items-center mb-6 pb-3 border-b border-white/5">
              <span className="text-sm font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-pink-500 animate-pulse" />
                <span>{t.blitzTime}: <strong className="font-mono text-pink-400 text-lg">{blitzTimeLeft}s</strong></span>
              </span>
              <span className="text-xs font-mono font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20">
                {t.score}: <strong className="text-white text-sm">{warmupScore}</strong>
              </span>
            </div>

            <div className="flex flex-col items-center justify-center py-6 mb-6 bg-zinc-950/80 rounded-2xl border border-white/5">
              <span className="text-6xl font-display font-black text-white tracking-tighter text-glow mb-1">
                {warmupTaskData.number}
              </span>
              <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest font-bold">
                ({warmupTaskData.translation})
              </span>
            </div>

            {warmupTaskData.isChoice ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {warmupTaskData.options.map((opt: string) => (
                  <button
                    key={opt}
                    onClick={() => handleBlitzAnswer(opt)}
                    className="py-3 px-4 bg-zinc-900/80 hover:bg-purple-950/20 hover:border-purple-500 text-white font-bold border border-white/5 rounded-xl transition-all text-sm flex justify-between items-center cursor-pointer"
                  >
                    <span>{opt}</span>
                    <ChevronRight className="w-4 h-4 text-purple-500" />
                  </button>
                ))}
              </div>
            ) : (
              <div>
                <input
                  type="text"
                  autoFocus
                  value={warmupUserAnswer}
                  onChange={(e) => setWarmupUserAnswer(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleBlitzAnswer(warmupUserAnswer);
                    }
                  }}
                  placeholder="Type Spanish text..."
                  className="w-full p-4 bg-zinc-950 border-2 border-white/5 rounded-xl text-center text-lg font-mono text-white focus:outline-none focus:border-purple-500 placeholder-zinc-800 uppercase mb-3"
                />
                <button
                  onClick={() => handleBlitzAnswer(warmupUserAnswer)}
                  className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all cursor-pointer"
                >
                  {t.submit}
                </button>
              </div>
            )}
          </div>
        );
      }

      // Blitz Completed screen (Summary)
      const correctCount = blitzHistory.filter((h) => h.isCorrect).length;
      const totalCount = blitzHistory.length;
      const rate = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

      return (
        <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl text-center relative z-10">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-full">
              <Award className="w-12 h-12 text-green-400" />
            </div>
          </div>
          <h3 className="text-2xl font-display font-black uppercase tracking-tight text-white mb-1">{t.blitzEnd}</h3>
          <p className="text-xs text-zinc-400 mb-6">{t.blitzIntro}</p>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">{t.score}</span>
              <span className="text-2xl font-black text-white">{correctCount}</span>
            </div>
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">{t.mistakesCount}</span>
              <span className="text-2xl font-black text-white">{totalCount - correctCount}</span>
            </div>
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">{t.successRate}</span>
              <span className="text-2xl font-black text-white">{rate}%</span>
            </div>
          </div>

          {warmupMistakes.length > 0 && (
            <div className="bg-zinc-950/80 p-4 border border-white/5 rounded-2xl mb-6 text-left">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" />
                <span>{t.toRepeat}:</span>
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {warmupMistakes.slice(0, 10).map((m) => (
                  <div key={m.number} className="flex justify-between items-center bg-zinc-900/60 p-2.5 rounded border border-white/5 font-mono">
                    <span className="text-zinc-400 font-bold">{m.number}</span>
                    <button
                      onClick={() => speak(m.spanish)}
                      className="text-[11px] text-pink-400 hover:text-pink-300 font-bold cursor-pointer"
                    >
                      {m.spanish} 🔊
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                setWarmupStep(1);
                setWarmupScore(0);
                setWarmupMistakes([]);
                generateWarmupTask1();
              }}
              className="flex-1 py-3.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-xl border border-white/5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t.restart}</span>
            </button>
            <button
              onClick={() => {
                setMode("game");
                setGameLevel(1);
                setGameLives(3);
                setGameScore(0);
                setGameTaskType(1);
                setLevelMistakes([]);
                setShowLevelSummary(false);
                setShowGameOver(false);
                djSynth.setIntensity(1);
              }}
              className="flex-1 py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.enterMainGame}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }
    return null;
  };

  // 6. MAIN GAME MODE RENDERER
  const renderDJGame = () => {
    // Game Over View
    if (showGameOver) {
      return (
        <div className="w-full max-w-lg mx-auto bg-zinc-900/40 backdrop-blur-md border border-red-500/20 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden z-10">
          <div className="absolute top-0 inset-x-0 h-1 bg-red-500"></div>
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-full animate-bounce">
              <X className="w-12 h-12 text-red-500" />
            </div>
          </div>
          <h3 className="text-2xl font-display font-black uppercase tracking-tight text-white mb-2">{t.gameOver}</h3>
          <p className="text-zinc-400 text-xs mb-6">
            {lang === "ru" ? "Но диджеи никогда не сдаются! Попробуй начать уровень заново и собрать пульт заново." : "Բայց դիջեյները երբեք չեն հանձնվում: Փորձիր նորից սկսել մակարդակը:"}
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => setMode("menu")}
              className="flex-1 py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-xl border border-white/5 transition-all cursor-pointer text-sm"
            >
              {t.backMenu}
            </button>
            <button
              onClick={() => {
                setGameLives(3);
                setShowGameOver(false);
                setGameTaskType(1);
                generateDJTask();
              }}
              className="flex-1 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg cursor-pointer text-sm"
            >
              {t.tryAgain}
            </button>
          </div>
        </div>
      );
    }

    // Level Completed View
    if (showLevelSummary) {
      const correctCount = 9 - levelMistakes.length;
      const rate = Math.max(0, Math.round((correctCount / 9) * 100));

      return (
        <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl text-center relative z-10">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-full">
              <Award className="w-12 h-12 text-green-400" />
            </div>
          </div>
          <h3 className="text-2xl font-display font-black uppercase tracking-tight text-white mb-2">{t.levelUp}</h3>
          <p className="text-xs text-zinc-400 mb-6">
            {lang === "ru" ? "Твой диджейский сет звучит потрясающе! Вот твои результаты за Уровень " : "Քո դիջեյական սեթը հրաշալի է հնչում: Ահա քո արդյունքները Մակարդակ՝ "}{gameLevel}
          </p>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">{t.score}</span>
              <span className="text-2xl font-black text-white">{gameScore}</span>
            </div>
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">{t.mistakesCount}</span>
              <span className="text-2xl font-black text-white">{levelMistakes.length}</span>
            </div>
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">{t.successRate}</span>
              <span className="text-2xl font-black text-white">{rate}%</span>
            </div>
          </div>

          {levelMistakes.length > 0 ? (
            <div className="bg-zinc-950/80 p-4 border border-white/5 rounded-2xl mb-6 text-left">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                ⚠️ {t.toRepeat}:
              </h4>
              <div className="space-y-2 text-xs">
                {levelMistakes.map((m, idx) => (
                  <div key={idx} className="bg-zinc-900/60 p-2.5 rounded border border-white/5">
                    <div className="flex justify-between items-center font-mono">
                      <span className="text-purple-400 font-bold">{m.number}</span>
                      <button
                        onClick={() => speak(m.spanish)}
                        className="text-pink-400 hover:text-pink-300 font-bold cursor-pointer"
                      >
                        {m.spanish} 🔊
                      </button>
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-1 leading-relaxed">{m.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-green-500/5 p-4 border border-green-500/20 rounded-2xl mb-6">
              <p className="text-xs text-green-400 font-bold">
                🌟 Perfect Set! 0 mistakes! {lang === "ru" ? "Ты абсолютно готов к следующему уровню!" : "Դու լիովին պատրաստ ես հաջորդ մակարդակին:"}
              </p>
            </div>
          )}

          <button
            onClick={advanceDJLevel}
            className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{t.continue}</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      );
    }

    if (!gameTaskData) return null;

    return (
      <div className="w-full max-w-3xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl relative z-10">
        {/* Game Title Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6 pb-4 border-b border-white/5">
          <div>
            <span className="text-xs font-mono font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20 mr-2">
              {t.level} {gameLevel} / 6
            </span>
            <span className="text-xs font-mono font-bold text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded border border-pink-500/20">
              Set {gameTaskType} / 9
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <button
              onClick={() => {
                setGameLives(3);
                setLevelMistakes([]);
                setGameTaskType(1);
              }}
              className="text-xs text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer font-bold"
              title={t.restart}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.restart}</span>
            </button>
            <button
              onClick={() => setMode("menu")}
              className="text-xs text-zinc-400 hover:text-white font-bold"
            >
              {t.backMenu}
            </button>
          </div>
        </div>

        {/* --- GAME 1: ASSEMBLE SPANISH NUMBER --- */}
        {gameTaskType === 1 && (
          <div>
            <h3 className="text-sm font-display font-black uppercase tracking-tight text-white mb-1 flex items-center gap-2">
              <span className="w-6 h-6 bg-purple-500/10 text-purple-400 rounded-lg flex items-center justify-center text-xs font-mono border border-purple-500/10">1</span>
              <span>{t.game1Title}</span>
            </h3>
            <p className="text-zinc-400 text-xs mb-4">{t.game1Desc}</p>

            {/* Target Value display */}
            <div className="flex flex-col items-center justify-center py-5 mb-5 bg-zinc-950/80 rounded-2xl border border-white/5">
              <span className="text-5xl font-display font-black text-white text-glow">
                {gameTaskData.number}
              </span>
              <span className="text-xs text-zinc-500 mt-1 font-mono uppercase">
                ({gameTaskData.translation})
              </span>
            </div>

            {/* Current Assembled output */}
            <div className="min-h-12 p-3 bg-zinc-950 border border-white/5 rounded-xl mb-4 text-center flex flex-wrap gap-2 justify-center items-center">
              {assembledWords.length === 0 ? (
                <span className="text-xs text-zinc-650 font-mono italic">
                  {lang === "ru" ? "[ Кликай на блоки слов ниже по порядку ]" : "[ Կտտացրու ներքևի բառերի բլոկներին ըստ կարգի ]"}
                </span>
              ) : (
                assembledWords.map((word, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono font-bold rounded-lg animate-float"
                  >
                    {word}
                  </span>
                ))
              )}
            </div>

            {/* Blocks Selector */}
            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {scrambledBlocks.map((blk) => (
                <button
                  key={blk.id}
                  disabled={blk.isSelected || gameAnswerStatus !== "idle"}
                  onClick={() => {
                    setAssembledWords((prev) => [...prev, blk.word]);
                    setScrambledBlocks((prev) =>
                      prev.map((item) => (item.id === blk.id ? { ...item, isSelected: true } : item))
                    );
                    triggerCorrectSfx();
                  }}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-mono font-bold transition-all cursor-pointer ${
                    blk.isSelected
                      ? "bg-zinc-950/30 border-white/5 text-zinc-700 opacity-40 cursor-not-allowed"
                      : "bg-zinc-800 hover:bg-zinc-750 border-white/5 hover:border-white/10 text-white"
                  }`}
                >
                  {blk.word}
                </button>
              ))}
            </div>

            {/* Controls */}
            {gameAnswerStatus === "idle" && (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setAssembledWords([]);
                    setScrambledBlocks((prev) => prev.map((b) => ({ ...b, isSelected: false })));
                  }}
                  className="px-4 py-3 bg-zinc-800 hover:bg-zinc-750 border border-white/5 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
                >
                  {lang === "ru" ? "Сбросить" : "Ջնջել"}
                </button>
                <button
                  onClick={() => submitDJAnswer(assembledWords.join(" "))}
                  className="flex-1 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs transition-all shadow-lg cursor-pointer"
                >
                  {t.submit}
                </button>
              </div>
            )}
          </div>
        )}

        {/* --- GAME 2: MUSIC MIXER CHOICES --- */}
        {gameTaskType === 2 && (
          <div>
            <h3 className="text-sm font-display font-black uppercase tracking-tight text-white mb-1 flex items-center gap-2">
              <span className="w-6 h-6 bg-purple-500/10 text-purple-400 rounded-lg flex items-center justify-center text-xs font-mono border border-purple-500/10">2</span>
              <span>{t.game2Title}</span>
            </h3>
            <p className="text-zinc-400 text-xs mb-4">{t.game2Desc}</p>

            <div className="flex flex-col items-center justify-center py-5 mb-5 bg-zinc-950/80 rounded-2xl border border-white/5">
              <span className="text-5xl font-display font-black text-white text-glow">
                {gameTaskData.number}
              </span>
              <span className="text-xs text-zinc-500 mt-1 font-mono uppercase">
                ({gameTaskData.translation})
              </span>
            </div>

            {/* Options styled like DJ Mixer sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {gameTaskData.options.map((opt: string) => {
                const isSelected = gameUserAnswer === opt;
                const isCorrect = opt === gameTaskData.spanish;
                let sliderStyle = "bg-zinc-900/80 border-white/5 text-white hover:border-white/10";

                if (gameAnswerStatus !== "idle") {
                  if (isCorrect) sliderStyle = "bg-green-500/15 border-green-500 text-green-400";
                  else if (isSelected) sliderStyle = "bg-red-500/15 border-red-500 text-red-400";
                  else sliderStyle = "bg-zinc-950/40 border-white/5 text-zinc-600 opacity-40";
                }

                return (
                  <button
                    key={opt}
                    disabled={gameAnswerStatus !== "idle"}
                    onClick={() => submitDJAnswer(opt)}
                    className={`p-4 rounded-2xl border font-bold text-xs tracking-wide transition-all flex flex-col justify-between items-start gap-3 text-left cursor-pointer ${sliderStyle}`}
                  >
                    <div className="w-full flex justify-between items-center">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">MIX TRACK</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping"></div>
                    </div>
                    <span className="font-mono text-sm font-black">{opt}</span>
                    <div className="w-full bg-zinc-950 h-1.5 rounded-full relative overflow-hidden">
                      <div className={`h-full bg-purple-500 rounded-full ${isCorrect && gameAnswerStatus !== "idle" ? "bg-green-400" : ""}`} style={{ width: isCorrect && gameAnswerStatus !== "idle" ? "100%" : "35%" }}></div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* --- GAME 3: CORRECT DJ MISTAKE --- */}
        {gameTaskType === 3 && (
          <div>
            <h3 className="text-sm font-display font-black uppercase tracking-tight text-white mb-1 flex items-center gap-2">
              <span className="w-6 h-6 bg-purple-500/10 text-purple-400 rounded-lg flex items-center justify-center text-xs font-mono border border-purple-500/10">3</span>
              <span>{t.game3Title}</span>
            </h3>
            <p className="text-zinc-400 text-xs mb-4">{t.game3Desc}</p>

            <div className="flex flex-col items-center justify-center p-6 mb-5 bg-red-500/5 border border-red-500/20 rounded-2xl">
              <span className="text-3xl font-display font-black text-red-400 mb-1">
                {gameTaskData.number}
              </span>
              <span className="text-lg font-mono text-zinc-300 tracking-tight line-through">
                {gameTaskData.wrongSpanish} ❌
              </span>
            </div>

            <div className="mb-4">
              <input
                type="text"
                disabled={gameAnswerStatus !== "idle"}
                value={gameUserAnswer || ""}
                onChange={(e) => setGameUserAnswer(e.target.value)}
                placeholder="Write corrected Spanish version..."
                className="w-full p-4 bg-zinc-950 border-2 border-white/5 rounded-xl text-center text-lg font-mono text-white focus:outline-none focus:border-purple-500 placeholder-zinc-800 uppercase"
              />
            </div>

            {/* Accent helpers */}
            <div className="flex justify-center gap-1.5 mb-6">
              {["á", "é", "í", "ó", "ú", "ñ"].map((char) => (
                <button
                  key={char}
                  disabled={gameAnswerStatus !== "idle"}
                  onClick={() => setGameUserAnswer((prev: string) => (prev || "") + char)}
                  className="w-8 h-8 flex items-center justify-center bg-zinc-800 hover:bg-zinc-750 border border-white/5 rounded-lg text-xs font-mono font-bold text-white cursor-pointer"
                >
                  {char}
                </button>
              ))}
            </div>

            {gameAnswerStatus === "idle" && (
              <button
                onClick={() => submitDJAnswer(gameUserAnswer)}
                className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg cursor-pointer text-sm"
              >
                {t.game3Btn}
              </button>
            )}
          </div>
        )}

        {/* --- GAME 4: NUMBER BATTLE --- */}
        {gameTaskType === 4 && (
          <div>
            <h3 className="text-sm font-display font-black uppercase tracking-tight text-white mb-1 flex items-center gap-2">
              <span className="w-6 h-6 bg-purple-500/10 text-purple-400 rounded-lg flex items-center justify-center text-xs font-mono border border-purple-500/10">4</span>
              <span>{t.game4Title}</span>
            </h3>
            <p className="text-zinc-400 text-xs mb-4">{t.game4Desc}</p>

            <div className="flex flex-col items-center justify-center py-6 mb-5 bg-zinc-950/80 border border-white/5 rounded-2xl">
              <span className="text-2xl font-display font-black text-amber-400 text-center px-4 leading-relaxed">
                {gameTaskData.translation}
              </span>
              <span className="text-[9px] text-zinc-500 uppercase mt-2 block tracking-widest font-mono font-bold">
                BATTLE MODE ACTIVE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {gameTaskData.options.map((opt: string) => {
                const isSelected = gameUserAnswer === opt;
                const isCorrect = opt === gameTaskData.spanish;
                let btnStyle = "bg-zinc-900/80 hover:bg-purple-950/20 border-white/5 text-white";

                if (gameAnswerStatus !== "idle") {
                  if (isCorrect) btnStyle = "bg-green-500/15 border-green-500 text-green-400";
                  else if (isSelected) btnStyle = "bg-red-500/15 border-red-500 text-red-400";
                  else btnStyle = "bg-zinc-950/40 border-white/5 text-zinc-650 opacity-40 cursor-not-allowed";
                }

                return (
                  <button
                    key={opt}
                    disabled={gameAnswerStatus !== "idle"}
                    onClick={() => submitDJAnswer(opt)}
                    className={`py-3.5 px-4 rounded-xl border text-xs font-mono font-bold transition-all text-left flex justify-between items-center cursor-pointer ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {gameAnswerStatus !== "idle" && isCorrect && <Check className="w-4 h-4 text-green-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* --- GAME 5: WHAT NUMBER IS PLAYING --- */}
        {gameTaskType === 5 && (
          <div>
            <h3 className="text-sm font-display font-black uppercase tracking-tight text-white mb-1 flex items-center gap-2">
              <span className="w-6 h-6 bg-purple-500/10 text-purple-400 rounded-lg flex items-center justify-center text-xs font-mono border border-purple-500/10">5</span>
              <span>{t.game5Title}</span>
            </h3>
            <p className="text-zinc-400 text-xs mb-4">{t.game5Desc}</p>

            <div className="flex flex-col items-center justify-center py-6 mb-5 bg-zinc-950/80 border border-white/5 rounded-2xl">
              <button
                onClick={() => speak(gameTaskData.spanish)}
                className="w-16 h-16 bg-pink-500 hover:bg-pink-400 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-pink-500/20 active:scale-95 transition-all mb-3 cursor-pointer animate-pulse-slow"
              >
                <Volume2 className="w-8 h-8" />
              </button>
              <span className="text-[10px] text-zinc-500 uppercase font-mono tracking-widest font-bold">
                {t.repeatAudio}
              </span>
            </div>

            <div className="mb-6">
              <input
                type="number"
                disabled={gameAnswerStatus !== "idle"}
                value={gameUserAnswer || ""}
                onChange={(e) => setGameUserAnswer(e.target.value)}
                placeholder="E.g. 1986"
                className="w-full p-4 bg-zinc-950 border-2 border-white/5 rounded-xl text-center text-2xl font-mono text-white focus:outline-none focus:border-purple-500 placeholder-zinc-800"
              />
            </div>

            {gameAnswerStatus === "idle" && (
              <button
                onClick={() => submitDJAnswer(gameUserAnswer)}
                className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg cursor-pointer text-sm"
              >
                {t.submit}
              </button>
            )}
          </div>
        )}

        {/* --- GAME 6: MEMORY PAIRS --- */}
        {gameTaskType === 6 && (
          <div>
            <h3 className="text-sm font-display font-black uppercase tracking-tight text-white mb-1 flex items-center gap-2">
              <span className="w-6 h-6 bg-purple-500/10 text-purple-400 rounded-lg flex items-center justify-center text-xs font-mono border border-purple-500/10">6</span>
              <span>{t.game6Title}</span>
            </h3>
            <p className="text-zinc-400 text-xs mb-4">{t.game6Desc}</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {memoryCards.map((card, index) => {
                const showFace = card.isFlipped || card.isMatched;
                return (
                  <button
                    key={card.id}
                    disabled={showFace || gameAnswerStatus !== "idle"}
                    onClick={() => handleMemoryCardClick(index)}
                    className={`h-24 p-3 rounded-2xl border transition-all text-center flex items-center justify-center cursor-pointer ${
                      card.isMatched
                        ? "bg-green-500/10 border-green-500/60 text-green-400"
                        : showFace
                        ? "bg-zinc-950 border-purple-500 text-white font-mono font-bold"
                        : "bg-zinc-800 hover:bg-zinc-750 border-white/5 hover:border-white/10 text-zinc-500"
                    }`}
                  >
                    {showFace ? (
                      <span className={card.type === "digit" ? "text-2xl font-black font-display text-glow" : "text-xs font-bold leading-tight text-purple-400 font-mono"}>
                        {card.value}
                      </span>
                    ) : (
                      <div className="flex flex-col items-center">
                        <Music className="w-6 h-6 text-zinc-600 animate-pulse-slow" />
                        <span className="text-[9px] font-mono mt-1 tracking-widest text-zinc-650 font-bold">DJ BEAT</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* --- GAME 7: CONTINUE RHYTHM SEQUENCE --- */}
        {gameTaskType === 7 && (
          <div>
            <h3 className="text-sm font-display font-black uppercase tracking-tight text-white mb-1 flex items-center gap-2">
              <span className="w-6 h-6 bg-purple-500/10 text-purple-400 rounded-lg flex items-center justify-center text-xs font-mono border border-purple-500/10">7</span>
              <span>{t.game7Title}</span>
            </h3>
            <p className="text-zinc-400 text-xs mb-4">{t.game7Desc}</p>

            <div className="flex justify-center items-center gap-3 py-6 mb-6 bg-zinc-950/80 border border-white/5 rounded-2xl">
              {gameTaskData.displaySeq.map((seqVal: number, index: number) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="text-xl md:text-2xl font-mono font-black text-white">
                    {seqVal}
                  </span>
                  <span className="text-zinc-650 font-mono text-sm font-bold">,</span>
                </div>
              ))}
              <span className="text-2xl font-mono font-black text-pink-500 border-b-4 border-pink-500 animate-pulse px-2">
                ___
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {gameTaskData.options.map((opt: string) => {
                const isSelected = gameUserAnswer === opt;
                const isCorrect = opt === gameTaskData.correctSpanish;
                let btnStyle = "bg-zinc-900/80 hover:bg-purple-950/20 border-white/5 text-white";

                if (gameAnswerStatus !== "idle") {
                  if (isCorrect) btnStyle = "bg-green-500/15 border-green-500 text-green-400";
                  else if (isSelected) btnStyle = "bg-red-500/15 border-red-500 text-red-400";
                  else btnStyle = "bg-zinc-950/40 border-white/5 text-zinc-600 opacity-40 cursor-not-allowed";
                }

                return (
                  <button
                    key={opt}
                    disabled={gameAnswerStatus !== "idle"}
                    onClick={() => submitDJAnswer(opt)}
                    className={`py-3.5 px-4 rounded-xl border text-xs font-mono font-bold transition-all text-left flex justify-between items-center cursor-pointer ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {gameAnswerStatus !== "idle" && isCorrect && <Check className="w-4 h-4 text-green-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* --- GAME 8: CATCH FALLING VINYL --- */}
        {gameTaskType === 8 && (
          <div>
            <h3 className="text-sm font-display font-black uppercase tracking-tight text-white mb-1 flex items-center gap-2">
              <span className="w-6 h-6 bg-purple-500/10 text-purple-400 rounded-lg flex items-center justify-center text-xs font-mono border border-purple-500/10">8</span>
              <span>{t.game8Title}</span>
            </h3>
            <p className="text-zinc-400 text-xs mb-4">{t.game8Desc}</p>

            <div className="flex flex-col items-center justify-center py-4 mb-4 bg-zinc-950/80 border border-white/5 rounded-2xl text-center">
              <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest block mb-1 font-bold">Target value</span>
              <span className="text-2xl font-mono text-white px-4 font-black tracking-wide">
                {gameTaskData.correctSpanish}
              </span>
            </div>

            {/* Falling arena container */}
            <div className="relative w-full h-64 bg-zinc-950 rounded-2xl border border-white/5 overflow-hidden mb-6 flex justify-around p-4 shadow-inner">
              {fallingVinyls.map((vinyl) => {
                return (
                  <button
                    key={vinyl.id}
                    disabled={gameAnswerStatus !== "idle"}
                    onClick={() => handleVinylClick(vinyl.value)}
                    className="flex flex-col items-center gap-1 cursor-pointer group active:scale-95 transition-all self-center hover:scale-105"
                  >
                    <div className="w-14 h-14 rounded-full bg-purple-600 group-hover:bg-purple-500 border-4 border-zinc-900 flex items-center justify-center relative animate-spin-slow">
                      <div className="w-6 h-6 rounded-full bg-zinc-950 border-2 border-purple-400 flex items-center justify-center text-white font-bold text-[9px]">
                        💿
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-zinc-350 bg-zinc-900 px-2.5 py-0.5 rounded border border-white/5">
                      {vinyl.value}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* --- GAME 9: INSTRUMENT SHOP --- */}
        {gameTaskType === 9 && (
          <div>
            <h3 className="text-sm font-display font-black uppercase tracking-tight text-white mb-1 flex items-center gap-2">
              <span className="w-6 h-6 bg-purple-500/10 text-purple-400 rounded-lg flex items-center justify-center text-xs font-mono border border-purple-500/10">9</span>
              <span>{t.game9Title}</span>
            </h3>
            <p className="text-zinc-400 text-xs mb-4">{t.game9Desc}</p>

            {/* Price Box */}
            <div className="flex items-center gap-4 bg-zinc-950 p-5 rounded-2xl border border-white/5 mb-5">
              <span className="text-5xl shrink-0 p-3 bg-zinc-900 rounded-2xl border border-white/5 animate-float">
                {gameTaskData.instrument.icon}
              </span>
              <div>
                <h4 className="text-base font-black text-white font-display">
                  {lang === "ru" ? gameTaskData.instrument.nameRu : gameTaskData.instrument.nameAm}
                </h4>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider block font-bold">
                    {t.shopQuestion}
                  </span>
                  <span className="text-2xl font-mono font-black text-green-400">
                    {gameTaskData.price} €
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {gameTaskData.options.map((opt: string) => {
                const isSelected = gameUserAnswer === opt;
                const isCorrect = opt === gameTaskData.correctSpanish;
                let btnStyle = "bg-zinc-900/80 hover:bg-zinc-750 border-white/5 text-white";

                if (gameAnswerStatus !== "idle") {
                  if (isCorrect) btnStyle = "bg-green-500/15 border-green-500 text-green-400";
                  else if (isSelected) btnStyle = "bg-red-500/15 border-red-500 text-red-400";
                  else btnStyle = "bg-zinc-950/40 border-white/5 text-zinc-600 opacity-40 cursor-not-allowed";
                }

                return (
                  <button
                    key={opt}
                    disabled={gameAnswerStatus !== "idle"}
                    onClick={() => submitDJAnswer(opt)}
                    className={`py-3.5 px-4 rounded-xl border text-xs font-mono font-bold transition-all text-left flex justify-between items-center cursor-pointer ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {gameAnswerStatus !== "idle" && isCorrect && <Check className="w-4 h-4 text-green-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Dynamic Verification feedback panel */}
        {gameAnswerStatus !== "idle" && (
          <div className="p-4 bg-zinc-950/90 border border-white/5 rounded-2xl mb-6">
            <p className="text-xs text-zinc-400 flex items-center gap-1.5 mb-2 font-bold uppercase tracking-wider">
              <span>{gameAnswerStatus === "correct" ? t.correct : t.wrong}</span>
            </p>

            {/* Show dynamic price buy success in Game 9 */}
            {gameTaskType === 9 && gameAnswerStatus === "correct" && (
              <p className="text-xs text-green-400 mb-2 font-black">
                🎉 Unlocked! {lang === "ru" ? gameTaskData.instrument.nameRu : gameTaskData.instrument.nameAm} placed in your DJ setup!
              </p>
            )}

            <div className="text-sm font-bold">
              {gameExplanation ? (
                <p className="text-white leading-relaxed">{gameExplanation}</p>
              ) : (
                <div className="flex justify-between items-center">
                  <span className="text-pink-400 font-mono text-base">
                    {gameTaskData.spanish || gameTaskData.correctSpanish}
                  </span>
                  <button
                    onClick={() => speak(gameTaskData.spanish || gameTaskData.correctSpanish)}
                    className="text-xs text-pink-400 hover:text-pink-300 flex items-center gap-1 px-3 py-1 bg-pink-500/5 hover:bg-pink-500/10 rounded-lg border border-pink-500/10 cursor-pointer"
                  >
                    🔊 {lang === "ru" ? "Слушать" : "Լսել"}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Advance buttons */}
        {gameAnswerStatus !== "idle" && (
          <button
            onClick={() => {
              if (gameTaskType < 9) {
                setGameTaskType((prev) => prev + 1);
              } else {
                // Completed the level!
                setShowLevelSummary(true);
              }
            }}
            className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer animate-pulse-glow"
          >
            <span>{t.next}</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    );
  };

  // 5. VINYL QUIZ MODE RENDERER
  const renderVinylQuiz = () => {
    if (showVinylQuizSummary) {
      const rate = Math.round((vinylQuizScore / 20) * 100);

      return (
        <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl text-center relative z-10">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-full">
              <Award className="w-12 h-12 text-green-400" />
            </div>
          </div>
          <h3 className="text-2xl font-display font-black uppercase tracking-tight text-white mb-1">
            {lang === "ru" ? "Викторина завершена!" : "Վիկտորինան ավարտվեց:"}
          </h3>
          <p className="text-xs text-zinc-400 mb-6">
            {lang === "ru"
              ? "Отличный сет! Ты проверил свои знания испанских чисел."
              : "Հիանալի սեթ: Դու ստուգեցիր քո իսպաներեն թվերի գիտելիքները:"}
          </p>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">
                {lang === "ru" ? "Правильно" : "Ճիշտ պատասխաններ"}
              </span>
              <span className="text-2xl font-black text-white">{vinylQuizScore} / 20</span>
            </div>
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">
                {t.mistakesCount}
              </span>
              <span className="text-2xl font-black text-white">{vinylQuizMistakes.length}</span>
            </div>
            <div className="bg-zinc-950 p-4 rounded-xl border border-white/5">
              <span className="text-[9px] text-zinc-500 uppercase block font-bold tracking-wider">
                {t.successRate}
              </span>
              <span className="text-2xl font-black text-white">{rate}%</span>
            </div>
          </div>

          {vinylQuizMistakes.length > 0 && (
            <div className="bg-zinc-950/80 p-4 border border-white/5 rounded-2xl mb-6 text-left">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" />
                <span>{t.toRepeat}:</span>
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {vinylQuizMistakes.slice(0, 10).map((m) => (
                  <div key={m.number} className="flex justify-between items-center bg-zinc-900/60 p-2.5 rounded border border-white/5 font-mono">
                    <span className="text-zinc-400 font-bold">{m.number}</span>
                    <button
                      onClick={() => speak(m.spanish)}
                      className="text-[11px] text-pink-400 hover:text-pink-300 font-bold cursor-pointer"
                    >
                      {m.spanish} 🔊
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                setVinylQuizIndex(1);
                setVinylQuizScore(0);
                setVinylQuizMistakes([]);
                setShowVinylQuizSummary(false);
                generateVinylQuizQuestion(1);
              }}
              className="flex-1 py-3.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-xl border border-white/5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t.restart}</span>
            </button>
            <button
              onClick={() => setMode("menu")}
              className="flex-1 py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t.backMenu}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="w-full max-w-2xl mx-auto bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl relative z-10">
        {/* Quiz Header */}
        <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/5">
          <div>
            <span className="text-xs font-mono font-bold text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded border border-purple-500/20 mr-2">
              {lang === "ru" ? "ВИНИЛОВЫЙ КВИЗ" : "ՎԻՆԻԼԱՅԻՆ ՎԻԿՏՈՐԻՆԱ"}
            </span>
            <span className="text-xs font-mono font-bold text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded border border-pink-500/20">
              {lang === "ru" ? "Вопрос" : "Հարց"} {vinylQuizIndex} / 20
            </span>
          </div>
          <button
            onClick={() => setMode("menu")}
            className="text-xs text-zinc-400 hover:text-white font-bold"
          >
            {t.backMenu}
          </button>
        </div>

        {/* Instructions */}
        <div className="text-center mb-6">
          <h3 className="text-lg font-bold text-white mb-1">
            {lang === "ru" ? "Какое число крутится на виниле?" : "Ի՞նչ թիվ է պտտվում սկավառակի վրա:"}
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-md mx-auto">
            {lang === "ru"
              ? "Посмотри на число в центре виниловой пластинки выше и выбери правильный перевод на испанский."
              : "Նայիր վերևում գտնվող սկավառակի կենտրոնում գրված թվին և ընտրիր ճիշտ իսպաներեն թարգմանությունը:"}
          </p>
        </div>

        {/* Big Vinyl Target display in the quiz container as well (just in case they look down) */}
        <div className="flex flex-col items-center justify-center py-6 mb-6 bg-zinc-950/80 border border-white/5 rounded-2xl">
          <div className="text-6xl font-display font-black text-purple-400 text-glow animate-pulse-slow">
            {vinylQuizNumber}
          </div>
          <button
            onClick={() => speak(vinylQuizSpanish)}
            className="mt-3 text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 border border-white/5 rounded-xl cursor-pointer"
          >
            <span>🔊 {lang === "ru" ? "Послушать" : "Լսել"}</span>
          </button>
        </div>

        {/* 4 Choices Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {vinylQuizOptions.map((opt) => {
            const isSelected = vinylQuizUserAnswer === opt;
            const isCorrect = opt === vinylQuizSpanish;
            let btnStyle = "bg-zinc-900/80 hover:bg-purple-950/20 border-white/5 text-white";

            if (vinylQuizAnswerStatus !== "idle") {
              if (isCorrect) btnStyle = "bg-green-500/15 border-green-500 text-green-400";
              else if (isSelected) btnStyle = "bg-red-500/15 border-red-500 text-red-400";
              else btnStyle = "bg-zinc-950/40 border-white/5 text-zinc-600 opacity-40 cursor-not-allowed";
            }

            return (
              <button
                key={opt}
                disabled={vinylQuizAnswerStatus !== "idle"}
                onClick={() => checkVinylQuizAnswer(opt)}
                className={`py-4 px-4 rounded-xl border text-xs font-mono font-bold transition-all text-left flex justify-between items-center cursor-pointer ${btnStyle}`}
              >
                <span>{opt}</span>
                {vinylQuizAnswerStatus !== "idle" && isCorrect && <Check className="w-4 h-4 text-green-400" />}
              </button>
            );
          })}
        </div>

        {/* Feedback Area */}
        {vinylQuizAnswerStatus !== "idle" && (
          <div className="p-4 bg-zinc-950/95 border border-white/5 rounded-2xl mb-6">
            <p className="text-xs text-zinc-400 flex items-center gap-1.5 mb-2 font-bold uppercase tracking-wider">
              <span>{vinylQuizAnswerStatus === "correct" ? t.correct : t.wrong}</span>
            </p>
            <div className="text-sm font-bold flex justify-between items-center">
              <span className="text-pink-400 font-mono text-base">
                {vinylQuizSpanish}
              </span>
              <button
                onClick={() => speak(vinylQuizSpanish)}
                className="text-xs text-pink-400 hover:text-pink-300 flex items-center gap-1 px-3 py-1 bg-pink-500/5 hover:bg-pink-500/10 rounded-lg border border-pink-500/10 cursor-pointer"
              >
                🔊 {lang === "ru" ? "Слушать" : "Լսել"}
              </button>
            </div>
          </div>
        )}

        {/* Next Question / Finish Quiz button */}
        {vinylQuizAnswerStatus !== "idle" && (
          <button
            onClick={() => {
              if (vinylQuizIndex < 20) {
                const nextIdx = vinylQuizIndex + 1;
                setVinylQuizIndex(nextIdx);
                generateVinylQuizQuestion(nextIdx);
              } else {
                setShowVinylQuizSummary(true);
              }
            }}
            className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer animate-pulse-glow"
          >
            <span>{vinylQuizIndex < 20 ? t.next : (lang === "ru" ? "Завершить квиз" : "Ավարտել վիկտորինան")}</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between py-6 px-4 relative overflow-x-hidden">
      {/* Decorative ambient gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-pink-500/5 blur-[120px] pointer-events-none"></div>

      {/* 1. Header controls */}
      {renderHeader()}

      {/* 2. Interactive Stage Visualizer */}
      {renderStage()}

      {/* 3. Primary Mode container */}
      <main className="flex-1 flex items-center justify-center py-6">
        {mode === "menu" && renderMenu()}
        {mode === "rules" && renderRulesView()}
        {mode === "warmup" && renderWarmup()}
      </main>

      {/* 4. Humble professional footer */}
      <footer className="w-full text-center py-4 text-[10px] text-zinc-600 font-mono tracking-widest uppercase relative z-10">
        © 2026 DJ DE LOS NÚMEROS • SPAIN PORTUGUESE SPANISH ACADEMY
      </footer>
    </div>
  );
}
