export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">
          PixelPilot AI
        </h1>

        <nav className="hidden gap-8 md:flex">
          <a href="#" className="text-gray-600 hover:text-black">
            Features
          </a>

          <a href="#" className="text-gray-600 hover:text-black">
            Pricing
          </a>

          <a href="#" className="text-gray-600 hover:text-black">
            About
          </a>
        </nav>
      </div>
    </header>
  );
}