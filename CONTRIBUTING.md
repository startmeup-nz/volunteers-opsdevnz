# Contributing

Thanks for helping build the OpsDev.nz volunteer landing page and onboarding
docs! Whether you're here as a first-time contributor or a regular, this page
is the workflow we ask everyone to follow.

## Development Environment

The site stack is being chosen in the first round of issues — check the
README and open issues for the current setup commands. Keep tooling simple:
if it can't build on a fresh clone with two or three commands, it's too
complicated for this repo.

## Commit Signing

All commits must be signed. We accept SSH (`gpg.format = ssh`) or GPG
signatures. The signing key should be associated with an email address that
identifies a human contributor — not an anonymous or unattributable key.

This requirement exists because:

- It establishes a chain of human accountability for every change.
- It protects against supply-chain attacks where an unattributed actor
  introduces code.
- It allows us to welcome AI-assisted contributions while maintaining a
  clear line of human responsibility.

**AI-assisted contributions are welcome.** Code drafted, reviewed, or
refined with the help of an LLM or AI coding assistant is fine. But the
commit itself must be signed by a human who has reviewed the change and
stands behind it.

To configure commit signing:

```bash
git config commit.gpgsign true
git config gpg.format ssh           # or "openpgp" for GPG
git config user.signingkey "ssh-ed25519 AAAA..."
```

GitHub verifies signed commits with a "Verified" badge. Unsigned commits
will be asked to be re-submitted with a signature before merge.

## Pull Requests

1. Pick an issue (a
   [good first issue](https://github.com/startmeup-nz/volunteers-opsdevnz/labels/good%20first%20issue)
   if you're new) and leave a comment so others know it's taken.
2. Create a feature branch.
3. Make your changes — AI assistance is welcome; human review is required.
4. Verify the site builds locally before pushing.
5. Sign your commits (see above).
6. Open a PR that references the issue, and keep CI green.
