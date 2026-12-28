import type { ImageMetadata } from 'astro';
import painting1 from '../assets/paintings/01.jpg';
import painting2 from '../assets/paintings/02.jpg';
import painting3 from '../assets/paintings/03.jpg';
import painting4 from '../assets/paintings/04.jpg';
import painting5 from '../assets/paintings/05.jpg';
import painting6 from '../assets/paintings/06.jpg';
import painting7 from '../assets/paintings/07.png';
import painting8 from '../assets/paintings/08.jpg';
import painting9 from '../assets/paintings/09.jpg';
import photo1 from '../assets/photos/01.jpg';
import photo2 from '../assets/photos/02.jpg';
import photo3 from '../assets/photos/03.jpg';
import photo4 from '../assets/photos/04.jpg';
import photo5 from '../assets/photos/05.jpg';
import photo6 from '../assets/photos/06.jpg';
import photo7 from '../assets/photos/07.jpg';
import photo8 from '../assets/photos/08.jpg';
import photo9 from '../assets/photos/09.jpg';

export interface Artwork {
  image: ImageMetadata;
  alt: string;
  /** 宽度，单位为 10rem。 */
  span: number;
  /** 裁剪时保留的位置，对应 CSS object-position。 */
  position: string;
}

/** 单幅作品占满整列；一组作品在同一列块内分两行排列。 */
export type GalleryItem = Artwork | { span: number; artworks: readonly Artwork[] };

export const paintings: readonly GalleryItem[] = [
  {
    span: 3,
    artworks: [
      { image: painting1, alt: '踏过水面的皮鞋', span: 3, position: 'bottom' },
      { image: painting2, alt: '樱花枝', span: 1.5, position: 'center' },
      { image: painting3, alt: '躺在磁带堆里的少女', span: 1.5, position: 'bottom' },
    ],
  },
  { image: painting4, alt: '黄昏海边手持烟花的少女', span: 2.5, position: 'top' },
  {
    span: 4.5,
    artworks: [
      { image: painting5, alt: '坐在浪花边的少女', span: 3, position: 'top' },
      { image: painting6, alt: '穿红色外套的背包少女', span: 1.5, position: 'center' },
      { image: painting7, alt: '晚霞下推着自行车的剪影', span: 1.5, position: 'bottom' },
      { image: painting8, alt: '楼宇间错开的四格画面', span: 3, position: 'top' },
    ],
  },
  { image: painting9, alt: '迎风奔跑的少女', span: 2.5, position: 'right' },
];

export const photos: readonly GalleryItem[] = [
  {
    span: 3,
    artworks: [
      { image: photo1, alt: '夕阳下在水边提着透明伞的人', span: 3, position: 'bottom' },
      { image: photo2, alt: '从车窗探出身的橙衣女子', span: 1.5, position: 'center' },
      { image: photo3, alt: '落地窗前的日落剪影', span: 1.5, position: 'bottom' },
    ],
  },
  { image: photo4, alt: '秋日林间的人与小鹿', span: 2.5, position: 'top' },
  {
    span: 4.5,
    artworks: [
      { image: photo5, alt: '望向大海的白裙背影', span: 3, position: 'top' },
      { image: photo6, alt: '用手机拍摄晚霞', span: 1.5, position: 'center' },
      { image: photo7, alt: '红叶下的长发女子', span: 1.5, position: 'bottom' },
      { image: photo8, alt: '老式电车的驾驶室', span: 3, position: 'top' },
    ],
  },
  { image: photo9, alt: '穿过街市的黄色列车', span: 2.5, position: 'right' },
];
