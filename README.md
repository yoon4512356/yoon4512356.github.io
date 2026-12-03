# yoon4512356.github.io

Cloud & DevOps 포트폴리오 — https://yoon4512356.github.io

Next.js 16 + Tailwind CSS v4 정적 사이트를 GitHub Actions로 빌드해서 GitHub Pages에 배포합니다.
디자인은 [dillionverma/portfolio](https://github.com/dillionverma/portfolio) (MIT) 템플릿을 기반으로 했습니다.

## 내용 수정하는 곳

| 수정할 내용 | 파일 |
|---|---|
| 이름, 소개, 스킬, 자격증, 학력, 해커톤, 연락처 | `src/data/resume.tsx` |
| 프로젝트 카드 + 상세 페이지 | `content/projects/*.mdx` (파일 하나 = 프로젝트 하나) |
| 프로필 사진 | `public/me.png` |
| 아키텍처 다이어그램 | `public/projects/*.png` → mdx 상단에 `image: /projects/파일명.png` |

`TODO`로 검색하면 채워야 할 곳이 다 나옵니다.

### 프로젝트 추가

`content/projects/`에 mdx 파일을 하나 만들고 상단(frontmatter)을 채우면 메인 카드와 상세 페이지가 자동으로 생깁니다. `order` 숫자가 작을수록 앞에 나옵니다.

## 로컬 실행

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # out/ 에 정적 파일 생성
```

## 배포

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 빌드 후 Pages에 배포합니다.
처음 한 번은 레포 **Settings → Pages → Source를 `GitHub Actions`**로 설정해야 합니다.
