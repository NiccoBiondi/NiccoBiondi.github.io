// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "publications in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Full curriculum vitae.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-our-paper-cl2r-compatible-lifelong-learning-representations-has-been-accepted-for-publication-in-acm-transactions-on-multimedia-computing-communications-and-applications-you-can-read-the-preprint-on-arxiv",
          title: 'Our paper “CL2R: Compatible Lifelong Learning Representations” has been accepted for publication in...',
          description: "",
          section: "News",},{id: "news-our-paper-stationary-representations-optimally-approximating-compatibility-and-implications-for-improved-model-replacements-has-been-accepted-for-publication-in-proceedings-of-the-ieee-cvf-conference-on-computer-vision-and-pattern-recognition-cvpr-you-can-read-the-preprint-on-arxiv",
          title: 'Our paper “Stationary Representations: Optimally Approximating Compatibility and Implications for Improved Model Replacements”...',
          description: "",
          section: "News",},{id: "news-successfully-defended-my-phd-thesis-at-the-university-of-florence",
          title: 'Successfully defended my PhD thesis at the University of Florence.',
          description: "",
          section: "News",},{id: "news-our-paper-lambda-orthogonality-regularization-for-compatible-representation-learning-has-been-accepted-for-publication-in-the-thirty-ninth-annual-conference-on-neural-information-processing-systems-neurips2025-you-can-read-the-preprint-on-arxiv",
          title: 'Our paper “$\lambda$-Orthogonality Regularization for Compatible Representation Learning” has been accepted for publication...',
          description: "",
          section: "News",},{id: "news-excited-to-start-as-assistant-professor-rtd-a-at-the-mhug-lab-university-of-trento",
          title: 'Excited to start as Assistant Professor (RTD-A) at the MHUG Lab, University of...',
          description: "",
          section: "News",},{id: "news-our-paper-mitigating-negative-flips-via-margin-preserving-training-has-been-accepted-at-aaai-2026",
          title: 'Our paper “Mitigating Negative Flips via Margin Preserving Training” has been accepted at...',
          description: "",
          section: "News",},{id: "news-awarded-a-cineca-iscra-d-grant-project-read-call-10-as-pi-including-a-30-tb-data-repository-on-the-leonardo-supercomputer",
          title: 'Awarded a CINECA ISCRA-D grant (project ReAD, call 10) as PI, including a...',
          description: "",
          section: "News",},{id: "news-our-paper-parameter-efficient-vision-transformer-adaptation-for-stem-quality-classification-from-smartphone-forest-images-has-been-accepted-in-smart-agricultural-technology",
          title: 'Our paper “Parameter-efficient Vision Transformer Adaptation for Stem Quality Classification from Smartphone Forest...',
          description: "",
          section: "News",},{id: "news-our-paper-pepr-privileged-event-based-predictive-regularization-for-domain-generalization-has-been-accepted-to-cvpr-2026-as-a-findings-paper-read-the-preprint-on-arxiv-or-visit-the-project-page",
          title: 'Our paper “PEPR: Privileged Event-based Predictive Regularization for Domain Generalization” has been accepted...',
          description: "",
          section: "News",},{id: "news-our-paper-improving-generalization-in-ai-generated-facial-image-detection-via-explainable-recovery-has-been-accepted-at-the-14th-acm-workshop-on-information-hiding-and-multimedia-security-ih-amp-amp-mmsec-2026-florence-it",
          title: 'Our paper “Improving Generalization in AI-Generated Facial Image Detection via Explainable Recovery” has...',
          description: "",
          section: "News",},{id: "news-our-paper-a-stationary-and-therefore-compatible-representation-is-all-you-need-has-been-accepted-at-ieee-tpami",
          title: 'Our paper “A Stationary (and Therefore Compatible) Representation is All You Need” has...',
          description: "",
          section: "News",},{id: "news-attending-cvpr-2026-in-denver-co-june-3-7-come-say-hi-if-you-re-around",
          title: 'Attending CVPR 2026 in Denver, CO, June 3–7 — come say hi if...',
          description: "",
          section: "News",},{id: "news-our-paper-video-representation-and-temporal-modeling-for-shoplifting-detection-in-retail-environments-has-been-accepted-at-the-retailvision7-workshop-of-eccv-2026-malmö-se",
          title: 'Our paper “Video Representation and Temporal Modeling for Shoplifting Detection in Retail Environments”...',
          description: "",
          section: "News",},{id: "news-i-have-been-appointed-managing-editor-of-computer-vision-and-image-understanding-cviu-elsevier-for-the-term-2026-2028",
          title: 'I have been appointed Managing Editor of Computer Vision and Image Understanding (CVIU),...',
          description: "",
          section: "News",},{id: "news-our-paper-painting-change-map-as-guidance-for-generating-painting-processes-has-been-accepted-to-wacv-2027-round-1",
          title: 'Our paper “Painting Change Map as guidance for generating painting processes” has been...',
          description: "",
          section: "News",},{id: "news-serving-as-area-chair-for-cvpr-2027-and-acm-multimedia-2026",
          title: 'Serving as Area Chair for CVPR 2027 and ACM Multimedia 2026.',
          description: "",
          section: "News",},{id: "news-three-papers-accepted-at-neurips-2026-spherical-interpolation-for-backward-compatible-multimodal-representations-wasp-weakly-aligned-spatiotemporal-pairs-for-fetal-brain-mri-ultrasound-learning-and-distmoe-rehearsal-free-routing-in-mixture-of-experts-for-distributed-instruction-tuning",
          title: 'Three papers accepted at NeurIPS 2026: “Spherical Interpolation for Backward-Compatible Multimodal Representations”, “WASP:...',
          description: "",
          section: "News",},{id: "news-our-paper-continual-facial-deepfake-detection-using-relative-representations-has-been-accepted-to-computer-vision-and-image-understanding-cviu-elsevier",
          title: 'Our paper “Continual Facial Deepfake Detection Using Relative Representations” has been accepted to...',
          description: "",
          section: "News",},{id: "news-our-workshop-life-fg-lifelong-face-and-gesture-models-has-been-accepted-at-ieee-fg-2027-marrakesh-morocco-stay-tuned-for-the-call-for-papers",
          title: 'Our workshop LIFE-FG: Lifelong Face and Gesture Models has been accepted at IEEE...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "projects-continual-facial-deepfake-detection-using-relative-representations",
          title: 'Continual Facial Deepfake Detection Using Relative Representations',
          description: "Computer Vision and Image Understanding (CVIU), 2026",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cfd-rr/";
            },},{id: "projects-pepr-privileged-event-based-predictive-regularization-for-domain-generalization",
          title: 'PEPR: Privileged Event-based Predictive Regularization for Domain Generalization',
          description: "CVPR 2026 Findings",
          section: "Projects",handler: () => {
              window.location.href = "/projects/pepr/";
            },},{id: "projects-a-stationary-and-therefore-compatible-representation-is-all-you-need",
          title: 'A Stationary (and Therefore Compatible) Representation is All You Need',
          description: "IEEE Transactions on Pattern Analysis and Machine Intelligence, 2026",
          section: "Projects",handler: () => {
              window.location.href = "/projects/stationary-tpami/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6E%69%63%63%6F%6C%6F.%62%69%6F%6E%64%69@%75%6E%69%74%6E.%69%74", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/NiccoBiondi", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/niccolò-biondi-6904bb182", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=B7VHm9UAAAAJ", "_blank");
        },
      },{
        id: 'social-work',
        title: 'Work',
        section: 'Socials',
        handler: () => {
          window.open("https://mhug.disi.unitn.it/people/niccolo-biondi/", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/NiccoBio", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
