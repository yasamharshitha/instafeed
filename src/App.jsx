import Post from './components/Post.jsx';
import image1 from './images/image1.jpg'
import image2 from './images/image2.jpg'
import image3 from './images/image3.jpg'
import image4 from './images/image4.jpg'


import './App.css'
 
const App = () => {

return (
    <>
      <div className = "posts">
         <h1>Mini Image Feed</h1>
         <Post image={image1} name="Food" />
         <Post image={image2} name="Flower" />
         <Post image={image3} name="Anime" />
         <Post image={image4} name="Dog" />
      </div>

    </>
  )



}




export default App
