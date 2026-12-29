# Store listing texts

Copy these texts into the Chrome Web Store and the Firefox add-on site.

## Name

Explicit Reference Unfurl for GitHub

## Short description (132 characters or less)

Write #123+ in a GitHub comment to show the title and the state of the issue or pull request. A plain #123 stays short.

## Full description

GitHub shows the title of an issue or a pull request reference only when the reference is in a list. You cannot turn this on or off.

With this extension, a "+" after the reference decides:

- #123+ or owner/repo#123+ shows the state icon, the title and the number. This works in all comment text.
- A plain #123 stays short. This is also true in a list, where GitHub shows the title. You can turn this part off in the options.

The "+" syntax is the same as in GitLab.

The extension needs no token and no account setup. It reads the title and the state from the popup that GitHub shows when you hover over a reference.

Limits:
- People without the extension see #123 followed by "+".
- The extension does not support Discussions or GitHub Enterprise Server.

The source code is at https://github.com/akselerando/github-explicit-ref-unfurl

## Category

Developer Tools

## Single purpose (Chrome)

The extension changes how issue and pull request references look in GitHub comments. It shows the title and the state for a reference that is followed by "+".

## Permission reasons (Chrome)

- storage: saves one setting, the checkbox on the options page.
- Host access to https://github.com/*: the extension reads comment text on GitHub pages and changes the references in it. It gets the title and the state of a reference from github.com.

## Remote code (Chrome)

No. The extension does not use remote code.

## Data use (Chrome and Firefox)

The extension does not collect, send or sell user data. Its only requests go to github.com, the site that you are on, to get the title and the state of a reference.

## Files to upload

- Extension package: `store/github-explicit-ref-unfurl-<version>.zip`. Make it with `./build.sh`. It is not in git.
- Store icon: `icons/icon-128.png`
- Screenshot: `store/screenshot-1280x800.png`

`uv run scripts/icons.py` makes the icons again from `icons/icon.svg`.
`uv run scripts/screenshots.py` makes the README pictures and the screenshot again.
