const checkbox = document.querySelector('#keepNative');

chrome.storage.sync.get({keepNative: false}).then(({keepNative}) => {
	checkbox.checked = keepNative;
});

checkbox.addEventListener('change', () => {
	chrome.storage.sync.set({keepNative: checkbox.checked});
});
