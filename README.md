# Realist Evaluation

[![Licence: CC BY 4.0](https://img.shields.io/badge/licence-CC%20BY%204.0-9a5800.svg)](LICENSE)
[![Code licence: MIT](https://img.shields.io/badge/code-MIT-24180c.svg)](LICENSE-CODE)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25123957.svg)](https://doi.org/10.5281/zenodo.25123957)

A free, page-cited course on Realist Evaluation for evaluators, commissioners, reviewers, students and researchers: eight lessons with reference cards, five templates, a red team protocol for checking a realist evaluation, and a bibliography in which every source has been checked against its publisher page, Crossref record or the issuing body's record.

**[Open the course](https://wenareeba.github.io/realist-evaluation/)**

## What Realist Evaluation is

Realist Evaluation treats a programme as a theory about how change will happen. The RAMESES II reporting standards put it in Pawson and Tilley's phrase: programmes are "theories incarnate" (Wong et al. 2016, p. 2, drawing on Pawson and Tilley 1997). An evaluation tests and refines that theory. It looks at the resources a programme brings into a setting, how those resources change the way people reason and then act, and how that change leads to outcomes, with the setting shaping how far their reasoning changes (Dalkin et al. 2015, pp. 4 to 5).

The question it asks is wider than whether a programme worked. In the words of the UK government's guidance, a realist evaluation asks "what works, for whom, in what respects, to what extent, in what contexts, and how?" (HM Treasury 2020, p. 6).

## Who it is for

- Evaluators designing or running a realist evaluation.
- Commissioners writing terms of reference for one, and reviewers judging a realist report.
- Students and researchers learning the approach.

## Start here

| If you want to... | Go to |
|---|---|
| Learn Realist Evaluation from scratch | [Lesson 1: What Realist Evaluation is for](https://wenareeba.github.io/realist-evaluation/course/lessons/0001-what-realist-evaluation-is-for.html) |
| See the whole course at a glance | [The course home page](https://wenareeba.github.io/realist-evaluation/) |
| Design a realist evaluation | [`templates/re-evaluation-design-template.md`](templates/re-evaluation-design-template.md) |
| Check a design or report before sign-off | [`red-team/re-red-team-protocol.md`](red-team/re-red-team-protocol.md) |
| Find the right reading | [`bibliography/annotated-bibliography.md`](bibliography/annotated-bibliography.md) |
| Cite a source correctly | [`bibliography/errata.md`](bibliography/errata.md) |
| See which sources are still being checked | [`bibliography/verification-queue.md`](bibliography/verification-queue.md) |

## The lessons

| # | Lesson | What it covers | Reference card |
|---|---|---|---|
| 1 | [What Realist Evaluation is for](https://wenareeba.github.io/realist-evaluation/course/lessons/0001-what-realist-evaluation-is-for.html) | What the approach asks, how it explains outcomes, and when it fits. | [Card](https://wenareeba.github.io/realist-evaluation/course/reference/0001-what-realist-evaluation-is-for.html) |
| 2 | [Programmes as theories](https://wenareeba.github.io/realist-evaluation/course/lessons/0002-programmes-as-theories.html) | Initial programme theory, where it comes from, and what the sources say about middle-range theory. | [Card](https://wenareeba.github.io/realist-evaluation/course/reference/0002-programmes-as-theories.html) |
| 3 | [Mechanisms](https://wenareeba.github.io/realist-evaluation/course/lessons/0003-mechanisms.html) | What a mechanism is, splitting it into resources and reasoning, and how reasoning varies. | [Card](https://wenareeba.github.io/realist-evaluation/course/reference/0003-mechanisms.html) |
| 4 | [Context](https://wenareeba.github.io/realist-evaluation/course/lessons/0004-context.html) | Two ways of thinking about context, settings versus context, and layers and time. | [Card](https://wenareeba.github.io/realist-evaluation/course/reference/0004-context.html) |
| 5 | [Collecting data like a realist](https://wenareeba.github.io/realist-evaluation/course/lessons/0005-collecting-data.html) | Realist interviews, sampling for theory, the three interview phases and realist focus groups. | [Card](https://wenareeba.github.io/realist-evaluation/course/reference/0005-collecting-data.html) |
| 6 | [Analysis](https://wenareeba.github.io/realist-evaluation/course/lessons/0006-analysis.html) | What realist analysis does, how data take the role of context, mechanism or outcome, and a worked example from a hospital in Ghana. | [Card](https://wenareeba.github.io/realist-evaluation/course/reference/0006-analysis.html) |
| 7 | [Reporting and critiques](https://wenareeba.github.io/realist-evaluation/course/lessons/0007-reporting.html) | The RAMESES II reporting standards, what makes findings realist, and the debate over whether a trial can be realist. | [Card](https://wenareeba.github.io/realist-evaluation/course/reference/0007-reporting.html) |
| 8 | [Related approaches](https://wenareeba.github.io/realist-evaluation/course/lessons/0008-related-approaches.html) | Realist Evaluation among theory-based methods, realist synthesis, a policy example, and three sister courses. | [Card](https://wenareeba.github.io/realist-evaluation/course/reference/0008-related-approaches.html) |

## What is in the repository

| Folder | Contents |
|---|---|
| [`course/`](course/) | 8 lessons and 8 reference cards, with the stylesheet, script and fonts they share. Lessons cite 9 sources by page, or by section where only an online-first copy could be checked. |
| [`templates/`](templates/) | Five tools: analysis log, programme theory register, evaluation design template, report checklist (RAMESES II items), realist interview guide. |
| [`red-team/`](red-team/) | A 36-check protocol (8 critical) for checking a realist evaluation design or report. |
| [`bibliography/`](bibliography/) | 30 verified sources in nine sections, with BibTeX (`references.bib`) and CSV (`sources.csv`), the errata and the verification queue (1 waiting). The bibliography files are generated by `build_bibliography.py`; the errata are kept by hand. |

## Quality standards

- **Checked at source.** A source enters the bibliography only after its authors, year, title, journal or publisher, and, where they exist, volume, issue, pages and DOI are confirmed on the publisher page, Crossref or the issuing body's record. Sources still being checked wait in the verification queue.
- **Cited to the page.** Every statement about what an author says gives the page. Where only an author's manuscript or an online-first copy could be checked, the citation says so: an author accepted manuscript is cited by its own page numbers, marked AAM, and an online-first copy is cited by section. The bibliography notes which sources this applies to.
- **Short, exact quotations.** A quotation appears only where the exact wording matters. It is word for word, in quotation marks and cited to the page. Everything else is in the course's own words.
- **Lawful copies only.** Every page citation was checked against a copy from the publisher, an open-access repository or the issuing body. Sources for which no such copy was available are listed as reading and are not cited at page level.
- **Plain writing.** Sentences are short and direct. Numbers shown on public pages are counted from the repository's own files.

## Sister courses

Three free courses in the same format cover related approaches: [Outcome Harvesting](https://wenareeba.github.io/outcome-harvesting/), [Contribution Analysis](https://wenareeba.github.io/contribution-analysis/) and [Process Tracing](https://wenareeba.github.io/process-tracing/).

## Contributing

Corrections and suggestions are welcome. [`CONTRIBUTING.md`](CONTRIBUTING.md) explains how to suggest a source, report a citation error or propose a change, and the standards every change must meet. Everyone taking part is asked to follow the [code of conduct](CODE_OF_CONDUCT.md). Changes are logged in the [changelog](CHANGELOG.md).

## How to cite

Use the **Cite this repository** button on GitHub, which reads [`CITATION.cff`](CITATION.cff), or:

Wenareeba, Morris. (2026). *Realist Evaluation. Course, Bibliography, Templates and Red Team Protocol*. Zenodo. https://doi.org/10.5281/zenodo.25123957

That is the all-versions DOI. It always resolves to the latest version, so cite it unless you need to point to one fixed release.

## Rights and permissions

- **No copies of anyone else's work.** The repository holds no PDFs, scans or copies of any book, article or report. Sources are linked at their DOI or publisher page.
- **Short quotations, for teaching and comment.** Quotations are short, marked, attributed and cited to the page, and serve teaching and criticism. Material adapted from openly licensed sources, such as the RAMESES II reporting standards (CC BY 4.0), is attributed and marked as adapted.
- **No affiliation.** The course teaches published methods. It is not affiliated with, or endorsed by, the authors or publishers it cites. Third-party material keeps its own copyright.
- **The basis in Ugandan law.** The course is written in Uganda. Section 15(1) of the Copyright and Neighbouring Rights Act 2006 (Act 19 of 2006) allows quotation of a published work, and its use to illustrate teaching, where the use is compatible with fair practice, goes no further than the purpose justifies, and the work and its author are acknowledged. This is a statement of the course's approach, not legal advice.
- **Rights holders.** If you hold rights in any quoted material and want it changed, open an issue on this repository. The passage will be shortened, paraphrased or removed within seven days.

## Licence

Written material is licensed under [CC BY 4.0](LICENSE). Code (the bibliography script, the lesson stylesheet and script) is licensed under [MIT](LICENSE-CODE). The fonts in `course/assets/fonts/` keep their own licence, the SIL Open Font License 1.1, with the licence texts beside the files.

## Key references

- HM Treasury (2020). *Magenta Book 2020 supplementary guide: Realist evaluation*. HM Treasury. [Publisher page](https://www.gov.uk/government/publications/the-magenta-book)
- Wong, G., Westhorp, G., Manzano, A., Greenhalgh, J., Jagosh, J. and Greenhalgh, T. (2016). RAMESES II reporting standards for realist evaluations. *BMC Medicine* 14, 96. [doi:10.1186/s12916-016-0643-1](https://doi.org/10.1186/s12916-016-0643-1)
- Dalkin, S. M., Greenhalgh, J., Jones, D., Cunningham, B. and Lhussier, M. (2015). What's in a mechanism? Development of a key concept in realist evaluation. *Implementation Science* 10, 49. [doi:10.1186/s13012-015-0237-x](https://doi.org/10.1186/s13012-015-0237-x)

The full list is in the [annotated bibliography](bibliography/annotated-bibliography.md).
