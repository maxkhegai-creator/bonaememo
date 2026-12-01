# 보내메모

나에게 보내는 채팅처럼 적고, 폴더로 깔끔하게 모아두는 메모 앱 (PWA).

- `index.html` — 앱 전체 (HTML, CSS, JS 한 파일)
- `manifest.webmanifest` — 홈 화면 설치 정보
- `sw.js` — 오프라인용 서비스 워커
- `icons/` — 앱 아이콘

GitHub Pages로 배포하면 아이폰 Safari에서 "홈 화면에 추가"로 설치할 수 있어요.

## iOS 앱

Capacitor로 감싼 iOS 앱 프로젝트가 `ios/` 에 있어요. Mac에서 `npm install` → `npm run ios` 로 Xcode를 열 수 있어요.
빌드·서명·TestFlight 방법은 [docs/ios-app-guide.md](docs/ios-app-guide.md) 를 보세요.
