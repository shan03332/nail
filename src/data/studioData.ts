export type ScreenRoute =
  | 'cover'
  | 'directory'
  | 'artists'
  | 'portfolio-claire'
  | 'portfolio-mina'
  | 'portfolio-yuna'
  | 'pricing'
  | 'schedule'
  | 'location';

export type ArtistId = 'claire' | 'mina' | 'yuna';

export interface PortfolioWork {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  priceNum: number;
  category: string;
  categoryLabel: string;
  image: string;
  alt: string;
}

export interface ArtistProfile {
  id: ArtistId;
  name: string;
  styleTag: string;
  styleKey: 'minimal' | 'syrup' | 'cateye';
  isPrimaryTag?: boolean;
  experience: string;
  rating: string;
  reviewCount: number;
  worksCount: number;
  roleLocation: string;
  bio: string;
  shortBio: string;
  nextSlot: string;
  signatureLabel: string;
  startingPrice: string;
  footerSummary: string;
  avatar: string;
  featuredImage: string;
  filterTabs: { key: string; label: string }[];
  works: PortfolioWork[];
}

export interface PriceItem {
  id: string;
  name: string;
  badge?: string;
  description: string;
  price: string;
  priceNum: number;
}

export interface PriceCategory {
  key: 'gel' | 'repair' | 'care';
  label: string;
  title: string;
  subtitle: string;
  items: PriceItem[];
}

export interface BookingRecord {
  id: string;
  artistName: string;
  date: string;
  time: string;
  serviceName: string;
  servicePrice: string;
  customerName: string;
  customerPhone: string;
  note: string;
  createdAt: string;
}

const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;

export const COVER_HERO_IMAGE = img('cover-hero.jpg');

