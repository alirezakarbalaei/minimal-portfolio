import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const DownloadResume = () => {
  const buttonRef = React.useRef(null);

  useGSAP(() => {
    const button = buttonRef.current;
    if (!button) return;

    // Set initial state
    gsap.set(button, {
      opacity: 0,
      x: -30,
      scale: 0.9,
    });
    
    // Smooth fade in animation on mount
    const animation = gsap.to(button, {
      opacity: 1,
      x: 0,
      scale: 1,
      duration: 1.2,
      ease: "power3.out",
      delay: 0.8,
    });

    // Cleanup
    return () => {
      animation.kill();
    };
  });

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/docs/alireza-karbalaei-resume.pdf";
    link.download = "alireza-karbalaei-resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleDownload}
      className="download-resume-btn"
      aria-label="Download Resume PDF"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="download-icon"
      >
        <path
          d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="7 10 12 15 17 10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="12"
          y1="15"
          x2="12"
          y2="3"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span>PDF Resume</span>
    </button>
  );
};

export default DownloadResume;

