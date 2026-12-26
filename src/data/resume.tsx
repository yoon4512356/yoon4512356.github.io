import { Icons } from "@/components/icons";
import { HomeIcon, FolderGit2Icon } from "lucide-react";

// ─────────────────────────────────────────────────────────────
// 포트폴리오 내용은 대부분 이 파일 하나만 고치면 됩니다.
// 프로젝트 상세 내용은 content/projects/*.mdx 에 있습니다.
// ─────────────────────────────────────────────────────────────

export const DATA = {
  name: "최윤경",
  initials: "YK",
  url: "https://yoon4512356.github.io",
  location: "Seoul, Korea",
  role: "Infra / DevOps Engineer",
  description:
    "온프레미스 Kubernetes부터 AWS EKS까지,\n안정적으로 돌아가는 인프라를 설계하고 운영하는 엔지니어입니다.",
  heroSkills: ["Linux", "DB", "Python", "Docker", "Kubernetes", "AWS", "CI/CD"],
  avatarUrl: "/me.jpg", // 프로필 사진 (public/me.jpg)

  skillGroups: [
    {
      category: "Cloud & IaC",
      items: ["AWS EKS", "RDS", "S3", "Lambda", "SQS", "EventBridge", "Bedrock", "AWS Backup", "AWS FIS", "Terraform"],
    },
    {
      category: "Container & Orchestration",
      items: ["Kubernetes", "Docker", "Docker Swarm", "Karpenter", "Istio", "Velero", "Harbor"],
    },
    {
      category: "CI/CD & Security",
      items: ["Jenkins", "GitLab CI", "ArgoCD", "Argo Rollouts", "SonarQube", "Trivy", "OWASP ZAP", "Sealed Secrets"],
    },
    {
      category: "Monitoring & Testing",
      items: ["Prometheus", "Grafana", "Loki", "Tempo", "Grafana Alloy", "cAdvisor", "k6", "Locust"],
    },
    {
      category: "OS & Network",
      items: ["Linux (Rocky, Ubuntu)", "HAProxy", "Keepalived", "iptables", "Shell Script"],
    },
    {
      category: "Data & Language",
      items: ["PostgreSQL (pgvector)", "MariaDB", "MongoDB", "Redis", "Apache Kafka", "Python"],
    },
  ],

  certifications: [
    {
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      date: "2026.12",
      href: "",
    },
    {
      name: "CKA (Certified Kubernetes Administrator)",
      issuer: "CNCF",
      date: "2026.09",
      href: "", // Credly 배지 링크가 있으면 넣어주세요
    },
    {
      name: "리눅스마스터 2급",
      issuer: "한국정보통신진흥협회",
      date: "2026.04",
      href: "",
    },
    {
      name: "SQL개발자 (SQLD)",
      issuer: "한국데이터베이스진흥센터",
      date: "2021.12",
      href: "",
    },
  ],

  awards: [
    {
      name: "더존 클라우드 DX Academy 장려상",
      issuer: "더존비즈온",
      date: "2026.08",
    },
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#projects", icon: FolderGit2Icon, label: "Projects" },
  ],

  contact: {
    email: "", // TODO: 이메일
    tel: "", // TODO: 전화번호 (예: 010-0000-0000)
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/yoon4512356",
        icon: Icons.github,
        navbar: true,
      },
      Notion: {
        name: "Notion Portfolio",
        url: "https://app.notion.com/p/3e847cb62b3780789d2fd1771bd65420",
        icon: Icons.notion,
        navbar: true,
      },
    },
  },

  education: [
    {
      school: "더존 클라우드 DX Academy",
      type: "training",
      href: "https://www.douzone.com",
      degree: "클라우드 인프라 과정 수료 · 프로젝트 6회",
      logoUrl: "",
      start: "2026.02",
      end: "2026.08",
    },
    {
      school: "KH정보교육원",
      type: "training",
      href: "https://www.iei.or.kr",
      degree: "정보시스템 구축/운영 기반 정보보안 전문가 양성과정 수료",
      logoUrl: "",
      start: "2024.04",
      end: "2024.09",
    },
    {
      school: "한국방송통신대학교",
      type: "university",
      href: "https://www.knou.ac.kr",
      degree: "컴퓨터과학과 학사 (편입/졸업)",
      logoUrl: "",
      start: "2020.09",
      end: "2022.08",
    },
  ],
} as const;
