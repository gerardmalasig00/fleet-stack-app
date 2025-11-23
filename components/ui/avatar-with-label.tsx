import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Skeleton } from "./skeleton";
interface AvatarWithLabelProps {
  name: string;
  subtitle: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  loading?: boolean;
}

const AvatarWithLabel = ({
  name,
  subtitle,
  src,
  size = "md",
  className,
  loading = false,
}: AvatarWithLabelProps) => {
  const initials = name
    .split(" ")
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const sizeMap: Record<typeof size, string> = {
    sm: "w-6 h-6 text-sm",
    md: "w-8 h-8 text-base",
    lg: "w-10 h-10 text-lg",
  };
  return (
    <div
      className={`flex items-center gap-3 border shadox-xs p-2 rounded-lg ${className}`}
    >
      <div className={`shrink-0 ${sizeMap[size]}`}>
        {loading ? (
          <Skeleton className={`${sizeMap[size]} rounded-full`} />
        ) : (
          <Avatar>
            {src ? (
              <AvatarImage src={src} alt={name} />
            ) : (
              <AvatarFallback>{initials}</AvatarFallback>
            )}
          </Avatar>
        )}
      </div>
      <div className="min-w-0">
        <div className="text-sm font-semibold leading-tight truncate">
          {loading ? "Loading..." : name}
        </div>
        {subtitle && (
          <div className="text-xs text-slate-500 leading-tight truncate">
            {loading ? "Loading..." : subtitle}
          </div>
        )}
      </div>
    </div>
  );
};

export default AvatarWithLabel;
