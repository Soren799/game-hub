// 游戏资料。id 同时用于封面文件名与本地收藏记录。url 存在时可在线游玩。
export const categories = ['全部', '动作', '休闲', '益智', '街机'] as const
export type Category = typeof categories[number]
export type Game = {
  id: string
  title: string
  category: Exclude<Category, '全部'>
  description: string
  featured?: number
  url?: string
}

export const games: Game[] = [
  {
    id: 'mochi-house', title: '捏捏屋', category: '休闲', featured: 1,
    url: '/games/mochi-house/',
    description: '捏碎脆皮，揉开柔软内芯，体验 16 种甜点的声音与触感。'
  },
  {
    id: 'drive', title: '落日飞驰', category: '街机', featured: 3,
    description: '沿着棕榈树下的海岸公路，追赶地平线上的最后一缕阳光。'
  },
  {
    id: 'slime', title: '史莱姆弹跳', category: '休闲', featured: 4,
    description: '带着头顶的小芽，在林间蹦蹦跳跳，寻找藏在树梢的露珠。'
  },
  {
    id: 'orbit', title: '星际突围', category: '动作', featured: 5,
    description: '驾驶星际战机，穿过密集的陨石带，飞向蓝色星球。'
  },
  {
    id: 'pairs', title: '水果翻翻乐', category: '益智',
    description: '记住每张卡片下的水果，帮它们找到一模一样的伙伴。'
  },
  {
    id: 'moon', title: '月影忍者', category: '动作', featured: 2,
    description: '穿梭于月下的屋檐，在樱花飘落前抵达天守阁。'
  },
  {
    id: 'reef', title: '深海漫游', category: '休闲',
    description: '跟随小丑鱼潜入珊瑚丛，收集海底闪闪发光的珍珠。'
  },
  {
    id: 'bounce', title: '霓虹打砖块', category: '街机',
    description: '控制挡板改变小球的方向，用连续反弹击碎整面霓虹砖墙。'
  },
  {
    id: 'stars', title: '点亮星图', category: '益智',
    description: '用一条不重复的线连接星星，让沉睡的星座重新亮起来。'
  }
]

export const featured = games.filter(game => game.featured)
  .sort((a, b) => a.featured! - b.featured!)
export const cover = (game: Game) => '/art/' + game.id + '.png'