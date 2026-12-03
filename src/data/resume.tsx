import { Icons } from "@/components/icons";
import { HomeIcon, FolderGit2Icon } from "lucide-react";

// ─────────────────────────────────────────────────────────────
// 포트폴리오 내용은 대부분 이 파일 하나만 고치면 됩니다.
// "TODO"라고 표시된 곳을 실제 내용으로 바꿔주세요.
// 프로젝트 상세 내용은 content/projects/*.mdx 에 있습니다.
// ─────────────────────────────────────────────────────────────

export const DATA = {
  name: "Yoou", // TODO: 한글 이름 (예: "윤OO")
  initials: "Y",
  url: "https://yoon4512356.github.io",
  location: "Seoul, Korea", // TODO
  role: "Cloud & DevOps Engineer",
  description:
    "온프레미스 Kubernetes부터 AWS EKS까지, 안정적으로 돌아가는 인프라를 설계하고 운영하는 엔지니어입니다.",
  summary:
    "6개월 클라우드 인프라 교육과정에서 Kubespray 기반 멀티 노드 Kubernetes 클러스터 구축, Harbor 프라이빗 레지스트리 연동, Docker Swarm 위 Prometheus·Grafana 모니터링 스택 운영, 온프레미스 → EKS 마이그레이션 설계를 경험했습니다. 장애가 나면 로그와 설정을 끝까지 따라가서 원인을 찾고, 해결 과정을 문서로 남기는 것을 중요하게 생각합니다.", // TODO: 본인 표현으로 다듬기
  focus: [
    "Kubernetes 클러스터 구축·운영 (Kubespray, CNI, Ingress, NetworkPolicy)",
    "AWS 네트워크·아키텍처 설계 (VPC, EKS, RDS/Aurora)",
    "컨테이너 레지스트리·CI/CD 파이프라인 구성",
    "Prometheus·Grafana 기반 모니터링과 알림 구성",
  ],
  avatarUrl: "/me.png", // TODO: public/me.png 에 프로필 사진 넣기 (없으면 이니셜 표시)

  // 카테고리별 기술 스택
  skillGroups: [
    {
      category: "Cloud & OS",
      items: ["AWS (EKS, VPC, EC2, RDS/Aurora, ECR)", "Linux (Ubuntu)", "WSL"],
    },
    {
      category: "Container & Orchestration",
      items: ["Kubernetes", "Kubespray", "Docker", "Docker Swarm", "Harbor", "Calico", "MetalLB"],
    },
    {
      category: "CI/CD & IaC",
      items: ["GitHub Actions", "TODO: Jenkins / ArgoCD / Terraform 등 사용한 것"],
    },
    {
      category: "Data & Messaging",
      items: ["Kafka", "MariaDB", "MongoDB"],
    },
    {
      category: "Monitoring & Observability",
      items: ["Prometheus", "Grafana", "Grafana Alloy", "cAdvisor"],
    },
    {
      category: "Language & Web",
      items: ["Python", "FastAPI", "React", "Nginx"],
    },
  ],

  certifications: [
    {
      name: "CKA (Certified Kubernetes Administrator)",
      issuer: "CNCF / The Linux Foundation",
      date: "2026", // TODO: 취득 연월
      href: "", // TODO: Credly 배지 링크
    },
    // TODO: 다른 자격증 (예: AWS SAA, 정보처리기사 등)
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#projects", icon: FolderGit2Icon, label: "Projects" },
  ],

  contact: {
    email: "TODO@example.com", // TODO
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/yoon4512356",
        icon: Icons.github,
        navbar: true,
      },
      // TODO: 링크드인이 있으면 주석 해제
      // LinkedIn: {
      //   name: "LinkedIn",
      //   url: "https://www.linkedin.com/in/TODO",
      //   icon: Icons.linkedin,
      //   navbar: true,
      // },
      email: {
        name: "Email",
        url: "mailto:TODO@example.com", // TODO
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  education: [
    {
      school: "더존비즈온 클라우드 인프라 교육과정",
      href: "https://www.douzone.com", // TODO: 과정 페이지 링크
      degree: "클라우드 인프라 엔지니어 과정 (6개월)",
      logoUrl: "",
      start: "2026.02", // TODO
      end: "2026.08",
    },
    {
      school: "TODO: 대학교",
      href: "#",
      degree: "TODO: 전공 / 학위",
      logoUrl: "",
      start: "TODO",
      end: "TODO",
    },
  ],

  hackathons: [
    {
      title: "당당 (Zero) — 편의점 식품 표시 검증 서비스",
      dates: "TODO: 대회 날짜",
      location: "TODO: 대회명 / 장소",
      description:
        "편의점 식품의 '제로 슈거', '저당' 같은 표시가 국내 식품 표시 기준을 실제로 충족하는지 확인해 주는 서비스. 영양성분표 사진 분석과 AI 기반 기준 대조 기능을 구성했습니다.",
      image: "",
      win: "", // TODO: 수상했다면 입력
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://zerodang.org",
        },
        // TODO: GitHub 링크
      ],
    },
  ],
} as const;
