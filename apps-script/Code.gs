/**
 * 2026 과학 탐구 교실 수업 자료실 — Google Apps Script 웹앱
 *
 * 화면(Index.html)은 GitHub Pages 판과 같은 코드입니다.
 * 슬라이드 미리보기 그림은 ASSET_BASE에서, PPT는 구글 드라이브(설정했을 때) 또는 ASSET_BASE에서 내려받습니다.
 * 설치 방법은 같은 폴더의 README.md를 보세요.
 */

// 슬라이드 미리보기 그림(assets/…)과 기본 PPT(files/…)가 있는 주소. 끝에 / 를 꼭 붙이세요.
const ASSET_BASE = 'https://bluebirdie76.github.io/science-materials/';

// (선택) PPT 10개를 올린 구글 드라이브 폴더 ID. 비워 두면 ASSET_BASE의 파일을 내려받습니다.
// 폴더 주소 https://drive.google.com/drive/folders/XXXX 에서 XXXX 부분입니다.
const DRIVE_FOLDER_ID = '';

// 드라이브 파일 이름 → 자료 id. 'eva-windmill.pptx'처럼 id 이름으로 올려도 되고,
// 원래 한글 파일 이름 그대로 올려도 괄호 안 낱말로 찾아 연결합니다.
const NAME_KEYWORDS = {
  'eva-windmill': ['EVA', '태양광 풍차'],
  'science-magic': ['과학마술', '과학 마술'],
  'gravitrax': ['그래비트랙스'],
  'lego-car': ['레고'],
  'air-rocket': ['에어로켓'],
  'appropriate-tech': ['적정기술'],
  'lever': ['지렛대', '투석기'],
  'foldscope': ['폴드스코프'],
  'future-architecture': ['미래건축', '미래 건축'],
  'bridge-force-sensor': ['다리', '힘 센서']
};

function doGet(e) {
  const config = {
    assetBase: ASSET_BASE,
    downloads: getDriveDownloads_(),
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

/** 드라이브 폴더의 PPT를 자료 id에 연결한 다운로드 주소 목록 (6시간 캐시) */
function getDriveDownloads_() {
  if (!DRIVE_FOLDER_ID) return {};
  const cache = CacheService.getScriptCache();
  const hit = cache.get('downloads');
  if (hit) return JSON.parse(hit);

  const map = {};
  const files = DriveApp.getFolderById(DRIVE_FOLDER_ID).getFiles();
  while (files.hasNext()) {
    const f = files.next();
    const id = matchId_(f.getName());
    if (id && !map[id]) map[id] = 'https://drive.google.com/uc?export=download&id=' + f.getId();
  }
  cache.put('downloads', JSON.stringify(map), 21600);
  return map;
}

function matchId_(name) {
  if (!/\.pptx?$/i.test(name) || name.indexOf('백업') !== -1) return null;
  const base = name.replace(/\.pptx?$/i, '');
  if (NAME_KEYWORDS[base]) return base;
  for (const id in NAME_KEYWORDS) {
    if (NAME_KEYWORDS[id].some(k => name.indexOf(k) !== -1)) return id;
  }
  return null;
}

/**
 * [한 번만 실행] 드라이브 폴더의 PPT를 '링크가 있는 모든 사용자 보기'로 공유하고,
 * 어떤 파일이 어떤 자료에 연결됐는지 실행 로그에 보여 줍니다.
 * 학교 계정에서 외부 공유가 막혀 있으면 오류가 나며, 그때는 관리자에게 문의하거나 개인 계정 드라이브를 쓰세요.
 */
function setupDriveSharing() {
  if (!DRIVE_FOLDER_ID) throw new Error('먼저 DRIVE_FOLDER_ID를 채워 주세요.');
  const files = DriveApp.getFolderById(DRIVE_FOLDER_ID).getFiles();
  const found = {};
  while (files.hasNext()) {
    const f = files.next();
    const id = matchId_(f.getName());
    if (!id) { Logger.log('건너뜀: ' + f.getName()); continue; }
    f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    found[id] = f.getName();
    Logger.log('연결됨: ' + id + ' ← ' + f.getName());
  }
  const missing = Object.keys(NAME_KEYWORDS).filter(id => !found[id]);
  Logger.log(missing.length ? '찾지 못한 자료(ASSET_BASE에서 내려받음): ' + missing.join(', ') : '10개 모두 연결됐어요.');
  CacheService.getScriptCache().remove('downloads');
}
