/* eslint-disable @next/next/no-img-element */
import { Database, Infinity as InfinityIcon } from "lucide-react";
import { Python } from "@/components/ui/svgs/python";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Linux } from "@/components/ui/svgs/linux";

const cls = "size-3.5 shrink-0";

export function SkillChipIcon({ name }: { name: string }) {
  switch (name) {
    case "Linux":
      return <Linux className={`${cls} text-foreground`} />;
    case "DB":
      return <Database className={`${cls} text-sky-600`} strokeWidth={2.2} />;
    case "Docker":
      return <Docker className={cls} />;
    case "Kubernetes":
      return <Kubernetes className={cls} />;
    case "Python":
      return <Python className={cls} />;
    case "AWS":
      return <img src="/icons/aws.png" alt="" className={`${cls} rounded-[3px]`} />;
    case "CI/CD":
      return <InfinityIcon className={`${cls} text-violet-600`} strokeWidth={2.4} />;
    default:
      return null;
  }
}
