# 보내메모 iOS 앱 만들기 (Mac + Xcode + TestFlight)

이 저장소의 웹앱(`index.html`)을 [Capacitor](https://capacitorjs.com)로 감싸서 iOS 앱으로 만들어요.
웹 버전(GitHub Pages)은 그대로 두고, `ios/` 폴더에 Xcode 프로젝트가 들어 있어요.

## 앱 버전에서 달라지는 점

- **진짜 iOS 알림**: 리마인더가 앱을 닫아도 아이폰 알림으로 와요 (Local Notifications). 첫 알림을 저장할 때 알림 허용을 물어봐요.
- **로그인 화면 없음**: 지금 로그인은 기기에만 저장되는 자리표시라서, 앱에서는 바로 메모 화면이 열려요. 프로필의 "계정 / 프리미엄 준비 중" 영역도 숨겼어요. (Apple 심사는 동작하지 않는 로그인이나 "준비 중" 기능을 거절 사유로 봐요.)
- 세로 화면 전용, 아이폰 전용(아이패드 스크린샷 불필요).
- 데이터는 지금처럼 기기 안(WebView 저장소)에만 저장돼요.

---

## 1. 처음 한 번만 준비

1. **Xcode** 설치: Mac의 App Store에서 "Xcode" 검색 → 설치 (용량이 커서 시간이 좀 걸려요). 설치 후 한 번 실행해서 추가 구성요소 설치까지 끝내 주세요.
2. **Node.js** 설치: <https://nodejs.org> 에서 **LTS** 버전 다운로드 → 설치. (22 이상이면 돼요)
3. **Xcode에 Apple ID 로그인**: Xcode 메뉴 → **Settings…** → **Accounts** → 왼쪽 아래 **+** → Apple ID → 개발자 프로그램에 가입한 계정으로 로그인.
4. **코드 받기**: 터미널(응용 프로그램 → 유틸리티 → 터미널)을 열고

   ```bash
   cd ~/Desktop
   git clone https://github.com/maxkhegai-creator/bonaememo.git
   cd bonaememo
   npm install
   ```

   (`git`이 없다고 나오면 설치 창이 뜨는데, "설치"를 누르면 돼요.)

## 2. Xcode로 열기

```bash
npm run ios
```

웹 파일을 앱으로 복사하고 Xcode를 열어 줘요. 처음 열 때 Xcode가 패키지(Capacitor)를 내려받느라 1~2분 걸릴 수 있어요.

## 3. 서명 설정 (처음 한 번)

1. Xcode 왼쪽에서 맨 위 파란 **App** 아이콘 클릭 → 가운데 **TARGETS** 의 **App** 선택.
2. **Signing & Capabilities** 탭:
   - **Automatically manage signing** 체크
   - **Team**: 내 개발자 계정(이름 + "Individual" 등) 선택
   - **Bundle Identifier**: `com.bonaememo.app`
     > 이미 다른 사람이 쓰고 있어서 빨간 오류가 나면 `com.내영문이름.bonaememo` 처럼 바꾸고, 저장소의 `capacitor.config.json` 의 `appId` 도 똑같이 바꿔 주세요.
     > App Store Connect에 한 번 등록하면 번들 ID는 바꿀 수 없어요.
3. **General** 탭에서 **Version** `1.0`, **Build** `1` 확인.

## 4. 실행해 보기

- **시뮬레이터**: Xcode 위쪽 가운데에서 기기를 "iPhone 17" 등으로 고르고 **▶︎** (또는 ⌘R).
- **내 아이폰**:
  1. 아이폰을 케이블로 Mac에 연결 → 아이폰에서 "이 컴퓨터를 신뢰" 허용
  2. 아이폰 **설정 → 개인정보 보호 및 보안 → 개발자 모드** 켜기 (재시동됨)
  3. Xcode 위쪽 기기 목록에서 내 아이폰 선택 → **▶︎**

**알림 테스트**: 입력창 옆 🔔 → "5초 뒤에 테스트 알림 받아보기" → 바로 홈 화면으로 나가면 5초 뒤 아이폰 알림이 와요.

## 5. App Store Connect에 앱 등록 (처음 한 번)

1. <https://appstoreconnect.apple.com> → **앱** → 왼쪽 위 **+** → **신규 앱**
2. 플랫폼 **iOS**, 이름 **보내메모** (이미 있는 이름이면 "보내메모 - 채팅 메모" 처럼), 기본 언어 **한국어**,
   번들 ID는 3단계에서 정한 것 선택 (목록에 없으면 Xcode에서 한 번 빌드한 뒤 다시 보기), SKU는 아무 문자열(예: `bonaememo-001`).

## 6. TestFlight에 올리기

1. Xcode 위쪽 기기 목록에서 **Any iOS Device (arm64)** 선택
2. 메뉴 **Product → Archive** (몇 분 걸려요)
3. 끝나면 **Organizer** 창이 열려요 → 방금 아카이브 선택 → **Distribute App** → **App Store Connect** → **Distribute** (나머지는 기본값으로 다음)
4. 업로드 후 10~30분 지나면 App Store Connect → 앱 → **TestFlight** 탭에 빌드가 보여요.
   - 수출 규정(암호화) 질문은 이미 `Info.plist` 에 "사용 안 함"으로 넣어 둬서 자동 처리돼요.
5. **내부 테스팅** → 그룹 만들기 → 나(와 테스터) 추가 → 아이폰에 **TestFlight** 앱 설치 → 초대 수락 → 설치.

## 7. 웹앱을 고친 뒤 앱에 반영하기

```bash
git pull
npm run sync
```

그다음 Xcode에서 **General → Build** 번호를 1씩 올리고 (예: 1 → 2) 6단계를 다시 하면 돼요. 같은 빌드 번호는 두 번 올릴 수 없어요.

---

## App Store 심사 전에 준비할 것

- **개인정보처리방침 URL** (필수): 간단한 웹페이지 하나면 돼요. "메모와 사진은 사용자 기기에만 저장되며 서버로 전송하지 않습니다" 같은 내용. GitHub Pages에 `privacy.html` 로 올려도 돼요.
- **앱 개인정보 (개인정보 라벨)**: 지금 구조라면 "데이터를 수집하지 않음"을 선택할 수 있어요.
- **스크린샷**: 6.9인치 아이폰 크기(1320×2868) 최소 1장, 보통 3~5장.
- **심사 메모(App Review 정보)** 예시:
  > 보내메모는 나에게 채팅하듯 메모를 보내고 폴더로 정리하는 앱입니다. 로그인 없이 바로 사용할 수 있으며, 메모 속 날짜("내일 10시")를 인식해 기기 로컬 알림으로 리마인더를 보냅니다. 모든 데이터는 기기에만 저장됩니다.
- **웹 감싸기(4.2 최소 기능) 거절 대비**: 네이티브 알림, 카메라·앨범 사진 메모, 오프라인 동작이 들어가 있어서 단순 웹사이트 포장보다 유리해요. 그래도 거절되면 홈 화면 위젯이나 공유 시트("보내메모로 보내기") 같은 네이티브 기능을 다음 단계로 추가하면 돼요.

## 파일 구조

| 경로 | 역할 |
|---|---|
| `index.html`, `icons/` … | 웹앱 원본 (GitHub Pages가 그대로 씀) |
| `scripts/build-web.mjs` | 웹 파일을 `www/` 로 복사하고 `capacitor.js` 를 붙임 |
| `capacitor.config.json` | 앱 ID, 이름, 스플래시·알림 설정 |
| `ios/` | Xcode 프로젝트 (아이콘·스플래시·Info.plist 포함) |
| `www/` | 빌드 결과물 (자동 생성, 커밋 안 함) |

## 문제가 생기면

- **"No such module 'Capacitor'"** 등 패키지 오류: Xcode 메뉴 **File → Packages → Reset Package Caches**, 그래도 안 되면 터미널에서 `npm install && npm run sync`.
- **서명 오류 "No account for team"**: 1단계 3번(Xcode 계정 로그인) 후 Team 다시 선택.
- **화면이 예전 버전**: `npm run sync` 를 안 한 경우예요. 하고 다시 ▶︎.
