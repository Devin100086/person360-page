function copyBibTeX() {
  const bibtexElement = document.getElementById("bibtex-code");
  const button = document.querySelector(".copy-bibtex-btn");
  const copyText = button ? button.querySelector(".copy-text") : null;

  if (!bibtexElement || !button || !copyText) {
    return;
  }

  const finishCopy = function () {
    button.classList.add("copied");
    copyText.textContent = "Copied";

    window.setTimeout(function () {
      button.classList.remove("copied");
      copyText.textContent = "Copy";
    }, 2000);
  };

  navigator.clipboard.writeText(bibtexElement.textContent).then(finishCopy).catch(function () {
    const textArea = document.createElement("textarea");
    textArea.value = bibtexElement.textContent;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
    finishCopy();
  });
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

const comparisonScenes = [
  {
    id: "scene1",
    group: "static",
    label: "Scene 1",
    title: "Scene 1: static-method comparison",
    description: "3DGS, FastGS, GaussianEditor, Person360, and Speedy-Splat on the first portrait scene.",
    ours: {
      label: "Person360",
      src: "static/videos/comparisons/scene1/person360.mp4"
    },
    baselines: [
      {
        id: "3dgs",
        label: "3DGS",
        src: "static/videos/comparisons/scene1/3dgs.mp4"
      },
      {
        id: "fastgs",
        label: "FastGS",
        src: "static/videos/comparisons/scene1/fastgs.mp4"
      },
      {
        id: "gseditor",
        label: "GaussianEditor",
        src: "static/videos/comparisons/scene1/gseditor.mp4"
      },
      {
        id: "speedy-splat",
        label: "Speedy-Splat",
        src: "static/videos/comparisons/scene1/speedy_splat.mp4"
      }
    ]
  },
  {
    id: "scene2",
    group: "static",
    label: "Scene 2",
    title: "Scene 2: static-method comparison",
    description: "A second portrait scene with the same family of methods, showing robustness across identities and backgrounds.",
    ours: {
      label: "Person360",
      src: "static/videos/comparisons/scene2/person360.mp4"
    },
    baselines: [
      {
        id: "3dgs",
        label: "3DGS",
        src: "static/videos/comparisons/scene2/3dgs.mp4"
      },
      {
        id: "fastgs",
        label: "FastGS",
        src: "static/videos/comparisons/scene2/fastgs.mp4"
      },
      {
        id: "gseditor",
        label: "GaussianEditor",
        src: "static/videos/comparisons/scene2/gseditor.mp4"
      },
      {
        id: "speedy-splat",
        label: "Speedy-Splat",
        src: "static/videos/comparisons/scene2/speedysplat.mp4"
      }
    ]
  },
  {
    id: "scene3",
    group: "dynamic",
    label: "Scene 3",
    title: "Scene 3: dynamic-baseline comparison",
    description: "Comparison against dynamic reconstruction baselines on a mostly static portrait scene with subtle facial motion.",
    ours: {
      label: "Person360",
      src: "static/videos/comparisons/scene3/person360.mp4"
    },
    baselines: [
      {
        id: "4dgs",
        label: "4DGS",
        src: "static/videos/comparisons/scene3/4dgs.mp4"
      },
      {
        id: "deformable-gs",
        label: "Deformable-GS",
        src: "static/videos/comparisons/scene3/deformablegs.mp4"
      }
    ]
  }
];

const ablationScenes = [
  {
    id: "edar",
    label: "EDAR",
    title: "EDAR: Environment-Decoupled Appearance Regularization",
    description: "Compare the full EDAR design against removing the module entirely or keeping only the bilateral-grid correction.",
    tracks: [
      {
        label: "w/o EDAR",
        src: "static/videos/ablation/EDAR/without.mp4"
      },
      {
        label: "+ bilateral grid",
        src: "static/videos/ablation/EDAR/+grid.mp4"
      },
      {
        label: "+ bilateral grid & sparse depth",
        src: "static/videos/ablation/EDAR/person360.mp4"
      }
    ]
  },
  {
    id: "close-up",
    label: "Close-up Prior",
    title: "Additional close-up portrait supervision",
    description: "Fixed pseudo-target supervision or removing the diffusion prior both weaken close-up portrait detail recovery compared with the full refresh strategy.",
    tracks: [
      {
        label: "w/o Face prior injection",
        src: "static/videos/ablation/close-up/w_o_diffusion.mp4"
      },
      {
        label: "w/o extra pose",
        src: "static/videos/ablation/close-up/w_fixed.mp4"
      },
      {
        label: "Person360",
        src: "static/videos/ablation/close-up/person360.mp4"
      }
    ]
  },
  {
    id: "finetune",
    label: "Fine-tuning",
    title: "Scene-specific diffusion fine-tuning",
    description: "Adapting the portrait prior to each scene yields cleaner detail synthesis than using the unfine-tuned model directly.",
    tracks: [
      {
        label: "w/o Fine-tuning",
        src: "static/videos/ablation/finetune/w_o_fintune.mp4"
      },
      {
        label: "w/ Fine-tuning",
        src: "static/videos/ablation/finetune/w_finetune.mp4"
      }
    ]
  },
  {
    id: "reference",
    label: "Reference",
    title: "Reference-view conditioning",
    description: "Reference-guided identity conditioning improves cross-view portrait consistency and preserves cleaner local facial structure.",
    tracks: [
      {
        label: "w/o reference-view condition",
        src: "static/videos/ablation/ref/w_o_ref.mp4"
      },
      {
        label: "w/ reference-view condition",
        src: "static/videos/ablation/ref/person360.mp4"
      }
    ]
  }
];

function requestSafePlay(video) {
  if (!video) {
    return;
  }

  const playPromise = video.play();

  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(function () {
      return null;
    });
  }
}

