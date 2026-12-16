"""Write the user count of the Chrome Web Store listing as a shields.io endpoint badge.

shields.io and badgen.net no longer read the user count of the listing ("not found",
"0"), so the docs workflow reads it from the store page itself and publishes
badges/chrome-users.json on GitHub Pages; the README shows it through
https://img.shields.io/endpoint?url=<that file>.

If the store page cannot be read, the file that is live on GitHub Pages is kept, so a
failed read never replaces the count with an error.

Usage: python chrome_users.py <output file> <url of the live file>
"""

import json
import re
import sys
import urllib.request

STORE_URL = 'https://chromewebstore.google.com/detail/sendtokodi/gbcpfpcacakaadapjcdchbdmdnfbnbaf?hl=en'
USER_AGENT = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36'
# The store shows the count rounded and in its own element: <span>1K</span><span>users</span>.
# The older form, "2,000 users" or "10,000+ users" in one element, still counts.
USERS = re.compile(
    r'>\s*([0-9][0-9,.]*[KkMm]?\+?)\s*(?:</span>\s*<span[^>]*>\s*)?users?\s*<'
)


def fetch(url):
    request = urllib.request.Request(url, headers={'User-Agent': USER_AGENT, 'Accept-Language': 'en'})
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read().decode('utf-8', 'replace')


def users_from_page(html):
    match = USERS.search(html)
    return match.group(1) if match else None


def badge(users):
    return {'schemaVersion': 1, 'label': 'Chrome users', 'message': users, 'color': 'blue'}


def main(output, live_url):
    try:
        html = fetch(STORE_URL)
        users = users_from_page(html)
        if not users:
            # Shows where the count sits when the store changes its page
            print(f'Store page: {len(html)} characters')
            hints = re.finditer(r'(?i)[0-9][0-9,.   ]*\+?\s*users|users?(?![-_a-z])(?!-select)', html)
            for match in [m for m in hints if 'user-select' not in html[m.start() : m.end() + 8]][:12]:
                print('  ...' + html[max(0, match.start() - 120) : match.end() + 40].replace('\n', ' ') + '...')
    except Exception as error:  # noqa: BLE001 - any failure falls back to the live file
        print(f'Could not read the store page: {error}')
        users = None
    if users:
        content = badge(users)
        print(f'Chrome users: {users}')
    else:
        print('No user count on the store page; keeping the live badge')
        try:
            content = json.loads(fetch(live_url))
        except Exception as error:  # noqa: BLE001
            # First run or Pages unreachable: nothing to keep. Fail, so it gets noticed.
            print(f'No live badge to keep either: {error}')
            return 1
    with open(output, 'w', encoding='utf-8') as file:
        json.dump(content, file)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1], sys.argv[2]))
