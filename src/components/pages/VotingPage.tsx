"use client";

import { useState } from "react";
import VotingCard from "../VotingCard";

export default function VotingPage() {
  const [words, setWords] = useState([
    { word: "Aora", meaning: "river", votes: 3, accepted: false },
    { word: "Loka", meaning: "crossing", votes: 5, accepted: true },
    { word: "Sibuor", meaning: "lion", votes: 2, accepted: false },
    { word: "Owiti", meaning: "star", votes: 6, accepted: true },
    { word: "Otenga", meaning: "orange", votes: 1, accepted: false },
  ]);

  const handleVote = (index: number) => {
    setWords((prev) =>
      prev.map((w, i) =>
        i === index
          ? { ...w, votes: w.votes + 1, accepted: w.votes + 1 >= 5 }
          : w,
      ),
    );
  };

  return (
    <div className="bg-white rounded-3xl p-8">
      <h2 className="text-3xl text-green-700 font-bold mb-4">
        🗳️ Vote for new Luo words
      </h2>
      <div className="bg-blue-100 p-5 rounded-full mb-8 text-gray-800">
        ℹ️ Words with 5+ votes are accepted and appear in dictionary searches.
      </div>
      <div>
        {words.map((word, i) => (
          <VotingCard key={i} {...word} onVote={() => handleVote(i)} />
        ))}
      </div>
    </div>
  );
}
