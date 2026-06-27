import React from 'react';
import './Blog.css';
import Nav2 from './Nav2';


const BlogHeader = () => {
    return (
        
        <header className="blog-header">
            <h1>Insights from Business Leaders</h1>
            <p>Discover what some of the most influential business leaders have to say about different aspects of the business world.</p>
        </header>
    );
};

const FeaturedPost = () => {
    return (
        <section className="featured-post">
            <div className="featured-image">
                <img src="elon.jpg" alt="Featured Leader" />
            </div>
            <div className="featured-content">
                <h2>Elon Musk on Innovation</h2>
                <p>
                    Elon Musk, CEO of Tesla and SpaceX, is known for his relentless push for innovation. In a recent interview, he said, 
                    "The path to the future is through innovation. It’s about taking risks and pushing boundaries. If you're not failing, you're not innovating."
                </p>
            </div>
        </section>
    );
};

const BlogCard = ({ image, title, description }) => {
    return (
        <article className="blog-card">
            <img src={image} alt={title} />
            <h3>{title}</h3>
            <p>{description}</p>
        </article>
    );
};

const BlogPostsGrid = () => {
    const posts = [
        {
            image: 'Warren Buffet.jpg',
            title: 'Warren Buffet on Long-Term Investment',
            description: 'Warren Buffet, the "Oracle of Omaha", emphasizes the importance of patience in investing: "The stock market is designed to transfer money from the Active to the Patient."'
        },
        {
            image: 'Sheryl.jpg',
            title: 'Sheryl Sandberg on Leadership',
            description: 'Sheryl Sandberg, COO of Facebook, believes in the power of leadership, saying, "Leadership is about making others better as a result of your presence and making sure that impact lasts in your absence."'
        },
        {
            image: 'Bill Gates.jpg',
            title: 'Bill Gates on Philanthropy in Business',
            description: 'Bill Gates, founder of Microsoft, stresses the importance of giving back: "Philanthropy should be voluntary and based on the personal values of business leaders."'
        }
    ];

    return (
        <section className="blog-posts">
            <div className="container">
                {posts.map((post, index) => (
                    <BlogCard
                        key={index}
                        image={post.image}
                        title={post.title}
                        description={post.description}
                    />
                ))}
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="footer">
            <p>&copy; 2024 Business Insights Blog. All Rights Reserved. | <a href="#">Privacy Policy</a></p>
        </footer>
    );
};

const Blog = () => {
    return (
       <>
       <Nav2></Nav2>
        <div>
            <BlogHeader />
            <FeaturedPost />
            <BlogPostsGrid />
            <Footer />
        </div>
        </>
    );
};

export default Blog;