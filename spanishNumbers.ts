/**
 * Spanish, Russian, and Armenian Number Translators (1 - 3000)
 * Includes grammar explanations and rules for both languages.
 */

// Spanish translations
export function numberToSpanish(n: number): string {
  if (n < 1 || n > 3000) return "";

  const ones = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
  const teens = [
    "diez", "once", "doce", "trece", "catorce", "quince",
    "dieciséis", "diecisiete", "dieciocho", "diecinueve"
  ];
  const twenties = [
    "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro",
    "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"
  ];
  const tens = ["", "diez", "veinte", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
  const hundreds = ["", "ciento", "doscientos", "trescientos", "cuatrocientos", "quinientos", "seiscientos", "setecientos", "ochocientos", "novecientos"];

  if (n === 100) return "cien";

  let parts: string[] = [];

  // Thousands
  const th = Math.floor(n / 1000);
  let rem = n % 1000;

  if (th > 0) {
    if (th === 1) {
      parts.push("mil");
    } else {
      parts.push(`${ones[th]} mil`);
    }
  }

  // Hundreds
  const h = Math.floor(rem / 100);
  rem = rem % 100;

  if (h > 0) {
    if (h === 1 && rem === 0) {
      parts.push("cien");
    } else {
      parts.push(hundreds[h]);
    }
  }

  // Tens and Ones
  if (rem > 0) {
    if (rem < 10) {
      parts.push(ones[rem]);
    } else if (rem >= 10 && rem < 20) {
      parts.push(teens[rem - 10]);
    } else if (rem >= 20 && rem < 30) {
      parts.push(twenties[rem - 20]);
    } else {
      const t = Math.floor(rem / 10);
      const o = rem % 10;
      if (o === 0) {
        parts.push(tens[t]);
      } else {
        parts.push(`${tens[t]} y ${ones[o]}`);
      }
    }
  }

  return parts.join(" ");
}

// Explanation for spelling breakdown
export function getSpellingBreakdown(n: number): string {
  if (n >= 16 && n <= 19) {
    const units = ["", "", "", "", "", "", "seis", "siete", "ocho", "nueve"];
    return `diez + y + ${units[n - 10]} = dieci${units[n - 10] === 'seis' ? 'séis' : units[n - 10]} -> dieciséis`; // just simple check
  }
  if (n >= 21 && n <= 29) {
    const units = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
    const accentMap: Record<number, string> = {
      22: "veintidós",
      23: "veintitrés",
      26: "veintiséis"
    };
    const finalWord = accentMap[n] || `veinti${units[n - 20]}`;
    return `veinte + y + ${units[n - 20]} = veinti${units[n - 20]} -> ${finalWord}`;
  }
  if (n > 30 && n < 100 && n % 10 !== 0) {
    const tens = ["", "", "", "treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];
    const ones = ["", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
    const t = Math.floor(n / 10);
    const o = n % 10;
    return `${tens[t]} + y + ${ones[o]} = ${tens[t]} y ${ones[o]}`;
  }
  return "";
}

// Russian translations
export function numberToRussian(n: number): string {
  if (n < 1 || n > 3000) return "";

  const ones = ["", "один", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять"];
  const teens = [
    "десять", "одиннадцать", "двенадцать", "тринадцать", "четырнадцать", "пятнадцать",
    "шестнадцать", "семнадцать", "восемнадцать", "девятнадцать"
  ];
  const tens = ["", "десять", "двадцать", "тридцать", "сорок", "пятьдесят", "шестьдесят", "семьдесят", "восемьдесят", "девяносто"];
  const hundreds = ["", "сто", "двести", "триста", "четыреста", "пятьсот", "шестьсот", "семьсот", "восемьсот", "девятьсот"];

  let parts: string[] = [];

  // Thousands
  const th = Math.floor(n / 1000);
  let rem = n % 1000;

  if (th > 0) {
    if (th === 1) {
      parts.push("одна тысяча");
    } else if (th === 2) {
      parts.push("две тысячи");
    } else if (th === 3) {
      parts.push("три тысячи");
    }
  }

  // Hundreds
  const h = Math.floor(rem / 100);
  rem = rem % 100;

  if (h > 0) {
    parts.push(hundreds[h]);
  }

  // Tens and Ones
  if (rem > 0) {
    if (rem < 10) {
      parts.push(ones[rem]);
    } else if (rem >= 10 && rem < 20) {
      parts.push(teens[rem - 10]);
    } else {
      const t = Math.floor(rem / 10);
      const o = rem % 10;
      parts.push(tens[t]);
      if (o > 0) {
        parts.push(ones[o]);
      }
    }
  }

  return parts.join(" ");
}

// Armenian translations
export function numberToArmenian(n: number): string {
  if (n < 1 || n > 3000) return "";

  const ones = ["", "մեկ", "երկու", "երեք", "չորս", "հինգ", "վեց", "յոթ", "ութ", "ինը"];
  const teens = [
    "տասը", "տասնմեկ", "տասներկու", "տասներեք", "տասնչորս", "տասնհինգ",
    "տասնվեց", "տասնյոթ", "տասնութ", "տասնինը"
  ];
  const tens = ["", "տասը", "քսան", "երեսուն", "քառասուն", "հիսուն", "վաթսուն", "յոթանասուն", "ութսուն", "իննսուն"];
  const tensCombine = ["", "տասն", "քսան", "երեսուն", "քառասուն", "հիսուն", "վաթսուն", "յոթանասուն", "ութսուն", "իննսուն"];
  const haryur = "հարյուր";
  const hazar = "հազար";

  let parts: string[] = [];

  // Thousands
  const th = Math.floor(n / 1000);
  let rem = n % 1000;

  if (th > 0) {
    if (th === 1) {
      parts.push(hazar);
    } else {
      parts.push(`${ones[th]} ${hazar}`);
    }
  }

  // Hundreds
  const h = Math.floor(rem / 100);
  rem = rem % 100;

  if (h > 0) {
    if (h === 1) {
      parts.push(haryur);
    } else {
      parts.push(`${ones[h]} ${haryur}`);
    }
  }

  // Tens and Ones
  if (rem > 0) {
    if (rem < 10) {
      parts.push(ones[rem]);
    } else if (rem >= 10 && rem < 20) {
      parts.push(teens[rem - 10]);
    } else {
      const t = Math.floor(rem / 10);
      const o = rem % 10;
      if (o === 0) {
        parts.push(tens[t]);
      } else {
        // Compound: ქսանմեկ (qsanmek), i.e., tensCombine + ones
        parts.push(`${tensCombine[t]}${ones[o]}`);
      }
    }
  }

  return parts.join(" ");
}

export interface RuleSection {
  title: string;
  explanation: string;
  examples: { num: number; spanish: string; translation: string }[];
}

export const rulesRU: RuleSection[] = [
  {
    title: "1. Числа uno, dos, tres",
    explanation: "Простые числительные от 1 до 3. Обратите внимание, что число 'uno' перед существительными мужского рода сокращается до 'un', а перед женским становится 'una'. Но при простом счёте используется 'uno'.",
    examples: [
      { num: 1, spanish: "uno", translation: "один" },
      { num: 2, spanish: "dos", translation: "два" },
      { num: 3, spanish: "tres", translation: "три" }
    ]
  },
  {
    title: "2. Числа от 11 до 15",
    explanation: "Эти числа имеют особые формы, которые нужно просто запомнить. Они оканчиваются на '-ce'.",
    examples: [
      { num: 11, spanish: "once", translation: "одиннадцать" },
      { num: 12, spanish: "doce", translation: "двенадцать" },
      { num: 13, spanish: "trece", translation: "тринадцать" },
      { num: 14, spanish: "catorce", translation: "четырнадцать" },
      { num: 15, spanish: "quince", translation: "пятнадцать" }
    ]
  },
  {
    title: "3. Числа от 16 до 19",
    explanation: "Они образуются сложением десятка и единицы: diez + y + seis = dieciséis (пишется в одно слово, 'z' меняется на 'c', 'y' меняется на 'i'). Обратите внимание на ударение в dieciséis!",
    examples: [
      { num: 16, spanish: "dieciséis", translation: "шестнадцать" },
      { num: 17, spanish: "diecisiete", translation: "семнадцать" },
      { num: 18, spanish: "dieciocho", translation: "восемнадцать" },
      { num: 19, spanish: "diecinueve", translation: "девятнадцать" }
    ]
  },
  {
    title: "4. Числа от 21 до 29",
    explanation: "Они пишутся слитно в одно слово, начинаясь с 'veinti-'. Обратите внимание на графическое ударение у чисел veintidós, veintitrés, veintiséis. Оно необходимо, так как по правилам чтения ударение падает на последний слог, оканчивающийся на -s.",
    examples: [
      { num: 21, spanish: "veintiuno", translation: "двадцать один" },
      { num: 22, spanish: "veintidós", translation: "двадцать два" },
      { num: 23, spanish: "veintitrés", translation: "двадцать три" },
      { num: 26, spanish: "veintiséis", translation: "двадцать шесть" }
    ]
  },
  {
    title: "5. Десятки (Decenas)",
    explanation: "Круглые десятки от 10 до 90. Все они пишутся в одно слово.",
    examples: [
      { num: 10, spanish: "diez", translation: "десять" },
      { num: 20, spanish: "veinte", translation: "двадцать" },
      { num: 30, spanish: "treinta", translation: "тридцать" },
      { num: 40, spanish: "cuarenta", translation: "сорок" },
      { num: 50, spanish: "cincuenta", translation: "пятьдесят" },
      { num: 90, spanish: "noventa", translation: "девяносто" }
    ]
  },
  {
    title: "6. Использование союза 'y'",
    explanation: "Союз 'y' (и) используется ТОЛЬКО между десятками и единицами для чисел от 31 до 99. Он никогда не ставится после сотен или тысяч (например, 135 - ciento treinta y cinco, а не ciento y treinta y cinco).",
    examples: [
      { num: 31, spanish: "treinta y uno", translation: "тридцать один" },
      { num: 45, spanish: "cuarenta y cinco", translation: "сорок пять" },
      { num: 135, spanish: "ciento treinta y cinco", translation: "сто тридцать пять" }
    ]
  },
  {
    title: "7. Сотни и неправильные формы",
    explanation: "Число 100 - это 'cien'. Но если после него идет другое число, оно превращается в 'ciento'. Сотни 500, 700 и 900 имеют неправильные формы: quinientos (не cincocientos), setecientos (не sietecientos), novecientos (не nuevecientos). Запомните их!",
    examples: [
      { num: 100, spanish: "cien", translation: "сто" },
      { num: 105, spanish: "ciento cinco", translation: "сто пять" },
      { num: 500, spanish: "quinientos", translation: "пятьсот" },
      { num: 700, spanish: "setecientos", translation: "семьсот" },
      { num: 900, spanish: "novecientos", translation: "девятьсот" }
    ]
  },
  {
    title: "8. Тысячи (Mil) от 1000 до 3000",
    explanation: "Число 1000 - это просто 'mil' (не un mil). Для двух и трех тысяч мы говорим 'dos mil' и 'tres mil'. Всё предельно просто и логично!",
    examples: [
      { num: 1000, spanish: "mil", translation: "тысяча" },
      { num: 1520, spanish: "mil quinientos veinte", translation: "тысяча пятьсот двадцать" },
      { num: 2000, spanish: "dos mil", translation: "две тысячи" },
      { num: 2845, spanish: "dos mil ochocientos cuarenta y cinco", translation: "две тысячи восемьсот сорок пять" }
    ]
  }
];

export const rulesAM: RuleSection[] = [
  {
    title: "1. Uno, dos, tres թվերը",
    explanation: "Պարզ թվեր 1-ից 3-ը։ Ուշադրություն դարձրեք, որ արական սեռի գոյականներից առաջ 'uno'-ն դառնում է 'un', իսկ իգականից առաջ՝ 'una'։ Սակայն պարզ հաշվարկի ժամանակ օգտագործվում է 'uno' ձևը։",
    examples: [
      { num: 1, spanish: "uno", translation: "մեկ" },
      { num: 2, spanish: "dos", translation: "երկու" },
      { num: 3, spanish: "tres", translation: "երեք" }
    ]
  },
  {
    title: "2. 11-ից 15 թվերը",
    explanation: "Այս թվերն ունեն հատուկ ձևեր, որոնք անհրաժեշտ է պարզապես անգիր հիշել։ Դրանք բոլորն ավարտվում են '-ce'-ով։",
    examples: [
      { num: 11, spanish: "once", translation: "տասնմեկ" },
      { num: 12, spanish: "doce", translation: "տասներկու" },
      { num: 13, spanish: "trece", translation: "տասներեք" },
      { num: 14, spanish: "catorce", translation: "տասնչորս" },
      { num: 15, spanish: "quince", translation: "տասնհինգ" }
    ]
  },
  {
    title: "3. 16-ից 19 թվերը",
    explanation: "Դրանք կազմվում են տասնյակի և միավորի գումարմամբ՝ diez + y + seis = dieciséis (գրվում է մեկ բառով, 'z'-ն դառնում է 'c', 'y'-ը՝ 'i')։ Ուշադրություն դարձրեք dieciséis-ի շեշտադրությանը։",
    examples: [
      { num: 16, spanish: "dieciséis", translation: "տասնվեց" },
      { num: 17, spanish: "diecisiete", translation: "տասնյոթ" },
      { num: 18, spanish: "dieciocho", translation: "տասնութ" },
      { num: 19, spanish: "diecinueve", translation: "տասնինը" }
    ]
  },
  {
    title: "4. 21-ից 29 թվերը",
    explanation: "Դրանք գրվում են միասին՝ մեկ բառով, սկսվելով 'veinti-' արմատով։ Ուշադրություն դարձրեք գրավոր շեշտին (tilde) veintidós, veintitrés, veintiséis թվերի վրա։ Դա անհրաժեշտ է, քանի որ կանոնով շեշտը ընկնում է վերջին վանկի վրա, որն ավարտվում է -s տառով։",
    examples: [
      { num: 21, spanish: "veintiuno", translation: "քսանմեկ" },
      { num: 22, spanish: "veintidós", translation: "քսաներկու" },
      { num: 23, spanish: "veintitrés", translation: "քսաներեք" },
      { num: 26, spanish: "veintiséis", translation: "քսանվեց" }
    ]
  },
  {
    title: "5. Տասնյակներ (Decenas)",
    explanation: "Կլոր տասնյակները 10-ից 90։ Դրանք բոլորը գրվում են մեկ բառով։",
    examples: [
      { num: 10, spanish: "diez", translation: "տասը" },
      { num: 20, spanish: "veinte", translation: "քսան" },
      { num: 30, spanish: "treinta", translation: "երեսուն" },
      { num: 40, spanish: "cuarenta", translation: "քառասուն" },
      { num: 50, spanish: "cincuenta", translation: "հիսուն" },
      { num: 90, spanish: "noventa", translation: "իննսուն" }
    ]
  },
  {
    title: "6. 'y' շաղկապի կիրառությունը",
    explanation: "'y' (և) շաղկապը օգտագործվում է ՄԻԱՅՆ տասնյակների և միավորների միջև՝ 31-ից 99 թվերի համար։ Այն երբեք չի դրվում հարյուրյակներից կամ հազարյակներից հետո (օրինակ՝ 135 - ciento treinta y cinco, այլ ոչ թե ciento y treinta y cinco)։",
    examples: [
      { num: 31, spanish: "treinta y uno", translation: "երեսունմեկ" },
      { num: 45, spanish: "cuarenta y cinco", translation: "քառասունհինգ" },
      { num: 135, spanish: "ciento treinta y cinco", translation: "հարյուր երեսունհինգ" }
    ]
  },
  {
    title: "7. Հարյուրյակներ և անկանոն ձևեր",
    explanation: "100 թիվը պարզապես 'cien' է։ Բայց եթե դրան հաջորդում է այլ թիվ, այն վերածվում է 'ciento'-ի։ 500, 700 և 900 հարյուրյակներն ունեն անկանոն ձևեր՝ quinientos (ոչ թե cincocientos), setecientos (ոչ թե sietecientos), novecientos (ոչ թե nuevecientos)։ Հիշե՛ք դրանք։",
    examples: [
      { num: 100, spanish: "cien", translation: "հարյուր" },
      { num: 105, spanish: "ciento cinco", translation: "հարյուր հինգ" },
      { num: 500, spanish: "quinientos", translation: "հինգհարյուր" },
      { num: 700, spanish: "setecientos", translation: "յոթհարյուր" },
      { num: 900, spanish: "novecientos", translation: "իննը հարյուր" }
    ]
  },
  {
    title: "8. Հազարյակներ (Mil) 1000-ից 3000",
    explanation: "1000 թիվը պարզապես 'mil' է (ոչ թե un mil)։ Երկու և երեք հազարի համար ասում ենք 'dos mil' և 'tres mil'։ Ամեն ինչ շատ պարզ է և տրամաբանական։",
    examples: [
      { num: 1000, spanish: "mil", translation: "հազար" },
      { num: 1520, spanish: "mil quinientos veinte", translation: "հազար հինգ հարյուր քսան" },
      { num: 2000, spanish: "dos mil", translation: "երկու հազար" },
      { num: 2845, spanish: "dos mil ochocientos cuarenta y cinco", translation: "երկու հազար ութ հարյուր քառասունհինգ" }
    ]
  }
];
