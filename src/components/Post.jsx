
import React, { useState } from 'react'

const Post = (props) => {

  const [likes, setLikes] = useState(0)

  const handleLikes = () => {
    setLikes(likes + 1)
    console.log(likes + 1)
  }

  return (
    <div className="post">

      <p>{props.name}</p>

      <img src={props.image} alt="Post" width="400" height="300" />

      <button onClick={handleLikes}>
        ❤️ Likes {likes}
      </button>

    </div>
  )
}

export default Post
