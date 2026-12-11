---
layout: project
short: CFD-RR
title: "Continual Facial Deepfake Detection Using Relative Representations"
description: Computer Vision and Image Understanding (CVIU), 2026
img: assets/img/projects/cfd_rr/workflow_cfdrr.png
importance: 2
category: research
permalink: /projects/cfd-rr/
---

<!-- ===================== HEADER ===================== -->
<div class="project-header">
  <div class="project-authors">
    Gianluca Giuliani&ensp;·&ensp;
    <a href="https://niccobiondi.github.io">Niccolò Biondi</a>&ensp;·&ensp;
    Andrea Ciamarra&ensp;·&ensp;
    Roberto Caldelli&ensp;·&ensp;
    Alberto Del Bimbo
  </div>
  <div style="font-size:0.88rem; color:var(--global-text-color-light); margin-bottom:0.8rem;">
    Independent Researcher&ensp;·&ensp;University of Florence&ensp;·&ensp;University of Trento&ensp;·&ensp;CNIT&ensp;·&ensp;Universitas Mercatorum
  </div>
  <div style="margin-bottom:0.8rem;">
    <span class="project-venue-badge">CVIU 2026</span>
  </div>
  <div class="project-links">
    <!-- Replace href="#" and drop class="link-soon" once each link is available -->
    <a href="#" class="link-soon"><i class="fa-solid fa-file-lines"></i> Paper (coming soon)</a>
    <a href="https://github.com/NiccoBiondi/CVIU2026_CFD-RR"><i class="fa-brands fa-github"></i> Code</a>
    <a href="https://github.com/NiccoBiondi/CVIU2026_CFD-RR#2-data-building-hqfd"><i class="fa-solid fa-database"></i> HQFD Dataset</a>
  </div>
</div>

<!-- ===================== TEASER ===================== -->
<div class="row justify-content-center mb-4">
  <div class="col-md-6 mb-2">
    <img src="/assets/img/projects/cfd_rr/workflow_conventional.png" alt="Conventional continual deepfake detection" style="width:100%; border-radius:8px;" />
    <div class="caption mt-1" style="text-align:center; font-size:0.85rem;">(a) Conventional deepfake detection</div>
  </div>
  <div class="col-md-6 mb-2">
    <img src="/assets/img/projects/cfd_rr/workflow_cfdrr.png" alt="CFD-RR continual deepfake detection" style="width:100%; border-radius:8px;" />
    <div class="caption mt-1" style="text-align:center; font-size:0.85rem;">(b) Our proposed CFD-RR</div>
  </div>
  <div class="col-md-12">
    <div class="caption mt-2" style="text-align:center; font-size:0.85rem; color:var(--global-text-color-light);">
      (a) Conventional detectors are fine-tuned on each new generator and forget earlier ones.
      (b) CFD-RR keeps a frozen backbone and a fixed set of real anchors, and updates only a
      lightweight classifier as new generators appear over time.
    </div>
  </div>
</div>

<!-- ===================== TL;DR ===================== -->
<div class="section-title">TL;DR</div>

<div class="tldr-wrapper">
  <div class="tldr-depth-control">
    <button class="tldr-depth-btn tldr-active" onclick="switchTLDR(this,'short')">Short</button>
    <button class="tldr-depth-btn" onclick="switchTLDR(this,'medium')">Medium</button>
    <button class="tldr-depth-btn" onclick="switchTLDR(this,'long')">Abstract</button>
  </div>

  <div class="tldr-panel" id="tldr-short">
    <span class="tldr-tag">1 sentence</span>
    Describe every face by how similar it is to a fixed set of <em>real</em> faces, and a deepfake
    detector can keep learning new generators <em>without replaying old fakes and almost without forgetting</em>.
  </div>

  <div class="tldr-panel d-none" id="tldr-medium">
    <span class="tldr-tag">~80 words</span>
    New face generators keep appearing, and fine-tuning a detector on each one makes it forget the
    previous ones. We treat this as <strong>rehearsal-free dataset-incremental learning</strong>: the task
    stays real-vs-fake, the fake distribution shifts, and old fakes are never stored. <strong>CFD-RR</strong>
    freezes the backbone and represents each image by its <strong>cosine similarities to fixed real
    anchors</strong>. Because real faces are a stable reference, this space never drifts, and only a
    0.02M-parameter linear head is updated. CFD-RR gives the lowest forgetting on the new <strong>HQFD</strong>
    benchmark and on CDDB.
  </div>

  <div class="tldr-panel d-none" id="tldr-long">
    <span class="tldr-tag">Abstract</span>
    Facial deepfake detection is increasingly challenged by the rapid emergence of new generative
    models, whose artifacts may differ substantially from those observed during training. While
    existing detectors often achieve strong closed-set performance, adapting them to new forgery
    domains can cause catastrophic forgetting. In this work, we formulate facial image deepfake
    detection as a dataset-incremental learning problem, where the binary task remains fixed but
    the fake distribution changes over time, and previous synthetic samples are not stored or
    replayed. We propose CFD-RR, a Continual Facial Deepfake detection approach based on Relative
    Representations. CFD-RR keeps the backbone frozen, selects a fixed set of real facial anchors,
    and represents each image through its similarities to these anchors, enabling lightweight
    updates in which only a compact classifier is trained across sequential domains. We evaluate
    CFD-RR on HQFD, a novel facial deepfake benchmark, and on the established CDDB benchmark.
    Results show that CFD-RR achieves strong final AUC, reduces forgetting, and improves forward
    transfer compared with representative continual-learning baselines.
  </div>
