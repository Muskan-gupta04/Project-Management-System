package com.muskan.dto;

import lombok.Data;

@Data
public class CommentRequest {
    private Long  issueId;
    private  String  content;
}
