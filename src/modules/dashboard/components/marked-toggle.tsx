"use client";
import { toggleStarMarked } from "../actions";
import type React from "react";
import { Button } from "@/components/ui/button";
import { StarIcon, StarOffIcon } from "lucide-react";
import { useState, useEffect, forwardRef } from "react";
import { toast } from "sonner";

interface MarkedToggleButtonProps extends React.ComponentPropsWithoutRef<
  typeof Button
> {
  markedForRevision: boolean;
  id: string;
}

const MarkedToggleButton = forwardRef<
  HTMLButtonElement,
  MarkedToggleButtonProps
>(({ markedForRevision, onClick, className, children, id, ...props }, ref) => {
 

  const [isMarked, setIsMarked] = useState(markedForRevision);

 
  useEffect(() => {
    setIsMarked(markedForRevision);
  }, [markedForRevision]);

  const [loading, setLoading] = useState(false);

  const handleToggle = async (event: React.MouseEvent<HTMLButtonElement>) => {
    if (loading) return;
    onClick?.(event);

    setIsMarked((prev) => !prev);
    const newMarkedState = !isMarked;
    setLoading(true);

    try {
      const res = await toggleStarMarked(id, newMarkedState);
      if (res.success) {
        toast.success(
          newMarkedState ? "Added to Favorites" : "Removed from Favorites",
        );
      } else {
        setIsMarked(!newMarkedState); // Revert state on failure
        toast.error(res.error || "Failed to update favorite status");
      }
    } catch (error) {
      console.error("Failed to toggle mark for revision:", error);
      setIsMarked(!newMarkedState); // Revert state on error
      toast.error("An error occurred while toggling favorite status.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <Button
      disabled={loading}
      ref={ref}
      variant="ghost"
      className={`flex items-center justify-start w-full px-2 py-1.5 text-sm rounded-md cursor-pointer ${className}`}
      onClick={handleToggle}
      {...props}
    >
      {isMarked ? (
        <StarIcon size={16} className="text-red-500 mr-2" />
      ) : (
        <StarOffIcon size={16} className="text-gray-500 mr-2" />
      )}
      {children || (isMarked ? "Remove Favorite" : "Add to Favorite")}
    </Button>
  );
});

export default MarkedToggleButton;
