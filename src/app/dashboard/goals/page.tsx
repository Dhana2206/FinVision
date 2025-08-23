"use client";

import { useState } from "react";
import { PlusCircle, Goal as GoalIcon, Calendar as CalendarIcon, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { MOCK_GOALS } from "@/lib/data";
import { Goal } from "@/lib/types";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
};

const AddGoalForm = ({ setOpen }: { setOpen: (open: boolean) => void }) => {
  const [date, setDate] = useState<Date>();

  return (
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="name" className="text-right">
          Goal Name
        </Label>
        <Input id="name" placeholder="e.g., Vacation Fund" className="col-span-3" />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="targetAmount" className="text-right">
          Target Amount
        </Label>
        <Input id="targetAmount" type="number" placeholder="1000.00" className="col-span-3" />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="targetDate" className="text-right">
          Target Date
        </Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant={"outline"}
              className={cn(
                "col-span-3 justify-start text-left font-normal",
                !date && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, "PPP") : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
      <DialogFooter>
        <Button onClick={() => setOpen(false)} type="submit">Save Goal</Button>
      </DialogFooter>
    </div>
  );
};

const AddGoalDialog = () => {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="h-8 gap-1">
          <PlusCircle className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            Create Goal
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a New Savings Goal</DialogTitle>
          <DialogDescription>
            Define your financial target and start saving today.
          </DialogDescription>
        </DialogHeader>
        <AddGoalForm setOpen={setOpen} />
      </DialogContent>
    </Dialog>
  );
};

const GoalCard = ({ goal }: { goal: Goal }) => {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const daysLeft = Math.ceil((goal.targetDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{goal.name}</CardTitle>
          <GoalIcon className="h-6 w-6 text-primary" />
        </div>
        <CardDescription>
          Target: {format(goal.targetDate, "MMM d, yyyy")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4">
          <div className="flex justify-between items-end mb-1">
            <span className="text-2xl font-bold text-primary">
              {formatCurrency(goal.currentAmount)}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              of {formatCurrency(goal.targetAmount)}
            </span>
          </div>
          <Progress value={progress} aria-label={`${progress.toFixed(0)}% saved`} />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between text-sm text-muted-foreground">
        <span>{progress.toFixed(1)}% Complete</span>
        <span>{daysLeft > 0 ? `${daysLeft} days left` : "Date passed"}</span>
      </CardFooter>
    </Card>
  );
};

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(MOCK_GOALS);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Savings Goals</h1>
          <p className="text-muted-foreground">
            Create and track your financial goals to stay motivated.
          </p>
        </div>
        <AddGoalDialog />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal) => (
          <GoalCard key={goal.id} goal={goal} />
        ))}
      </div>
    </div>
  );
}
