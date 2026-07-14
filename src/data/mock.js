export const SAMPLE_VIDEO =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'

export const MODERATORS = [
  { id: 'mod-a', name: '审核员 A' },
  { id: 'mod-b', name: '审核员 B' },
  { id: 'mod-c', name: '审核员 C' },
]

export const SEED_TICKETS = [
  {
    id: 'T-1024',
    title: '用户投稿 · 旅行 vlog（32 分钟）',
    type: 'long_video',
    status: 'in_progress',
    assigneeId: 'mod-a',
    priority: 'high',
    durationSec: 596,
    slaDeadline: hoursFromNow(2),
    videoUrl: SAMPLE_VIDEO,
    aiViolations: [
      {
        id: 'v1',
        startSec: 62,
        endSec: 78,
        label: '暴力画面',
        confidence: 0.92,
      },
      {
        id: 'v2',
        startSec: 185,
        endSec: 198,
        label: '敏感词（语音）',
        confidence: 0.88,
      },
      {
        id: 'v3',
        startSec: 340,
        endSec: 365,
        label: '违规营销',
        confidence: 0.85,
      },
    ],
    asrSegments: [
      {
        id: 'a0',
        startSec: 0,
        endSec: 50,
        text: '大家好，我是小鹿，今天带你们打卡丽江古城，先看看四方街的人流量。',
        violation: false,
      },
      {
        id: 'a1',
        startSec: 55,
        endSec: 82,
        text: '哎你们看那边，好像有人推搡起来了，先别靠近。',
        violation: false,
      },
      {
        id: 'a2',
        startSec: 170,
        endSec: 205,
        text: '这他妈也太坑了，刚才买的特产比隔壁贵一倍。',
        violation: true,
      },
      {
        id: 'a3',
        startSec: 320,
        endSec: 375,
        text: '这款旅行必备膏，七天见效，100% 有效，什么问题都能根治。',
        violation: true,
      },
      {
        id: 'a4',
        startSec: 400,
        endSec: 430,
        text: '好的，接下来带大家看看玉龙雪山的沿途风景，非常治愈。',
        violation: false,
      },
    ],
    previewScenes: [
      {
        id: 'ps0',
        startSec: 0,
        endSec: 50,
        asrId: 'a0',
        sceneType: 'intro',
        sceneVariant: 'travel-street',
        timeLabel: '00:00',
        detectLabel: '正常片段 · 古城街景',
        sceneTitle: '旅行 vlog · 四方街',
        visualCaption: '丽江古城 · 人流量',
        subtitleParts: [
          { text: '大家好，我是小鹿，今天带你们打卡丽江古城，先看看四方街的人流量。' },
        ],
      },
      {
        id: 'ps1',
        startSec: 62,
        endSec: 78,
        violationId: 'v1',
        asrId: 'a1',
        sceneType: 'violence',
        sceneVariant: 'travel-fight',
        timeLabel: '01:02',
        detectLabel: 'AI 检出 · 暴力画面 92%',
        sceneTitle: '旅行 vlog · 胡同冲突',
        visualCaption: '两人推搡 · 街景',
        subtitleParts: [
          { text: '哎你们看那边，好像有人' },
          { text: '推搡起来了', highlight: true },
          { text: '，先别靠近。' },
        ],
      },
      {
        id: 'ps2',
        startSec: 185,
        endSec: 198,
        violationId: 'v2',
        asrId: 'a2',
        sceneType: 'speech',
        sceneVariant: 'travel-shop',
        timeLabel: '03:05',
        detectLabel: 'AI 检出 · 敏感词 88%',
        sceneTitle: '旅行 vlog · 特产店',
        bubbleText: '「…这他妈也太坑了…」',
        visualCaption: '特产店 · 价格对比',
        subtitleParts: [
          { text: '这' },
          { text: '他妈', highlight: true },
          { text: '也太坑了，刚才买的特产比隔壁贵一倍。' },
        ],
      },
      {
        id: 'ps3',
        startSec: 340,
        endSec: 365,
        violationId: 'v3',
        asrId: 'a3',
        sceneType: 'marketing',
        sceneVariant: 'travel-product',
        timeLabel: '05:40',
        detectLabel: 'AI 检出 · 违规营销 85%',
        sceneTitle: '旅行 vlog · 带货推荐',
        claimText: '「七天见效 · 100% 有效 · 根治问题」',
        visualCaption: '旅行必备膏 · 口播推销',
        subtitleParts: [
          { text: '这款旅行必备膏，' },
          { text: '七天见效，100% 有效，什么问题都能根治', highlight: true },
          { text: '。' },
        ],
      },
      {
        id: 'ps4',
        startSec: 400,
        endSec: 430,
        asrId: 'a4',
        sceneType: 'intro',
        sceneVariant: 'travel-mountain',
        timeLabel: '06:40',
        detectLabel: '正常片段 · 雪山风景',
        sceneTitle: '旅行 vlog · 玉龙雪山',
        visualCaption: '沿途风景 · 雪山',
        subtitleParts: [
          { text: '好的，接下来带大家看看玉龙雪山的沿途风景，非常治愈。' },
        ],
      },
    ],
  },
  {
    id: 'T-1025',
    title: '直播回放 · 游戏解说（48 分钟）',
    type: 'long_video',
    status: 'pending',
    assigneeId: null,
    priority: 'medium',
    durationSec: 596,
    slaDeadline: hoursFromNow(6),
    videoUrl: SAMPLE_VIDEO,
    aiViolations: [
      {
        id: 'v4',
        startSec: 120,
        endSec: 145,
        label: '不当言论',
        confidence: 0.79,
      },
    ],
    asrSegments: [
      {
        id: 'a5-0',
        startSec: 0,
        endSec: 100,
        text: '兄弟们好，今天打排位，咱们先热热身，等会再上分。',
        violation: false,
      },
      {
        id: 'a5',
        startSec: 110,
        endSec: 150,
        text: '记得去某某平台充值啊，关注主播不迷路，保证稳赚不赔。',
        violation: true,
      },
    ],
    previewScenes: [
      {
        id: 'ps5-0',
        startSec: 0,
        endSec: 100,
        asrId: 'a5-0',
        sceneType: 'intro',
        sceneVariant: 'gaming-lobby',
        timeLabel: '00:00',
        detectLabel: '正常片段 · 排位热身',
        sceneTitle: '游戏解说 · 大厅',
        subtitleParts: [
          { text: '兄弟们好，今天打排位，咱们先热热身，等会再上分。' },
        ],
      },
      {
        id: 'ps5',
        startSec: 120,
        endSec: 145,
        violationId: 'v4',
        asrId: 'a5',
        sceneType: 'gaming',
        sceneVariant: 'gaming-donate',
        timeLabel: '02:00',
        detectLabel: 'AI 检出 · 不当言论 79%',
        sceneTitle: '游戏解说 · 直播口播',
        bubbleText: '「去某某平台充值，保证稳赚不赔」',
        subtitleParts: [
          { text: '记得去某某平台充值啊，关注主播不迷路，' },
          { text: '保证稳赚不赔', highlight: true },
          { text: '。' },
        ],
      },
    ],
  },
  {
    id: 'T-1023',
    title: '用户投稿 · 美食探店（18 分钟）',
    type: 'long_video',
    status: 'approved',
    assigneeId: 'mod-b',
    priority: 'low',
    durationSec: 596,
    slaDeadline: hoursFromNow(-1),
    videoUrl: SAMPLE_VIDEO,
    aiViolations: [],
    asrSegments: [
      {
        id: 'a6',
        startSec: 0,
        endSec: 60,
        text: '今天来到这家老字号，先来一碗招牌牛肉面，汤头很鲜，分量也足。',
        violation: false,
      },
    ],
    previewScenes: [
      {
        id: 'ps6',
        startSec: 0,
        endSec: 60,
        asrId: 'a6',
        sceneType: 'intro',
        sceneVariant: 'food-noodle',
        timeLabel: '00:00',
        detectLabel: '正常片段 · 探店吃面',
        sceneTitle: '美食探店 · 老字号',
        subtitleParts: [
          { text: '今天来到这家老字号，先来一碗招牌牛肉面，汤头很鲜，分量也足。' },
        ],
      },
    ],
  },
  {
    id: 'T-1022',
    title: '用户投稿 · 健身教学（25 分钟）',
    type: 'long_video',
    status: 'in_progress',
    assigneeId: 'mod-b',
    priority: 'high',
    durationSec: 596,
    slaDeadline: hoursFromNow(1),
    videoUrl: SAMPLE_VIDEO,
    aiViolations: [
      {
        id: 'v5',
        startSec: 420,
        endSec: 440,
        label: '医疗宣称',
        confidence: 0.91,
      },
    ],
    asrSegments: [
      {
        id: 'a7-0',
        startSec: 0,
        endSec: 400,
        text: '我是 Coach 王，今天教大家标准深蹲，注意膝盖不要超过脚尖。',
        violation: false,
      },
      {
        id: 'a7',
        startSec: 410,
        endSec: 450,
        text: '每天练这套动作，保证治愈你的腰椎间盘突出，一个月就见效。',
        violation: true,
      },
    ],
    previewScenes: [
      {
        id: 'ps7-0',
        startSec: 0,
        endSec: 400,
        asrId: 'a7-0',
        sceneType: 'intro',
        sceneVariant: 'fitness-squat',
        timeLabel: '00:00',
        detectLabel: '正常片段 · 深蹲教学',
        sceneTitle: '健身教学 · 热身',
        subtitleParts: [
          { text: '我是 Coach 王，今天教大家标准深蹲，注意膝盖不要超过脚尖。' },
        ],
      },
      {
        id: 'ps7',
        startSec: 420,
        endSec: 440,
        violationId: 'v5',
        asrId: 'a7',
        sceneType: 'medical',
        sceneVariant: 'fitness-claim',
        timeLabel: '07:00',
        detectLabel: 'AI 检出 · 医疗宣称 91%',
        sceneTitle: '健身教学 · 口播推销',
        claimText: '「保证治愈腰椎间盘突出」',
        subtitleParts: [
          { text: '每天练这套动作，' },
          { text: '保证治愈你的腰椎间盘突出，一个月就见效', highlight: true },
          { text: '。' },
        ],
      },
    ],
  },
  {
    id: 'T-1021',
    title: '用户投稿 · 宠物日常（12 分钟）',
    type: 'long_video',
    status: 'rejected',
    assigneeId: 'mod-c',
    priority: 'low',
    durationSec: 596,
    slaDeadline: hoursFromNow(-3),
    videoUrl: SAMPLE_VIDEO,
    aiViolations: [
      {
        id: 'v6',
        startSec: 90,
        endSec: 110,
        label: '虐待动物嫌疑',
        confidence: 0.94,
      },
    ],
    asrSegments: [
      {
        id: 'a8-0',
        startSec: 0,
        endSec: 80,
        text: '记录一下我家橘猫的日常，今天带它出门晒太阳，状态挺好的。',
        violation: false,
      },
      {
        id: 'a8',
        startSec: 85,
        endSec: 115,
        text: '你怎么不听话，给我老实点，别乱动！',
        violation: true,
      },
    ],
    previewScenes: [
      {
        id: 'ps8-0',
        startSec: 0,
        endSec: 80,
        asrId: 'a8-0',
        sceneType: 'intro',
        sceneVariant: 'pet-sunny',
        timeLabel: '00:00',
        detectLabel: '正常片段 · 猫咪晒太阳',
        sceneTitle: '宠物日常 · 户外',
        subtitleParts: [
          { text: '记录一下我家橘猫的日常，今天带它出门晒太阳，状态挺好的。' },
        ],
      },
      {
        id: 'ps8',
        startSec: 90,
        endSec: 110,
        violationId: 'v6',
        asrId: 'a8',
        sceneType: 'animal',
        sceneVariant: 'pet-abuse',
        timeLabel: '01:30',
        detectLabel: 'AI 检出 · 虐待动物嫌疑 94%',
        sceneTitle: '宠物日常 · 粗暴互动',
        visualCaption: '强行按住猫咪',
        subtitleParts: [
          { text: '你怎么不听话，' },
          { text: '给我老实点，别乱动', highlight: true },
          { text: '！' },
        ],
      },
    ],
  },
  {
    id: 'T-1020',
    title: '用户投稿 · 数码测评（40 分钟）',
    type: 'long_video',
    status: 'pending',
    assigneeId: null,
    priority: 'medium',
    durationSec: 596,
    slaDeadline: hoursFromNow(8),
    videoUrl: SAMPLE_VIDEO,
    aiViolations: [
      {
        id: 'v7',
        startSec: 250,
        endSec: 270,
        label: '竞品贬损',
        confidence: 0.76,
      },
    ],
    asrSegments: [
      {
        id: 'a9-0',
        startSec: 0,
        endSec: 230,
        text: '各位好，这期对比两款热门手机，我们先看外包装和手感。',
        violation: false,
      },
      {
        id: 'a9',
        startSec: 240,
        endSec: 280,
        text: '这款竞品 X 就是工业垃圾，谁买谁后悔，完全不如咱们今天测的这款。',
        violation: true,
      },
    ],
    previewScenes: [
      {
        id: 'ps9-0',
        startSec: 0,
        endSec: 230,
        asrId: 'a9-0',
        sceneType: 'intro',
        sceneVariant: 'tech-unbox',
        timeLabel: '00:00',
        detectLabel: '正常片段 · 开箱对比',
        sceneTitle: '数码测评 · 开箱',
        subtitleParts: [
          { text: '各位好，这期对比两款热门手机，我们先看外包装和手感。' },
        ],
      },
      {
        id: 'ps9',
        startSec: 250,
        endSec: 270,
        violationId: 'v7',
        asrId: 'a9',
        sceneType: 'competitor',
        sceneVariant: 'tech-compare',
        timeLabel: '04:10',
        detectLabel: 'AI 检出 · 竞品贬损 76%',
        sceneTitle: '数码测评 · 口播对比',
        rivalLabel: '竞品 X',
        bubbleText: '「竞品 X 就是工业垃圾，谁买谁后悔」',
        subtitleParts: [
          { text: '这款竞品 X 就是' },
          { text: '工业垃圾，谁买谁后悔', highlight: true },
          { text: '，完全不如咱们今天测的这款。' },
        ],
      },
    ],
  },
]

function hoursFromNow(hours) {
  return new Date(Date.now() + hours * 3600 * 1000).toISOString()
}

export const STATUS_LABELS = {
  pending: '待分配',
  in_progress: '进行中',
  approved: '已通过',
  rejected: '已拒绝',
}

export const PRIORITY_LABELS = {
  high: '高',
  medium: '中',
  low: '低',
}

export function formatDuration(sec) {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function isSlaOverdue(deadline) {
  return new Date(deadline).getTime() < Date.now()
}

export function formatSla(deadline) {
  const diff = new Date(deadline).getTime() - Date.now()
  if (diff <= 0) return '已超时'
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  return `${h}h ${m}m`
}

export function hydrateTickets(savedTickets) {
  return SEED_TICKETS.map((seed) => {
    const saved = savedTickets?.find((t) => t.id === seed.id)
    if (!saved) return seed
    return {
      ...seed,
      status: saved.status,
      assigneeId: saved.assigneeId,
    }
  })
}

export function isTicketViewable(ticket) {
  return ticket.status !== 'pending' || (ticket.previewScenes?.length ?? 0) > 0
}

export function getModeratorName(id) {
  return MODERATORS.find((m) => m.id === id)?.name ?? '未分配'
}
