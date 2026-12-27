/* =================================
   キャラクターデータ
   96キャラクター形態
================================= */


const characterData = [
  ["acheron", "黄泉", "Acheron", "よみ"],
  ["aeon-aha", "アッハ", "Aeon Aha", "あっは",["星神アッハ", "あいおーんあっは"]],
  ["aglaea", "アグライア", "Aglaea", "あぐらいあ"],
  ["anaxa", "アナイクス", "Anaxa", "あないくす"],
  ["archer", "アーチャー", "Archer", "あーちゃー"],
  ["argenti", "アルジェンティ", "Argenti", "あるじぇんてぃ"],
  ["ashveil", "不死途", "Ashveil", "しなず"],
  ["astra-yao", "アストラ・ヤオ", "Astra Yao", "あすとら・やお", ["アストラ","あすとら"]],
  ["aventurine", "アベンチュリン", "Aventurine", "あべんちゅりん"],
  ["aventurine-waveflair", "アベンチュリン・波と戯れる夏", "Aventurine Waveflair", "あべんちゅりん・なみとたわむれるなつ",["水着アベンチュリン","みずぎあべんちゅりん","海ンチュリン","うみんちゅりん"]],
  ["bailu", "白露", "Bailu", "びゃくろ"],
  ["black-swan", "ブラックスワン", "Black Swan", "ぶらっくすわん"],
  ["blade", "刃", "Blade", "じん"],
  ["boothill", "ブートヒル", "Boothill", "ぶーとひる"],
  ["bronya", "ブローニャ", "Bronya", "ぶろーにゃ"],
  ["castorice", "キャストリス", "Castorice", "きゃすとりす"],
  ["cerydra", "ケリュドラ", "Cerydra", "けりゅどら"],
  ["cipher", "サフェル", "Cipher", "さふぇる"],
  ["clara", "クラーラ", "Clara", "くらーら"],
  ["cyrene", "キュレネ", "Cyrene", "きゅれね"],
  ["dan-heng-il", "丹恒・飲月", "Dan Heng Imbibitor Lunae", "たんこう・いんげつ"],
  ["dan-heng-permansor", "丹恒・騰荒", "Dan Heng Permansor Terrae", "たんこう・とうこう"],
  ["trailblazer-destruction", "開拓者・壊滅", "Destruction Trailblazer", "かいたくしゃ・かいめつ"],
  ["dr-ratio", "Dr.レイシオ", "Dr. Ratio", "どくたー・れいしお",["ドクターレイシオ","どくたーれいしお"]],
  ["trailblazer-elation", "開拓者・愉悦", "Elation Trailblazer", "かいたくしゃ・ゆえつ"],
  ["ellen", "エレン", "Ellen", "えれん",["エレン・ジョー","えれん・じょー","エレンジョー","えれんじょー"]],
  ["evanescia", "緋英", "Evanescia", "ひえい"],
  ["evernight", "長夜月", "Evernight", "ながよづき"],
  ["feixiao", "飛霄", "Feixiao", "ひしょう"],
  ["firefly", "ホタル", "Firefly", "ほたる"],
  ["fu-xuan", "符玄", "Fu Xuan", "ふげん"],
  ["fugue", "帰忘の流離人", "Fugue", "きぼうのさすらいびと"],
  ["gepard", "ジェパード", "Gepard", "じぇぱーど"],
  ["gilgamesh", "ギルガメッシュ", "Gilgamesh", "ぎるがめっしゅ",["AUO","英雄王"]],
  ["trailblazer-harmony", "開拓者・調和", "Harmony Trailblazer", "かいたくしゃ・ちょうわ"],
  ["himeko", "姫子", "Himeko", "ひめこ"],
  ["himeko-nova", "姫子・旅立ち", "Himeko Nova", "ひめこ・たびだち",["旅姫子","たびひめこ"]],
  ["huohuo", "フォフォ", "Huohuo", "ふぉふぉ"],
  ["hyacine", "ヒアンシー", "Hyacine", "ひあんしー"],
  ["hysilens", "セイレンス", "Hysilens", "せいれんす"],
  ["jade", "ジェイド", "Jade", "じぇいど"],
  ["jiaoqiu", "椒丘", "Jiaoqiu", "しょうきゅう"],
  ["jing-yuan", "景元", "Jing Yuan", "けいげん"],
  ["jingliu", "鏡流", "Jingliu", "けいりゅう"],
  ["kafka", "カフカ", "Kafka", "かふか"],
  ["lingsha", "霊砂", "Lingsha", "れいさ"],
  ["luocha", "羅刹", "Luocha", "らせつ"],
  ["mortenax-blade", "千冶・刃", "Mortenax Blade", "せんや・じん",["せんやじん"]],
  ["mydei", "モーディス", "Mydei", "もーでぃす"],
  ["pearl", "パール", "Pearl", "ぱーる"],
  ["phainon", "ファイノン", "Phainon", "ふぁいのん"],
  ["trailblazer-preservation", "開拓者・存護", "Preservation Trailblazer", "かいたくしゃ・そんご"],
  ["rappa", "乱破", "Rappa", "らんは"],
  ["trailblazer-remembrance", "開拓者・記憶", "Remembrance Trailblazer", "かいたくしゃ・きおく"],
  ["rin-tohsaka", "遠坂凛", "Rin Tohsaka", "とおさかりん"],
  ["robin", "ロビン", "Robin", "ろびん"],
  ["robin-summeretto", "ロビン・夏空の歌", "Robin Summeretto", "ろびん・なつぞらのうた",["水着ロビン","みずぎろびん"]],
  ["ruan-mei", "ルアン・メェイ", "Ruan Mei", "るあん・めぇい",["ルアンメェイ","るあんめぇい"]],
  ["saber", "セイバー", "Saber", "せいばー"],
  ["seele", "ゼーレ", "Seele", "ぜーれ"],
  ["silver-wolf", "銀狼", "Silver Wolf", "ぎんろう"],
  ["silver-wolf-999", "銀狼LV.999", "Silver Wolf LV.999", "ぎんろうれべる999"],
  ["sparkle", "花火", "Sparkle", "はなび"],
  ["sparxie", "火花", "Sparxie", "ひばな"],
  ["sunday", "サンデー", "Sunday", "さんでー"],
  ["the-dahlia", "ダリア", "The Dahlia", "だりあ"],
  ["the-herta", "マダム・ヘルタ", "The Herta", "まだむ・へるた",["マダムヘルタ","まだむへるた"]],
  ["topaz", "トパーズ＆カブ", "Topaz & Numby", "とぱーずあんどかぶ"],
  ["tribbie", "トリビー", "Tribbie", "とりびー"],
  ["welt", "ヴェルト", "Welt", "ゔぇると"],
  ["yanqing", "彦卿", "Yanqing", "げんきょう"],
  ["yao-guang", "爻光", "Yao Guang", "こうこう"],
  ["yunli", "雲璃", "Yunli", "うんり"],

  ["arlan", "アーラン", "Arlan", "あーらん"],
  ["asta", "アスター", "Asta", "あすたー"],
  ["dan-heng", "丹恒", "Dan Heng", "たんこう"],
  ["gallagher", "ギャラガー", "Gallagher", "ぎゃらがー"],
  ["guinaifen", "桂乃芬", "Guinaifen", "けいないふん"],
  ["hanya", "寒鴉", "Hanya", "かんあ"],
  ["herta", "ヘルタ", "Herta", "へるた"],
  ["hook", "フック", "Hook", "ふっく"],
  ["luka", "ルカ", "Luka", "るか"],
  ["lynx", "リンクス", "Lynx", "りんくす"],
  ["misha", "ミーシャ", "Misha", "みーしゃ"],
  ["moze", "モゼ", "Moze", "もぜ"],
  ["natasha", "ナターシャ", "Natasha", "なたーしゃ"],
  ["pela", "ペラ", "Pela", "ぺら"],
  ["march7", "三月なのか", "March 7th", "みつきなのか"],
  ["qingque", "青雀", "Qingque", "せいじゃく"],
  ["sampo", "サンポ", "Sampo", "さんぽ"],
  ["serval", "セーバル", "Serval", "せーばる"],
  ["sushang", "素裳", "Sushang", "すしょう"],
  ["march7-hunt", "三月なのか・巡狩", "The Hunt March 7th", "みつきなのか・じゅんしゅ"],
  ["tingyun", "停雲", "Tingyun", "ていうん"],
  ["xueyi", "雪衣", "Xueyi", "せつい"],
  ["yukong", "御空", "Yukong", "ぎょくう"]
];


