import React from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreatePost = () =>{
  
  const navigate = useNavigate();

    const handleSubmit = (e) => {
      e.preventDefault(); //jab bhi form submit hoga to page reload nhi hoga

      const formData = new FormData(e.target); //form data ko extract karna ka liya

      axios.post('http://localhost:5000/create-post', formData)
      .then((res) => {
        // alert("post created succesfully");
        // e.target.reset();
        navigate('/feed');
      })
      .catch((err) =>{
        console.log(err);
        alert("Error creating post");
      })

    }

    return (
    <section className='create-post-section'>
      <h1>Create Post</h1>

      <form onSubmit = {handleSubmit}>
        <input type = 'file' name = 'image' accept= 'image/*'/>
        <input type = 'text' name = 'caption' placeholder= 'Enter caption' required/>
        <button type = 'submit'> Submit</button>
      </form>
    </section>
  )
}

export default CreatePost;