import { ref, computed, reactive } from 'vue'
import { defineStore } from 'pinia'

// ===== 型定義 =====
export type PosType = 'GK' | 'DF' | 'MF' | 'FW'

export interface Player {
  id: string
  name: string
  number: number
  position: PosType
}

export interface FormationSlot {
  id: string
  label: string
  x: number  // 0-100 (left → right %)
  y: number  // 0-100 (攻撃ゴール側=0, 自陣ゴール=100 %)
  posType: PosType
}

export interface Formation {
  id: string
  name: string
  slots: FormationSlot[]
}

// ===== フォーメーション定義 =====
export const FORMATIONS: Formation[] = [
  {
    id: '4-3-3',
    name: '4-3-3',
    slots: [
      { id: 'gk',  label: 'GK',  x: 50, y: 87, posType: 'GK' },
      { id: 'lb',  label: 'LB',  x: 10, y: 67, posType: 'DF' },
      { id: 'cb1', label: 'CB',  x: 33, y: 65, posType: 'DF' },
      { id: 'cb2', label: 'CB',  x: 67, y: 65, posType: 'DF' },
      { id: 'rb',  label: 'RB',  x: 90, y: 67, posType: 'DF' },
      { id: 'lcm', label: 'LCM', x: 22, y: 42, posType: 'MF' },
      { id: 'cm',  label: 'CM',  x: 50, y: 40, posType: 'MF' },
      { id: 'rcm', label: 'RCM', x: 78, y: 42, posType: 'MF' },
      { id: 'lw',  label: 'LW',  x: 15, y: 14, posType: 'FW' },
      { id: 'st',  label: 'ST',  x: 50, y: 11, posType: 'FW' },
      { id: 'rw',  label: 'RW',  x: 85, y: 14, posType: 'FW' },
    ],
  },
  {
    id: '4-4-2',
    name: '4-4-2',
    slots: [
      { id: 'gk',  label: 'GK',  x: 50, y: 87, posType: 'GK' },
      { id: 'lb',  label: 'LB',  x: 10, y: 67, posType: 'DF' },
      { id: 'cb1', label: 'CB',  x: 33, y: 65, posType: 'DF' },
      { id: 'cb2', label: 'CB',  x: 67, y: 65, posType: 'DF' },
      { id: 'rb',  label: 'RB',  x: 90, y: 67, posType: 'DF' },
      { id: 'lm',  label: 'LM',  x: 10, y: 42, posType: 'MF' },
      { id: 'lcm', label: 'LCM', x: 36, y: 40, posType: 'MF' },
      { id: 'rcm', label: 'RCM', x: 64, y: 40, posType: 'MF' },
      { id: 'rm',  label: 'RM',  x: 90, y: 42, posType: 'MF' },
      { id: 'st1', label: 'ST',  x: 34, y: 12, posType: 'FW' },
      { id: 'st2', label: 'ST',  x: 66, y: 12, posType: 'FW' },
    ],
  },
  {
    id: '4-2-3-1',
    name: '4-2-3-1',
    slots: [
      { id: 'gk',  label: 'GK',  x: 50, y: 87, posType: 'GK' },
      { id: 'lb',  label: 'LB',  x: 10, y: 69, posType: 'DF' },
      { id: 'cb1', label: 'CB',  x: 33, y: 67, posType: 'DF' },
      { id: 'cb2', label: 'CB',  x: 67, y: 67, posType: 'DF' },
      { id: 'rb',  label: 'RB',  x: 90, y: 69, posType: 'DF' },
      { id: 'dm1', label: 'DM',  x: 35, y: 52, posType: 'MF' },
      { id: 'dm2', label: 'DM',  x: 65, y: 52, posType: 'MF' },
      { id: 'lam', label: 'LAM', x: 15, y: 32, posType: 'MF' },
      { id: 'cam', label: 'CAM', x: 50, y: 30, posType: 'MF' },
      { id: 'ram', label: 'RAM', x: 85, y: 32, posType: 'MF' },
      { id: 'cf',  label: 'CF',  x: 50, y: 10, posType: 'FW' },
    ],
  },
  {
    id: '3-5-2',
    name: '3-5-2',
    slots: [
      { id: 'gk',  label: 'GK',  x: 50, y: 87, posType: 'GK' },
      { id: 'cb1', label: 'CB',  x: 25, y: 67, posType: 'DF' },
      { id: 'cb2', label: 'CB',  x: 50, y: 65, posType: 'DF' },
      { id: 'cb3', label: 'CB',  x: 75, y: 67, posType: 'DF' },
      { id: 'lwb', label: 'LWB', x: 7,  y: 46, posType: 'MF' },
      { id: 'lcm', label: 'LCM', x: 28, y: 42, posType: 'MF' },
      { id: 'cm',  label: 'CM',  x: 50, y: 40, posType: 'MF' },
      { id: 'rcm', label: 'RCM', x: 72, y: 42, posType: 'MF' },
      { id: 'rwb', label: 'RWB', x: 93, y: 46, posType: 'MF' },
      { id: 'st1', label: 'ST',  x: 34, y: 12, posType: 'FW' },
      { id: 'st2', label: 'ST',  x: 66, y: 12, posType: 'FW' },
    ],
  },
  {
    id: '3-4-3',
    name: '3-4-3',
    slots: [
      { id: 'gk',  label: 'GK',  x: 50, y: 87, posType: 'GK' },
      { id: 'cb1', label: 'CB',  x: 25, y: 67, posType: 'DF' },
      { id: 'cb2', label: 'CB',  x: 50, y: 65, posType: 'DF' },
      { id: 'cb3', label: 'CB',  x: 75, y: 67, posType: 'DF' },
      { id: 'lm',  label: 'LM',  x: 10, y: 42, posType: 'MF' },
      { id: 'lcm', label: 'LCM', x: 37, y: 40, posType: 'MF' },
      { id: 'rcm', label: 'RCM', x: 63, y: 40, posType: 'MF' },
      { id: 'rm',  label: 'RM',  x: 90, y: 42, posType: 'MF' },
      { id: 'lw',  label: 'LW',  x: 15, y: 14, posType: 'FW' },
      { id: 'st',  label: 'ST',  x: 50, y: 11, posType: 'FW' },
      { id: 'rw',  label: 'RW',  x: 85, y: 14, posType: 'FW' },
    ],
  },
]

