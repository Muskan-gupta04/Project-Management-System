import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageSquare, ChevronLeft, Pencil, X } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useDispatch, useSelector } from "react-redux";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import CommentSection from "./CommentSection";
import { fetchIssueById, updateIssueStatus, assignUserToIssue } from "../../features/issue/issueSlice";
import { getProjectById } from "../../features/project/projectSlice";
import { fetchCommentsByIssueId } from "../../features/comment/commentSlice";

// Date formatter
const formatDate = (dateString) => {
  if (!dateString) return "No date";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const IssueDetails = () => {
  const { projectId, issueId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { currentIssue, loading } = useSelector((state) => state.issue);
  const { currentProject } = useSelector((state) => state.project);
const { commentsByIssue } = useSelector((state) => state.comment);

  const [isEditingStatus, setIsEditingStatus] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [isEditingAssignee, setIsEditingAssignee] = useState(false);
  const [selectedAssignee, setSelectedAssignee] = useState("unassigned");

  useEffect(() => {
    dispatch(fetchIssueById(issueId));
    dispatch(getProjectById(projectId));
    dispatch(fetchCommentsByIssueId(issueId));
  }, [dispatch, projectId, issueId]);

  useEffect(() => {
    if (currentIssue) {
      setSelectedStatus(currentIssue.status);
      setSelectedAssignee(currentIssue.assignee?.id?.toString() || "unassigned");
    }
  }, [currentIssue]);


const handleStatusUpdate = () => {
  dispatch(updateIssueStatus({
    issueId: currentIssue.id,
    status: selectedStatus
  })).then(() => {
    // Refresh the issue data after status update
    dispatch(fetchIssueById(issueId));
    setIsEditingStatus(false);
  });
};

const handleAssigneeUpdate = () => {
  const action = selectedAssignee === "unassigned" 
    ? dispatch(assignUserToIssue({
        issueId: currentIssue.id,
        userId: null
      }))
    : dispatch(assignUserToIssue({
        issueId: currentIssue.id,
        userId: selectedAssignee
      }));
  
  action.then(() => {
    dispatch(fetchIssueById(issueId));
    setIsEditingAssignee(false);
  });
};

  const handleUnassign = () => {
    dispatch(assignUserToIssue({
      issueId: currentIssue.id,
      userId: null
    }));
    setSelectedAssignee("unassigned");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p>Loading issue...</p>
      </div>
    );
  }

  if (!currentIssue || !currentProject) {
    return (
      <div className="flex items-center justify-center h-64">
        <p>Issue not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 m-3 p-3 ">
      <Button
        variant="ghost"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2"
      >
        <ChevronLeft className="h-4 w-4" />
        Back to issues
      </Button>

      <Card className="">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{currentIssue.title}</CardTitle>
          </div>
        </CardHeader>

        <CardContent>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Label className="w-24 mt-2">Description :</Label>
              <p className="text-sm text-muted-foreground mt-2">
                {currentIssue.description || "No description provided"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Status - Editable field */}
              <div className="flex items-center gap-4">
                <Label className="w-24">Status :</Label>
                {isEditingStatus ? (
                  <div className="flex items-center gap-2">
                    <Select
                      value={selectedStatus}
                      onValueChange={(value) => setSelectedStatus(value)}
                    >
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Todo">Todo</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Done">Done</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button size="sm" onClick={handleStatusUpdate}>
                      Update
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setIsEditingStatus(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        currentIssue.status === "Done"
                          ? "success"
                          : currentIssue.status === "In Progress"
                          ? "default"
                          : "outline"
                      }
                    >
                      {currentIssue.status}
                    </Badge>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setIsEditingStatus(true)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>

              {/* Priority - Non-editable */}
              <div className="flex items-center gap-4">
                <Label className="w-24">Priority :</Label>
                <Badge
                  variant={
                    currentIssue.priority === "High"
                      ? "destructive"
                      : currentIssue.priority === "Medium"
                      ? "warning"
                      : "outline"
                  }
                >
                  {currentIssue.priority}
                </Badge>
              </div>

              {/* Due Date - Non-editable */}
              <div className="flex items-center gap-4">
                <Label className="w-24">Due Date :</Label>
                <span className="text-sm">
                  {currentIssue.dueDate ? formatDate(currentIssue.dueDate) : "No due date"}
                </span>
              </div>

              {/* Assignee -editable */}
              <div className="flex items-center gap-4">
                <Label className="w-24">Assignee :</Label>
                {isEditingAssignee ? (
                  <div className="flex items-center gap-2">
                    <Select
                      value={selectedAssignee}
                      onValueChange={(value) => setSelectedAssignee(value)}
                    >
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select assignee" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="unassigned">Unassigned</SelectItem>
                        {currentProject.team?.map((member) => (
                          <SelectItem key={member.id} value={member.id.toString()}>
                            {member.fullName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button size="sm" onClick={handleAssigneeUpdate}>
                      Save
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setIsEditingAssignee(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : currentIssue.assignee ? (
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback>
                        {currentIssue.assignee.fullName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{currentIssue.assignee.fullName}</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setIsEditingAssignee(true)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Unassigned</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setIsEditingAssignee(true)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Tags - Non-editable */}
            <div className="flex items-start gap-4">
              <Label className="w-24 mt-2">Tags :</Label>
              {currentIssue.tags?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {currentIssue.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              ) : (
                <span className="text-sm text-muted-foreground mt-2">No tags</span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
      <CommentSection/>
    </div>
  );
};

export default IssueDetails;