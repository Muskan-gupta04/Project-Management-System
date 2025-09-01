package com.muskan.service;

import com.muskan.dto.IssueRequest;
import com.muskan.model.Issue;
import com.muskan.model.User;

import java.util.List;
import java.util.Optional;

public interface IssueService {
    Issue getIssueById(Long issueId) throws Exception;
    List<Issue> getIssueByProjectId(Long projectId);
    Issue createIssue(IssueRequest issue, User user) throws Exception;
    Optional<Issue> updateIssue(Long issueId, IssueRequest updatedIssue, Long userId);
    void deleteIssue(Long issueId, Long userId) throws Exception;
    List<Issue> getIssueByAssigneeId(Long assigneeId);
    Issue addUserToIssue(Long issueId,Long userId) throws Exception;
    Issue updateStatus(Long issueId, String status) throws Exception;

}