function getVideoPoster(videoSource) {
  if (!videoSource) {
    return "";
  }

  return "static/images/posters/" + videoSource
    .replace(/^static\/videos\//, "")
    .replace(/^static\//, "")
    .replace(/\.mp4(?:\?.*)?$/, ".jpg");
}

function setVideoSource(video, videoSource) {
  if (!video) {
    return;
  }

  video.poster = getVideoPoster(videoSource);
  video.src = videoSource;
}

function getBufferedPercent(video) {
  if (!video || !Number.isFinite(video.duration) || video.duration <= 0 || !video.buffered.length) {
    return null;
  }

  let bufferedEnd = 0;

  for (let index = 0; index < video.buffered.length; index += 1) {
    bufferedEnd = Math.max(bufferedEnd, video.buffered.end(index));
  }

  return Math.min(100, Math.round((bufferedEnd / video.duration) * 100));
}

function updateVideoLoadingProgress(shell, videos) {
  const loadingLabel = shell.querySelector("[data-video-loading-label]");
  const loadingProgress = shell.querySelector("[data-video-loading-progress]");
  const loadingPercent = shell.querySelector("[data-video-loading-percent]");

  if (!loadingLabel || !loadingProgress || !loadingPercent || !shell.classList.contains("is-loading")) {
    return;
  }

  const bufferedPercents = videos.map(getBufferedPercent).filter(function (percent) {
    return percent !== null;
  });

  if (!bufferedPercents.length) {
    loadingLabel.textContent = "Connecting comparison videos…";
    loadingProgress.removeAttribute("value");
    loadingPercent.textContent = "Starting…";
    return;
  }

  const averagePercent = Math.round(bufferedPercents.reduce(function (sum, percent) {
    return sum + percent;
  }, 0) / bufferedPercents.length);

  loadingLabel.textContent = "Buffering comparison videos…";
  loadingProgress.value = averagePercent;
  loadingPercent.textContent = averagePercent + "% buffered";
}

function syncVideoState(primary, secondary) {
  if (!primary || !secondary || primary.readyState < 2 || secondary.readyState < 2) {
    return;
  }

  if (Math.abs(primary.currentTime - secondary.currentTime) > 0.12) {
    try {
      secondary.currentTime = primary.currentTime;
    } catch (error) {
      return;
    }
  }

  if (primary.paused && !secondary.paused) {
    secondary.pause();
  } else if (!primary.paused && secondary.paused) {
    requestSafePlay(secondary);
  }
}

function syncVideoCluster(primary, videos) {
  videos.forEach(function (video) {
    if (video !== primary) {
      syncVideoState(primary, video);
    }
  });
}

function initVideoComparison(root) {
  if (!root) {
    return;
  }

  const comparisonGroup = root.dataset.comparisonGroup || "";
  const scenes = comparisonScenes.filter(function (scene) {
    return !comparisonGroup || scene.group === comparisonGroup;
  });

  if (!scenes.length) {
    return;
  }

  const sceneTabs = root.querySelector("[data-scene-tabs]");
  const methodTabs = root.querySelector("[data-method-tabs]");
  const sceneHeading = root.querySelector("[data-scene-heading]");
  const sceneDescription = root.querySelector("[data-scene-description]");
  const shell = root.querySelector("[data-compare-shell]");
  const slider = root.querySelector("[data-compare-slider]");
  const leftVideo = root.querySelector("[data-compare-left]");
  const rightVideo = root.querySelector("[data-compare-right]");
  const leftLabel = root.querySelector("[data-left-label]");
  const rightLabel = root.querySelector("[data-right-label]");
  const playToggle = root.querySelector("[data-play-toggle]");

  if (
    !sceneTabs || !methodTabs || !shell || !slider || !leftVideo || !rightVideo || !leftLabel ||
    !rightLabel || !playToggle
  ) {
    return;
  }

  let currentSceneId = root.dataset.defaultScene || scenes[0].id;
  let currentBaselineId = "";
  let isPlaying = true;
  let loadToken = 0;

  function getScene(sceneId) {
    return scenes.find(function (scene) {
      return scene.id === sceneId;
    }) || scenes[0];
  }

  function getBaseline(scene, baselineId) {
    return scene.baselines.find(function (baseline) {
      return baseline.id === baselineId;
    }) || scene.baselines[0];
  }

  function updatePlayToggle() {
    if (!playToggle) {
      return;
    }

    playToggle.textContent = isPlaying ? "Pause" : "Play";
    playToggle.setAttribute("aria-pressed", String(!isPlaying));
  }

  function setDivider(value) {
    if (!shell || !slider) {
      return;
    }

    const numericValue = Number(value);
    const clampedValue = Math.min(100, Math.max(0, Number.isFinite(numericValue) ? numericValue : 50));
    const formattedValue = clampedValue.toFixed(2).replace(/\.00$/, "");

    shell.style.setProperty("--divider-position", formattedValue + "%");
    slider.value = String(clampedValue);
    slider.setAttribute(
      "aria-valuetext",
      "Baseline " + Math.round(clampedValue) + "%, Person360 " + Math.round(100 - clampedValue) + "%"
    );
  }

  function updateAspectRatio(video) {
    if (!video || !video.videoWidth || !video.videoHeight) {
      return;
    }

    shell.style.setProperty("--video-aspect-ratio", video.videoWidth + " / " + video.videoHeight);
  }

  function renderSceneTabs() {
    sceneTabs.hidden = scenes.length < 2;

    if (sceneTabs.hidden) {
      sceneTabs.innerHTML = "";
      return;
    }

    sceneTabs.innerHTML = scenes.map(function (scene) {
      const isActive = scene.id === currentSceneId;

      return "<button type=\"button\" class=\"comparison-tab" + (isActive ? " is-active" : "") +
        "\" role=\"tab\" aria-selected=\"" + String(isActive) + "\" data-scene-id=\"" + scene.id + "\">" +
        scene.label + "</button>";
    }).join("");
  }

  function renderMethodTabs(scene) {
    methodTabs.innerHTML = scene.baselines.map(function (baseline) {
      const isActive = baseline.id === currentBaselineId;

      return "<button type=\"button\" class=\"comparison-method-tab" + (isActive ? " is-active" : "") +
        "\" role=\"tab\" aria-selected=\"" + String(isActive) + "\" data-baseline-id=\"" + baseline.id + "\">" +
        baseline.label + "</button>";
    }).join("");
  }

  function updateCopy(scene, baseline) {
    if (sceneHeading) {
      sceneHeading.textContent = scene.title;
    }

    if (sceneDescription) {
      sceneDescription.textContent = scene.description;
    }

    leftLabel.textContent = baseline.label;
    rightLabel.textContent = scene.ours.label;
  }

  function loadComparisonPair(scene, baseline) {
    let pendingReady = 2;

    loadToken += 1;
    const currentToken = loadToken;

    shell.classList.add("is-loading");
    shell.setAttribute("aria-busy", "true");
    updateVideoLoadingProgress(shell, [leftVideo, rightVideo]);

    function onVideoReady() {
      pendingReady -= 1;

      if (pendingReady !== 0 || currentToken !== loadToken) {
        return;
      }

      shell.classList.remove("is-loading");
      shell.setAttribute("aria-busy", "false");

      updateAspectRatio(leftVideo);

      try {
        leftVideo.currentTime = 0;
        rightVideo.currentTime = 0;
      } catch (error) {
        return;
      }

      if (isPlaying) {
        requestSafePlay(rightVideo);
        requestSafePlay(leftVideo);
      }
    }

    leftVideo.pause();
    rightVideo.pause();

    leftVideo.addEventListener("loadeddata", onVideoReady, { once: true });
    rightVideo.addEventListener("loadeddata", onVideoReady, { once: true });

    setVideoSource(leftVideo, baseline.src);
    setVideoSource(rightVideo, scene.ours.src);

    leftVideo.load();
    rightVideo.load();
  }

  function updateViewer() {
    const scene = getScene(currentSceneId);
    currentSceneId = scene.id;
    const baseline = getBaseline(scene, currentBaselineId);

    currentBaselineId = baseline.id;

    renderSceneTabs();
    renderMethodTabs(scene);
    updateCopy(scene, baseline);
    loadComparisonPair(scene, baseline);
  }

  sceneTabs.addEventListener("click", function (event) {
    const button = event.target.closest("[data-scene-id]");

    if (!button) {
      return;
    }

    currentSceneId = button.dataset.sceneId;
    currentBaselineId = getScene(currentSceneId).baselines[0].id;
    updateViewer();
  });

  methodTabs.addEventListener("click", function (event) {
    const button = event.target.closest("[data-baseline-id]");

    if (!button) {
      return;
    }

    currentBaselineId = button.dataset.baselineId;
    updateViewer();
  });

  function togglePlayback() {
    isPlaying = !isPlaying;

    if (isPlaying) {
      requestSafePlay(rightVideo);
      requestSafePlay(leftVideo);
    } else {
      rightVideo.pause();
      leftVideo.pause();
    }

    updatePlayToggle();
  }

  playToggle.addEventListener("click", function () {
    togglePlayback();
  });

  slider.addEventListener("input", function (event) {
    setDivider(event.target.value);
  });

  ["play", "pause", "seeking", "timeupdate", "ratechange"].forEach(function (eventName) {
    leftVideo.addEventListener(eventName, function () {
      syncVideoState(leftVideo, rightVideo);
    });

    rightVideo.addEventListener(eventName, function () {
      syncVideoState(rightVideo, leftVideo);
    });
  });

  ["loadstart", "loadedmetadata", "progress", "canplay", "waiting", "stalled"].forEach(function (eventName) {
    [leftVideo, rightVideo].forEach(function (video) {
      video.addEventListener(eventName, function () {
        updateVideoLoadingProgress(shell, [leftVideo, rightVideo]);
      });
    });
  });

  currentBaselineId = getScene(currentSceneId).baselines[0].id;
  setDivider(slider.value);
  updatePlayToggle();
  updateViewer();
}

function initAblationViewer(root) {
  if (!root) {
    return;
  }

  const sceneTabs = root.querySelector("[data-ablation-tabs]");
  const sceneHeading = root.querySelector("[data-ablation-heading]");
  const sceneDescription = root.querySelector("[data-ablation-description]");
  const shell = root.querySelector("[data-ablation-shell]");
  const baseVideo = root.querySelector("[data-ablation-video=\"base\"]");
  const middleVideo = root.querySelector("[data-ablation-video=\"middle\"]");
  const rightVideo = root.querySelector("[data-ablation-video=\"right\"]");
  const dividerA = root.querySelector("[data-ablation-divider=\"a\"]");
  const dividerB = root.querySelector("[data-ablation-divider=\"b\"]");
  const playToggle = root.querySelector("[data-ablation-play-toggle]");
  const helperBadge = root.querySelector("[data-ablation-helper]");
  const labels = Array.from(root.querySelectorAll("[data-ablation-label]"));

  if (
    !sceneTabs || !sceneHeading || !shell || !baseVideo || !middleVideo || !rightVideo || !dividerA || !dividerB ||
    !playToggle || !helperBadge || labels.length !== 3
  ) {
    return;
  }

  let currentSceneId = root.dataset.defaultScene || ablationScenes[0].id;
  let isPlaying = true;
  let loadToken = 0;
  let activeDivider = null;

  function getScene(sceneId) {
    return ablationScenes.find(function (scene) {
      return scene.id === sceneId;
    }) || ablationScenes[0];
  }

  function formatPercent(value) {
    return value.toFixed(2).replace(/\.00$/, "") + "%";
  }

  function getVisibleVideos(scene) {
    return scene.tracks.length === 3 ? [baseVideo, middleVideo, rightVideo] : [baseVideo, rightVideo];
  }

  function updateAspectRatio(video) {
    if (!video || !video.videoWidth || !video.videoHeight) {
      return;
    }

    shell.style.setProperty("--video-aspect-ratio", video.videoWidth + " / " + video.videoHeight);
  }

  function getDividerPositions() {
    return {
      a: Number.parseFloat(shell.style.getPropertyValue("--divider-a-position")) || 50,
      b: Number.parseFloat(shell.style.getPropertyValue("--divider-b-position")) || 66.67
    };
  }

  function updatePlayToggle() {
    playToggle.textContent = isPlaying ? "Pause" : "Play";
    playToggle.setAttribute("aria-pressed", String(!isPlaying));
  }

  function updateHelper(trackCount) {
    helperBadge.textContent = trackCount === 3 ? "Drag Dividers" : "Drag Divider";
  }

  function updateLabelPositions(trackCount, dividerAValue, dividerBValue) {
    const leftPosition = dividerAValue / 2;
    const middlePosition = trackCount === 3 ? (dividerAValue + dividerBValue) / 2 : 50;
    const rightPosition = trackCount === 3 ?
      dividerBValue + (100 - dividerBValue) / 2 :
      dividerAValue + (100 - dividerAValue) / 2;

    shell.style.setProperty("--label-left-position", formatPercent(leftPosition));
    shell.style.setProperty("--label-middle-position", formatPercent(middlePosition));
    shell.style.setProperty("--label-right-position", formatPercent(rightPosition));
  }

  function setDividers(dividerAValue, dividerBValue, trackCount) {
    let nextA = Number.isFinite(dividerAValue) ? dividerAValue : 50;
    let nextB = Number.isFinite(dividerBValue) ? dividerBValue : 66.67;

    if (trackCount === 3) {
      nextA = Math.min(78, Math.max(12, nextA));
      nextB = Math.min(88, Math.max(nextA + 12, nextB));
      nextA = Math.min(nextB - 12, nextA);
    } else {
      nextA = Math.min(88, Math.max(12, nextA));
      nextB = 100;
    }

    shell.style.setProperty("--divider-a-position", formatPercent(nextA));
    shell.style.setProperty("--divider-b-position", formatPercent(nextB));
    updateLabelPositions(trackCount, nextA, nextB);
  }

  function getDefaultDividers(scene) {
    if (scene.tracks.length === 3) {
      return {
        a: 33.33,
        b: 66.67
      };
    }

    return {
      a: 50,
      b: 100
    };
  }

  function renderSceneTabs() {
    sceneTabs.hidden = ablationScenes.length < 2;

    if (sceneTabs.hidden) {
      sceneTabs.innerHTML = "";
      return;
    }

    sceneTabs.innerHTML = ablationScenes.map(function (scene) {
      const isActive = scene.id === currentSceneId;

      return "<button type=\"button\" class=\"comparison-tab" + (isActive ? " is-active" : "") +
        "\" role=\"tab\" aria-selected=\"" + String(isActive) + "\" data-ablation-scene-id=\"" + scene.id + "\">" +
        scene.label + "</button>";
    }).join("");
  }

  function updateCopy(scene) {
    sceneHeading.textContent = scene.title;

    if (sceneDescription) {
      sceneDescription.textContent = scene.description;
    }

    labels[0].textContent = scene.tracks[0].label;
    labels[1].textContent = scene.tracks.length === 3 ? scene.tracks[1].label : "";
    labels[2].textContent = scene.tracks.length === 3 ? scene.tracks[2].label : scene.tracks[1].label;
  }

  function pauseAllVideos() {
    [baseVideo, middleVideo, rightVideo].forEach(function (video) {
      video.pause();
    });
  }

  function loadScene(scene) {
    const trackCount = scene.tracks.length;
    const visibleVideos = getVisibleVideos(scene);

    shell.dataset.trackCount = String(trackCount);
    updateHelper(trackCount);

    loadToken += 1;
    const currentToken = loadToken;
    let pendingReady = visibleVideos.length;

    shell.classList.add("is-loading");
    shell.setAttribute("aria-busy", "true");
    updateVideoLoadingProgress(shell, visibleVideos);

    function onVideoReady() {
      pendingReady -= 1;

      if (pendingReady !== 0 || currentToken !== loadToken) {
        return;
      }

      shell.classList.remove("is-loading");
      shell.setAttribute("aria-busy", "false");

      updateAspectRatio(visibleVideos[0]);

      visibleVideos.forEach(function (video) {
        try {
          video.currentTime = 0;
        } catch (error) {
          return;
        }
      });

      if (isPlaying) {
        visibleVideos.forEach(function (video) {
          requestSafePlay(video);
        });
      }
    }

    pauseAllVideos();

    visibleVideos.forEach(function (video) {
      video.addEventListener("loadeddata", onVideoReady, { once: true });
    });

    setVideoSource(baseVideo, scene.tracks[0].src);
    baseVideo.load();

    if (trackCount === 3) {
      setVideoSource(middleVideo, scene.tracks[1].src);
      setVideoSource(rightVideo, scene.tracks[2].src);
      middleVideo.load();
      rightVideo.load();
    } else {
      middleVideo.removeAttribute("src");
      middleVideo.load();
      setVideoSource(rightVideo, scene.tracks[1].src);
      rightVideo.load();
    }
  }

  function updateViewer() {
    const scene = getScene(currentSceneId);
    const defaultDividers = getDefaultDividers(scene);

    currentSceneId = scene.id;

    renderSceneTabs();
    updateCopy(scene);
    setDividers(defaultDividers.a, defaultDividers.b, scene.tracks.length);
    loadScene(scene);
  }

  function togglePlayback() {
    const scene = getScene(currentSceneId);
    const visibleVideos = getVisibleVideos(scene);

    isPlaying = !isPlaying;

    visibleVideos.forEach(function (video) {
      if (isPlaying) {
        requestSafePlay(video);
      } else {
        video.pause();
      }
    });

    updatePlayToggle();
  }

  function getPointerPercent(clientX) {
    const shellBounds = shell.getBoundingClientRect();

    if (!shellBounds.width) {
      return 50;
    }

    return ((clientX - shellBounds.left) / shellBounds.width) * 100;
  }

  function onPointerMove(event) {
    if (!activeDivider) {
      return;
    }

    const scene = getScene(currentSceneId);
    const positions = getDividerPositions();
    const nextPosition = getPointerPercent(event.clientX);

    if (activeDivider === "a") {
      setDividers(nextPosition, positions.b, scene.tracks.length);
    } else if (scene.tracks.length === 3) {
      setDividers(positions.a, nextPosition, scene.tracks.length);
    }
  }

  function stopDragging() {
    activeDivider = null;
    shell.classList.remove("is-dragging");
  }

  function startDragging(dividerId, event) {
    const scene = getScene(currentSceneId);

    if (dividerId === "b" && scene.tracks.length !== 3) {
      return;
    }

    event.preventDefault();
    activeDivider = dividerId;
    shell.classList.add("is-dragging");
    onPointerMove(event);
  }

  sceneTabs.addEventListener("click", function (event) {
    const button = event.target.closest("[data-ablation-scene-id]");

    if (!button) {
      return;
    }

    currentSceneId = button.dataset.ablationSceneId;
    updateViewer();
  });

  playToggle.addEventListener("click", function () {
    togglePlayback();
  });

  dividerA.addEventListener("pointerdown", function (event) {
    startDragging("a", event);
  });

  dividerB.addEventListener("pointerdown", function (event) {
    startDragging("b", event);
  });

  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", stopDragging);
  window.addEventListener("pointercancel", stopDragging);

  ["play", "pause", "seeking", "timeupdate", "ratechange"].forEach(function (eventName) {
    [baseVideo, middleVideo, rightVideo].forEach(function (video) {
      video.addEventListener(eventName, function () {
        const scene = getScene(currentSceneId);
        syncVideoCluster(video, getVisibleVideos(scene));
      });
    });
  });

  ["loadstart", "loadedmetadata", "progress", "canplay", "waiting", "stalled"].forEach(function (eventName) {
    [baseVideo, middleVideo, rightVideo].forEach(function (video) {
      video.addEventListener(eventName, function () {
        const scene = getScene(currentSceneId);
        updateVideoLoadingProgress(shell, getVisibleVideos(scene));
      });
    });
  });

  updatePlayToggle();
  updateViewer();
}

function initWhenVisible(selector, initializer) {
  const roots = Array.from(document.querySelectorAll(selector));

  if (!("IntersectionObserver" in window)) {
    roots.forEach(initializer);
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) {
        return;
      }

      observer.unobserve(entry.target);
      initializer(entry.target);
    });
  }, {
    rootMargin: "500px 0px"
  });

  roots.forEach(function (root) {
    observer.observe(root);
  });
}

function initVideoComparisons() {
  initWhenVisible("[data-video-comparison]", initVideoComparison);
}

function initAblationViewers() {
  initWhenVisible("[data-ablation-viewer]", initAblationViewer);
}

function updateScrollUI() {
  const scrollButton = document.querySelector(".scroll-to-top");
  const siteNav = document.querySelector("[data-site-nav]");

  if (siteNav) {
    if (window.pageYOffset > 36) {
      siteNav.classList.add("is-scrolled");
    } else {
      siteNav.classList.remove("is-scrolled");
    }
  }

  if (scrollButton) {
    if (window.pageYOffset > 300) {
      scrollButton.classList.add("visible");
    } else {
      scrollButton.classList.remove("visible");
    }
  }
}

window.addEventListener("scroll", function () {
  updateScrollUI();
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", function () {
    initVideoComparisons();
    initAblationViewers();
    updateScrollUI();
  });
} else {
  initVideoComparisons();
  initAblationViewers();
  updateScrollUI();
}
