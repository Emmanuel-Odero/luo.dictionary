interface ContributorCardProps {
  name: string;
  initials: string;
  wordsAdded: number;
  votesCast: number;
  earnings: string;
}

export default function ContributorCard({
  name,
  initials,
  wordsAdded,
  votesCast,
  earnings,
}: ContributorCardProps) {
  return (
    <div className="flex items-center gap-6 py-5 border-b border-gray-200 last:border-0">
      <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
        {initials}
      </div>
      <div className="flex-1">
        <div className="font-bold text-green-700 text-lg">{name}</div>
        <div className="text-gray-600 text-sm">
          {wordsAdded} words added · {votesCast} votes cast
        </div>
      </div>
      <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
        {earnings}
      </div>
    </div>
  );
}
