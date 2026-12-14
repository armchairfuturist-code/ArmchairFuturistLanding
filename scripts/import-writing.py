#!/usr/bin/env python3
"""Import reviewed public records, not raw platform exports. Run after import-substack.

python3 scripts/import-writing.py posts.json articles.json --references guest-refs.json
Each JSON array needs title, date and source. Articles also need text and author.
For Pulse articles, verify the structured byline links to /in/alex-myers-34572a10
before staging. A Pulse slug alone does not identify its author.
"""
import argparse
import html
import json
import re
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

CONTENT = Path(__file__).resolve().parents[1] / 'src/content'
SOURCE = re.compile(r'https://(?:www\.linkedin\.com/(?:posts/alex-myers-34572a10_[\w-]*(?:activity|share)-\d+-[\w-]+|pulse/[\w-]+)|paragraph\.com/@alex-myers/[\w-]+|(?:farcaster\.xyz|warpcast\.com)/armchairfuturist\.eth/0x[0-9a-f]{8,40}|x\.com/alexmyers83/status/\d+)/?', re.ASCII)
GUEST = re.compile(r'https://benmcdougal\.com/(?:organizational-shift|incentivized-reality)/?')
URL = re.compile(r'https?://[^\s<>"\x00-\x1f]+')


def linkify(match):
    raw = match.group().rstrip('.,:;!?')
    while raw.endswith(')') and raw.count(')') > raw.count('('):
        raw = raw[:-1]
    try:
        parts = urlsplit(raw)
        valid = parts.hostname and not parts.username and '\\' not in raw
    except ValueError:
        valid = False
    if not valid:
        return html.escape(match.group())
    url = html.escape(raw)
    return f'<a href="{url}">{url}</a>' + html.escape(match.group()[len(raw):])


def markup(text):
    r"""Run: python3 -m doctest scripts/import-writing.py

    >>> markup('Use <script>\n\nhttps://example.org/a?a=1&b=2.')
    '<p>Use &lt;script&gt;</p>\n<p><a href="https://example.org/a?a=1&amp;b=2">https://example.org/a?a=1&amp;b=2</a>.</p>'
    >>> markup('one\ntwo')
    '<p>one<br>two</p>'
    """
    def line(s):
        parts = URL.split(s)
        links = URL.finditer(s)
        return html.escape(parts[0]) + ''.join(linkify(m) + html.escape(part) for m, part in zip(links, parts[1:]))
    return '\n'.join('<p>' + '<br>'.join(map(line, p.splitlines())) + '</p>' for p in re.split(r'\n\s*\n', text.strip()))


class VisibleText(HTMLParser):
    def handle_data(self, data):
        self.parts.append(data)

    def handle_endtag(self, tag):
        if tag in {'p', 'div', 'li', 'h1', 'h2', 'h3', 'h4', 'blockquote', 'figcaption'}:
            self.parts.append(' ')

    def handle_starttag(self, tag, attrs):
        if tag == 'br':
            self.parts.append(' ')

    def normal(self, markup):
        self.parts = []
        self.feed(markup)
        self.close()
        return ' '.join(''.join(self.parts).split())


def save(path, obj):
    data = json.dumps(obj, ensure_ascii=False, indent=2) + '\n'
    if path.exists() and path.read_text() == data:
        return
    tmp = path.with_suffix('.tmp')
    tmp.write_text(data, encoding='utf-8')
    tmp.replace(path)


