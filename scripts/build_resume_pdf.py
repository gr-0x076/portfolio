"""Generate a crisp, single-page ATS-friendly PDF resume at public/Mohith_GR_Resume.pdf.

By default this script omits your phone number from the publicly hosted PDF so scrapers
cannot harvest it from GitHub Pages. To build a private recruiter-send copy with your
phone number included, run:

    RESUME_PHONE="+91 XXXXX XXXXX" python3 scripts/build_resume_pdf.py
"""

import os
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Spacer

OUT = Path(__file__).resolve().parent.parent / "public" / "Mohith_GR_Resume.pdf"

DARK = colors.HexColor("#141619")
MUTED = colors.HexColor("#494E58")
ACCENT = colors.HexColor("#B83714")
RULE = colors.HexColor("#CFCAC0")


def build_styles():
    return {
        "name": ParagraphStyle(
            "name", fontName="Helvetica-Bold", fontSize=16.5, leading=19, textColor=DARK, spaceAfter=1
        ),
        "meta": ParagraphStyle(
            "meta", fontName="Helvetica", fontSize=8.0, leading=10.5, textColor=MUTED, spaceAfter=4
        ),
        "section": ParagraphStyle(
            "section",
            fontName="Helvetica-Bold",
            fontSize=8.0,
            leading=10,
            textColor=ACCENT,
            spaceBefore=5,
            spaceAfter=1.5,
            letterSpacing=0.8,
        ),
        "role": ParagraphStyle(
            "role", fontName="Helvetica-Bold", fontSize=8.2, leading=10.4, textColor=DARK, spaceBefore=2.2, spaceAfter=0.8
        ),
        "body": ParagraphStyle(
            "body", fontName="Helvetica", fontSize=7.7, leading=9.9, textColor=DARK, spaceAfter=1.3
        ),
        "bullet": ParagraphStyle(
            "bullet",
            fontName="Helvetica",
            fontSize=7.55,
            leading=9.6,
            textColor=DARK,
            leftIndent=8,
            firstLineIndent=-5.5,
            spaceAfter=0.9,
        ),
    }


def section_heading(title, st):
    return [
        Paragraph(title.upper(), st["section"]),
        HRFlowable(width="100%", thickness=0.6, color=RULE, spaceBefore=0, spaceAfter=3),
    ]


