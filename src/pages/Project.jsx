import React from 'react'

function Project() {
    const projects = [
        {
            slno: 1,
            projectName: "To-Do List App",
            projectImage: "https://plus.unsplash.com/premium_photo-1681487870238-4a2dfddc6bcb?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dG8lMjBkbyUyMGxpc3R8ZW58MHx8MHx8fDA%3D",
            description: "A simple task management app using HTML, CSS, and JavaScript with localStorage support."
        },
        {
            slno: 2,
            projectName: "Weather App",
            projectImage: "https://t3.ftcdn.net/jpg/04/91/54/18/360_F_491541875_c0vIhFwHnRZvmRfJELvJxtSQbRDOwbGC.jpg",
            description: "Fetches real-time weather data from an API and displays it based on user's input location."
        },
        {
            slno: 3,
            projectName: "Portfolio Website",
            projectImage: "https://cdn.prod.website-files.com/62c5836076839ad95e36215d/64fb2b64316862df3d2e099a_rcQYosTUaQ6hiJSAk7JphBXJCcZpPSAnq6u8U_3pnj0UVcHM5niGdGNBZ625bnZmRDTg4UQFOjd8tuczIfNSZ7JQeRBtnY4NHvGyGjRBe_DVE4QiDsVy9vcllRT7B1Ut7wx9CBDr945F26Um1hF4xM4.png",
            description: "Personal portfolio site to showcase skills and projects using React and Tailwind CSS."
        },
        {
            slno: 4,
            projectName: "Login Authentication",
            projectImage: "https://www.vuepilot.com/wp-content/uploads/2021/01/login.jpg",
            description: "A secure login form using JavaScript with form validation and password matching."
        },
        {
            slno: 5,
            projectName: "Calculator",
            projectImage: "https://images.macrumors.com/t/sQPLnpzJ-85mxhCEUIYZEQDyvXo=/2500x/article-new/2024/07/iOS-18-Calculator-Feature.jpg",
            description: "A functional calculator built using vanilla JavaScript that supports basic arithmetic operations."
        },
        {
            slno: 6,
            projectName: "E-commerce Product Card",
            projectImage: "https://codehim.com/wp-content/uploads/2023/10/Ecommerce-Product-Card-Design.png",
            description: "Stylish product display card with add-to-cart interaction using React and CSS animations."
        },
        {
            slno: 7,
            projectName: "Blog Page UI",
            projectImage: "https://cdn.dribbble.com/userupload/5208174/file/original-c61f91ac132893de9e98bee8a24f0aa6.jpg?resize=400x0",
            description: "A static blog page layout using HTML and Tailwind CSS with responsive design."
        },
        {
            slno: 8,
            projectName: "Random User Generator",
            projectImage: "https://screenshots.codesandbox.io/nie8v/24.png",
            description: "Generates random user data using an API and displays user profile details dynamically."
        },
        {
            slno: 9,
            projectName: "Form Validation Project",
            projectImage: "https://i.ytimg.com/vi/VufN46OyFng/maxresdefault.jpg",
            description: "HTML form with JavaScript-based validation for name, email, mobile, and password."
        }
    ];

    return (
        <div className="max-w-6xl mx-auto px-4 py-10" id='project'>
            <h2 className="text-3xl font-bold text-center mb-10">My Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                    <div key={project.slno} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                        <img
                            src={project.projectImage}
                            alt={project.projectName}
                            className="h-48 w-full object-cover"
                        />
                        <div className="p-5">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">{project.projectName}</h3>
                            <p className="text-gray-600 text-sm">{project.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Project
