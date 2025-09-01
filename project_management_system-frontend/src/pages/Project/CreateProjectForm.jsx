import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from '@/components/ui/select';
import { X, Plus } from 'lucide-react';
import { useDispatch,useSelector } from 'react-redux';
import { useEffect } from 'react';
import { createProject } from '../../features/project/projectSlice';

const CreateProjectForm = () => {
  const dispatch = useDispatch(); // Fix spelling from disptach → dispatch

  const { projects,loading } = useSelector((state) => state.project);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    tags: [],
  });

  const [tagInput, setTagInput] = useState('');
  const tagSuggestions = ['React', 'Spring Boot', 'Next.js', 'Django', 'Node.js'];

  const handleAddTag = () => {
    const newTag = tagInput.trim();
    if (newTag && !formData.tags.includes(newTag)) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, newTag] }));
    }
    setTagInput('');
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove),
    }));
  };

 const handleSubmit = (e) => {
  e.preventDefault();
  const res=dispatch(createProject(formData));
  
  
};


  return (
    <form onSubmit={handleSubmit} className="space-y-6 px-1 py-1">
      {/* Project Name */}
      <div className="space-y-3">
        <Label htmlFor="name" className="text-sm font-medium text-foreground/80">
          Project Name
        </Label>
        <Input
          id="name"
          placeholder="Enter your project name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      {/* Description */}
      <div className="space-y-3">
        <Label htmlFor="description" className="text-sm font-medium text-foreground/80">
          Description
        </Label>
        <Textarea
          id="description"
          placeholder="Describe your project (what it does, technologies used, etc.)"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={4}
          
        />
      </div>

      {/* Category */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-foreground/80">Category</Label>
        <Select
          value={formData.category}
          onValueChange={(value) => setFormData({ ...formData, category: value })}
        >
          <SelectTrigger className="w-full ">
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Frontend">Frontend</SelectItem>
            <SelectItem value="Backend">Backend</SelectItem>
            <SelectItem value="Fullstack">Fullstack</SelectItem>
            <SelectItem value="Mobile">Mobile</SelectItem>
            <SelectItem value="DevOps">DevOps</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tags Input */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-foreground/80">Tags</Label>
        <div className="flex gap-2">
          <Input
            placeholder="Enter or select a tag"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
          />
          <Button 
            type="button" 
            onClick={handleAddTag}
            variant="secondary"
            className="gap-1"
          >
            <Plus className="w-4 h-4" />
            Add
          </Button>
        </div>

        {/* Tag Suggestions */}
        {tagInput && (
          <div className="text-xs text-muted-foreground">
            Press Enter or click Add to include a tag
          </div>
        )}
        
        <div className="flex gap-2 flex-wrap mt-2">
          {tagSuggestions.map(tag => (
            <Button
              key={tag}
              type="button"
              variant="outline"
              size="sm"
              className="rounded-full text-xs h-8 px-3"
              onClick={() => {
                setTagInput(tag);
                handleAddTag();
              }}
            >
              {tag}
            </Button>
          ))}
        </div>

        {/* Selected Tags */}
        {formData.tags.length > 0 && (
          <div className="mt-4">
            <div className="text-xs text-muted-foreground mb-2">Selected tags:</div>
            <div className="flex gap-2 flex-wrap">
              {formData.tags.map(tag => (
                <div
                  key={tag}
                  className="bg-primary/10 text-primary px-3 py-1 rounded-full flex items-center gap-1 text-sm"
                >
                  {tag}
                  <button 
                    type="button" 
                    onClick={() => handleRemoveTag(tag)}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <Button 
          type="submit" 
          className="w-full "
        >
          Create Project
        </Button>
      </div>
    </form>
  );
};

export default CreateProjectForm;