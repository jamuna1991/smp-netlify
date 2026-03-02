import React, { useContext, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import DataContext from './context/DataContext';

const EditPost = () => {
    const {posts,handleEdit,editTitle,setEditTitle,editBody,setEditBody}=useContext(DataContext);
    const {id}=useParams();
    const post=posts.find(post=>(post.id).toString()===id);
    useEffect(()=>{
        if(post){
            setEditTitle(post.title);
            setEditBody(post.body);
        }
    },[post,setEditTitle,setEditBody])
  return (
    <main className='NewPost'>
        {
            editTitle &&
            <>
                <h2>Edit post</h2>
                <form className='newPostForm' onSubmit={(e)=>e.preventDefault()}>
                    <label htmlFor="postTitle">Title:</label>
                    <input 
                    type="text"
                    id='postTitle'
                    required
                    value={editTitle}
                    onChange={(e)=>setEditTitle(e.target.value)}
                    />
                    <textarea 
                    id="postBody"
                    required
                    value={editBody}
                    onChange={(e)=>setEditBody(e.target.value)}
                    />
                    <button type='submit' onClick={()=>handleEdit(post.id)}>Submit</button>
                </form>
            </>
        }
        {
            ! editTitle && 
            <>
                <h2>Post not found</h2>
                <p>Well,that's dissappointing</p>
                <p><Link to='/'>Visit our homepage</Link></p>
            </>
        }
    </main>
  )
}

export default EditPost