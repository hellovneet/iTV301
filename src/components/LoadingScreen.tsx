"use client";

export function LoadingScreen(){
  return <div className="loading-screen" role="status" aria-label="Loading DBMS by Vineet">
    <div className="loading-glass">
      <div className="loading-mark" aria-hidden="true">
        <span className="loading-word">DATABSE</span>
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
