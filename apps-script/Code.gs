/**
 * 2026 과학 탐구 교실 수업 자료실 — Google Apps Script 웹앱
 *
 * 화면(Index.html)은 GitHub Pages 판과 같은 코드입니다.
 * 슬라이드 미리보기 그림과 PPT는 ASSET_BASE에서 불러옵니다.
 * 이 파일만으로는 아무 권한도 요구하지 않습니다. PPT를 구글 드라이브에서 받게 하려면 DriveOption.gs를 추가하세요.
 * 설치 방법은 같은 폴더의 README.md를 보세요.
 */

// 슬라이드 미리보기 그림(assets/…)과 기본 PPT(files/…)가 있는 주소. 끝에 / 를 꼭 붙이세요.
const ASSET_BASE = 'https://bluebirdie76.github.io/science-materials/';

function doGet(e) {
  const config = {
    assetBase: ASSET_BASE,
    // DriveOption.gs 파일을 추가했을 때만 드라이브에서 내려받습니다
    downloads: typeof getDriveDownloads_ === 'function' ? getDriveDownloads_() : {},
    shareUrl: ScriptApp.getService().getUrl(),
    initialId: (e && e.parameter && e.parameter.id) || ''
  };
  const t = HtmlService.createTemplateFromFile('Index');
  // </script> 가 끼어들지 않도록 < 를 이스케이프
  t.config = JSON.stringify(config).replace(/</g, '\\u003c');
  return t.evaluate()
    .setTitle('2026 과학 탐구 교실 수업 자료실')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
