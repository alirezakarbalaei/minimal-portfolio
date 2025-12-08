import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * WelcomeModal Component
 * 
 * Displays a welcome message modal on first visit.
 * 
 * @param {boolean} isOpen - Controls modal visibility
 * @param {Function} onClose - Callback when user closes modal
 */
const WelcomeModal = ({ isOpen, onClose }) => {
  const modalRef = React.useRef(null);
  const overlayRef = React.useRef(null);
  const contentRef = React.useRef(null);

  useGSAP(
    () => {
      if (!isOpen) return;

      const modal = modalRef.current;
      const overlay = overlayRef.current;
      const content = contentRef.current;

      if (!modal || !overlay || !content) return;

      // Set initial state
      gsap.set([overlay, content], {
        opacity: 0,
      });
      gsap.set(content, {
        scale: 0.8,
        y: 20,
      });

      // Animate in
      const tl = gsap.timeline();
      tl.to(overlay, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      })
        .to(
          content,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.4,
            ease: "back.out(1.2)",
          },
          "-=0.2"
        );
    },
    { scope: modalRef, dependencies: [isOpen] }
  );

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[9999] flex-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
    >
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <div
        ref={contentRef}
        className="relative z-10 bg-black/20 backdrop-blur-sm border border-white/20 rounded-lg p-8 max-w-md mx-4 shadow-2xl"
      >
        <h2
          id="welcome-title"
          className="text-3xl font-modern-negra mb-4 text-white text-center"
        >
          Welcome
        </h2>
        <p className="text-white/90 mb-8 leading-relaxed text-center text-lg">
          Welcome to my portfolio. Explore my work, skills, and experiences as a Senior Frontend Developer.
        </p>

        <div className="flex justify-center">
          <button
            onClick={onClose}
            className="px-8 py-3 bg-white text-black rounded-full hover:bg-white/90 transition-colors font-medium text-lg"
            aria-label="Continue to portfolio"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;

