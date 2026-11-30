import logo from '../assets/Nyanga.png';

const blogData = {
    name: "My Personal Blog",
    image: logo,
    about: "Welcome to my personal blog! Here i share thoughts, tutorials, and updates.",
    posts: [
        {
            id: 1,
            title: "Getting Started with React",
            date: "November 25, 2026",
            preview: "Learning how components, props, and JSX work together to build user interfaces.",
            minutes: 10,
        },
        {
            id: 2,
            title: "Understanding Vite and Assets",
            date: "November 26, 2026",
            preview: "How to properly import local images into React components using ES module.",
            minutes: 20,
        },
    ],
};

export default blogData;