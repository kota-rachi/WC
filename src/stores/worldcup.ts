import { ref, computed, reactive, watch } from 'vue'
import { defineStore } from 'pinia'

// ===== 型定義 =====
export type Confederation = 'CONCACAF' | 'AFC' | 'CAF' | 'CONMEBOL' | 'OFC' | 'UEFA'

export interface Team {
  id: string
  name: string
  flag: string
  flagFile?: string  // 国旗画像ファイル名
  group: string
  isPO: boolean
  confederation: Confederation
  isNew: boolean  // W杯初出場
}

export interface ConfederationInfo {
  id: Confederation
  name: string
  sub: string
  iconName: 'globe'
}

export const CONFEDERATIONS: ConfederationInfo[] = [
  { id: 'CONCACAF', name: '北中米カリブ海', sub: 'CONCACAF・開催国含む', iconName: 'globe' },
  { id: 'AFC',      name: 'アジア',         sub: 'AFC',                  iconName: 'globe' },
  { id: 'CAF',      name: 'アフリカ',       sub: 'CAF',                  iconName: 'globe' },
  { id: 'CONMEBOL', name: '南米',           sub: 'CONMEBOL',             iconName: 'globe' },
  { id: 'OFC',      name: 'オセアニア',     sub: 'OFC',                  iconName: 'globe' },
  { id: 'UEFA',     name: 'ヨーロッパ',     sub: 'UEFA',                 iconName: 'globe' },
]

export interface Match {
  id: string
  stage: 'group' | 'r32' | 'r16' | 'qf' | 'sf' | 'third' | 'final'
  group: string
  matchday: number
  date: string   // YYYY-MM-DD
  time: string   // HH:mm (JST)
  team1Id: string
  team2Id: string
  venue: string
  broadcasters: string[]
}

// ===== 出場48チーム =====
export const ALL_TEAMS: Team[] = [
  // ----- CONCACAF（北中米カリブ海）-----
  { id: 'usa', name: 'アメリカ',              flag: '', flagFile: 'america.png',     group: 'D', isPO: false, confederation: 'CONCACAF', isNew: false },
  { id: 'can', name: 'カナダ',                flag: '', flagFile: 'canada.jpg',      group: 'B', isPO: false, confederation: 'CONCACAF', isNew: false },
  { id: 'mex', name: 'メキシコ',              flag: '', flagFile: 'mexico.jpg',      group: 'A', isPO: false, confederation: 'CONCACAF', isNew: false },
  { id: 'pan', name: 'パナマ',                flag: '', flagFile: 'panama.jpg',      group: 'L', isPO: false, confederation: 'CONCACAF', isNew: false },
  { id: 'hai', name: 'ハイチ',                flag: '', flagFile: 'haichi.jpg',      group: 'C', isPO: false, confederation: 'CONCACAF', isNew: false },
  { id: 'cur', name: 'キュラソー',            flag: '', flagFile: 'kyuraso.jpg',     group: 'E', isPO: false, confederation: 'CONCACAF', isNew: true  },
  // ----- AFC（アジア）-----
  { id: 'jpn', name: '日本',                  flag: '', flagFile: 'japan.jpg',       group: 'F', isPO: false, confederation: 'AFC', isNew: false },
  { id: 'aus', name: 'オーストラリア',        flag: '', flagFile: 'austoraria.jpg',  group: 'D', isPO: false, confederation: 'AFC', isNew: false },
  { id: 'kor', name: '韓国',                  flag: '', flagFile: 'colian.jpg',      group: 'A', isPO: false, confederation: 'AFC', isNew: false },
  { id: 'jor', name: 'ヨルダン',              flag: '', flagFile: 'jorudan.jpg',     group: 'J', isPO: false, confederation: 'AFC', isNew: true  },
  { id: 'irn', name: 'イラン',                flag: '', flagFile: 'iran.jpg',        group: 'G', isPO: false, confederation: 'AFC', isNew: false },
  { id: 'uzb', name: 'ウズベキスタン',        flag: '', flagFile: 'uzubeki.jpg',     group: 'K', isPO: false, confederation: 'AFC', isNew: true  },
  { id: 'qat', name: 'カタール',              flag: '', flagFile: 'qataru.jpg',      group: 'B', isPO: false, confederation: 'AFC', isNew: false },
  { id: 'ksa', name: 'サウジアラビア',        flag: '', flagFile: 'sauzi.jpg',       group: 'H', isPO: false, confederation: 'AFC', isNew: false },
  { id: 'irq', name: 'イラク',                flag: '', flagFile: 'iraku.jpg',       group: 'I', isPO: false, confederation: 'AFC', isNew: false },
  // ----- CAF（アフリカ）-----
  { id: 'mar', name: 'モロッコ',              flag: '', flagFile: 'moroko.jpg',      group: 'C', isPO: false, confederation: 'CAF', isNew: false },
  { id: 'tun', name: 'チュニジア',            flag: '', flagFile: 'thunizia.jpg',    group: 'F', isPO: false, confederation: 'CAF', isNew: false },
  { id: 'egy', name: 'エジプト',              flag: '', flagFile: 'eziputo.jpg',     group: 'G', isPO: false, confederation: 'CAF', isNew: false },
  { id: 'alg', name: 'アルジェリア',          flag: '', flagFile: 'arujeria.jpg',    group: 'J', isPO: false, confederation: 'CAF', isNew: false },
  { id: 'cpv', name: 'カーボベルデ',          flag: '', flagFile: 'cabo.jpg',        group: 'H', isPO: false, confederation: 'CAF', isNew: true  },
  { id: 'civ', name: 'コートジボワール',      flag: '', flagFile: 'cotogi.jpg',      group: 'E', isPO: false, confederation: 'CAF', isNew: false },
  { id: 'gha', name: 'ガーナ',                flag: '', flagFile: 'gana.jpg',        group: 'L', isPO: false, confederation: 'CAF', isNew: false },
  { id: 'sen', name: 'セネガル',              flag: '', flagFile: 'senegaru.jpg',    group: 'I', isPO: false, confederation: 'CAF', isNew: false },
  { id: 'rsa', name: '南アフリカ',            flag: '', flagFile: 'southafrica.jpg', group: 'A', isPO: false, confederation: 'CAF', isNew: false },
  { id: 'cod', name: 'コンゴ民主共和国',      flag: '', flagFile: 'congo.jpg',       group: 'K', isPO: false, confederation: 'CAF', isNew: false },
  // ----- CONMEBOL（南米）-----
  { id: 'arg', name: 'アルゼンチン',          flag: '', flagFile: 'arugentina.jpg',  group: 'J', isPO: false, confederation: 'CONMEBOL', isNew: false },
  { id: 'ecu', name: 'エクアドル',            flag: '', flagFile: 'ekuadoru.jpg',    group: 'E', isPO: false, confederation: 'CONMEBOL', isNew: false },
  { id: 'col', name: 'コロンビア',            flag: '', flagFile: 'coronbia.jpg',    group: 'K', isPO: false, confederation: 'CONMEBOL', isNew: false },
  { id: 'uru', name: 'ウルグアイ',            flag: '', flagFile: 'uruguai.jpg',     group: 'H', isPO: false, confederation: 'CONMEBOL', isNew: false },
  { id: 'bra', name: 'ブラジル',              flag: '', flagFile: 'brazil.jpg',      group: 'C', isPO: false, confederation: 'CONMEBOL', isNew: false },
  { id: 'par', name: 'パラグアイ',            flag: '', flagFile: 'paraguay.jpg',    group: 'D', isPO: false, confederation: 'CONMEBOL', isNew: false },
  // ----- OFC（オセアニア）-----
  { id: 'nzl', name: 'ニュージーランド',      flag: '', flagFile: 'newzia.jpg',      group: 'G', isPO: false, confederation: 'OFC',      isNew: false },
  // ----- UEFA（ヨーロッパ）-----
  { id: 'eng', name: 'イングランド',          flag: '', flagFile: 'ingland.jpg',     group: 'L', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'fra', name: 'フランス',              flag: '', flagFile: 'france.jpg',      group: 'I', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'cro', name: 'クロアチア',            flag: '', flagFile: 'kuroatia.jpg',    group: 'L', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'por', name: 'ポルトガル',            flag: '', flagFile: 'porutugas.jpg',   group: 'K', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'nor', name: 'ノルウェー',            flag: '', flagFile: 'noru.jpg',        group: 'I', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'ger', name: 'ドイツ',                flag: '', flagFile: 'german.jpg',      group: 'E', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'ned', name: 'オランダ',              flag: '', flagFile: 'nerdel.jpg',      group: 'F', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'aut', name: 'オーストリア',          flag: '', flagFile: 'aus.jpg',         group: 'J', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'bel', name: 'ベルギー',              flag: '', flagFile: 'berugy.jpg',      group: 'G', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'sco', name: 'スコットランド',        flag: '', flagFile: 'scotland.jpg',    group: 'C', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'esp', name: 'スペイン',              flag: '', flagFile: 'espanol.jpg',     group: 'H', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'sui', name: 'スイス',                flag: '', flagFile: 'suisu.jpg',       group: 'B', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'bih', name: 'ボスニア・ヘルツェゴビナ', flag: '', flagFile: 'bosnia.jpg',   group: 'B', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'swe', name: 'スウェーデン',          flag: '', flagFile: 'sweden.jpg',      group: 'F', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'tur', name: 'トルコ',                flag: '', flagFile: 'toruko.jpg',      group: 'D', isPO: false, confederation: 'UEFA', isNew: false },
  { id: 'cze', name: 'チェコ',                flag: '', flagFile: 'cheko.jpg',       group: 'A', isPO: false, confederation: 'UEFA', isNew: false },
]

