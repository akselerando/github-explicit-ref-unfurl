# Explicit Reference Unfurl for GitHub

GitHub only unfurls `#123` links to show the state icon, title and number when 
the link is in a list. This is currently not something the user can turn on or off.

This extension solves this by watching for references that are followed by a `+` (e.g. `#123+` or `owner/repo#123+`). 
This syntax is similar to what GitLab provides. 

NOTE: links without the `+` will follow GitHub's rule for unfurling. The extension will
NOT de-unfurl unfurled links without the `+`, unless you turn on the option below.

Without the extension:

<img src="docs/before.png" width="640" alt="A comment with three references, each followed by a plus sign">

With the extension:

<img src="docs/after.png" width="640" alt="The same comment, where each reference shows a state icon, the title and the number">

## Option

The options page of the extension has one option: **Unfurl only references
with `+`**. With this option, the extension shows a reference that GitHub
unfurled in a list as `#123` again, unless a `+` follows it. The option is off
by default.

## Known limits

- People without the extension see `#123` followed by `+`.
- This extension uses the hovercard to be able to fetch the necessary data without a GitHub token. The hovercard is not a documented GitHub API and may thus change without notice and break this extension.
- Each reference needs one request.
- The extension does not support Discussions or GitHub Enterprise Server.

## License

MIT. See [LICENSE](LICENSE).
