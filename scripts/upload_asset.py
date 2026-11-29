import urllib.request

with open('public/apex-automation-showcase.gif', 'rb') as f:
    file_bytes = f.read()

boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW'
body = (
    f'--{boundary}\r\n'
    'Content-Disposition: form-data; name="reqtype"\r\n\r\n'
    'fileupload\r\n'
    f'--{boundary}\r\n'
    'Content-Disposition: form-data; name="fileToUpload"; filename="apex-automation-showcase.gif"\r\n'
    'Content-Type: image/gif\r\n\r\n'
).encode('utf-8') + file_bytes + f'\r\n--{boundary}--\r\n'.encode('utf-8')

req = urllib.request.Request(
    'https://catbox.moe/user/api.php',
    data=body,
    headers={
        'Content-Type': f'multipart/form-data; boundary={boundary}',
        'User-Agent': 'Mozilla/5.0'
    }
)

try:
    with urllib.request.urlopen(req) as resp:
        url = resp.read().decode('utf-8').strip()
        print('PUBLIC_GIF_URL=' + url)
except Exception as e:
    print('Error:', e)
