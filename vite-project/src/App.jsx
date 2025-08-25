import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const[post, setPost] = useState([])
  const [addPost, setAddPost] = useState({title:"",description:""})
  
  const [isupdate, setisUpdate] = useState(false)
  const [currentid, setCurrentId] = useState(null)

  useEffect(()=>{
    axios.get('http://localhost:3000/posts')
    .then((res) => setPost(res.data))
    .catch((err) => console.log("somthing went wrong"))
  },[])

  const addBtn =()=>{
    if(!addPost.title || !addPost.description){
      alert("plese fill")
    }
    axios.post('http://localhost:3000/posts', addPost)
    .then((res)=> {
      setPost([...post, res.data])
      setAddPost({title:"", description:""})
    })
    .catch((err)=>console.log("somethings went wrong"))
  }

  const deletePost =(id)=>{
    axios.delete(`http://localhost:3000/posts/${id}`)
    .then(()=>{
      setPost(post.filter((post) => post.id !== id))
    })
    .catch((err) =>console.log("something went wrong"))
    console.log(id)
  }

  const updatePost = ()=>{
    axios.put(`http://localhost:3000/posts/${currentid}`, addPost)
    .then((res) => {
      setPost(post.map((post) => (post.id === currentid ? res.data:post)))
      setAddPost({title:"",description:""})
      setisUpdate(false)
      setCurrentId(null)
    })
    .catch((err) => console.log("somthing went wrong"))
  }

  const handleBtn =()=>{
    if(isupdate){
      updatePost()
    }
    else{
      addBtn()
    }
  }

  const handleUpdate = (post)=>{
    setAddPost({title:post.title, description:post.description})
    setisUpdate(true)
    setCurrentId(post.id)
  }
  return (
    <>
    <nav className='navbar navbar-expand-lg navbar-light bg-primary px-5'>
      <a href='#' className='navbar-brand'>
        <h2 className='text-white'>CRUD Post Manager</h2>
      </a>
    </nav>

    <div className='container mt-5'>
      <div className='mb-3'>
        <input 
        type="text"
        className='form-control mb-2'
        placeholder='Title'
        value={addPost.title}
        onChange={(e) => setAddPost({...addPost, title:e.target.value})}
        />

        <input 
        type="text"
        className='form-control mb-2'
        placeholder='Description'
        value={addPost.description}
        onChange={(e)=> setAddPost({...addPost, description: e.target.value})}
        />

        
        <button className='btn btn-success' onClick={handleBtn}>
          {isupdate ? "Update": "Add Post"}
        </button>
      </div>
      
      <ul className='list-group'>
        {post.map((post) =>(
          <li key={post.id} className='list-group-item'>
          <h2>{post.title}</h2>
          <p>{post.description}</p>

          <div className='d-flex gap-3'>
            <button className='btn btn-danger' 
            onClick={()=>deletePost(post.id)}
            >Delete</button>
            <button className='btn btn-warning' 
            onClick={()=>handleUpdate(post)}
            >Update</button>
          </div>
        </li>
      ))}
        
      </ul>
    </div>
    </>
  )
}

export default App
