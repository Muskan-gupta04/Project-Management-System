package com.muskan.service;

import com.muskan.model.Chat;
import com.muskan.model.Project;
import com.muskan.model.User;
import com.muskan.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service

public class ProjectServiceImpl implements  ProjectService{
    @Autowired
    private ProjectRepository projectRepository;
    @Autowired
    private UserService userService;
    @Autowired
    private  ChatService chatService;

    @Override
    public Project createProject(Project project, User user) {
        Project createdProject=new Project();
        createdProject.setOwner(project.getOwner());
        createdProject.setCategory(project.getCategory());
        createdProject.setName(project.getName());
        createdProject.setTags(project.getTags());
        createdProject.setDescription(project.getDescription());
        createdProject.getTeam().add(user);

        Project savedProject=projectRepository.save(createdProject);

        Chat chat= new Chat();
        chat.setProject(savedProject);

        Chat projectChat=chatService.creatChat(chat);
        savedProject.setChat(projectChat);
        return savedProject;
    }

//    @Override
//    public List<Project> getProjectByTeam(User user, String category, String tag) {
//        List<Project> projects=projectRepository.findByTeamContainingOrOwner(user,user);
//        if(category!=null){
//            projects=projects.stream().filter(project->project.getCategory().equals(category))
//                    .collect(Collectors.toList());
//        }
//        if(tag!=null){
//            projects=projects.stream().filter(project -> project.getTags().equals(tag))
//                    .collect(Collectors.toList());
//        }
//        return projects;
//    }
    @Override
    public List<Project> getProjectByTeam(User user, String category, String tag) {
        List<Project> projects = projectRepository.findByTeamContainingOrOwner(user, user);

        if (category != null) {
            projects = projects.stream()
                    .filter(project -> category.equalsIgnoreCase(project.getCategory()))
                    .collect(Collectors.toList());
        }

        if (tag != null) {
            projects = projects.stream()
                    .filter(project -> project.getTags() != null && project.getTags().contains(tag)) // FIXED
                    .collect(Collectors.toList());
        }

        return projects;
    }

    @Override
    public Project getProjectById(Long projectId) throws Exception {
        Project project=projectRepository.findById(projectId).orElseThrow(()->new  Exception("Project not found with id"+projectId));
       return  project;
    }

    @Override
    public void deleteProject(Long projectId, Long userId) throws Exception {
        getProjectById(projectId);
        projectRepository.deleteById(projectId);

    }

    @Override
    public Project updateProject(Project project, Long id) throws Exception {
        Project project1=getProjectById(id);
        project1.setName(project.getName());
        project1.setDescription(project.getDescription());
        project1.setTags(project.getTags());
        return projectRepository.save(project1);
    }
    @Transactional
    @Override
    public void addUserToProject(Long projectId, Long userId) throws Exception {
        Project project = getProjectById(projectId);
        User user = userService.findUserById(userId);

        for (User member : project.getTeam()) {
            if (member.getId().equals(userId)) {
                return; // already part of team
            }
        }

        project.getTeam().add(user);
        project.getChat().getUsers().add(user);

        projectRepository.save(project); // ✅ Required
    }



    @Override
    public void removeUserFromProject(Long projectId, Long userId) throws Exception {
        Project project=getProjectById(projectId);
        User user=userService.findUserById(userId);
        if(project.getTeam().contains(user)){
            project.getChat().getUsers().remove(user);
            project.getTeam().remove(user);
        }
        projectRepository.save(project);
    }

    @Override
    public Chat getChatByProjectId(Long projectId) throws Exception {
        Project project=getProjectById(projectId);
        return project.getChat();
    }

    @Override
    public List<Project> searchProject(String keyword, User user) {
        String partialName="%"+keyword+"%";
        List<Project> projects=projectRepository.findByNameContainingAndTeamContains(keyword, user);
        return projects;
    }
}