</div>

<!-- ===================== KEY IDEAS ===================== -->
<div class="section-title">Key Contributions</div>

<div class="row g-3">
  <div class="col-md-4">
    <div class="contrib-card">
      <div class="contrib-card-num">1</div>
      <h6>Rehearsal-free Setting</h6>
      <p>Deepfake detection as <em>dataset-incremental</em> learning: the label space stays
      real-vs-fake, new generators arrive one at a time, real images stay available, and
      previous fakes are <em>never stored or replayed</em>.</p>
    </div>
  </div>
  <div class="col-md-4">
    <div class="contrib-card">
      <div class="contrib-card-num">2</div>
      <h6>Real-Anchored Relative Representation</h6>
      <p>Each image is encoded by its cosine similarities to <em>K</em> fixed real anchors on a
      frozen backbone. The representation cannot drift, so only a tiny linear head is
      trained at each step.</p>
    </div>
  </div>
  <div class="col-md-4">
    <div class="contrib-card">
      <div class="contrib-card-num">3</div>
      <h6>HQFD Benchmark</h6>
      <p>A new high-quality benchmark: FFHQ real faces against 1024×1024 fakes from StyleGAN,
      StyleGAN2, StyleGAN3, StyleGAN-XL, SD v1.4 and SD v2.1, with chronological,
      GAN-first, diffusion-first and random orders.</p>
    </div>
  </div>
</div>

<!-- ===================== METHOD ===================== -->
<div class="section-title">Method</div>

<p>
  An initial detector is trained on the first real-vs-fake task; its backbone &phi; is then
  <strong>frozen</strong>. Before the continual sequence starts, <em>K</em> real images are sampled
  once from the real training set and their normalized embeddings become the
  <strong>anchors</strong> <strong>a</strong><sub>1</sub>, &hellip;, <strong>a</strong><sub><em>K</em></sub>.
  Every input image is mapped to its vector of similarities to these anchors, and a linear
  classifier on top of this vector predicts real or fake. At each new step, only the
  classifier is trained, starting from the weights of the previous step.
</p>

<div class="method-box">
  $$\mathbf{z}(x) = \frac{\phi(x)}{\lVert \phi(x) \rVert_2}, \qquad
  \mathbf{r}(x) = \big[\, \mathbf{z}(x)^\top \mathbf{a}_1,\ \dots,\ \mathbf{z}(x)^\top \mathbf{a}_K \,\big] \in \mathbb{R}^K,
  \qquad D_t(x) = \sigma\big(g_t(\mathbf{r}(x))\big)$$
  <strong>Key insight:</strong> fake images change with every new generator, but real faces stay the
  same. Anchoring the representation to real faces gives every generator the same frame of
  reference, so <em>representation-level forgetting is excluded by construction</em> and the
  classifier learns "how far from real" an image is, a cue that transfers across generators.
</div>

<div class="row justify-content-center mt-3">
  <div class="col-md-10">
    <img src="/assets/img/projects/cfd_rr/method.png" alt="CFD-RR method" style="width:100%; border-radius:8px;" />
    <div class="caption mt-2" style="text-align:center; font-size:0.85rem; color:var(--global-text-color-light);">
      A frozen backbone embeds the input face, which is compared by cosine similarity with fixed
      real anchors (stars). The similarity vector feeds a linear classifier, the only component
      updated during continual learning.
    </div>
  </div>
</div>

<!-- ===================== RESULTS ===================== -->
<div class="section-title">Results</div>

<p>
  All methods share the same ResNet-50 backbone, and no method replays previous fake samples.
  We report final Continual AUC (C-AUC, higher is better) and Backward Transfer (BWT-AUC, closer
  to zero means less forgetting). Joint training keeps all past fakes and serves as an upper bound.
  The curves show how C-AUC evolves as each new generator is added: a flat line means nothing is forgotten.
</p>

