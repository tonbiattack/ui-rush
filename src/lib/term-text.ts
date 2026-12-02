import { CATEGORY_LABELS, type Question, type QuestionCategory } from "./questions";
import { PRACTICAL_CASES } from "./practical-cases";
import type { Locale, PracticalEn, TermEn } from "./locale-types";
import { TERMS_EN_A } from "./en/terms-a";
import { TERMS_EN_B } from "./en/terms-b";
import { KEYBOARD_EN } from "./en/keyboard";
import { PRACTICAL_EN_A } from "./en/practical-a";
import { PRACTICAL_EN_B } from "./en/practical-b";
import { PAIRS_EN } from "./en/pairs";

/**
 * 表示言語に合わせて用語・実践ケースの文言を返す。
 * 英語が未整備の項目は日本語へフォールバックする（表示が欠けないことを優先）。
 */
export function termEn(id: string): TermEn | undefined {
  return TERMS_EN_A[id] ?? TERMS_EN_B[id] ?? KEYBOARD_EN[id];
}

export function termName(locale: Locale, question: Question): string {
  return locale === "en" ? question.nameEn : question.nameJa;
}

export function termDescription(locale: Locale, question: Question): string {
  if (locale === "en") {
    return termEn(question.id)?.description ?? question.description;
  }
  return question.description;
}

export function termInstruction(locale: Locale, question: Question): string {
  if (locale === "en") {
    return termEn(question.id)?.exampleInstruction ?? question.exampleInstruction;
  }
  return question.exampleInstruction;
}

export function termReversePrompt(locale: Locale, question: Question): string {
  if (locale === "en") {
    return termEn(question.id)?.reversePrompt ?? question.reversePrompt;
  }
  return question.reversePrompt;
}

export function termAliases(locale: Locale, question: Question): string[] {
  if (locale === "en") {
    return termEn(question.id)?.aliases ?? [];
  }
  return question.aliases;
}

export function practicalText(locale: Locale, caseId: string | undefined): PracticalEn | undefined {
  if (locale !== "en" || !caseId) {
    return undefined;
  }
  return PRACTICAL_EN_A[caseId] ?? PRACTICAL_EN_B[caseId];
}

export function pairDistinction(locale: Locale, aId: string, bId: string): string | undefined {
  if (locale !== "en") {
    return undefined;
  }
  return PAIRS_EN[`${aId}|${bId}`] ?? PAIRS_EN[`${bId}|${aId}`];
}

const CATEGORY_LABELS_EN: Record<QuestionCategory, string> = {
  overlay: "Overlays",
  feedback: "Feedback",
  navigation: "Navigation",
  form: "Forms",
  disclosure: "Disclosure",
  content: "Content",
  data: "Data display",
  layout: "Layout",
};

export function categoryLabel(locale: Locale, category: QuestionCategory): string {
  return locale === "en" ? CATEGORY_LABELS_EN[category] : CATEGORY_LABELS[category];
}

/** 実践ケースを id から引く。 */
export function getPracticalCase(caseId: string) {
  return PRACTICAL_CASES.find((item) => item.id === caseId);
}
