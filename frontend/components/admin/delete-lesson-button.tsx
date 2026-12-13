"use client";

import * as React from "react";
import { Trash2 } from "lucide-react";
import { deleteLessonAction } from "@/actions/courses";
import { Button } from "@/components/ui/button";

interface DeleteLessonButtonProps {
  lessonId: string;
  courseId: string;
  labels: { delete: string; confirm: string; cancel: string };
}

export function DeleteLessonButton({ lessonId, courseId, labels }: DeleteLessonButtonProps) {
  const [confirming, setConfirming] = React.useState(false);

  if (!confirming) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        className="text-muted-foreground hover:text-destructive"
        aria-label={labels.delete}
        title={labels.delete}
        onClick={() => setConfirming(true)}
      >
        <Trash2 className="size-3.5" />
      </Button>
    );
  }

  return (
    <form action={deleteLessonAction} className="inline-flex items-center gap-1">
      <input type="hidden" name="lessonId" value={lessonId} />
      <input type="hidden" name="courseId" value={courseId} />
      <Button type="submit" variant="destructive" size="sm">
        {labels.confirm}
      </Button>
      <Button type="button" variant="ghost" size="sm" onClick={() => setConfirming(false)}>
        {labels.cancel}
      </Button>
    </form>
  );
}
