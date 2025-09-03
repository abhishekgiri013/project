import "./globals.css";

export const metadata = {
  title: "My Next.js Website",
  description: "A beautiful Next.js starter website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        {/* Header */}
        <header className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">My Next.js Website</h1>
          <nav className="space-x-6">
            <a
              href="/"
              className="text-gray-700 hover:text-blue-600 transition font-medium"
            >
              Home
            </a>
            <a
              href="/about"
              className="text-gray-700 hover:text-blue-600 transition font-medium"
            >
              About
            </a>
          </nav>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-6 py-10">{children}</main>

        {/* Footer */}
        <footer className="bg-white border-t mt-10 py-6 text-center text-gray-600 text-sm ">
          © {new Date().getFullYear()} My Next.js Website. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
