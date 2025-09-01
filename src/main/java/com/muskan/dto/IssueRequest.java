package com.muskan.dto;

import com.muskan.model.Project;
import lombok.Data;

import java.time.LocalDate;
@Data
public class IssueRequest {
    private String title;
    private String description;
    private String status;
    private String priority;
    private LocalDate dueDate;
    private Long projectId;

}
