import { Users } from "lucide-react";
import { getWaitlistStats } from "@/app/actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export async function ProgressSection() {
  const { count, goal } = await getWaitlistStats();
  const progressPercentage = (count / goal) * 100;

  return (
    <Card className="w-full max-w-md animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-400 fill-mode-backwards">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <Users className="h-5 w-5 text-primary" />
          <span>Join the Revolution</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 pt-0">
        <Progress value={progressPercentage} aria-label={`${Math.round(progressPercentage)}% towards goal`} />
        <p className="text-sm text-muted-foreground">
          <span className="font-bold text-foreground">{count.toLocaleString()}</span> out
          of <span className="font-bold text-foreground">{goal.toLocaleString()}</span>{" "}
          pioneers have already joined.
        </p>
      </CardContent>
    </Card>
  );
}
