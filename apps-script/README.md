# Apps Script 웹앱으로 게시하기

GitHub Pages 판과 똑같은 화면을 구글 Apps Script 웹앱 주소(`https://script.google.com/macros/s/…/exec`)로 띄웁니다.

- **화면·자료 설명**: `Index.html`에 모두 들어 있어요.
- **슬라이드 미리보기 그림**: GitHub Pages(`ASSET_BASE`)에서 불러와요. Apps Script는 그림 파일을 담을 수 없기 때문이에요.
- **PPT 다운로드**: 아래 두 가지 중 하나를 골라요.
  - **A. 그대로 두기**: GitHub Pages의 PPT를 내려받아요. 따로 설정할 게 없어요.
  - **B. 구글 드라이브에서 받기**: PPT를 드라이브 폴더에 올리고 `DRIVE_FOLDER_ID`를 채워요. 원래 한글 파일 이름으로 받아져요.

## 1. 프로젝트 만들기 (5분)

1. https://script.google.com 에 들어가서 **새 프로젝트**를 만들고 이름을 정해요(예: 과학 탐구 교실 자료실).
2. `Code.gs` 내용을 모두 지우고, 이 폴더의 **Code.gs** 내용을 붙여 넣어요.
3. 왼쪽 **파일 +** → **HTML**을 누르고 이름을 `Index`로 만들어요(`.html`은 자동으로 붙어요). 그다음 이 폴더의 **Index.html** 내용을 붙여 넣어요.
4. (선택) **프로젝트 설정 ⚙ → "appsscript.json" 매니페스트 파일 표시**를 켜요. 그다음 `appsscript.json` 내용을 이 폴더의 파일로 바꿔요.
5. 저장해요(Ctrl+S).

## 2. (선택 B) 구글 드라이브에서 PPT 받기

1. 왼쪽 **파일 + → 스크립트**로 `DriveOption` 파일을 만들고, 이 폴더의 **DriveOption.gs** 내용을 붙여 넣어요.
   기본 `Code.gs`는 아무 권한도 요구하지 않아요. 이 파일을 추가할 때만 드라이브 접근 권한을 승인해야 해요.
2. 드라이브에 폴더를 만들고 PPT 10개를 올려요. `D:\science-materials\files`의 영문 이름 파일도 되고, 원래 한글 이름 파일도 돼요.
3. 폴더 주소 `https://drive.google.com/drive/folders/XXXX`에서 `XXXX` 부분을 `DriveOption.gs`의 `DRIVE_FOLDER_ID`에 넣어요.
4. 편집기 위쪽 함수 목록에서 `setupDriveSharing`을 고르고 **실행**을 눌러요. 권한을 허용하면 파일이 "링크가 있는 모든 사용자 보기"로 공유돼요.
   - 실행 로그에 어떤 파일이 어떤 자료에 연결됐는지 나와요.
   - 학교 계정에서 외부 공유가 막혀 있으면 오류가 나요. 이때는 개인 계정 드라이브를 쓰거나 A 방식을 쓰세요.

> 25MB가 넘는 파일(EVA 풍차·그래비트랙스·레고·적정기술·미래건축)은 드라이브가 "바이러스 검사를 할 수 없음" 안내를 한 번 보여 줘요. 그 화면에서 **무시하고 다운로드**를 누르면 받아져요.

## 3. 웹앱으로 배포

1. 오른쪽 위 **배포 → 새 배포**를 눌러요. 유형 ⚙에서 **웹 앱**을 골라요.
2. **다음 사용자 인증 정보로 실행**은 **나**로 둬요.
3. **액세스 권한이 있는 사용자**를 골라요.
   - 학교 밖 선생님도 보려면 **모든 사용자**로 해요. 학교 계정은 관리자 설정에 따라 이 항목이 없을 수 있어요.
   - 같은 학교 도메인 안에서만 쓰려면 **○○ 내 모든 사용자**로 해요.
4. **배포**를 누르면 웹앱 URL이 나와요. 이 주소를 공유하면 돼요.
   - 특정 자료로 바로 가는 주소: `웹앱URL?id=foldscope` (자세히 보기의 "링크 복사" 버튼이 이 형식으로 복사해요)

## 고칠 때

- 자료 설명을 바꾸려면 `D:\science-materials\data.js`를 고쳐요. 그다음 `python tools/build_apps_script.py`를 실행해 `Index.html`을 다시 만들고, 편집기의 Index.html에 붙여 넣어요.
- 편집기에서 고친 뒤에는 **배포 → 배포 관리 → ✏ 수정 → 버전: 새 버전 → 배포**를 해야 같은 주소에 반영돼요.
- 새 슬라이드 그림이 생기면 GitHub Pages(`ASSET_BASE`)에도 올려야 미리보기에 보여요.

| 자료 id | 자료 |
|---|---|
| eva-windmill | EVA 태양광 풍차 |
| science-magic | 과학 마술 |
| gravitrax | 그래비트랙스 |
| lego-car | 레고 고무줄 자동차 |
| air-rocket | 에어로켓 과녁 맞추기 |
| appropriate-tech | 적정기술(와카워터) |
| lever | 지렛대(스마트 투석기) |
| foldscope | 폴드스코프 |
| future-architecture | 미래 건축 |
| bridge-force-sensor | 힘 센서 다리 |
