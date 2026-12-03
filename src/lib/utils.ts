import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date) {
  // Use UTC to ensure consistent formatting between server and client
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return dateObj.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

// 두 줄로 표시: "부팀장(팀 4명)\n데이터 ..." / "팀 3명\nNetworkPolicy ..."
export function formatRole(role: string, team: string) {
  const m = role.match(/^(팀장|부팀장)\s*\/\s*(.+)$/);
  return m ? `${m[1]}(팀 ${team})\n${m[2]}` : `팀 ${team}\n${role}`;
}
