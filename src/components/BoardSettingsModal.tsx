import { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { Id } from '../../convex/_generated/dataModel';
import { Button, Input, Textarea, Label } from "../lib/ui-lib";

interface BoardSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  boardId: Id<'boards'>;
}

export const BoardSettingsModal: React.FC<BoardSettingsModalProps> = ({
  isOpen,
  onClose,
  boardId
}) => {
  const [activeTab, setActiveTab] = useState<'general' | 'github' | 'members' | 'danger'>('general');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const board = useQuery(api.boards.getBoardById, { boardId });
  const updateBoardMutation = useMutation(api.boards.updateBoard);
  const archiveBoardMutation = useMutation(api.boards.archiveBoardWithTasks);
  const restoreBoardMutation = useMutation(api.boards.restoreBoardWithTasks);
  const deleteBoardMutation = useMutation(api.boards.permanentlyDeleteBoard);
  const connectRepoMutation = useMutation(api.boardRepository.connectBoardToRepository);
  const disconnectRepoMutation = useMutation(api.boardRepository.disconnectBoardFromRepository);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    githubOwner: '',
    githubRepo: ''
  });

  useEffect(() => {
    if (board) {
      setFormData({
        name: board.name || '',
        description: board.description || '',
        githubOwner: board.githubOwner || '',
        githubRepo: board.githubRepo || ''
      });
    }
  }, [board, boardId]);

  const handleGeneralSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      await updateBoardMutation({
        boardId,
        name: formData.name,
        description: formData.description || undefined
      });
      setMessage('Board settings updated successfully');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update board settings');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGitHubConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      const result = await connectRepoMutation({
        boardId,
        githubOwner: formData.githubOwner,
        githubRepo: formData.githubRepo
      });
      
      if (result.success) {
        setMessage('GitHub repository connected successfully');
      } else {
        setMessage(result.error || 'Failed to connect repository');
      }
    } catch (error) {
      setMessage('Failed to connect GitHub repository');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleGitHubDisconnect = async () => {
    if (!window.confirm('Are you sure you want to disconnect this repository?')) {
      return;
    }

    setIsSubmitting(true);
    try {
      await disconnectRepoMutation({
        boardId
      });
      setMessage('Repository disconnected successfully');
      setFormData({ ...formData, githubOwner: '', githubRepo: '' });
    } catch (error) {
      setMessage('Failed to disconnect repository');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleArchiveBoard = async () => {
    const archiveTasks = window.confirm(
      'Do you want to archive all tasks as well?\n\n' +
      'Click OK to archive board and tasks\n' +
      'Click Cancel to archive only the board'
    );

    setIsSubmitting(true);
    try {
      const result = await archiveBoardMutation({
        boardId,
        archiveTasks
      });

      if ('tasksArchived' in result) {
        setMessage(`Board archived. ${result.tasksArchived} tasks were also archived.`);
      } else {
        setMessage('Board archived successfully');
      }
      
      setTimeout(() => {
        onClose();
        window.location.href = '/boards';
      }, 2000);
    } catch (error) {
      setMessage('Failed to archive board');
      setIsSubmitting(false);
    }
  };

  const handleRestoreBoard = async () => {
    const restoreTasks = window.confirm(
      'Do you want to restore all archived tasks as well?\n\n' +
      'Click OK to restore board and tasks\n' +
      'Click Cancel to restore only the board'
    );

    setIsSubmitting(true);
    try {
      const result = await restoreBoardMutation({
        boardId,
        restoreTasks
      });

      if ('tasksRestored' in result) {
        setMessage(`Board restored. ${result.tasksRestored} tasks were also restored.`);
      } else {
        setMessage('Board restored successfully');
      }
    } catch (error) {
      setMessage('Failed to restore board');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleDeleteBoard = async () => {
    const confirmMessage = 
      'WARNING: This action is PERMANENT and cannot be undone!\n\n' +
      `Board: ${board?.name}\n` +
      'All tasks and history will be permanently deleted\n\n' +
      'Type "DELETE" in the prompt to confirm permanent deletion.';
    
    const userInput = window.prompt(confirmMessage);
    
    if (userInput !== 'DELETE') {
      setMessage('Deletion cancelled');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await deleteBoardMutation({
        boardId
      });
      
      setMessage(
        `Board permanently deleted. ${result.tasksDeleted} tasks and ${result.columnsDeleted} columns were removed.`
      );
      
      setTimeout(() => {
        onClose();
        window.location.href = '/boards';
      }, 2000);
    } catch (error) {
      setMessage('Failed to delete board');
      setIsSubmitting(false);
    }
  };

  if (!board) {
    return null;
  }

  const tabs = [
    { id: 'general' as const, label: 'General', icon: '⚙️' },
    { id: 'github' as const, label: 'GitHub', icon: '🔗' },
    { id: 'members' as const, label: 'Members', icon: '👥' },
    { id: 'danger' as const, label: 'Danger Zone', icon: '⚠️' }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Board Settings"
      size="xl"
    >
      <div className="flex h-full">
        <div className="w-48 bg-gray-50 p-4 border-r">
          <nav className="space-y-1">
            {tabs.map(tab => (
              <Button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                variant={activeTab === tab.id ? "default" : "ghost"}
                className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </Button>
            ))}
          </nav>
        </div>

        <div className="flex-1 p-6">
          {message && (
            <div className={`mb-4 p-3 rounded ${
              message.includes('success') || message.includes('restored')
                ? 'bg-green-100 text-green-700'
                : message.includes('cancelled')
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-red-100 text-red-700'
            }`}>
              {message}
            </div>
          )}

          {activeTab === 'general' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">General Settings</h3>
              <form onSubmit={handleGeneralSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="board-name">Board Name</Label>
                  <Input
                    id="board-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="board-description">Description</Label>
                  <Textarea
                    id="board-description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>

                <Button
                  type="submit"
                  variant="default"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </Button>
              </form>
            </div>
          )}

          {activeTab === 'github' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">GitHub Integration</h3>
              {board.githubOwner && board.githubRepo ? (
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-md">
                    <p className="text-sm font-medium text-green-800">Connected Repository</p>
                    <p className="text-lg font-mono mt-1">
                      {board.githubOwner}/{board.githubRepo}
                    </p>
                    <p className="text-xs text-green-600 mt-2">
                      Status: {board.githubConnectionStatus || 'connected'}
                    </p>
                  </div>
                  
                  <Button
                    onClick={handleGitHubDisconnect}
                    variant="destructive"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Disconnecting...' : 'Disconnect Repository'}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleGitHubConnect} className="space-y-4">
                  <div>
                    <Label htmlFor="github-owner">Repository Owner</Label>
                    <Input
                      id="github-owner"
                      type="text"
                      value={formData.githubOwner}
                      onChange={(e) => setFormData({ ...formData, githubOwner: e.target.value })}
                      placeholder="username or organization"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="github-repo">Repository Name</Label>
                    <Input
                      id="github-repo"
                      type="text"
                      value={formData.githubRepo}
                      onChange={(e) => setFormData({ ...formData, githubRepo: e.target.value })}
                      placeholder="repository-name"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="default"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Connecting...' : 'Connect Repository'}
                  </Button>
                </form>
              )}
            </div>
          )}

          {activeTab === 'members' && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Team Members</h3>
              <p className="text-gray-600">
                Member management features will be available in a future update.
              </p>
            </div>
          )}

          {activeTab === 'danger' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-red-600 mb-4">Danger Zone</h3>
              
              {board.isActive ? (
                <div className="border border-yellow-300 rounded-md p-4">
                  <h4 className="font-medium text-yellow-800 mb-2">Archive Board</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Archive this board to hide it from the active boards list. You can restore it later.
                  </p>
                  <Button
                    onClick={handleArchiveBoard}
                    variant="default"
                    disabled={isSubmitting}
                    className="bg-yellow-600 hover:bg-yellow-700"
                  >
                    {isSubmitting ? 'Archiving...' : 'Archive Board'}
                  </Button>
                </div>
              ) : (
                <div className="border border-green-300 rounded-md p-4">
                  <h4 className="font-medium text-green-800 mb-2">Restore Board</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Restore this board to make it active again.
                  </p>
                  <Button
                    onClick={handleRestoreBoard}
                    variant="default"
                    disabled={isSubmitting}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {isSubmitting ? 'Restoring...' : 'Restore Board'}
                  </Button>
                </div>
              )}
              
              <div className="border border-red-300 rounded-md p-4">
                <h4 className="font-medium text-red-800 mb-2">Delete Board Permanently</h4>
                <p className="text-sm text-gray-600 mb-3">
                  <strong>Warning:</strong> This action cannot be undone. All tasks, columns, and history will be permanently deleted.
                </p>
                <Button
                  onClick={handleDeleteBoard}
                  variant="destructive"
                  disabled={isSubmitting || board.isActive}
                >
                  {isSubmitting ? 'Deleting...' : board.isActive ? 'Archive First to Delete' : 'Delete Board Permanently'}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};