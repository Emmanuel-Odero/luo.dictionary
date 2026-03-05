import WordOfTheDay from "../WordOfTheDay";
import WordCard from "../WordCard";

export default function HomePage() {
  const newWords = [
    { luoWord: "Agulu", meaning: "clay pot", tag: "new" },
    { luoWord: "Ot", meaning: "house", tag: "updated" },
    { luoWord: "Piny", meaning: "world", tag: "new" },
    { luoWord: "Chiemo", meaning: "food", tag: "winter" },
  ];

  const translations = [
    { eng: "Hello", luo: "Misawa" },
    { eng: "Thank you", luo: "Erokamano" },
    { eng: "Water", luo: "Pi" },
    { eng: "Love", luo: "Hera" },
  ];

  return (
    <div>
      <WordOfTheDay
        word="Ber"
        pronunciation="/ber/"
        partOfSpeech="adjective · Luo"
        definition="good, pleasant, morally right, beautiful."
        example="Ndhi ber ahinya! — The food is very good."
      />

      <div className="bg-gradient-to-r from-blue-100 to-blue-200 p-6 rounded-3xl mb-8 flex flex-wrap justify-between items-center gap-4">
        <h3 className="text-3xl font-bold text-gray-900">
          ⛄ Fan Favorite Winter 2026
        </h3>
        <p className="bg-green-700 text-white px-5 py-2 rounded-full font-semibold">
          1,500+ new entries
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">
        {newWords.map((word, i) => (
          <WordCard key={i} {...word} />
        ))}
      </div>

      <section className="bg-white rounded-3xl p-8 mb-10">
        <h3 className="text-3xl text-green-700 mb-6">
          🔄 popular Luo translations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {translations.map((t, i) => (
            <div
              key={i}
              className="bg-gray-100 px-6 py-3 rounded-full flex justify-between"
            >
              <span className="text-gray-700">{t.eng}</span>
              <span className="text-blue-600 font-bold">{t.luo}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
