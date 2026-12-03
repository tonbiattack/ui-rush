# UI Rush

日本語 | [English](README.en.md)

UIコンポーネントの名称・読み・説明を4択で確認するWebクイズです。
操作できるデモを見て「このUIは何という？」に答えます。1問の制限時間は3〜8秒。

公開URL: <https://tonbiattack.github.io/ui-rush/>

[![プレイの流れ](docs/screenshots/play.gif)](https://tonbiattack.github.io/ui-rush/)

- 仕様書: [`docs/spec.md`](docs/spec.md)
- デザイン方針: [`docs/design.md`](docs/design.md)

## スクリーンショット

| ホーム | クイズ | 回答と解説 |
| --- | --- | --- |
| ![ホーム](docs/screenshots/home.png) | ![クイズ](docs/screenshots/quiz-question.png) | ![回答と解説](docs/screenshots/quiz-answer.png) |

| 結果と共有 | 用語図鑑 | 用語と別名 |
| --- | --- | --- |
| ![結果と共有](docs/screenshots/result.png) | ![用語図鑑](docs/screenshots/terms.png) | ![用語と別名](docs/screenshots/dictionary.png) |

画面右上の「日本語 / English」で表示言語を切り替えられます。

![英語表示](docs/screenshots/english.png)

## 特徴

- 用語**100語**＋キーボード操作**10問**を収録。すべてに操作できるデモがある
- **1問3/5/8秒（既定5秒）** の制限時間。残り秒数とプログレスバーを表示し、0秒で時間切れ＝不正解
- **得点**は基礎点100＋速さボーナス0〜100＋連続正解ボーナス0〜100（最大300点）。誤答と時間切れは0点
  - 出題中は「いま正解したら何点か」が残り時間とともに減る。早く押すか、確かめてから押すかの判断が生まれる
  - 回答後は内訳（基礎／速さ／連続／合計）を表示する
  - 結果画面に得点・評価（S/A/B/C/D）・最大連続正解・この条件の自己ベストを表示する
- **解答時間**を問題ごとに表示し、結果画面で正解した問題の平均・最速と各問の時間を確認できる。正誤表示の待ち時間は含まない
- 回答確定時に**判子の演出**（正解／不正解／時間切れ）。誤答のときだけ標本枠が小さく揺れる
- **ホームは開始ボタンが最上部**。設定と得点の決まりは折りたたみ、既定は閉じる（幅375×高さ667でもスクロール不要）
- 初回だけ、1問目の得点レール直下に得点の読み方を1行で出す（別画面のチュートリアルは挟まない）
- 回答は1回だけ。回答とタイマーの競合・二重タップ・バックグラウンド復帰でも**1問1結果**
- 正誤と短い解説を表示している間は**タイマーが停止**。読み終えてから「次へ」で進む（自動送りも選択可）
- 解説には**AIへの指示例**（「右上にトーストで『保存しました』と出して」など）を併記
- 次のモードを選べる
  - **通常**: デモを見て名称を4択で回答
  - **逆引き**: 「画面下から出る操作メニュー」のような要件文から名称を4択で回答
  - **呼び分け特訓**: 紛らわしいペアを2択で集中特訓
  - **実践ケース**: 現場で迷いやすいUI選択を、判断の根拠が読み取れる要件文から4択で回答。回答後に正解の理由と、他の選択肢が合わない理由を並べて表示
  - **キーボード操作**: Tab / Esc / Space などの基本操作を4択で回答
  - **UIパーツ探し**: 模擬画面に並んだ部品を直接押して回答
  - **60秒タイムアタック**: 60秒で何問正解できるか。自己ベストを保存
  - **苦手復習**: 誤答・時間切れの問題だけを再出題
  - **今日の復習**: 間隔反復（1→3→7→14→30→60日）で期限が来た用語を出題
  - **今日の10問**: 日付から決まる、その日共通の10問（1問5秒）。同じ日なら誰でも同じ問題・同じ選択肢順で、結果と自己ベストをローカルに保存する
- **用語図鑑**（`/terms`）: 分類ごとに全用語のデモをその場で開いて操作できる（時間制限なし）
- **用語と別名**（`/dictionary`）: 別名・読み・英語名で検索でき、呼び分けの違いを一覧できる
- **音声回答**: 対応ブラウザでは「声で答える」から名称を発話して回答できる（表記ゆれを吸収）
- **日本語 / 英語の切り替え**: 画面右上のボタンで、UI・問題文・解説・AIへの指示例・別名検索を英語に切り替えられる。選択は `localStorage` に保存し、学習履歴と用語IDは言語をまたいで共通
- **結果の共有**: 結果画面からX（旧Twitter）に投稿、または共有文をコピーできる。共有するのは得点と正答率だけで、学習履歴は送らない
- 5問/10問/20問、セッションごとにシャッフル（同一セッション内で重複なし）
- PCでは数字キー **1〜4** で回答、**Enter / Space** で次へ
- `localStorage` に問題別の正解・不正解・時間切れ回数・次回復習日を保存
- 得点の自己ベストは**モード・出題数・制限時間の組み合わせごと**に保存する
- 公開URLでは Cloudflare Web Analytics でアクセス数だけを計測しています（Cookieなし・個人情報の送信なし）。クイズの動作に必要な通信はありません
- スマホ優先のレスポンシブ、`prefers-reduced-motion` 配慮、色だけに依存しない正誤表示

## セットアップ

```bash
npm install
npm run dev
```

http://localhost:3000 を開きます。

## 公開（GitHub Pages）

`main` へ push すると `.github/workflows/deploy-pages.yml` が静的サイトをビルドし、GitHub Pages へ配信します。

ローカルで同じ成果物を確認する場合:

```bash
NEXT_PUBLIC_BASE_PATH=/ui-rush npm run build   # Windows PowerShell: $env:NEXT_PUBLIC_BASE_PATH="/ui-rush"
npx serve out
```

プロジェクトページ（`/<repo>/`）で配信されるため、`NEXT_PUBLIC_BASE_PATH` にリポジトリ名を渡します。
独自ドメインやユーザーページで配信する場合は空文字のままで構いません。

### スクリプト

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバー |
| `npm run build` | 本番ビルド |
| `npm start` | ビルド成果物の起動 |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScriptの型チェック |
| `npm test` | ユニットテスト（Vitest） |

## 構成

```
src/
  app/
    page.tsx            ホーム（設定・モード・履歴・自己ベスト）
    quiz/page.tsx       クイズ（クエリで設定を受け取る）
    result/page.tsx     結果
    terms/page.tsx      用語図鑑（分類別・デモ付き）
    dictionary/page.tsx 用語と別名（検索・呼び分け一覧）
  components/
    ui-kit.tsx          罫線・標本枠・仕様表などの共通パーツ
    quiz-client.tsx     タイマー・回答・待機/自動進行
    spotlight-client.tsx UIパーツ探し（模擬画面から部品を選ぶ）
    result-client.tsx   結果集計と復習導線
    dictionary-client.tsx 別名検索と呼び分け一覧
    ui-demos.tsx        既存20種類の操作可能なUIデモ
    ui-demos-extra.tsx  追加30種類のデモとキーボード操作の図
    ui-demos-data.tsx   データ表示・レイアウト・コンテンツのデモ17種類
    ui-demos-form.tsx   フォーム・重なり表示のデモ17種類
    ui-demos-nav.tsx    ナビゲーション・フィードバックのデモ16種類
    term-detail.tsx     指示例・呼び分けのコツ・用語サマリ
    term-card.tsx       図鑑の1項目（デモを折りたたみ表示）
    terms-client.tsx    図鑑の一覧（分類・言語切り替えに対応）
    language-switch.tsx 日本語 / English の切り替え
  lib/
    questions.ts        問題データ（名称・別名・読み・分類・指示例・逆引き文・曖昧ペア）
    practical-cases.ts  実践ケース（要件文・正解理由・誤答ごとの理由）
    quiz.ts             出題生成・状態遷移・時間切れ判定・集計（純粋関数）
    score.ts            得点計算（速さボーナス・連続正解ボーナス・評価、純粋関数）
    history.ts          localStorageの学習履歴（保存・復元・苦手抽出・間隔反復）
    result-storage.ts   直近セッションの結果をsessionStorageへ受け渡し
    use-best-scores.ts  タイムアタックと条件別得点の自己ベスト
    daily.ts            今日の10問の日付・種・自己ベストの記録（純粋関数）
    use-daily.ts        今日の10問の結果保存と購読（localStorage）
    use-onboarding.ts   初回だけ出す案内の既読フラグ
    use-speech.ts       音声回答（Web Speech API、表記ゆれ吸収）
    use-locale.ts       表示言語（localStorage・購読）
    i18n.ts             言語の一覧・メッセージ差し込み（純粋関数）
    messages.ts         画面文言の日本語 / 英語カタログ
    locale-types.ts     英語データの型
    term-text.ts        用語・実践ケース・呼び分けの言語別テキスト解決
    en/                 英語の用語説明・実践ケース・呼び分け（用語IDで対応）
```

判定・進行・集計は `src/lib/quiz.ts`、得点は `src/lib/score.ts` の純粋関数として実装し、
`src/lib/quiz.test.ts` / `src/lib/modes.test.ts` / `src/lib/score.test.ts` / `src/lib/daily.test.ts` で自動テストしています。
今日の10問は日付文字列をハッシュした種から疑似乱数を作るため、同じ日付なら常に同じ10問になります（`src/lib/daily.test.ts` で再現性と日付境界を検証）。
タイマーは `performance.now()` の実時間で管理しているため、タブが裏に回っても復帰時に正しい残時間へ追いつきます。

## データについて

バックエンド・DB・認証は使いません。学習履歴と設定はブラウザの `localStorage` にのみ保存され、
ホームから削除できます。今日の10問の結果と自己ベストは `ui-rush/daily/v1` に別途保存し、直近90日分を残します。
壊れた保存データは読み取り可能な範囲だけ復元し、読めなければ空の履歴として扱います。

## ライセンス

[MIT License](LICENSE)（Copyright (c) 2026 tonbiattack）。

同梱する第三者ソフトウェアとフォントのライセンスは [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) にまとめています。
フォント（Barlow Semi Condensed / Zen Kaku Gothic New）は SIL Open Font License 1.1 です。

