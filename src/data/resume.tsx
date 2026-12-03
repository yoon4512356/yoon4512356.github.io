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
    "멈춘 것을 끄기보다, 왜 멈췄는지 먼저 보는 인프라 엔지니어입니다.",
  summary:
    "더존 클라우드 DX Academy에서 6번의 프로젝트를 거치며 Linux 서버 이중화부터 Docker Swarm, 온프레미스 Kubernetes, AWS EKS까지 한 단계씩 올라왔습니다. 최종 프로젝트에서는 하나의 서비스를 Docker → Kubernetes → AWS로 세 번 옮기며 CI/CD 보안 관문, GitOps, 재해복구를 설계하고 실제로 돌려서 검증했습니다. 문제가 생기면 우회하기보다 원인을 확인하고 필요한 만큼만 고치며, 제 작업의 완료 기준은 설정이 아니라 동작 확인입니다.",
  focus: [
    "보안 관문을 갖춘 GitOps 배포 (SonarQube · Trivy · OWASP ZAP → ArgoCD)",
    "Kubernetes 운영과 서비스별 배포 전략 (NetworkPolicy, Argo Rollouts Canary · Blue/Green)",
    "AWS 이관과 재해복구 설계·실측 (EKS, RDS PITR, 교차 리전 재구축)",
    "병목 추적과 성능 개선 (Performance Insights, k6 부하 테스트, Karpenter)",
  ],
  avatarUrl: "/me.png", // public/me.png 에 프로필 사진을 넣으면 표시됩니다 (없으면 이니셜)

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
    email: "", // 이메일을 넣으면 Contact 섹션과 하단 메뉴에 표시됩니다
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
      href: "https://www.douzone.com",
      degree: "클라우드 인프라 과정 수료 · 프로젝트 6회",
      logoUrl: "",
      start: "2026.02",
      end: "2026.08",
    },
    {
      school: "AWS Architecting on AWS",
      href: "https://aws.amazon.com/training/classroom/architecting-on-aws/",
      degree: "AWS 공인 교육과정 이수",
      logoUrl: "",
      start: "2026.06",
      end: "2026.06",
    },
    {
      school: "KH정보교육원",
      href: "https://www.iei.or.kr",
      degree: "정보시스템 구축/운영 기반 정보보안 전문가 양성과정 수료",
      logoUrl: "",
      start: "2024.04",
      end: "2024.09",
    },
    {
      school: "한국방송통신대학교",
      href: "https://www.knou.ac.kr",
      degree: "컴퓨터과학과 학사 (편입/졸업)",
      logoUrl: "",
      start: "2020.09",
      end: "2022.08",
    },
  ],
} as const;
