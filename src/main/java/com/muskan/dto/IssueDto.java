package com.muskan.dto;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.muskan.model.Comment;
import com.muskan.model.Project;
import com.muskan.model.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class IssueDto {

    private Long id;
    private String title;
    private String description;
    private String status;
    private String priority;
    private LocalDate dueDate;
    private Long projectId;
    private List<String> tags = new ArrayList<>();
    private User assignee;
    private Project project;


}
