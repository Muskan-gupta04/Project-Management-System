//package com.muskan.model;
//
//import com.fasterxml.jackson.annotation.JsonBackReference;
//import com.fasterxml.jackson.annotation.JsonIgnore;
//import jakarta.persistence.*;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.time.LocalDate;
//import java.util.ArrayList;
//import java.util.List;
//
//@Entity
//@Data
//@AllArgsConstructor
//@NoArgsConstructor
//public class Issue {
//    @Id
//    @GeneratedValue(strategy = GenerationType.AUTO)
//    private Long id;
//    private String title;
//    private String description;
//    private String status;
//    private String priority;
//    private LocalDate dueDate;
//    private List<String> tags = new ArrayList<>();
//
//    @ManyToOne
//    private User assignee;
//
//    @JsonIgnore
//    @ManyToOne
//
//    private Project project;
//
//    @Transient  // Mark as transient so JPA ignores it for persistence
//    private Long projectId; // JPA will populate this from the FK
//
//    @JsonIgnore
//    @OneToMany(mappedBy = "issue", cascade = CascadeType.ALL, orphanRemoval = true)
//    private List<Comment> comments = new ArrayList<>();
//
//
//
//}
package com.muskan.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Issue {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private String title;
    private String description;
    private String status;
    private String priority;
    private LocalDate dueDate;

    @ElementCollection
    private List<String> tags = new ArrayList<>();

    @ManyToOne
    @ToString.Exclude
    private User assignee;

    @ManyToOne
    @JoinColumn(name = "project_id")
    @JsonBackReference
    @ToString.Exclude
    private Project project;

    @Transient
    private Long projectId;

    @JsonIgnore
    @ToString.Exclude
    @OneToMany(mappedBy = "issue", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Comment> comments = new ArrayList<>();
}
