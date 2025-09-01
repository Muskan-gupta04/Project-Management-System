
// import { useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Button } from "@/components/ui/button";
// import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
// import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
// import { Badge } from "@/components/ui/badge";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Plus, MoreVertical, Trash2 } from "lucide-react";
// import {
//   Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription
// } from "@/components/ui/dialog";
// import {
//   DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { useParams } from "react-router-dom";
// import { CreateIssueForm } from "./CreateIssueForm";
// import {
//   createIssue,
//   fetchIssuesByProjectId,
//   deleteIssue,
// } from "../../features/issue/issueSlice";

// const IssuesTab = ( ) => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const {id}=useParams();

//   const { issuesByProject, loading } = useSelector((state) => state.issue);
//   const { currentProject } = useSelector((state) => state.project);
//    const { user } = useSelector((state) => state.auth);

//   const isOwner = currentProject?.owner?.id === user?.id;

//   const [isCreateIssueOpen, setIsCreateIssueOpen] = useState(false);
//   const [isEditOpen, setIsEditOpen] = useState(false);
//   const [editingIssue, setEditingIssue] = useState(null);

//   useEffect(() => {
   
//       dispatch(fetchIssuesByProjectId(id));
    
//   }, [id, dispatch]);



//   const handleDeleteIssue = (issueId) => {
//     dispatch(deleteIssue(issueId));
//   };

//   const handleRowClick = (issueId) => {
//     navigate(`/project/${id}/issues/${issueId}`);
//   };

//   const issues = issuesByProject[id] || [];

//   return (
//     <Card>
//       <CardHeader>
//         <div className="flex justify-between items-center">
//           <CardTitle>Issues</CardTitle>
//           <Dialog open={isCreateIssueOpen} onOpenChange={setIsCreateIssueOpen}>
//             <DialogTrigger asChild>
//               <Button size="sm" className="gap-1">
//                 <Plus className="h-4 w-4" />
//                 New Issue
//               </Button>
//             </DialogTrigger>
//             <DialogContent className="sm:max-w-[600px]">
//               <DialogHeader>
//                 <DialogTitle>Create New Issue</DialogTitle>
//                 <DialogDescription>Fill in the details for the new issue.</DialogDescription>
//               </DialogHeader>
//               <CreateIssueForm  />
//             </DialogContent>
//           </Dialog>
//         </div>
//       </CardHeader>

//       <CardContent>
//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead>Title</TableHead>
//               <TableHead>Status</TableHead>
//               <TableHead>Assignee</TableHead>
//              {isOwner && <TableHead className="text-right">Actions</TableHead>}

//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {issues.map((issue) => (
//               <TableRow
//                 key={issue.id}
//                 className="cursor-pointer hover:bg-muted/50"
//                 onClick={() => handleRowClick(issue.id)}
//               >
//                 <TableCell className="font-medium">{issue.title}</TableCell>
//                 <TableCell>
//                   <Badge variant={
//                     issue.status === "Done"
//                       ? "success"
//                       : issue.status === "In Progress"
//                         ? "default"
//                         : "outline"
//                   }>
//                     {issue.status}
//                   </Badge>
//                 </TableCell>
//                 <TableCell>
//                   {issue.assignee ? (
//                     <div className="flex items-center gap-2">
//                       <Avatar className="h-6 w-6">
//                         <AvatarFallback>
//                           {issue.assignee.fullName
//                             ?.split(" ")
//                             .map((n) => n[0])
//                             .join("")}
//                         </AvatarFallback>
//                       </Avatar>
//                       <span>{issue.assignee.fullName}</span>
//                     </div>
//                   ) : (
//                     <span>Unassigned</span>
//                   )}
//                 </TableCell>
//                     {isOwner && (
//                 <TableCell className="text-right">
//                   <DropdownMenu>
//                     <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
//                       <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground">
//                         <MoreVertical className="h-4 w-4" />
//                       </Button>
//                     </DropdownMenuTrigger>
//                     <DropdownMenuContent align="end" className="w-40">
//                       <DropdownMenuItem
//                         className="text-sm"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setEditingIssue(issue);
//                           setIsEditOpen(true);
//                         }}
//                       >
//                         Edit
//                       </DropdownMenuItem>
//                       <DropdownMenuItem
//                         className="text-sm text-red-600"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           handleDeleteIssue(issue.id);
//                         }}
//                       >
//                         <Trash2 className="w-4 h-4 mr-2" />
//                         Delete
//                       </DropdownMenuItem>
//                     </DropdownMenuContent>
//                   </DropdownMenu>
//                 </TableCell>)}
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </CardContent>

