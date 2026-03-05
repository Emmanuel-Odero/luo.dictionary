"use client";

import { useState } from "react";

export default function ContributePage() {
  const [activeTab, setActiveTab] = useState<"edit" | "new">("edit");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="bg-white rounded-3xl p-8">
      <div className="mb-8">
        <h2 className="text-3xl text-green-700 font-bold flex items-center gap-3 mb-2">
          ✏️ Contribute to Luo Dictionary
        </h2>
        <p className="text-gray-600">
          Share your knowledge of the Luo language. Accepted contributions earn
          crypto rewards.
        </p>
      </div>

      <div className="flex gap-4 mb-8 bg-gray-100 p-2 rounded-full">
        <button
          onClick={() => setActiveTab("edit")}
          className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
            activeTab === "edit" ? "bg-green-700 text-white" : "text-gray-700"
          }`}
        >
          ✏️ Edit existing word
        </button>
        <button
          onClick={() => setActiveTab("new")}
          className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all ${
            activeTab === "new" ? "bg-green-700 text-white" : "text-gray-700"
          }`}
        >
          ➕ Submit new word
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {activeTab === "edit" ? (
          <>
            <div className="mb-6">
              <label className="block font-semibold text-blue-600 mb-2">
                🔍 Select word to edit
              </label>
              <input
                type="text"
                list="words"
                placeholder="Type or choose a Luo word"
                className="w-full px-5 py-3 border-2 border-gray-200 rounded-full outline-none focus:border-green-700"
              />
              <datalist id="words">
                <option value="Ber" />
                <option value="Agulu" />
                <option value="Ot" />
              </datalist>
            </div>
            <div className="mb-6">
              <label className="block font-semibold text-blue-600 mb-2">
                🏷️ Field to edit
              </label>
              <select className="w-full px-5 py-3 border-2 border-gray-200 rounded-full outline-none focus:border-green-700">
                <option>Meaning / definition</option>
                <option>Part of speech</option>
                <option>Example sentence</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block font-semibold text-blue-600 mb-2">
                ✏️ Your suggested change
              </label>
              <textarea
                rows={4}
                placeholder="Provide the corrected information..."
                className="w-full px-5 py-3 border-2 border-gray-200 rounded-3xl outline-none focus:border-green-700"
              />
            </div>
          </>
        ) : (
          <>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block font-semibold text-blue-600 mb-2">
                  🔤 Luo word *
                </label>
                <input
                  type="text"
                  placeholder="e.g., 'Ber'"
                  className="w-full px-5 py-3 border-2 border-gray-200 rounded-full outline-none focus:border-green-700"
                />
              </div>
              <div>
                <label className="block font-semibold text-blue-600 mb-2">
                  🎤 Pronunciation
                </label>
                <input
                  type="text"
                  placeholder="/ber/"
                  className="w-full px-5 py-3 border-2 border-gray-200 rounded-full outline-none focus:border-green-700"
                />
              </div>
            </div>
            <div className="mb-6">
              <label className="block font-semibold text-blue-600 mb-2">
                📖 Meaning / definition *
              </label>
              <textarea
                rows={3}
                placeholder="Provide a clear definition in English..."
                className="w-full px-5 py-3 border-2 border-gray-200 rounded-3xl outline-none focus:border-green-700"
              />
            </div>
          </>
        )}

        <button
          type="submit"
          className="w-full bg-green-700 text-white py-4 rounded-full text-xl font-semibold hover:bg-green-800 transition-colors"
        >
          📤 Submit {activeTab === "edit" ? "Edit" : "New Word"}
        </button>
      </form>

      {showSuccess && (
        <div className="bg-green-100 text-green-800 p-4 rounded-full text-center mt-6">
          ✅ Thank you! Your contribution has been submitted for review.
        </div>
      )}
    </div>
  );
}
