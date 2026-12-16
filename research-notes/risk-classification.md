# How the intended use changes the rules

The Commission uses four broad risk categories to explain the Act. They help a developer ask the right questions. Some duties can overlap. For example, Article 50(6) preserves Chapter III requirements where both apply. [S4](../SOURCES.md#s4) [S13](../SOURCES.md#s13)

| Intended use | Treatment | What a developer should check |
| --- | --- | --- |
| Infer employees’ emotions from biometric data to score morale | Generally prohibited | Article 5(1)(f) makes exceptions for medical or safety reasons. Routine morale scoring does not fit that description. [S7](../SOURCES.md#s7) |
| Rank applicants to decide who gets an interview | Generally high-risk | Annex III, point 4(a) covers screening and evaluation. Check Article 6(3) before classifying an individual tool. [S8](../SOURCES.md#s8) [S9](../SOURCES.md#s9) |
| Provide a chatbot that could pass for a human adviser | Transparency duty | Under Article 50(1), the provider must ordinarily inform people that they are dealing with AI unless it is obvious in context. [S4](../SOURCES.md#s4) |
| Sort ordinary spam | Usually minimal risk | The Commission uses spam filtering as an example. Other laws may still govern the data. [S13](../SOURCES.md#s13) |

## A hiring example for programmers

A program that converts application files into a common format performs a different task from one that scores candidates and removes the bottom half. For a listed use, Article 6(3) allows a narrow exception when the system poses no significant risk of harm and meets one of the listed conditions, such as doing a narrow procedural task. The provider must document an exception assessment. Profiling people in an Annex III use always triggers high-risk classification. [S8](../SOURCES.md#s8)

For a ranking tool, a useful design review asks who can override the shortlist, what decisions are logged and how errors are measured. These questions illustrate the Act’s human oversight, recordkeeping and accuracy requirements. Their application follows the [amended timetable](current-events.md). [S3](../SOURCES.md#s3) [S13](../SOURCES.md#s13)
