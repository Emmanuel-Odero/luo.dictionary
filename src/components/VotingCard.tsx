"use client";

interface VotingCardProps {
  word: string;
  meaning: string;
  votes: number;
  accepted: boolean;
  onVote: () => void;
}

export default function VotingCard({
  word,
  meaning,
  votes,
  accepted,
  onVote,
}: VotingCardProps) {
  return (
    <div className="flex items-center justify-between p-6 bg-blue-50 rounded-full mb-4 border border-blue-100">
      <div className="flex gap-8 items-baseline">
        <strong className="text-2xl text-gray-900">{word}</strong>
        <span className="text-gray-700">{meaning}</span>
        <span className="bg-blue-600 text-white px-4 py-1 rounded-full font-semibold text-sm">
          {votes} votes
        </span>
      </div>
      <div className="flex items-center gap-3">
        {accepted && (
          <span className="bg-green-700 text-white px-4 py-2 rounded-full text-sm">
            ✓ Accepted
          </span>
        )}
        <button
          onClick={onVote}
          disabled={accepted}
          className={`px-7 py-2 rounded-full font-semibold ${
            accepted
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-green-700 text-white hover:bg-green-800"
          }`}
        >
          Vote
        </button>
      </div>
    </div>
  );
}
