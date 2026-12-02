/**
 * 英語表示用のコンテンツ型。
 * 用語データ本体（questions.ts）は日本語を正本とし、英語は id をキーに別ファイルで持つ。
 * これにより既存の日本語データとテストを変えずに言語を切り替えられる。
 */

/** 用語1件の英語表記。 */
export interface TermEn {
  /** 何をするUIか、いつ使うかの説明。1〜2文。 */
  description: string;
  /** AIへの指示例。命令形の1文。 */
  exampleInstruction: string;
  /** 逆引きモードの出題文。名称・英語名・別名を含めない。 */
  reversePrompt: string;
  /** 英語での別名・表記ゆれ。検索にだけ使う。 */
  aliases: string[];
}

/** 実践ケース1件の英語表記。 */
export interface PracticalEn {
  /** 要件文。名称・英語名・別名を含めない。 */
  prompt: string;
  /** 正解の理由。 */
  reason: string;
  /** 誤答それぞれが合わない理由。distractorIds と同じ順。 */
  distractorReasons: [string, string, string];
}

export type Locale = "ja" | "en";