const characters = characterData.map(
  ([id, name, englishName, reading, customAliases]) => ({
    id,
    name,
    aliases: customAliases !== undefined
      ? customAliases
      : [englishName, reading].filter(Boolean),
    image: "",
    hint: "キャラクター名を思い出してみよう！"
  })
);


/* =================================
   ゲームの状態
================================= */

let solved = new Set();
let elapsed = 0;
let timerInterval = null;
let filterMode = "all";
let timerStarted = false;

const input = document.getElementById("answerInput");
const grid = document.getElementById("characterGrid");
const message = document.getElementById("message");


/* =================================
   名前の比較
================================= */

function normalizeName(name) {
  return name
    .normalize("NFKC")
    .replace(/\s+/g, "")
    .toLowerCase();
}


/* =================================
   保存と読み込み
================================= */

function saveData() {
  localStorage.setItem(
    "solvedCharacters",
    JSON.stringify([...solved])
  );

  localStorage.setItem(
    "quizElapsed",
    String(elapsed)
  );
}

function loadData() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("solvedCharacters") || "[]"
    );

    // 以前の開拓者の記録を引き継ぐ
    const migrated = saved.map(id =>
      id === "stelle" ? "trailblazer-destruction" : id
    );

    solved = new Set(
      migrated.filter(id =>
        characters.some(character => character.id === id)
      )
    );

    elapsed = Math.max(
      0,
      Number(localStorage.getItem("quizElapsed")) || 0
    );

  } catch {
    solved = new Set();
    elapsed = 0;
  }
}


