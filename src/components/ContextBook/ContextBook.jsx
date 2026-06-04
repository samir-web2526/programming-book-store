import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { createContext, useEffect, useState } from 'react';
import auth from '../../../firebase.config';

// eslint-disable-next-line react-refresh/only-export-components
export const BookContext = createContext(null);
const ContextBook = ({children}) => {

  const [user,setUser]= useState(null);

    const [loading,setLoading]= useState(true);
    const [bookList,setBookList]=useState([]);

    useEffect(()=>{
      fetch('http://localhost:5000/book-list')
      .then(res=>res.json())
      .then(data=>setBookList(data))
    },[])

    

    const createUser =(email,password)=> {
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const signInUser =(email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }
    const signUpUser = ()=>{
        setLoading(true)
        return signOut(auth)
    }

    useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth,currentUser=>{
         console.log('observing auth provider',currentUser);
             setUser(currentUser);
             setLoading(false)
         })
         return()=>{
             unSubscribe()
         }
     },[])

    

     const authInfo = {user,loading,bookList,createUser,signInUser,signUpUser}
 
  return (
    <div>
      <BookContext.Provider value={authInfo}>
        {
          children
        }
      </BookContext.Provider>
     
    </div>
  );
};

export default ContextBook;