export const ARTISTS: ArtistProfile[] = [
  {
    id: 'claire',
    name: 'Claire Lin',
    styleTag: '奶油極簡風',
    styleKey: 'minimal',
    isPrimaryTag: true,
    experience: '資歷 5 年',
    rating: '4.9',
    reviewCount: 128,
    worksCount: 42,
    roleLocation: '極簡奶油風格主理人 · 台北市大安區',
    bio: '擅長低飽和奶油單色、微法式線條與透感暈染，注重指緣保養與自然甲型修飾，為日常留下剛剛好的一抹溫柔。',
    shortBio: '擅長低飽和奶油單色、微法式線條與自然甲型修飾，呈現耐看靜謐的日常質感。',
    nextSlot: '今日 14:30',
    signatureLabel: '單色 · 微法式',
    startingPrice: '單色 NT$ 1,280 起',
    footerSummary: '單色凝膠 · 含基礎保養',
    avatar: img('claire-1.jpg'),
    featuredImage: img('claire-1.jpg'),
    filterTabs: [
      { key: 'all', label: '全部作品 (6)' },
      { key: 'solid', label: '單色透感' },
      { key: 'french', label: '微法式' },
      { key: 'accent', label: '極簡點綴' },
    ],
    works: [
      {
        id: 'claire-1',
        title: '奶霜燕麥單色',
        subtitle: '60 分鐘 · 含保養',
        price: 'NT$ 1,280',
        priceNum: 1280,
        category: 'solid',
        categoryLabel: '單色透感',
        image: img('claire-1.jpg'),
        alt: '奶霜燕麥單色凝膠',
      },
      {
        id: 'claire-2',
        title: '極簡象牙微法式',
        subtitle: '75 分鐘 · 顯白修長',
        price: 'NT$ 1,480',
        priceNum: 1480,
        category: 'french',
        categoryLabel: '微法式',
        image: img('claire-2.jpg'),
        alt: '極簡象牙微法式',
      },
      {
        id: 'claire-3',
        title: '透感蜜桃糖漿裸',
        subtitle: '60 分鐘 · 氣色透亮',
        price: 'NT$ 1,320',
        priceNum: 1320,
        category: 'solid',
        categoryLabel: '單色透感',
        image: img('mina-1.jpg'),
        alt: '透感蜜桃糖漿裸',
      },
      {
        id: 'claire-4',
        title: '奶油珍珠點綴',
        subtitle: '80 分鐘 · 精緻飾品',
        price: 'NT$ 1,580',
        priceNum: 1580,
        category: 'accent',
        categoryLabel: '極簡點綴',
        image: img('cover-hero.jpg'),
        alt: '奶油珍珠點綴',
      },
      {
        id: 'claire-5',
        title: '燕麥拿鐵暈染',
        subtitle: '85 分鐘 · 手繪漸層',
        price: 'NT$ 1,650',
        priceNum: 1650,
        category: 'accent',
        categoryLabel: '極簡點綴',
        image: img('yuna-1.jpg'),
        alt: '燕麥拿鐵水彩暈染',
      },
      {
        id: 'claire-6',
        title: '柔霧暖沙單色',
        subtitle: '60 分鐘 · 絲絨霧面',
        price: 'NT$ 1,350',
        priceNum: 1350,
        category: 'solid',
        categoryLabel: '單色透感',
        image: img('yuna-6.jpg'),
        alt: '柔霧暖沙單色',
      },
    ],
  },
  {
    id: 'mina',
    name: 'Mina Wu',
    styleTag: '日系透感暈染',
    styleKey: 'syrup',
    experience: '資歷 4 年',
    rating: '4.8',
    reviewCount: 96,
    worksCount: 36,
    roleLocation: '日系透感暈染美甲師 · 台北市大安區',
    bio: '擅長日系糖漿透色、腮紅漸層與水彩琥珀暈染，打造清透有空氣感的指尖光澤，讓手部線條更顯柔嫩修長。',
    shortBio: '擅長日系糖漿透色、腮紅漸層與水彩琥珀暈染，打造清透有空氣感的指尖光澤。',
    nextSlot: '今日 17:30',
    signatureLabel: '糖漿 · 腮紅暈染',
    startingPrice: '暈染 NT$ 1,480 起',
    footerSummary: '日系暈染 · 含基礎保養',
    avatar: img('mina-1.jpg'),
    featuredImage: img('mina-1.jpg'),
    filterTabs: [
      { key: 'all', label: '全部作品 (6)' },
      { key: 'syrup', label: '糖漿透色' },
      { key: 'marbling', label: '水彩暈染' },
      { key: 'shell', label: '貝殼光澤' },
    ],
    works: [
      {
        id: 'mina-1',
        title: '蜜桃琥珀光暈',
        subtitle: '75 分鐘 · 糖漿透感',
        price: 'NT$ 1,480',
        priceNum: 1480,
        category: 'syrup',
        categoryLabel: '糖漿透色',
        image: img('mina-1.jpg'),
        alt: '蜜桃琥珀光暈',
      },
      {
        id: 'mina-2',
        title: '日系腮紅漸層',
        subtitle: '75 分鐘 · 好氣色款',
        price: 'NT$ 1,520',
        priceNum: 1520,
        category: 'syrup',
        categoryLabel: '糖漿透色',
        image: img('mina-2.jpg'),
        alt: '日系腮紅漸層',
      },
      {
        id: 'mina-3',
        title: '蜂蜜琥珀流沙',
        subtitle: '85 分鐘 · 玻璃光澤',
        price: 'NT$ 1,680',
        priceNum: 1680,
        category: 'marbling',
        categoryLabel: '水彩暈染',
        image: img('yuna-3.jpg'),
        alt: '蜂蜜琥珀流沙',
      },
      {
        id: 'mina-4',
        title: '燕麥奶碎貝殼',
        subtitle: '80 分鐘 · 天然貝片',
        price: 'NT$ 1,580',
        priceNum: 1580,
        category: 'shell',
        categoryLabel: '貝殼光澤',
        image: img('claire-1.jpg'),
        alt: '燕麥奶碎貝殼',
      },
      {
        id: 'mina-5',
        title: '日系水墨煙嵐',
        subtitle: '85 分鐘 · 空氣感暈染',
        price: 'NT$ 1,650',
        priceNum: 1650,
        category: 'marbling',
        categoryLabel: '水彩暈染',
        image: img('yuna-6.jpg'),
        alt: '日系水墨煙嵐',
      },
      {
        id: 'mina-6',
        title: '玫瑰烏龍糖漿',
        subtitle: '65 分鐘 · 果凍透亮',
        price: 'NT$ 1,380',
        priceNum: 1380,
        category: 'syrup',
        categoryLabel: '糖漿透色',
        image: img('cover-hero.jpg'),
        alt: '玫瑰烏龍糖漿',
      },
    ],
  },
  {
    id: 'yuna',
    name: 'Yuna Chen',
    styleTag: '復古貓眼法式',
    styleKey: 'cateye',
    experience: '資歷 6 年',
    rating: '5.0',
    reviewCount: 142,
    worksCount: 48,
    roleLocation: '復古貓眼法式美甲師 · 台北市大安區',
    bio: '擅長絲絨香檳貓眼、古銅金屬細線條與琥珀玳瑁紋理，在低調暖棕色調中展現細緻的光影流動與復古氣場。',
    shortBio: '擅長絲絨香檳貓眼、古銅金屬細線條與個性幾何法式，低調中帶有精緻光影。',
    nextSlot: '明日 11:00',
    signatureLabel: '絲絨貓眼 · 金屬法式',
    startingPrice: '貓眼 NT$ 1,550 起',
    footerSummary: '復古貓眼 · 含基礎保養',
    avatar: img('yuna-1.jpg'),
    featuredImage: img('yuna-1.jpg'),
    filterTabs: [
      { key: 'all', label: '全部作品 (6)' },
      { key: 'cateye', label: '絲絨貓眼' },
      { key: 'metallic', label: '金屬法式' },
      { key: 'vintage', label: '復古玳瑁' },
    ],
    works: [
      {
        id: 'yuna-1',
        title: '香檳金絲絨貓眼',
        subtitle: '75 分鐘 · 細膩磁粉',
        price: 'NT$ 1,550',
        priceNum: 1550,
        category: 'cateye',
        categoryLabel: '絲絨貓眼',
        image: img('yuna-1.jpg'),
        alt: '香檳金絲絨貓眼',
      },
      {
        id: 'yuna-2',
        title: '古銅金微法式',
        subtitle: '75 分鐘 · 鏡面細邊',
        price: 'NT$ 1,580',
        priceNum: 1580,
        category: 'metallic',
        categoryLabel: '金屬法式',
        image: img('yuna-2.jpg'),
        alt: '古銅金微法式',
      },
      {
        id: 'yuna-3',
        title: '濃郁摩卡絲絨',
        subtitle: '70 分鐘 · 顯白暖棕',
        price: 'NT$ 1,550',
        priceNum: 1550,
        category: 'cateye',
        categoryLabel: '絲絨貓眼',
        image: img('yuna-3.jpg'),
        alt: '濃郁摩卡絲絨',
      },
      {
        id: 'yuna-4',
        title: '復古琥珀玳瑁',
        subtitle: '90 分鐘 · 金箔點綴',
        price: 'NT$ 1,780',
        priceNum: 1780,
        category: 'vintage',
        categoryLabel: '復古玳瑁',
        image: img('mina-1.jpg'),
        alt: '復古琥珀玳瑁',
      },
      {
        id: 'yuna-5',
        title: '立體香檳金線條',
        subtitle: '85 分鐘 · 幾何流線',
        price: 'NT$ 1,650',
        priceNum: 1650,
        category: 'metallic',
        categoryLabel: '金屬法式',
        image: img('claire-2.jpg'),
        alt: '立體香檳金線條',
      },
      {
        id: 'yuna-6',
        title: '橄欖灰絲絨貓眼',
        subtitle: '75 分鐘 · 高級霧光',
        price: 'NT$ 1,550',
        priceNum: 1550,
        category: 'cateye',
        categoryLabel: '絲絨貓眼',
        image: img('yuna-6.jpg'),
        alt: '冷調橄欖絲絨貓眼',
      },
    ],
  },
];

