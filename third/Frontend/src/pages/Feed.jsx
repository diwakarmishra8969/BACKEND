import React, {useState, useEffect} from 'react'
import axios from "axios"

const Feed = () => {

    const [posts, setPosts] = useState([{
        _id: '1',
        image: 'https://plus.unsplash.com/premium_photo-1727456263936-3b6f03ce506d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMXx8fGVufDB8fHx8fA%3D%3D',
        caption: 'Beautiful sunset!',
    }])


    useEffect(() => {

        axios.get("http://localhost:3000/posts")
        .then((res) =>{
            
            setPosts(res.data.posts)
        })

    },[])


  return (
    <section className='feed-section'>
      
        {
            posts.length > 0 ? (
                posts.map((post) => (
                    <div key={post._id} className='post-card'>
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <p>No posts available.</p>
            )
        }

    </section>
  )
}

export default Feed
