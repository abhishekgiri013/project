export default function About() {
  return (
    <section className="w-full min-h-screen flex flex-col justify-center items-center bg-white">
      <div className="w-full max-w-3xl px-4">
        <h2 className="text-3xl font-semibold text-gray-800 mb-4 text-center">About Us</h2>
        <p className="text-gray-600 leading-relaxed text-center">
          We’re building awesome projects with Next.js. This starter includes a clean
          layout, modern design, and TailwindCSS integration so you can move fast and
          make your website look great.
        </p>
      </div>
    </section>
  );
}