def merge(files, refs, content=CONTENT):
    index = content / 'writing-index.json'
    entries = json.loads(index.read_text())  # Never replace a missing index with an empty one.
    bodies = content / 'writing-bodies'
    sources = {e['source']: e for e in entries}
    pending, matches = {}, {}
    for entry in entries:
        if entry['kind'] != 'article':
            continue
        slug = entry['href'].removeprefix('/blog/')
        if not re.fullmatch('[a-zA-Z0-9_-]+', slug):
            raise ValueError('unexpected archive href: ' + entry['href'])
        body = json.loads((bodies / (slug + '.json')).read_text())
        sources.update((url, entry) for url in body['sources'])
        if entry['source'].startswith('https://armchairfuturist.substack.com/'):
            matches[VisibleText().normal(body['html'])] = (slug, body, entry)

    for path, reference in [(p, False) for p in files] + [(p, True) for p in refs]:
        records = json.loads(path.read_text())
        if not isinstance(records, list):
            raise ValueError(f'{path}: expected a JSON array')
        for row in records:
            url, title, date = (row[k] for k in ('source', 'title', 'date'))
            if not (SOURCE.fullmatch(url) or (reference and GUEST.fullmatch(url))):
                raise ValueError(f'{path}: unapproved source: {url}')
            if not title.strip():
                raise ValueError(f'{url}: missing title')
            dt = datetime.fromisoformat(date.replace('Z', '+00:00'))
            if not dt.tzinfo and not re.fullmatch(r'\d{4}-\d{2}-\d{2}', date):
                raise ValueError(f'{url}: timestamp has no timezone')
            date = dt.astimezone(timezone.utc).isoformat(timespec='milliseconds').replace('+00:00', 'Z') if dt.tzinfo else date
            if not reference and (row.get('author') != 'Alex Myers' or not row['text'].strip()):
                raise ValueError(f'{url}: missing verified author or text')
            existing = sources.get(url)
            if existing and (existing['kind'] == 'article' or reference):
                continue
            entry = {'title':title, 'date':date, 'href':url, 'source':url, 'kind':'reference'}
            if not reference:
                text = row['text'].strip()
                if not URL.sub('', text).strip():  # A shared URL alone is not authored writing.
                    continue
                if len(title) > 125 and text.startswith(title.rstrip('…').strip()):
                    entry['title'] = title[:120].rsplit(' ', 1)[0].rstrip('.,;:') + '…'
                source = urlsplit(url); tail = source.path.rstrip('/').split('/')[-1]
                if source.path.startswith('/posts/'):
                    slug = 'linkedin-' + re.search(r'(?:activity|share)-(\d+)-', tail)[1]
                else:
                    prefix = {'www.linkedin.com':'linkedin', 'paragraph.com':'paragraph', 'x.com':'x'}.get(source.netloc, 'farcaster')
                    slug = prefix + '-' + tail
                duplicate = matches.get(' '.join(text.split())) if source.path.startswith('/pulse/') else None
                if duplicate:
                    slug, body, canonical = duplicate
                    body['sources'].append(url)
                    pending[slug] = body
                    if existing:
                        entries.remove(existing)
                    sources[url] = canonical
                    continue
                if slug in pending or (bodies / (slug + '.json')).exists():
                    raise ValueError(f'{url}: occupied permalink /blog/{slug}; review before merging')
                rendered = markup(text)
                if parent := row.get('parent'):
                    if not URL.fullmatch(parent) or not urlsplit(parent).hostname:
                        raise ValueError(f'{url}: invalid parent link')
                    rendered += '<p>In reply to: ' + linkify(URL.fullmatch(parent)) + '</p>'
                pending[slug] = {'html': rendered, 'sources': [url]}
                entry.update(kind='article', href='/blog/' + slug)
            if existing:
                entries.remove(existing)
            entries.append(entry)
            sources[url] = entry

    for slug, body in pending.items():
        save(bodies / (slug + '.json'), body)
    save(index, sorted(entries, key=lambda e: e['date'], reverse=True))
    print(f'{len(entries)} archive entries; {len(pending)} bodies added or updated.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('records', type=Path, nargs='*')
    parser.add_argument('--references', type=Path, nargs='+', default=[])
    args = parser.parse_args()
    if not (args.records or args.references):
        parser.error('supply reviewed records or --references')
    merge(args.records, args.references)
