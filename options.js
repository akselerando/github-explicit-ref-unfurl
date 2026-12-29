const checkbox = document.querySelector('#deUnfurl');

chrome.storage.sync.get({deUnfurl: false}).then(({deUnfurl}) => {
	checkbox.checked = deUnfurl;
});

checkbox.addEventListener('change', () => {
	chrome.storage.sync.set({deUnfurl: checkbox.checked});
});
