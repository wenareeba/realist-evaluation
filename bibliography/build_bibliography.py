# SPDX-License-Identifier: MIT
"""Realist Evaluation course: bibliography builder.

The single source of truth for the bibliography. One run writes, next to this file:
  sources.csv, references.bib, annotated-bibliography.md, verification-queue.md
Never edit those four files by hand. Edit SOURCES below and run:  python3 build_bibliography.py

Each source is one tuple:
  key, bibtype, authors (BibTeX "and" form, initials only), year, title, container,
  volume, issue, pages, doi, url, status, section, note
- bibtype: article, book, edited (edited book), report
- container: the journal for articles; the publisher for books; "Series. Place: Issuing body" for reports, with place only where the issuer states it
- pages: "21--34" for a page range; the article number for article-numbered journals
- status: V verified at source (published); L listed but not yet confirmed (goes to the queue)
"""
import csv
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
CHECKED = "11 December 2026"

SECTIONS = [
    ("foundations", "Foundations"),
    ("theory", "Programme theory, mechanisms and context"),
    ("data", "Data collection and analysis"),
    ("standards", "Reporting and quality standards"),
    ("development", "Realist Evaluation in international development"),
    ("applications", "Applications"),
    ("reviews", "Reviews of realist evaluation practice"),
    ("critiques", "Critiques and debate"),
    ("related", "Related approaches"),
]

WHERE_TO_START = ["westhorp2014", "hmtreasury2020", "wong2016", "dalkin2015", "greenhalgh2022", "manzano2016"]

READING = "Listed as reading; the lessons do not cite it at page level."

