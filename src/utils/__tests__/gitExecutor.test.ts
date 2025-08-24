import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { 
  executeGitCommand, 
  createBranch, 
  commitChanges, 
  mergeBranch, 
  createTag,
  rollbackOperation,
  GitOperationError
} from '../gitExecutor';

vi.mock('child_process');
vi.mock('util', async (importOriginal) => {
  const actual = await importOriginal() as typeof import('util');
  return {
    ...actual,
    promisify: vi.fn(() => vi.fn())
  };
});

describe('gitExecutor', () => {
  let mockExec: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    mockExec = vi.fn();
    const { promisify } = await import('util');
    (promisify as unknown as ReturnType<typeof vi.fn>).mockReturnValue(mockExec);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('executeGitCommand', () => {
    it('should execute git command successfully', async () => {
      mockExec.mockResolvedValue({ 
        stdout: 'command output', 
        stderr: '' 
      });

      const result = await executeGitCommand('status');
      
      expect(mockExec).toHaveBeenCalledWith('git status');
      expect(result).toBe('command output');
    });

    it('should throw GitOperationError on command failure', async () => {
      mockExec.mockRejectedValue(new Error('git error'));

      await expect(executeGitCommand('invalid-command'))
        .rejects.toThrow(GitOperationError);
    });

    it('should handle stderr warnings without throwing', async () => {
      mockExec.mockResolvedValue({ 
        stdout: 'output', 
        stderr: 'warning: something' 
      });

      const result = await executeGitCommand('status');
      expect(result).toBe('output');
    });
  });

  describe('createBranch', () => {
    it('should create branch with correct naming pattern', async () => {
      mockExec.mockResolvedValue({ stdout: '', stderr: '' });

      await createBranch('TASK-MVP-001', 'Fix login bug');

      expect(mockExec).toHaveBeenCalledWith(
        'git checkout -b feature/mvp/task-mvp-001-fix-login-bug'
      );
    });

    it('should checkout from main branch', async () => {
      mockExec.mockResolvedValue({ stdout: '', stderr: '' });

      await createBranch('TASK-FIX-002', 'Update styles');

      const calls = mockExec.mock.calls;
      expect(calls[0][0]).toBe('git checkout main');
      expect(calls[1][0]).toBe('git pull origin main');
      expect(calls[2][0]).toContain('feature/fix/task-fix-002');
    });

    it('should handle special characters in title', async () => {
      mockExec.mockResolvedValue({ stdout: '', stderr: '' });

      await createBranch('TASK-MVP-003', 'Add user/admin & special-chars!');

      expect(mockExec).toHaveBeenCalledWith(
        expect.stringContaining('task-mvp-003-add-user-admin-special-chars')
      );
    });
  });

  describe('commitChanges', () => {
    it('should stage and commit with task details', async () => {
      mockExec.mockResolvedValue({ stdout: '', stderr: '' });

      await commitChanges('TASK-MVP-001', 'Implement feature', 'high');

      const calls = mockExec.mock.calls;
      expect(calls[0][0]).toBe('git add -A');
      expect(calls[1][0]).toContain('feat(mvp): Implement feature');
      expect(calls[1][0]).toContain('Task: TASK-MVP-001');
      expect(calls[1][0]).toContain('Priority: high');
    });

    it('should use correct commit type based on task ID', async () => {
      mockExec.mockResolvedValue({ stdout: '', stderr: '' });

      await commitChanges('TASK-FIX-001', 'Fix bug', 'critical');

      expect(mockExec).toHaveBeenCalledWith(
        expect.stringContaining('fix(bugfix):')
      );
    });

    it('should escape quotes in commit message', async () => {
      mockExec.mockResolvedValue({ stdout: '', stderr: '' });

      await commitChanges('TASK-MVP-001', 'Add "quotes" feature', 'medium');

      expect(mockExec).toHaveBeenCalledWith(
        expect.not.stringContaining('""')
      );
    });
  });

  describe('mergeBranch', () => {
    it('should merge branch with no-ff flag', async () => {
      mockExec.mockResolvedValue({ stdout: '', stderr: '' });

      await mergeBranch('feature/mvp/task-mvp-001-feature');

      const calls = mockExec.mock.calls;
      expect(calls[0][0]).toBe('git checkout main');
      expect(calls[1][0]).toBe('git pull origin main');
      expect(calls[2][0]).toBe('git merge --no-ff feature/mvp/task-mvp-001-feature');
      expect(calls[3][0]).toBe('git push origin main');
    });

    it('should handle merge conflicts gracefully', async () => {
      mockExec
        .mockResolvedValueOnce({ stdout: '', stderr: '' })
        .mockResolvedValueOnce({ stdout: '', stderr: '' })
        .mockRejectedValueOnce(new Error('merge conflict'));

      await expect(mergeBranch('feature/branch'))
        .rejects.toThrow(GitOperationError);
    });
  });

  describe('createTag', () => {
    it('should create annotated tag with correct format', async () => {
      const mockDate = new Date('2024-01-15');
      vi.spyOn(global, 'Date').mockImplementation(() => mockDate as unknown as string);
      mockExec.mockResolvedValue({ stdout: '', stderr: '' });

      await createTag('TASK-MVP-001', '1.0.0');

      expect(mockExec).toHaveBeenCalledWith(
        expect.stringContaining('git tag -a v1.0.0')
      );
      expect(mockExec).toHaveBeenCalledWith(
        expect.stringContaining('Release for TASK-MVP-001')
      );
    });

    it('should push tag to origin', async () => {
      mockExec.mockResolvedValue({ stdout: '', stderr: '' });

      await createTag('TASK-MVP-001', '1.0.0');

      const calls = mockExec.mock.calls;
      expect(calls[calls.length - 1][0]).toBe('git push origin v1.0.0');
    });
  });

  describe('rollbackOperation', () => {
    it('should rollback to previous state', async () => {
      mockExec.mockResolvedValue({ stdout: '', stderr: '' });

      await rollbackOperation('feature/test-branch', 'abc123');

      const calls = mockExec.mock.calls;
      expect(calls).toContainEqual(['git checkout main', expect.anything()]);
      expect(calls).toContainEqual(['git reset --hard abc123', expect.anything()]);
      expect(calls).toContainEqual(['git branch -D feature/test-branch', expect.anything()]);
    });

    it('should continue rollback even if branch deletion fails', async () => {
      mockExec
        .mockResolvedValueOnce({ stdout: '', stderr: '' })
        .mockResolvedValueOnce({ stdout: '', stderr: '' })
        .mockRejectedValueOnce(new Error('branch not found'));

      await rollbackOperation('feature/test-branch', 'abc123');

      expect(mockExec).toHaveBeenCalledTimes(3);
    });
  });
});