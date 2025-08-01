import React from 'react'

function Skills() {
  const skills = [
    {
      slNo: 1,
      skill: "React",
      description: "A JavaScript library for building dynamic user interfaces using components.",
      skillImage: "https://miro.medium.com/v2/resize:fit:1400/0*y6IcBe5J1AdALzXw.png"
    },
    {
      slNo: 2,
      skill: "JavaScript",
      description: "A scripting language used to add interactivity and logic to websites.",
      skillImage: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png"
    },
    {
      slNo: 3,
      skill: "HTML",
      description: "The standard language used to structure content on the web.",
      skillImage: "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg"
    },
    {
      slNo: 4,
      skill: "CSS",
      description: "A styling language used to design and layout HTML content visually.",
      skillImage: "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg"
    },
    {
      slNo: 5,
      skill: "Bootstrap",
      description: "A CSS framework that helps build responsive and mobile-first websites quickly.",
      skillImage: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Bootstrap_logo.svg"
    },
    {
      slNo: 6,
      skill: "Tailwind CSS",
      description: "A utility-first CSS framework for rapidly building custom designs.",
      skillImage: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg"
    },
    {
      slNo: 7,
      skill: "Git",
      description: "A version control system to track changes in code and collaborate with others.",
      skillImage: "https://git-scm.com/images/logos/downloads/Git-Icon-1788C.png"
    }
  ]

  return (


<section className="bg-gray-100 py-16" id='skill'>
  <div className="max-w-6xl mx-auto px-4">
    <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
      My Skills
    </h2>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {skills.map((skill) => (
        <div
          key={skill.slNo}
          className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 group"
        >
          <img
            src={skill.skillImage}
            alt={skill.skill}
            className="h-48 w-full object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-300"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
              {skill.skill}
            </h3>
            <p className="text-gray-600 text-sm">{skill.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>







  )
}

export default Skills