SOURCES = [
    # Foundations
    ("pawson1997", "book", "Pawson, R. and Tilley, N.", "1997", "Realistic evaluation",
     "Sage", "", "", "", "", "https://www.sagepub.com/shop/buy-a-book/realistic-evaluation-1-205276", "V", "foundations",
     "The book in which Pawson and Tilley set out the approach. " + READING),
    ("pawson2006", "book", "Pawson, R.", "2006", "Evidence-based policy: A realist perspective",
     "Sage", "", "", "", "10.4135/9781849209120", "", "V", "foundations",
     "Pawson's book on evidence-based policy from a realist perspective. " + READING),
    ("pawson2013", "book", "Pawson, R.", "2013", "The science of evaluation: A realist manifesto",
     "Sage", "", "", "", "10.4135/9781473913820", "", "V", "foundations",
     "Pawson's book making the case for evaluation as a realist science. " + READING),
    ("pawson2024", "book", "Pawson, R.", "2024", "How to think like a realist",
     "Edward Elgar", "", "", "", "10.4337/9781035321100", "", "V", "foundations",
     "Pawson's 2024 book on realist reasoning. " + READING),
    ("emmel2018", "edited", "Emmel, N. and Greenhalgh, J. and Manzano, A. and Monaghan, M. and Dalkin, S.", "2018", "Doing realist research",
     "Sage", "", "", "", "10.4135/9781526451729", "", "V", "foundations",
     "An edited collection on doing realist evaluation, synthesis and research (publisher contents page). " + READING),
    ("hmtreasury2020", "report", "HM Treasury", "2020", "Magenta Book 2020 supplementary guide: Realist evaluation",
     "HM Treasury", "", "", "", "", "https://www.gov.uk/government/publications/the-magenta-book", "V", "foundations",
     "UK government guidance on what Realist Evaluation is and when it fits; it lists the kinds of programme for which the approach is particularly appropriate (p. 6). Published under the Open Government Licence v3.0. An HTML version linked from the same page was last updated on 15 May 2026; the lessons cite the 2020 PDF by page."),

    # Programme theory, mechanisms and context
    ("dalkin2015", "article", "Dalkin, S. M. and Greenhalgh, J. and Jones, D. and Cunningham, B. and Lhussier, M.", "2015",
     "What's in a mechanism? Development of a key concept in realist evaluation",
     "Implementation Science", "10", "", "49", "10.1186/s13012-015-0237-x", "", "V", "theory",
     "Splits a mechanism into the resources an intervention offers and the reasoning of participants, and revises the formula to place context between the two (p. 4). Open access under CC BY 4.0."),
    ("greenhalgh2022", "article", "Greenhalgh, J. and Manzano, A.", "2022",
     "Understanding 'context' in realist evaluation and synthesis",
     "International Journal of Social Research Methodology", "25", "5", "583--595", "10.1080/13645579.2021.1918484", "", "V", "theory",
     "A review of how 40 realist studies define and use context, which finds two ways of thinking about it: fixed features that trigger mechanisms, and relational, changing features that shape them (pp. 583 to 584). Open access under CC BY-NC-ND 4.0."),

    # Data collection and analysis
    ("manzano2016", "article", "Manzano, A.", "2016", "The craft of interviewing in realist evaluation",
     "Evaluation", "22", "3", "342--360", "10.1177/1356389016638615", "", "V", "data",
     "Sets out the realist interview in three phases: theory gleaning, theory refinement and theory consolidation. The lessons cite the author accepted manuscript in the White Rose repository by its own page numbers, marked AAM (AAM pp. 14 to 16), because the journal pagination could not be checked against a lawful copy."),
    ("manzano2022", "article", "Manzano, A.", "2022", "Conducting focus groups in realist evaluation",
     "Evaluation", "28", "4", "406--425", "10.1177/13563890221124637", "", "V", "data",
     "Returns to Merton's idea of focus groups as tools for developing middle-range theory and draws practical lessons for using groups to develop programme theory (abstract). Open access under CC BY 4.0; the open copy carries online-first page numbers, so the lessons cite it by section."),
    ("manzano2025", "edited", "Manzano, A. and Williams, E.", "2025", "Realist evaluation: Principles and practice",
     "Routledge", "", "", "", "10.4324/9781003457077", "", "V", "data",
     "An edited collection on how practitioners handle different fieldwork contexts in realist evaluation (publisher summary). " + READING + " See the errata for the year."),

    # Reporting and quality standards
    ("wong2016", "article", "Wong, G. and Westhorp, G. and Manzano, A. and Greenhalgh, J. and Jagosh, J. and Greenhalgh, T.", "2016",
     "RAMESES II reporting standards for realist evaluations",
     "BMC Medicine", "14", "", "96", "10.1186/s12916-016-0643-1", "", "V", "standards",
     "The 20 items that a realist evaluation report should cover, listed in Table 1 (pp. 4 to 5). Open access under CC BY 4.0; the course refers to items by number and paraphrases them."),
    ("wong2017", "article", "Wong, G. and Westhorp, G. and Greenhalgh, J. and Manzano, A. and Jagosh, J. and Greenhalgh, T.", "2017",
     "Quality and reporting standards, resources, training materials and information for realist evaluation: The RAMESES II project",
     "Health Services and Delivery Research", "5", "28", "1--108", "10.3310/hsdr05280", "", "V", "standards",
     "The full report of the RAMESES II project, which produced quality standards with eight criteria and training materials on 15 topics (p. v). Free to read for private research and study; the course quotes it briefly and does not adapt it."),

    # Realist Evaluation in international development
    ("westhorp2014", "report", "Westhorp, G.", "2014", "Realist impact evaluation: An introduction",
     "Methods Lab. London: Overseas Development Institute", "", "", "", "", "https://odi.org/en/publications/realist-impact-evaluation-an-introduction/", "V", "development",
     "A short introduction to help evaluators and commissioners decide whether a realist approach suits an impact evaluation (publisher summary). Licensed CC BY-NC 3.0."),
    ("punton2016", "report", "Punton, M. and Vogel, I. and Lloyd, R.", "2016", "Reflections from a realist evaluation in progress: Scaling ladders and stitching theory",
     "CDI Practice Paper 18. Brighton: Institute of Development Studies", "", "", "", "", "https://www.ids.ac.uk/publications/reflections-from-a-realist-evaluation-in-progress-scaling-ladders-and-stitching-theory/", "V", "development",
     "Lessons from the first year of a three-year realist impact evaluation of a programme that built capacity to use research evidence. " + READING),
    ("punton2020", "report", "Punton, M. and Vogel, I. and Leavy, J. and Michaelis, C. and Boydell, E.", "2020", "Reality bites: Making realist evaluation useful in the real world",
     "CDI Practice Paper 22. Brighton: Institute of Development Studies", "", "", "", "", "https://www.ids.ac.uk/publications/reality-bites-making-realist-evaluation-useful-in-the-real-world/", "V", "development",
     "Lessons from four large, multi-country realist evaluations run by Itad since 2013 on making the approach useful in practice (publisher summary)."),

    # Applications
    ("marchal2010a", "article", "Marchal, B. and Dedzo, M. and Kegels, G.", "2010",
     "A realist evaluation of the management of a well-performing regional hospital in Ghana",
     "BMC Health Services Research", "10", "", "24", "10.1186/1472-6963-10-24", "", "V", "applications",
     "A realist evaluation of hospital management in Ghana, used as a worked example of building and refining configurations. Open access under CC BY 2.0."),
    ("marchal2010b", "article", "Marchal, B. and Dedzo, M. and Kegels, G.", "2010",
     "Turning around an ailing district hospital: A realist evaluation of strategic changes at Ho Municipal Hospital (Ghana)",
     "BMC Public Health", "10", "", "787", "10.1186/1471-2458-10-787", "", "V", "applications",
     "The companion study by the same team at a second hospital in Ghana. " + READING),

    # Reviews of realist evaluation practice
    ("marchal2012", "article", "Marchal, B. and van Belle, S. and van Olmen, J. and Hoerée, T. and Kegels, G.", "2012",
     "Is realist evaluation keeping its promise? A review of published empirical studies in the field of health systems research",
     "Evaluation", "18", "2", "192--212", "10.1177/1356389012442444", "", "V", "reviews", READING),
    ("pawson2012", "article", "Pawson, R. and Manzano-Santaella, A.", "2012", "A realist diagnostic workshop",
     "Evaluation", "18", "2", "176--191", "10.1177/1356389012440912", "", "V", "reviews", READING),
    ("lemire2020", "article", "Lemire, S. and Kwako, A. and Nielsen, S. B. and Christie, C. A. and Donaldson, S. I. and Leeuw, F. L.", "2020",
     "What is this thing called a mechanism? Findings from a review of realist evaluations",
     "New Directions for Evaluation", "2020", "167", "73--86", "10.1002/ev.20428", "", "V", "reviews", READING),
    ("nielsen2022", "article", "Nielsen, S. B. and Lemire, S. and Tangsig, S.", "2022",
     "Unpacking context in realist evaluations: Findings from a comprehensive review",
     "Evaluation", "28", "1", "91--112", "10.1177/13563890211053032", "", "V", "reviews", READING + " See the errata for the year."),
    ("renmans2024", "article", "Renmans, D. and Westhorp, G. and Astbury, B. and Belrhiti, Z. and Hardwick, R. and Leeuw, F. and Maidment, I. and Williams, E.", "2024",
     "Feasibility and desirability of a realist CMOC database: Lessons learned",
     "Evaluation", "30", "4", "550--567", "10.1177/13563890241267732", "", "V", "reviews", READING),

    # Critiques and debate
    ("porter2015", "article", "Porter, S.", "2015", "The uncritical realism of realist evaluation",
     "Evaluation", "21", "1", "65--82", "10.1177/1356389014566134", "", "V", "critiques", READING),
    ("marchal2013", "article", "Marchal, B. and Westhorp, G. and Wong, G. and Van Belle, S. and Greenhalgh, T. and Kegels, G. and Pawson, R.", "2013",
     "Realist RCTs of complex interventions: An oxymoron",
     "Social Science and Medicine", "94", "", "124--128", "10.1016/j.socscimed.2013.06.025", "", "V", "critiques", READING),
    ("vanbelle2016", "article", "Van Belle, S. and Wong, G. and Westhorp, G. and Pearson, M. and Emmel, N. and Manzano, A. and Marchal, B.", "2016",
     "Can \"realist\" randomised controlled trials be genuinely realist?",
     "Trials", "17", "", "313", "10.1186/s13063-016-1407-0", "", "V", "critiques",
     "Argues that a proposed realist trial design cannot test theory in the way realist principles require, and so is not genuinely realist (p. 5). Open access under CC BY 4.0."),
    ("fletcher2016", "article", "Fletcher, A. and Jamal, F. and Moore, G. and Evans, R. E. and Murphy, S. and Bonell, C.", "2016",
     "Realist complex intervention science: Applying realist principles across all phases of the Medical Research Council framework for developing and evaluating complex interventions",
     "Evaluation", "22", "3", "286--303", "10.1177/1356389016652743", "", "V", "critiques", READING),
    ("tilley2016", "article", "Tilley, N.", "2016", "EMMIE and engineering: What works as evidence to improve decisions?",
     "Evaluation", "22", "3", "304--322", "10.1177/1356389016656518", "", "V", "critiques", READING),

    # Related approaches
    ("pawson2005", "article", "Pawson, R. and Greenhalgh, T. and Harvey, G. and Walshe, K.", "2005",
     "Realist review: A new method of systematic review designed for complex policy interventions",
     "Journal of Health Services Research and Policy", "10", "Suppl 1", "21--34", "10.1258/1355819054308530", "", "V", "related", READING),
    ("wong2013", "article", "Wong, G. and Greenhalgh, T. and Westhorp, G. and Buckingham, J. and Pawson, R.", "2013",
     "RAMESES publication standards: Realist syntheses",
     "BMC Medicine", "11", "", "21", "10.1186/1741-7015-11-21", "", "V", "related",
     "The companion reporting standards for realist synthesis, the review method built on the same ideas. " + READING),

    # Listed, not yet confirmed
    ("pawson2004", "report", "Pawson, R. and Tilley, N.", "2004", "Realist evaluation",
     "Paper funded by the British Cabinet Office", "", "", "", "", "", "L", "foundations",
     "A shorter account of the approach by its originators."),
]