export const PRICE_CATEGORIES: PriceCategory[] = [
  {
    key: 'gel',
    label: '凝膠造型',
    title: '凝膠造型',
    subtitle: '含基礎保養・建構',
    items: [
      {
        id: 'gel-solid',
        name: '單色凝膠',
        badge: '人氣經典',
        description: '約 60 分鐘 · 可選奶油透色或絲絨霧面',
        price: 'NT$ 1,280',
        priceNum: 1280,
      },
      {
        id: 'gel-cateye',
        name: '貓眼凝膠',
        description: '約 75 分鐘 · 絲絨磁粉／晶石貓眼任選',
        price: 'NT$ 1,550',
        priceNum: 1550,
      },
      {
        id: 'gel-mirror',
        name: '鏡面極光',
        description: '約 75 分鐘 · 香檳金／古銅／極光粉',
        price: 'NT$ 1,620',
        priceNum: 1620,
      },
      {
        id: 'gel-custom',
        name: '自由設計',
        description: '約 100 分鐘 · 手繪暈染與飾品客製',
        price: 'NT$ 1,880 起',
        priceNum: 1880,
      },
    ],
  },
  {
    key: 'repair',
    label: '延甲與補甲',
    title: '延甲與補甲',
    subtitle: '輕薄自然弧度',
    items: [
      {
        id: 'repair-full',
        name: '全手延甲',
        description: '約 60 分鐘 · 十指輕薄凝膠延長塑型',
        price: 'NT$ 1,200',
        priceNum: 1200,
      },
      {
        id: 'repair-single',
        name: '單指延甲',
        description: '約 15 分鐘 · 針對短甲單指調整一致長度',
        price: 'NT$ 150 / 指',
        priceNum: 150,
      },
      {
        id: 'repair-fix',
        name: '斷甲補甲',
        description: '約 10 分鐘 · 真甲裂痕修護與加固',
        price: 'NT$ 120 / 指',
        priceNum: 120,
      },
    ],
  },
  {
    key: 'care',
    label: '保養與卸甲',
    title: '基礎保養與卸甲',
    subtitle: '溫和不傷甲面',
    items: [
      {
        id: 'care-hand',
        name: '手部基礎保養',
        description: '約 40 分鐘 · 修型、甘皮護理與指緣滋潤',
        price: 'NT$ 650',
        priceNum: 650,
      },
      {
        id: 'care-foot',
        name: '足部深層保養',
        description: '約 50 分鐘 · 溫水足浴、去角質與保濕',
        price: 'NT$ 950',
        priceNum: 950,
      },
      {
        id: 'care-remove-redo',
        name: '本店卸甲續作',
        description: '約 25 分鐘 · 搭配當次凝膠造型優惠價',
        price: 'NT$ 300',
        priceNum: 300,
      },
      {
        id: 'care-remove-only',
        name: '純卸甲含保養',
        description: '約 40 分鐘 · 他店卸甲續作 NT$ 450',
        price: 'NT$ 600',
        priceNum: 600,
      },
    ],
  },
];

