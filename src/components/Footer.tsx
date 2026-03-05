export default function Footer() {
  return (
    <footer className="bg-blue-600 text-white p-6 rounded-3xl mt-10 flex flex-wrap justify-between gap-4">
      <div>© 2026 Luo Dictionary — lakɛ̈ɔ̈ mar Luo</div>
      <div className="space-x-4">
        <a href="#" className="underline hover:text-blue-200">
          about
        </a>
        <span>·</span>
        <a href="#" className="underline hover:text-blue-200">
          contribute
        </a>
        <span>·</span>
        <a href="#" className="underline hover:text-blue-200">
          contact
        </a>
      </div>
    </footer>
  );
}
