import { useState } from "react";
import { Squircle } from "smooth-squircle";
import {
  LayoutGrid,
  Copy,
  Check,
  Square,
  Circle,
  Github,
  BookOpen,
  Package,
  Terminal,
  Zap,
  Layers,
} from "lucide-react";

type TabType = "react" | "vanilla" | "webcomponent";

function App() {
  const [radius, setRadius] = useState(40);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("react");

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const codeExamples: Record<TabType, string> = {
    react: `import { Squircle } from 'smooth-squircle';

<Squircle radius={${radius}}>
  <YourContent />
</Squircle>`,
    vanilla: `import { applySquircle } from 'smooth-squircle/core';

const el = document.querySelector('.card');
applySquircle(el, { radius: ${radius} });`,
    webcomponent: `<script type="module">
  import 'smooth-squircle/web-component';
</script>

<smooth-squircle radius="${radius}">
  <your-content />
</smooth-squircle>`,
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
        rel="stylesheet"
      />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-slate-800 bg-slate-950/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              <LayoutGrid className="text-white w-4 h-4" />
            </div>
            <span className="font-bold text-lg tracking-tight">
              SmoothSquircle
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href="#docs"
              className="text-sm font-medium transition-colors flex items-center gap-1 text-slate-300 hover:text-indigo-400"
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Docs</span>
            </a>
            <a
              href="https://github.com/taruunn/smooth-squircle"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium transition-colors flex items-center gap-1 text-slate-300 hover:text-indigo-400"
            >
              <Github className="w-4 h-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Hero Section */}
        <section className="text-center mb-16 sm:mb-24 pt-6 sm:pt-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6 border bg-indigo-500/10 text-indigo-400 border-indigo-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
            </span>
            v0.1.0 - Production Ready
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 pb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
            Stop using boring corners.
          </h1>
          <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed text-slate-400">
            iOS-style superellipse corners for React, Vanilla JS, and Web
            Components. Smart fallback. ~1.5KB gzipped.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <Squircle
              as="button"
              type="button"
              radius={40}
              className="bg-indigo-600 text-white font-semibold px-6 sm:px-8 py-3 hover:bg-indigo-700 cursor-pointer transition-colors shadow-lg shadow-indigo-500/25"
              onClick={() =>
                window.open(
                  "https://www.npmjs.com/package/smooth-squircle",
                  "_blank",
                )
              }
            >
              Get Started
            </Squircle>
            <Squircle
              as="a"
              href="https://github.com/taruunn/smooth-squircle"
              target="_blank"
              rel="noopener noreferrer"
              radius={40}
              className="font-semibold px-6 sm:px-8 py-3 cursor-pointer transition-colors border flex items-center justify-center gap-2 bg-slate-800 border-slate-700 hover:bg-slate-700"
            >
              <Github className="w-4 h-4" />
              View on GitHub
            </Squircle>
          </div>
        </section>

        {/* Playground / Comparison */}
        <section className="mb-16 sm:mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Controls & Description */}
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  See the difference
                </h2>
                <p className="text-slate-400">
                  Standard{" "}
                  <code className="px-1 rounded text-sm font-mono bg-slate-800 text-slate-200">
                    border-radius
                  </code>{" "}
                  creates a harsh transition. Squircles create smooth, organic,
                  premium corners.
                </p>
              </div>

              {/* Radius Slider */}
              <Squircle
                borderColor="#354054"
                borderWidth={1}
                radius={30}
                className="p-4 sm:p-6 bg-slate-900"
              >
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-slate-300">
                    Radius
                  </label>
                  <span className="text-sm font-mono text-indigo-500">
                    {radius}px
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="80"
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-slate-500 mt-2">
                  Drag to adjust curvature
                </p>
              </Squircle>

              {/* Code Block with Tabs */}
              <Squircle
                borderColor="#354054"
                borderWidth={1}
                radius={30}
                className="relative overflow-hidden font-mono text-sm bg-slate-900 text-slate-300"
              >
                <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-slate-950/50 border-b border-slate-800">
                  <div className="flex gap-1 sm:gap-2 overflow-x-auto">
                    {(["react", "vanilla", "webcomponent"] as const).map(
                      (tab) => (
                        <Squircle
                          key={tab}
                          radius={16}
                          as="button"
                          onClick={() => setActiveTab(tab)}
                          className={`px-2 sm:px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${activeTab === tab ? "bg-indigo-500 text-white" : "text-slate-400 hover:text-white"}`}
                        >
                          {tab === "webcomponent"
                            ? "Web"
                            : tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </Squircle>
                      ),
                    )}
                  </div>
                  <button
                    onClick={() => copyCode(codeExamples[activeTab])}
                    className="hover:text-white transition-colors ml-2"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <div className="p-3 sm:p-4 overflow-x-auto">
                  <pre className="text-xs sm:text-sm">
                    {codeExamples[activeTab]}
                  </pre>
                </div>
              </Squircle>
            </div>

            {/* Visual Demo */}
            <div className="relative h-72 sm:h-96 rounded-3xl border flex flex-col items-center justify-center p-6 sm:p-8 gap-6 sm:gap-8 overflow-hidden bg-slate-900 border-slate-800">
              {/* Grid Background */}
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
                  backgroundSize: "24px 24px",
                }}
              />

              <div className="relative z-10 flex gap-6 sm:gap-8 items-center justify-center w-full">
                {/* Standard Border Radius */}
                <div className="flex flex-col items-center gap-2 sm:gap-3">
                  <div
                    className="w-24 h-24 sm:w-32 sm:h-32 bg-pink-500 shadow-xl flex items-center justify-center text-white font-bold text-xl transition-all duration-300"
                    style={{ borderRadius: radius }}
                  >
                    <Square className="w-6 h-6 sm:w-8 sm:h-8" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-slate-500">
                    Standard
                  </span>
                </div>

                {/* Squircle */}
                <div className="flex flex-col items-center gap-2 sm:gap-3">
                  <Squircle
                    radius={radius}
                    className="w-24 h-24 sm:w-32 sm:h-32 bg-indigo-500 shadow-xl shadow-indigo-500/20 flex items-center justify-center text-white font-bold text-xl"
                  >
                    <Circle className="w-6 h-6 sm:w-8 sm:h-8" />
                  </Squircle>
                  <span className="text-xs sm:text-sm font-medium text-indigo-500">
                    Squircle
                  </span>
                </div>
              </div>

              <div className="absolute bottom-4 sm:bottom-6 text-xs text-slate-400 font-mono">
                clip-path: path('M ... Z')
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid / Showcase */}
        <section className="mb-16 sm:mb-24">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Works everywhere
            </h2>
            <p className="max-w-xl mx-auto text-slate-400">
              Use it on buttons, cards, inputs, or images. Supports borders and
              responsive resizing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Card 1: Gradient */}
            <Squircle
              radius={40}
              className="h-56 sm:h-64 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6 sm:p-8 flex flex-col justify-end text-white"
            >
              <h3 className="text-xl sm:text-2xl font-bold mb-2">Gradients</h3>
              <p className="opacity-90 text-sm sm:text-base">
                Masks handle complex backgrounds perfectly.
              </p>
            </Squircle>

            {/* Card 2: Bordered */}
            <Squircle
              radius={40}
              borderWidth={2}
              borderColor="#334155"
              className="h-56 sm:h-64 p-6 sm:p-8 flex flex-col justify-between bg-slate-900"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mb-4 bg-emerald-900/30 text-emerald-400">
                <Check className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-2">Borders</h3>
                <p className="text-slate-500 text-xs sm:text-sm">
                  SVG overlay for pixel-perfect borders.
                </p>
              </div>
            </Squircle>

            {/* Card 3: Image */}
            <div className="h-56 sm:h-64 relative flex items-center justify-center md:col-span-2 lg:col-span-1">
              <Squircle radius={40} className="h-full w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600&h=400&fit=crop&q=80"
                  alt="Mountain landscape"
                  className="w-full h-full object-cover"
                />
              </Squircle>
              <div className="absolute px-6 sm:px-8 py-6 sm:py-8 bottom-0 left-0 z-10">
                <h3 className="text-white text-lg sm:text-xl font-bold mb-2">
                  Images
                </h3>
                <p className="text-white/80 text-xs sm:text-sm">
                  Clip any content with smooth curves.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Documentation Section */}
        <section id="docs" className="mb-16 sm:mb-24">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Documentation
            </h2>
            <p className="max-w-xl mx-auto text-slate-400">
              Everything you need to get started with SmoothSquircle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Installation */}
            <Squircle
              radius={30}
              borderWidth={1}
              borderColor="#334155"
              className="p-5 sm:p-6 bg-slate-900"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-indigo-500/20 text-indigo-400">
                  <Package className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg">Installation</h3>
              </div>
              <CodeBlock code="npm install smooth-squircle" onCopy={copyCode} />
            </Squircle>

            {/* Quick Start */}
            <Squircle
              radius={30}
              borderWidth={1}
              borderColor="#334155"
              className="p-5 sm:p-6 bg-slate-900"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-emerald-500/20 text-emerald-400">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg">Quick Start</h3>
              </div>
              <CodeBlock
                code={`import { Squircle } from 'smooth-squircle';

<Squircle radius={40}>
  <div>Your Content</div>
</Squircle>`}
                onCopy={copyCode}
              />
            </Squircle>

            {/* Polymorphic */}
            <Squircle
              radius={30}
              borderWidth={1}
              borderColor="#334155"
              className="p-5 sm:p-6 bg-slate-900"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-purple-500/20 text-purple-400">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg">Buttons & Links</h3>
              </div>
              <CodeBlock
                code={`// Button
<Squircle 
  as="button" 
  type="button"
  radius={40}
  onClick={handleClick}
>
  Click Me
</Squircle>

// Link
<Squircle as="a" href="/page">
  Go to Page
</Squircle>`}
                onCopy={copyCode}
              />
            </Squircle>

            {/* Form Elements */}
            <Squircle
              radius={30}
              borderWidth={1}
              borderColor="#334155"
              className="p-5 sm:p-6 bg-slate-900"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-amber-500/20 text-amber-400">
                  <Terminal className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg">Form Elements</h3>
              </div>
              <p className="text-xs sm:text-sm mb-3 text-slate-400">
                Wrap inputs in a Squircle (they can't use clip-path directly):
              </p>
              <CodeBlock
                code={`<Squircle 
  radius={40} 
  borderWidth={1} 
  borderColor="#6366f1"
>
  <input 
    type="text"
    className="w-full bg-transparent"
  />
</Squircle>`}
                onCopy={copyCode}
              />
            </Squircle>

            {/* Borders */}
            <Squircle
              radius={30}
              borderWidth={1}
              borderColor="#334155"
              className="p-5 sm:p-6 bg-slate-900"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-pink-500/20 text-pink-400">
                  <Square className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg">With Borders</h3>
              </div>
              <CodeBlock
                code={`<Squircle 
  radius={40}
  borderWidth={2}
  borderColor="#6366f1"
>
  Bordered content
</Squircle>`}
                onCopy={copyCode}
              />
            </Squircle>

            {/* Vanilla JS */}
            <Squircle
              radius={30}
              borderWidth={1}
              borderColor="#334155"
              className="p-5 sm:p-6 bg-slate-900"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-yellow-500/20 text-yellow-400">
                  <Terminal className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg">Vanilla JS</h3>
              </div>
              <CodeBlock
                code={`import { applySquircle } 
  from 'smooth-squircle/core';

const el = document.querySelector('.card');
const cleanup = applySquircle(el, { 
  radius: 40 
});

// Later: cleanup();`}
                onCopy={copyCode}
              />
            </Squircle>
          </div>
        </section>

        {/* Live Examples */}
        <section className="mb-16 sm:mb-24">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              Live Examples
            </h2>
            <p className="max-w-xl mx-auto text-slate-400">
              Try these interactive components.
            </p>
          </div>

          {/* Buttons Row */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8">
            <Squircle
              as="button"
              type="button"
              radius={40}
              className="bg-indigo-600 text-white font-semibold px-4 sm:px-6 py-2 sm:py-3 hover:bg-indigo-700 transition-colors text-sm sm:text-base"
              onClick={() => alert("Button clicked!")}
            >
              Primary Button
            </Squircle>

            <Squircle
              as="button"
              type="button"
              radius={40}
              borderWidth={1}
              borderColor="#6366f1"
              className="font-semibold px-4 sm:px-6 py-2 sm:py-3 transition-colors text-sm sm:text-base text-indigo-400 hover:bg-indigo-500/10"
            >
              Outlined
            </Squircle>

            <Squircle
              as="button"
              type="button"
              radius={40}
              className="bg-emerald-600 text-white font-semibold px-4 sm:px-6 py-2 sm:py-3 hover:bg-emerald-700 transition-colors text-sm sm:text-base"
            >
              Success
            </Squircle>
          </div>

          {/* Form Elements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="space-y-2">
              <label className="text-sm mb-2 block font-medium text-slate-300">
                Input
              </label>
              <Squircle
                radius={40}
                borderWidth={1}
                borderColor="#6366f1"
                className="bg-slate-900"
              >
                <input
                  type="text"
                  placeholder="Type something..."
                  className="w-full bg-transparent border-none px-4 py-3 outline-none text-inherit text-sm sm:text-base"
                />
              </Squircle>
            </div>

            <div className="space-y-2">
              <label className="text-sm mb-2 block font-medium text-slate-300">
                Select
              </label>
              <Squircle
                radius={40}
                borderWidth={1}
                borderColor="#6366f1"
                className="bg-slate-900"
              >
                <select className="w-full bg-transparent border-none px-4 py-3 outline-none text-inherit cursor-pointer text-sm sm:text-base">
                  <option>Option 1</option>
                  <option>Option 2</option>
                  <option>Option 3</option>
                </select>
              </Squircle>
            </div>

            <div className="space-y-4 sm:col-span-2 lg:col-span-1">
              <label className="text-sm mb-2 block font-medium text-slate-300">
                Textarea
              </label>
              <Squircle
                radius={40}
                borderWidth={1}
                borderColor="#6366f1"
                className="bg-slate-900"
              >
                <textarea
                  placeholder="Enter your message..."
                  rows={3}
                  className="w-full mt-2 bg-transparent border-none px-4 py-3 outline-none resize-none text-inherit text-sm sm:text-base"
                />
              </Squircle>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-800 pt-8 sm:pt-12 pb-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md flex items-center justify-center bg-white">
                <LayoutGrid className="w-3.5 h-3.5 text-slate-900" />
              </div>
              <span className="font-bold text-sm">SmoothSquircle</span>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm text-center sm:text-right">
              MIT License. Built for the modern web.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

// Reusable Code Block Component
function CodeBlock({
  code,
  onCopy,
}: {
  code: string;
  onCopy: (code: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-lg overflow-hidden bg-slate-950">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1.5 rounded hover:bg-slate-700 transition-colors"
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-emerald-400" />
        ) : (
          <Copy className="w-3.5 h-3.5 text-slate-400" />
        )}
      </button>
      <pre className="p-3 sm:p-4 text-xs sm:text-sm text-slate-300 overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default App;