// ===== グループステージ日程（FIFA公式）=====
// 参照: https://api.fifa.com/api/v3/calendar/matches?idSeason=285023&language=ja
// - Date は UTC(Z) で返るため、表示は JST(UTC+9) に変換して保持
// - 会場名は FIFA API の日本語表記
const RAW_GROUP_FIXTURES: Array<{
  id: string
  stage: 'group'
  group: string
  matchday: number
  utc: string
  team1Id: string
  team2Id: string
  venue: string
}> = [
  { id: `m1`, stage: 'group', group: 'A', matchday: 1, utc: '2026-06-11T19:00:00Z', team1Id: 'mex', team2Id: 'rsa', venue: 'メキシコシティスタジアム（メキシコシティ）' },
  { id: `m2`, stage: 'group', group: 'A', matchday: 1, utc: '2026-06-12T02:00:00Z', team1Id: 'kor', team2Id: 'cze', venue: 'グアダラハラスタジアム（グアダラハラ）' },
  { id: `m3`, stage: 'group', group: 'B', matchday: 1, utc: '2026-06-12T19:00:00Z', team1Id: 'can', team2Id: 'bih', venue: 'トロントスタジアム（トロント）' },
  { id: `m4`, stage: 'group', group: 'D', matchday: 1, utc: '2026-06-13T01:00:00Z', team1Id: 'usa', team2Id: 'par', venue: 'ロサンゼルススタジアム（ロサンゼルス）' },
  { id: `m5`, stage: 'group', group: 'C', matchday: 1, utc: '2026-06-14T01:00:00Z', team1Id: 'hai', team2Id: 'sco', venue: 'ボストンスタジアム（ボストン）' },
  { id: `m6`, stage: 'group', group: 'D', matchday: 1, utc: '2026-06-14T04:00:00Z', team1Id: 'aus', team2Id: 'tur', venue: 'BCプレイスバンクーバー（バンクーバー）' },
  { id: `m7`, stage: 'group', group: 'C', matchday: 1, utc: '2026-06-13T22:00:00Z', team1Id: 'bra', team2Id: 'mar', venue: 'ニューヨーク/ニュージャージースタジアム（ニューヨーク）' },
  { id: `m8`, stage: 'group', group: 'B', matchday: 1, utc: '2026-06-13T19:00:00Z', team1Id: 'qat', team2Id: 'sui', venue: 'サンフランシスコベイエリアスタジアム（サンフランシスコ・ベイエリア）' },
  { id: `m9`, stage: 'group', group: 'E', matchday: 1, utc: '2026-06-14T23:00:00Z', team1Id: 'civ', team2Id: 'ecu', venue: 'フィラデルフィアスタジアム（フィラデルフィア）' },
  { id: `m10`, stage: 'group', group: 'E', matchday: 1, utc: '2026-06-14T17:00:00Z', team1Id: 'ger', team2Id: 'cur', venue: 'ヒューストンスタジアム（ヒューストン）' },
  { id: `m11`, stage: 'group', group: 'F', matchday: 1, utc: '2026-06-14T20:00:00Z', team1Id: 'ned', team2Id: 'jpn', venue: 'ダラススタジアム（ダラス）' },
  { id: `m12`, stage: 'group', group: 'F', matchday: 1, utc: '2026-06-15T02:00:00Z', team1Id: 'swe', team2Id: 'tun', venue: 'モンテレースタジアム（モンテレイ）' },
  { id: `m13`, stage: 'group', group: 'H', matchday: 1, utc: '2026-06-15T22:00:00Z', team1Id: 'ksa', team2Id: 'uru', venue: 'マイアミスタジアム（マイアミ）' },
  { id: `m14`, stage: 'group', group: 'H', matchday: 1, utc: '2026-06-15T16:00:00Z', team1Id: 'esp', team2Id: 'cpv', venue: 'アトランタスタジアム（アトランタ）' },
  { id: `m15`, stage: 'group', group: 'G', matchday: 1, utc: '2026-06-16T01:00:00Z', team1Id: 'irn', team2Id: 'nzl', venue: 'ロサンゼルススタジアム（ロサンゼルス）' },
  { id: `m16`, stage: 'group', group: 'G', matchday: 1, utc: '2026-06-15T19:00:00Z', team1Id: 'bel', team2Id: 'egy', venue: 'シアトルスタジアム（シアトル）' },
  { id: `m17`, stage: 'group', group: 'I', matchday: 1, utc: '2026-06-16T19:00:00Z', team1Id: 'fra', team2Id: 'sen', venue: 'ニューヨーク/ニュージャージースタジアム（ニューヨーク）' },
  { id: `m18`, stage: 'group', group: 'I', matchday: 1, utc: '2026-06-16T22:00:00Z', team1Id: 'irq', team2Id: 'nor', venue: 'ボストンスタジアム（ボストン）' },
  { id: `m19`, stage: 'group', group: 'J', matchday: 1, utc: '2026-06-17T01:00:00Z', team1Id: 'arg', team2Id: 'alg', venue: 'カンザスシティスタジアム（カンザスシティ）' },
  { id: `m20`, stage: 'group', group: 'J', matchday: 1, utc: '2026-06-17T04:00:00Z', team1Id: 'aut', team2Id: 'jor', venue: 'サンフランシスコベイエリアスタジアム（サンフランシスコ・ベイエリア）' },
  { id: `m21`, stage: 'group', group: 'L', matchday: 1, utc: '2026-06-17T23:00:00Z', team1Id: 'gha', team2Id: 'pan', venue: 'トロントスタジアム（トロント）' },
  { id: `m22`, stage: 'group', group: 'L', matchday: 1, utc: '2026-06-17T20:00:00Z', team1Id: 'eng', team2Id: 'cro', venue: 'ダラススタジアム（ダラス）' },
  { id: `m23`, stage: 'group', group: 'K', matchday: 1, utc: '2026-06-17T17:00:00Z', team1Id: 'por', team2Id: 'cod', venue: 'ヒューストンスタジアム（ヒューストン）' },
  { id: `m24`, stage: 'group', group: 'K', matchday: 1, utc: '2026-06-18T02:00:00Z', team1Id: 'uzb', team2Id: 'col', venue: 'メキシコシティスタジアム（メキシコシティ）' },
  { id: `m25`, stage: 'group', group: 'A', matchday: 2, utc: '2026-06-18T16:00:00Z', team1Id: 'cze', team2Id: 'rsa', venue: 'アトランタスタジアム（アトランタ）' },
  { id: `m26`, stage: 'group', group: 'B', matchday: 2, utc: '2026-06-18T19:00:00Z', team1Id: 'sui', team2Id: 'bih', venue: 'ロサンゼルススタジアム（ロサンゼルス）' },
  { id: `m27`, stage: 'group', group: 'B', matchday: 2, utc: '2026-06-18T22:00:00Z', team1Id: 'can', team2Id: 'qat', venue: 'BCプレイスバンクーバー（バンクーバー）' },
  { id: `m28`, stage: 'group', group: 'A', matchday: 2, utc: '2026-06-19T01:00:00Z', team1Id: 'mex', team2Id: 'kor', venue: 'グアダラハラスタジアム（グアダラハラ）' },
  { id: `m29`, stage: 'group', group: 'C', matchday: 2, utc: '2026-06-20T00:30:00Z', team1Id: 'bra', team2Id: 'hai', venue: 'フィラデルフィアスタジアム（フィラデルフィア）' },
  { id: `m30`, stage: 'group', group: 'C', matchday: 2, utc: '2026-06-19T22:00:00Z', team1Id: 'sco', team2Id: 'mar', venue: 'ボストンスタジアム（ボストン）' },
  { id: `m31`, stage: 'group', group: 'D', matchday: 2, utc: '2026-06-20T03:00:00Z', team1Id: 'tur', team2Id: 'par', venue: 'サンフランシスコベイエリアスタジアム（サンフランシスコ・ベイエリア）' },
  { id: `m32`, stage: 'group', group: 'D', matchday: 2, utc: '2026-06-19T19:00:00Z', team1Id: 'usa', team2Id: 'aus', venue: 'シアトルスタジアム（シアトル）' },
  { id: `m33`, stage: 'group', group: 'E', matchday: 2, utc: '2026-06-20T20:00:00Z', team1Id: 'ger', team2Id: 'civ', venue: 'トロントスタジアム（トロント）' },
  { id: `m34`, stage: 'group', group: 'E', matchday: 2, utc: '2026-06-21T00:00:00Z', team1Id: 'ecu', team2Id: 'cur', venue: 'カンザスシティスタジアム（カンザスシティ）' },
  { id: `m35`, stage: 'group', group: 'F', matchday: 2, utc: '2026-06-20T17:00:00Z', team1Id: 'ned', team2Id: 'swe', venue: 'ヒューストンスタジアム（ヒューストン）' },
  { id: `m36`, stage: 'group', group: 'F', matchday: 2, utc: '2026-06-21T04:00:00Z', team1Id: 'tun', team2Id: 'jpn', venue: 'モンテレースタジアム（モンテレイ）' },
  { id: `m37`, stage: 'group', group: 'H', matchday: 2, utc: '2026-06-21T22:00:00Z', team1Id: 'uru', team2Id: 'cpv', venue: 'マイアミスタジアム（マイアミ）' },
  { id: `m38`, stage: 'group', group: 'H', matchday: 2, utc: '2026-06-21T16:00:00Z', team1Id: 'esp', team2Id: 'ksa', venue: 'アトランタスタジアム（アトランタ）' },
  { id: `m39`, stage: 'group', group: 'G', matchday: 2, utc: '2026-06-21T19:00:00Z', team1Id: 'bel', team2Id: 'irn', venue: 'ロサンゼルススタジアム（ロサンゼルス）' },
  { id: `m40`, stage: 'group', group: 'G', matchday: 2, utc: '2026-06-22T01:00:00Z', team1Id: 'nzl', team2Id: 'egy', venue: 'BCプレイスバンクーバー（バンクーバー）' },
  { id: `m41`, stage: 'group', group: 'I', matchday: 2, utc: '2026-06-23T00:00:00Z', team1Id: 'nor', team2Id: 'sen', venue: 'ニューヨーク/ニュージャージースタジアム（ニューヨーク）' },
  { id: `m42`, stage: 'group', group: 'I', matchday: 2, utc: '2026-06-22T21:00:00Z', team1Id: 'fra', team2Id: 'irq', venue: 'フィラデルフィアスタジアム（フィラデルフィア）' },
  { id: `m43`, stage: 'group', group: 'J', matchday: 2, utc: '2026-06-22T17:00:00Z', team1Id: 'arg', team2Id: 'aut', venue: 'ダラススタジアム（ダラス）' },
  { id: `m44`, stage: 'group', group: 'J', matchday: 2, utc: '2026-06-23T03:00:00Z', team1Id: 'jor', team2Id: 'alg', venue: 'サンフランシスコベイエリアスタジアム（サンフランシスコ・ベイエリア）' },
  { id: `m45`, stage: 'group', group: 'L', matchday: 2, utc: '2026-06-23T20:00:00Z', team1Id: 'eng', team2Id: 'gha', venue: 'ボストンスタジアム（ボストン）' },
  { id: `m46`, stage: 'group', group: 'L', matchday: 2, utc: '2026-06-23T23:00:00Z', team1Id: 'pan', team2Id: 'cro', venue: 'トロントスタジアム（トロント）' },
  { id: `m47`, stage: 'group', group: 'K', matchday: 2, utc: '2026-06-23T17:00:00Z', team1Id: 'por', team2Id: 'uzb', venue: 'ヒューストンスタジアム（ヒューストン）' },
  { id: `m48`, stage: 'group', group: 'K', matchday: 2, utc: '2026-06-24T02:00:00Z', team1Id: 'col', team2Id: 'cod', venue: 'グアダラハラスタジアム（グアダラハラ）' },
  { id: `m49`, stage: 'group', group: 'C', matchday: 3, utc: '2026-06-24T22:00:00Z', team1Id: 'sco', team2Id: 'bra', venue: 'マイアミスタジアム（マイアミ）' },
  { id: `m50`, stage: 'group', group: 'C', matchday: 3, utc: '2026-06-24T22:00:00Z', team1Id: 'mar', team2Id: 'hai', venue: 'アトランタスタジアム（アトランタ）' },
  { id: `m51`, stage: 'group', group: 'B', matchday: 3, utc: '2026-06-24T19:00:00Z', team1Id: 'sui', team2Id: 'can', venue: 'BCプレイスバンクーバー（バンクーバー）' },
  { id: `m52`, stage: 'group', group: 'B', matchday: 3, utc: '2026-06-24T19:00:00Z', team1Id: 'bih', team2Id: 'qat', venue: 'シアトルスタジアム（シアトル）' },
  { id: `m53`, stage: 'group', group: 'A', matchday: 3, utc: '2026-06-25T01:00:00Z', team1Id: 'cze', team2Id: 'mex', venue: 'メキシコシティスタジアム（メキシコシティ）' },
  { id: `m54`, stage: 'group', group: 'A', matchday: 3, utc: '2026-06-25T01:00:00Z', team1Id: 'rsa', team2Id: 'kor', venue: 'モンテレースタジアム（モンテレイ）' },
  { id: `m55`, stage: 'group', group: 'E', matchday: 3, utc: '2026-06-25T20:00:00Z', team1Id: 'cur', team2Id: 'civ', venue: 'フィラデルフィアスタジアム（フィラデルフィア）' },
  { id: `m56`, stage: 'group', group: 'E', matchday: 3, utc: '2026-06-25T20:00:00Z', team1Id: 'ecu', team2Id: 'ger', venue: 'ニューヨーク/ニュージャージースタジアム（ニューヨーク）' },
  { id: `m57`, stage: 'group', group: 'F', matchday: 3, utc: '2026-06-25T23:00:00Z', team1Id: 'jpn', team2Id: 'swe', venue: 'ダラススタジアム（ダラス）' },
  { id: `m58`, stage: 'group', group: 'F', matchday: 3, utc: '2026-06-25T23:00:00Z', team1Id: 'tun', team2Id: 'ned', venue: 'カンザスシティスタジアム（カンザスシティ）' },
  { id: `m59`, stage: 'group', group: 'D', matchday: 3, utc: '2026-06-26T02:00:00Z', team1Id: 'tur', team2Id: 'usa', venue: 'ロサンゼルススタジアム（ロサンゼルス）' },
  { id: `m60`, stage: 'group', group: 'D', matchday: 3, utc: '2026-06-26T02:00:00Z', team1Id: 'par', team2Id: 'aus', venue: 'サンフランシスコベイエリアスタジアム（サンフランシスコ・ベイエリア）' },
  { id: `m61`, stage: 'group', group: 'I', matchday: 3, utc: '2026-06-26T19:00:00Z', team1Id: 'nor', team2Id: 'fra', venue: 'ボストンスタジアム（ボストン）' },
  { id: `m62`, stage: 'group', group: 'I', matchday: 3, utc: '2026-06-26T19:00:00Z', team1Id: 'sen', team2Id: 'irq', venue: 'トロントスタジアム（トロント）' },
  { id: `m63`, stage: 'group', group: 'G', matchday: 3, utc: '2026-06-27T03:00:00Z', team1Id: 'egy', team2Id: 'irn', venue: 'シアトルスタジアム（シアトル）' },
  { id: `m64`, stage: 'group', group: 'G', matchday: 3, utc: '2026-06-27T03:00:00Z', team1Id: 'nzl', team2Id: 'bel', venue: 'BCプレイスバンクーバー（バンクーバー）' },
  { id: `m65`, stage: 'group', group: 'H', matchday: 3, utc: '2026-06-27T00:00:00Z', team1Id: 'cpv', team2Id: 'ksa', venue: 'ヒューストンスタジアム（ヒューストン）' },
  { id: `m66`, stage: 'group', group: 'H', matchday: 3, utc: '2026-06-27T00:00:00Z', team1Id: 'uru', team2Id: 'esp', venue: 'グアダラハラスタジアム（グアダラハラ）' },
  { id: `m67`, stage: 'group', group: 'L', matchday: 3, utc: '2026-06-27T21:00:00Z', team1Id: 'pan', team2Id: 'eng', venue: 'ニューヨーク/ニュージャージースタジアム（ニューヨーク）' },
  { id: `m68`, stage: 'group', group: 'L', matchday: 3, utc: '2026-06-27T21:00:00Z', team1Id: 'cro', team2Id: 'gha', venue: 'フィラデルフィアスタジアム（フィラデルフィア）' },
  { id: `m69`, stage: 'group', group: 'J', matchday: 3, utc: '2026-06-28T02:00:00Z', team1Id: 'alg', team2Id: 'aut', venue: 'カンザスシティスタジアム（カンザスシティ）' },
  { id: `m70`, stage: 'group', group: 'J', matchday: 3, utc: '2026-06-28T02:00:00Z', team1Id: 'jor', team2Id: 'arg', venue: 'ダラススタジアム（ダラス）' },
  { id: `m71`, stage: 'group', group: 'K', matchday: 3, utc: '2026-06-27T23:30:00Z', team1Id: 'col', team2Id: 'por', venue: 'マイアミスタジアム（マイアミ）' },
  { id: `m72`, stage: 'group', group: 'K', matchday: 3, utc: '2026-06-27T23:30:00Z', team1Id: 'cod', team2Id: 'uzb', venue: 'アトランタスタジアム（アトランタ）' },
]

