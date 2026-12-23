"""로컬 확인용 서버 — out/ 을 nginx 규칙(deploy/nginx-garutech.conf)과 같은 모양으로 내준다.  python scripts/serve.py [포트=8155]
예전 주소 글자 그대로 200: /news, /content/privacy, /bbs/current_connect.php, /bbs/board.php?bo_table=sample. 그 밖의 디렉터리는 끝에 / 가 붙어야 200."""
import http.server, os, sys, urllib.parse
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'out')
NOSLASH = {'/news': '', '/content/privacy': '', '/bbs/current_connect.php': '', '/bbs/board.php': 'bo_table=sample'}


class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=OUT, **k)

    def send_head(self):
        u = urllib.parse.urlsplit(self.path); path = urllib.parse.unquote(u.path)
        if path in NOSLASH:
            if u.query != NOSLASH[path]: return self.err404()
            self.path = u.path + '/index.html'
        elif path.startswith('/bbs/'): return self.err404()
        elif path.rstrip('/') in NOSLASH:                       # /news/ → /news
            self.send_response(301); self.send_header('Location', u.path.rstrip('/') + ('?' + u.query if u.query else '')); self.end_headers(); return None
        elif not os.path.exists(os.path.join(OUT, path.lstrip('/'))): return self.err404()
        return super().send_head()

    def err404(self):
        body = open(os.path.join(OUT, '404.html'), 'rb').read()
        self.send_response(404); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(body))); self.end_headers()
        import io; return io.BytesIO(body)


if __name__ == '__main__':
    http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8155), H).serve_forever()
