import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDispatch,useSelector } from "react-redux";
import { useEffect } from "react";
const ProjectHeader = ({ name, description, category, tags }) => {
  return (
    <div className="flex justify-between items-start">
      <div>
        <h1 className="text-3xl font-bold">{name}</h1>
        <p className="text-muted-foreground mt-2">{description}</p>
        
        {/* Project Info integrated below description */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Category:</span>
            <span className="font-medium">{category}</span>
          </div>
          <div className="flex  items-center gap-2 text-sm">
            <span className="text-muted-foreground ">Tags:</span>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="outline">{tag}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        <Button variant="outline">Edit Project</Button>
        <Button>Share</Button>
      </div>
    </div>
  );
};

export default ProjectHeader;
