interface WordOfTheDayProps {
  word: string;
  pronunciation: string;
  partOfSpeech: string;
  definition: string;
  example: string;
}

export default function WordOfTheDay({
  word,
  pronunciation,
  partOfSpeech,
  definition,
  example,
}: WordOfTheDayProps) {
  return (
    <section className="bg-white border-l-8 border-green-700 rounded-3xl p-8 shadow-xl mb-10">
      <div className="text-blue-600 uppercase tracking-widest font-semibold text-sm mb-2">
        📅 word of the day
      </div>

      <div className="flex flex-wrap items-baseline gap-6 mb-2">
        <h2 className="text-5xl md:text-6xl font-bold text-gray-900">{word}</h2>
        <span className="text-xl text-gray-600">{pronunciation}</span>
      </div>

      <div className="italic text-green-700 font-semibold my-2">
        {partOfSpeech}
      </div>
      <div className="text-xl font-medium mb-4">{definition}</div>

      <div className="bg-blue-50 px-6 py-4 rounded-full border-l-4 border-blue-600 italic mb-6">
        💬 "{example}"
      </div>

      <div className="flex flex-wrap items-center gap-6 border-t border-gray-200 pt-6">
        <span className="text-green-700 font-semibold">🔗 share:</span>
        <div className="flex gap-3">
          {["facebook", "twitter", "whatsapp", "link"].map((platform) => (
            <button
              key={platform}
              className="text-blue-600 text-2xl hover:text-green-700 transition-transform hover:scale-110"
              onClick={() => alert(`Sharing to ${platform}`)}
            >
              {platform === "link" ? "🔗" : "📱"}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
