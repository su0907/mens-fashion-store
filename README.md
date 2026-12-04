# 👔 남성 의류 쇼핑몰 (Men's Fashion Store)

React와 Node.js(Express), MySQL로 만든 남성 의류 쇼핑몰 웹사이트입니다.
첫 소프트웨어 프로젝트로 회원가입부터 장바구니, 카카오페이 결제까지 쇼핑몰의 기본 흐름을 직접 구현했습니다.

## 주요 기능
- **회원**: 회원가입(아이디 중복 확인, 주소 입력), 로그인, JWT 토큰 검증, 마이페이지
- **상품**: 카테고리별 목록(아우터, 상의, 하의, 신발, 액세서리), 신상품과 베스트, 상품 상세
- **장바구니**: 담기, 수량 및 색상 변경, 삭제
- **결제**: 카카오페이 결제 연동(성공, 실패, 취소 처리), 결제 후 재고 차감
- **게시판**

## 기술 스택
| 구분 | 기술 |
|---|---|
| Frontend | React, React Router, Axios |
| Backend | Node.js, Express, JWT |
| Database | MySQL |
| 외부 API | 카카오페이 결제 API |

## 폴더 구조
```
mens-fashion-store/
├── first-sw-project/   # React 프론트엔드
├── signup-backend/     # Express API 서버
│   └── routes/api.js   # 회원, 상품, 장바구니, 결제 API
└── dumps/Market/       # MySQL 테이블 구조 (+ 상품 샘플 데이터)
```

## API
| Method | URL | 설명 |
|---|---|---|
| POST | `/signup`, `/signup/check-id` | 회원가입, 아이디 중복 확인 |
| POST | `/login` | 로그인 (JWT 발급) |
| GET | `/verify-token`, `/user` | 토큰 검증, 사용자 정보 |
| GET | `/products`, `/products/:id` | 상품 목록, 상세 |
| PUT | `/products/:productId/stock` | 재고 변경 |
| GET/POST/PUT/DELETE | `/cart...` | 장바구니 조회, 추가, 수정, 삭제 |
| POST | `/payment/kakaopay` | 카카오페이 결제 요청 |

## 실행 방법
```bash
# 1. DB: dumps/Market/*.sql 을 MySQL에 import

# 2. 백엔드
cd signup-backend
cp .env.example .env   # DB 정보, JWT_SECRET, KAKAO_ADMIN_KEY 입력
npm install
node server.js

# 3. 프론트엔드
cd first-sw-project
cp .env.example .env
npm install
npm start
```

## 회고 및 개선할 점
첫 프로젝트라 지금 보면 아쉬운 부분이 있어, 이후 프로젝트에서 개선했습니다.
- 비밀번호를 평문으로 저장하고 비교함 → 이후 프로젝트에서는 해시(BCrypt 등)로 저장
- 환경 변수 파일을 저장소에 올렸던 실수 → `.env.example`만 공유하도록 정리