/* =================================
   タイマー
================================= */

function startTimer() {
  if (timerInterval !== null) return;

  timerStarted = true;

  timerInterval = setInterval(() => {
    elapsed++;
    updateStatus();
    saveData();
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    String(minutes).padStart(2, "0") +
    ":" +
    String(secs).padStart(2, "0")
  );
}


/* =================================
   進行状況
================================= */

function updateStatus() {
  document.getElementById("progress").textContent =
    `${solved.size} / ${characters.length}`;

  document.getElementById("remaining").textContent =
    `残り ${characters.length - solved.size}`;

  document.getElementById("timer").textContent =
    formatTime(elapsed);

  if (solved.size === characters.length) {
    stopTimer();

    message.textContent =
      `全問正解！クリアタイム ${formatTime(elapsed)}`;

    message.className = "message success";
  }
}


/* =================================
   キャラクター表示
================================= */

function renderCharacters() {
  grid.innerHTML = "";

  characters.forEach((character, index) => {
    const isSolved = solved.has(character.id);

    if (filterMode === "solved" && !isSolved) return;
    if (filterMode === "unsolved" && isSolved) return;

    const card = document.createElement("div");

    card.className =
      "character-card" +
      (isSolved ? "" : " unsolved");

    const number = document.createElement("span");
    number.className = "character-number";
    number.textContent = String(index + 1).padStart(3, "0");

    card.appendChild(number);

    if (isSolved && character.image) {
      const img = document.createElement("img");
      img.src = character.image;
      img.alt = character.name;
      card.appendChild(img);
    }

    const name = document.createElement("div");
    name.className = "character-name";
    name.textContent = isSolved ? character.name : "？？？";

    card.appendChild(name);
    grid.appendChild(card);
  });
}


/* =================================
   回答判定
================================= */

function submitAnswer() {
  const answer = normalizeName(input.value);

  if (!answer) return;

  if (!timerStarted) {
    startTimer();
  }

  const character = characters.find(character => {
    if (solved.has(character.id)) return false;

    const names = [
      character.name,
      ...character.aliases
    ];

    return names.some(name =>
      normalizeName(name) === answer
    );
  });

  if (character) {
    solved.add(character.id);

    message.textContent =
      `正解！ ${character.name} を解放しました！`;

    message.className = "message success";

    input.value = "";

    saveData();
    renderCharacters();
    updateStatus();

  } else {
    message.textContent =
      "不正解！もう一度挑戦してみよう！";

    message.className = "message error";
  }

  input.focus();
}


/* =================================
   ヒント
================================= */

function showHint() {
  const remaining = characters.filter(character =>
    !solved.has(character.id)
  );

  if (remaining.length === 0) return;

  const random =
    remaining[Math.floor(Math.random() * remaining.length)];

  message.textContent = "ヒント：" + random.hint;
  message.className = "message";
}


/* =================================
   表示切り替え
================================= */

function showSolved() {
  filterMode = "solved";
  renderCharacters();
}

function showUnsolved() {
  filterMode = "unsolved";
  renderCharacters();
}

function showAll() {
  filterMode = "all";
  renderCharacters();
}


/* =================================
   リセット
================================= */

function restartQuiz() {
  if (!confirm("最初からやり直しますか？")) return;

  stopTimer();

  solved = new Set();
  elapsed = 0;
  timerStarted = false;
  filterMode = "all";

  localStorage.removeItem("solvedCharacters");
  localStorage.removeItem("quizElapsed");

  input.value = "";

  message.textContent = "新しい挑戦を始めましょう！";
  message.className = "message";

  renderCharacters();
  updateStatus();
}


/* =================================
   シェア
================================= */

async function shareResult() {
  const result =
    `崩壊スターレイルクイズ\n` +
    `正解数：${solved.size}/${characters.length}\n` +
    `タイム：${formatTime(elapsed)}`;

  try {
    if (navigator.share) {
      await navigator.share({
        title: "崩壊スターレイルクイズ",
        text: result
      });
    } else {
      await navigator.clipboard.writeText(result);
      message.textContent = "結果をコピーしました！";
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      message.textContent = "シェアできませんでした。";
    }
  }
}


/* =================================
   ボタン
================================= */

document.getElementById("answerButton")
  .addEventListener("click", submitAnswer);

input.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    submitAnswer();
  }
});

