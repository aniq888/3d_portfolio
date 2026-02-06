import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Languages",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: express,
        name: "Express.js",
        type: "Backend",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
];

export const experiences = [
    {
        title: "Bachelor of Science in Computer Science",
        company_name: "FAST-NUCES, Islamabad",
        icon: meta,
        iconBg: "#e0d5ff",
        date: "Expected 2026",
        points: [
            "CGPA: 3.01",
            "Specialized in Machine Learning, Computer Vision, and Full-Stack Web Development.",
            "Completed diverse projects ranging from AI autonomous systems to e-commerce platforms.",
            "Demonstrated proficiency in Python, C++, JavaScript, and emerging AI/ML technologies.",
        ],
    },
    {
        title: "Mathematics & Computer Science Instructor",
        company_name: "Freelance Teaching",
        icon: starbucks,
        iconBg: "#ffd89b",
        date: "Ongoing",
        points: [
            "Delivered comprehensive Mathematics and Computer Science instruction to Matric and FSc students.",
            "Improved class performance through personalized lesson plans and exam preparation strategies.",
            "Developed curriculum focused on practical problem-solving and conceptual understanding.",
            "Mentored students in programming fundamentals and mathematical reasoning.",
        ],
    },
    {
        title: "Freelance Full-Stack Developer",
        company_name: "Self-Employed",
        icon: shopify,
        iconBg: "#b7e4c7",
        date: "Ongoing",
        points: [
            "Built diverse projects using Node.js, Express.js, React, and various databases.",
            "Implemented AI-driven solutions using LangChain and workflow automation with n8n.",
            "Developed full-stack applications with responsive design and optimized performance.",
            "Managed end-to-end project delivery from conception to deployment.",
        ],
    },
    {
        title: "Machine Learning & AI Development",
        company_name: "Personal Projects",
        icon: tesla,
        iconBg: "#fbc3bc",
        date: "2024 - 2025",
        points: [
            "Developed autonomous AI car bots using TensorFlow and neural networks.",
            "Implemented computer vision systems with OpenCV and YOLO for real-time detection.",
            "Created LLM orchestration workflows using LangChain for NLP applications.",
            "Applied deep learning techniques for image processing and gesture recognition.",
        ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/aniq888',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/aniq-khan-59b000285/',
    }
];

export const projects = [
    {
        iconUrl: car,
        theme: 'btn-back-blue',
        name: 'DelivSync',
        description: 'A Kotlin-based delivery synchronization application built for efficient logistics management. Implements real-time tracking and automated dispatch system with mobile integration.',
        link: 'https://github.com/aniq888/DelivSync',
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Task Management Application (MERN)',
        description: 'Full-stack task management app built with MERN stack featuring user authentication, real-time updates, and collaborative task tracking with modern UI/UX design.',
        link: 'https://github.com/aniq888/Task_Management_Application',
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'Object Detection With YOLO',
        description: 'Implemented a YOLO-based object detection system using Python and TensorFlow for real-time image analysis and classification across diverse environments.',
        link: 'https://github.com/aniq888/Object-Detection-With-YOLO',
    },
    {
        iconUrl: estate,
        theme: 'btn-back-black',
        name: 'ShopVerse - E-commerce Platform',
        description: 'Full-stack e-commerce desktop application built with C# featuring product management, secure payment processing, inventory control, and user authentication.',
        link: 'https://github.com/aniq888/ShopVerse',
    },
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'CarFix - Service Booking Web App',
        description: 'Web application for car service booking using Node.js, Express.js, and JavaScript with RESTful APIs, real-time availability, and payment integration.',
        link: 'https://github.com/aniq888/CarFix',
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-yellow',
        name: 'Neural Network for Handwritten Digits',
        description: 'Implemented a deep neural network using TensorFlow/Keras for handwritten digit recognition achieving 98%+ accuracy with data preprocessing and model optimization.',
        link: 'https://github.com/aniq888/Neural_Network_For_Handwritten_Digits_Classification',
    },
    {
        iconUrl: motion,
        theme: 'btn-back-purple',
        name: 'MNIST Digit Classifier',
        description: 'Machine learning model for MNIST dataset classification using Python and scikit-learn. Implemented multiple algorithms with cross-validation and performance evaluation.',
        link: 'https://github.com/aniq888/MNIST_digit_classifier',
    },
    {
        iconUrl: git,
        theme: 'btn-back-orange',
        name: 'House Pricing Prediction',
        description: 'Predictive analytics project using regression models and Jupyter Notebook. Analyzes housing market data with feature engineering and statistical analysis for accurate price prediction.',
        link: 'https://github.com/aniq888/House_Pricing_Prediction',
    },
    {
        iconUrl: react,
        theme: 'btn-back-lime',
        name: 'Email Spam Classifier',
        description: 'Natural Language Processing project for email spam detection using machine learning. Implements text preprocessing, feature extraction, and classification algorithms.',
        link: 'https://github.com/aniq888/Email_Spam_Classifier',
    },
    {
        iconUrl: redux,
        theme: 'btn-back-cyan',
        name: 'Iris Flower Prediction',
        description: 'Classification project analyzing iris dataset with multiple ML algorithms. Uses Python, pandas, and scikit-learn for data analysis and model evaluation.',
        link: 'https://github.com/aniq888/Iris_Flower_Prediction',
    },
    {
        iconUrl: typescript,
        theme: 'btn-back-indigo',
        name: 'Flappy Bird Game (Unity)',
        description: 'Interactive game developed with Unity and C# featuring realistic physics, smooth animations, collision detection, and high score tracking system.',
        link: 'https://github.com/aniq888/Flappy-Bird',
    },
    {
        iconUrl: nodejs,
        theme: 'btn-back-rose',
        name: 'Retail Sphere - Retail Management',
        description: 'Comprehensive retail management system for inventory, sales, and customer management with reporting capabilities and real-time data synchronization.',
        link: 'https://github.com/aniq888/Retail-Sphere',
    },
];