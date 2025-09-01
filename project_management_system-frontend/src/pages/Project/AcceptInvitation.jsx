import React from "react";
import { Button } from "@/components/ui/button";
import { acceptInvitation } from "../../features/project/projectSlice";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

const AcceptInvitationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get("token");

  const handleAccept = async () => {
    if (!token) {
      console.error("No invitation token found in URL.");
      return;
    }

    try {
      const resultAction = await dispatch(acceptInvitation(token));

      if (acceptInvitation.fulfilled.match(resultAction)) {
        const project = resultAction.payload; // ✅ project returned from backend
        console.log("Invitation Accepted. Project:", project);

        // Navigate to the project details page
        navigate(`/project/${project.id}`);
      } else {
        console.error("Failed to accept invitation:", resultAction.payload);
      }
    } catch (error) {
      console.error("Error accepting invitation:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-4">
      <h1 className="text-3xl font-semibold text-center text-blue-700 mb-6">
        You are invited to the project
      </h1>
      <Button onClick={handleAccept} className="text-lg px-6 py-3 rounded-xl">
        Accept Invitation
      </Button>
    </div>
  );
};

export default AcceptInvitationPage;
