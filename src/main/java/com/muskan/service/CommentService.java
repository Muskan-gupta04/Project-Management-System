package com.muskan.service;

import com.muskan.model.Comment;

import java.util.List;

public interface CommentService {
    Comment createComment(Long issueId,Long userId, String content) throws Exception;
    void deleteComment(Long commentId, Long userId) throws Exception;
    List<Comment> findCommentByIssueId(Long issueId);
}
