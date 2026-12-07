export interface GalleryPhoto {
  name: string
  width: number
  height: number
  large?: boolean
  motion?: boolean
  label: string
  title: { en: string; zh: string }
  alt: { en: string; zh: string }
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    name: 'sphinx',
    width: 1600,
    height: 1200,
    large: true,
    label: 'EGYPT',
    title: { en: 'A little perspective.', zh: '在历史面前，换个视角。' },
    alt: {
      en: 'A portrait beside the Great Sphinx under a clear sky',
      zh: '晴空下，在狮身人面像前留影',
    },
  },
  {
    name: 'snorkeling',
    width: 960,
    height: 1707,
    motion: true,
    label: 'OCEAN',
    title: { en: 'Follow the blue.', zh: '向海而行。' },
    alt: { en: 'Wearing a snorkel mask beside the open sea', zh: '在海边戴着浮潜面镜准备出发' },
  },
  {
    name: 'reef-fish',
    width: 1600,
    height: 900,
    large: true,
    motion: true,
    label: 'UNDERWATER',
    title: { en: 'Another kind of rush hour.', zh: '水下，也有熙熙攘攘。' },
    alt: { en: 'Fish swimming together along a coral reef', zh: '一群鱼沿着珊瑚礁游过' },
  },
  {
    name: 'shark',
    width: 1600,
    height: 1067,
    large: true,
    motion: true,
    label: 'UNDERWATER',
    title: { en: 'An unforgettable encounter.', zh: '一次难忘的相遇。' },
    alt: { en: 'A shark swimming past the underwater camera', zh: '鲨鱼从水下镜头前游过' },
  },
  {
    name: 'underwater-cave',
    width: 1600,
    height: 1067,
    large: true,
    motion: true,
    label: 'EXPLORATION',
    title: { en: 'Towards the light.', zh: '向有光的地方。' },
    alt: {
      en: 'A diver and bubbles beneath an underwater rock arch',
      zh: '潜水者和气泡穿过水下岩洞',
    },
  },
  {
    name: 'clownfish',
    width: 1600,
    height: 1067,
    large: true,
    motion: true,
    label: 'SMALL WONDERS',
    title: { en: 'The little things.', zh: '小小的世界。' },
    alt: { en: 'Clownfish among blue sea anemones', zh: '蓝色海葵间的小丑鱼' },
  },
  {
    name: 'coral-garden',
    width: 1600,
    height: 1067,
    large: true,
    motion: true,
    label: 'CORAL GARDEN',
    title: { en: 'A world worth noticing.', zh: '值得认真看见的世界。' },
    alt: { en: 'Coral formations and sea urchins across the seabed', zh: '海底的珊瑚与海胆' },
  },
  {
    name: 'ski',
    width: 960,
    height: 720,
    label: 'OUTDOORS',
    title: { en: 'Take the scenic route.', zh: '留一点时间给山野。' },
    alt: { en: 'Skiing among snow-covered trees', zh: '在白雪覆盖的树林间滑雪' },
  },
  {
    name: 'exhibition',
    width: 960,
    height: 1280,
    label: 'DISCOVERY',
    title: { en: 'Meet something new.', zh: '与新事物相遇。' },
    alt: {
      en: 'A portrait beside a large sculptural installation',
      zh: '在展览空间与大型人物装置合影',
    },
  },
]

export const photoPoster = (photo: GalleryPhoto) =>
  `/images/${photo.name}${photo.large ? '-large' : ''}.webp`
