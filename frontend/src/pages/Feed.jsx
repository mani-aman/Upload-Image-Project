import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Feed = () => {
  const [posts, setPosts] = useState([
    {
      _id: '1',
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1000&auto=format&fit=crop&q=60",
      caption: "Beautiful scenery",
    },
    
  ]);

  useEffect(() =>{
    axios.get('http://localhost:5000/posts')
    .then((res) => {
      setPosts(res.data.posts);
    })
  },[]);

  return (
    <section className="feed-section">
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <h1>No posts available</h1>
      )}
    </section>
  );
};

export default Feed;