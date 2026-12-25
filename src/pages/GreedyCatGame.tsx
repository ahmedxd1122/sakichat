// @ts-nocheck
import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

// تبقى المفاتيح مطابقة لمفاتيح Convex، مع استخدام أسماء ورسوم HTML المرجعي.
const FOOD_ITEMS = [
  { key: "chick", label: "دجاج", emoji: "🐔", multiplier: 45, color: "#fcd34d" },
  { key: "tomato", label: "طماطم", emoji: "🍅", multiplier: 5, color: "#fca5a5" },
  { key: "cow", label: "لحم", emoji: "🐮", multiplier: 15, color: "#c4b5fd" },
  { key: "pepper", label: "فلفل", emoji: "🥬", multiplier: 5, color: "#86efac" },
  { key: "fish", label: "سمكة", emoji: "🐠", multiplier: 25, color: "#fdba74" },
  { key: "carrot", label: "جزر", emoji: "🥕", multiplier: 5, color: "#fdba74" },
  { key: "shrimp", label: "جمبري", emoji: "🦐", multiplier: 10, color: "#fca5a5" },
  { key: "corn", label: "ذرة", emoji: "🌽", multiplier: 5, color: "#fde047" },
];

const BET_AMOUNTS = [100, 500, 1000, 10000, 100000];
const INITIAL_HISTORY = ["🐮", "🥕", "🦐", "🌽", "🥬", "🍅", "🍅", "🦐", "🥬"];

interface Props { onBack: () => void }

