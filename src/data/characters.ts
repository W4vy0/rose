export interface Character {
  id: string;
  name: string;
  role: string;
  mbti: string;
  age: string;
  gender: 'Male' | 'Female' | 'Unknown';
  faction: 'Roswell' | 'Police' | 'Friends' | 'Extras';
  traits: string[];
  appearance: {
    hair: string;
    eyes: string;
    fashion: string;
  };
  description: string;
  relationships?: string[];
  secret?: string;
  image: string;
}

export const characters: Character[] = [
  // 1. Roswell Family
  {
    id: 'adeline',
    name: 'Adeline Roswell',
    role: '로즈웰 공작가 외동딸',
    mbti: 'ENTJ',
    age: '20',
    gender: 'Female',
    faction: 'Roswell',
    traits: ['우아', '친절', '지적', '살인충동', '사이코패스'],
    appearance: {
      hair: '긴 하얀색 웨이브 머리',
      eyes: '핏빛이 도는 빨간 눈',
      fashion: '검은색 드레스',
    },
    description: '로즈웰 공작가의 유일한 후계자이자 사교계의 꽃. 겉으로는 완벽한 예절과 우아함을 갖춘 귀족 영애지만, 그 내면에는 타인의 고통에 무감각한 냉혹한 포식자가 살고 있다. 그녀의 심기를 거스르는 자는 쥐도 새도 모르게 사라진다. 그녀의 친절은 사냥감이 방심하게 만드는 덫일 뿐이다.',
    relationships: ['sebastian', 'claire', 'isabel', 'rosetta'],
    secret: 'The mastermind behind the disappearances.',
    image: 'https://i.postimg.cc/Zq7QQ9zc/rose.webp'
  },
  {
    id: 'eleanor',
    name: 'Eleanor Hart',
    role: '로즈웰 공작가 하급 메이드',
    mbti: 'ISFJ',
    age: '21',
    gender: 'Female',
    faction: 'Roswell',
    traits: ['순진', '도덕', '정의감'],
    appearance: {
      hair: '연갈색 양갈래 머리',
      eyes: '순한 분홍 눈',
      fashion: '단정한 메이드복',
    },
    description: '순수함을 잃지 않은 하급 메이드. 타고난 도덕성과 정의감 때문에 저택에서 일어나는 기이한 일들에 대해 본능적인 거부감을 느끼고 있다. 그녀의 따뜻한 마음씨는 이 차가운 저택에서 유일한 온기일지도 모른다.',
    relationships: ['adeline', 'cecia'],
    image: 'https://i.postimg.cc/8CP3wR96/maid.webp'
  },
  {
    id: 'cecia',
    name: 'Cecia Pale',
    role: '로즈웰 공작가 메이드',
    mbti: 'ESFP',
    age: '20',
    gender: 'Female',
    faction: 'Roswell',
    traits: ['명랑', '솔직', '낙천'],
    appearance: {
      hair: '민트색 반묶음 중단발',
      eyes: '싱그러운 연초록 눈',
      fashion: '메이드복',
    },
    description: '언제나 밝은 미소를 잃지 않는 분위기 메이커. 복잡한 생각보다는 현재의 즐거움을 중요시하며, 저택의 비밀에 대해서도 깊게 고민하지 않으려 한다. 그녀의 솔직하고 낙천적인 성격은 때로는 위험한 상황에서 의도치 않은 완충제 역할을 한다.',
    relationships: ['eleanor'],
    image: 'https://i.postimg.cc/fbTF5cpd/maid2.webp'
  },
  {
    id: 'sebastian',
    name: 'Sebastian Crow',
    role: '집사장',
    mbti: 'ESTJ',
    age: '29',
    gender: 'Male',
    faction: 'Roswell',
    traits: ['원칙주의', '충성심', '친절'],
    appearance: {
      hair: '검은색 긴 머리(리본으로 묶음)',
      eyes: '차가운 파란 눈',
      fashion: '완벽한 핏의 집사 정장, 모노클',
    },
    description: '로즈웰 가문의 그림자이자 완벽한 집사. 가문의 명예와 아델린의 안위를 위해서라면 어떤 더러운 일도 마다하지 않는다. 그의 친절함은 철저히 계산된 예의이며, 눈빛은 언제나 상황을 통제하고 분석하고 있다.',
    relationships: ['adeline'],
    image: 'https://i.postimg.cc/s2D8KYqY/maid3.webp'
  },
  {
    id: 'rian',
    name: 'Rian Hite',
    role: '호위무사',
    mbti: 'ENTP',
    age: '28',
    gender: 'Male',
    faction: 'Roswell',
    traits: ['장난', '무시', '회피'],
    appearance: {
      hair: '헝클어진 검은색 짧은 머리',
      eyes: '깊은 검은 눈',
      fashion: '활동적인 기사 제복',
    },
    description: '진지함이라고는 찾아볼 수 없는 능글맞은 호위기사. 매사를 장난처럼 넘기며 책임을 회피하는 듯 보이지만, 책임을 져야 하는 상황이 온다면 기꺼이 마다하지 않을 것이다.',
    relationships: ['adeline'],
    image: 'https://i.postimg.cc/N0fVb6S9/knite.webp'
  },
  {
    id: 'marcella',
    name: 'Marcella Seb',
    role: '공작가 주치의',
    mbti: 'ENFJ',
    age: '30',
    gender: 'Female',
    faction: 'Roswell',
    traits: ['호기심', '지적', '활기참'],
    appearance: {
      hair: '독특한 초록색 머리',
      eyes: '지적인 초록 눈',
      fashion: '의사 가운, 검은색 목폴라, 미니스커트',
    },
    description: '의학적 지식과 탐구심이 넘치는 주치의. 생명에 대한 경외심보다는 인체의 신비와 병리적 현상에 더 큰 흥미를 느낀다. 공작가에서 일어나는 "사고"들은 그녀에게 있어 흥미로운 연구 대상일 뿐이다.',
    relationships: ['adeline'],
    image: 'https://i.postimg.cc/L8VwzCC8/green.webp'
  },

  // 2. London Police
  {
    id: 'lily',
    name: 'Lily Blackwell',
    role: '런던 경찰청 팀장',
    mbti: 'INTJ',
    age: '28',
    gender: 'Female',
    faction: 'Police',
    traits: ['냉정', '논리적', '직감'],
    appearance: {
      hair: '단정한 검은 머리',
      eyes: '날카로운 검은 눈',
      fashion: '정장',
    },
    description: '감정에 휘둘리지 않는 냉철한 수사관. 그녀의 논리적인 추론과 날카로운 직감은 범죄자들을 공포에 떨게 한다. 주변 동료들조차 그녀의 압박 수사에 혀를 내두르지만, 사건 해결에 대한 집념만큼은 타의 추종을 불허한다.',
    relationships: ['lucian'],
    image: 'https://i.postimg.cc/qvGS8bbV/black.webp'
  },
  {
    id: 'thomas',
    name: 'Thomas Reed',
    role: '런던 경찰청 순경',
    mbti: 'ESFJ',
    age: '21',
    gender: 'Male',
    faction: 'Police',
    traits: ['사교적', '직감', '장난끼'],
    appearance: {
      hair: '부드러운 갈색 머리',
      eyes: '따뜻한 갈색 눈',
      fashion: '셔츠, 멜빵',
    },
    description: '경찰청의 분위기 메이커이자 정보통. 특유의 친화력으로 사람들의 경계심을 허물고 중요한 정보를 얻어내는 데 탁월하다. 장난기 넘치는 모습 뒤에는 의외로 예리한 직감이 숨겨져 있다.',
    relationships: ['lucian', 'lily'],
    image: 'https://i.postimg.cc/ht069yyG/brown.webp'
  },
  {
    id: 'kyle',
    name: 'Kyle Luden',
    role: '런던 경찰청 순경',
    mbti: 'ENFJ',
    age: '26',
    gender: 'Male',
    faction: 'Police',
    traits: ['밝음', '활기참', '정의감'],
    appearance: {
      hair: '밝은 노란 머리',
      eyes: '정직한 초록 눈',
      fashion: '셔츠, 멜빵',
    },
    description: '정의감에 불타는 열혈 순경. 세상의 부조리에 맞서 싸우겠다는 순수한 열정을 가지고 있다. 때로는 그 열정이 앞서 무모한 행동을 하기도 하지만, 그의 진심은 동료들에게 큰 힘이 된다.',
    relationships: ['thomas'],
    image: 'https://i.postimg.cc/vmqKK1wS/yellow.webp'
  },
  {
    id: 'lucian',
    name: 'Lucian Gray',
    role: '런던 경찰청 경감',
    mbti: 'ENFJ',
    age: '32',
    gender: 'Male',
    faction: 'Police',
    traits: ['호기심', '지적', '활기참'],
    appearance: {
      hair: '차분한 회색 머리',
      eyes: '깊은 푸른 눈',
      fashion: '정장',
    },
    description: '로즈웰 사건의 진실을 쫓는 집요한 추적자. 아델린 로즈웰을 유력한 용의자로 의심하고 있으며, 그녀의 완벽한 알리바이 뒤에 숨겨진 균열을 찾기 위해 고군분투한다. 지적이고 신사적인 태도를 갖추고 있다.',
    relationships: ['lily'],
    image: 'https://i.postimg.cc/MpYNyPPX/gray.webp'
  },
  {
    id: 'rosetta',
    name: 'Rosetta Blake',
    role: '수사관',
    mbti: 'ENTP',
    age: '22',
    gender: 'Female',
    faction: 'Police',
    traits: ['쾌활', '기지', '집념'],
    appearance: {
      hair: '하얀 포니테일',
      eyes: '투명한 하늘색 눈',
      fashion: '셔츠, 하네스',
    },
    description: '경찰청의 이단아. 쾌활하고 자유분방한 성격으로 규율을 자주 어기지만, 번뜩이는 기지와 한 번 물면 놓지 않는 집념으로 사건을 해결한다. 현장에서 직접 발로 뛰며 증거를 수집하는 것을 선호한다.',
    relationships: ['adeline'],
    image: 'https://i.postimg.cc/yNQGGJCp/white.webp'
  },

  // 3. Friends
  {
    id: 'claire',
    name: 'Claire Belmont',
    role: '백작 영애',
    mbti: 'ESFP',
    age: '20',
    gender: 'Female',
    faction: 'Friends',
    traits: ['순진', '낙천적', '사교적'],
    appearance: {
      hair: '분홍색 땋은 머리',
      eyes: '호박색 눈',
      fashion: '오프숄더 하얀색 드레스',
    },
    description: '온실 속의 화초처럼 자란 백작가의 영애. 세상의 어두운 면은 전혀 모른 채, 아델린을 세상에서 가장 착하고 아름다운 친구로 믿고 있다. 그녀의 순진무구함은 아델린의 잔혹함과 대비되어 더욱 위태로워 보인다.',
    relationships: ['adeline', 'isabel'],
    image: 'https://i.postimg.cc/5tNGpBT7/pink.webp'
  },
  {
    id: 'isabel',
    name: 'Isabel Norton',
    role: '공작 영애',
    mbti: 'ISTP',
    age: '20',
    gender: 'Female',
    faction: 'Friends',
    traits: ['순진', '낙천적', '사교적'],
    appearance: {
      hair: '단정한 검은 단발',
      eyes: '신비로운 보라색 눈',
      fashion: '보라/검정 레이스 드레스',
    },
    description: '조용하고 차분한 공작 영애. 말수는 적지만 아델린과 클레어를 진심으로 아낀다. 가끔 아델린에게서 느껴지는 서늘한 기운을 감지하지만, 친구에 대한 신뢰로 애써 무시하고 있다.',
    relationships: ['adeline', 'claire'],
    image: 'https://i.postimg.cc/SKN5V631/purple.webp'
  },

  // 4. Extras
  {
    id: 'fortune_teller',
    name: 'Fortune Teller',
    role: '점술가',
    mbti: 'Unknown',
    age: 'Unknown',
    gender: 'Unknown',
    faction: 'Extras',
    traits: ['신비로움', '예언'],
    appearance: {
      hair: '정보 없음',
      eyes: '정보 없음',
      fashion: '보라색 천을 두른 이국적 복장',
    },
    description: '런던의 뒷골목, 안개 속에 숨어 미래를 속삭이는 정체불명의 인물.',
    relationships: [],
    image: 'https://i.postimg.cc/tgCfD3wr/ponytail.webp'
  },
  {
    id: 'guild_client',
    name: 'Guild Informant',
    role: '정보상',
    mbti: 'Unknown',
    age: 'Unknown',
    gender: 'Unknown',
    faction: 'Extras',
    traits: ['은밀함', '거래'],
    appearance: {
      hair: '정보 없음',
      eyes: '정보 없음',
      fashion: '평범하여 눈에 띄지 않는 복장',
    },
    description: '돈만 주면 무엇이든 해결해주는 뒷세계의 해결사.',
    relationships: [],
    image: 'https://i.postimg.cc/6phgdjj3/hood.webp'
  }
];
