interface WordCardProps {
  luoWord: string;
  meaning: string;
  tag?: string;
}

export default function WordCard({ luoWord, meaning, tag }: WordCardProps) {
  return (
    <div className="bg-white p-6 rounded-3xl text-center shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="text-3xl font-bold text-gray-900 mb-2">{luoWord}</div>
      <div className="text-blue-600 font-semibold">{meaning}</div>
      {tag && (
        <span className="inline-block mt-2 text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
          {tag}
        </span>
      )}
    </div>
  );
}