export const JANUARY_2027_DAYS = Array.from({ length: 31 }, (_, i) => {
  const day = i + 1;
  const dateObj = new Date(2027, 0, day);
  const weekdayIndex = dateObj.getDay(); // 0=Sun, 2=Tue
  const isClosed = day === 1 || weekdayIndex === 2;
  const isFull = day === 9 || day === 16;
  return {
    day,
    weekdayIndex,
    isClosed,
    isFull,
    available: !isClosed && !isFull,
  };
});

export const TIME_SLOTS: { time: string; defaultFull?: boolean }[] = [
  { time: '11:00' },
  { time: '14:30' },
  { time: '17:30' },
  { time: '19:30', defaultFull: true },
];

export const STUDIO_INFO = {
  brand: 'Sence Nail',
  subtitle: '在指尖留白，感受奶油般的溫柔與鬆弛日常',
  established: 'Taipei · Est. 2024',
  hours: '11:00 – 20:30 · 週二公休',
  hoursFull: '11:00 – 20:30（週二公休）',
  addressShort: '敦化南路一段 161 巷 18 號 2F',
  addressFull: '台北市大安區敦化南路一段 161 巷 18 號 2F',
  transit: '忠孝敦化站 2 號出口 4 分鐘',
  phone: '02-2771-8492',
  lineHandle: '@sencenail',
  igHandle: '@sence.nail',
};
