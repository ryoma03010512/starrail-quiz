/* =================================
   キャラクターデータ
   96キャラクター形態
================================= */


const characterData = [
  ["acheron", "黄泉", "Acheron", "よみ"],
  ["aeon-aha", "アッハ", "Aeon Aha", "あっは",["星神アッハ", "あいおーんあっは","あっは"]],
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

const releaseDates = {
  // 星5
  "acheron": "2024-03-27",
  "aeon-aha": "2026-11-11",
  "aglaea": "2025-02-05",
  "anaxa": "2025-04-30",
  "archer": "2025-07-11",
  "argenti": "2023-12-06",
  "ashveil": "2026-03-25",
  "astra-yao": "2026-12-23",
  "aventurine": "2024-04-17",
  "aventurine-waveflair": "2026-09-12",
  "bailu": "2023-04-26",
  "black-swan": "2024-02-06",
  "blade": "2023-07-19",
  "boothill": "2024-05-29",
  "bronya": "2023-04-26",
  "castorice": "2025-04-09",
  "cerydra": "2025-09-02",
  "cipher": "2025-06-11",
  "clara": "2023-04-26",
  "cyrene": "2025-11-05",
  "dan-heng-il": "2023-08-30",
  "dan-heng-permansor": "2025-10-15",
  "trailblazer-destruction": "2023-04-26",
  "dr-ratio": "2024-01-17",
  "trailblazer-elation": "2026-02-13",
  "ellen": "2026-12-23",
  "evanescia": "2026-05-13",
  "evernight": "2025-09-24",
  "feixiao": "2024-09-10",
  "firefly": "2024-06-19",
  "fu-xuan": "2023-09-20",
  "fugue": "2024-12-25",
  "gepard": "2023-04-26",
  "gilgamesh": "2026-07-24",
  "trailblazer-harmony": "2024-05-08",
  "himeko": "2023-04-26",
  "himeko-nova": "2026-07-15",
  "huohuo": "2023-11-15",
  "hyacine": "2025-05-21",
  "hysilens": "2025-08-13",
  "jade": "2024-07-10",
  "jiaoqiu": "2024-08-21",
  "jing-yuan": "2023-05-17",
  "jingliu": "2023-10-11",
  "kafka": "2023-08-09",
  "lingsha": "2024-10-02",
  "luocha": "2023-06-28",
  "mortenax-blade": "2026-06-01",
  "mydei": "2025-03-19",
  "pearl": "2026-09-28",
  "phainon": "2025-07-02",
  "trailblazer-preservation": "2023-04-26",
  "rappa": "2024-10-23",
  "trailblazer-remembrance": "2025-01-15",
  "rin-tohsaka": "2026-07-24",
  "robin": "2024-05-08",
  "robin-summeretto": "2026-08-26",
  "ruan-mei": "2023-12-27",
  "saber": "2025-07-11",
  "seele": "2023-04-26",
  "silver-wolf": "2023-06-07",
  "silver-wolf-999": "2026-04-22",
  "sparkle": "2024-02-29",
  "sparxie": "2026-03-03",
  "sunday": "2024-12-04",
  "the-dahlia": "2025-12-17",
  "the-herta": "2025-01-15",
  "topaz": "2023-10-27",
  "tribbie": "2025-02-26",
  "welt": "2023-04-26",
  "yanqing": "2023-04-26",
  "yao-guang": "2026-02-13",
  "yunli": "2024-07-31",

  // 星4
  "arlan": "2023-04-26",
  "asta": "2023-04-26",
  "dan-heng": "2023-04-26",
  "gallagher": "2024-03-27",
  "guinaifen": "2023-10-27",
  "hanya": "2023-12-06",
  "herta": "2023-04-26",
  "hook": "2023-04-26",
  "luka": "2023-08-09",
  "lynx": "2023-09-20",
  "misha": "2024-02-06",
  "moze": "2024-09-10",
  "natasha": "2023-04-26",
  "pela": "2023-04-26",
  "march7": "2023-04-26",
  "qingque": "2023-04-26",
  "sampo": "2023-04-26",
  "serval": "2023-04-26",
  "sushang": "2023-04-26",
  "march7-hunt": "2024-07-31",
  "tingyun": "2023-04-26",
  "xueyi": "2023-12-27",
  "yukong": "2023-06-28"
};


// 星5と星4の境目を見つける
const fourStarStart = characterData.findIndex(
  ([id]) => id === "arlan"
);

// 星5と星4をそれぞれ実装日順に並べる
const fiveStarData = characterData
  .slice(0, fourStarStart)
  .sort((a, b) =>
    (releaseDates[a[0]] || "9999-12-31")
      .localeCompare(releaseDates[b[0]] || "9999-12-31")
  );

const fourStarData = characterData
  .slice(fourStarStart)
  .sort((a, b) =>
    (releaseDates[a[0]] || "9999-12-31")
      .localeCompare(releaseDates[b[0]] || "9999-12-31")
  );


// 並べたデータからキャラクターを作成
const characters = [
  ...fiveStarData.map(data => ({ data, rarity: 5 })),
  ...fourStarData.map(data => ({ data, rarity: 4 }))
].map(
  ({ data, rarity }) => {
    const [id, name, englishName, reading, customAliases] = data;

    return {
      id,
      name,
      rarity,
      aliases: [
        englishName,
        reading,
        ...(customAliases || [])
      ].filter(Boolean),
      image: "",
      hint: "キャラクター名を思い出してみよう！"
    };
  }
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
      (isSolved ? " solved" : " unsolved") +
      (isSolved && character.rarity === 5 ? " rarity-5" : "") +
      (isSolved && character.rarity === 4 ? " rarity-4" : "");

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
  const shareUrl =
    "https://stella-archive.github.io/starrail-quiz/";

  const shareText =
    `崩壊スターレイルクイズ\n` +
    `正解数：${solved.size}/${characters.length}\n` +
    `タイム：${formatTime(elapsed)}\n\n` +
    `クイズに挑戦してみよう！`;

  const shareData = {
    title: "Character Name Quiz",
    text: shareText,
    url: shareUrl
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") {
        message.textContent = "共有できませんでした。";
      }
    }
  } else {
    try {
      await navigator.clipboard.writeText(
        `${shareText}\n${shareUrl}`
      );
      message.textContent =
        "共有用の結果をコピーしたよ！";
    } catch (error) {
      message.textContent =
        "コピーできませんでした。";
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
const manualImageIds = {
  "開拓者・壊滅": "8002",
  
};


async function loadCharacterImages() {
  const imageBase =
    "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/";

  const apiUrl =
    "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/index_new/jp/characters.json";

  try {
    // 日本語キャラクターデータを取得
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("キャラクターデータを取得できませんでした");
    }

    const data = await response.json();
    const apiCharacters = Object.values(data);

    console.log("APIのキャラ数:", apiCharacters.length);

    // 名前を比較しやすくする
    const normalizeForImage = value =>
      String(value || "")
        .toLowerCase()
        .replace(/[\s\p{P}\p{S}]/gu, "");

    const missingCharacters = [];

    characters.forEach(character => {
      // 日本語名・英語名・読み方・追加別名を照合
      const names = [
        character.name,
        ...character.aliases
      ].map(normalizeForImage);

      const match = apiCharacters.find(apiCharacter => {
        const apiName = normalizeForImage(apiCharacter.name);
        return names.includes(apiName);
      });

      if (match && match.icon) {
        character.image = imageBase + match.icon;
      } else {
        missingCharacters.push(character.name);
      }

      if (character.name === "三月なのか・巡狩") {
  character.image = imageBase + "icon/character/1224.png";
}

// 開拓者の別形態の画像を指定
const manualImagePaths = {
  "開拓者・存護": "icon/character/8004.png",
  "開拓者・調和": "icon/character/8006.png",
  "開拓者・記憶": "icon/character/8008.png",
  "開拓者・愉悦": "icon/character/8010.png"
};

if (manualImagePaths[character.name]) {
  character.image = imageBase + manualImagePaths[character.name];
}
      // 開拓者・壊滅の画像は今まで通り指定
      if (character.id === "trailblazer-destruction") {
        character.image = imageBase + "icon/character/8002.png";
      }
    });

    console.log("画像取得完了！");
    console.log("画像が見つからなかったキャラ:", missingCharacters);

    renderCharacters();

  } catch (error) {
    console.error("画像取得エラー:", error);

    message.textContent =
      "画像を取得できませんでした。時間をおいて再読み込みしてください。";
  }
}

loadCharacterImages();
