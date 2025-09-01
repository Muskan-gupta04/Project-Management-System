import React from 'react';
import { Button } from "@/components/ui/button";
import { User, Plus, Sparkles, Rocket } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import CreateProjectForm from '../Project/CreateProjectForm';
import { Link } from 'react-router-dom';
import { useDispatch,useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../features/auth/authSlice'
const Navbar = () => {
    const dispatch = useDispatch();
const navigate = useNavigate();
const { user, token, loading } = useSelector((state) => state.auth);


const handleLogout = () => {
  dispatch(logout()); 
  navigate('/'); 
};

  return (
    <div className="sticky top-0 z-50 shadow-lg bg-gradient-to-r from-blue-500 to-violet-600 text-white border-b border-white/10">
      <div className="flex items-center justify-between  mx-auto px-6 py-3">
        {/* Left: Logo + New Project + Upgrade */}
        <div className="flex items-center gap-6">
          <p className="text-lg font-bold tracking-tight cursor-pointer hover:opacity-90 transition-opacity text-white">
          <Link to ='/'>Projex</Link>  
          </p>

          <div className="hidden md:flex items-center gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  variant="ghost"
                  className="text-white hover:bg-white/10 flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Project</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle className="text-2xl">Create new project</DialogTitle>
                </DialogHeader>
                <CreateProjectForm />
              </DialogContent>
            </Dialog>

            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white hover:bg-white/10 flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <Link to='/upgrade'>Upgrade</Link>
            </Button>
          </div>
        </div>

        {/* Right: User Avatar/Dropdown */}
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full border border-white/30 hover:bg-white/10"
              >
                <User className="w-5 h-5 text-white" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              className="w-56 bg-background" 
              align="end"
            >
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">John Doe</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    john@example.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem className="cursor-pointer hover:bg-accent">
                Profile
              </DropdownMenuItem>
            
              <DropdownMenuSeparator className="bg-border/50" />
              <DropdownMenuItem className="cursor-pointer text-destructive hover:bg-destructive/10" onClick={handleLogout}>
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};

export default Navbar;