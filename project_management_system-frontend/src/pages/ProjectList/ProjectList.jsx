import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SlidersHorizontal, Search } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSelector, useDispatch } from 'react-redux';
import { fetchProjects } from '../../features/project/projectSlice';
import ProjectCard from './ProjectCard';

const allTags = ["react", "spring Boot", "nodejs", "express", "mongodb", "typescript", "java", "postgresql", "d3", "chartjs", "docker", "kubernetes", "nestjs"];

const ProjectList = () => {
  const dispatch = useDispatch();
  const { projects } = useSelector((state) => state.project);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedTags, setSelectedTags] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(fetchProjects({ category: "", tag: "" }));
  }, [dispatch]);

  const handleFilterChange = (type, value) => {
    if (type === "category") setCategoryFilter(value);
  };

  const handleTagToggle = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredProjects = projects.filter((proj) => {
    const matchesCategory = categoryFilter === "all" || proj.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.every((tag) =>
        proj.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase())
      );

    const matchesSearch =
      proj.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proj.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesTags && matchesSearch;
  });

  return (
    <div className='relative px-4 lg:px-5 lg:flex gap-6 py-6 mx-auto'>
      {/* Filters */}
      <aside className='w-full lg:w-80 shrink-0'>
        <Card className="border shadow-sm sticky top-6">
          <CardHeader className="pb-4 border-b">
            <div className='flex justify-between items-center'>
              <CardTitle className="text-lg font-semibold text-primary">Filters</CardTitle>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[calc(100vh-140px)] pr-2">
              <div className="p-6 space-y-8">
                <div className="space-y-4">
                  <h3 className='text-sm font-medium text-muted-foreground'>Category</h3>
                  <RadioGroup
                    onValueChange={(value) => handleFilterChange("category", value)}
                    value={categoryFilter}
                    className="space-y-2"
                  >
                    {["all", "frontend", "backend", "fullstack"].map((cat) => (
                      <div key={cat} className="flex items-center space-x-3">
                        <RadioGroupItem value={cat} id={cat} className="h-4 w-4 text-primary" />
                        <Label htmlFor={cat} className="text-sm font-normal capitalize cursor-pointer">
                          {cat}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-4">
                  <h3 className='text-sm font-medium text-muted-foreground'>Tags</h3>
                  <div className="space-y-3">
                    {allTags.map((tag) => (
                      <div key={tag} className="flex items-center space-x-3">
                        <Checkbox
                          id={tag}
                          checked={selectedTags.includes(tag)}
                          onCheckedChange={() => handleTagToggle(tag)}
                          className="h-4 w-4 rounded"
                        />
                        <Label htmlFor={tag} className="text-sm font-normal capitalize cursor-pointer">
                          {tag}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </aside>

      {/* Project Section */}
      <section className='flex-1'>
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-primary">Projects</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} found
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border rounded-lg bg-background"
            />
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <Search className="h-12 w-12 text-muted-foreground" />
            <h3 className="text-lg font-medium text-primary">No projects found</h3>
            <p className="text-sm text-muted-foreground text-center max-w-md">
              Try adjusting your search or filter criteria to find what you're looking for.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setCategoryFilter("all");
                setSelectedTags([]);
                setSearchTerm("");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </section>
    </div>
  );
};

export default ProjectList;
