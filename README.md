# 歴史上の人物ガチャ

日本史・世界史の人物1,000人を集め、10種類の創作ゲームに配役するブラウザゲームです。

- [遊び場の公開ページ](https://homepage.b1013154.workers.dev/history-gacha)
- [もう一つの公開先](https://asobiba-lab-bsa.pages.dev/history-gacha)

## 復元と確認

public をサイトのルートとして静的配信します。例えばこのリポジトリのルートで `python -m http.server 8000 --directory public` を実行し、[ガチャの画面](http://localhost:8000/history-gacha.html) を開きます。ファイルの直接起動ではモジュールや人物データを読み込めません。

Node.js 22.13 以降で `node tools/check-history-games.mjs` を実行すると、1,000人の台詞、組み合わせ、10企画の判定と再現性を検証できます。

## 構成

- public/history-people.json と public/assets に人物データ、肖像、想像画、背景を収録。
- history-voices.js は人物番号順に用意した創作台詞です。引用や本人の発言記録ではありません。history-director.js で配役の性格、行動と個別シーンを定義します。
- history-play.js、history-sets.js、history-stage.js に物語、縁、情景の演出があります。
- production は旧制作環境の素材、調査資料、加工・確認作業の記録です。通信記録 monmu.headers は機密項目を除去しています。古い作業スクリプトは当時の絶対パスや依存関係を含みます。動作確認に再実行は不要です。
- 人物紹介は日本語版Wikipediaを抜粋・編集（[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)）。各人物の記事名、画像出典やライセンスは人物データとゲーム内の「出典・クレジット」を参照してください。制作途中の外部資料は各出典の利用条件に従います。

このリポジトリは遊び場の配信版 21d33ac からガチャ関連ファイルを分離したものです。共通メニューは参照用に同梱し、他のゲーム本体は含めていません。公開サイトは HomePage 側から配信されます。こちらを更新したときは、public/history-*、public/assets/history-* と tools/check-history-games.mjs を HomePage にも反映してください。
