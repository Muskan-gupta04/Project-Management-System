package com.muskan.service;

import com.muskan.model.Chat;
import com.muskan.model.Project;
import com.muskan.model.User;

import java.util.List;

public interface ProjectService {
    Project createProject(Project project,User user);
    List<Project> getProjectByTeam(User user,String category, String tag);
    Project getProjectById(Long projectId) throws Exception;
    void deleteProject(Long projectId, Long userId) throws Exception;
    Project updateProject(Project project,Long id) throws Exception;
    void  addUserToProject(Long projectId, Long userId) throws Exception;
    void removeUserFromProject(Long projectId,Long userId) throws Exception;
    Chat getChatByProjectId(Long projectId) throws Exception;
    List<Project> searchProject(String keyword,User user);
}
