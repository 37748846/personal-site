import Link from "next/link";

export default function PersonalSite() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-8xl mb-8">👨‍💻</div>
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            macsite
          </h1>
          <p className="text-2xl text-gray-600 mb-8">
            高山仰止，景行止。虽不能至，然心向往之。
          </p>
          <div className="space-y-4">
            <p className="text-lg text-gray-700">
              <strong>性别：</strong>男
            </p>
            <p className="text-lg text-gray-700">
              <strong>地址：</strong>中国
            </p>
            <p className="text-lg text-gray-700">
              <strong>网址：</strong>
              <a
                href="https://ncs.fun"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800"
              >
                ncs.fun
              </a>
            </p>
            <p className="text-lg text-gray-700">
              <strong>兴趣：</strong>学习的动力，学习也能成为消遣！
            </p>
          </div>
          <div className="mt-12 space-x-4">
            <Link
              href="/blog"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              博客
            </Link>
            <a
              href="https://github.com/macsite"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2026 macsite. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
