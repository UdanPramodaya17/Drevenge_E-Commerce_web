import { useState } from "react";
import HomePage from "./pagers/HomePage";
import LoginPage from "./pagers/LoginPage";
import AdminHomePage from "./pagers/AdminHomePage";
import { BrowserRouter,Route,Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { GoogleOAuthProvider } from "@react-oauth/google";
import SignUpPage from "./pagers/SignUpPage";


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
     <BrowserRouter>
     <Toaster position="top-right"/>
     <GoogleOAuthProvider clientId="236313337164-nl06a4de2311gad7grmlg2f085n879fd.apps.googleusercontent.com" >
        <Routes path= "/*">

           <Route path="/*" element ={<HomePage/>} />
           <Route path="/login" element = {<LoginPage/>} />
           <Route path="/admin/*" element={<AdminHomePage />} />
           <Route path="/signup" element={<SignUpPage />} />
           <Route path="/*" element = {<HomePage/>} />
        </Routes>
        </GoogleOAuthProvider>
     </BrowserRouter>
      
    </>
  );
}

export default App;





