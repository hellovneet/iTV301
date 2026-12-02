"use client";

export function LoadingScreen(){
  return <div className="loading-screen" role="status" aria-label="Loading DATABSE by Vineet">
    <div className="loading-glass">
      <div className="loading-mark" aria-hidden="true">
        <div className="loading-lettering">
          <span className="loading-word-shadow loading-word-shadow-a">DATABSE</span>
          <span className="loading-word-shadow loading-word-shadow-b">DATABSE</span>
          <span className="loading-word">DATABSE</span>
          <svg className="loading-scratches" viewBox="0 0 620 140" preserveAspectRatio="none">
            <path d="M12 82 C58 67 87 88 127 68 S190 91 226 71 290 85 327 65 390 87 429 69 498 82 560 59" />
            <path d="M22 91 C75 77 90 100 151 78 S228 97 264 80 336 99 375 78 446 95 504 73 553 86 604 69" />
            <path d="M44 36 C83 53 75 99 113 103 C151 106 156 48 189 45 C226 42 211 99 252 104 C290 110 288 49 324 46 C363 43 359 105 401 103 C446 100 430 45 467 46" />
            <path d="M71 108 L181 24 M183 111 L279 25 M305 110 L390 28 M414 108 L526 30" />
            <path d="M5 58 C80 65 130 38 206 55 S324 72 400 49 520 67 612 42" />
          </svg>
        </div>
        <svg className="loading-underline" viewBox="0 0 620 44" preserveAspectRatio="none">
          <path d="M8 25 C138 34 252 8 381 17 C472 23 536 26 611 8" />
        </svg>
        <svg className="loading-pen" viewBox="0 0 76 76" aria-hidden="true">
          <path d="M52 8 67 23 32 58 13 64 18 45 52 8Z" />
          <path d="m47 13 15 15M18 45l14 13M13 64l6-19" />
          <path d="m13 64 12-4-7-8-5 12Z" />
        </svg>
      </div>
      <p className="loading-byline">by <span>Vineet</span></p>
      <div className="loading-status"><span className="loading-pulse"/> Preparing your learning space</div>
      <div className="loading-progress"><span/></div>
    </div>
  </div>
}
