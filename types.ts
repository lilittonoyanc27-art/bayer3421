/**
 * Types and interfaces for DJ de los números game.
 */

export type Language = "ru" | "am";

export type GameMode = "menu" | "rules" | "warmup" | "game" | "vinyl_quiz";

export type WarmupTaskType = "choice" | "write" | "listen" | "blitz";

export interface WarmupState {
  currentTaskIndex: number;
  tasks: any[];
  score: number;
  mistakes: { number: number; spanish: string; userAnswer: string }[];
  blitzActive: boolean;
  blitzTimeLeft: number;
  blitzAnswers: { number: number; isCorrect: boolean }[];
  totalQuestions: number;
}

export interface DJGameState {
  level: number; // 1 to 6
  lives: number; // Max 3
  score: number;
  gameTypeIndex: number; // current mini game index
  unlockedInstruments: string[];
  mistakes: { number: number; spanish: string; explanation: string }[];
  showLevelResult: boolean;
  isGameOver: boolean;
}

export interface Instrument {
  id: string;
  nameRu: string;
  nameAm: string;
  price: number;
  icon: string;
}

export const INSTRUMENTS_STORE: Instrument[] = [
  { id: "headphones", nameRu: "Наушники DJ", nameAm: "DJ Ականջակալներ", price: 150, icon: "🎧" },
  { id: "speakers", nameRu: "Мощные колонки", nameAm: "Հզոր բարձրախոսներ", price: 450, icon: "🔊" },
  { id: "microphone", nameRu: "Микрофон", nameAm: "Միկրոֆոն", price: 250, icon: "🎙️" },
  { id: "guitar", nameRu: "Электрогитара", nameAm: "Էլեկտրական կիթառ", price: 680, icon: "🎸" },
  { id: "synthesizer", nameRu: "Синтезатор", nameAm: "Սինթեզատոր", price: 950, icon: "🎹" },
  { id: "sax", nameRu: "Золотой саксофон", nameAm: "Ոսկե սաքսոֆոն", price: 1200, icon: "🎷" },
  { id: "drums", nameRu: "Барабанная установка", nameAm: "Հարվածային գործիքներ", price: 1800, icon: "🥁" },
  { id: "deck", nameRu: "DJ Микшерный пульт", nameAm: "DJ Միքշերային վահանակ", price: 2500, icon: "🎛️" },
];