// ===== スカッドデータ（主要8チーム） =====
// フォーマット: [id, name, number, position]
type RawPlayer = [string, string, number, PosType]

const SQUAD_RAW: Record<string, RawPlayer[]> = {
  jpn: [
    ['jpn-1',  '鈴木 彩艶',   1,  'GK'],
    ['jpn-12', '前川 黛也',   12, 'GK'],
    ['jpn-23', '谷 晃生',     23, 'GK'],
    ['jpn-2',  '冨安 健洋',   2,  'DF'],
    ['jpn-5',  '菅原 由勢',   5,  'DF'],
    ['jpn-4',  '谷口 彰悟',   4,  'DF'],
    ['jpn-3',  '板倉 滉',     3,  'DF'],
    ['jpn-6',  '伊藤 洋輝',   6,  'DF'],
    ['jpn-22', '橋岡 大樹',   22, 'DF'],
    ['jpn-20', '森下 龍矢',   20, 'DF'],
    ['jpn-7',  '遠藤 航',     7,  'MF'],
    ['jpn-14', '田中 碧',     14, 'MF'],
    ['jpn-10', '守田 英正',   10, 'MF'],
    ['jpn-8',  '鎌田 大地',   8,  'MF'],
    ['jpn-9',  '久保 建英',   9,  'MF'],
    ['jpn-11', '堂安 律',     11, 'MF'],
    ['jpn-13', '伊東 純也',   13, 'MF'],
    ['jpn-17', '相馬 勇紀',   17, 'MF'],
    ['jpn-16', '三笘 薫',     16, 'FW'],
    ['jpn-15', '前田 大然',   15, 'FW'],
    ['jpn-21', '上田 綺世',   21, 'FW'],
    ['jpn-18', '古橋 亨梧',   18, 'FW'],
    ['jpn-19', '浅野 拓磨',   19, 'FW'],
  ],
  fra: [
    ['fra-1',  'Maignan',      1,  'GK'],
    ['fra-16', 'Areola',       16, 'GK'],
    ['fra-23', 'Meslier',      23, 'GK'],
    ['fra-22', 'T. Hernandez', 22, 'DF'],
    ['fra-5',  'Koundé',       5,  'DF'],
    ['fra-4',  'Upamecano',    4,  'DF'],
    ['fra-12', 'Saliba',       12, 'DF'],
    ['fra-6',  'Camavinga',    6,  'DF'],
    ['fra-3',  'L. Hernandez', 3,  'DF'],
    ['fra-2',  'Clauss',       2,  'DF'],
    ['fra-8',  'Tchouaméni',   8,  'MF'],
    ['fra-14', 'Rabiot',       14, 'MF'],
    ['fra-7',  'Griezmann',    7,  'MF'],
    ['fra-11', 'Dembélé',      11, 'MF'],
    ['fra-18', 'Zaïre-Emery',  18, 'MF'],
    ['fra-17', 'Guendouzi',    17, 'MF'],
    ['fra-15', 'Coman',        15, 'MF'],
    ['fra-10', 'Mbappé',       10, 'FW'],
    ['fra-9',  'Giroud',       9,  'FW'],
    ['fra-20', 'Thuram',       20, 'FW'],
    ['fra-19', 'Barcola',      19, 'FW'],
    ['fra-21', 'Diaby',        21, 'FW'],
  ],
  arg: [
    ['arg-23', 'Martínez D.',  23, 'GK'],
    ['arg-12', 'Rulli',        12, 'GK'],
    ['arg-1',  'Armani',       1,  'GK'],
    ['arg-3',  'Tagliafico',   3,  'DF'],
    ['arg-13', 'Romero',       13, 'DF'],
    ['arg-19', 'Otamendi',     19, 'DF'],
    ['arg-8',  'Acuña',        8,  'DF'],
    ['arg-26', 'Molina',       26, 'DF'],
    ['arg-6',  'L. Martínez',  6,  'DF'],
    ['arg-4',  'Pezzella',     4,  'DF'],
    ['arg-7',  'De Paul',      7,  'MF'],
    ['arg-5',  'Mac Allister', 5,  'MF'],
    ['arg-14', 'Paredes',      14, 'MF'],
    ['arg-11', 'Lo Celso',     11, 'MF'],
    ['arg-17', 'Enzo F.',      17, 'MF'],
    ['arg-15', 'Almada',       15, 'MF'],
    ['arg-10', 'Messi',        10, 'FW'],
    ['arg-9',  'L. Martínez L.',9, 'FW'],
    ['arg-22', 'Dybala',       22, 'FW'],
    ['arg-16', 'Di María',     16, 'FW'],
    ['arg-18', 'Álvarez',      18, 'FW'],
    ['arg-20', 'Simeone',      20, 'FW'],
  ],
  bra: [
    ['bra-1',  'Alisson',      1,  'GK'],
    ['bra-23', 'Ederson',      23, 'GK'],
    ['bra-12', 'Bento',        12, 'GK'],
    ['bra-2',  'Danilo',       2,  'DF'],
    ['bra-3',  'Alex Sandro',  3,  'DF'],
    ['bra-4',  'Marquinhos',   4,  'DF'],
    ['bra-5',  'Militão',      5,  'DF'],
    ['bra-13', 'Bremer',       13, 'DF'],
    ['bra-14', 'Telles',       14, 'DF'],
    ['bra-22', 'Vanderson',    22, 'DF'],
    ['bra-8',  'Casemiro',     8,  'MF'],
    ['bra-16', 'Fred',         16, 'MF'],
    ['bra-10', 'Paquetá',      10, 'MF'],
    ['bra-17', 'B. Guimarães', 17, 'MF'],
    ['bra-15', 'Gerson',       15, 'MF'],
    ['bra-7',  'Éverton R.',   7,  'MF'],
    ['bra-11', 'Raphinha',     11, 'FW'],
    ['bra-9',  'Richarlison',  9,  'FW'],
    ['bra-20', 'Rodrygo',      20, 'FW'],
    ['bra-19', 'Vini Jr.',     19, 'FW'],
    ['bra-21', 'Gabigol',      21, 'FW'],
    ['bra-18', 'Endrick',      18, 'FW'],
  ],
  ger: [
    ['ger-1',  'Neuer',        1,  'GK'],
    ['ger-12', 'Ter Stegen',   12, 'GK'],
    ['ger-23', 'Trapp',        23, 'GK'],
    ['ger-4',  'Rüdiger',      4,  'DF'],
    ['ger-5',  'Schlotterbeck',5,  'DF'],
    ['ger-6',  'Tah',          6,  'DF'],
    ['ger-3',  'Raum',         3,  'DF'],
    ['ger-2',  'Kimmich',      2,  'DF'],
    ['ger-16', 'Süle',         16, 'DF'],
    ['ger-14', 'Kehrer',       14, 'DF'],
    ['ger-8',  'Gündoğan',     8,  'MF'],
    ['ger-19', 'Goretzka',     19, 'MF'],
    ['ger-10', 'Musiala',      10, 'MF'],
    ['ger-9',  'Havertz',      9,  'MF'],
    ['ger-11', 'Reus',         11, 'MF'],
    ['ger-15', 'Brandt',       15, 'MF'],
    ['ger-7',  'Gnabry',       7,  'FW'],
    ['ger-18', 'Sané',         18, 'FW'],
    ['ger-13', 'Müller',       13, 'FW'],
    ['ger-17', 'Wirtz',        17, 'FW'],
    ['ger-20', 'Füllkrug',     20, 'FW'],
    ['ger-21', 'Waldschmidt',  21, 'FW'],
  ],
  esp: [
    ['esp-1',  'U. Simón',     1,  'GK'],
    ['esp-13', 'Raya',         13, 'GK'],
    ['esp-23', 'Sivera',       23, 'GK'],
    ['esp-2',  'Carvajal',     2,  'DF'],
    ['esp-4',  'Nacho',        4,  'DF'],
    ['esp-12', 'Le Normand',   12, 'DF'],
    ['esp-3',  'Gayà',         3,  'DF'],
    ['esp-18', 'Cucurella',    18, 'DF'],
    ['esp-5',  'Laporte',      5,  'DF'],
    ['esp-22', 'Fresneda',     22, 'DF'],
    ['esp-8',  'Pedri',        8,  'MF'],
    ['esp-6',  'Gavi',         6,  'MF'],
    ['esp-16', 'Busquets',     16, 'MF'],
    ['esp-9',  'Morata',       9,  'MF'],
    ['esp-14', 'Fabián',       14, 'MF'],
    ['esp-17', 'Zubimendi',    17, 'MF'],
    ['esp-10', 'N. Williams',  10, 'FW'],
    ['esp-11', 'I. Williams',  11, 'FW'],
    ['esp-7',  'Torres',       7,  'FW'],
    ['esp-19', 'Yamal',        19, 'FW'],
    ['esp-21', 'Joselu',       21, 'FW'],
    ['esp-20', 'Oyarzabal',    20, 'FW'],
  ],
  eng: [
    ['eng-1',  'Pickford',     1,  'GK'],
    ['eng-13', 'Ramsdale',     13, 'GK'],
    ['eng-23', 'Flaherty',     23, 'GK'],
    ['eng-2',  'Alexander-Arnold', 2, 'DF'],
    ['eng-12', 'Trippier',     12, 'DF'],
    ['eng-5',  'Stones',       5,  'DF'],
    ['eng-6',  'Maguire',      6,  'DF'],
    ['eng-3',  'Shaw',         3,  'DF'],
    ['eng-4',  'Dier',         4,  'DF'],
    ['eng-16', 'Konsa',        16, 'DF'],
    ['eng-22', 'Bellingham',   22, 'MF'],
    ['eng-8',  'Rice',         8,  'MF'],
    ['eng-14', 'Henderson',    14, 'MF'],
    ['eng-7',  'Saka',         7,  'MF'],
    ['eng-15', 'Gallagher',    15, 'MF'],
    ['eng-10', 'Foden',        10, 'MF'],
    ['eng-9',  'Kane',         9,  'FW'],
    ['eng-11', 'Rashford',     11, 'FW'],
    ['eng-19', 'Grealish',     19, 'FW'],
    ['eng-20', 'Archer',       20, 'FW'],
    ['eng-17', 'Palmer',       17, 'FW'],
    ['eng-21', 'Gordon',       21, 'FW'],
  ],
  por: [
    ['por-1',  'D. Costa',     1,  'GK'],
    ['por-12', 'Rui Patrício', 12, 'GK'],
    ['por-23', 'C. Ramos',     23, 'GK'],
    ['por-2',  'Cancelo',      2,  'DF'],
    ['por-4',  'Rúben Dias',   4,  'DF'],
    ['por-3',  'Guerreiro',    3,  'DF'],
    ['por-5',  'Pepe',         5,  'DF'],
    ['por-13', 'Dalot',        13, 'DF'],
    ['por-6',  'A. Gomes',     6,  'DF'],
    ['por-22', 'Inácio',       22, 'DF'],
    ['por-10', 'B. Fernandes', 10, 'MF'],
    ['por-8',  'B. Silva',     8,  'MF'],
    ['por-14', 'Carvalho',     14, 'MF'],
    ['por-16', 'Vitinha',      16, 'MF'],
    ['por-17', 'M. Nunes',     17, 'MF'],
    ['por-15', 'Palhinha',     15, 'MF'],
    ['por-7',  'Ronaldo',      7,  'FW'],
    ['por-19', 'Félix',        19, 'FW'],
    ['por-20', 'Jota',         20, 'FW'],
    ['por-11', 'Horta',        11, 'FW'],
    ['por-9',  'André Silva',  9,  'FW'],
    ['por-21', 'Trincão',      21, 'FW'],
  ],
}

