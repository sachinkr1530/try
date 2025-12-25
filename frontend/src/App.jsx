import React, { useContext } from 'react'
import {BrowserRouter, Routes,Route, Navigate } from 'react-router-dom'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import Customize from './pages/Customize'
import Home from './pages/Home'
import { userDataContext } from './context/UserContext'
import Customize2 from './pages/Customize2'

function App() {
  const {userData,setUserData}=useContext(userDataContext);
  return (
   <Routes>
    <Route path="/" element={(userData?.assistantImage &&
    userData?.assistantName)? <Home/> :<Navigate to ={"/customize"}/>}/>
    <Route path="/signup" element={!userData?<SignUp/>:<Navigate to={"/"}/>}/>
    <Route path="/signin" element={!userData? <SignIn/>: <Navigate to={"/"}/>}/>
    {/* Customize */}
    
    {/* <Route path ='/customize' element ={userData? <Customize/>:<Navigate to ={'/signin'}/> }/> */}

    <Route path="/customize" element={<Customize />}/>
    <Route path="/customize2" element={<Customize2 />}/>
    
   </Routes>
  )
}

export default App


















// import React, { useContext } from 'react'
// import { Routes, Route, Navigate } from 'react-router-dom'
// import SignUp from './pages/signUp'
// import SignIn from './pages/SignIn'
// import Customize from './pages/Customize'
// import Home from './pages/Home'
// import { userDataContext } from './context/userContext'

// function App() {
//   const { userData } = useContext(userDataContext);

//   return (
//     <Routes>

//       {/* Home route */}
//       <Route
//         path="/"
//         element={
//           userData?.assistantImage && userData?.assistantName
//             ? <Home />
//             : <Navigate to="/customize" />
//         }
//       />

//       {/* Sign Up */}
//       <Route
//         path="/signup"
//         element={!userData ? <SignUp /> : <Navigate to="/" />}
//       />

//       {/* Sign In */}
//       <Route
//         path="/signin"
//         element={!userData ? <SignIn /> : <Navigate to="/" />}
//       />

//       {/* Customize */}
//       <Route
//         path="/customize"
//         element={<Customize />}   // ← ❗ NO REDIRECT HERE
//       />

//     </Routes>
//   );
// }

// export default App;
