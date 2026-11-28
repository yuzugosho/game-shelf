# このリポジトリについて（Claude向けのメモ）

ユーザーとClaudeで作っているブラウザゲーム集。GitHub Pagesで公開する。

## 話し方・進め方
- 返事は日本語の敬語（です・ます）。英語では返さない。
- 指示がない限り、ファイルの変更・削除はしない。
- 根拠のないことは言わない。予測は予測だと書く。
- ドット絵の見直し：冒険者ギルドの主要8人は、ユーザーが用意した画像に差し替え済み（下の「冒険者ギルドの画像」）。ほかのゲームと、ギルドのそれ以外の冒険者は保留中（ユーザーが参考資料・画像を用意してから進める）。数値で組み立てた顔は「目が大きくて気持ち悪い」と不評だった。

## 各ゲームの決まりごと
- 1画面に収める（ページ全体はスクロールしない。中身の領域だけスクロール）。スマートフォン（幅390px）でも確認する。
- 画面上の #gm-tools に「セーブ」「棚へ」「？ 遊び方」「✎ メモ」のボタンが入る。
  - 遊び方は各ページの `<template id="gm-help-tpl">` に書く。
  - メモは localStorage `gm-memo-v1:<ゲーム名>`。開くと window に `gm-memo-open` を送る（動くゲームは一時停止する）。
  - タイトル画面とセーブ管理（src/shared/savew.html）：つづきから・はじめから・スロット3つ・書き出しと読みこみ。閉じると `gm-resume` を送る。保存の直前に `gm-save-request` を送る。
  - プレイ時間は localStorage `gm-play:<そのゲームの保存キー>` に {sec,n,first,last}。棚がこれを読む。
- 保存キー（変えないこと）：
  survivor=akari-mamori-save-v1, station=eki-unkou-v3, monster=mamono-ranch-v2（旧 v1 から移行）, potion=majinai-yakkyoku-v2（旧 v1）, guild=guild-akatsuki-v1, color1=iro-renkin-v1, color2=iro-nuri-v1, color3=iro-no-nai-v1, town=machi-chou-v1, mcity=mahou-toshi-v1, inn=yadoya-v1, dungeon=dungeon-kanri-v1
- パソコン（pointer:fine）では、画面全体を 1280×720 で組み立て、窓の大きさに合わせて拡大・縮小する（各ページ先頭の `gm-fit`）。余りは暗い帯。スマートフォンは対象外で、これまでどおりの組み方。
  - vw / vh は直接使わず、`calc(N*var(--gm-vw))` / `calc(N*var(--gm-vh))` と書く。
  - 幅のメディアクエリは `@media(max-width:Npx) and (pointer:coarse),(max-width:Npx) and (pointer:none)` の形にする（パソコンで効かないように）。
  - canvas のクリック位置は、`(e.clientX-r.left)*論理幅/r.width` のように getBoundingClientRect の幅との比で換算する。
  - 文字は 12px 以上にする（縮小されると小さくなるため）。
- 音は Web Audio で合成（src/shared/audio.js の AU / SEQ / mtof）。最初の操作で鳴り始め、♪ボタンでオンとオフを切りかえる。
- 公開されている各 index.html は、src の元ファイルに共通部品を埋めこんで組み立てたもの。今後は index.html を直接直す。src/ は更新していない古い元ファイル（参考用）で、公開版と食いちがっている（拡大・縮小やギルドの画像などは入っていない）。共通部品を直すときは、全ゲームの同じ部分をそろえて直す。

## 冒険者ギルドの画像（guild/）
- 主要8人（allen, mira, noel, kai, sera, gald, yuna, borg）は画像を使う。それ以外の冒険者は pix2 のドット絵。
  - 全身：`sprites/{名前}.png`、転職後は `sprites/{名前}_promo.png`（背景は透明、image-rendering: pixelated）。
  - 顔：`faces/{名前}_{表情}.png`（256×256）。表情は normal, smile, worry, sad, surprise, shy。
  - 24〜48px の小さい場所は顔（normal）を丸く縮めて使う。まだ会っていない仲間は全身を brightness(0)・半透明の影にする。
- 会話（SCENES）の行は `["kai","せりふ","smile"]` と書くと表情を指定できる。省略すると normal。
- 物語の依頼で転職したキャラは、その日の結果を閉じたあとにお祝いの画面を出す。
- セーブデータの形式は変えない（look:{p:名前}、promo などはそのまま）。

## 確認のしかた
- 直したら、ブラウザで開いてエラーが出ないか、1画面に収まっているかを、パソコンとスマートフォンの大きさで確かめる。