QUEUE_NEEDED = {
    "pawson2004": "An official host for the paper, so the bibliography can link to a lawful copy and confirm its details",
}


def initials_list(authors):
    names = [a.strip() for a in authors.split(" and ")]
    if len(names) == 1:
        return names[0]
    return ", ".join(names[:-1]) + " and " + names[-1]


def pages_text(p, bibtype):
    if not p:
        return ""
    return p.replace("--", " to ")


def cite_md(s):
    key, bt, au, yr, ti, co, vo, iss, pg, doi, url, st, sec, note = s
    who = initials_list(au) + (" (Eds.)" if bt == "edited" else "")
    if bt == "article":
        tail = f"*{co}*"
        if vo:
            tail += f" {vo}"
        if iss:
            tail += f"({iss})"
        if pg:
            tail += (", " + pages_text(pg, bt)) if "--" in pg else f", {pg}"
        end = "" if ti.endswith("?") else "."
        out = f"{who} ({yr}). {ti}{end} {tail}."
    else:
        end = "" if ti.endswith("?") else "."
        out = f"{who} ({yr}). *{ti}*{end} {co}."
    link = f"https://doi.org/{doi}" if doi else url
    if link:
        out += f" [{('doi:' + doi) if doi else 'Publisher page'}]({link})"
    return out


