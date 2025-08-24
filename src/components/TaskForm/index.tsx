import { FC } from 'react';
import { TaskFormProps } from './types';
import { useTaskForm } from './useTaskForm';
import { TaskFormMetadata } from './TaskFormMetadata';
import { TaskFormContext } from './TaskFormContext';
import { TaskFormActions } from './TaskFormActions';
import { TaskFormTabs } from './TaskFormTabs';

export const TaskForm: FC<TaskFormProps> = (props) => {
  const {
    task,
    activeSection,
    errors,
    setActiveSection,
    handleSubmit,
    handleMetadataChange,
    handleContextChange
  } = useTaskForm(props);
  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">
      <TaskFormTabs 
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
      <div className="min-h-[300px]">
        {activeSection === 'metadata' && (
          <TaskFormMetadata
            metadata={task.metadata || {}}
            onChange={handleMetadataChange}
            errors={errors}
          />
        )}
        {activeSection === 'context' && (
          <TaskFormContext
            context={task.context || {}}
            onChange={handleContextChange}
            errors={errors}
          />
        )}
      </div>
      <TaskFormActions
        onCancel={props.onCancel}
        onSubmit={handleSubmit}
        isLoading={props.isLoading}
      />
    </div>
  );
};