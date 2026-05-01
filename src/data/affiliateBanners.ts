import type { AffiliateBanner } from '../components/AffiliateGrid.vue'

/**
 * A8.net アフィリエイトバナー一覧
 * label: GA4イベントのラベルにもなる
 */
export const AFFILIATE_BANNERS: AffiliateBanner[] = [
  {
    id: 'banner-01',
    label: 'MYPROTEIN',
    href: 'https://px.a8.net/svt/ejp?a8mat=4B1RXQ+584ZXU+45DI+5ZU29',
    imgSrc:
      'https://www21.a8.net/svt/bgt?aid=260423342316&wid=001&eno=01&mid=s00000019359001007000&mc=1',
    imgWidth: 120,
    imgHeight: 60,
    trackingSrc: 'https://www18.a8.net/0.gif?a8mat=4B1RXQ+584ZXU+45DI+5ZU29',
    alt: '',
  },
  {
    id: 'banner-02',
    label: 'アスリート栄養学講座',
    href: 'https://px.a8.net/svt/ejp?a8mat=4B1RXQ+461982+4N8K+25FMXT',
    imgSrc:
      'https://www27.a8.net/svt/bgt?aid=260423342252&wid=001&eno=01&mid=s00000021674013006000&mc=1',
    imgWidth: 300,
    imgHeight: 250,
    trackingSrc: 'https://www16.a8.net/0.gif?a8mat=4B1RXQ+461982+4N8K+25FMXT',
    alt: '',
  },
  {
    id: 'banner-03',
    label: 'roun（ラウン）',
    href: 'https://px.a8.net/svt/ejp?a8mat=4B1RXQ+5FA776+4QM8+60WN5',
    imgSrc:
      'https://www24.a8.net/svt/bgt?aid=260423342328&wid=001&eno=01&mid=s00000022112001012000&mc=1',
    imgWidth: 300,
    imgHeight: 250,
    trackingSrc: 'https://www18.a8.net/0.gif?a8mat=4B1RXQ+5FA776+4QM8+60WN5',
    alt: '',
  },
  {
    id: 'banner-04',
    label: 'ムラサキスポーツ',
    href: 'https://px.a8.net/svt/ejp?a8mat=4B1RXQ+56CP4I+5MZI+609HT',
    imgSrc:
      'https://www27.a8.net/svt/bgt?aid=260423342313&wid=001&eno=01&mid=s00000026307001009000&mc=1',
    imgWidth: 200,
    imgHeight: 200,
    trackingSrc: 'https://www17.a8.net/0.gif?a8mat=4B1RXQ+56CP4I+5MZI+609HT',
    alt: '',
  },
  {
    id: 'banner-05',
    label: 'ABEMAプレミアム',
    href: 'https://px.a8.net/svt/ejp?a8mat=4B1RXQ+6NXPKI+4EKC+62ENL',
    imgSrc:
      'https://www23.a8.net/svt/bgt?aid=260423342403&wid=001&eno=01&mid=s00000020550001019000&mc=1',
    imgWidth: 234,
    imgHeight: 60,
    trackingSrc: 'https://www14.a8.net/0.gif?a8mat=4B1RXQ+6NXPKI+4EKC+62ENL',
    alt: '',
  },
  {
    id: 'banner-06',
    label: 'DAZN for BUSINESS',
    href: 'https://h.accesstrade.net/sp/cc?rk=0100ph5m00orn7',
    imgSrc:
      'https://h.accesstrade.net/sp/rr?rk=0100ph5m00orn7',
    imgWidth: 300,
    imgHeight: 250,
    // AccessTrade はクリックURLに計測が含まれるため、1x1 のダミーピクセルを利用
    trackingSrc: 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==',
    alt: 'DAZN for BUSINESS',
  },
]