function utcToJstDateTime(utc: string): { date: string; time: string } {
  const d = new Date(utc)
  const jst = new Date(d.getTime() + 9 * 60 * 60 * 1000)
  const iso = jst.toISOString()
  return { date: iso.slice(0, 10), time: iso.slice(11, 16) }
}

function matchNoFromId(id: string): number | null {
  const m = /^m(\d+)$/.exec(id)
  if (!m) return null
  const n = Number(m[1])
  return Number.isFinite(n) ? n : null
}

function broadcastersForMatch(match: Omit<Match, 'broadcasters'>): string[] {
  const matchNo = matchNoFromId(match.id)
  const isJapanMatch = match.team1Id === 'jpn' || match.team2Id === 'jpn'

  // 特別枠（表の明示指定）
  if (matchNo === 1) return ['NHK総合', 'DAZN', 'NHK BSプレミアム4K']
  if (matchNo === 2) return ['DAZN', 'NHK BSプレミアム4K', '地上波未定※']
  if (matchNo === 104) return ['NHK総合', 'DAZN', 'NHK BSプレミアム4K']

  // 日本戦（表の指定日）
  if (isJapanMatch && match.date === '2026-06-15')
    return ['NHK総合', 'DAZN（無料）', 'NHK BSプレミアム4K']
  if (isJapanMatch && match.date === '2026-06-21')
    return ['日本テレビ', 'NHK BS', 'DAZN（無料）', 'NHK BSプレミアム4K']
  if (isJapanMatch && match.date === '2026-06-26')
    return ['NHK総合', 'DAZN（無料）', 'NHK BSプレミアム4K']

  // それ以外は表のレンジで割り当て
  if (matchNo !== null) {
    const defaultGroup = ['DAZN', 'NHK BSプレミアム4K', '地上波未定※']
    const defaultKO = ['DAZN', 'NHK BSプレミアム4K', '地上波未定※']

    if (matchNo >= 3 && matchNo <= 72) return defaultGroup
    if (matchNo >= 73 && matchNo <= 103) return defaultKO
  }

  return ['DAZN', 'NHK BSプレミアム4K', '地上波未定※']
}