<h5 style="margin-top:1.5rem; font-weight:700;">HQFD (6 generators, 4 task orders)</h5>
<div class="cauc-curves" style="background:#fff; border-radius:8px; padding:0.8rem 0.6rem 0.4rem; margin:0.8rem 0 1rem;">
  <img src="/assets/img/projects/cfd_rr/cauc_legend.png" alt="Legend: Baseline, iCaRL, FD, KD, EWC, UCIR, DER++, Ours, Joint, Cumulative" style="display:block; width:100%; max-width:900px; margin:0 auto 0.6rem;" loading="lazy" />
  <div class="row g-2" style="color:#333;">
    <div class="col-6 col-md-3 mb-2">
      <img src="/assets/img/projects/cfd_rr/ffhq_seqA_cauc.png" alt="C-AUC curve, Chronological" style="width:100%;" loading="lazy" />
      <div class="caption mt-1" style="text-align:center; font-size:0.85rem;">Chronological</div>
    </div>
    <div class="col-6 col-md-3 mb-2">
      <img src="/assets/img/projects/cfd_rr/ffhq_seqB_cauc.png" alt="C-AUC curve, GAN first" style="width:100%;" loading="lazy" />
      <div class="caption mt-1" style="text-align:center; font-size:0.85rem;">GAN first</div>
    </div>
    <div class="col-6 col-md-3 mb-2">
      <img src="/assets/img/projects/cfd_rr/ffhq_seqC_cauc.png" alt="C-AUC curve, Diffusion first" style="width:100%;" loading="lazy" />
      <div class="caption mt-1" style="text-align:center; font-size:0.85rem;">Diffusion first</div>
    </div>
    <div class="col-6 col-md-3 mb-2">
      <img src="/assets/img/projects/cfd_rr/ffhq_seqD_cauc.png" alt="C-AUC curve, Random" style="width:100%;" loading="lazy" />
      <div class="caption mt-1" style="text-align:center; font-size:0.85rem;">Random</div>
    </div>
  </div>
</div>
<div class="caption" style="text-align:center; font-size:0.85rem; color:var(--global-text-color-light); margin-bottom:1rem;">
  C-AUC after each step on HQFD; the x-axis lists the generators in the order they arrive. CFD-RR (thick orange) stays
  close to the Joint and Cumulative upper bounds in every order, while the other methods drop sharply when the
  generator family changes.
</div>
<div class="results-highlight">
  <table>
    <thead>
      <tr>
        <th rowspan="2" style="text-align:left;">Method</th>
        <th colspan="2">Chronological</th>
        <th colspan="2">GAN first</th>
        <th colspan="2">Diffusion first</th>
        <th colspan="2">Random</th>
      </tr>
      <tr>
        <th>C-AUC</th><th>BWT</th><th>C-AUC</th><th>BWT</th><th>C-AUC</th><th>BWT</th><th>C-AUC</th><th>BWT</th>
      </tr>
    </thead>
    <tbody>
      <tr class="ref"><td class="method-col">Joint (upper bound)</td><td>1.000</td><td>0.000</td><td>1.000</td><td>0.000</td><td>1.000</td><td>0.000</td><td>1.000</td><td>0.000</td></tr>
      <tr><td class="method-col">Fine-tuning</td><td>0.670</td><td>-0.396</td><td>0.736</td><td>-0.317</td><td>0.880</td><td>-0.144</td><td>0.729</td><td>-0.325</td></tr>
      <tr><td class="method-col">EWC</td><td>0.713</td><td>-0.345</td><td>0.758</td><td>-0.291</td><td>0.924</td><td>-0.091</td><td>0.824</td><td>-0.211</td></tr>
      <tr><td class="method-col">KD</td><td>0.985</td><td>-0.018</td><td>0.903</td><td>-0.116</td><td>0.994</td><td>-0.007</td><td>0.973</td><td>-0.032</td></tr>
      <tr><td class="method-col">DER++</td><td>0.986</td><td>-0.016</td><td>0.976</td><td>-0.029</td><td>0.992</td><td>-0.010</td><td>0.992</td><td>-0.010</td></tr>
      <tr class="ours"><td class="method-col">CFD-RR (ours)</td><td>0.989</td><td>-0.009</td><td>0.977</td><td>-0.023</td><td>0.992</td><td>-0.005</td><td>0.993</td><td>-0.006</td></tr>
    </tbody>
  </table>
  <div class="results-caption">CFD-RR has the least forgetting in every order and the best C-AUC in three of four.</div>
</div>

