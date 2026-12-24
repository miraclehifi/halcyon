export interface Book {
  title: string;
  author: string;
  intro: string;
}

export const books: readonly Book[] = [
  { title: '未婚妻', author: '玛格丽特·奥杜', intro: '回巴黎的拥挤列车上，一次让座带来的相遇。' },
  { title: '平面狗', author: '乙一', intro: '短篇集，写活过来的布偶与刺青里的小狗。' },
  { title: '握手小偷', author: '乙一', intro: '隔着旅馆的墙，小偷误抓住了一只手。' },
  { title: '未来预报', author: '乙一', intro: '十年平淡的日子，和一个叫清水的女孩。' },
  { title: '只有你听到', author: '乙一', intro: '没有手机的女生，在脑海里接通了电话。' },
  { title: '伤KIZ-KIDS', author: '乙一', intro: '特殊班级里，带着伤痕的孩子们。' },
  { title: '暗黑童话', author: '乙一', intro: '会说人话的乌鸦，与失去双眼的少女。' },
  { title: 'The Book', author: '乙一', intro: '《JOJO的奇妙冒险》外传小说。' },
];
