import { useCallback } from 'react';
import { useMutation, useAction } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { BoardFormData } from './types';

// Fixed tech stack for all projects
const KANBAN_TECH_STACK = [
  'React 19',
  'TypeScript', 
  'Vite',
  'Convex',
  'Tailwind CSS',
  '../lib/ui-lib',
  'Vitest',
  'ESLint'
];

// Fixed architecture and guidelines from Kanban project
const KANBAN_ARCHITECTURE = "Clean architecture with Convex backend, React frontend using composition pattern, maximum 50-line components, strict TypeScript, no comments (self-documenting code)";
const KANBAN_GUIDELINES = "Follow CLAUDE.md and .agent/instructions for all development. Use TDD approach, atomic commits, conventional commit messages. Backend uses Convex exclusively, frontend uses ../lib/ui-lib components.";

const createBoard = async (formData: BoardFormData, mutations: any) => {
  // Prepare application context with defaults for removed fields
  const applicationContext = {
    applicationDescription: formData.applicationDescription || undefined,
    techStack: KANBAN_TECH_STACK,
    keyFeatures: formData.keyFeatures.filter(f => f.trim()).length > 0 ? 
      formData.keyFeatures.filter(f => f.trim()) : undefined,
    architectureNotes: KANBAN_ARCHITECTURE,
    developmentGuidelines: KANBAN_GUIDELINES,
  };

  // Fixed values for removed fields
  const boardDefaults = {
    description: formData.applicationDescription, // Use application description as board description
    boardType: 'project' as const,
    visibility: 'private' as const,
  };

  // Check if we need to create with GitHub repository (prioritize this over template)
  if (formData.isConnectingRepo && formData.githubOwner && formData.githubRepo) {
    // If template is also selected, pass it to createBoardWithRepository
    // so it can create the board with both template and GitHub repo
    const result = await mutations.withRepo({
      name: formData.boardName,
      ...boardDefaults,
      ...applicationContext,
      githubOwner: formData.githubOwner,
      githubRepo: formData.githubRepo,
      templateType: formData.selectedTemplate || undefined
    });
    if (!result.success) throw new Error(result.error || result.warning || 'Failed to create board');
  } else if (formData.selectedTemplate) {
    // Only template, no GitHub repo
    const result = await mutations.template({
      name: formData.boardName,
      ...boardDefaults,
      ...applicationContext,
      templateType: formData.selectedTemplate
    });
    if (!result.success) throw new Error(result.error || 'Failed to create board from template');
  } else {
    // Basic board creation (no template, no GitHub)
    await mutations.basic({
      name: formData.boardName,
      description: boardDefaults.description || undefined,
      ...applicationContext
    });
  }
};

export const useSubmitHandlers = (
  formData: BoardFormData,
  onClose: () => void,
  setError: (error: string) => void,
  setIsSubmitting: (submitting: boolean) => void
) => {
  const mutations = {
    basic: useMutation(api.boards.createBoard),
    withRepo: useAction(api.boards.createBoardWithRepository),
    template: useMutation(api.boards.createBoardFromTemplate)
  };

  return useCallback(async () => {
    setError('');
    setIsSubmitting(true);
    try {
      await createBoard(formData, mutations);
      onClose();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to create board');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, onClose, mutations, setError, setIsSubmitting]);
};