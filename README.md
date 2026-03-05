# Node.js Backend

이 프로젝트는 `Express` 기반의 간단한 Node.js 백엔드 스타터입니다.

## 실행 방법

1. 패키지 설치

```bash
npm install
```

2. 환경 변수 파일 생성

`.env.example`을 참고해 `.env` 파일을 생성합니다.

```bash
cp .env.example .env
```

3. 개발 서버 실행

```bash
npm run dev
```

4. 프로덕션 모드 실행

```bash
npm start
```

## 기본 엔드포인트

- `GET /` : 서버 동작 여부 확인 (JSON 메시지 반환)

