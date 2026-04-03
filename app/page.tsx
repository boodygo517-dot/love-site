"use client";
import { useState, useEffect, useRef } from "react";

const images = [
  {
    src: "/images/1.jpg",
    text: `على هذه الأرض ما يستحق الحياة…
وأنتِ أول ما خطر في بالي ❤️`,
  },
  {
    src: "/images/2.jpg",
    text: `أحبكِ أكثر مما ينبغي…
وأخاف عليكِ أكثر مما ينبغي 🌙`,
  },
  {
    src: "/images/3.jpg",
    text: `بينكِ وبيني تفاصيل صغيرة…
لكنها تصنع كل هذا الحب 💖`,
  },
];

export default function Home() {
  const [stage, setStage] = useState("password");
  const [pass, setPass] = useState("");
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [current, setCurrent] = useState(0);
  const [text, setText] = useState("");
  const [fade, setFade] = useState(false);
  const [hearts, setHearts] = useState<any[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);

  const moveNo = () => {
    setPos({
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
    });
  };

  // ❤️ قلوب أنعم
  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        {
          id: Math.random(),
          left: Math.random() * 100,
        },
      ]);
    }, 700);
    return () => clearInterval(interval);
  }, []);

  // ✍️ كتابة تدريجية
  useEffect(() => {
    if (stage === "gallery") {
      let i = 0;
      const full = images[current].text;
      const interval = setInterval(() => {
        setText(full.slice(0, i));
        i++;
        if (i > full.length) clearInterval(interval);
      }, 40);
      return () => clearInterval(interval);
    }
  }, [current, stage]);

  // 🎬 transition
  useEffect(() => {
    if (stage === "gallery" && current < images.length - 1) {
      const t = setTimeout(() => {
        setFade(true);
        setTimeout(() => {
          setCurrent((p) => p + 1);
          setText("");
          setFade(false);
        }, 600);
      }, 4500);
      return () => clearTimeout(t);
    }
  }, [current, stage]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-r from-pink-300 to-purple-400 overflow-hidden relative">

      {/* 🎵 الأغنية شغالة طول الوقت */}
      <audio ref={audioRef} autoPlay loop>
        <source src="/song.mp3" />
      </audio>

      {/* ❤️ hearts */}
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute text-white animate-[floatUp_4s_linear]"
          style={{ left: `${h.left}%`, bottom: 0 }}
        >
          ❤️
        </div>
      ))}

      {/* 🔒 PASSWORD */}
      {stage === "password" && (
        <div>
          <h1 className="text-5xl mb-6 text-white animate-pulse">
            يوشا 💖
          </h1>

          <input
            type="password"
            placeholder="Enter secret..."
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            className="p-3 rounded text-black text-center"
          />

          <br />

          <button
            onClick={() =>
              pass === "332004"
                ? setStage("question")
                : alert("غلط 😏")
            }
            className="mt-4 bg-white text-pink-500 px-6 py-2 rounded-full hover:scale-110 transition"
          >
            دخول 💌
          </button>
        </div>
      )}

      {/* ❓ QUESTION */}
      {stage === "question" && (
        <div>
          <h1 className="text-4xl mb-10 text-white animate-bounce">
            بتحبيني؟ 🥺❤️
          </h1>

          <div className="relative flex gap-6 justify-center">
            <button
              onClick={() => setStage("gallery")}
              className="bg-green-500 text-white px-6 py-2 rounded-full"
            >
              Yes 😍
            </button>

            <button
              onMouseEnter={moveNo}
              style={{
                position: "absolute",
                transform: `translate(${pos.x}px, ${pos.y}px)`,
              }}
              className="bg-red-500 text-white px-6 py-2 rounded-full"
            >
              No 💔
            </button>
          </div>
        </div>
      )}

      {/* 🎞️ GALLERY */}
      {stage === "gallery" && (
        <div className="flex flex-col items-center">

          <h1 className="text-4xl mb-6 text-white drop-shadow-lg">
            يوشا 💖
          </h1>

          <div
            className={`bg-white p-4 rounded-xl shadow-2xl w-80 transition-all duration-700 ${
              fade ? "opacity-0 scale-90" : "opacity-100 scale-100"
            }`}
          >
            <img
              src={images[current].src}
              className="rounded-xl mb-3 w-full h-60 object-cover transition duration-700 scale-105"
            />

            <p className="font-semibold whitespace-pre-line text-center leading-7">
              {text}
            </p>
          </div>
        </div>
      )}

      {/* animation */}
      <style jsx>{`
        @keyframes floatUp {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-100vh); opacity: 0; }
        }
      `}</style>
    </div>
  );
}