const formatNumber = (value: number) => {
  if (!value) return "0";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(value % 1_000 === 0 ? 0 : 1)}K`;
  return String(value);
};

export default function GreedyCatGame({ onBack }: Props) {
  const profile = useQuery(api.profiles.getMyProfile);
  const currentRound = useQuery(api.greedyCat.getCurrentRound);
  const lastRounds = useQuery(api.greedyCat.getLastRounds);
  const betsSummary = useQuery(
    api.greedyCat.getRoundBetsSummary,
    currentRound ? { roundId: currentRound._id } : "skip",
  );
  const myBets = useQuery(
    api.greedyCat.getMyBetsForRound,
    currentRound ? { roundId: currentRound._id } : "skip",
  );

  const [resultRoundId, setResultRoundId] = useState<string | null>(null);
  const topBettors = useQuery(
    api.greedyCat.getRoundTopBettors,
    resultRoundId ? { roundId: resultRoundId as any } : "skip",
  );
  const finishedRoundMyBets = useQuery(
    api.greedyCat.getMyBetsForFinishedRound,
    resultRoundId ? { roundId: resultRoundId as any } : "skip",
  );

  const placeBet = useMutation(api.greedyCat.placeBet);
  const forceRestart = useMutation(api.greedyCat.forceRestartGame);

  const [selectedAmount, setSelectedAmount] = useState(500);
  const [placing, setPlacing] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [phase, setPhase] = useState<"betting" | "stopped" | "spinning" | "result">("betting");
  const [highlightKey, setHighlightKey] = useState<string | null>(null);
  const [winnerKey, setWinnerKey] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [winnerFlash, setWinnerFlash] = useState(false);
  const [showHand, setShowHand] = useState(true);
  const [history, setHistory] = useState(INITIAL_HISTORY);

  const previousRoundId = useRef<string | null>(null);
  const restartPending = useRef(false);
  const resultTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const modalTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const spinInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  const wheelSize = Math.max(260, Math.min(320, (typeof window === "undefined" ? 390 : window.innerWidth) - 40));
  const wheelRadius = wheelSize / 2 - 25;
  const wheelCenter = wheelSize / 2;

  useEffect(() => {
    if (!currentRound) return;
    const updateTimer = () => setTimeLeft(Math.ceil(Math.max(0, currentRound.endsAt - Date.now()) / 1000));
    updateTimer();
    const timer = setInterval(updateTimer, 200);
    return () => clearInterval(timer);
  }, [currentRound?.endsAt]);

  // احتفظ بآلية استعادة الجولة الحالية الموجودة في اللعبة، دون إضافة زر أو ميزة جديدة للواجهة.
  useEffect(() => {
    if (currentRound === undefined) return;
    const stuck = currentRound !== null && currentRound.status === "betting" && Date.now() >= currentRound.endsAt + 15000;
    const missing = currentRound === null;
    if ((missing || stuck) && !restartPending.current && phase !== "spinning" && phase !== "result") {
      restartPending.current = true;
      forceRestart().catch(() => {}).finally(() => {
        setTimeout(() => { restartPending.current = false; }, 5000);
      });
    }
    if (currentRound !== null && !stuck) restartPending.current = false;
  }, [currentRound?._id, currentRound?.status, currentRound?.endsAt, phase, forceRestart]);

  useEffect(() => {
    if (!currentRound) return;
    if (currentRound.status === "betting" && currentRound.endsAt > Date.now()) setPhase("betting");
    else if (currentRound.status === "betting" && currentRound.endsAt <= Date.now()) setPhase("stopped");
  }, [currentRound?._id, currentRound?.status, timeLeft === 0]);

  useEffect(() => {
    const last = lastRounds?.[0];
    if (!last?.winningFood || last._id === previousRoundId.current) return;

    previousRoundId.current = last._id;
    setResultRoundId(last._id);
    setWinnerKey(null);
    setShowResult(false);
    setWinnerFlash(false);
    setPhase("spinning");

    let index = 0;
    spinInterval.current = setInterval(() => {
      setHighlightKey(FOOD_ITEMS[index % FOOD_ITEMS.length].key);
      index += 1;
    }, 100);

    resultTimer.current = setTimeout(() => {
      if (spinInterval.current) clearInterval(spinInterval.current);
      setHighlightKey(last.winningFood);
      setWinnerKey(last.winningFood);
      setWinnerFlash(true);
      setPhase("result");
      setHistory((previous) => [
        FOOD_ITEMS.find((food) => food.key === last.winningFood)?.emoji ?? "❓",
        ...previous,
      ].slice(0, 10));

      modalTimer.current = setTimeout(() => {
        setShowResult(true);
        resultTimer.current = setTimeout(() => {
          setShowResult(false);
          setHighlightKey(null);
          setWinnerFlash(false);
          setPhase("betting");
        }, 5000);
      }, 1500);
    }, 5000);

    return () => {
      if (spinInterval.current) clearInterval(spinInterval.current);
      if (resultTimer.current) clearTimeout(resultTimer.current);
      if (modalTimer.current) clearTimeout(modalTimer.current);
    };
  }, [lastRounds?.[0]?._id]);

  useEffect(() => () => {
    if (spinInterval.current) clearInterval(spinInterval.current);
    if (resultTimer.current) clearTimeout(resultTimer.current);
    if (modalTimer.current) clearTimeout(modalTimer.current);
  }, []);

  const myBetMap: Record<string, number> = {};
  myBets?.forEach((bet) => {
    myBetMap[bet.foodKey] = (myBetMap[bet.foodKey] ?? 0) + bet.amount;
  });

  const activeBetting = phase === "betting" && timeLeft > 0 && !!currentRound && !placing;
  const currentWinner = FOOD_ITEMS.find((food) => food.key === winnerKey);
  const resultBets = finishedRoundMyBets ?? [];
  const totalMyBet = resultBets.reduce((total, bet) => total + bet.amount, 0);
  const totalWon = resultBets.reduce((total, bet) => total + (bet.payout ?? 0), 0);

  const handleBet = async (foodKey: string) => {
    if (!currentRound || !activeBetting) return;
    setPlacing(true);
    try {
      await placeBet({ roundId: currentRound._id, foodKey, amount: selectedAmount });
      setShowHand(false);
    } catch (error) {
      // الخطأ يظل في سجل التطبيق بدلاً من إضافة إشعار مرئي غير موجود في المرجع.
      console.error("Greedy Cat bet failed", error);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="gc-root" dir="rtl">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&display=swap');
        .gc-root{font-family:'Tajawal',sans-serif;position:relative;width:100%;height:100%;min-height:600px;max-width:430px;max-height:932px;margin:0 auto;overflow:hidden;color:#fff;background:#1a1a1a url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop') center/cover;box-shadow:0 0 20px rgba(0,0,0,.5);touch-action:manipulation}
        .gc-root *{box-sizing:border-box}
        .gc-glass{background:rgba(255,255,255,.2);backdrop-filter:blur(5px);border:1px solid rgba(255,255,255,.3);border-radius:999px}
        .gc-wheel{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#e6c280 0%,#b38540 100%);border:10px solid #8b5a2b;box-shadow:inset 0 0 20px rgba(0,0,0,.5),0 10px 20px rgba(0,0,0,.3)}
        .gc-spoke{position:absolute;top:50%;left:50%;width:100%;height:8px;margin-left:-50%;margin-top:-4px;background:linear-gradient(to bottom,#7c4c24,#5c3716,#7c4c24);transform-origin:center}
        .gc-slot{position:absolute;width:80px;height:80px;margin:0;padding:5px 0 0;border-radius:50%;border:4px solid #eab308;background:linear-gradient(to bottom,#ffeba8,#fcd34d);transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;box-shadow:0 4px 8px rgba(0,0,0,.3);transition:transform .1s;cursor:pointer;color:#4a2912;z-index:20}
        .gc-slot:before,.gc-slot:after{content:'';position:absolute;top:-5px;width:20px;height:20px;background:#ffeba8;border:3px solid #eab308;border-radius:50%;z-index:-1}
        .gc-slot:before{left:-2px}.gc-slot:after{right:-2px}.gc-slot:active{transform:translate(-50%,-50%) scale(.95)}.gc-slot:disabled{cursor:default}
        .gc-item-emoji{font-size:35px;line-height:1;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))}
        .gc-multiplier{position:absolute;right:-10px;top:20px;background:linear-gradient(to bottom,#fde047,#eab308);border:2px solid white;border-radius:10px;padding:0 4px;font-size:11px;font-weight:800;color:#713f12;box-shadow:0 2px 4px rgba(0,0,0,.2);z-index:25}
        .gc-bet-info{font-size:10px;font-weight:800;color:#4a2912;text-align:center;margin-top:-2px;line-height:1.1;white-space:nowrap}
        @keyframes gc-flash{0%{box-shadow:0 0 0 0 rgba(255,255,0,.7);transform:translate(-50%,-50%) scale(1)}50%{box-shadow:0 0 20px 10px rgba(255,255,0,.9);transform:translate(-50%,-50%) scale(1.1);filter:brightness(1.2)}100%{box-shadow:0 0 0 0 rgba(255,255,0,0);transform:translate(-50%,-50%) scale(1)}}
        @keyframes gc-winner{0%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.2);box-shadow:0 0 30px 15px rgba(255,215,0,1);border-color:#fff}100%{transform:translate(-50%,-50%) scale(1.1);box-shadow:0 0 20px 10px rgba(255,215,0,.8);border-color:#fff}}
        .gc-slot-flashing{animation:gc-flash .2s ease-in-out infinite;z-index:30}.gc-slot-winner{animation:gc-winner 1s ease-in-out forwards;z-index:40}
        .gc-center{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:120px;height:120px;background:radial-gradient(circle,#fff5d1 0%,#f7d273 100%);border-radius:50%;border:6px solid #d4a348;z-index:35;display:flex;flex-direction:column;justify-content:center;align-items:center;box-shadow:0 5px 15px rgba(0,0,0,.4);color:#92400e;text-shadow:0 1px 1px rgba(255,255,255,.5)}
        .gc-bottom{background:url('https://www.transparenttextures.com/patterns/wood-pattern.png'),linear-gradient(to bottom,#d2944b,#995c21);border-top:5px solid #6b3e12;border-radius:20px 20px 0 0;box-shadow:0 -5px 15px rgba(0,0,0,.5)}
        .gc-bet-button{background:linear-gradient(to bottom,#8b5a2b,#5c3716);border:2px solid #3e240c;border-radius:8px;color:#fef08a;font-weight:800;transition:all .1s}
        .gc-bet-button.gc-active{border-color:#4ade80;box-shadow:0 0 10px #4ade80 inset,0 0 5px #4ade80;transform:translateY(-2px)}
        .gc-coin{color:#fbbf24;text-shadow:0 1px 2px rgba(0,0,0,.8)}
        .gc-result-overlay{backdrop-filter:blur(8px);background:rgba(0,0,0,.7)}
        .gc-modal{background:linear-gradient(to bottom,#3b82f6,#1e3a8a);border:4px solid #60a5fa;box-shadow:0 0 40px rgba(96,165,250,.5),inset 0 0 20px rgba(0,0,0,.5);animation:gc-pop .4s cubic-bezier(.175,.885,.32,1.275) forwards}
        @keyframes gc-pop{0%{transform:scale(.5);opacity:0}100%{transform:scale(1);opacity:1}}
        .gc-ribbon{background:linear-gradient(to right,#eab308,#fef08a,#eab308);color:#713f12;text-shadow:0 1px 1px rgba(255,255,255,.5);box-shadow:0 4px 6px rgba(0,0,0,.3)}
        .gc-user-row{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);border-radius:8px}
        .gc-hand{position:absolute;font-size:40px;color:#fff;filter:drop-shadow(2px 4px 4px rgba(0,0,0,.5));pointer-events:none;z-index:100;animation:gc-point 2s infinite}
        @keyframes gc-point{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-10px,-10px) scale(.9)}}
        @keyframes gc-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px);border-color:red}50%{transform:translateX(5px);border-color:red}75%{transform:translateX(-5px);border-color:red}}
        @media(max-height:700px){.gc-root{min-height:540px}.gc-main{top:44%!important;transform:translate(-50%,-50%) scale(.86)!important}.gc-bottom{padding-bottom:max(8px,env(safe-area-inset-bottom))!important}}
      `}</style>

      {/* Top Bar */}
      <div className="absolute top-0 left-0 w-full p-3 flex justify-between items-start z-10">
        <div className="flex gap-2">
          <button onClick={onBack} aria-label="رجوع" className="w-10 h-10 rounded-full bg-blue-400 border-2 border-blue-200 text-white flex items-center justify-center shadow-lg"><i className="fas fa-arrow-right" /></button>
          <button type="button" aria-label="القائمة" className="w-10 h-10 rounded-full bg-blue-400 border-2 border-blue-200 text-white flex items-center justify-center shadow-lg"><i className="fas fa-list" /></button>
          <button type="button" aria-label="الكأس" className="w-10 h-10 rounded-full bg-blue-400 border-2 border-blue-200 text-white flex items-center justify-center shadow-lg"><i className="fas fa-trophy" /></button>
        </div>
        <div className="flex flex-col items-end gap-2">
          <button type="button" className="bg-amber-700/80 text-orange-200 text-xs px-3 py-1 rounded-md border border-amber-900 shadow mt-1">قواعد اللعب</button>
        </div>
      </div>

      {/* Round ID */}
      <div className="absolute top-20 w-full px-4 z-10">
        <div className="text-white text-xs font-bold drop-shadow-md mb-1 text-right">معرف الجولة : <span>{currentRound?.roundNumber ?? lastRounds?.[0]?.roundNumber ?? "—"}</span></div>
      </div>

      {/* Main Wheel */}
      <div className="gc-main absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[400px]">
        <div className="gc-wheel" style={{ width: wheelSize, height: wheelSize }}>
          {[0, 45, 90, 135].map((angle) => <div key={angle} className="gc-spoke" style={{ transform: `rotate(${angle}deg)` }} />)}
        </div>

        {FOOD_ITEMS.map((food, index) => {
          const angle = (-90 + index * 45) * Math.PI / 180;
          const left = wheelCenter + wheelRadius * Math.cos(angle);
          const top = wheelCenter + wheelRadius * Math.sin(angle);
          const myAmount = myBetMap[food.key] ?? 0;
          const totalAmount = betsSummary?.[food.key]?.total ?? 0;
          const flashing = highlightKey === food.key;
          const winner = winnerKey === food.key && winnerFlash;
          return (
            <button
              key={food.key}
              type="button"
              className={`gc-slot${flashing ? " gc-slot-flashing" : ""}${winner ? " gc-slot-winner" : ""}`}
              style={{ left, top }}
              onClick={() => handleBet(food.key)}
              disabled={!activeBetting}
              aria-label={`الرهان على ${food.label}`}
            >
              <span className="gc-multiplier">x{food.multiplier}</span>
              <span className="gc-item-emoji">{food.emoji}</span>
              <div className="w-full bg-white/50 rounded-b-full px-1 mt-auto pb-1">
                <div className="gc-bet-info">أنت: <span>{formatNumber(myAmount)}</span></div>
                <div className="gc-bet-info text-gray-700">{formatNumber(totalAmount)}</div>
              </div>
            </button>
          );
        })}

        <div className="gc-center">
          <div className="text-5xl font-extrabold text-white" style={{ WebkitTextStroke: "2px #92400e" }}>
            {phase === "spinning" ? "0" : timeLeft}<span className="text-3xl">s</span>
          </div>
          <div className={`font-bold text-sm mt-1 ${phase === "stopped" ? "text-red-600 animate-pulse" : "text-amber-900"}`}>
            {phase === "betting" ? (timeLeft <= 5 && timeLeft > 0 ? "وقت إضافي!" : "حدد المرحلة") : phase === "stopped" ? "جاري السحب..." : phase === "spinning" ? "جاري السحب..." : "النتيجة"}
          </div>
        </div>

        {showHand && phase === "betting" && <div className="gc-hand" style={{ top: "60%", left: "30%" }}><i className="fas fa-hand-pointer" /></div>}
      </div>

      {/* Bottom Controls */}
      <div className="gc-bottom absolute bottom-0 w-full p-3 pb-6 flex flex-col gap-2 z-20" style={{ paddingBottom: "max(24px, env(safe-area-inset-bottom))" }}>
        <div className="flex justify-between items-center bg-amber-900/40 p-1.5 rounded-xl border border-amber-800/50">
          {BET_AMOUNTS.map((amount, index) => (
            <button key={amount} type="button" onClick={() => activeBetting && setSelectedAmount(amount)} className={`gc-bet-button w-12 h-14 flex flex-col items-center justify-center${selectedAmount === amount ? " gc-active" : ""}`}>
              <span className="relative flex items-center justify-center">
                <i className={`fas fa-coins gc-coin ${index === 0 ? "text-lg" : "text-base"}`} />
                {index > 0 && <i className="fas fa-coins gc-coin text-xs absolute -right-2 top-1" />}
              </span>
              <span className="text-xs mt-1">{amount >= 10000 ? `${amount / 1000}K` : amount}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center bg-[#ddb475] rounded-md p-1 border border-[#b08040] shadow-inner relative">
          <div className="absolute -top-2 -left-2 text-gray-700"><i className="fas fa-thumbtack text-sm" /></div>
          <div className="absolute -top-2 -right-2 text-gray-700"><i className="fas fa-thumbtack text-sm" /></div>
          <span className="text-[#5c3716] font-bold text-xs ml-2">النتائج</span>
          <div className="flex-1 flex gap-1 overflow-hidden">
            {(lastRounds?.length ? lastRounds.slice(0, 10).map((round) => FOOD_ITEMS.find((food) => food.key === round.winningFood)?.emoji ?? "❓") : history).map((emoji, index) => (
              <div key={`${emoji}-${index}`} className="w-5 h-5 flex-shrink-0 bg-white/50 rounded-full flex items-center justify-center text-xs border border-white/80 shadow-sm">{emoji}</div>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center text-xs text-amber-200 font-bold mt-1">
          <div className="flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-full border border-black/50 w-1/3">
            <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" className="w-5 h-5 rounded-full border border-white" />
            <span>{(profile?.goldCoins ?? 0).toLocaleString("en-US")}</span>
            <button type="button" aria-label="إضافة" className="mr-auto text-yellow-400">+</button>
          </div>
          <div className="flex gap-2">
            <button type="button" className="bg-black/40 px-4 py-1.5 rounded-full border border-black/50">سجلي <i className="fas fa-chevron-left text-[10px] ml-1" /></button>
          </div>
        </div>
      </div>

      {/* Results Modal */}
      {showResult && (
        <div className="gc-result-overlay absolute inset-0 z-50 flex justify-center items-center px-3">
          <div className="gc-modal w-11/12 max-w-sm rounded-3xl p-4 flex flex-col items-center relative overflow-hidden">
            <div className="absolute top-0 w-full h-full opacity-30 pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/stardust.png')" }} />
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-blue-400 rounded-full mix-blend-multiply blur-2xl opacity-50" />
            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-400 rounded-full mix-blend-multiply blur-2xl opacity-50" />
            <div className="gc-ribbon absolute top-4 px-10 py-1 text-lg font-black uppercase tracking-wider -rotate-2 shadow-lg z-10">نتيجة الجولة</div>

            <div className="mt-12 w-28 h-28 bg-gradient-to-b from-yellow-100 to-yellow-400 rounded-full border-4 border-white shadow-[0_0_30px_rgba(250,204,21,0.8)] flex items-center justify-center text-7xl z-10 relative">
              {currentWinner?.emoji ?? "❔"}
              <div className="absolute -bottom-3 bg-red-600 text-white font-bold px-3 rounded-full border-2 border-white text-sm shadow-md">x{currentWinner?.multiplier ?? "—"}</div>
            </div>

            {totalMyBet > 0 && (
              <div className="w-full bg-black/40 rounded-xl p-3 my-3 z-10 text-center border border-white/20">
                <div className="text-white text-sm">مجموع رهاناتك: <span className="text-yellow-400 font-bold">{formatNumber(totalMyBet)}</span></div>
                {totalWon > 0
                  ? <div className="text-green-400 font-bold text-lg mt-1">مبروك! ربحت {formatNumber(totalWon)} <i className="fas fa-coins text-sm" /></div>
                  : <div className="text-gray-300 font-bold mt-1">حظ أوفر المرة القادمة</div>}
              </div>
            )}

            <h3 className="text-white font-bold mt-2 mb-2 text-lg border-b border-blue-400/50 pb-2 z-10 text-center w-full">أعلى الرابحين</h3>
            <div className="w-full flex flex-col gap-2 z-10">
              {(topBettors ?? []).map((entry, index) => (
                <div key={entry.userId} className="gc-user-row p-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {index < 3
                      ? <span className="w-6 text-xl text-center">{["🥇", "🥈", "🥉"][index]}</span>
                      : <span className="w-6 font-bold text-center text-blue-200">{index + 1}</span>}
                    {entry.profile?.avatarUrl
                      ? <img src={entry.profile.avatarUrl} alt="" className="w-8 h-8 rounded-full border border-white/50 bg-gray-800 object-cover" />
                      : <span className="w-8 h-8 rounded-full border border-white/50 bg-gray-800 flex items-center justify-center text-white">{entry.profile?.name?.[0] ?? "؟"}</span>}
                    <div className="flex flex-col">
                      <span className="text-white text-xs font-bold">{entry.profile?.name ?? "مجهول"}</span>
                    </div>
                  </div>
                  <div className="text-yellow-400 font-bold text-sm flex items-center gap-1">{formatNumber(entry.totalWon)} <i className="fas fa-coins text-[10px]" /></div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-blue-200 text-sm font-bold animate-pulse z-10">جاري بدء جولة جديدة...</div>
          </div>
        </div>
      )}
    </div>
  );
}
