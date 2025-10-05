import React from "react";
import { Link } from "react-router";
import { CiHeart } from "react-icons/ci";


function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white font-sans gap-4 pb-8 p-4">
      
      <header className="flex flex-col md:flex-row justify-between items-center p-6 w-full max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-500 mb-4 md:mb-0 flex gap-2 justify-center">
          <img src="/logo.png" className="h-10" alt="windify-logo" />
          Windify
        </h1>
        <nav>
          <ul className="flex gap-6 text-lg">
            <li>
              <Link to="/windify" className="hover:text-blue-500 transition">Try Now</Link>
            </li>
            <li>
              <a href="https://github.com/Gogul11/Windify" target="_blank" className="hover:text-blue-500 transition">GitHub</a>
            </li>
          </ul>
        </nav>
      </header>

      <section className="flex flex-col items-center justify-center text-center px-6 mt-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-blue-500">
          Convert HTML & CSS into Tailwind
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mb-8">
          Windify transforms your traditional HTML & CSS into clean TailwindCSS markup!
        </p>
        <Link 
          to="/windify" 
          className="bg-blue-500 text-black font-semibold px-6 py-3 rounded-lg hover:bg-blue-400 transition"
        >
          Try Windify Now
        </Link>
      </section>


      <section className="flex flex-col justify-center items-center py-10 px-4 mt-4">
        <p className="text-2xl text-blue-500 font-bold mb-2">Why Windify ??</p>
        <p className="text-center text-white text-lg md:text-xl font-mono max-w-2xl mx-auto">
          Once, I spent hours rewriting HTML and CSS into Tailwind classes for a project. 
          I had the option to use AI tools, but I wasn't comfortable with them—I didn't want to risk sharing my confidential code. 
          That's why I created <span className="text-blue-500">Windify</span> — 
          to turn your HTML & CSS into clean Tailwind code in just a few clicks
        </p>
      </section>

      <section className="w-full max-w-4xl mx-auto my-8 px-6 md:px-0">
        <div className="bg-blue-500/20 border border-blue-500 rounded-lg p-6 text-white">
          <h3 className="text-xl md:text-2xl font-bold mb-2">Notes:</h3>
          <ul className="list-disc list-inside space-y-2 text-sm md:text-base">
            <li>Paste your HTML code or snippets under the <code>&lt;body&gt;</code> tag.</li>
            <li>Paste your CSS in the CSS section.</li>
            <li>This is the first version, so animations and advanced responsiveness are not handled yet.</li>
            <li>Hit the <span className="font-bold">Generate</span> button to transform your code into TailwindCSS.</li>
          </ul>
        </div>
      </section>

      <footer className="w-full py-2 bg-neutral-900 text-center fixed bottom-0">
        <p className="text-blue-400 flex w-full justify-center items-center">
          Developed by 
          <a
            href="https://gogul11.github.io/portfolio/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white mx-2 hover:text-blue-600 transition"
          >
            Gogul
          </a>
          <CiHeart color="red" size={22}/>
        </p>
      </footer>

    </div>
  );
}

export default Home;
