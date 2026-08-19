// 학생 친화적인 "형용사 + 동물" 조합의 랜덤 닉네임 생성기
// 예: "씩씩한 여우", "반짝이는 다람쥐"

const ADJECTIVES = [
  "씩씩한",
  "똑똑한",
  "성실한",
  "반짝이는",
  "용감한",
  "꼼꼼한",
  "날쌘",
  "다정한",
  "야무진",
  "부지런한",
  "차분한",
  "명랑한",
];

const ANIMALS = [
  "여우",
  "판다",
  "호랑이",
  "다람쥐",
  "고양이",
  "부엉이",
  "펭귄",
  "토끼",
  "사자",
  "코알라",
  "너구리",
  "고슴도치",
];

function pickRandom<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

export function generateNickname(): string {
  return `${pickRandom(ADJECTIVES)} ${pickRandom(ANIMALS)}`;
}
