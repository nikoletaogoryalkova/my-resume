import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination, Autoplay } from 'swiper/modules';


const projectInfo = {
    1: {
        title: 'PROJECT 01',
        images: ['/Project1-1.jpg', '/Project1-2.jpg', '/Project1-3.jpg', '/Project1-4.jpg'],
        description: 'Built a sleek, responsive website for Paradise View, a beautiful villa complex in Sarnitsa, Bulgaria. Showcased stunning panoramic views and amenities with smooth animations and clear navigation. Focused on creating a seamless experience for visitors on any device, combining clean design with front-end best practices.',
        links: [
            { label: 'Live', url: 'https://paradiseview.bg/' },
            { label: 'GitHub', url: 'https://github.com/nikoletaogoryalkova/ParadiseView' },
        ],
    },
    2: {
        title: 'PROJECT 02',
        images: ['/Project2-1.jpg', '/Project2-2.jpg', '/Project2-3.jpg', '/Project2-4.jpg'],
        description: 'A collection of creative projects that bring ideas to life — from posters and menus for restaurants and events to website designs. Each piece is crafted to communicate a message, reflect a unique style, and connect with its intended audience.',
        links: [
            { label: 'Live', url: 'https://www.behance.net/nikoletaogoryalkova' },
        ],
    },
    3: {
        title: 'PROJECT 03',
        images: ['/Project3-1.png', '/Project3-2.png',],
        description: 'Tic-Tac-Toe is a classic two-player game where players take turns marking spaces in a 3×3 grid. The player who succeeds in placing three of their marks in a horizontal, vertical, or diagonal row wins the game. This project is a web-based implementation of Tic-Tac-Toe, allowing users to play against each other in real-time.',
        links: [{ label: 'Live', url: 'https://tic-tac-toe-project-uql6.onrender.com/' },
        { label: 'GitHub', url: 'https://github.com/nikoletaogoryalkova/TIC-TAC-TOE-Project' },],

    },
    4: {
        title: 'PROJECT 04',
        images: ['/Project4-1.png', '/Project4-2.png'],
        description: 'Grasy – Digital Marketing Agency Websiten This project is a modern, accessible, and responsive landing page for a fictional digital marketing agency.',
        links: [{ label: 'Live', url: 'https://task-grasy-digital-marketing-agency.onrender.com' },
        { label: 'GitHub', url: 'https://github.com/nikoletaogoryalkova/Task-Grasy-Digital-Marketing-Agency' },],


    },
    5: {
        title: 'PROJECT 05',
        images: ['/Project5.jpg'],
        description: 'Coming soon...',
        links: [],
    },
};


export default function ProjectDetails() {
    const { id } = useParams();
    const projectId = parseInt(id, 10);
    const project = projectInfo[projectId];
    const nextId = projectId + 1 <= Object.keys(projectInfo).length ? projectId + 1 : 1;
    const prevId = projectId - 1 >= 1 ? projectId - 1 : Object.keys(projectInfo).length;

    const [isOpen, setIsOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!project) {
        return (
            <>
                <p>Project not found.</p>
                <Link to="/">Back to home</Link>
            </>
        );
    }

    const handleClick = (index) => {
        setCurrentIndex(index);
        setIsOpen(true);
    };
    const handleClose = () => {
        setIsOpen(false);
    };

    // const handleNext = (e) => {
    //     e.stopPropagation();
    //     setCurrentIndex((currentIndex + 1) % project.images.length);
    // };
    // const handlePrev = (e) => {
    //     e.stopPropagation();
    //     setCurrentIndex((currentIndex - 1 + project.images.length) % project.images.length);
    // };

    return (
        <>
            <section className='projects-details'>
                <h1>{project.title}</h1>
                <p>{project.description}</p>
                <div className="project-images">
                    {project.images.map((img, index) => (
                        <img
                            key={index}
                            src={img}
                            alt={`${project.title} screenshot ${index + 1}`}
                            onClick={() => handleClick(index)}
                        />
                    ))}
                </div>
                <div className="project-links">
                    {project.links.map((link, idx) => (
                        <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer">
                            {link.label}
                        </a>
                    ))}
                </div>
                {isOpen && (
                    <div className="modal" onClick={handleClose}>
                        <span
                            className="close"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleClose();
                            }}
                        >
                            ✕
                        </span>
                        {/* <span className="prev" onClick={handlePrev}>
                            ❮
                        </span>
                        <span className="next" onClick={handleNext}>
                            ❯
                        </span> */}

                        <Swiper
                            modules={[Navigation, Pagination, Autoplay]}
                            spaceBetween={30}
                            centeredSlides={true}
                            autoplay={{ delay: 4500, disableOnInteraction: false }}
                            pagination={{ clickable: true }}
                            navigation={{}}

                            initialSlide={currentIndex}
                            onClick={(e) => e.stopPropagation()}
                            className="mySwiper"
                        >
                            {project.images.map((img, idx) => (
                                <SwiperSlide key={idx}>
                                    <img src={img} alt={`slide ${idx + 1}`} />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                )}

                <div className="project-nav">
                    <Link to={`/projects/${prevId}`}>
                        &#8592; Prev
                    </Link>
                    <Link to={`/projects/${nextId}`}>
                        Next  &#8594;
                    </Link>
                </div>
            </section>
        </>
    );
}