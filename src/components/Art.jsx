import gsap from "gsap";
import { skills } from "../../constants";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";

const Art = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const artSection = document.querySelector("#art");
    if (!artSection) return;

    // Simple fade in animations
    const skillsLists = artSection.querySelectorAll(".skills-list");
    const skillsImage = artSection.querySelector(".skills-image");
    const maskedContent = artSection.querySelector(".masked-container");

    if (skillsLists.length > 0) {
      gsap.utils.toArray(skillsLists).forEach((list, index) => {
        gsap.from(list.querySelectorAll("li"), {
          opacity: 0,
          x: -30,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: list,
            start: "top 85%",
            toggleActions: "play none none reverse",
            id: `skills-list-${index}`,
          },
        });
      });
    }

    if (skillsImage) {
      gsap.from(skillsImage, {
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: skillsImage,
          start: "top 85%",
          toggleActions: "play none none reverse",
          id: "skills-image",
        },
      });
    }

    if (maskedContent) {
      gsap.from(maskedContent, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: maskedContent,
          start: "top 85%",
          toggleActions: "play none none reverse",
          id: "masked-content",
        },
      });
    }
  }, [isMobile]);

  return (
    <div id="art">
      <h2>Skills</h2>
      <div className="content">
        <ul className="skills-list">
          {skills.core.map((skill, idx) => (
            <li key={idx}>
              <img src="/images/check.png" alt="check" className="w-5 h-5" />
              <span>{skill}</span>
            </li>
          ))}
        </ul>

        <div className="skills-image">
          <img
            src="/images/under-img.jpg"
            alt="skills"
          />
        </div>

        <ul className="skills-list">
          {skills.libraries.map((skill, idx) => (
            <li key={idx}>
              <img src="/images/check.png" alt="check" className="w-5 h-5" />
              <span>{skill}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="masked-container">
        <h2>Preferred Core Libraries</h2>
        <h3>Modern Tools & Frameworks</h3>
        <p>
          Building with the latest technologies and best practices for scalable, maintainable applications
        </p>
      </div>
    </div>
  );
};

export default Art;
