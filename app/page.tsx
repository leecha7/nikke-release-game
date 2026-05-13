"use client";

import { useEffect, useState } from "react";

type Character = {
  name: string;
  releaseDate: string;
  imageUrl: string;
};

const characters: Character[] = [
  {
    name: "헬름",
    releaseDate: "2022-11-10",
    imageUrl: "/images/helm.png",
  },
  {
    name: "라플라스",
    releaseDate: "2022-11-24",
    imageUrl: "/images/laplace.png",
  },
  {
    name: "루피: 윈터 쇼퍼",
    releaseDate: "2022-12-08",
    imageUrl: "/images/rupee-winter-shopper.png",
  },
  {
    name: "앤: 미라클 페어리",
    releaseDate: "2022-12-15",
    imageUrl: "/images/anne-miracle-fairy.png",
  },
  {
    name: "모더니아",
    releaseDate: "2023-01-01",
    imageUrl: "/images/modernia.png",
  },
  {
    name: "자칼",
    releaseDate: "2023-01-12",
    imageUrl: "/images/jackal.png",
  },
  {
    name: "바이퍼",
    releaseDate: "2023-01-19",
    imageUrl: "/images/viper.png",
  },
  {
    name: "코코아",
    releaseDate: "2023-02-01",
    imageUrl: "/images/cocoa.png",
  },
  {
    name: "소다",
    releaseDate: "2023-02-08",
    imageUrl: "/images/soda.png",
  },
  {
    name: "마키마",
    releaseDate: "2023-02-22",
    imageUrl: "/images/makima.png",
  },
  {
    name: "파워",
    releaseDate: "2023-02-22",
    imageUrl: "/images/power.png",
  },
  {
    name: "비스킷",
    releaseDate: "2023-03-15",
    imageUrl: "/images/biscuit.png",
  },
  {
    name: "사쿠라",
    releaseDate: "2023-03-30",
    imageUrl: "/images/sakura.png",
  },
  {
    name: "D",
    releaseDate: "2023-04-13",
    imageUrl: "/images/d.png",
  },
  {
    name: "앨리스",
    releaseDate: "2023-04-13",
    imageUrl: "/images/alice.png",
  },
  {
    name: "도로시",
    releaseDate: "2023-04-27",
    imageUrl: "/images/dorothy.png",
  },
  {
    name: "블랑",
    releaseDate: "2023-05-18",
    imageUrl: "/images/blanc.png",
  },
  {
    name: "누아르",
    releaseDate: "2023-05-25",
    imageUrl: "/images/noir.png",
  },
  {
    name: "로산나",
    releaseDate: "2023-06-01",
    imageUrl: "/images/rosanna.png",
  },
  {
    name: "메어리: 베이 갓데스",
    releaseDate: "2023-06-15",
    imageUrl: "/images/mary-bay-goddess.png",
  },
  {
    name: "네온: 블루 오션",
    releaseDate: "2023-06-22",
    imageUrl: "/images/neon-blue-ocean.png",
  },
  {
    name: "네로",
    releaseDate: "2023-07-06",
    imageUrl: "/images/nero.png",
  },
  {
    name: "마스트",
    releaseDate: "2023-07-20",
    imageUrl: "/images/mast.png",
  },
  {
    name: "아니스: 스파클링 서머",
    releaseDate: "2023-08-03",
    imageUrl: "/images/anis-sparkling-summer.png",
  },
  {
    name: "헬름: 아쿠아 마린",
    releaseDate: "2023-08-10",
    imageUrl: "/images/helm-aqua-marine.png",
  },
  {
    name: "2B",
    releaseDate: "2023-09-01",
    imageUrl: "/images/2b.png",
  },
  {
    name: "A2",
    releaseDate: "2023-09-08",
    imageUrl: "/images/a2.png",
  },
   {
    name: "마르차나",
    releaseDate: "2023-09-21",
    imageUrl: "/images/marchana.png",
  },
    {
    name: "나가",
    releaseDate: "2023-10-05",
    imageUrl: "/images/naga.png",
  },
    {
    name: "티아",
    releaseDate: "2023-10-12",
    imageUrl: "/images/tia.png",
  },
    {
    name: "키리",
    releaseDate: "2023-10-19",
    imageUrl: "/images/Quiry.png",
  },
    {
    name: "레드후드",
    releaseDate: "2023-11-02",
    imageUrl: "/images/red-hood.png",
  },
    {
    name: "토브",
    releaseDate: "2023-11-23",
    imageUrl: "/images/tob.png",
  },
    {
    name: "루드밀라: 윈터 오너",
    releaseDate: "2023-12-07",
    imageUrl: "/images/ludmila-winter-owner.png",
  },
    {
    name: "미카: 스노우 버디",
    releaseDate: "2023-12-14",
    imageUrl: "/images/mika-snow-buddy.png",
  },
    {
    name: "홍련: 흑영",
    releaseDate: "2024-01-01",
    imageUrl: "/images/honglian-black-shadow.png",
  },
    {
    name: "레오나",
    releaseDate: "2024-01-11",
    imageUrl: "/images/leona.png",
  },
    {
    name: "목단",
    releaseDate: "2024-01-25",
    imageUrl: "/images/mokdan.png",
  },
    {
    name: "프리바티: 언카인드 메이드",
    releaseDate: "2024-02-05",
    imageUrl: "/images/prebati-unkind-maid.png",
  },
    {
    name: "에이드",
    releaseDate: "2024-02-15",
    imageUrl: "/images/ade.png",
  },
    {
    name: "일레그",
    releaseDate: "2024-02-22",
    imageUrl: "/images/eleg.png",
  },
    {
    name: "D: 킬러 와이프",
    releaseDate: "2024-03-07",
    imageUrl: "/images/d-killer-wife.png",
  },
    {
    name: "에밀리아",
    releaseDate: "2024-03-21",
    imageUrl: "/images/emilia.png",
  },
    {
    name: "렘",
    releaseDate: "2024-03-28",
    imageUrl: "/images/lem.png",
  },
    {
    name: "베이",
    releaseDate: "2024-04-11",
    imageUrl: "/images/bay.png",
  },
    {
    name: "크라운",
    releaseDate: "2024-04-25",
    imageUrl: "/images/crown.png",
  },
    {
    name: "트로니",
    releaseDate: "2024-05-16",
    imageUrl: "/images/trony.png",
  },
    {
    name: "소다: 트윙클링 바니",
    releaseDate: "2024-05-30",
    imageUrl: "/images/soda-twinkling-bunny.png",
  },
    {
    name: "앨리스: 원더랜드 바니",
    releaseDate: "2024-06-06",
    imageUrl: "/images/alice-wonderland-bunny.png",
  },
    {
    name: "클레이",
    releaseDate: "2024-06-20",
    imageUrl: "/images/clay.png",
  },
    {
    name: "사쿠라: 블룸 인 서머",
    releaseDate: "2024-07-04",
    imageUrl: "/images/sakura-bloom-in-summer.png",
  },
    {
    name: "로산나: 시크 오션",
    releaseDate: "2024-07-11",
    imageUrl: "/images/roshanna-slick-ocean.png",
  },
    {
    name: "아인",
    releaseDate: "2024-07-25",
    imageUrl: "/images/ain.png",
  },
    {
    name: "츠바이",
    releaseDate: "2024-08-08",
    imageUrl: "/images/tsubai.png",
  },
    {
    name: "루주",
    releaseDate: "2024-09-19",
    imageUrl: "/images/lujoo.png",
  },
    {
    name: "퀀시: 이스케이프 퀸",
    releaseDate: "2024-10-03",
    imageUrl: "/images/Quancy-Escape-Queen.png",
  },
    {
    name: "팬텀",
    releaseDate: "2024-10-10",
    imageUrl: "/images/phantom.png",
  },
    {
    name: "루마니",
    releaseDate: "2024-10-17",
    imageUrl: "/images/lumani.png",
  },
    {
    name: "신데렐라",
    releaseDate: "2024-10-31",
    imageUrl: "/images/cinderella.png",
  },
    {
    name: "그레이브",
    releaseDate: "2024-11-07",
    imageUrl: "/images/grave.png",
  },
    {
    name: "플로라",
    releaseDate: "2024-11-21",
    imageUrl: "/images/flora.png",
  },
    {
    name: "메이든: 아이스 로즈",
    releaseDate: "2024-12-05",
    imageUrl: "/images/maiden-ice-rose.png",
  },
    {
    name: "길로틴: 윈터 슬레이어",
    releaseDate: "2024-12-12",
    imageUrl: "/images/gilotine-winter-slayer.png",
  },
    {
    name: "라피: 레드 후드",
    releaseDate: "2025-01-01",
    imageUrl: "/images/raphi-red-hood.png",
  },
    {
    name: "마나",
    releaseDate: "2025-01-16",
    imageUrl: "/images/mana.png",
  },
    {
    name: "마스트: 로망틱 메이드",
    releaseDate: "2025-01-30",
    imageUrl: "/images/mast-romantic-maid.png",
  },
    {
    name: "앵커: 이노센트 메이드",
    releaseDate: "2025-02-06",
    imageUrl: "/images/anchor-innocent-maid.png",
  },
    {
    name: "트리나",
    releaseDate: "2025-03-13",
    imageUrl: "/images/trina.png",
  },
    {
    name: "브래디",
    releaseDate: "2025-03-27",
    imageUrl: "/images/brady.png",
  },
    {
    name: "크러스트",
    releaseDate: "2025-04-10",
    imageUrl: "/images/crust.png",
  },
    {
    name: "리틀 머메이드",
    releaseDate: "2025-04-24",
    imageUrl: "/images/seiren.png",
  },
    {
    name: "미하라: 본딩 체인",
    releaseDate: "2025-05-01",
    imageUrl: "/images/mihara-bonding-chain.png",
  },
    {
    name: "아르카나",
    releaseDate: "2025-05-15",
    imageUrl: "/images/arkana.png",
  },
    {
    name: "K",
    releaseDate: "2025-05-29",
    imageUrl: "/images/K.png",
  },
    {
    name: "이브",
    releaseDate: "2025-06-12",
    imageUrl: "/images/eve.png",
  },
    {
    name: "레이븐",
    releaseDate: "2025-06-19",
    imageUrl: "/images/raven.png",
  },
    {
    name: "소라",
    releaseDate: "2025-07-03",
    imageUrl: "/images/sora.png",
  },
    {
    name: "도로시: 세렌디피티",
    releaseDate: "2025-07-17",
    imageUrl: "/images/dorothy-serendipity.png",
  },
    {
    name: "일레그: 붐 앤 쇼크",
    releaseDate: "2025-07-24",
    imageUrl: "/images/eleg-boom-and-shock.png",
  },
    {
    name: "엠마: 택티컬 업",
    releaseDate: "2025-08-07",
    imageUrl: "/images/emma-tactical-up.png",
  },
    {
    name: "은화: 택티컬 업",
    releaseDate: "2025-08-14",
    imageUrl: "/images/eunhwa-tactical-up.png",
  },
    {
    name: "베스티: 택티컬 업",
    releaseDate: "2025-08-21",
    imageUrl: "/images/besti-tactical-up.png",
  },
    {
    name: "에이드: 에이전트 바니",
    releaseDate: "2025-09-04",
    imageUrl: "/images/ade-agent-bunny.png",
  },
    {
    name: "밀크: 블루밍 바니",
    releaseDate: "2025-09-11",
    imageUrl: "/images/milk-blooming-bunny.png",
  },
    {
    name: "에이다 웡",
    releaseDate: "2025-09-24",
    imageUrl: "/images/aida-wong.png",
  },
    {
    name: "질 발렌타인",
    releaseDate: "2025-10-02",
    imageUrl: "/images/jil-valentine.png",
  },
    {
    name: "델타: 닌자 시프",
    releaseDate: "2025-10-16",
    imageUrl: "/images/delta-ninja-thief.png",
  },
    {
    name: "나유타",
    releaseDate: "2025-10-30",
    imageUrl: "/images/nayuta.png",
  },
    {
    name: "리버렐리오",
    releaseDate: "2025-11-06",
    imageUrl: "/images/river-relios.png",
  },
    {
    name: "솔린: 프로스트 티켓",
    releaseDate: "2025-11-20",
    imageUrl: "/images/solin-frost-ticket.png",
  },
    {
    name: "디젤: 윈터 스위츠",
    releaseDate: "2025-12-04",
    imageUrl: "/images/diesel-winter-swits.png",
  },
    {
    name: "브리드: 사일런트 트랙",
    releaseDate: "2025-12-11",
    imageUrl: "/images/breed-silent-track.png",
  },
    {
    name: "스노우 화이트: 헤비 암즈",
    releaseDate: "2026-01-01",
    imageUrl: "/images/snow-white-heavy-arms.png",
  },
    {
    name: "레이블",
    releaseDate: "2026-01-15",
    imageUrl: "/images/lable.png",
  },
    {
    name: "벨벳",
    releaseDate: "2026-01-29",
    imageUrl: "/images/velvet.png",
  },
    {
    name: "니시키기 치사토",
    releaseDate: "2026-02-12",
    imageUrl: "/images/nishikigi-chisato.png",
  },
    {
    name: "이노우에 타키나",
    releaseDate: "2026-02-19",
    imageUrl: "/images/einou-takina.png",
  },
    {
    name: "E.H",
    releaseDate: "2026-03-05",
    imageUrl: "/images/e.h.png",
  },
    {
    name: "아르카나: 포츈 메이트",
    releaseDate: "2026-03-19",
    imageUrl: "/images/arkana-fortune-mate.png",
  },
    {
    name: "백학",
    releaseDate: "2026-04-09",
    imageUrl: "/images/baek-hak.png",
  },
    {
    name: "아니스: 스타",
    releaseDate: "2026-04-23",
    imageUrl: "/images/anis-star.png",
  },
    {
    name: "네온: 비전 아이",
    releaseDate: "2026-04-30",
    imageUrl: "/images/neon-vision-eye.png",
  },
    {
    name: "민트",
    releaseDate: "2026-05-14",
    imageUrl: "/images/mint.png",
  },
   
];

