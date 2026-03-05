import ContributorCard from "../ContributorCard";

export default function ContributorsPage() {
  const contributors = [
    {
      name: "Okoth Adhiambo",
      initials: "OA",
      wordsAdded: 247,
      votesCast: 1243,
      earnings: "0.08 ETH",
    },
    {
      name: "James Omondi",
      initials: "JO",
      wordsAdded: 189,
      votesCast: 978,
      earnings: "0.06 ETH",
    },
    {
      name: "Akinyi Nyar",
      initials: "AN",
      wordsAdded: 156,
      votesCast: 812,
      earnings: "0.05 ETH",
    },
    {
      name: "Kipchoge Otieno",
      initials: "KO",
      wordsAdded: 112,
      votesCast: 654,
      earnings: "0.03 ETH",
    },
  ];

  return (
    <div className="bg-white rounded-3xl p-8">
      <h2 className="text-3xl text-green-700 font-bold mb-8">
        👥 Top Contributors
      </h2>
      <div>
        {contributors.map((contributor, i) => (
          <ContributorCard key={i} {...contributor} />
        ))}
      </div>
    </div>
  );
}