def bib_entry(s):
    key, bt, au, yr, ti, co, vo, iss, pg, doi, url, st, sec, note = s
    f = []
    kind = {"article": "article", "book": "book", "edited": "book", "report": "techreport"}[bt]
    f.append(("editor" if bt == "edited" else "author", au))
    f.append(("title", "{" + ti + "}"))
    f.append(("year", yr))
    if bt == "article":
        f.append(("journal", co))
        if vo: f.append(("volume", vo))
        if iss: f.append(("number", iss))
        if pg: f.append(("pages" if "--" in pg else "eid", pg))
    elif bt in ("book", "edited"):
        f.append(("publisher", co))
    else:
        series, _, rest = co.rpartition(". ")
        place, _, pub = (rest or co).partition(": ")
        f.append(("institution", pub or rest or co))
        if place and pub: f.append(("address", place))
        if series: f.append(("type", series))
    if doi: f.append(("doi", doi))
    if url: f.append(("url", url))
    body = ",\n".join(f"  {k} = {{{v}}}" for k, v in f if v)
    return f"@{kind}{{{key},\n{body}\n}}\n"


def main():
    keys = [s[0] for s in SOURCES]
    assert len(keys) == len(set(keys)), "duplicate keys"
    secs = {k for k, _ in SECTIONS}
    for s in SOURCES:
        assert len(s) == 14, s[0]
        assert s[11] in ("V", "L"), s[0]
        assert s[12] in secs, s[0]
        assert "—" not in "".join(s), s[0]
    V = [s for s in SOURCES if s[11] == "V"]
    L = [s for s in SOURCES if s[11] == "L"]
    for k in WHERE_TO_START:
        assert k in {s[0] for s in V}, k

    with open(HERE / "sources.csv", "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["key", "bibtype", "authors", "year", "title", "container", "volume", "issue", "pages", "doi", "url", "status", "section", "note"])
        for s in SOURCES:
            w.writerow(list(s[:8]) + [s[8].replace("--", " to ")] + list(s[9:]))

    (HERE / "references.bib").write_text("% Generated by build_bibliography.py. Do not edit by hand.\n\n" + "\n".join(bib_entry(s) for s in V), encoding="utf-8")

    md = ["# Annotated bibliography", "",
          f"Every source below was checked on {CHECKED} against its publisher page, its Crossref record or the issuing body's own record: authors, year, title, journal or publisher, volume, issue, pages and DOI. "
          f"The list holds {len(V)} verified sources in {len(SECTIONS)} sections. Sources still being checked are in the [verification queue](verification-queue.md). Differences in dates and page ranges across records are explained in the [errata](errata.md).",
          "", "Notes say what each source is for. Where a note reports what a source says, it gives the page, or names the abstract or publisher record it comes from. Journal names write \"&\" as \"and\". Generated by `build_bibliography.py`; do not edit by hand.", "",
          "## Where to start", ""]
    byk = {s[0]: s for s in V}
    for k in WHERE_TO_START:
        md.append(f"- {cite_md(byk[k])}")
    md.append("")
    for sk, title in SECTIONS:
        items = sorted([s for s in V if s[12] == sk], key=lambda s: (s[2].split(",")[0].lower(), s[3], s[4]))
        if not items:
            continue
        md += [f"## {title}", ""]
        for s in items:
            md.append(f"- {cite_md(s)}  ")
            md.append(f"  {s[13]}")
            md.append("")
    (HERE / "annotated-bibliography.md").write_text("\n".join(md).rstrip() + "\n", encoding="utf-8")

    q = ["# Verification queue", "",
         "Sources listed here are not yet in the bibliography because a detail could not be confirmed at source. "
         "To clear one: confirm it at source, set its status to `V` in `build_bibliography.py` and rerun the script.", "",
         "Generated by `build_bibliography.py`; do not edit by hand.", "",
         "| Source | Note | Still needed |", "|---|---|---|"]
    for s in L:
        q.append(f"| {initials_list(s[2])} ({s[3]}). *{s[4]}*. {s[5]}. | {s[13]} | {QUEUE_NEEDED.get(s[0], 'Confirmation at source')} |")
    if not L:
        q.append("| None | | |")
    (HERE / "verification-queue.md").write_text("\n".join(q) + "\n", encoding="utf-8")
    print(f"{len(V)} verified, {len(L)} in the queue, {len(SECTIONS)} sections")


if __name__ == "__main__":
    main()
