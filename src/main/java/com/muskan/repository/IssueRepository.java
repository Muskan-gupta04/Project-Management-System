package com.muskan.repository;

import com.muskan.model.Issue;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IssueRepository extends JpaRepository<Issue,Long> {
    List<Issue> findByProject_Id(Long projectId);

}
