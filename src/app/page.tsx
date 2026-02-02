import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* ===== Navbar ===== */}
      <header className="bg-white/80 backdrop-blur shadow fixed w-full top-0 z-50">
        <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <div className="flex items-center gap-3">
            <Image
              src="/in.jpeg"
              alt="Samra"
              width={45}
              height={45}
              className="rounded-full ring-2 ring-pink-400"
            />
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                Samra Portfolio
              </h1>
              <p className="text-xs text-gray-500">
                FSc (Medical) • Tutor • Developer
              </p>
            </div>
          </div>

          <ul className="flex gap-6 text-sm font-semibold">
            {["home", "about", "skills", "projects", "products", "contact"].map(
              (sec) => (
                <li key={sec}>
                  <a
                    href={`#${sec}`}
                    className="capitalize text-gray-700 hover:text-pink-500 transition"
                  >
                    {sec}
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>
      </header>

      {/* ===== Home ===== */}
      <section
        id="home"
        className="min-h-screen pt-28 px-6 bg-gradient-to-br from-purple-700 via-pink-600 to-purple-800"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h2 className="text-5xl font-extrabold mb-4">
              <span className="text-yellow-300">Hi I am</span>{" "}
              <span className="underline decoration-pink-400">Samra</span>
            </h2>

            <p className="text-lg mb-4 text-pink-100">
              Teaching science with patience and clarity.
            </p>

            <p className="mb-6">
              FSc (Medical) • Tutor • Junior Web Developer
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="#about"
                className="bg-yellow-400 text-purple-900 px-6 py-2 rounded-full font-semibold hover:bg-white transition"
              >
                About Me
              </a>
              <a
                href="#skills"
                className="border border-white px-6 py-2 rounded-full hover:bg-white hover:text-purple-700 transition"
              >
                My Skills
              </a>
              <a
                href="#products"
                className="bg-white text-purple-700 px-6 py-2 rounded-full font-semibold hover:scale-105 transition"
              >
                My Products
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <Image
              src="/im.jpeg"
              alt="Samra"
              width={170}
              height={170}
              className="rounded-full mx-auto ring-4 ring-pink-400"
            />
            <h3 className="mt-4 font-bold text-xl text-purple-600">
              Hi — I am Samra
            </h3>
            <p className="text-gray-600 text-sm mt-2">
              Crafting smart solutions with AI Automation & Next.js.
              “I’m Samra, crafting the future with AI Automation and Next.js. Turning ideas into smart digital solutions.”
            </p>
          </div>
        </div>
      </section>

      {/* ===== About ===== */}
      <section id="about" className="py-20 px-6 bg-pink-50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-purple-700 mb-10">
            About Me
          </h3>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            {[
              ["🎓 Education", "FSc Pre-Medical with strong science base."],
              ["👩‍🏫 Teaching", "Clear concepts & student-focused teaching."],
              ["💻 Coding", "Next.js, TypeScript & Tailwind CSS learner."],
              ["🔬 Science & Tech", "Science + AI = smart automation."],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-2xl shadow-lg hover:scale-105 transition"
              >
                <h4 className="text-white font-bold text-xl mb-2">{title}</h4>
                <p className="text-white/90 text-sm">{desc}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Image src="/t.jpeg" alt="Teaching" width={350} height={250} className="rounded-xl shadow-lg" />
            <Image src="/c.jpeg" alt="Coding" width={350} height={250} className="rounded-xl shadow-lg" />
            <Image src="/s.jpeg" alt="Science" width={350} height={250} className="rounded-xl shadow-lg" />
          </div>
        </div>
      </section>

      {/* ===== Skills ===== */}
      <section id="skills" className="py-20 px-6 bg-gradient-to-r from-purple-100 to-pink-100">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-purple-700 mb-10">
            My Skills
          </h3>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              ["Next.js", "Fast, SEO-friendly modern web apps"],
              ["TypeScript", "Error-free & scalable code"],
              ["JavaScript", "Core of interactive websites"],
              ["Tailwind CSS", "Clean & responsive UI"],
              ["Prompt Engineering", "Smart AI instructions"],
              ["AI Automation", "Time-saving smart systems"],
              ["n8n", "Workflow automation"],
              ["Web Development", "Modern & responsive sites"],
            ].map(([name, desc]) => (
              <div
                key={name}
                className="bg-white rounded-xl shadow p-5 text-center hover:bg-purple-600 hover:text-white transition"
              >
                <h4 className="font-bold text-lg animate-pulse">{name}</h4>
                <p className="text-sm mt-2">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Projects ===== */}
      <section id="projects" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-purple-700 mb-10">
            My Projects
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((p) => (
              <div key={p} className="rounded-xl shadow hover:scale-105 transition overflow-hidden">
                <Image src={`/pic${p}.jpeg`} alt={`Project ${p}`} width={400} height={250} />
                <div className="p-4">
                  <h4 className="font-bold text-purple-600">Project {p}</h4>
                  <p className="text-sm text-gray-600">
                    Next.js • Tailwind • AI
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AI Section ===== */}
      <section className="py-24 px-6 bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-5xl font-extrabold mb-6 animate-pulse bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent">
            ARTIFICIAL INTELLIGENCE
          </h3>
          <p className="text-white/90 text-lg bg-white/10 p-8 rounded-2xl shadow-xl">
            <span className="font-bold text-yellow-300">AI</span> helps me build
            smart automation, intelligent workflows, and efficient digital
            solutions.
          </p>
        </div>
      </section>

      {/* ===== Products ===== */}
      <section id="products" className="py-20 px-6 bg-purple-50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-purple-700 mb-10">
            My Products
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((p) => (
              <div key={p} className="bg-white rounded-xl shadow hover:scale-105 transition overflow-hidden">
                <Image src={`/p${p}.jpeg`} alt={`Product ${p}`} width={400} height={250} />
                <div className="p-4 text-center">
                  <h4 className="font-bold text-purple-600">Product {p}</h4>
                  <p className="text-sm text-gray-600">
                    Digital • Modern • Responsive
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-r from-purple-700 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Get in Touch</h3>

          <p>📧 samramanak52@gmail.com</p>
          <p className="mt-2">📞 +92 3104157135</p>

          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            <a href="https://web.facebook.com/?_rdc=1&_rdr" target="_blank" rel="noopener" className="bg-white text-purple-700 px-4 py-2 rounded">Facebook</a>

            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener" className="bg-white text-purple-700 px-4 py-2 rounded">LinkedIn</a>

            <a href="https://github.com/samramanak" target="_blank" rel="noopener" className="bg-white text-purple-700 px-4 py-2 rounded">GitHub</a>

            <a href="https://vercel.com/samra-manaks" target="_blank" rel="noopener" className="bg-white text-purple-700 px-4 py-2 rounded">Vercel</a>

          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-black text-white text-center py-4">
        © {new Date().getFullYear()} Samra Portfolio
      </footer>
    </>
  );
}
