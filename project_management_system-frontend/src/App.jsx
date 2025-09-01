import { Button } from "@/components/ui/button"
import Home from "./pages/Home/Home"
import Navbar from "./pages/Navbar/Navbar"
import LandingPage from "./pages/LandingPage/LandingPage"
import ProjectList from "./pages/ProjectList/ProjectList"
import { Route,Routes ,BrowserRouter} from "react-router-dom"
import ProjectDetails from "./pages/ProjectDetails/ProjectDetails"
import IssueDetails from "./pages/IssueDetails/IssueDetails"
import Subscription from "./pages/Subsciption/Subscription"
import { useDispatch,useSelector } from "react-redux"
import { useEffect } from "react"
import  Auth  from "./pages/Auth/Auth"
import { getUser } from "./features/auth/authSlice"
import { fetchProjects } from "./features/project/projectSlice"
import AcceptInvitationPage from "./pages/Project/AcceptInvitation"

function App() {

   const dispatch = useDispatch();
  const { user, token} = useSelector((state) => state.auth);
  const { projects } = useSelector((state) => state.project);
  const isAuthenticated = !!token;

  // Fetch user profile if token exists 
   useEffect(() => {
    if (token) {
      dispatch(getUser());
      dispatch(fetchProjects());
    }
  }, [token, dispatch]);


  return (
    <>
     {!isAuthenticated ? (
        <Auth />
      ) :(
   
   <div>
     <Navbar/>
        <Routes>
            <Route path='/' element={<Home/>} />   
              <Route path='/project/:id' element={<ProjectDetails/>} /> 
              <Route path="/project/:projectId/issues/:issueId" element={<IssueDetails/> } />
              <Route path="/upgrade" element={<Subscription/>} />
              <Route path="/accept_invitation" element={<AcceptInvitationPage/> } />
          </Routes>
   </div>
     
      )}
    </>
  )
}

export default App