document.getElementById("hintButton")
  .addEventListener("click", showHint);

document.getElementById("solvedButton")
  .addEventListener("click", showSolved);

document.getElementById("unsolvedButton")
  .addEventListener("click", showUnsolved);

document.getElementById("allButton")
  .addEventListener("click", showAll);

document.getElementById("restartButton")
  .addEventListener("click", restartQuiz);

document.getElementById("shareButton")
  .addEventListener("click", shareResult);


/* =================================
   起動
================================= */

loadData();
renderCharacters();
updateStatus();

/* =================================
   キャラクター画像の自動取得
================================= */

async function loadCharacterImages() {
  const apiUrl =
    "https://vizualabstract.github.io/StarRailStaticAPI/db/en/characters.json";

  const imageBase =
    "https://vizualabstract.github.io/StarRailStaticAPI/assets/";

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("画像データを取得できませんでした");
    }

    const data = await response.json();
    const apiCharacters = Object.values(data);

    characters.forEach(character => {
      const match = apiCharacters.find(apiCharacter =>
        character.aliases.some(alias =>
          alias.toLowerCase().replace(/[^a-z0-9]/g, "") ===
          apiCharacter.name.toLowerCase().replace(/[^a-z0-9]/g, "")
        )
      );

      if (match && match.icon) {
  character.image = imageBase + match.icon;
}
    });

    renderCharacters();

  } catch (error) {
    console.error("画像取得エラー:", error);
    message.textContent =
      "画像を取得できませんでした。時間をおいて再読み込みしてください。";
  }
}

loadCharacterImages();