function getRandomFromArray(list: Character[]) {
  return list[Math.floor(Math.random() * list.length)];
}

function createInitialGame() {
  const first = getRandomFromArray(characters);
  const secondCandidates = characters.filter((char) => char.name !== first.name);
  const second = getRandomFromArray(secondCandidates);

  const remaining = characters.filter(
    (char) => char.name !== first.name && char.name !== second.name
  );

  return {
    left: first,
    right: second,
    remaining,
  };
}

export default function Home() {
  const initialGame = createInitialGame();

  const [left, setLeft] = useState(initialGame.left);
  const [right, setRight] = useState(initialGame.right);
  const [remainingCharacters, setRemainingCharacters] = useState(
    initialGame.remaining
  );

  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("더 과거일까? 더 미래일까?");
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPerfectClear, setIsPerfectClear] = useState(false);

  const [startTime, setStartTime] = useState(Date.now());
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    if (isGameOver || isPerfectClear) return;

    const timer = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    return () => clearInterval(timer);
  }, [startTime, isGameOver, isPerfectClear]);

  function restartGame() {
    const newGame = createInitialGame();

    setLeft(newGame.left);
    setRight(newGame.right);
    setRemainingCharacters(newGame.remaining);
    setScore(0);
    setMessage("더 과거일까? 더 미래일까?");
    setIsGameOver(false);
    setIsPerfectClear(false);
    setStartTime(Date.now());
    setElapsedTime(0);
  }

  function handleGuess(choice: "past" | "future") {
    if (isGameOver || isPerfectClear) return;

    const leftDate = new Date(left.releaseDate);
    const rightDate = new Date(right.releaseDate);

    const sameDate = leftDate.getTime() === rightDate.getTime();

    const correct =
      sameDate ||
      (choice === "past" ? rightDate < leftDate : rightDate > leftDate);

    if (!correct) {
      setMessage(`오답! 최종 점수: ${score}점 / 플레이 시간: ${elapsedTime}초`);
      setIsGameOver(true);
      return;
    }

    const newScore = score + 1;
    const newLeft = right;

    setScore(newScore);
    setLeft(newLeft);

    if (remainingCharacters.length === 0) {
      setMessage(`🎉 축하드립니다! 만점입니다! ${elapsedTime}초 만에 클리어!`);
      setIsPerfectClear(true);
      return;
    }

    const newRight = getRandomFromArray(remainingCharacters);

    const updatedRemaining = remainingCharacters.filter(
      (char) => char.name !== newRight.name
    );

    setRight(newRight);
    setRemainingCharacters(updatedRemaining);

    if (sameDate) {
      setMessage("같은 출시일! 정답 처리!");
    } else {
      setMessage("정답!");
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-4">니케 출시일 게임</h1>

      <p className="text-xl mb-2">{message}</p>

      <div className="mb-8 text-lg text-center">
        <p>
          현재 점수: {score} / {characters.length - 1}
        </p>

        <p className="mt-2 text-2xl font-bold text-blue-600">
          플레이 시간: {elapsedTime}초
        </p>
      </div>

      <div className="flex gap-8 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-xl w-[400px] text-center">
          <p className="text-sm text-gray-500 mb-2">기준 캐릭터</p>

          <img
            src={left.imageUrl}
            alt={left.name}
            className="w-[400px] h-[400px] object-cover mx-auto mb-4 rounded-2xl"
          />

          <h2 className="text-3xl font-bold">{left.name}</h2>

          <p className="mt-4 text-2xl font-bold text-gray-700">
            {left.releaseDate}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl w-[400px] text-center">
          <p className="text-sm text-gray-500 mb-2">문제 캐릭터</p>

          <img
            src={right.imageUrl}
            alt={right.name}
            className="w-[400px] h-[400px] object-cover mx-auto mb-4 rounded-2xl"
          />

          <h2 className="text-3xl font-bold">{right.name}</h2>

          <p className="mt-4 text-2xl font-bold text-gray-700">출시일은?</p>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => handleGuess("past")}
          disabled={isGameOver || isPerfectClear}
          className="bg-blue-500 text-white px-8 py-4 rounded-2xl text-xl font-bold hover:bg-blue-600 disabled:bg-gray-400"
        >
          더 과거
        </button>

        <button
          onClick={() => handleGuess("future")}
          disabled={isGameOver || isPerfectClear}
          className="bg-red-500 text-white px-8 py-4 rounded-2xl text-xl font-bold hover:bg-red-600 disabled:bg-gray-400"
        >
          더 미래
        </button>
      </div>

      {(isGameOver || isPerfectClear) && (
        <button
          onClick={restartGame}
          className="mt-6 bg-black text-white px-8 py-4 rounded-2xl text-xl font-bold hover:bg-gray-800"
        >
          다시 시작
        </button>
      )}
    </main>
  );
}