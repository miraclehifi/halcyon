import type { ImageMetadata } from 'astro';
import work1 from '../assets/works/pic01.png';
import work2 from '../assets/works/pic02.png';
import work3 from '../assets/works/pic03.jpg';
import work4 from '../assets/works/pic04.png';
import work5 from '../assets/works/pic05.jpg';
import work6 from '../assets/works/pic06.jpg';
import work7 from '../assets/works/pic07.jpg';
import work8 from '../assets/works/pic08.png';
import work9 from '../assets/works/pic09.jpg';
import work10 from '../assets/works/pic10.png';
import work11 from '../assets/works/pic11.png';
import work12 from '../assets/works/pic12.jpg';

export interface Work {
  image: ImageMetadata;
  alt: string;
}

/** 个人页 Work 面板的作品，按页面顺序排列。 */
export const works: readonly Work[] = [
  { image: work1, alt: '教室窗边的少女' },
  { image: work2, alt: '紫藤花与水中倒影' },
  { image: work3, alt: '汉堡店前的吉他包' },
  { image: work4, alt: '系黄色丝带的少女' },
  { image: work5, alt: '“碧空”字样' },
  { image: work6, alt: '暮色窗前披外套的女子' },
  { image: work7, alt: '蓝色礼服的银发女子' },
  { image: work8, alt: '碎玻璃与樱花' },
  { image: work9, alt: '花丛中的和服少女' },
  { image: work10, alt: '雨中撑着花朵的少女' },
  { image: work11, alt: '伸手触碰水面的少女' },
  { image: work12, alt: '灯塔下的背包旅人' },
];
