// // components/Project/ProjectCard.jsx
// import React from 'react';
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardContent,
// } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { MoreVertical, Dot } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const ProjectCard = ({ project }) => {
//   const navigate = useNavigate();

//   const handleNavigate = () => {
//     navigate(`/project/${project.id}`);
//   };

//   return (
//     <Card className="hover:shadow-md transition-shadow group">
//       <CardHeader className="pb-3">
//         <div className="flex justify-between items-start space-x-2">
//           <div className="flex flex-col space-y-1">
//             <div className="flex items-center gap-2">
//               <CardTitle
//                 onClick={handleNavigate}
//                 className="text-lg font-semibold line-clamp-1 hover:underline cursor-pointer"
//               >
//                 {project.title}
//               </CardTitle>
//               <Badge variant="secondary" className="flex items-center gap-1 text-xs capitalize">
//                 <Dot className="h-4 w-4 fill-muted text-muted-foreground" />
//                 {project.category}
//               </Badge>
//             </div>
//           </div>
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 className="h-8 w-8 p-0 text-muted-foreground "
//               >
//                 <MoreVertical className="h-4 w-4" />
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="w-40">
//               <DropdownMenuItem
//                 className="text-sm"
//               >
//                 Edit
//               </DropdownMenuItem>
//               <DropdownMenuItem
//                 className="text-sm text-destructive" 
//               >
//                 Delete
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </div>
//         <div className="text-xs text-muted-foreground">
//           <span>Updated {project.updatedAt}</span>
//         </div>
//       </CardHeader>

//       <CardContent>
//         <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
//           {project.description}
//         </p>
//         <div className="flex flex-wrap gap-2 mb-4">
//           {project.tags.map((tag) => (
//             <Badge key={tag} variant="outline" className="text-xs">
//               {tag}
//             </Badge>
//           ))}
//         </div>
//         <Button
//           size="sm"
//           className="w-full cursor-pointer"
//           onClick={(e) => {
//             e.stopPropagation();
//             handleNavigate();
//           }}
//         >
//           View Details
//         </Button>
//       </CardContent>
//     </Card>
//   );
// };

// export default ProjectCard;

// components/Project/ProjectCard.jsx
import React from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Dot } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch,useSelector } from 'react-redux';
import { useEffect } from 'react';
import { deleteProject } from '../../features/project/projectSlice';

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();
  const dispatch=useDispatch();

  const handleNavigate = () => {
    navigate(`/project/${project.id}`);
  };
  const handleDelete=()=>{
    dispatch(deleteProject(project.id));
    
  }

  return (
    <Card className="hover:shadow-md transition-shadow group">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start space-x-2">
          <div className="flex flex-col space-y-1">
            <div className="flex items-center gap-2">
              <CardTitle
                onClick={handleNavigate}
                className="text-lg font-semibold line-clamp-1 hover:underline cursor-pointer"
              >
                {project.name}
              </CardTitle>
              <Badge variant="secondary" className="flex items-center gap-1 text-xs capitalize">
                <Dot className="h-4 w-4 fill-muted text-muted-foreground" />
                {project.category}
              </Badge>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 text-muted-foreground"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuItem className="text-sm">
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem className="text-sm text-destructive" onClick={handleDelete}>
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="text-xs text-muted-foreground">
          Updated {project.updatedAt ? new Date(project.updatedAt).toLocaleDateString() : "recently"}
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {project.description}
        </p>
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs capitalize">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        <Button
          size="sm"
          className="w-full cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            handleNavigate();
          }}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
