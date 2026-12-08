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
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-resources",
          title: "resources",
          description: "A growing collection of my go-to resources and papers I’ve enjoyed reading.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/resources/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "news-selected-to-attend-the-amazon-ml-summer-school-to-learn-fundamental-concepts-and-connect-them-with-practical-applications-from-industry-experts",
          title: 'Selected to attend the Amazon ML Summer School to learn fundamental concepts and...',
          description: "",
          section: "News",},{id: "news-received-the-summer-of-reproducibility-fellowship-and-started-working-as-a-research-fellow-under-prof-fraida-fund-at-nyu-on-data-leakage-in-ml-applications",
          title: 'Received the Summer of Reproducibility Fellowship and started working as a research fellow...',
          description: "",
          section: "News",},{id: "news-began-working-as-a-research-intern-under-prof-sandip-mondal-at-iit-bombay-focusing-on-time-series-prediction-and-forecasting",
          title: 'Began working as a research intern under Prof. Sandip Mondal at IIT Bombay,...',
          description: "",
          section: "News",},{id: "news-started-working-as-a-research-intern-under-dr-amit-sheth-at-ai-institute-uofsc",
          title: 'Started working as a research intern under Dr. Amit Sheth at AI Institute@UofSC...',
          description: "",
          section: "News",},{id: "news-presented-at-a-neurips-2026-workshop-in-san-diego",
          title: 'Presented at a NeurIPS 2026 workshop in San Diego',
          description: "",
          section: "News",},{id: "news-first-paper-as-first-author-introducing-the-gras-benchmark-accepted-at-findings-of-eacl-2026",
          title: 'First Paper as First Author introducing the GRAS Benchmark accepted at Findings of...',
          description: "",
          section: "News",},{id: "news-cameo-has-been-accepted-to-the-ai4good-workshop-neurips-2026",
          title: 'CAMEO has been accepted to the AI4GOOD Workshop @ NeurIPS 2026! 🎉',
          description: "",
          section: "News",},{id: "news-first-solo-paper-framing-model-editing-as-an-rl-problem-has-been-accepted-to-the-findings-of-eacl-2027",
          title: 'First solo paper, framing model editing as an RL problem, has been accepted...',
          description: "",
          section: "News",},{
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