function withBroadcasters(matches: Array<Omit<Match, 'broadcasters'>>): Match[] {
  return matches.map((m) => ({ ...m, broadcasters: broadcastersForMatch(m) }))
}

const GROUP_MATCHES: Array<Omit<Match, 'broadcasters'>> = RAW_GROUP_FIXTURES.map(({ utc, ...rest }) => {
  const { date, time } = utcToJstDateTime(utc)
  return { ...rest, date, time }
})

// FIFA API (idSeason=285023) から取得した決勝トーナメント(32試合+3決)
// 取得日: 2026-04-09
const RAW_KO_FIXTURES: Array<{
  id: string
  stage: 'r32' | 'r16' | 'qf' | 'sf' | 'third' | 'final'
  group: string
  matchday: number
  utc: string
  team1Id: string
  team2Id: string
  venue: string
}> = [
  { id: `m73`, stage: 'r32', group: '', matchday: 0, utc: '2026-06-28T19:00:00Z', team1Id: '2A', team2Id: '2B', venue: 'ロサンゼルススタジアム（ロサンゼルス）' },
  { id: `m74`, stage: 'r32', group: '', matchday: 0, utc: '2026-06-29T20:30:00Z', team1Id: '1E', team2Id: '3ABCDF', venue: 'ボストンスタジアム（ボストン）' },
  { id: `m75`, stage: 'r32', group: '', matchday: 0, utc: '2026-06-30T01:00:00Z', team1Id: '1F', team2Id: '2C', venue: 'モンテレースタジアム（モンテレイ）' },
  { id: `m76`, stage: 'r32', group: '', matchday: 0, utc: '2026-06-29T17:00:00Z', team1Id: '1C', team2Id: '2F', venue: 'ヒューストンスタジアム（ヒューストン）' },
  { id: `m77`, stage: 'r32', group: '', matchday: 0, utc: '2026-06-30T21:00:00Z', team1Id: '1I', team2Id: '3CDFGH', venue: 'ニューヨーク/ニュージャージースタジアム（ニューヨーク）' },
  { id: `m78`, stage: 'r32', group: '', matchday: 0, utc: '2026-06-30T17:00:00Z', team1Id: '2E', team2Id: '2I', venue: 'ダラススタジアム（ダラス）' },
  { id: `m79`, stage: 'r32', group: '', matchday: 0, utc: '2026-07-01T01:00:00Z', team1Id: '1A', team2Id: '3CEFHI', venue: 'メキシコシティスタジアム（メキシコシティ）' },
  { id: `m80`, stage: 'r32', group: '', matchday: 0, utc: '2026-07-01T16:00:00Z', team1Id: '1L', team2Id: '3EHIJK', venue: 'アトランタスタジアム（アトランタ）' },
  { id: `m81`, stage: 'r32', group: '', matchday: 0, utc: '2026-07-02T00:00:00Z', team1Id: '1D', team2Id: '3BEFIJ', venue: 'サンフランシスコベイエリアスタジアム（サンフランシスコ・ベイエリア）' },
  { id: `m82`, stage: 'r32', group: '', matchday: 0, utc: '2026-07-01T20:00:00Z', team1Id: '1G', team2Id: '3AEHIJ', venue: 'シアトルスタジアム（シアトル）' },
  { id: `m83`, stage: 'r32', group: '', matchday: 0, utc: '2026-07-02T23:00:00Z', team1Id: '2K', team2Id: '2L', venue: 'トロントスタジアム（トロント）' },
  { id: `m84`, stage: 'r32', group: '', matchday: 0, utc: '2026-07-02T19:00:00Z', team1Id: '1H', team2Id: '2J', venue: 'ロサンゼルススタジアム（ロサンゼルス）' },
  { id: `m85`, stage: 'r32', group: '', matchday: 0, utc: '2026-07-03T03:00:00Z', team1Id: '1B', team2Id: '3EFGIJ', venue: 'BCプレイスバンクーバー（バンクーバー）' },
  { id: `m86`, stage: 'r32', group: '', matchday: 0, utc: '2026-07-03T22:00:00Z', team1Id: '1J', team2Id: '2H', venue: 'マイアミスタジアム（マイアミ）' },
  { id: `m87`, stage: 'r32', group: '', matchday: 0, utc: '2026-07-04T01:30:00Z', team1Id: '1K', team2Id: '3DEIJL', venue: 'カンザスシティスタジアム（カンザスシティ）' },
  { id: `m88`, stage: 'r32', group: '', matchday: 0, utc: '2026-07-03T18:00:00Z', team1Id: '2D', team2Id: '2G', venue: 'ダラススタジアム（ダラス）' },
  { id: `m89`, stage: 'r16', group: '', matchday: 0, utc: '2026-07-04T21:00:00Z', team1Id: 'W74', team2Id: 'W77', venue: 'フィラデルフィアスタジアム（フィラデルフィア）' },
  { id: `m90`, stage: 'r16', group: '', matchday: 0, utc: '2026-07-04T17:00:00Z', team1Id: 'W73', team2Id: 'W75', venue: 'ヒューストンスタジアム（ヒューストン）' },
  { id: `m91`, stage: 'r16', group: '', matchday: 0, utc: '2026-07-05T20:00:00Z', team1Id: 'W76', team2Id: 'W78', venue: 'ニューヨーク/ニュージャージースタジアム（ニューヨーク）' },
  { id: `m92`, stage: 'r16', group: '', matchday: 0, utc: '2026-07-06T00:00:00Z', team1Id: 'W79', team2Id: 'W80', venue: 'メキシコシティスタジアム（メキシコシティ）' },
  { id: `m93`, stage: 'r16', group: '', matchday: 0, utc: '2026-07-06T19:00:00Z', team1Id: 'W83', team2Id: 'W84', venue: 'ダラススタジアム（ダラス）' },
  { id: `m94`, stage: 'r16', group: '', matchday: 0, utc: '2026-07-07T00:00:00Z', team1Id: 'W81', team2Id: 'W82', venue: 'シアトルスタジアム（シアトル）' },
  { id: `m95`, stage: 'r16', group: '', matchday: 0, utc: '2026-07-07T16:00:00Z', team1Id: 'W86', team2Id: 'W88', venue: 'アトランタスタジアム（アトランタ）' },
  { id: `m96`, stage: 'r16', group: '', matchday: 0, utc: '2026-07-07T20:00:00Z', team1Id: 'W85', team2Id: 'W87', venue: 'BCプレイスバンクーバー（バンクーバー）' },
  { id: `m97`, stage: 'qf', group: '', matchday: 0, utc: '2026-07-09T20:00:00Z', team1Id: 'W89', team2Id: 'W90', venue: 'ボストンスタジアム（ボストン）' },
  { id: `m98`, stage: 'qf', group: '', matchday: 0, utc: '2026-07-10T19:00:00Z', team1Id: 'W93', team2Id: 'W94', venue: 'ロサンゼルススタジアム（ロサンゼルス）' },
  { id: `m99`, stage: 'qf', group: '', matchday: 0, utc: '2026-07-11T21:00:00Z', team1Id: 'W91', team2Id: 'W92', venue: 'マイアミスタジアム（マイアミ）' },
  { id: `m100`, stage: 'qf', group: '', matchday: 0, utc: '2026-07-12T01:00:00Z', team1Id: 'W95', team2Id: 'W96', venue: 'カンザスシティスタジアム（カンザスシティ）' },
  { id: `m101`, stage: 'sf', group: '', matchday: 0, utc: '2026-07-14T19:00:00Z', team1Id: 'W97', team2Id: 'W98', venue: 'ダラススタジアム（ダラス）' },
  { id: `m102`, stage: 'sf', group: '', matchday: 0, utc: '2026-07-15T19:00:00Z', team1Id: 'W99', team2Id: 'W100', venue: 'アトランタスタジアム（アトランタ）' },
  { id: `m103`, stage: 'third', group: '', matchday: 0, utc: '2026-07-18T21:00:00Z', team1Id: 'RU101', team2Id: 'RU102', venue: 'マイアミスタジアム（マイアミ）' },
  { id: `m104`, stage: 'final', group: '', matchday: 0, utc: '2026-07-19T19:00:00Z', team1Id: 'W101', team2Id: 'W102', venue: 'ニューヨーク/ニュージャージースタジアム（ニューヨーク）' },
]

