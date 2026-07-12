export default function Hero() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-6">
      <div className="max-w-4xl text-center">
        <h2 className="text-5xl font-bold leading-tight text-gray-900">
          Compare Figma with Your Website
          <br />
          in Seconds
        </h2>

        <p className="mt-6 text-lg text-gray-600">
          Automatically detect visual differences, missing content,
          spacing issues and design mismatches using AI.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium hover:bg-gray-100">
            Upload Design
          </button>

          <button className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium hover:bg-gray-100">
            Upload Website
          </button>
        </div>

        <button className="mt-8 rounded-lg bg-black px-8 py-4 text-lg font-semibold text-white hover:bg-gray-800">
          Compare Designs
        </button>
      </div>
    </section>
  );
}