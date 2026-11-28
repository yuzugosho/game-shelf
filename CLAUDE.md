# このリポジトリについて（Claude向けのメモ）

ユーザーとClaudeで作っているブラウザゲーム集。GitHub Pagesで公開する。

## 話し方・進め方
- 返事は日本語の敬語（です・ます）。英語では返さない。
- 指示がない限り、ファイルの変更・削除はしない。
- 根拠のないことは言わない。予測は予測だと書く。
- ドット絵の見直しは保留中（ユーザーが参考資料を探してから進める）。数値で組み立てた顔は「目が大きくて気持ち悪い」と不評だった。

## 各ゲームの決まりごと
- 1画面に収める（ページ全体はスクロールしない。中身の領域だけスクロール）。スマートフォン（幅390px）でも確認する。
- 画面上の #gm-tools に「セーブ」「棚へ」「？ 遊び方」「✎ メモ」のボタンが入る。
  - 遊び方は各ページの `<template id="gm-help-tpl">` に書く。
  - メモは localStorage `gm-memo-v1:<ゲーム名>`。開くと window に `gm-memo-open` を送る（動くゲームは一時停止する）。
  - タイトル画面とセーブ管理（src/shared/savew.html）：つづきから・はじめから・スロット3つ・書き出しと読みこみ。閉じると `gm-resume` を送る。保存の直前に `gm-save-request` を送る。
  - プレイ時間は localStorage `gm-play:<そのゲームの保存キー>` に {sec,n,first,last}。棚がこれを読む。
- 保存キー（変えないこと）：
  survivor=akari-mamori-save-v1, station=eki-unkou-v3, monster=mamono-ranch-v2（旧 v1 から移行）, potion=majinai-yakkyoku-v2（旧 v1）, guild=guild-akatsuki-v1, color1=iro-renkin-v1, color2=iro-nuri-v1, color3=iro-no-nai-v1, town=machi-chou-v1, mcity=mahou-toshi-v1, inn=yadoya-v1, dungeon=dungeon-kanri-v1
- 音は Web Audio で合成（src/shared/audio.js の AU / SEQ / mtof）。最初の操作で鳴り始め、♪ボタンでオンとオフを切りかえる。
- 公開されている各 index.html は、src の元ファイルに共通部品を埋めこんで組み立てたもの。今後は index.html を直接直してよい。共通部品を直すときは、全ゲームの同じ部分をそろえて直す。

## 確認のしかた
- 直したら、ブラウザで開いてエラーが出ないか、1画面に収まっているかを、パソコンとスマートフォンの大きさで確かめる。