const KO_MATCHES: Array<Omit<Match, 'broadcasters'>> = RAW_KO_FIXTURES.map(({ utc, ...rest }) => {
  const { date, time } = utcToJstDateTime(utc)
  return { ...rest, date, time }
})

export const ALL_MATCHES: Match[] = withBroadcasters([...GROUP_MATCHES, ...KO_MATCHES])

export const TOURNAMENT_KICKOFFS_BY_ROUND: Array<
  Array<{ id: string; date: string; time: string; venue: string }>
> = [
  KO_MATCHES.filter((m) => m.stage === 'r32').map(({ id, date, time, venue }) => ({ id, date, time, venue })),
  KO_MATCHES.filter((m) => m.stage === 'r16').map(({ id, date, time, venue }) => ({ id, date, time, venue })),
  KO_MATCHES.filter((m) => m.stage === 'qf').map(({ id, date, time, venue }) => ({ id, date, time, venue })),
  KO_MATCHES.filter((m) => m.stage === 'sf').map(({ id, date, time, venue }) => ({ id, date, time, venue })),
  KO_MATCHES.filter((m) => m.stage === 'final').map(({ id, date, time, venue }) => ({ id, date, time, venue })),
]

export const GROUPS = ['A','B','C','D','E','F','G','H','I','J','K','L'] as const

