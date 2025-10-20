import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import {  useEffect, useState } from "react";
import { auth } from "../firebase/firebase.config";
import { AuthContext } from "../AuthContext";




 

 const googleProvider =new GoogleAuthProvider()

const AuthProvider = ({children}) => {


    const [user,setUser]=useState(null);
    console.log('from user',user);
 const [loding,setLoding]= useState(true);

    const creatUser = (email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password)
    }
    const loginUser= (email,password)=>{
        return signInWithEmailAndPassword(auth,email,password)
    }

    // login google
    const googleLogIn = ()=>{
        return signInWithPopup(auth,googleProvider)
    }
    const logOut =()=>{
        return signOut(auth)
    }
    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser)
            setLoding(false)
            console.log('from current user',currentUser);

        })
        return ()=>{unsubscribe()}
        
    },[])
    const updateUser= (updatedData)=>{
        return updateProfile(auth.currentUser,updatedData)
    }

    const authInfo={
        creatUser,
        loginUser,
        logOut,
        user,
        loding,
        setUser,
        updateUser,
        googleLogIn

    }

    
    return (
        <div>
            <AuthContext value={authInfo}>{children}</AuthContext>
        </div>
    )
};

export default AuthProvider;