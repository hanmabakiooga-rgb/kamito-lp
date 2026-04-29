const latin = "var(--font-latin), 'Cormorant Garamond', serif";

interface ProcessStep {
  title: string;
  desc: string;
}

interface GalleryItem {
  alt: string;
  bg: string;
  accent: string;
}

interface SpecRow {
  label: string;
  value: string;
}

export interface LineInfo {
  id: string;
  name: string;
  nameJa: string;
  tagline: string;
  heroSub: string;
  heroBg: string;
  heroTextColor: string;
  price: string;
  priceColor: string;
  description: string;
  specs: SpecRow[];
  process: ProcessStep[];
  gallery: GalleryItem[];
}

export const lineData: Record<string, LineInfo> = {
  haku: {
    id: "haku",
    name: "haku",
    nameJa: "白",
    tagline: "凹凸が語る、静かな存在感。",
    heroSub: "Letterpress — 活版印刷",
    heroBg: "#f5f0e8",
    heroTextColor: "var(--ink)",
    price: "¥38,000〜",
    priceColor: "var(--copper)",
    description:
      "活版印刷は、活字や樹脂版を紙に押しつけて刷る、最も古い印刷技法のひとつ。インクが紙に沈み込み、指先で辿れるほどの凹凸を生む。デジタル印刷では決して再現できない「触れてわかる」質感が、渡した瞬間に記憶へ刻まれる。",
    specs: [
      { label: "サイズ", value: "91×55mm（日本標準）/ 85×49mm（EU）/ カスタム対応" },
      { label: "用紙", value: "コットンパール / クレインレトラ / ハーフエア 等" },
      { label: "印刷方式", value: "活版印刷（凸版）/ 空押し（エンボス）" },
      { label: "最小ロット", value: "100枚〜" },
      { label: "納期目安", value: "約2〜3週間" },
    ],
    process: [
      {
        title: "データ入稿・確認",
        desc: "デザインデータをお送りいただき、活版印刷に適した線幅・面積を確認。必要に応じて調整のご提案をします。",
      },
      {
        title: "凸版の製作",
        desc: "デザインに合わせた樹脂版を作成。文字の太さ、余白のバランスが仕上がりを左右する繊細な工程です。",
      },
      {
        title: "活版印刷",
        desc: "職人が圧力とインク量を一枚一枚調整しながら刷る。紙に活字が沈み込む、あの独特の凹凸が生まれる瞬間です。",
      },
      {
        title: "検品・出荷",
        desc: "全数検品の後、丁寧に梱包してお届け。凹凸の深さ、インクの乗りをすべて目視で確認します。",
      },
    ],
    gallery: [
      { alt: "haku — コットンパール・活版", bg: "#f5f0e8", accent: "#c4b7a3" },
      { alt: "haku — 空押し・グレージュ", bg: "#e8e4dc", accent: "#b5ada1" },
      { alt: "haku — ストライプエンボス", bg: "#d4cfc7", accent: "#a8a098" },
      { alt: "haku — ダブルフェイス", bg: "#ede8e0", accent: "#c9bfb2" },
    ],
  },

  en: {
    id: "en",
    name: "en",
    nameJa: "円",
    tagline: "輪郭が、名前を語る。",
    heroSub: "Die-cut — ダイカット",
    heroBg: "#2d2926",
    heroTextColor: "var(--ivory)",
    price: "¥50,000〜",
    priceColor: "var(--copper)",
    description:
      "ダイカットは、金属の刃型で紙を打ち抜く加工技術。矩形という名刺の「常識」を超え、楕円、アーチ、角丸——輪郭そのものがブランドのアイデンティティになる。型から作るからこそ、他の誰とも被らない一枚が手に入る。",
    specs: [
      { label: "形状", value: "楕円 / 角丸正方形 / アーチ型 / フリーシェイプ" },
      { label: "用紙", value: "マットコート / 上質紙 / コットン系 等" },
      { label: "印刷方式", value: "デジタル印刷（高精細）" },
      { label: "最小ロット", value: "100枚〜" },
      { label: "納期目安", value: "約3〜4週間（刃型製作含む）" },
    ],
    process: [
      {
        title: "形状デザイン",
        desc: "楕円、角丸、アーチ——名刺の輪郭そのものをデザインします。ブランドの世界観に合わせた形状をご提案することも可能です。",
      },
      {
        title: "刃型の製作",
        desc: "オリジナルの抜き型を一から作成。一度作った刃型は保管され、追加発注時にも再利用できます。",
      },
      {
        title: "印刷・型抜き",
        desc: "高精細デジタル印刷の後、プレス機で一枚一枚正確に型抜き。断面の美しさまでこだわります。",
      },
      {
        title: "検品・出荷",
        desc: "型抜きの精度、断面の滑らかさを全数確認。形が命のラインだからこそ、検品に妥協はありません。",
      },
    ],
    gallery: [
      { alt: "en — 楕円ダイカット", bg: "#2d2926", accent: "#5a524a" },
      { alt: "en — 角丸正方形", bg: "#3a3530", accent: "#6a6058" },
      { alt: "en — アーチ型", bg: "#262320", accent: "#4a4540" },
      { alt: "en — フリーシェイプ", bg: "#332e2a", accent: "#5e5650" },
    ],
  },

  kiza: {
    id: "kiza",
    name: "kiza",
    nameJa: "煌",
    tagline: "光と影で、格を刻む。",
    heroSub: "Foil Stamping — 箔押し",
    heroBg: "#1a1714",
    heroTextColor: "var(--ivory)",
    price: "¥44,000〜",
    priceColor: "var(--gold)",
    description:
      "箔押しは、熱と圧力で金属箔を紙に転写する加工。濃色のボードに光る箔文字が浮かび上がる様は、他の印刷技法では到達できない存在感を放つ。KAMITOのkizaラインはフルカスタム対応——箔の種類、紙の色、加工の組み合わせに制限はない。",
    specs: [
      { label: "箔種", value: "ゴールド / シルバー / ピンクゴールド / マットゴールド 等" },
      { label: "用紙", value: "濃色ボード（ブラック / ネイビー / ダークグレー）" },
      { label: "加工", value: "箔押し（ホットスタンプ）/ エンボス併用可" },
      { label: "対応", value: "フルカスタム（要見積もり）" },
      { label: "納期目安", value: "約3〜4週間" },
    ],
    process: [
      {
        title: "デザイン・箔選定",
        desc: "ゴールド、シルバー、ピンクゴールド——数十種類の箔サンプルからブランドに最適な輝きを選びます。",
      },
      {
        title: "箔押し版の製作",
        desc: "真鍮を彫刻し、箔押し専用の凸版を作成。文字の繊細なセリフまで再現する精度が求められます。",
      },
      {
        title: "箔押し加工",
        desc: "温度と圧力を精密に管理し、箔を紙に転写。濃色ボードの上で箔が静かに輝く、kizaの核心となる工程です。",
      },
      {
        title: "検品・出荷",
        desc: "箔の定着、光沢のムラ、エッジの鮮明さを一枚一枚確認。妥協のない品質でお届けします。",
      },
    ],
    gallery: [
      { alt: "kiza — ゴールド箔押し", bg: "#1a1714", accent: "#c9a96e" },
      { alt: "kiza — シルバー箔押し", bg: "#0f0e0c", accent: "#a8a8a8" },
      { alt: "kiza — ピンクゴールド箔", bg: "#1e1614", accent: "#d4a06e" },
      { alt: "kiza — マットゴールド", bg: "#161412", accent: "#8a7a5a" },
    ],
  },
};

export const lineIds = Object.keys(lineData);
