"use client";

import { ArrowDownAZ, CalendarClock, LucideIcon } from "lucide-react";

import { useGameFilterContext } from "@/contexts/GameFilterContext";
import { GameSort, isGameSort } from "@/lib/games/sortGames";
import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/ui/ToggleGroup";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/Tooltip";

const options: { value: GameSort; label: string; tooltip: string; icon: LucideIcon }[] = [
    { value: "launch", label: "Launch time", tooltip: "Sort by launch time", icon: CalendarClock },
    { value: "az", label: "A–Z", tooltip: "Sort A–Z", icon: ArrowDownAZ },
];

export const GameSortToggle = ({
    compact = false,
    className,
}: {
    compact?: boolean;
    className?: string;
}) => {
    const { sort, setSort } = useGameFilterContext();

    return (
        <ToggleGroup
            type="single"
            variant="outline"
            aria-label="Sort games"
            className={cn("w-auto shrink-0", className)}
            value={sort}
            onValueChange={(value) => isGameSort(value) && setSort(value)}
        >
            {options.map(({ value, label, tooltip, icon: Icon }) =>
                compact ? (
                    <ToggleGroupItem
                        key={value}
                        value={value}
                        className="relative flex-none"
                        aria-label={tooltip}
                        data-sa-click={`sort-${value}`}
                    >
                        {/* Tooltip sits inside: TooltipTrigger asChild would overwrite the item's data-state */}
                        <Tooltip delayDuration={500}>
                            <TooltipTrigger asChild>
                                <span className="inline-flex items-center after:absolute after:inset-0">
                                    <Icon />
                                </span>
                            </TooltipTrigger>
                            <TooltipContent side="bottom" sideOffset={8}>
                                {tooltip}
                            </TooltipContent>
                        </Tooltip>
                    </ToggleGroupItem>
                ) : (
                    <ToggleGroupItem
                        key={value}
                        value={value}
                        className="flex-none px-3"
                        data-sa-click={`sort-${value}`}
                    >
                        <Icon />
                        {label}
                    </ToggleGroupItem>
                ),
            )}
        </ToggleGroup>
    );
};

export const GameSortControls = ({ className }: { className?: string }) => (
    <div
        className={cn(
            "border-border mb-6 flex flex-wrap items-center justify-between gap-3 border-b px-6 pb-4 lg:px-0",
            className,
        )}
    >
        <span className="text-sm">Sort by</span>
        <GameSortToggle />
    </div>
);
