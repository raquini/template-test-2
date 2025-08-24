import { useState, useEffect } from 'react';
import { Button, Input, Textarea, Label, Badge, Card, CardHeader, CardContent } from "../../lib/ui-lib";
import { Edit2, Check, Plus, Trash2, Github } from 'lucide-react';
import { ProjectPlan } from './types';

interface PlanReviewProps {
  plan: ProjectPlan;
  onConfirm: (updatedPlan: ProjectPlan) => void;
  onBack?: () => void;
  isCreating: boolean;
}

export const PlanReview = ({ plan, onConfirm, onBack, isCreating }: PlanReviewProps) => {
  const [editedPlan, setEditedPlan] = useState<ProjectPlan>(plan);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [connectGitHub, setConnectGitHub] = useState(false);
  const [githubOwner, setGithubOwner] = useState('');
  const [githubRepo, setGithubRepo] = useState('');
  
  // Update edited plan when the prop changes (from AI refinement)
  useEffect(() => {
    setEditedPlan(plan);
    // Reset editing field when plan updates
    setEditingField(null);
  }, [plan]);
  
  const updateField = (field: keyof ProjectPlan, value: any) => {
    setEditedPlan(prev => ({ ...prev, [field]: value }));
  };
  
  const addFeature = () => {
    updateField('keyFeatures', [...editedPlan.keyFeatures, '']);
  };
  
  const updateFeature = (index: number, value: string) => {
    const updated = [...editedPlan.keyFeatures];
    updated[index] = value;
    updateField('keyFeatures', updated);
  };
  
  const removeFeature = (index: number) => {
    updateField('keyFeatures', editedPlan.keyFeatures.filter((_, i) => i !== index));
  };
  
  return (
    <div className="space-y-6 h-full overflow-y-auto p-1">
      <div className="space-y-4">
        <div>
          <Label className="text-lg font-semibold">Board Name</Label>
          {editingField === 'boardName' ? (
            <div className="flex gap-2 mt-2">
              <Input
                value={editedPlan.boardName}
                onChange={(e) => updateField('boardName', e.target.value)}
                className="flex-1"
              />
              <Button size="sm" onClick={() => setEditingField(null)}>
                <Check className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2 mt-2">
              <p className="text-lg">{editedPlan.boardName}</p>
              <Button size="sm" variant="ghost" onClick={() => setEditingField('boardName')}>
                <Edit2 className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
          <div className="flex items-center justify-between mb-4">
            <Label className="text-lg font-semibold flex items-center gap-2">
              <Github className="w-5 h-5" />
              Connect to GitHub Repository
            </Label>
            <label className="flex items-center gap-2 cursor-pointer">
              <span className="text-sm text-muted-foreground">Enable</span>
              <input
                type="checkbox"
                checked={connectGitHub}
                onChange={(e) => {
                  setConnectGitHub(e.target.checked);
                }}
                className="w-5 h-5 rounded border-gray-300"
              />
            </label>
          </div>
          {connectGitHub && (
            <div className="space-y-3 pt-2 border-t">
              <div className="space-y-3">
                <div>
                  <Label htmlFor="github-owner">Repository Owner</Label>
                  <Input
                    id="github-owner"
                    placeholder="e.g., myusername or myorganization"
                    value={githubOwner}
                    onChange={(e) => setGithubOwner(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="github-repo">Repository Name</Label>
                  <Input
                    id="github-repo"
                    placeholder="e.g., my-awesome-project"
                    value={githubRepo}
                    onChange={(e) => setGithubRepo(e.target.value)}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Connect this board to a GitHub repository for automatic task synchronization and workflow integration.
                </p>
              </div>
            </div>
          )}
        </div>
        
        <div>
          <Label className="text-lg font-semibold">Application Description</Label>
          {editingField === 'applicationDescription' ? (
            <div className="mt-2">
              <Textarea
                value={editedPlan.applicationDescription}
                onChange={(e) => updateField('applicationDescription', e.target.value)}
                rows={4}
                className="w-full"
              />
              <Button size="sm" onClick={() => setEditingField(null)} className="mt-2">
                <Check className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <div className="mt-2">
              <p className="text-muted-foreground">{editedPlan.applicationDescription}</p>
              <Button size="sm" variant="ghost" onClick={() => setEditingField('applicationDescription')}>
                <Edit2 className="w-4 h-4" /> Edit
              </Button>
            </div>
          )}
        </div>
        
        <div>
          <Label className="text-lg font-semibold">Key Features</Label>
          <div className="space-y-2 mt-2">
            {editedPlan.keyFeatures.map((feature, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  value={feature}
                  onChange={(e) => updateFeature(index, e.target.value)}
                  placeholder="Feature description..."
                />
                <Button size="sm" variant="outline" onClick={() => removeFeature(index)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Button size="sm" variant="outline" onClick={addFeature} className="w-full">
              <Plus className="w-4 h-4 mr-2" /> Add Feature
            </Button>
          </div>
        </div>
        
        <Card>
          <CardHeader>
            <Label className="text-lg font-semibold">Architecture Overview</Label>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{editedPlan.architecture}</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <Label className="text-lg font-semibold">Implementation Approach</Label>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{editedPlan.implementationApproach}</p>
          </CardContent>
        </Card>
        
        <div>
          <Label className="text-lg font-semibold mb-3 block">Development Phases</Label>
          {editedPlan.developmentPhases.map((phase, index) => (
            <Card key={index} className="mb-3">
              <CardHeader>
                <h4 className="font-semibold">{phase.phase}</h4>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">{phase.description}</p>
                <div className="flex flex-wrap gap-2">
                  {phase.deliverables.map((deliverable, idx) => (
                    <Badge key={idx} variant="secondary">{deliverable}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {editedPlan.suggestedTasks && (
          <div>
            <Label className="text-lg font-semibold mb-3 block">Suggested Initial Tasks</Label>
            <div className="space-y-2">
              {editedPlan.suggestedTasks.map((task, index) => (
                <Card key={index}>
                  <CardContent className="pt-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium">{task.title}</p>
                        <p className="text-sm text-muted-foreground">{task.description}</p>
                      </div>
                      <Badge variant={
                        task.priority === 'critical' ? 'destructive' :
                        task.priority === 'high' ? 'default' :
                        'secondary'
                      }>
                        {task.priority}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="flex justify-end pt-4 border-t">
        <Button 
          onClick={() => {
            const planWithGitHub = {
              ...editedPlan,
              githubOwner: connectGitHub ? githubOwner : undefined,
              githubRepo: connectGitHub ? githubRepo : undefined,
            };
            onConfirm(planWithGitHub);
          }} 
          disabled={isCreating || (connectGitHub && (!githubOwner || !githubRepo))}
        >
          {isCreating ? 'Creating Board...' : 'Create Board'}
        </Button>
      </div>
    </div>
  );
};