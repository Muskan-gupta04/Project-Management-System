package com.muskan.controller;

import com.muskan.dto.InviteRequest;
import com.muskan.dto.MessageResponse;
import com.muskan.model.Chat;
import com.muskan.model.Invitation;
import com.muskan.model.Project;
import com.muskan.model.User;
import com.muskan.service.InvitationService;
import com.muskan.service.ProjectService;
import com.muskan.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {
    @Autowired
    private UserService userService;
    @Autowired
    private ProjectService projectService;
    @Autowired
    private InvitationService invitationService;

    @GetMapping
    public ResponseEntity<List<Project>> getProjects(@RequestParam(required = false) String  category,
                                                     @RequestParam(required = false) String tag,
                                                     @RequestHeader("Authorization") String jwt) throws Exception {

        User user=userService.findUserProfileByJwt(jwt);
        System.out.println(user);
        List<Project> projects=projectService.getProjectByTeam(user,category,tag);

        return  new ResponseEntity<>(projects, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Project> createProject(@RequestBody Project project,
                                                 @RequestHeader("Authorization") String jwt) throws Exception {
        User user = userService.findUserProfileByJwt(jwt);
        Project createdProject = projectService.createProject(project, user);
        return new ResponseEntity<>(createdProject, HttpStatus.CREATED);
    }


    @GetMapping("/{projectId}")
    public ResponseEntity<Project> getProjectById(@PathVariable Long projectId,
                                                     @RequestHeader("Authorization") String jwt) throws Exception {
        User user=userService.findUserProfileByJwt(jwt);
        Project project=projectService.getProjectById(projectId);
        return  new ResponseEntity<>(project, HttpStatus.OK);
    }

    @PatchMapping("/{projectId}")
    public ResponseEntity<Project> updateProject(@PathVariable Long projectId,
                                                 @RequestHeader("Authorization") String jwt,
                                                 @RequestBody Project project) throws Exception {
        User user=userService.findUserProfileByJwt(jwt);
        Project updatedProject=projectService.updateProject(project,projectId);
        return  new ResponseEntity<>(updatedProject, HttpStatus.OK);
    }

    @DeleteMapping("/{projectId}")
    public ResponseEntity<MessageResponse> deleteProject(@PathVariable Long projectId,
                                                 @RequestHeader("Authorization") String jwt
                                                ) throws Exception {
        User user=userService.findUserProfileByJwt(jwt);
        projectService.deleteProject(projectId, user.getId());
        MessageResponse response=new MessageResponse("project deleted successfully");
        return  new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/search")
    public ResponseEntity<List<Project>> searchProject( @RequestParam(required = false) String keyword,
                                                 @RequestHeader("Authorization") String jwt) throws Exception {
        User user=userService.findUserProfileByJwt(jwt);
        List<Project> projects =projectService.searchProject(keyword,user);
        return  new ResponseEntity<>(projects, HttpStatus.OK);
    }
    @GetMapping("/{projectId}/chat")
    public ResponseEntity<Chat> getChatByProjectId(@PathVariable Long projectId,
                                              @RequestHeader("Authorization") String jwt) throws Exception {
        User user=userService.findUserProfileByJwt(jwt);
       Chat chat=projectService.getChatByProjectId(projectId);
        return  new ResponseEntity<>(chat, HttpStatus.OK);
    }

    @PostMapping("/invite")
    public ResponseEntity<MessageResponse> inviteProject(@RequestBody InviteRequest req,
                                                         @RequestHeader("Authorization") String jwt) throws Exception {
        User user=userService.findUserProfileByJwt(jwt);
       invitationService.sendInvitation(req.getEmail(),req.getProjectId());
        MessageResponse res=new MessageResponse("user invitation sent successfully");
        return  new ResponseEntity<>(res, HttpStatus.OK);
    }

//    @PostMapping("/accept_invitation")
//    public ResponseEntity<Invitation> acceptInvitationProject(@RequestParam String token,
//                                                         @RequestHeader("Authorization") String jwt
//                                                        ) throws Exception {
//        User user=userService.findUserProfileByJwt(jwt);
//        Invitation invitation= invitationService.acceptInvitation(token, user.getId());
//        projectService.addUserToProject(invitation.getProjectId(), user.getId());
//        return  new ResponseEntity<>(invitation, HttpStatus.ACCEPTED);
//    }
    @PostMapping("/accept_invitation")
    public ResponseEntity<Project> acceptInvitationProject(
            @RequestParam String token,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        User user = userService.findUserProfileByJwt(jwt);

        // Accept invitation
        Invitation invitation = invitationService.acceptInvitation(token, user.getId());

        // Add user to project and save
        projectService.addUserToProject(invitation.getProjectId(), user.getId());

        // ✅ Return the updated project with new team member
        Project updatedProject = projectService.getProjectById(invitation.getProjectId());
        return new ResponseEntity<>(updatedProject, HttpStatus.ACCEPTED);
    }


    @DeleteMapping("/{projectId}/remove_user/{userId}")
    public ResponseEntity<MessageResponse> removeUserFromProject(@PathVariable Long projectId,
                                                                 @PathVariable Long userId,
                                                                 @RequestHeader("Authorization") String jwt) throws Exception {
        User requestingUser = userService.findUserProfileByJwt(jwt);
        projectService.removeUserFromProject(projectId, userId);
        MessageResponse response = new MessageResponse("User removed from project successfully");
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

}
