import { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { createIssue } from "../../features/issue/issueSlice";

const initialIssueData = {
  title: "",
  description: "",
  status: "Not Started",
  priority: "Medium",
  dueDate: "",
  projectId: "",
};

export const CreateIssueForm = () => {
  const dispatch = useDispatch();
  const { id } = useParams(); 
  const [newIssue, setNewIssue] = useState({ ...initialIssueData, projectId: id });

  useEffect(() => {
    setNewIssue((prev) => ({ ...prev, projectId: id }));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewIssue((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateIssue = () => {
    dispatch(createIssue(newIssue));
    setNewIssue({ ...initialIssueData, projectId: id });
  };

  return (
    <>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="title" className="text-right">
            Title
          </Label>
          <Input
            id="title"
            name="title"
            value={newIssue.title}
            onChange={handleChange}
            className="col-span-3"
            placeholder="Issue title"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="description" className="text-right">
            Description
          </Label>
          <Textarea
            id="description"
            name="description"
            value={newIssue.description}
            onChange={handleChange}
            className="col-span-3"
            placeholder="Describe the issue..."
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label className="text-right">Priority</Label>
          <Select
            value={newIssue.priority}
            onValueChange={(value) =>
              setNewIssue((prev) => ({ ...prev, priority: value }))
            }
          >
            <SelectTrigger className="col-span-3">
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="dueDate" className="text-right">
            Due Date
          </Label>
          <Input
            type="date"
            id="dueDate"
            name="dueDate"
            value={newIssue.dueDate}
            onChange={handleChange}
            className="col-span-3"
          />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button
          variant="outline"
          type="button"
          onClick={() => setNewIssue({ ...initialIssueData, projectId: id })}
        >
          Reset
        </Button>
        <Button onClick={handleCreateIssue}>Create</Button>
      </div>
    </>
  );
};
