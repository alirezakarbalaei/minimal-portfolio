import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import React from "react";
import { profile } from "../../constants";

const About = () => {

    useGSAP(() => {
        const aboutSection = document.querySelector('#about');
        if (!aboutSection) return;

        const titleEl = aboutSection.querySelector('h2');
        const content = aboutSection.querySelector('.profile-content');

        if (titleEl) {
            gsap.from(titleEl, {
                opacity: 0,
                y: 20,
                duration: 0.6,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: titleEl,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse',
                    id: 'about-title',
                },
            });
        }

        if (content) {
            gsap.from(content.querySelectorAll('p'), {
                opacity: 0,
                y: 20,
                duration: 0.6,
                ease: 'power2.out',
                stagger: 0.15,
                scrollTrigger: {
                    trigger: content,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse',
                    id: 'about-content',
                },
            });
        }
    })

  return (
    <div id="about" >
      <div className="mb-16">
        <div className="content">
          <div className="md:col-span-8">
            <p className="badge">Profile</p>
            <h2>
              {profile.title}
            </h2>
          </div>
          <div className="sub-content profile-content">
            <p>
              {profile.description}
            </p>

            <div>
              <p className="md:text-lg text-base">
                {profile.teamProcess}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
