import gsap from "gsap";
import { skills } from "../../constants";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";

const Art = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    gsap.utils.toArray(".skills-list").forEach((list, index) => {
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

    gsap.from(".skills-image", {
      opacity: 0,
      scale: 0.95,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".skills-image",
        start: "top 85%",
        toggleActions: "play none none reverse",
        id: "skills-image",
      },
    });

    gsap.from(".masked-container", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".masked-container",
        start: "top 85%",
        toggleActions: "play none none reverse",
        id: "masked-content",
      },
    });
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
