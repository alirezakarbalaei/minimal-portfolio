import React from "react";
import { contactInfo, socials } from "../../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Contact = () => {
  useGSAP(() => {
    const contactSection = document.querySelector("#contact");
    if (!contactSection) return;

    const titleEl = contactSection.querySelector("h2");
    const contactItems = contactSection.querySelectorAll(".content > div");

    if (titleEl) {
      gsap.from(titleEl, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: titleEl,
          start: "top 90%",
          toggleActions: "play none none reverse",
          id: "contact-title",
        },
      });
    }

    if (contactItems.length > 0) {
      contactItems.forEach((item, index) => {
        gsap.from(item, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
            id: `contact-item-${index}`,
          },
        });
      });
    }
  });

  return (
    <footer id="contact">
      <div className="content">
        <h2>Contact Me</h2>
        
        <div>
          <h3>Phone Number</h3>
          <p>{contactInfo.phone}</p>
        </div>

        <div>
          <h3>Website</h3>
          <p>{contactInfo.email}</p>
        </div>

        <div>
          <h3>GitHub</h3>
          <div className="flex-center gap-5">
            {socials.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                <img src={social.icon} alt="social icon" className="w-8 h-8" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