// ===== 注目試合判定 =====
// 画像参照のFIFAランキング TOP10（2026年想定）
export const FIFA_TOP10_IDS = new Set<string>([
  'fra', // 1位 フランス
  'esp', // 2位 スペイン
  'arg', // 3位 アルゼンチン
  'eng', // 4位 イングランド
  'por', // 5位 ポルトガル
  'bra', // 6位 ブラジル
  'ned', // 7位 オランダ
  'mar', // 8位 モロッコ
  'bel', // 9位 ベルギー
  'ger', // 10位 ドイツ
])

/**
 * 注目試合の判定関数（再利用可能）
 * - 日本代表が出場する試合
 * - FIFAランキングTOP10同士の試合
 */
export function isFeaturedMatch(match: Match): boolean {
  const isJapanMatch = match.team1Id === 'jpn' || match.team2Id === 'jpn'
  const bothTop10 = FIFA_TOP10_IDS.has(match.team1Id) && FIFA_TOP10_IDS.has(match.team2Id)
  return isJapanMatch || bothTop10
}

/** 注目バッジのラベルを返す */
export function featuredMatchLabel(match: Match): string {
  const isJapan = match.team1Id === 'jpn' || match.team2Id === 'jpn'
  const opponentIsTop10 =
    FIFA_TOP10_IDS.has(match.team1Id) && FIFA_TOP10_IDS.has(match.team2Id)

  if (isJapan && opponentIsTop10) return '日本戦 × TOP10'
  if (isJapan) return '日本戦'
  return 'TOP10対決'
}

