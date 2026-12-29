# Explicit Reference Unfurl for GitHub

GitHub only unfurls `#123` links to show the state icon, title and number when 
the link is in a list. This is currently not something the user can turn on or off.

This extension solves this by watching for references that are followed by a `+` (e.g. `#123+` or `owner/repo#123+`). 
This syntax is similar to what GitLab provides. 

NOTE: by default, the extension also de-unfurls the references that GitHub unfurls
in a list, so that only a reference with a `+` shows its title. You can turn this off
in the option below.

The pictures show the same comment. It has a reference without a `+` and a
reference with a `+`, first in a list and then in text.

Without the extension, GitHub unfurls the two references in the list and leaves
the `+`:

<img src="docs/without.png" width="690" alt="The two list references show a title, and the plus signs are visible">

With the extension, only the references with a `+` are unfurled:

<img src="docs/default.png" width="690" alt="In the list and in the text, only the reference with a plus sign shows a title">

With the extension and the option "Do not de-unfurl", the list reference
without a `+` also stays unfurled:

<img src="docs/option.png" width="690" alt="The two list references show a title, and in the text only the reference with a plus sign shows a title">

## Option

The options page of the extension has one option: **Do not de-unfurl references
automatically unfurled by GitHub**. It is off by default. With this option, a
reference that GitHub unfurled in a list stays unfurled.

## Known limits

- People without the extension see `#123` followed by `+`.
- This extension uses the hovercard to be able to fetch the necessary data without a GitHub token. The hovercard is not a documented GitHub API and may thus change without notice and break this extension.
- Each reference needs one request.
- The extension does not support Discussions or GitHub Enterprise Server.

## AI disclosure

AI was used during development.

## License

MIT. See [LICENSE](LICENSE).
