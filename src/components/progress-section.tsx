import { Users } from "lucide-react";
import { getWaitlistStats } from "@/app/actions";
import { Progress } from "@/components/ui/progress";

export async function ProgressSection() {
  const { count, goal } = await getWaitlistStats();
  const progressPercentage = (count / goal) * 100;

  return (
    <div className="w-full max-w-md animate-in fade-in-0 slide-in-from-bottom-5 duration-500 delay-400 fill-mode-backwards">
      <div className="space-y-2">
        <Progress value={progressPercentage} aria-label={`${Math.round(progressPercentage)}% towards goal`} />
        <p className="text-sm text-muted-foreground flex items-center gap-2">
          <Users className="h-4 w-4" />
          <span>
            <span className="font-bold text-foreground">{count.toLocaleString()}</span> out
            of <span className="font-bold text-foreground">{goal.toLocaleString()}</span>{" "}
            pioneers have already joined.
          </span>
        </p>
      </div>
    </div>
  );
}
