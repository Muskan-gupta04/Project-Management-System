package com.muskan.service;

import com.muskan.model.Comment;
import com.muskan.model.Issue;
import com.muskan.model.User;
import com.muskan.repository.CommentRepository;
import com.muskan.repository.IssueRepository;
import com.muskan.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class CommentServiceImpl implements CommentService {
    @Autowired
    private CommentRepository commentRepository;
    @Autowired
    private IssueRepository issueRepository;
    @Autowired
    private UserRepository userRepository;

    @Override
    public Comment createComment(Long issueId, Long userId, String content) throws Exception {

        Issue issue = issueRepository.findById(issueId).orElseThrow(()->new  Exception("issue not found with id"+issueId));
        User user=userRepository.findById(userId).orElseThrow(()->new  Exception("user not found with id"+userId));

        Comment comment=new Comment();
        comment.setIssue(issue);
        comment.setUser(user);
        comment.setCreateDateTime(LocalDateTime.now());
        comment.setContent(content);

        Comment savedComment=commentRepository.save(comment);
        issue.getComments().add(comment);
        return  savedComment;
    }

    @Override
    public void deleteComment(Long commentId, Long userId) throws Exception {
        Comment comment=commentRepository.findById(commentId).orElseThrow(()->new  Exception("comment not found with id"+commentId));
        User user=userRepository.findById(userId).orElseThrow(()->new  Exception("user not found with id"+userId));
        if(comment.getUser().equals(user)){
            commentRepository.delete(comment);
        }else{
            throw new Exception("User does not have permission to delete this comment");
        }


    }

    @Override
    public List<Comment> findCommentByIssueId(Long issueId) {
        return commentRepository.findCommentByIssueId(issueId);
    }
}
