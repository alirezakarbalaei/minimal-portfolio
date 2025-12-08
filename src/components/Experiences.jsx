import React from "react";
import { experiences } from "../../constants";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import gsap from "gsap";

const Experiences = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const experiencesSection = document.querySelector("#experiences");
    if (!experiencesSection) return;

    // Simple fade in for title
    const title = experiencesSection.querySelector("h2");
    if (title) {
      gsap.from(title, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: title,
          start: "top 90%",
          toggleActions: "play none none reverse",
          id: "experiences-title",
        },
      });
    }

    // Animate experiences list items
    const listItems = experiencesSection.querySelectorAll("ul li");
    if (listItems.length > 0) {
      listItems.forEach((item, index) => {
        gsap.from(item, {
          opacity: 0,
          y: 30,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
            id: `experience-item-${index}`,
          },
        });
      });
    }
  }, [isMobile]);

  return (
    <div id="experiences">
      <div className="list">
        <div className="experiences-list">
          <h2>Experiences</h2>

          <ul>
            {experiences.map(({ name, period, type, tech, description }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p className="tech-stack">{tech}</p>
                <p className="period-type">
                  {period} | {type}
                </p>
                <p className="description">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Experiences;
