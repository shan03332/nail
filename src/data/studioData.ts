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

export const COVER_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAwlICUgSMqfSsva2Uy0jqxm53OIl6Z3_kT3XdrAQe8tQgm-AaAt5rTVln8KejlH5xkbIAlHp1-a3CN9C4HF4XjMgEz023tDwbneOsj7bK6Dd7r8iVBRau-SvmvIt1wtMQT6HSuDScrdRkHzn92Fl9B_HQ8d7hqSIsVo3oTRce9mjW6kU_3x43j_uYGdi-aAjdfwmJTwXXYUhb78EIIxRFI30MKwr9X0cUww7CK36FeIe6FHSIPdSgO';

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
    avatar:
      'https://lh3.googleusercontent.com/aida/ALJJyrCCJo56M6F_tIAUQ1KpXpKmyoA9KFPxhXsCpFOMQGFCFTJHKgKo4wkp-Wjz95KlpT4Yf7XbILiIOtQRfFuCamih1Znt4l1f890foOBCRG012sGj8dDDfyQtvC4F6z8snZPzYTIkM4HuL6La39W_O4D6ohO3AyFWkDz7_5vkk9EgJme8dz7AVbgAlUDzTwYTczU8wgX0eHcEc14cgJ_jbcNkrpUfgiOpfImLNpzsVCRDUtUc9ao',
    featuredImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDShzDmrNFqqdsjPRbRIrgT6r9_qnA3KYxDVB3TOUkamsiBKn9Au9EPY9kyLnyZhHyXsEMXb6r0CkiCKXHrcZFeNjgJvyGq4nzcJ3AnoEp8t-TrI_k1lMcE_eL3JQt0nAxXqMpWFi2T6m6b1-Tm1BpWfkG7krNZ-d5dvFoZRYzPzTqG2zJMQdQdhFB4eGCyJCzu8C13EobC_lS4J5vJRAYjyB2uknF2Q1h-XcJsm_uvveoFj6pkeg',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrDShzDmrNFqqdsjPRbRIrgT6r9_qnA3KYxDVB3TOUkamsiBKn9Au9EPY9kyLnyZhHyXsEMXb6r0CkiCKXHrcZFeNjgJvyGq4nzcJ3AnoEp8t-TrI_k1lMcE_eL3JQt0nAxXqMpWFi2T6m6b1-Tm1BpWfkG7krNZ-d5dvFoZRYzPzTqG2zJMQdQdhFB4eGCyJCzu8C13EobC_lS4J5vJRAYjyB2uknF2Q1h-XcJsm_uvveoFj6pkeg',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrByGlhCLz8reLBycvRr_WgwqU0nLd6rWg5lK7oe0tqbpu2MDA3WCB0iRTbFjlaj3yhqFFIV198jTDcnmFLYbbZ8enP32MnKQaOhc5pbuMB_9FOF401HRXQ0wq85IHg8eNV0atuStfrbeSPbh_B81MpxkpDlRzIdmeCGQ6CHjgtrosK3NAdjiV4OAv2yiXJbdsEO1100-UMUiuxjASnIngVNL8FvEgdkREFz0PnUHqADvyG1lkMK6-wHBg',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrDpIWbyvXh29VjykQZYvile6sEnJUAjwXuuQjUzG7CryStO-Sdp6V4IYqeq_WaIS1HyoeDQYULDgZl26ZdVS-w3DRNuE5wAZWbBU8u0_lIGO8ywO___FEH27BerSp9e_bT5uloy5iZyZBQWltUgznOTbg7qdnMAmA648V5A5bk8p9HI1rde4ljPNggHfg9lo_6K1k_fJQsTaEayOI5qGlnqh8nSd3eAmMASgtuWOI6lLgvrM2a4wYi9',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrAc6rpNoC0i3-HE-FXSUUHabc4JaTv7y1rTvnHMohX5uj5droMAKti25CoO76rAIWfxjsvNi9kc9OAX2MMkNjKdBlboSEypxiQVEUjC7ju92pt-HYCtowIyY99qNsOUyALUfsDrTLOPuU2gV9DCGKQx7ZZxyC5HhfSgFRlv0i80ek9hzo1FHlUDcPk2LRbUzz_AB6mrsohacFg9BYPoEIhQHhK82gzW4dUuYbqMMPU_XYGWwPFlKIv4',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrAMKFJQFtItevNuKsIUgGROBHgQevLliH4HtTqfb5T3u9mRlf1qQ5hKb_cjWvbOMlGjOfrjImNUljTy5k1vLlJdxbBBGnH5XVhR2d5VWzilMertEfzjYoJzbhoAOe55j1_i2LlNCfjw4Koj7Ml8p03YLxyxcDY7Y5mFiGMjAvdn59CptQ3HUG_59VPtFikLLkKbqI1Wyp5gQndkK0_68BNtV-ljH4lcdp1MJoOmf13FIY8NndahgfRX7MPf',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrCG2S88rU5zCcuHK6oSqSJwSlCCRxlcGcgK3DJFj25jR6ot4LwmNghS_VG9lyK4fRPVYwm4hozrTMCSTJHRzQMqrO6UB3b8yYMD-G_FeH-nIkwi3gjtKuvMNu2jggn7VhmdiQYhaFOpL1FPQSNJw1tBqm5jmABvgpQDQvKHRHLM_qMn90N4Ec-IIwBAzYpCB2wKhnWDn-ODNxQBSEY87l6wtgLanskX5VgAnW5DwrwqhayQbRABqg',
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
    avatar:
      'https://lh3.googleusercontent.com/aida/ALJJyrDzgUakH2nscaZ9eMj7YYQ4Fg-9WuuXQt3Zx4uffPRy-_LV4YrEre9YAaF87Kr4L8VLXqdpGZ3uyX5R3As-9x2MChCuv-R9_DBbjCCNdWmwTBZmEUfq4cj0Pc6kEm0gncxg7bMdhe7rkERv2SQKvot--qvwcV51EGOGdWq_tIJyV5hqW6_1FOZnduJ4qJFsNN4dXGwpM9YymdyHx_qQVx2AxbJ0y62KfNMwYXWVnEBtdCrI',
    featuredImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrBJIknn2y4N940PV0rsmohOUD1nNzedwkwna2OxYIldT44-AHsQsfSfy-BV3PrvaXtPDCUVQDMCPzhJGVh7gjRkIXotN7gWPpRdw8oLv2VqYfAABAqJqiKqC4oU1wuFD3HNCRgOCps_4_s8DJt-Q-gfEAXx2c3rKEE_KITG3UaIyfxY61UFo3N2DbkLWmAjEktLhJLLaeGzCSUmdTyGyaOURRIYhejldybVmXA9gow-6va5DvWB',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrBJIknn2y4N940PV0rsmohOUD1nNzedwkwna2OxYIldT44-AHsQsfSfy-BV3PrvaXtPDCUVQDMCPzhJGVh7gjRkIXotN7gWPpRdw8oLv2VqYfAABAqJqiKqC4oU1wuFD3HNCRgOCps_4_s8DJt-Q-gfEAXx2c3rKEE_KITG3UaIyfxY61UFo3N2DbkLWmAjEktLhJLLaeGzCSUmdTyGyaOURRIYhejldybVmXA9gow-6va5DvWB',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrA1kHatbFvN9zdwg26yMlhLrI19gEmavjlsJbQeLaBV3qhIjldjX3VF4N_W0V0lBUduP9Z_iDd-jXDvu9qMTb2E2z054Q0tFVYlTH4ThAmWcprJpzN5j5U50qyQWPWpEqRddy2Qlj6PxoeXOKkXro-jMx_nLO9wxbDaAFxEUdbCYuDfH3R2gPE7mjl47DF8xDhWbYpnmo6QUeN4xhxvErzWUX994qPNUMJJVg8z4bKQq4rHNNs4Dfq7LmfbOQ',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrCJxleNrP_m-epUn6lh6Hl03vvxXoLrqVeAmohbjbWbVr_2ue6HEgfYWEm-97FwgKmv3lp3PKDgBCwF0YoSGs_dzDr8KcwePUDHVqygdODSRO7PqKn3m0f5jjltLhNDCJfiqipfcLlZBV7gqZJwZUeiBN-Ob23DsZID7uGOU6GEUAerl-9Z-LIuqO2Wewcy2Z0u5L2hM7zU4N7qY6SMHHWwjcE07DMk2bD3dtblIOoWUH2wdUyR',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrAtIOKYXApcfgD6HgnW79iDSE5DhUrexf4lN4YtZpWxm-8mGqfdMokBLcTD00gACJUtjtQx1VsORHDrpoX2Bk1U_FNZ70-kKmClXINwXcwV2VSQ6lUt2cmsIofjY8VYovM_Lb1_K-eYEO2DiK34QZnnKvsHv7kwtUhrYQL1DRqOYE_XykgDY7R-4SAvFhIwewsUcGZu89anz1_E4znusq4kx3j0ReykciA047qryffEFXrhpaaoag',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrCifT2mCnAJ1uEd3NHMlcRljjhYGphHogW0zI9nSilGlQ606CA5o4Lt9XjcxVFCm5St-VFR1b9ZQZ4dS01j2fzKRVFSKU-j9wc09lCDm4x4GznfOZZUBMsWhpyStR2S67QwNWGqJeac2p1sQx78OJ89bswIs9-THpI_TLdYbxVewMXhriFj0bQrqhiwn8kNFtRHnsNxDxJmylJ1idh5wSmmF8jtysLj02x0P6n9UQBUz1avPdyd4skl',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrCEDFD4ID4nISM-_f3StdLtxn8SMu2gZajsBC3j6Gmx-N0m5Qby4RObWPJ6KLQ1dyMBbuCeFThAixKssD0QVTBFyMvhSUS-cvxh7NANYp05h01onwu60KzuYgl0P3cZAZKn1rkBkJuSMTuBuDxiMBL-LaqmI8NCwPc1l9zCJ7UqWpCi3PWxEEDfj0BqFOL8Xem0wPJoglCbvM8N2pXdwn1bg-8uzNKfaOL5W_3VrLdKs9yQ53vZY3PYIDY',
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
    avatar:
      'https://lh3.googleusercontent.com/aida/ALJJyrD-uUmcbl65mVbZWEA5NQQg0wDmY6-GrwyLKo4w2a1u_ti7HqJoRbkl1IULnWj2Ln3iPlbYZEQJ9A624iy3RBLbCXLf4JrRmmgvgbXQDhuez525qWJTmKcxmLyjK4lttFfCAp9WNCmMzHh-FC-dfFd5sl6Jy_LrUU3lOeRZglj5u1jCTqAoaS895phW8B6-ApjNFxYuncUjnzMaFjYBRGld_o4ymsRIZuRbKs4Rz3E1LWI',
    featuredImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrA61RXP4fyhc7nmxaAbqCDEoWS3_2GSFOs8YHsZAe3OOl9Dn_CGVrSwIqTt4fbQiqCWn0UK3YLujRnRyhv2-XBJR6PFDgxLgsj9Hej7pUBHkDAOYR_-wdbjdz3lwQubrqrzwKqBHA2WAufJ_5zgfBtD4ep0EuVcM0uqhn4U1MjATOTzpb7K8vgod67QqzH1DgNtJH8bFCo7gMcKewiT19SMwNfw7qM8f2JccCbPe3sr28er0CUwaySs',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrA61RXP4fyhc7nmxaAbqCDEoWS3_2GSFOs8YHsZAe3OOl9Dn_CGVrSwIqTt4fbQiqCWn0UK3YLujRnRyhv2-XBJR6PFDgxLgsj9Hej7pUBHkDAOYR_-wdbjdz3lwQubrqrzwKqBHA2WAufJ_5zgfBtD4ep0EuVcM0uqhn4U1MjATOTzpb7K8vgod67QqzH1DgNtJH8bFCo7gMcKewiT19SMwNfw7qM8f2JccCbPe3sr28er0CUwaySs',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrC8K5Xds107gp6rEqZjJPXY4rGJKQZyqxCBZBEyPsyrfEScO-1gLl6uU-bgTl8VpLI_H7EjDAVDhyZIDe6rYMHMsqnkhsKthvCBhywci940icj2PXUd5RQlJAa6TxVQiWI6j4L9W4-tBp2GFoa5ak7cFea79ALAkeNCutMHbgk0WkJbsYt5IfhlUsgXjQcoOJpy2i88VcaNEt1Jhj5tGk-MPwvJnlVC2P8030jqZD_wa9uS3C0nCCd1q8HP9CGDyA',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrA7Kh2c9_cEfGsoocZhq8KZuPjxZurk5xVuMVPeHkdsgqauxM7ACzLN922C0yzOiB7y-b9ysaqG_Zm2esxpHuwMCEEPu_IpuZUPodDswn4dFUNGJRC1Kf9OW_EqREBY-JNYvc4o6Zcmc7UGDmG78vjX62GsU8cPipyQXjvXeWnXaQ6W1SjjMV361dnLVgEaee0dULAQ50Ipo7X0CjPiPWT_c4426QuOZc39vUSUFO2TodVci2hQyFefy84XrYl1',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrBcu5M0aSl1mKb81DUqSCdA6rK346Wsf3aWkolnfjH_sugA-aU5RoCOEEM7mLrNRZ1IXjDHFEOvOCtcD2jIXi8XkLwwGjDTmwrzyOWRU-f-BB3S8iIREVOL1mkrArjxClk2NRwNyXlR8WJr6OUMTNUUaZRZHGv0S6KFvwJcWVuSj1wVfn5PYNCNYg93GY0mu5E6hwpDkH_cmfqRLAovzF1-IobEtm2xawy9Icql7hQ3NvQo-VbOqWgfGpI',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrDf55d2P7BYOMAghgQrtzkCZaz5s-z-m6CsJFF6OzuvioLK9kzFyDaDjl79UnX0tHilane8jFDi61Q4-z0vZ_NPkDvPGgYbgJCP1AWcDc1AwI5LzjQ7pFt9iFkyR-N0fGe6gP66i4LeePwA5RUbDL_XVd5A8e3eJ0TQzfJWCj6VUBRhHez2ApyFRE0ySZaU6h-LV7xtxDs8OpvYsT7VBPICAOtBgPaiG1tFYGefvyhaQTQI1tenTmvaUcvX1BiLyLc',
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
        image:
          'https://lh3.googleusercontent.com/aida/ALJJyrDZRTNjuABlIxGPp7EeDy_8EFevepUsfJxJ2saDEvOuEnfCR8pCZDfMk7T2GcnxB-jmzk2HmLHkcky_Qsm_1AbeY25KID97KoNnSbNaPEx28vwgzo1JC--tza2vORslyWdlvdf-1s-TEVVrQ0K2aFUUcgfZRQyJl9vNg9gDyFvhAJ6I9NXcqmNuLG-2yfZKFnIiHIS7v7WT_0rziOOGJN480vob5ptUAA5ejT_6OLXSTbakX4W-jC4mZ3k9',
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
