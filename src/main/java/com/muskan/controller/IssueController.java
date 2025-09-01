package com.muskan.controller;

import com.muskan.dto.IssueDto;
import com.muskan.dto.IssueRequest;
import com.muskan.dto.MessageResponse;
import com.muskan.model.Issue;
import com.muskan.model.Project;
import com.muskan.model.User;
import com.muskan.service.IssueService;
import com.muskan.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/issues")
public class IssueController {
    @Autowired
    private UserService userService;
    @Autowired
    private IssueService issueService;

    @GetMapping("/{issueId}")
    public ResponseEntity<Issue> getIssuesById(@PathVariable Long issueId) throws Exception {
        return  ResponseEntity.ok(issueService.getIssueById(issueId));
    }
    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<Issue>> getIssuesByProjectId(@PathVariable Long projectId){
        return  ResponseEntity.ok(issueService.getIssueByProjectId(projectId));
    }
    @PostMapping
    public  ResponseEntity<IssueDto> createIssue(@RequestBody IssueRequest issue, @RequestHeader("Authorization") String  jwt) throws Exception {
        User tokenUser=userService.findUserProfileByJwt(jwt);
        User user =userService.findUserById(tokenUser.getId());
        Issue createdIssue= issueService.createIssue(issue,tokenUser);
        Project project = createdIssue.getProject();
        if (project != null && project.getIssues() != null) {
            for (Issue i : project.getIssues()) {
                i.setProjectId(project.getId()); // populate the transient field
            }
        }

        IssueDto issueDto=new IssueDto();
        issueDto.setDescription(createdIssue.getDescription());
        issueDto.setDueDate(createdIssue.getDueDate());
        issueDto.setId(createdIssue.getId());
        issueDto.setPriority(createdIssue.getPriority());
        issueDto.setStatus(createdIssue.getStatus());
        issueDto.setTitle(createdIssue.getTitle());
        issueDto.setProject(createdIssue.getProject());
        issueDto.setProjectId(createdIssue.getProject().getId());

        issueDto.setTags(createdIssue.getTags());
        issueDto.setAssignee(createdIssue.getAssignee());
        return  ResponseEntity.ok(issueDto);



    }

    @DeleteMapping("/{issueId}")
    public  ResponseEntity<MessageResponse> deleteIssue(@PathVariable Long issueId,
                                                        @RequestHeader("Authorization") String  jwt) throws Exception {
        User user=userService.findUserProfileByJwt(jwt);
      issueService.deleteIssue(issueId, user.getId());
      MessageResponse res=new MessageResponse();
      res.setMessage("issue deleted");
      return  ResponseEntity.ok(res);

    }

    @PutMapping("/{issueId}/assignee/{userId}")
    public  ResponseEntity<Issue> addUserToIssue(@PathVariable Long issueId,
                                                 @PathVariable Long userId
                                              ) throws Exception {
        Issue issue=issueService.addUserToIssue(issueId,userId);
        return  ResponseEntity.ok(issue);

    }

    @PutMapping("/{issueId}/status/{status}")
    public  ResponseEntity<Issue> updateIssueStatus(@PathVariable String  status,
                                                 @PathVariable Long issueId) throws Exception {
        Issue issue=issueService.updateStatus(issueId, status);
        return  ResponseEntity.ok(issue);

    }




}