def bullet(text, st):
    return Paragraph(f"&#8226;&nbsp; {text}", st["bullet"])


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUT),
        pagesize=A4,
        leftMargin=12 * mm,
        rightMargin=12 * mm,
        topMargin=9.5 * mm,
        bottomMargin=8.5 * mm,
        title="Mohith GR - Resume",
        author="Mohith GR",
    )
    st = build_styles()
    story = []

    phone = os.environ.get("RESUME_PHONE", "").strip()
    contact_parts = ["Bengaluru, India"]
    if phone:
        contact_parts.append(phone)
    contact_parts.extend([
        '<a href="mailto:grmohith06@gmail.com" color="#111318">grmohith06@gmail.com</a>',
        '<a href="https://www.linkedin.com/in/mohith-gr-b25a6a34b/" color="#111318">LinkedIn</a>',
        '<a href="https://github.com/gr-0x076" color="#111318">GitHub</a>',
        '<a href="https://gr-0x076.github.io/portfolio/" color="#111318">Portfolio</a>',
    ])

    story.append(Paragraph("Mohith GR", st["name"]))
    story.append(Paragraph(" &nbsp;|&nbsp; ".join(contact_parts), st["meta"]))

    # Summary
    story.extend(section_heading("Summary", st))
    story.append(
        Paragraph(
            "Second-year Computer Science and Data Science undergraduate at Scaler School of Technology and IIT Madras. "
            "Open-source contributor to <b>SciPy</b> (credited in <b>v2.0.0rc1</b> author list, first-time contributor) "
            "and <b>statsmodels</b>. Builds backend web applications in Python/Flask/SQLAlchemy, POSIX systems tooling "
            "in Java, and evaluated ML pipelines. Seeking <b>paid Software Engineering / Backend Engineering internships</b> "
            "(Remote alongside college, or Bengaluru full-time).",
            st["body"],
        )
    )

    # Open-Source Contributions
    story.extend(section_heading("Open-Source Contributions", st))
    story.append(
        Paragraph(
            '<b>Contributor — SciPy, Matplotlib, statsmodels &amp; seaborn</b> | <i>Oct 2026 – Present</i> · '
            '<a href="https://github.com/gr-0x076/work-journal/tree/main/open-source" color="#4b5563">Work Journal</a>',
            st["role"],
        )
    )
    story.append(
        bullet(
            '<b>SciPy (v2.0.0rc1 author list: Mohith GR (3) +) — Merged #26674:</b> Fixed out-of-bounds offset condition '
            'in <i>ndimage</i> iterator macro <i>NI_FILTER_GOTO</i> (<i>ni_support.h</i>) when footprint exceeds input dimensions, with regression test.',
            st,
        )
    )
    story.append(
        bullet(
            '<b>SciPy (2.0.0 milestone) — Merged #26540:</b> Added <i>VI</i> shape validation in '
            '<i>spatial.distance._validate_mahalanobis_kwargs</i> for <i>pdist</i>/<i>cdist</i> to prevent buffer over-reads, with regression tests.',
            st,
        )
    )
    story.append(
        bullet(
            '<b>statsmodels (0.15.1 upcoming) — Merged #10704:</b> Replaced log-ratio handling for zero observed counts in '
            '<i>stats.gof.powerdiscrepancy</i> using <i>scipy.special.xlogy</i> to prevent divide-by-zero warnings and <i>NaN</i> G-test outputs.',
            st,
        )
    )
    story.append(
        bullet(
            '<b>In Review / Reviewed:</b> Matplotlib <b>#32900</b> (open: logit autoscale float64 clamp &amp; <i>view_limits</i>); '
            'SciPy <b>#26868</b> (open: extrema scaling in <i>stats.pmean</i>); '
            'seaborn <b>#4040</b> (open: duplicate index label alignment in <i>comp_data</i>); '
            'PreliZ <b>#747</b> (reviewed: merged after zero-variance fix); PreliZ <b>#742</b> (closed draft WIP).',
            st,
        )
    )

    # Projects
    story.extend(section_heading("Projects", st))

    story.append(
        Paragraph(
            '<b>Cassava Leaf Disease Classification (Kaggle)</b> | <i>PyTorch, ConvNeXt-Tiny, bf16 AMP, 4x TTA</i> | '
            '<a href="https://github.com/gr-0x076/cassava-leaf-disease" color="#4b5563">GitHub</a>',
            st["role"],
        )
    )
    story.append(
        bullet(
            "End-to-end vision pipeline over 21,397 field images: diagnosed stale checkpoint (SHA-256 audit) and weighted-CE metric mismatch, "
            "raising performance from <b>0.56 V1 LB</b> to <b>0.8875 Private / 0.8855 Public LB</b> (<b>89.50%</b> local test with 4x flip TTA, Macro-F1 0.8034).",
            st,
        )
    )
    story.append(
        bullet(
            "Applied progressive resizing (256x256 to 384x384), label smoothing (0.1), AdamW without bias/norm weight decay, warmup + cosine schedule, and bf16 AMP.",
            st,
        )
    )

    story.append(
        Paragraph(
            "<b>Examination Management Portal (IITM MAD-1)</b> | <i>Flask, SQLAlchemy, SQLite, Flask-Login, Jinja2, Bootstrap 5</i> | <i>Private</i>",
            st["role"],
        )
    )
    story.append(
        bullet(
            "Built a solo 4,945-line full-stack exam lifecycle portal with 43 Flask routes across 4 blueprints "
            "(<i>admin</i>, <i>examiner</i>, <i>student</i>, <i>auth</i>), 10 normalized SQLAlchemy ORM models, and an OpenAPI 3.0.3 spec (<i>api_spec.yaml</i>).",
            st,
        )
    )
    story.append(
        bullet(
            "Implemented 3-role RBAC decorators with examiner approval/deactivation gating and server-side domain invariants "
            "(booking windows, rubric caps, deletion guards on evaluated rubrics, examiner time-overlap checks, reschedule guards).",
            st,
        )
    )

    story.append(
        Paragraph(
            '<b>Custom POSIX Shell</b> | <i>Java 17</i> | '
            '<a href="https://github.com/gr-0x076/gr-0x076-codecrafters-shell-java" color="#4b5563">GitHub</a>',
            st["role"],
        )
    )
    story.append(
        bullet(
            "Implemented a POSIX-style shell in Java (934-line <i>Main.java</i>, 69 commits) with built-ins (<i>cd</i>, <i>pwd</i>, <i>echo</i>, <i>type</i>, <i>exit</i>, <i>jobs</i>, <i>complete</i>), "
            "PATH lookup, multi-stage pipelines (|), background jobs (&amp;) with reaping, stdout/stderr redirections, and LCP tab completion.",
            st,
        )
    )

    story.append(
        Paragraph(
            '<b>ContextMesh — Multimodal RAG Pipeline</b> | <i>Python, PyMuPDF, Tesseract, Whisper, OpenCV, MoviePy, Groq, Streamlit</i> | '
            '<a href="https://github.com/gr-0x076/multimodal_rag" color="#4b5563">GitHub</a>',
            st["role"],
        )
    )
    story.append(
        bullet(
            "Built end-to-end across ingestion, schema, retrieval, grounding, and UI: unified <i>Evidence</i> dataclass preserving source, page, and timestamp provenance "
            "with weighted overlap ranking (<i>content_matches * 1.0 + entity_matches * 2.5</i>), grounded Groq prompts, and pytest suites.",
            st,
        )
    )

    story.append(
        Paragraph(
            '<b>Intent-Based Session Recommender</b> <i>(Phases 0–2)</i> | <i>Python, PyTorch, Pandas, NumPy, Scikit-learn</i> | '
            '<a href="https://github.com/gr-0x076/Intent-Based-Recommendation-System" color="#4b5563">GitHub</a>',
            st["role"],
        )
    )
    story.append(
        bullet(
            "&lt;300MB RAM streaming sampler over 36M+ events (66,386 SKUs); profiled <b>77.84%</b> of sessions have &lt;= 2 product interactions. "
            "Chronological split (N=24,968): Popularity (MRR@20 0.0017), ItemCF (<b>0.1440</b>, Recall@20 0.2767), GRU4Rec (0.1161); found 25.7% search-session MRR drop.",
            st,
        )
    )

    story.append(
        Paragraph(
            '<b>Applied ML &amp; First-Principles Practice</b> | <i>Python, CatBoost, LightGBM, XGBoost, NumPy</i> | '
            '<a href="https://github.com/gr-0x076/work-journal" color="#4b5563">Work Journal</a> · '
            '<a href="https://github.com/gr-0x076/Machine-Learning-Algorithms-from-Scratch" color="#4b5563">ML from Scratch</a>',
            st["role"],
        )
    )
    story.append(
        bullet(
            "<b>Spaceship Titanic (ML-001):</b> Leak-free 5-fold Stratified K-Fold pipeline reaching <b>0.8179 (+/-0.0059)</b> CV with CatBoost; "
            "dropped noisy <i>FamilySize</i> after ablation (-0.0015 to -0.0028 CV). <b>From Scratch:</b> OLS (batch GD), Ridge (normal equations), Lasso (subgradient).",
            st,
        )
    )

    # Education
    story.extend(section_heading("Education", st))
    story.append(
        Paragraph(
            "<b>Scaler School of Technology — Bengaluru, India</b> | Undergraduate Programme in Computer Science | <i>2025–2029</i> · CGPA: <b>7.50/10</b>",
            st["body"],
        )
    )
    story.append(
        Paragraph(
            "<i>Coursework:</i> Advanced DSA, DBMS, Operating Systems, Computer Networks, Machine Learning.",
            ParagraphStyle("c1", parent=st["body"], textColor=MUTED, fontSize=7.7, spaceAfter=3),
        )
    )
    story.append(
        Paragraph(
            "<b>Indian Institute of Technology Madras — Online</b> | BS in Data Science and Applications | <i>2025–2029</i> · Diploma T1: <b>7.75/10</b> | Foundation: <b>8.13/10</b>",
            st["body"],
        )
    )
    story.append(
        Paragraph(
            "<i>Coursework:</i> Programming, DSA, DBMS, ML Foundations &amp; Techniques, Modern Application Dev I &amp; II, System Commands.",
            ParagraphStyle("c2", parent=st["body"], textColor=MUTED, fontSize=7.7, spaceAfter=2),
        )
    )

    # Skills
    story.extend(section_heading("Technical Skills", st))
    story.append(Paragraph("<b>Languages:</b> Python, Java (17), SQL, JavaScript, Bash", st["body"]))
    story.append(
        Paragraph(
            "<b>Backend &amp; Web:</b> Flask, SQLAlchemy, Flask-Login, REST APIs, OpenAPI 3.0, SQLite, Jinja2, Bootstrap 5, Streamlit",
            st["body"],
        )
    )
    story.append(
        Paragraph(
            "<b>Data &amp; ML:</b> NumPy, Pandas, SciPy, Scikit-learn, PyTorch, CatBoost, LightGBM, XGBoost, NLTK, RAG",
            st["body"],
        )
    )
    story.append(Paragraph("<b>Tools &amp; Testing:</b> Linux, Git, GitHub, pytest, Postman", st["body"]))

    # Achievements
    story.extend(section_heading("Achievements", st))
    story.append(
        bullet(
            "<b>Open Source:</b> First-time contributor credited in <b>SciPy v2.0.0rc1</b> release author list (3 commits); merged PRs in SciPy and statsmodels.",
            st,
        )
    )
    story.append(bullet("<b>Problem Solving:</b> 130+ LeetCode problems solved.", st))
    story.append(
        bullet(
            "<b>Academics &amp; Leadership:</b> JEE Main 2025 — 96.46 percentile overall (97 percentile Maths); "
            "Class XII Mathematics — 99/100; NCC Certificate A (A Grade), 4 Karnataka Battalion NCC.",
            st,
        )
    )

    story.append(Spacer(1, 2))
    doc.build(story)
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
