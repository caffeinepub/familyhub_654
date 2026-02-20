import React, { useState } from "react";
import {
  useDataCounts,
  useClearAllData,
  useGenerateSampleData,
} from "../hooks/useQueries";
import { PageCard } from "./shared/PageCard";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Database,
  Trash2,
  Download,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";

export const SettingsPage: React.FC = () => {
  const { data: counts } = useDataCounts();
  const clearAllData = useClearAllData();
  const generateSampleData = useGenerateSampleData();
  const [isClearing, setIsClearing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleClearData = async () => {
    setIsClearing(true);
    try {
      await clearAllData.mutateAsync();
      toast.success("All data cleared successfully");
    } catch (error) {
      toast.error("Failed to clear data");
      console.error(error);
    } finally {
      setIsClearing(false);
    }
  };

  const handleGenerateSampleData = async () => {
    setIsGenerating(true);
    try {
      await generateSampleData.mutateAsync();
      toast.success("Sample data generated successfully");
    } catch (error) {
      toast.error("Failed to generate sample data");
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-medium text-foreground">Settings</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your family data and preferences
        </p>
      </div>

      {/* Data Overview */}
      <PageCard title="Data Overview" subtitle="Current data statistics">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Family Members</span>
                <span className="font-medium text-foreground">
                  {counts ? Number(counts.members) : 0}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Mood Entries</span>
                <span className="font-medium text-foreground">
                  {counts ? Number(counts.moodEntries) : 0}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Calendar Events</span>
                <span className="font-medium text-foreground">
                  {counts ? Number(counts.events) : 0}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Chores</span>
                <span className="font-medium text-foreground">
                  {counts ? Number(counts.chores) : 0}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Meal Options</span>
                <span className="font-medium text-foreground">
                  {counts ? Number(counts.meals) : 0}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shopping Items</span>
                <span className="font-medium text-foreground">
                  {counts ? Number(counts.shoppingItems) : 0}
                </span>
              </div>
            </div>
          </div>
        </div>
      </PageCard>

      {/* Data Management */}
      <PageCard
        title="Data Management"
        subtitle="Generate sample data or clear all data"
      >
        <div className="space-y-6">
          {/* Sample Data */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-primary mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-foreground">
                  Generate Sample Data
                </h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Populate your family with sample members, moods, events,
                  chores, meals, and shopping items to explore the app.
                </p>
              </div>
            </div>
            <Button
              onClick={handleGenerateSampleData}
              disabled={isGenerating}
              className="w-full md:w-auto"
            >
              <Download className="w-4 h-4 mr-2" />
              {isGenerating ? "Generating..." : "Generate Sample Data"}
            </Button>
          </div>

          {/* Usage Stats */}
          <div className="space-y-3 pt-4 border-t border-border">
            <h4 className="font-medium text-foreground flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              Usage Statistics
            </h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Members</span>
                  <span className="text-muted-foreground">
                    {counts ? Number(counts.members) : 0} / 10
                  </span>
                </div>
                <Progress
                  value={Math.min((Number(counts?.members || 0) / 10) * 100, 100)}
                  className="h-2"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Mood Entries</span>
                  <span className="text-muted-foreground">
                    {counts ? Number(counts.moodEntries) : 0} / 100
                  </span>
                </div>
                <Progress
                  value={Math.min((Number(counts?.moodEntries || 0) / 100) * 100, 100)}
                  className="h-2"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Events</span>
                  <span className="text-muted-foreground">
                    {counts ? Number(counts.events) : 0} / 50
                  </span>
                </div>
                <Progress
                  value={Math.min((Number(counts?.events || 0) / 50) * 100, 100)}
                  className="h-2"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Chores</span>
                  <span className="text-muted-foreground">
                    {counts ? Number(counts.chores) : 0} / 100
                  </span>
                </div>
                <Progress
                  value={Math.min((Number(counts?.chores || 0) / 100) * 100, 100)}
                  className="h-2"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Meals</span>
                  <span className="text-muted-foreground">
                    {counts ? Number(counts.meals) : 0} / 50
                  </span>
                </div>
                <Progress
                  value={Math.min((Number(counts?.meals || 0) / 50) * 100, 100)}
                  className="h-2"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Shopping Items</span>
                  <span className="text-muted-foreground">
                    {counts ? Number(counts.shoppingItems) : 0} / 50
                  </span>
                </div>
                <Progress
                  value={Math.min((Number(counts?.shoppingItems || 0) / 50) * 100, 100)}
                  className="h-2"
                />
              </div>
            </div>
          </div>

          {/* Clear Data */}
          <div className="space-y-3 pt-4 border-t border-border">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-foreground">Clear All Data</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Permanently delete all family data except the admin member.
                  This action cannot be undone.
                </p>
              </div>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="destructive"
                  disabled={isClearing}
                  className="w-full md:w-auto"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All Data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete
                    all family members (except admin), mood entries, events,
                    chores, meals, and shopping items.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleClearData}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    {isClearing ? "Clearing..." : "Yes, clear all data"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </PageCard>
    </div>
  );
};
