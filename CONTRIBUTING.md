# Contributing

Thank you for helping keep this course accurate and useful. Three kinds of contribution help most.

## 1. Suggest a source

Open an issue with the **Suggest a source** form. Include:

- the full citation, with DOI or a stable link;
- where you checked it (the publisher page, a repository record, Crossref or the issuing body's record);
- which bibliography section it belongs in, and one sentence on what it is for.

A source is added only after its authors, year, title, journal or publisher, and, where they exist, volume, issue, pages and DOI are confirmed at source. Published realist evaluations from Africa, Asia and Latin America are especially welcome.

## 2. Report a citation error

Open an issue with the **Report a citation error** form, giving the source, the versions in circulation, and where you checked. The same form works for a page number in a lesson that does not match the source. Confirmed corrections go into [`bibliography/errata.md`](bibliography/errata.md).

## 3. Propose a change to the content

Open an issue with the **Propose a content change** form for anything larger than a typo, so the change can be agreed before you write it. Then:

1. Fork the repository and make your change on a new branch.
2. For the bibliography, edit `bibliography/build_bibliography.py` and run `python3 bibliography/build_bibliography.py`. Do not edit the generated files (`annotated-bibliography.md`, `references.bib`, `sources.csv`, `verification-queue.md`) by hand. `errata.md` is edited directly.
3. Lessons and reference cards share `course/assets/lesson.css` and `course/assets/lesson.js`. Check any change in a browser at phone and desktop width, in light and dark mode.
4. Open a pull request using the template.

## Response times

Issues and pull requests get a first reply within seven days. A confirmed citation error is corrected within fourteen days of confirmation and logged in the [changelog](CHANGELOG.md). If a week passes without a reply, add a comment to the issue to bring it back to the top.

## Standards every change must meet

- **Checked at source.** No source enters the bibliography on the strength of someone else's reference list.
- **Cited to the page.** Any statement about what an author says carries a page number. A source with no fixed page numbers, such as an online-first copy or a web page, is cited by section.
- **Short, exact quotations.** Quote word for word, only where the exact wording matters; keep it short, use quotation marks and give the page. Paraphrase everything else in your own words, not by changing a few words of the original.
- **Plain writing.** Short, direct sentences.
- **No copies of copyrighted documents.** Never add a PDF, scan or excerpt-length copy of a book, article or report. Link to the publisher, the DOI, or a copy the author or publisher has posted, never to a file-sharing or unofficial copy.
- **Nothing confidential.** No unpublished material shared in confidence, no private correspondence, no evaluation reports that are not public.

## Licensing of contributions

By contributing, you agree that written contributions are licensed under [CC BY 4.0](LICENSE) and code under [MIT](LICENSE-CODE), the same as the rest of the repository.
