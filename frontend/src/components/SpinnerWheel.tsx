"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useGame } from "@/context/GameContext";

interface SpinnerWheelProps {
  hi?: boolean
}

type Segment = {
  number: number;
  color: string;
};

const segments: Segment[] = [
  { number: 1, color: "#FF6B6B" }, // Red
  { number: 2, color: "#4ECDC4" }, // Turquoise
  { number: 3, color: "#FFD93D" }, // Yellow
  { number: 4, color: "#FF8811" }, // Orange
  { number: 5, color: "#6A0DAD" }, // Purple
  { number: 6, color: "#4CAF50" }, // Green
  { number: 7, color: "#FF69B4" }, // Pink
  { number: 8, color: "#1E90FF" }, // Blue
];

const ledColors = [
  "bg-red-400",
  "bg-blue-400",
  "bg-green-400",
  "bg-yellow-400",
  "bg-purple-400",
  "bg-pink-400",
  "bg-indigo-400",
  "bg-orange-400",
  "bg-teal-400",
  "bg-lime-400",
];

const SpinnerWheel: React.FC<SpinnerWheelProps> = ({

}) => {
  const { canSpin, decrementSpin } = useGame();
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [flashLights, setFlashLights] = useState(false);
  const wheelRef = useRef<HTMLDivElement>(null);
  const [isWon, setIsWon] = useState<boolean>(false);
  const [pickedNum, setPickedNum] = useState<number | null>(null);
  const [showWinModal, setShowWinModal] = useState(false);

  useEffect(() => {

    const flashInterval = setInterval(() => {
      setFlashLights((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(flashInterval);
    };
  }, []);

  const handleSpin = () => {
    if (isSpinning || !canSpin) return;

    setIsSpinning(true);
    setIsWon(false);
    setPickedNum(null);
    const spinDuration = 1250 + Math.random() * 750;
    const totalRotation = 360 * 10 + Math.random() * 360;

    setRotation((prevRotation) => prevRotation + totalRotation);

    const animationDuration = spinDuration + 100;

    setTimeout(() => {
      void (async () => {
        const finalRotation = (rotation + totalRotation) % 360;
        const segmentAngle = 360 / segments.length;

        // The pointer is at 180 degrees (left side where "TURBIN" text is)
        // Segments are drawn with a double -90 offset (see getSegmentPath: startAngle - 90)
        // So segments actually start at -180 degrees
        // Calculate which segment's CENTER aligns with the pointer after rotation
        const pointerAngle = 180;

        // For each segment, calculate where its center is after rotation
        // Segment i originally has its center at: (i * segmentAngle + segmentAngle / 2 - 180)
        // After rotation, the center is at: (i * segmentAngle + segmentAngle / 2 - 180 + finalRotation)
        // We want to find which segment's center is closest to pointerAngle (180)

        let winningIndex = 0;
        let minDifference = 360;

        for (let i = 0; i < segments.length; i++) {
          // Original center position of segment i (accounting for -180 offset in getSegmentPath)
          const originalCenter = i * segmentAngle + segmentAngle / 2 - 180;
          // Center position after rotation
          const rotatedCenter = (originalCenter + finalRotation + 360) % 360;
          // Calculate shortest angular distance to pointer
          let diff = Math.abs(rotatedCenter - pointerAngle);
          if (diff > 180) diff = 360 - diff;

          if (diff < minDifference) {
            minDifference = diff;
            winningIndex = i;
          }
        }

        const winningSegment = segments[winningIndex];
        console.log('Final Rotation:', finalRotation, 'Winning Index:', winningIndex, 'Winning Number:', winningSegment?.number);

        decrementSpin();

        if (winningSegment) {
          await handleWin(winningSegment);
        } else {
          console.error("No winning segment found");
        }
        setIsSpinning(false);
      })();
    }, animationDuration);
  };

  const handleWin = async (winningSegment: Segment) => {
    setPickedNum(winningSegment.number);
    if (winningSegment.number === 3) {
      setIsWon(true);
    } else {
      setIsWon(false);
    }

    setTimeout(() => {
      setShowWinModal(true);
    }, 1500);
  };

  const getSegmentPath = (index: number) => {
    const angle = 360 / segments.length;
    const startAngle = index * angle - 90; // Subtract 90 degrees
    const endAngle = (index + 1) * angle - 90; // Subtract 90 degrees
    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;
    const radius = 48; // Half of the wheel size (96px / 2)

    const x1 = radius + radius * Math.cos(startRad);
    const y1 = radius + radius * Math.sin(startRad);
    const x2 = radius + radius * Math.cos(endRad);
    const y2 = radius + radius * Math.sin(endRad);

    return `M${radius},${radius} L${x1},${y1} A${radius},${radius} 0 0,1 ${x2},${y2} Z`;
  };

  const getNumberPosition = (index: number) => {
    const angle = 360 / segments.length;
    const midAngle = (index * angle + angle / 2 - 180) * (Math.PI / 180); // Subtract 180 degrees (90 + 90)
    const radius = 40;
    const x = 48 + radius * Math.cos(midAngle);
    const y = 48 + radius * Math.sin(midAngle);
    return { x, y };
  };

  return (
    <>
      <div className="relative h-72 w-72 md:h-96 md:w-96">
        <motion.div
          ref={wheelRef}
          className="h-full w-full rounded-full border-4 border-yellow-400 shadow-lg"
          animate={{ rotate: rotation }}
          transition={{
            duration: 1.25, // Match base spin duration
            ease: "easeOut",
            type: "tween" // Use tween for more precise timing
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 96 96" style={{ overflow: "visible" }}>
            {segments.map((segment, index) => (
              <path
                key={index}
                d={getSegmentPath(index)}
                fill={segment.color}
                stroke="#FFD700"
                strokeWidth="0.5"
              />
            ))}
            {segments.map((segment, index) => {
              const { x, y } = getNumberPosition(index);
              const rotationAngle = index * (360 / segments.length) + 360 / segments.length / 2;
              return (
                <text
                  key={`number-${index}`}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="12"
                  fontWeight="bold"
                  fill="white"
                  stroke="#000"
                  strokeWidth="0.3"
                  transform={`rotate(${rotationAngle} ${x} ${y})`}
                >
                  {segment.number}
                </text>
              );
            })}
            <image
              href="/turbine-centered.svg"
              x="8"
              y="8"
              width="80"
              height="80"
              opacity="0.4"
            />
          </svg>
        </motion.div>

        <div className="pointer-events-none absolute inset-0 h-full w-full">
          {Array.from({ length: 36 }).map((_, index) => (
            <div
              key={index}
              className={`absolute h-3 w-3 rounded-full ${
                flashLights
                  ? ledColors[index % ledColors.length]
                  : "bg-gray-600"
              } shadow-lg transition-colors duration-300`}
              style={{
                top: `${50 + 49 * Math.sin((index * Math.PI) / 18)}%`,
                left: `${50 + 49 * Math.cos((index * Math.PI) / 18)}%`,
                transform: "translate(-50%, -50%)",
              }}
            ></div>
          ))}
        </div>

        <div className="absolute -left-32 md:-left-40 top-1/2 z-10 -translate-y-1/2 transform">
          <div className="text-3xl md:text-4xl font-black text-yellow-400 tracking-wider"
            style={{
              textShadow: '2px 2px 4px rgba(0,0,0,0.8), -1px -1px 2px rgba(255,215,0,0.5)',
              WebkitTextStroke: '2px black'
            }}
          >
            TURBIN
          </div>
        </div>
      </div>

      <Button
        onClick={handleSpin}
        title="Spin!"
        disabled={isSpinning || !canSpin}
        className={`mt-6 px-6 py-3 md:px-10 md:py-4 text-lg md:text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600
        hover:from-yellow-500 hover:to-yellow-700 text-black shadow-lg
        transition-all duration-200 hover:scale-105 active:scale-95 rounded-full
        ${isSpinning ? 'opacity-0 pointer-events-none' : !canSpin ? 'opacity-50 cursor-not-allowed' : 'opacity-100'}`}
      >
        {!canSpin ? 'NO SPINS LEFT' : 'SPIN!'}
      </Button>

      <AnimatePresence>
        {showWinModal && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/50"
          >
            <div className="max-w-lg w-full rounded-2xl border-4 border-yellow-400 shadow-2xl relative overflow-hidden">
              <button onClick={() => setShowWinModal(false)} className="absolute top-4 right-4 text-white z-20 hover:scale-110 transition-transform bg-black/50 rounded-full w-10 h-10 flex items-center justify-center">
                <span className="text-2xl">×</span>
              </button>

              <motion.div
                className="relative w-full h-[400px] md:h-[500px]"
                initial={{
                  scale: 0,
                  rotate: -180,
                  opacity: 0,
                }}
                animate={{
                  scale: [0, 1.2, 1],
                  rotate: [180, -10, 10, 0],
                  opacity: 1,
                }}
                exit={{
                  scale: 0,
                  rotate: 360,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.8,
                  ease: "easeInOut",
                  times: [0, 0.6, 1],
                }}
              >
                {isWon && (
                  <>
                    {Array.from({ length: 12 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-3 h-3 bg-yellow-300 rounded-full z-10"
                        initial={{
                          x: 0,
                          y: 0,
                          scale: 0,
                        }}
                        animate={{
                          x: Math.cos((i * 30 * Math.PI) / 180) * 150,
                          y: Math.sin((i * 30 * Math.PI) / 180) * 150,
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          delay: 0.3,
                          ease: "easeOut",
                        }}
                      />
                    ))}
                  </>
                )}

                <Image
                  src={isWon ? "/happy-jeff.png" : "/angry-jeff.png"}
                  alt={isWon ? "Happy Jeff" : "Angry Jeff"}
                  fill
                  className="object-cover rounded-t-xl"
                  priority
                />

                <motion.div
                  className="absolute inset-0 flex items-center justify-center z-10"
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                >
                  <h2
                    className="text-3xl md:text-5xl font-extrabold text-yellow-300 px-4 py-2 rounded-lg"
                    style={{
                      textShadow: '3px 3px 6px rgba(0,0,0,0.9), -2px -2px 4px rgba(0,0,0,0.7)',
                      WebkitTextStroke: '2px black'
                    }}
                  >
                    {isWon ? "🎉 JACKPOT! 🎉" : `Turbin${pickedNum}?`}
                  </h2>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                className="flex gap-2 justify-center p-4 bg-gradient-to-br from-purple-600 to-indigo-700"
              >
                <Button onClick={() => setShowWinModal(false)} className="bg-gray-400 hover:bg-gray-500 text-white">
                  Cancel
                </Button>
                <Button onClick={() => {
                  handleSpin()
                  setShowWinModal(false)
                }} disabled={!canSpin}>
                  {!canSpin ? 'No Spins Left' : 'Spin Again!'}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SpinnerWheel;
