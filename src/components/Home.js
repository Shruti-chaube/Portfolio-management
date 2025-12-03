import React from 'react';
import '../styles/Home.css';

const Home = () => {
  const blogs = [
    {
      id: 1,
      date: 'Apr 14, 2024',
      title: 'CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund',
      excerpt: 'We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to further increase the duration of the Gilt funds we hold. Read more...',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      date: 'Apr 05, 2024',
      title: 'Craftsman Automation: Poised for Growth Amid Temporary Headwinds',
      excerpt: 'Unlock this post by trail. Craftsman Automation excels in making precise parts for cars and machines. Amidst temporary headwinds, looks resilient with a focus on growth and innovation...',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop'
    },
    {
      id: 3,
      date: 'Apr 05, 2024',
      title: 'The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review',
      excerpt: 'FY24 saw a 42% gain in our Capitalmind Focused portfolio, gently outperforming the Nifty\'s 29%. It\'s been a bit of a rollercoaster, especially those last few months, but hey, 6.4 of those...',
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=250&fit=crop'
    },
    {
      id: 4,
      date: 'Mar 29, 2024',
      title: 'Poonawalla Fincorp: One right step at a time',
      excerpt: 'There are some working patterns in investing that has been repeating. One such pattern is: Is when a big company buys a struggling company, fixes old problems, and brings new growth...',
      image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&h=250&fit=crop'
    },
    {
      id: 5,
      date: 'Mar 18, 2024',
      title: 'CM Focused: Reducing our allocation to smallcaps & increasing cash',
      excerpt: 'In the last few days, we have seen increased volatility in the mid and small cap space. The last few months has seen persistent rally especially in the small cap space...',
      image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=250&fit=crop'
    },
    {
      id: 6,
      date: 'Apr 27, 2024',
      title: 'A Small CAD for India, Yet Again',
      excerpt: 'Yet again, India\'s Current Account deficit is a mere 10 bn in the quarter (Dec 2023), less than levels more than a decade back. Why not of it? It\'s not a really a current account import...',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
    }
  ];

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Get started</h1>
        <p>Read our getting started guide to get the most out of your Capitalmind subscription.</p>
      </div>

      <div className="community-section">
        <h2>Community</h2>
        <p>Join the conversation of our exclusive community on Slack for Capitalmind Premium subscribers!</p>
      </div>

      <div className="website-section">
        <h2>Visit website</h2>
        <p>Keep up with our latest content on our website.</p>
      </div>

      <div className="blog-section">
        <h2>Latest Posts</h2>
        <div className="blog-grid">
          {blogs.map(blog => (
            <div key={blog.id} className="blog-card">
              <div className="blog-image">
                <img src={blog.image} alt={blog.title} />
              </div>
              <div className="blog-content">
                <p className="blog-date">{blog.date}</p>
                <h3 className="blog-title">{blog.title}</h3>
                <p className="blog-excerpt">{blog.excerpt}</p>
                <button className="read-more">Read full post</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

