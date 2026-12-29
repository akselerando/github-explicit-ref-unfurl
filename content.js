// The `+` only counts when it ends the reference: `#12+` and `#12+,` match, `#12+3` doesn't
const PLUS = /^\+(?![\w+])/;
const LINK_TEXT = /^(?:[\w.-]+(?:\/[\w.-]+)?)?#\d+$|^GH-\d+$/i;
const LINK_PATH = /^\/[\w.-]+\/[\w.-]+\/(?:issues|pull)\/\d+$/;
const COLORS = {open: 'open', closed: 'closed', merged: 'done'}; // Hovercard state → GitHub colour class

const cache = new Map(); // Link path → promise of the issue data, or of `null` if it doesn't exist
const started = new WeakSet(); // Links that are loading, expanded, or known to be missing
let retryAfter = 0;
let keepNative = false; // The option "Do not de-unfurl references automatically unfurled by GitHub"

// GitHub's own hovercard has the title and the state, and needs no token: the request uses the session
async function fetchItem(path) {
	const response = await fetch(`${location.origin}${path}/hovercard`, {headers: {'X-Requested-With': 'XMLHttpRequest'}});
	if (response.status === 404) {
		return null;
	}

	if (!response.ok) {
		throw new Error(`GitHub returned ${response.status}`);
	}

	const card = new DOMParser().parseFromString(await response.text(), 'text/html');
	const title = card.querySelector('.markdown-title bdi');
	const state = card.querySelector('.State');
	if (!title?.textContent.trim() || !state) {
		throw new Error('The hovercard has an unknown format');
	}

	return {
		title,
		status: state.title,
		color: Object.entries(COLORS).find(([name]) => state.classList.contains(`State--${name}`))?.[1] ?? 'muted',
		paths: [...state.querySelectorAll('svg path')].map(path => path.getAttribute('d')),
	};
}

function load(path) {
	if (!cache.has(path)) {
		cache.set(path, fetchItem(path).catch(error => {
			// Leave `#123+` as it is and don't hammer GitHub
			cache.delete(path);
			retryAfter = Date.now() + 30_000;
			console.warn('Explicit Reference Unfurl:', error.message);
		}));
	}

	return cache.get(path);
}

// Builds the same markup, with the same classes, as GitHub makes for a reference that is alone in a list item
function expand(link, plus, item) {
	const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	svg.setAttribute('viewBox', '0 0 16 16');
	svg.setAttribute('width', '16');
	svg.setAttribute('height', '16');
	svg.setAttribute('class', `octicon fgColor-${item.color} mr-1`);
	svg.setAttribute('role', 'img');
	svg.setAttribute('aria-label', item.status);
	for (const d of item.paths) {
		const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
		path.setAttribute('d', d);
		svg.append(path);
	}

	const shorthand = document.createElement('span');
	shorthand.className = 'issue-shorthand';
	shorthand.textContent = ` ${link.textContent.trim()}`;

	const reference = document.createElement('span');
	reference.className = 'reference';
	link.replaceWith(reference);
	// The title is HTML that GitHub already made safe, the same as the comment text around it. It keeps code as `<code>`.
	link.replaceChildren(...document.importNode(item.title, true).childNodes, shorthand);
	reference.append(svg, link);
	plus.data = plus.data.slice(1);
}

async function handle(link, plus) {
	started.add(link);
	const item = await load(link.pathname);
	if (item === undefined) {
		started.delete(link); // The request failed: try again later
	} else if (item && link.isConnected && PLUS.test(plus.data)) {
		expand(link, plus, item);
	}
}

// For a reference that GitHub unfurled itself, which it does in lists
function handleNative(reference) {
	const link = reference.querySelector('a.issue-link');
	const shorthand = link?.querySelector('.issue-shorthand');
	if (!shorthand || started.has(link)) {
		return;
	}

	const plus = reference.nextSibling;
	if (plus?.nodeType === Node.TEXT_NODE && PLUS.test(plus.data)) {
		// The `+` asks for the title, and GitHub already shows it
		started.add(link);
		plus.data = plus.data.slice(1);
	} else if (!keepNative) {
		link.textContent = shorthand.textContent.trim();
		reference.replaceWith(link);
	}
}

function update() {
	if (Date.now() < retryAfter) {
		return;
	}

	for (const body of document.querySelectorAll('.markdown-body')) {
		for (const reference of body.querySelectorAll('.reference')) {
			handleNative(reference);
		}

		if (!body.textContent.includes('+')) {
			continue;
		}

		for (const link of body.querySelectorAll('a[href*="/issues/"], a[href*="/pull/"]')) {
			const plus = link.nextSibling;
			if (
				!started.has(link)
				&& plus?.nodeType === Node.TEXT_NODE
				&& PLUS.test(plus.data)
				&& LINK_PATH.test(link.pathname)
				&& !link.hash
				&& link.origin === location.origin
				&& LINK_TEXT.test(link.textContent.trim())
			) {
				handle(link, plus);
			}
		}
	}
}

let timer;
function schedule() {
	clearTimeout(timer);
	timer = setTimeout(update, 150);
}

chrome.storage.sync.get({keepNative: false}).then(options => {
	keepNative = options.keepNative;
	// Covers page navigation, new comments, edits and the comment preview
	new MutationObserver(schedule).observe(document.documentElement, {childList: true, subtree: true});
	schedule();
});
