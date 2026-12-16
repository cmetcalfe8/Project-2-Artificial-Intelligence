# Regulating Intelligence

## The EU AI Act and deepfake disclosure

**Seneca Polytechnic · CEP146 · Essential Tools for Programmer**  
AI Current Event Project · 16 December 2026

**Public YouTube video** — Pending recording and a verified public watch link.

Imagine receiving a convincing video of your dean cancelling an exam. Before you turn around, how could you tell whether the clip was genuine? This fictional example connects a recent European deadline to a problem programmers can test.

[PowerPoint](presentation-materials/presentation.pptx) · [PDF](presentation-materials/presentation.pdf) · [Timed script](presentation-materials/script.md) · [Recording guide](presentation-materials/recording-guide.md)

## Team

| Presenter | Assigned part | Student number |
| --- | --- | --- |
| Carter | Coordinator, campus example and 2026 timeline | Pending approved handling |
| Nikita | Risk classification and hiring example | Pending approved handling |
| Ilia | Provider and deployer obligations, export test | Pending approved handling |
| Maks | Social consequences, trade-offs and closing question | Pending approved handling |

The team must confirm full names and the instructor’s requirements for student numbers before publishing personal information in this public repository.

## Why this is news

On **2 December 2026**, providers of covered generative systems already on the EU market before 2 August reached their deadline for machine-readable marking and detection. Article 50 generally began applying on **2 August 2026**, including a separate requirement for covered deployers to disclose deepfakes to people. The Commission published a voluntary code in June to help organizations implement these obligations. [Timeline and legal references](research-notes/current-events.md)

![Three milestones in 2026 for the EU AI Act’s transparency rules](media-assets/implementation-timeline.png)

## What we found

- A company providing an AI generator and an agency using it professionally can have different obligations. A viewer needs an understandable disclosure. Detection software needs a readable signal. [Article 50 analysis](research-notes/transparency-and-enforcement.md)
- The use of an AI tool matters. Sorting junk mail and ranking job applicants pose different risks. [Risk examples](research-notes/risk-classification.md) · [Risk diagram](media-assets/risk-framework-diagram.png)
- In a [reproducible export test](code-demos/README.md), a sample JPEG tag disappeared after a default resize. The same resize with metadata retention kept it. This tests an ordinary field. It cannot establish legal compliance or prove that a video is genuine.
- A disclosure could prompt a student to verify the exam schedule. Supporting the disclosure across file formats takes engineering time, which can compete with new features. [Social impact and trade-offs](research-notes/societal-impact.md)

## Discussion question

> If a platform strips the AI label from a deepfake when someone reposts it, who should be responsible for warning the next viewer, and why?

[GitHub Discussions](https://github.com/cmetcalfe8/Project-2-Artificial-Intelligence/discussions)

## Research and sources

Start with the [campus example and scope](research-notes/eu-ai-act-overview.md). The [research log](research-notes/research-process-log.md) records the checks and corrections. The [annotated source register](SOURCES.md) includes all references, dates, limitations and a slide-by-slide evidence map.

The key legal texts are [Article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), [Article 111(4)](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111) and [Article 113](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113). The [Commission FAQ](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act) explains the grace period.

## Evaluations and reflection

The students will write the evaluation prompts after the public video is ready. Both records are pending. The [reflection](reflection.md) documents the preparation work and identifies where group judgments are still needed.

[Evaluation rubric](ai-evaluation/README.md) · [ChatGPT record](ai-evaluation/chatgpt.md) · [Second model record](ai-evaluation/second-ai-model.md)

## Collaboration and submission

[Issues](https://github.com/cmetcalfe8/Project-2-Artificial-Intelligence/issues) · [Pull requests](https://github.com/cmetcalfe8/Project-2-Artificial-Intelligence/pulls) · [Task assignments](project-management/task-assignments.md) · [Submission checklist](project-management/submission-checklist.md) · [Rubric audit](project-management/rubric-audit.md)
