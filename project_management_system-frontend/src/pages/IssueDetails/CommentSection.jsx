import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare } from "lucide-react";
import { Send } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  createComment,
  deleteComment,
  fetchCommentsByIssueId,
} from "../../features/comment/commentSlice";

const CommentSection = () => {
  const dispatch = useDispatch();
  const { issueId } = useParams();
  const [newComment, setNewComment] = useState("");
  const bottomRef = useRef(null);

  const { commentsByIssue, loading } = useSelector((state) => state.comment);
  const { user } = useSelector((state) => state.auth);

  const comments = commentsByIssue[issueId] || [];

  useEffect(() => {
    if (issueId) {
      dispatch(fetchCommentsByIssueId(issueId));
    }
  }, [dispatch, issueId]);

  // Auto-scroll to bottom when comments update
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [comments]);

  const handleAddComment = () => {
    if (newComment.trim()) {
      dispatch(createComment({ issueId, content: newComment }));
      setNewComment("");
    }
  };

  const handleDeleteComment = (commentId) => {
    dispatch(deleteComment(commentId));
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <CardTitle>Comments</CardTitle>
          <MessageSquare className="h-6 w-6" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Textarea
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleAddComment()}
              className="flex-1 min-h-[80px]"
            />
            <Button 
              onClick={handleAddComment} 
              disabled={loading || !newComment.trim()}
              className="rounded-lg"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
            {comments.length > 0 ? (
              comments.map((comment) => {
                const isCurrentUser = comment.user?.id === user?.id;
                
                return (
                 <div 
                    key={comment.id} 
                    className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback>
                          {comment.user?.fullName
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("") || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm">
                        {comment.user?.fullName || "Unknown"}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(comment.createDateTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <div 
                      className={`mt-1 rounded-xl px-4 py-2 text-sm shadow-sm max-w-[85%] ${
                        isCurrentUser 
                          ? 'bg-primary text-primary-foreground ml-8' 
                          : 'bg-white mr-8'
                      }`}
                    >
                      {comment.content}
                    </div>
                    {comment.user?.id === user?.id && (
                      <Button
                        variant="ghost"
                        size="xs"
                        className={`h-6 text-destructive hover:text-destructive/80 mt-1 ${isCurrentUser ? 'mr-8' : 'ml-8'}`}
                        onClick={() => handleDeleteComment(comment.id)}
                      >
                        Delete
                      </Button>
                    )}
                  </div>
                );
              })
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">No comments yet</p>
            )}
            <div ref={bottomRef} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CommentSection;