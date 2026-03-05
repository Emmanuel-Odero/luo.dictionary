"use client";

interface HeaderProps {
  luoFont: boolean;
  onFontToggle: () => void;
}

export default function Header({ luoFont, onFontToggle }: HeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-3 rounded-full shadow-lg mb-8 mt-16 lg:mt-0">
      <div className="flex flex-1 min-w-[200px]">
        <input
          type="text"
          placeholder="Search Luo or English..."
          className="flex-1 px-5 py-3 border-2 border-gray-200 rounded-l-full outline-none focus:border-green-700"
        />
        <button className="bg-green-700 text-white px-6 rounded-r-full font-semibold hover:bg-green-800">
          🔍 find
        </button>
      </div>

      <div className="flex items-center gap-3 bg-gray-100 px-5 py-2 rounded-full">
        <span className="text-sm font-semibold">Lakeside</span>
        <label className="relative inline-block w-14 h-7 cursor-pointer">
          <input
            type="checkbox"
            checked={luoFont}
            onChange={onFontToggle}
            className="opacity-0 w-0 h-0"
          />
          <span
            className={`absolute inset-0 rounded-full transition-colors ${
              luoFont ? "bg-green-700" : "bg-blue-600"
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                luoFont ? "translate-x-7" : ""
              }`}
            />
          </span>
        </label>
      </div>
    </div>
  );
}