// ===== 型定義: 試合スコア・順位表 =====
export interface MatchScore {
  team1Score: number | null
  team2Score: number | null
}

export interface StandingRow {
  teamId: string
  played: number
  won: number
  drawn: number
  lost: number
  gf: number   // goals for
  ga: number   // goals against
  gd: number   // goal difference
  pts: number
}

const SCORES_KEY = 'wc2026-match-scores'

function loadScores(): Record<string, MatchScore> {
  try {
    return JSON.parse(localStorage.getItem(SCORES_KEY) ?? '{}')
  } catch {
    return {}
  }
}

// ===== Pinia ストア =====
export const useWorldCupStore = defineStore('worldcup', () => {
  // ===== 視聴時間帯（localStorageで永続化） =====
  type TimePrefKey = 'wakeUp' | 'departure' | 'arrival'
  const _savedTimePrefs = JSON.parse(localStorage.getItem('wc-time-prefs') ?? '{}') as Partial<
    Record<TimePrefKey, string>
  >
  const timePrefs = reactive<Record<TimePrefKey, string>>({
    wakeUp: _savedTimePrefs.wakeUp ?? '',
    departure: _savedTimePrefs.departure ?? '',
    arrival: _savedTimePrefs.arrival ?? '',
  })

  function setTimePref(key: TimePrefKey, value: string) {
    timePrefs[key] = value
    localStorage.setItem('wc-time-prefs', JSON.stringify(timePrefs))
  }

  watch(
    timePrefs,
    () => {
      localStorage.setItem('wc-time-prefs', JSON.stringify(timePrefs))
    },
    { deep: true },
  )

  // ===== 応援チーム選択（localStorageで永続化） =====
  const _savedSelected = JSON.parse(localStorage.getItem('wc-selected-teams') ?? '[]') as string[]
  const selectedTeams = ref<Set<string>>(new Set(_savedSelected))

  function toggleTeam(id: string) {
    const next = new Set(selectedTeams.value)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    selectedTeams.value = next
    localStorage.setItem('wc-selected-teams', JSON.stringify([...next]))
  }

  function isSelected(id: string): boolean {
    return selectedTeams.value.has(id)
  }

  const selectedCount = computed(() => selectedTeams.value.size)

  // ===== お気に入り（localStorageで永続化） =====
  const _saved = JSON.parse(localStorage.getItem('wc-favorites') ?? '[]') as string[]
  const favorites = ref<Set<string>>(new Set(_saved))

  function toggleFavorite(id: string) {
    const next = new Set(favorites.value)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    favorites.value = next
    localStorage.setItem('wc-favorites', JSON.stringify([...next]))
  }

  function isFavorite(id: string): boolean {
    return favorites.value.has(id)
  }

  const favoriteCount = computed(() => favorites.value.size)

  // 注目試合（日程順）
  const featuredMatches = computed(() =>
    ALL_MATCHES
      .filter(isFeaturedMatch)
      .sort((a, b) =>
        a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date)
      )
  )

  // お気に入りチームが関わる全試合（日程順）
  const favoriteMatches = computed(() =>
    ALL_MATCHES
      .filter(m => favorites.value.has(m.team1Id) || favorites.value.has(m.team2Id))
      .sort((a, b) =>
        a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date)
      )
  )

  // ===== グループステージ スコア管理 =====
  const matchScores = reactive<Record<string, MatchScore>>(loadScores())

  function setMatchScore(matchId: string, team1Score: number | null, team2Score: number | null) {
    matchScores[matchId] = { team1Score, team2Score }
    localStorage.setItem(SCORES_KEY, JSON.stringify(matchScores))
  }

  function getMatchScore(matchId: string): MatchScore {
    return matchScores[matchId] ?? { team1Score: null, team2Score: null }
  }

  /** グループの順位表を計算して返す */
  function getGroupStandings(group: string): StandingRow[] {
    const groupMatches = ALL_MATCHES.filter(m => m.stage === 'group' && m.group === group)
    const teamIds = [...new Set(groupMatches.flatMap(m => [m.team1Id, m.team2Id]))]

    const rows: Record<string, StandingRow> = {}
    for (const id of teamIds) {
      rows[id] = { teamId: id, played: 0, won: 0, drawn: 0, lost: 0, gf: 0, ga: 0, gd: 0, pts: 0 }
    }

    for (const match of groupMatches) {
      const score = matchScores[match.id]
      if (score?.team1Score == null || score?.team2Score == null) continue

      const s1 = score.team1Score
      const s2 = score.team2Score
      const r1 = rows[match.team1Id]
      const r2 = rows[match.team2Id]
      if (!r1 || !r2) continue

      r1.played++; r2.played++
      r1.gf += s1; r1.ga += s2
      r2.gf += s2; r2.ga += s1

      if (s1 > s2)      { r1.won++; r1.pts += 3; r2.lost++ }
      else if (s1 < s2) { r2.won++; r2.pts += 3; r1.lost++ }
      else              { r1.drawn++; r1.pts++; r2.drawn++; r2.pts++ }
    }

    for (const row of Object.values(rows)) row.gd = row.gf - row.ga

    return Object.values(rows).sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts
      if (b.gd  !== a.gd)  return b.gd  - a.gd
      if (b.gf  !== a.gf)  return b.gf  - a.gf
      return a.teamId.localeCompare(b.teamId)
    })
  }

  // ===== ヘルパー =====
  function getTeamById(id: string): Team | undefined {
    return ALL_TEAMS.find(t => t.id === id)
  }

  function getMatchesByTeamId(teamId: string): Match[] {
    return ALL_MATCHES.filter(m => m.team1Id === teamId || m.team2Id === teamId)
  }

  function getMatchesByGroup(group: string): Match[] {
    return ALL_MATCHES.filter(m => m.stage === 'group' && m.group === group)
  }

  function formatDate(dateStr: string): string {
    const d = new Date(dateStr)
    const day = ['日','月','火','水','木','金','土'][d.getDay()]
    return `${d.getMonth() + 1}/${d.getDate()}(${day})`
  }

  return {
    timePrefs,
    setTimePref,
    selectedTeams,
    selectedCount,
    toggleTeam,
    isSelected,
    favorites,
    favoriteCount,
    featuredMatches,
    favoriteMatches,
    toggleFavorite,
    isFavorite,
    getTeamById,
    getMatchesByTeamId,
    getMatchesByGroup,
    formatDate,
    matchScores,
    setMatchScore,
    getMatchScore,
    getGroupStandings,
  }
})
