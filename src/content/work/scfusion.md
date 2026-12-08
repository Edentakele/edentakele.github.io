---
title: SCFusion
summary: An evaluation of build-time and runtime detection for software supply chain attacks. Combining the two detectors covered 63.3% of attack stages, versus 37.4% and 33.1% for each alone. Accepted at ITTSCONF 2026.
kind: MSc thesis
year: '2026'
status: shipped
featured: true
order: 1
links:
  - label: Code & artifacts
    href: https://github.com/Edentakele/supply-chain-attack-detection-experimental-artifacts
---

## The problem

Software supply chain attacks unfold across the software lifecycle: during installation, building, and execution. A detector that watches only one of those stages may see only part of the attack.

Most behavior-monitoring tools sit on one side of that divide. Build-time tools record what happens while software is built. Runtime tools watch what it does once it runs. My thesis asked a simple question: do the two together see more of an attack than either one alone?

## What I did

I evaluated two detectors on the same attacks:

- **Foreman** at build time, which records file and environment changes during the build
- **GoLeash** at runtime, which enforces least-privilege policies for Go applications using eBPF

Both were tested on all seven scenarios of **SynthChain**, a public benchmark of simulated multi-stage supply chain attacks. Because the benchmark's executable payloads are not publicly released, I built safe behavioral surrogates that reproduce each scenario's observable steps.

The two detectors report very different things, so I developed **SCFusion**, a stage-normalization method: it maps each detector's observations onto a shared set of attack stages, so the two can be compared and combined.

## Results

Across the seven scenarios, the combined stage sets covered **63.3%** of attack stages on average, compared with **37.4%** for Foreman and **33.1%** for GoLeash.

The detectors were complementary in five scenarios and overlapped in two. Installation was the stage most often missed by both. Some stages were not exercised by the surrogates at all; these are reported separately rather than counted as detector misses.

## Paper

E. T. Abtew, O. Ceylan, R. Creutzburg, and N. Shivananjappa, "Cross-Layer Evaluation and Fusion of Build-Time and Runtime Detection for Software Supply Chain Attacks," *2nd International Conference on Information Technologies, Trends and Systems (ITTSCONF 2026)*, SETSCI Conference Proceedings, Dec. 2026.