<h5 style="margin-top:1.5rem; font-weight:700;">CDDB (heterogeneous fake-media streams)</h5>
<div class="cauc-curves" style="background:#fff; border-radius:8px; padding:0.8rem 0.6rem 0.4rem; margin:0.8rem 0 1rem;">
  <img src="/assets/img/projects/cfd_rr/cauc_legend.png" alt="Legend: Baseline, iCaRL, FD, KD, EWC, UCIR, DER++, Ours, Joint, Cumulative" style="display:block; width:100%; max-width:900px; margin:0 auto 0.6rem;" loading="lazy" />
  <div class="row g-2" style="color:#333;">
    <div class="col-6 col-md-3 mb-2">
      <img src="/assets/img/projects/cfd_rr/cddb_easy_cauc.png" alt="C-AUC curve, Easy (7 tasks)" style="width:100%;" loading="lazy" />
      <div class="caption mt-1" style="text-align:center; font-size:0.85rem;">Easy (7 tasks)</div>
    </div>
    <div class="col-6 col-md-3 mb-2">
      <img src="/assets/img/projects/cfd_rr/cddb_hard_cauc.png" alt="C-AUC curve, Hard (5 tasks)" style="width:100%;" loading="lazy" />
      <div class="caption mt-1" style="text-align:center; font-size:0.85rem;">Hard (5 tasks)</div>
    </div>
    <div class="col-6 col-md-3 mb-2">
      <img src="/assets/img/projects/cfd_rr/cddb_long_cauc.png" alt="C-AUC curve, Long (12 tasks)" style="width:100%;" loading="lazy" />
      <div class="caption mt-1" style="text-align:center; font-size:0.85rem;">Long (12 tasks)</div>
    </div>
    <div class="col-6 col-md-3 mb-2">
      <img src="/assets/img/projects/cfd_rr/cddb_groupedlong_cauc.png" alt="C-AUC curve, Grouped Long (4 tasks)" style="width:100%;" loading="lazy" />
      <div class="caption mt-1" style="text-align:center; font-size:0.85rem;">Grouped Long (4 tasks)</div>
    </div>
  </div>
</div>
<div class="caption" style="text-align:center; font-size:0.85rem; color:var(--global-text-color-light); margin-bottom:1rem;">
  C-AUC after each step on the four CDDB protocols. The longer the sequence, the wider the gap between CFD-RR and
  the other rehearsal-free methods.
</div>
<div class="results-highlight">
  <table>
    <thead>
      <tr>
        <th style="text-align:left;">Method</th>
        <th>Easy (7)</th><th>Hard (5)</th><th>Long (12)</th><th>Grouped Long (4)</th>
      </tr>
    </thead>
    <tbody>
      <tr class="ref"><td class="method-col">Joint (upper bound)</td><td>0.983</td><td>0.957</td><td>0.926</td><td>0.949</td></tr>
      <tr><td class="method-col">Fine-tuning</td><td>0.653</td><td>0.595</td><td>0.534</td><td>0.704</td></tr>
      <tr><td class="method-col">KD</td><td>0.692</td><td>0.776</td><td>0.526</td><td>0.869</td></tr>
      <tr><td class="method-col">DER++</td><td>0.852</td><td>0.699</td><td>0.662</td><td>0.804</td></tr>
      <tr class="ours"><td class="method-col">CFD-RR (ours)</td><td>0.854</td><td>0.782</td><td>0.719</td><td>0.907</td></tr>
    </tbody>
  </table>
  <div class="results-caption">Final C-AUC. CFD-RR is best on all four protocols, with the largest gains on the long sequences.</div>
</div>

<div class="method-box" style="margin-top:1.5rem;">
  <strong>Lightweight by design.</strong> At each step CFD-RR trains <strong>0.02M parameters</strong>,
  less than 0.1% of the 23.5M updated by the other methods, and adds only 0.3&nbsp;ms of latency at
  inference. Before seeing a new generator, it already reaches an average AUC of 0.93–0.97 on it,
  against 0.82–0.93 for the best competing method.
</div>

<!-- ===================== CITATION ===================== -->
<div class="section-title">Citation</div>

<div style="position:relative;">
<pre class="citation-block" id="citation-block">@article{giuliani2026continual,
  title   = {Continual Facial Deepfake Detection Using Relative Representations},
  author  = {Giuliani, Gianluca and Biondi, Niccolò and Ciamarra, Andrea and Caldelli, Roberto and Del Bimbo, Alberto},
  journal = {Computer Vision and Image Understanding},
  year    = {2026}
}</pre>
<button class="copy-btn" onclick="copyBib()">Copy</button>
</div>

<!-- ===================== SCRIPTS ===================== -->
<script>
function switchTLDR(btn, level) {
  document.querySelectorAll('.tldr-depth-btn').forEach(b => b.classList.remove('tldr-active'));
  btn.classList.add('tldr-active');
  document.querySelectorAll('.tldr-panel').forEach(p => p.classList.add('d-none'));
  document.getElementById('tldr-' + level).classList.remove('d-none');
}
function copyBib() {
  var text = document.getElementById('citation-block').innerText;
  navigator.clipboard.writeText(text).then(function() {
    var btn = document.querySelector('.copy-btn');
    btn.textContent = 'Copied!';
    setTimeout(function() { btn.textContent = 'Copy'; }, 2000);
  });
}
</script>
