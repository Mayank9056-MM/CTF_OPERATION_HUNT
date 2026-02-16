'use client';

import React, { useState, useEffect } from 'react';

export default function CTFChallengeMatrix() {
  const [input, setInput] = useState('');
  const [terminalLines, setTerminalLines] = useState<string[]>([
    '> Initializing CTF Terminal...',
    '> Loading challenge database...',
    '> Connection established.',
    '',
    '┌──(ctf@osint)-[~/challenges]',
    '└─$ ls -la',
    '',
    'total 5',
    'drwxr-xr-x 2 ctf  ctf  4096 Feb 17 14:23 .',
    'drwxr-xr-x 3 root root 4096 Feb 17 14:20 ..',
    '-rw-r--r-- 1 ctf  ctf   512 Feb 17 14:23 challenge_001.enc',
    '-rw-r--r-- 1 ctf  ctf   256 Feb 17 14:23 .hidden_clue',
    '',
  ]);
  const [cursorBlink, setCursorBlink] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorBlink((prev) => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      setTerminalLines((prev) => [
        ...prev,
        `┌──(ctf@osint)-[~/challenges]`,
        `└─$ ${input}`,
        '> Invalid command. Type "help" for available commands.',
        '',
      ]);
      setInput('');
    }
  };

  return (
    <div className="min-h-screen bg-black font-mono text-green-400 p-4">
      {/* Scanline effect */}
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-transparent via-green-500/5 to-transparent animate-pulse" />
      
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="border border-green-500/30 bg-green-950/20 p-4 rounded">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="text-xs text-green-500">
              root@matrix:~# ./ctf_terminal
            </div>
          </div>
          <div className="text-2xl font-bold text-green-400 text-center tracking-wider">
            {'>'} OSINT_CTF_TERMINAL {'<'}
          </div>
        </div>
      </div>

      {/* Challenge Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 mb-6">
        {/* Challenge 1 */}
        <div className="border border-green-500/50 bg-slate-950 p-6 rounded hover:border-green-400 transition-all hover:shadow-lg hover:shadow-green-500/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-green-300 text-sm mb-1">[CHALLENGE_001]</div>
              <h3 className="text-xl font-bold text-green-400">Digital Footprint</h3>
            </div>
            <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded text-sm border border-green-500/50">
              100 PTS
            </div>
          </div>
          
          <div className="space-y-2 text-sm text-green-300/80 mb-4">
            <p>$ cat challenge.txt</p>
            <p className="pl-4 text-green-200">
              A mysterious user left traces across the internet. Find their hidden social media account and retrieve the flag.
            </p>
            <p className="text-green-500 mt-3">Hint: Start with username "ghost_hunter_2024"</p>
          </div>

          <div className="mt-4">
            <label className="block text-xs text-green-400 mb-2">$ echo $FLAG</label>
            <input
              type="text"
              placeholder="CTF{...}"
              className="w-full bg-black border border-green-500/50 text-green-400 px-3 py-2 rounded focus:outline-none focus:border-green-400 placeholder-green-700"
            />
            <button className="mt-3 w-full bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500 px-4 py-2 rounded transition-all">
              &gt; SUBMIT_FLAG
            </button>
          </div>
        </div>

        {/* Challenge 2 */}
        <div className="border border-green-500/50 bg-slate-950 p-6 rounded hover:border-green-400 transition-all hover:shadow-lg hover:shadow-green-500/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-green-300 text-sm mb-1">[CHALLENGE_002]</div>
              <h3 className="text-xl font-bold text-green-400">Metadata Hunt</h3>
            </div>
            <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded text-sm border border-green-500/50">
              150 PTS
            </div>
          </div>
          
          <div className="space-y-2 text-sm text-green-300/80 mb-4">
            <p>$ file image.jpg</p>
            <p className="pl-4 text-green-200">
              Analyze the provided image. The photographer's location is your key to the flag.
            </p>
            <a href="#" className="block text-green-500 hover:text-green-300 mt-3 underline">
              &gt; DOWNLOAD_IMAGE.jpg
            </a>
          </div>

          <div className="mt-4">
            <label className="block text-xs text-green-400 mb-2">$ echo $FLAG</label>
            <input
              type="text"
              placeholder="CTF{...}"
              className="w-full bg-black border border-green-500/50 text-green-400 px-3 py-2 rounded focus:outline-none focus:border-green-400 placeholder-green-700"
            />
            <button className="mt-3 w-full bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500 px-4 py-2 rounded transition-all">
              &gt; SUBMIT_FLAG
            </button>
          </div>
        </div>

        {/* Challenge 3 */}
        <div className="border border-green-500/50 bg-slate-950 p-6 rounded hover:border-green-400 transition-all hover:shadow-lg hover:shadow-green-500/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-green-300 text-sm mb-1">[CHALLENGE_003]</div>
              <h3 className="text-xl font-bold text-green-400">Web Archives</h3>
            </div>
            <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded text-sm border border-green-500/50">
              200 PTS
            </div>
          </div>
          
          <div className="space-y-2 text-sm text-green-300/80 mb-4">
            <p>$ curl https://old-website.com</p>
            <p className="pl-4 text-green-200">
              The website has been taken down, but the internet never forgets. Find what was there 6 months ago.
            </p>
          </div>

          <div className="mt-4">
            <label className="block text-xs text-green-400 mb-2">$ echo $FLAG</label>
            <input
              type="text"
              placeholder="CTF{...}"
              className="w-full bg-black border border-green-500/50 text-green-400 px-3 py-2 rounded focus:outline-none focus:border-green-400 placeholder-green-700"
            />
            <button className="mt-3 w-full bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500 px-4 py-2 rounded transition-all">
              &gt; SUBMIT_FLAG
            </button>
          </div>
        </div>

        {/* Challenge 4 */}
        <div className="border border-green-500/50 bg-slate-950 p-6 rounded hover:border-green-400 transition-all hover:shadow-lg hover:shadow-green-500/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-green-300 text-sm mb-1">[CHALLENGE_004]</div>
              <h3 className="text-xl font-bold text-green-400">Geolocation Master</h3>
            </div>
            <div className="bg-red-500/20 text-red-400 px-3 py-1 rounded text-sm border border-red-500/50">
              300 PTS
            </div>
          </div>
          
          <div className="space-y-2 text-sm text-green-300/80 mb-4">
            <p>$ analyze photo.png</p>
            <p className="pl-4 text-green-200">
              From this single photo, determine the exact building and floor where it was taken. HARD MODE.
            </p>
          </div>

          <div className="mt-4">
            <label className="block text-xs text-green-400 mb-2">$ echo $FLAG</label>
            <input
              type="text"
              placeholder="CTF{...}"
              className="w-full bg-black border border-green-500/50 text-green-400 px-3 py-2 rounded focus:outline-none focus:border-green-400 placeholder-green-700"
            />
            <button className="mt-3 w-full bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500 px-4 py-2 rounded transition-all">
              &gt; SUBMIT_FLAG
            </button>
          </div>
        </div>
      </div>

      {/* Terminal Window */}
      <div className="max-w-6xl mx-auto border border-green-500/30 bg-slate-950 rounded overflow-hidden">
        <div className="bg-green-950/30 px-4 py-2 border-b border-green-500/30 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-4 text-xs text-green-400">terminal@osint</span>
        </div>
        <div className="p-4 h-64 overflow-y-auto">
          {terminalLines.map((line, idx) => (
            <div key={idx} className="text-sm text-green-400">
              {line}
            </div>
          ))}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <span className="text-green-400">┌──(ctf@osint)-[~/challenges]</span>
            <br />
            <span className="text-green-400">└─$</span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent outline-none text-green-400 caret-green-400"
              autoFocus
            />
            <span className={`${cursorBlink ? 'opacity-100' : 'opacity-0'} text-green-400`}>
              █
            </span>
          </form>
        </div>
      </div>
    </div>
  );
}