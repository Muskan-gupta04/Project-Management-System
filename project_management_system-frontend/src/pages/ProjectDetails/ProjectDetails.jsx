import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import ProjectHeader from "./ProjectHeader";
import ProjectStatusCard from "./ProjectStatusCard";
import IssuesTab from "./IssuesTab";
import TeamTab from "./TeamTab";
import ProjectOwnerCard from "./ProjectOwnerCard";
import QuickActionsCard from "./QuickActionsCard";
import ChatTab from "./ChatTab";

import { getProjectById } from "../../features/project/projectSlice";
import { createIssue, fetchIssuesByProjectId } from "../../features/issue/issueSlice";

const ProjectDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentProject } = useSelector((state) => state.project);
  const { user} = useSelector((state) => state.auth);
  useEffect(() => {
    
      dispatch(getProjectById(id));
      dispatch(fetchIssuesByProjectId(id));
   
  }, [dispatch, id]);



  // Utility functions
 const calculateProjectStatus = (issues) => {
  if (!issues || issues.length === 0) return "Not Started";
  
  const allDone = issues.every(issue => issue.status === "Done");
  if (allDone) return "Completed";
  
  const anyInProgress = issues.some(issue => issue.status === "In Progress");
  if (anyInProgress) return "In Progress";
  
  const anyNotStarted = issues.some(issue => issue.status === "Not Started");
  if (anyNotStarted) return "Not Started";

  return "In Progress";
};

const calculateProjectProgress = (issues) => {
  if (!issues || issues.length === 0) return 0;
  
  const completed = issues.filter(issue => issue.status === "Done" ).length;
  
  return Math.round((completed / issues.length) * 100);
};

  const getProjectStartDate = (issues) => {
    if (!issues || issues.length === 0) return new Date().toISOString().split("T")[0];
    const dates = issues.map((issue) => new Date(issue.dueDate));
    return new Date(Math.min(...dates)).toISOString().split("T")[0];
  };

  const getProjectEndDate = (issues) => {
    if (!issues || issues.length === 0) return new Date().toISOString().split("T")[0];
    const dates = issues.map((issue) => new Date(issue.dueDate));
    return new Date(Math.max(...dates)).toISOString().split("T")[0];
  };
if (!currentProject || !currentProject.issues) {
  return <div className="p-6 text-center text-muted-foreground">Loading project details...</div>;
}

  const projectData = {
    ...currentProject,
    status: calculateProjectStatus(currentProject.issues),
    progress: calculateProjectProgress(currentProject.issues),
    startDate: getProjectStartDate(currentProject.issues),
    endDate: getProjectEndDate(currentProject.issues)
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">
      {/* Main Content */}
      <div className="lg:col-span-3 space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold">{currentProject.name}</h1>
            <p className="text-muted-foreground mt-2">{currentProject.description}</p>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Category:</span>
                <span className="font-medium">{currentProject.category}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Tags:</span>
                <div className="flex flex-wrap gap-2">
                  {currentProject.tags?.map((tag) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
            {user.id === currentProject.owner.id && (
  <div className="flex gap-2">
    <Button variant="outline">Edit Project</Button>
    <Button>Share</Button>
  </div>
)}

        
        </div>

        <ProjectStatusCard
          status={projectData.status}
          progress={projectData.progress}
          startDate={projectData.startDate}
          endDate={projectData.endDate}
        />

        <Tabs defaultValue="issues">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="issues">Issues</TabsTrigger>
            <TabsTrigger value="chat">Chat</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
          </TabsList>

          <TabsContent value="issues">
            <IssuesTab/>
          </TabsContent>

          <TabsContent value="chat">
            <ChatTab  />
          </TabsContent>

          <TabsContent value="team">
            <TeamTab/>
          </TabsContent>
        </Tabs>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <ProjectOwnerCard owner={projectData.owner} />
        <QuickActionsCard
        />
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
