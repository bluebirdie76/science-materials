"""index.html + data.js 를 합쳐 apps-script/Index.html 을 만듭니다.
화면이나 자료 설명을 고친 뒤 실행하세요:  python tools/build_apps_script.py
"""
import pathlib

root = pathlib.Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text(encoding="utf-8")
data = (root / "data.js").read_text(encoding="utf-8")

tag = '<script src="data.js"></script>'
assert html.count(tag) == 1, "index.html 에서 data.js 를 불러오는 줄을 찾지 못했어요"
for s in (html, data):
    assert "<?" not in s and "?>" not in s, "Apps Script 템플릿 기호(<? ?>)가 들어 있어요"

inline = (
    "<script>window.APP_CONFIG = <?!= config ?>;</script>\n"
    "<script>\n" + data.replace("</script", "<\\/script") + "\n</script>"
)
out = html.replace(tag, inline)
(root / "apps-script" / "Index.html").write_text(out, encoding="utf-8", newline="\n")
print("apps-script/Index.html 생성:", len(out.encode("utf-8")), "bytes")
