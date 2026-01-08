// components/ui/verification-badge.tsx
import React from "react";

type VerificationStatus = "verified" | "pending" | "rejected";

interface Props {
  status: VerificationStatus | string;
  size?: "sm" | "md" | "lg";
}

export const VerificationBadge: React.FC<Props> = ({ status, size = "sm" }) => {
  let bgColor = "";
  let textColor = "";
  let label = "";

  switch (status) {
    case "verified":
      bgColor = "bg-green-100";
      textColor = "text-green-800";
      label = "Verified";
      break;
    case "pending":
      bgColor = "bg-yellow-100";
      textColor = "text-yellow-800";
      label = "Pending";
      break;
    case "rejected":
      bgColor = "bg-red-100";
      textColor = "text-red-800";
      label = "Rejected";
      break;
    default:
      bgColor = "bg-gray-100";
      textColor = "text-gray-700";
      label = status;
      break;
  }

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
    lg: "px-3 py-1.5 text-base",
  };

  return (
    <span
      className={`${bgColor} ${textColor} ${sizeClasses[size]} font-medium rounded-full`}
    >
      {label}
    </span>
  );
};
