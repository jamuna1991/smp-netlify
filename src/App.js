import './App.css';
import { data, Route, Routes, useNavigate } from 'react-router-dom';
import Header from './Header';
import Nav from './Nav';
import Home from './Home';
import NewPost from './NewPost';
import PostPage from './PostPage';
import About from './About';
import Missing from './Missing';
import Footer from './Footer';
import EditPost from './EditPost';
import  { DataProvider } from './context/DataContext';

function App() {
  
  return (
    <div className="App">
      <DataProvider>
      <Header 
      title="Social Media"
      
      />
      <Nav/>
       <Home />
      <NewPost />
      {/* <PostPage/> */}
      {/* <About/>
      <Missing/>  */}
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='post'>
          <Route index  element={<NewPost/>}/>
          <Route path=':id' element={<PostPage />}/>
        </Route>
        <Route path='/edit/:id' element={<EditPost />}>

        </Route>
        <Route path='about' element={<About/>}></Route>
        <Route path='*' element={<Missing/>}></Route>

      </Routes>

      <Footer/>
            </DataProvider>
     
    </div>
  );
}

export default App;