//       {/* Edit Issue Dialog */}
//       <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
//         <DialogContent className="sm:max-w-[600px]">
//           <DialogHeader>
//             <DialogTitle>Edit Issue</DialogTitle>
//             <DialogDescription>Update the issue and save changes.</DialogDescription>
//           </DialogHeader>
//           {editingIssue && (
//             <CreateIssueForm />
//           )}
//         </DialogContent>
//       </Dialog>
//     </Card>
//   );
// };

// export default IssuesTab;
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus, MoreVertical, Trash2 } from "lucide-react";
import {
  Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useParams } from "react-router-dom";
import { CreateIssueForm } from "./CreateIssueForm";
import {
  createIssue,
  fetchIssuesByProjectId,
  deleteIssue,
} from "../../features/issue/issueSlice";

const IssuesTab = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const { issuesByProject, loading } = useSelector((state) => state.issue);
  const { currentProject } = useSelector((state) => state.project);
  const { user } = useSelector((state) => state.auth);

  const isOwner = currentProject?.owner?.id === user?.id;

  const [isCreateIssueOpen, setIsCreateIssueOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingIssue, setEditingIssue] = useState(null);

  useEffect(() => {
    dispatch(fetchIssuesByProjectId(id));
  }, [id, dispatch]);

  const handleDeleteIssue = (issueId) => {
    dispatch(deleteIssue(issueId));
  };

  const handleRowClick = (issueId) => {
    navigate(`/project/${id}/issues/${issueId}`);
  };

  const issues = issuesByProject[id] || [];

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Issues</CardTitle>
          {isOwner && (
            <Dialog open={isCreateIssueOpen} onOpenChange={setIsCreateIssueOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-1">
                  <Plus className="h-4 w-4" />
                  New Issue
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Create New Issue</DialogTitle>
                  <DialogDescription>Fill in the details for the new issue.</DialogDescription>
                </DialogHeader>
                <CreateIssueForm />
              </DialogContent>
            </Dialog>
          )}
        </div>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Assignee</TableHead>
              {isOwner && <TableHead className="text-right">Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {issues.map((issue) => (
              <TableRow
                key={issue.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => handleRowClick(issue.id)}
              >
                <TableCell className="font-medium">{issue.title}</TableCell>
                <TableCell>
                  <Badge variant={
                    issue.status === "Done"
                      ? "success"
                      : issue.status === "In Progress"
                        ? "default"
                        : "outline"
                  }>
                    {issue.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {issue.assignee ? (
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback>
                          {issue.assignee.fullName
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span>{issue.assignee.fullName}</span>
                    </div>
                  ) : (
                    <span>Unassigned</span>
                  )}
                </TableCell>
                {isOwner && (
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40">
                        <DropdownMenuItem
                          className="text-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingIssue(issue);
                            setIsEditOpen(true);
                          }}
                        >
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-sm text-red-600"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteIssue(issue.id);
                          }}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>

      {/* Edit Issue Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Issue</DialogTitle>
            <DialogDescription>Update the issue and save changes.</DialogDescription>
          </DialogHeader>
          {editingIssue && (
            <CreateIssueForm />
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default IssuesTab;