// ===== スカッドマップ生成（初期データ）=====
export const SQUADS: Record<string, Player[]> = Object.fromEntries(
  Object.entries(SQUAD_RAW).map(([teamId, raw]) => [
    teamId,
    raw.map(([id, name, number, position]) => ({ id, name, number, position })),
  ])
)

// 初期スカッドが定義されているチームID一覧
export const SQUAD_TEAM_IDS = Object.keys(SQUADS)

// ===== localStorage永続化スカッド管理 =====
const SQUAD_STORAGE_KEY = 'wc-squads-v1'

function loadAllSquads(): Record<string, Player[]> {
  try {
    const saved = localStorage.getItem(SQUAD_STORAGE_KEY)
    if (saved) return JSON.parse(saved) as Record<string, Player[]>
  } catch {}
  // 初回: 事前定義スカッドをシード
  const initial: Record<string, Player[]> = JSON.parse(JSON.stringify(SQUADS))
  localStorage.setItem(SQUAD_STORAGE_KEY, JSON.stringify(initial))
  return initial
}

function persistSquads(squads: Record<string, Player[]>) {
  localStorage.setItem(SQUAD_STORAGE_KEY, JSON.stringify(squads))
}

// ===== Pinia ストア =====
export const useLineupStore = defineStore('lineup', () => {
  const selectedTeamId = ref<string>('jpn')
  const selectedFormationId = ref<string>('4-3-3')
  // slotId → playerId のマッピング（フォーメーション変更時にリセット）
  const lineup = ref<Record<string, string>>({})
  // 選手ピッカーで開いているスロットID
  const activeSlotId = ref<string | null>(null)

  // localStorage から読み込んだ全チームのスカッド
  const allSquads = reactive<Record<string, Player[]>>(loadAllSquads())

  const currentFormation = computed(
    () => FORMATIONS.find(f => f.id === selectedFormationId.value) ?? FORMATIONS[0]!
  )

  // 背番号昇順でソートして返す
  const currentSquad = computed((): Player[] =>
    [...(allSquads[selectedTeamId.value] ?? [])].sort((a, b) => a.number - b.number)
  )

  function setTeam(teamId: string) {
    selectedTeamId.value = teamId
    lineup.value = {}
    activeSlotId.value = null
  }

  function setFormation(formationId: string) {
    selectedFormationId.value = formationId
    lineup.value = {}
    activeSlotId.value = null
  }

  function openSlot(slotId: string) {
    activeSlotId.value = activeSlotId.value === slotId ? null : slotId
  }

  function assignPlayer(slotId: string, playerId: string) {
    // 既に別スロットにいる選手は外す
    const existing = Object.entries(lineup.value).find(([, pid]) => pid === playerId)
    if (existing) delete lineup.value[existing[0]]
    lineup.value[slotId] = playerId
    activeSlotId.value = null
  }

  // スタメンスロットから選手を外す
  function removePlayer(slotId: string) {
    delete lineup.value[slotId]
  }

  function getPlayerById(playerId: string): Player | undefined {
    return currentSquad.value.find(p => p.id === playerId)
  }

  // ===== スカッド登録 / 削除 =====

  /** 選手を現在のチームに登録する。同チーム・同背番号が既にある場合は上書き */
  function addSquadPlayer(number: number, position: PosType, name: string): string | null {
    const teamId = selectedTeamId.value
    if (!allSquads[teamId]) allSquads[teamId] = []
    // 同じ背番号がいれば上書き
    const existing = allSquads[teamId].find((p: Player) => p.number === number)
    if (existing) {
      existing.name = name
      existing.position = position
      persistSquads(allSquads)
      return null // no error
    }
    const id = `${teamId}-${number}-${Date.now()}`
    allSquads[teamId].push({ id, number, position, name })
    persistSquads(allSquads)
    return null
  }

  /** スカッドから選手を削除する。スタメンに配置されていれば同時に外す */
  function deleteSquadPlayer(playerId: string) {
    const teamId = selectedTeamId.value
    if (!allSquads[teamId]) return
    const idx = allSquads[teamId].findIndex((p: Player) => p.id === playerId)
    if (idx !== -1) allSquads[teamId].splice(idx, 1)
    // スタメンに入っていれば外す
    const slotEntry = Object.entries(lineup.value).find(([, pid]) => pid === playerId)
    if (slotEntry) delete lineup.value[slotEntry[0]]
    persistSquads(allSquads)
  }

  // スロットに配置済みの選手IDセット
  const assignedPlayerIds = computed(() => new Set(Object.values(lineup.value)))

  // アクティブスロットのポジション種別
  const activeSlotPosType = computed((): PosType | null => {
    if (!activeSlotId.value) return null
    return currentFormation.value.slots.find(s => s.id === activeSlotId.value)?.posType ?? null
  })

  // ピッカーに表示する選手（アクティブスロットのposTypeに合う & 未配置）
  const pickablePlayers = computed((): Player[] => {
    if (!activeSlotPosType.value) return []
    return currentSquad.value.filter(
      p => p.position === activeSlotPosType.value && !assignedPlayerIds.value.has(p.id)
    )
  })

  return {
    selectedTeamId,
    selectedFormationId,
    lineup,
    activeSlotId,
    currentFormation,
    currentSquad,
    assignedPlayerIds,
    activeSlotPosType,
    pickablePlayers,
    setTeam,
    setFormation,
    openSlot,
    assignPlayer,
    removePlayer,
    getPlayerById,
    addSquadPlayer,
    deleteSquadPlayer,
  }
})
