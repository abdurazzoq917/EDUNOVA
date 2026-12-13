"use client";

import * as React from "react";
import { Trash2 } from "lucide-react";
import { deleteCourseAction } from "@/actions/courses";
import { Button } from "@/components/ui/button";

interface DeleteCourseButtonProps {
  id: string;
  labels: { delete: string; confirm: string; cancel: string };
}

export function DeleteCourseButton({ id, labels }: DeleteCourseButtonProps) {
  const [confirming, setConfirming] = React.useState(false);

  if (!confirming) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
        onClick={() => setConfirming(true)}
      >
        <Trash2 className="size-3.5" />
        {labels.delete}
      </Button>
    );
  }

  return (
    <form action={deleteCourseAction} className="inline-flex items-center gap-1">
      <input type="hidden" name="id" value={id} />
      <Button type="submit" variant="destructive" size="sm">
        {labels.confirm}
      </Button>
      <Button type="button" variant="ghost" size="sm" onClick={() => setConfirming(false)}>
        {labels.cancel}
      </Button>
    </form>
  );
}
