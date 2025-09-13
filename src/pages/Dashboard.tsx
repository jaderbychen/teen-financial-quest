import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useFinancialPlans } from '@/hooks/useFinancialPlans';
import Header from '@/components/Header';
import ProtectedRoute from '@/components/ProtectedRoute';
import { Trash2, Eye, Calendar, Target } from 'lucide-react';
import { format } from 'date-fns';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { plans, loading, deletePlan, getPlanProgress } = useFinancialPlans();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [planToDelete, setPlanToDelete] = useState<string | null>(null);

  const handleDeletePlan = async () => {
    if (planToDelete) {
      await deletePlan(planToDelete);
      setDeleteDialogOpen(false);
      setPlanToDelete(null);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'savings':
        return '💰';
      case 'credit':
        return '📈';
      case 'investment':
        return '🎯';
      default:
        return '📋';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'savings':
        return 'bg-pink-pastel/20 border-pink-pastel/50';
      case 'credit':
        return 'bg-yellow-pastel/20 border-yellow-pastel/50';
      case 'investment':
        return 'bg-blue-pastel/20 border-blue-pastel/50';
      default:
        return 'bg-muted border-border';
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background">
          <Header />
          <div className="container mx-auto px-4 py-8">
            <div className="text-center">
              <div className="animate-pulse">Loading your dashboard...</div>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Your Financial Dashboard</h1>
            <p className="text-muted-foreground">
              Track your progress and manage your saved financial plans
            </p>
          </div>

          {/* Stats Cards */}
          {plans.length > 0 && (
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Plans</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{plans.length}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Completed Plans</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {plans.filter(plan => getPlanProgress(plan.id).percentage === 100).length}
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Progress</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {plans.length > 0 
                      ? Math.round(plans.reduce((acc, plan) => acc + getPlanProgress(plan.id).percentage, 0) / plans.length)
                      : 0}%
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Plans Grid */}
          {plans.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <div className="text-6xl mb-4">🎯</div>
                <h3 className="text-lg font-semibold mb-2">No saved plans yet</h3>
                <p className="text-muted-foreground mb-6">
                  Create your first financial plan to start tracking your progress
                </p>
                <Button onClick={() => navigate('/challenge')}>
                  Start Your First Challenge
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plans.map((plan) => {
                const progress = getPlanProgress(plan.id);
                return (
                  <Card key={plan.id} className={`${getCategoryColor(plan.category)} transition-all hover:shadow-card`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{getCategoryIcon(plan.category)}</span>
                          <div>
                            <CardTitle className="text-lg">{plan.plan_name}</CardTitle>
                            <CardDescription className="capitalize">
                              {plan.category} Plan
                            </CardDescription>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{progress.percentage}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${progress.percentage}%` }}
                          />
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {progress.completed} of {progress.total} steps completed
                        </div>
                      </div>

                      {/* Created Date */}
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {format(new Date(plan.created_at), 'MMM d, yyyy')}
                      </div>

                      {/* Notes */}
                      {plan.notes && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {plan.notes}
                        </p>
                      )}

                      {/* Actions */}
                      <div className="flex gap-2 pt-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => navigate('/plan', { state: { savedPlan: plan } })}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Plan
                        </Button>
                        
                        <Dialog open={deleteDialogOpen && planToDelete === plan.id} onOpenChange={setDeleteDialogOpen}>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setPlanToDelete(plan.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Delete Plan</DialogTitle>
                              <DialogDescription>
                                Are you sure you want to delete "{plan.plan_name}"? This action cannot be undone.
                              </DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
                                Cancel
                              </Button>
                              <Button variant="destructive" onClick={handleDeletePlan}>
                                Delete
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default Dashboard;