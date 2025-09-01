import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Plus, MessageSquare } from "lucide-react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";

const QuickActionsCard = ({ onAddMemberClick, onCreateIssueClick }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full gap-2" onClick={onAddMemberClick}>
              <Plus className="h-4 w-4" />
              Add Team Member
            </Button>
          </DialogTrigger>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full gap-2" onClick={onCreateIssueClick}>
              <Plus className="h-4 w-4" />
              Create Issue
            </Button>
          </DialogTrigger>
        </Dialog>

        <Button variant="outline" className="w-full gap-2">
          <MessageSquare className="h-4 w-4" />
          Start Chat
        </Button>
      </CardContent>
    </Card>
  );
};

export default QuickActionsCard;
