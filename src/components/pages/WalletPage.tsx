"use client";

import { useState } from "react";

export default function WalletPage() {
  const [connected, setConnected] = useState(false);

  return (
    <div className="bg-white rounded-3xl p-10 text-center max-w-xl mx-auto mt-8">
      <div className="text-6xl mb-6">💰</div>
      <h2 className="text-3xl text-green-700 font-bold mb-4">
        Earn crypto by contributing
      </h2>
      <p className="text-gray-600 mb-8">
        Connect your wallet to receive earnings for word submissions and votes.
      </p>

      <button
        onClick={() => setConnected(!connected)}
        className="bg-green-700 text-white px-10 py-4 rounded-full text-xl font-semibold hover:bg-green-800 transition-colors mb-6"
      >
        {connected ? "✓ Disconnect" : "🔌 Connect Wallet"}
      </button>

      <div className="text-blue-600 font-semibold min-h-8">
        {connected ? "✅ Connected: 0x7d...F3a2" : "Not connected"}
      </div>

      {connected && (
        <div className="bg-blue-50 rounded-full p-5 mt-6">
          💰 Your earnings: <strong>0.02 ETH</strong>
        </div>
      )}
    </div>
  );
}
