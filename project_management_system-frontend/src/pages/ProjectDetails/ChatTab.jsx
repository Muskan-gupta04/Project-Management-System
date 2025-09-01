import React, { useState, useRef, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SendHorizonal } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMessages,
  sendMessage,
} from "../../features/message/messageSilce";

const ChatTab = () => {
  const [newMessage, setNewMessage] = useState("");
  const bottomRef = useRef(null);
  const dispatch = useDispatch();

  const { currentProject } = useSelector((state) => state.project);
  const { messages } = useSelector((state) => state.message);
  const { user } = useSelector((state) => state.auth);

  // Auto-scroll to bottom when messages update
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Fetch messages on mount
  useEffect(() => {
    if (currentProject?.id) {
      dispatch(fetchMessages(currentProject.id));
    }
  }, [dispatch, currentProject?.id]);

  const handleSend = () => {
    if (!newMessage.trim() || !user?.id || !currentProject?.id) return;
   
    const reqData = {
      senderId: user.id,
      content: newMessage.trim(),
      projectId: currentProject.id,
    };

    dispatch(sendMessage(reqData));
    setNewMessage("");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Project Chat</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] flex flex-col">
          <ScrollArea className="flex-1 p-2 space-y-4 overflow-y-auto border rounded-md bg-muted/50">
            {messages.map((msg) => {
              const isCurrentUser = msg.sender?.id === user?.id;
              
              return (
                <div 
                  key={msg.id} 
                  className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center gap-2 ">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback>
                        {msg.sender?.fullName
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("") || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-sm">
                      {msg.sender?.fullName || "Unknown"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(msg.createdAt).toLocaleTimeString([], {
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
                    {msg.content}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </ScrollArea>

          <div className="mt-4 flex gap-2">
            <Input
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1"
            />
            <Button onClick={handleSend} className="gap-1">
              <SendHorizonal className="w-4 h-4" />
              Send
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChatTab;