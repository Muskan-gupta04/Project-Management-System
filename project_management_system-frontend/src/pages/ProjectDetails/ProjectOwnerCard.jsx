import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Users } from "lucide-react";

const ProjectOwnerCard = ({ owner }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          <span>Project Owner</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {owner ? (
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback>
                {owner.fullName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{owner.fullName}</p>
              <p className="text-sm text-muted-foreground">{owner.email}</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No project owner assigned.
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default ProjectOwnerCard;
