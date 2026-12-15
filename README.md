# Trend Board

기술 트렌드 링크를 저장하고, 태그로 걸러 보고, 마크다운 파일로 내보내는 작은 웹앱입니다.
Next.js, MongoDB, Docker를 실습하려고 만들었고, `docker compose up` 한 번으로 앱과 DB가 같이 실행됩니다.

## 스크린샷

![목록 화면](docs/screenshot.png)
![태그 필터](docs/screenshot-filter.png)

## 기능

- 링크 저장 (제목, URL, 메모, 태그)
- 수정, 삭제
- 태그별 필터링
- 마크다운(.md) 내보내기 (태그 필터가 걸려 있으면 해당 태그만)

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| Frontend | Next.js (App Router), React, Tailwind CSS |
| Backend | Next.js Route Handlers (REST API) |
| Database | MongoDB 7 |
| Infra | Docker, Docker Compose (multi-stage build) |

## 실행 방법

Docker Desktop이 설치되어 있어야 합니다.

```bash
git clone https://github.com/song-eunji/trend-board.git
cd trend-board
docker compose up --build -d
```

브라우저에서 http://localhost:3000 을 엽니다.
종료는 `docker compose down`입니다. 저장한 데이터는 Docker volume(`mongo-data`)에 남습니다.

## API

| Method | Path | 설명 |
| --- | --- | --- |
| GET | `/api/links` | 링크 목록 조회 (최신순) |
| POST | `/api/links` | 링크 추가 |
| PUT | `/api/links/:id` | 링크 수정 |
| DELETE | `/api/links/:id` | 링크 삭제 |
| GET | `/api/links/export?tag=` | 마크다운 파일 내려받기 |

## 프로젝트 구조

```
app/
  page.js                  # 목록, 입력 폼, 태그 필터 화면
  api/links/route.js       # 목록 조회, 추가
  api/links/[id]/route.js  # 수정, 삭제
  api/links/export/route.js # 마크다운 내보내기
lib/mongodb.js             # MongoDB 연결 (환경변수 MONGODB_URI)
Dockerfile                 # 3단계 빌드 (deps, builder, runner)
docker-compose.yml         # app + mongo
```

## 배운 점

- Dockerfile을 multi-stage로 나눠 최종 이미지에는 빌드 결과물(standalone)만 담았습니다.
- 빌드 시점에 DB에 연결되지 않도록 연결 코드를 함수로 감싸 요청이 올 때 연결하게 했습니다.
- 컨테이너끼리는 `localhost`가 아니라 서비스 이름(`mongo`)으로 접속해야 한다는 점을 확인했습니다.