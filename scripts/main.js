(function () {
  // 共通ヘッダー、ナビゲーション、統計表示をこのファイルで初期化する。
  // API URLやアプリURLは直書きせず、site-config.jsを唯一の設定元とする。
  const config = window.StepBySiteConfig;
  const header = document.querySelector(".site-header");
  const versionElement = document.querySelector("[data-site-version]");
  const pressArea = document.querySelector(".site-header__press-area");
  const backToTopButton = document.querySelector(".back-to-top");
  const dropdowns = document.querySelectorAll("[data-dropdown]");

  if (!config || !config.links) {
    return;
  }

  document.querySelectorAll("[data-app-link]").forEach((element) => {
    const linkKey = element.getAttribute("data-app-link");
    const href = config.links[linkKey];

    if (href) {
      element.setAttribute("href", href);
    }
  });

  if (versionElement && config.version) {
    versionElement.textContent = config.version;
  }

  if (!header || !pressArea) {
    return;
  }

  const showVersion = () => {
    if (config.version) {
      header.classList.add("site-header--show-version");
      versionElement?.setAttribute("aria-hidden", "false");
    }
  };

  const hideVersion = () => {
    header.classList.remove("site-header--show-version");
    versionElement?.setAttribute("aria-hidden", "true");
  };

  ["mousedown", "touchstart", "pointerdown"].forEach((eventName) => {
    pressArea.addEventListener(eventName, showVersion);
  });

  ["mouseup", "mouseleave", "touchend", "touchcancel", "pointerup", "pointercancel"].forEach((eventName) => {
    pressArea.addEventListener(eventName, hideVersion);
  });

  backToTopButton?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  const closeDropdowns = (except) => {
    dropdowns.forEach((dropdown) => {
      if (dropdown !== except) {
        dropdown.classList.remove("is-open");
        dropdown.querySelector(".header-dropdown__trigger")?.setAttribute("aria-expanded", "false");
      }
    });
  };

  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector(".header-dropdown__trigger");

    trigger?.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !dropdown.classList.contains("is-open");

      closeDropdowns(dropdown);
      dropdown.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });

  document.addEventListener("click", () => {
    closeDropdowns();
  });
})();

(function setupMobileDrawer() {
  const drawer = document.querySelector("[data-mobile-drawer]");
  const toggle = document.querySelector("[data-mobile-menu-toggle]");
  if (!drawer || !toggle) return;

  const header = document.querySelector(".site-header");
  const closeButtons = document.querySelectorAll("[data-mobile-drawer-close]");

  function openDrawer() {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "メニューを閉じる");
    if (header) header.setAttribute("data-menu-open", "true");
    document.body.classList.add("is-mobile-drawer-open");
  }

  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "メニューを開く");
    if (header) header.removeAttribute("data-menu-open");
    document.body.classList.remove("is-mobile-drawer-open");
  }

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    if (drawer.classList.contains("is-open")) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  closeButtons.forEach((btn) => {
    btn.addEventListener("click", closeDrawer);
  });

  // ドロワー内のオプション選択（仮）：選択状態の見た目だけ切り替える。
  drawer.querySelectorAll(".mobile-drawer__group").forEach((group) => {
    const options = group.querySelectorAll(".mobile-drawer__option");
    options.forEach((opt) => {
      opt.addEventListener("click", () => {
        options.forEach((o) => o.classList.remove("is-selected"));
        opt.classList.add("is-selected");
      });
    });
  });

  // Escape キーで閉じる
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  // ウィンドウ幅が広がってPCサイズになったら、開いていたら閉じる
  const mql = window.matchMedia("(min-width: 769px)");
  if (mql && typeof mql.addEventListener === "function") {
    mql.addEventListener("change", (e) => {
      if (e.matches && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }
})();

(function () {
  const carousel = document.querySelector("[data-howto-carousel]");
  if (!carousel) return;

  const track = carousel.querySelector("[data-howto-track]");
  const slides = Array.from(track.querySelectorAll(".howto-slide"));
  const prevButton = carousel.querySelector("[data-howto-prev]");
  const nextButton = carousel.querySelector("[data-howto-next]");
  const dots = Array.from(carousel.querySelectorAll(".howto-carousel__dot"));

  let currentIndex = 0;

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === currentIndex);
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === currentIndex);
    });
  }

  prevButton.addEventListener("click", function () {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
  });

  nextButton.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", function () {
      currentIndex = index;
      updateCarousel();
    });
  });

  updateCarousel();
})();

(function () {
  const carousel = document.querySelector("[data-stats-carousel]");
  if (!carousel) return;

  const track = carousel.querySelector("[data-stats-track]");
  const slides = Array.from(track.querySelectorAll(".howto-slide"));
  const prevButton = carousel.querySelector("[data-stats-prev]");
  const nextButton = carousel.querySelector("[data-stats-next]");
  const dots = Array.from(carousel.querySelectorAll(".howto-carousel__dot"));

  let currentIndex = 0;

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === currentIndex);
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === currentIndex);
    });
  }

  prevButton.addEventListener("click", function () {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
  });

  nextButton.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", function () {
      currentIndex = index;
      updateCarousel();
    });
  });

  updateCarousel();
})();

(function () {
  const config = window.StepBySiteConfig || {};
  const statsStatus = document.querySelector("[data-stats-status]");
  const statsDateLabel = document.querySelector("[data-stats-date-label]");
  const trendChart = document.querySelector("[data-stats-trend-chart]");
  const trendStatus = document.querySelector("[data-stats-trend-status]");
  const trendPeriodSelect = document.querySelector("[data-stats-trend-period]");
  const userTrendChart = document.querySelector("[data-user-trend-chart]");
  const userTrendStatus = document.querySelector("[data-user-trend-status]");
  const userTrendPeriodSelect = document.querySelector("[data-user-trend-period]");
  const statsValues = {
    totalTactileLengthMeters: document.querySelector("[data-stats-value='totalTactileLengthMeters']"),
    totalRoadInfoPosts: document.querySelector("[data-stats-value='totalRoadInfoPosts']"),
    totalUsers: document.querySelector("[data-stats-value='totalUsers']")
  };
  const rankingList = document.querySelector("[data-tactile-ranking-list]");
  const periodSelect = document.querySelector("[data-ranking-period]");

  if (!rankingList && !statsStatus && !trendChart && !userTrendChart) return;

  const defaultRankingDays = 7;
  const defaultTrendDays = 30;
  const rankingLimit = 5;
  const rankingEndpoint = config.api?.tactileRanking || "/api/tactile-ranking";
  const statsEndpoint = config.api?.stats || getSiblingApiEndpoint("/api/stats");
  const recordsEndpoint = config.api?.records || getSiblingApiEndpoint("/api/records");
  const sessionInfoEndpoint = config.api?.tactileSessionInfo || getSiblingApiEndpoint("/api/tactile-session-info");
  let currentRankingDays = defaultRankingDays;
  let currentTrendDays = defaultTrendDays;
  let currentUserTrendDays = defaultTrendDays;
  let rankingRequestId = 0;
  let trendRequestId = 0;
  let userTrendRequestId = 0;
  const pendingJsonRequests = new Map();

  function getRankingUrlBase() {
    return new URL(rankingEndpoint, window.location.href);
  }

  function getSiblingApiEndpoint(path) {
    return new URL(path, getRankingUrlBase().origin).href;
  }

  function buildRankingUrl() {
    return buildApiUrl(rankingEndpoint, {
      days: currentRankingDays,
      limit: rankingLimit
    });
  }

  function buildStatsUrl(date) {
    return buildApiUrl(statsEndpoint, {
      date
    });
  }

  function buildApiUrl(endpoint, params = {}) {
    const url = new URL(endpoint, window.location.href);

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });

    return url;
  }

  function resolveApiAssetUrl(value) {
    if (!value) return "";

    try {
      return new URL(value, getRankingUrlBase().origin).href;
    } catch (error) {
      return value;
    }
  }

  function getSelectedRankingDays() {
    const selectedDays = Number.parseInt(periodSelect?.value, 10);
    return Number.isFinite(selectedDays) && selectedDays > 0 ? selectedDays : defaultRankingDays;
  }

  function getSelectedTrendDays() {
    const selectedDays = Number.parseInt(trendPeriodSelect?.value, 10);
    return Number.isFinite(selectedDays) && selectedDays > 0 ? selectedDays : defaultTrendDays;
  }

  function getSelectedUserTrendDays() {
    const selectedDays = Number.parseInt(userTrendPeriodSelect?.value, 10);
    return Number.isFinite(selectedDays) && selectedDays > 0 ? selectedDays : defaultTrendDays;
  }

  function getSelectedTrendPeriodLabel() {
    return trendPeriodSelect?.selectedOptions?.[0]?.textContent?.trim() || `${currentTrendDays}日間`;
  }

  function getSelectedUserTrendPeriodLabel() {
    return userTrendPeriodSelect?.selectedOptions?.[0]?.textContent?.trim() || `${currentUserTrendDays}日間`;
  }

  function getSelectedPeriodLabel() {
    return periodSelect?.selectedOptions?.[0]?.textContent?.trim() || `${currentRankingDays}日間`;
  }

  function getFirstValue(sources, keys) {
    for (const source of sources) {
      if (!source || typeof source !== "object") continue;

      for (const key of keys) {
        const value = source[key];

        if (value !== undefined && value !== null && value !== "") {
          return value;
        }
      }
    }

    return "";
  }

  function toNumber(value) {
    if (typeof value === "number") {
      return Number.isFinite(value) ? value : 0;
    }

    if (typeof value === "string") {
      const parsed = Number.parseFloat(value.replace(/,/g, ""));
      return Number.isFinite(parsed) ? parsed : 0;
    }

    return 0;
  }

  function formatDistance(meters) {
    if (meters >= 1000) {
      return `${(meters / 1000).toLocaleString("ja-JP", {
        maximumFractionDigits: 1
      })} km`;
    }

    return `${Math.round(meters).toLocaleString("ja-JP")} m`;
  }

  function formatCount(value, unit) {
    return `${Math.round(toNumber(value)).toLocaleString("ja-JP")}${unit}`;
  }

  function formatDateParam(date) {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(date);
    const value = (type) => parts.find((part) => part.type === type).value;
    return `${value("year")}-${value("month")}-${value("day")}`;
  }

  function getTodayDateParam() {
    return formatDateParam(new Date());
  }

  function getTrendDateParams(days) {
    // Treat the JST calendar date as a UTC date for DST-independent date math.
    const today = new Date(`${getTodayDateParam()}T00:00:00.000Z`);
    const safeDays = Math.max(Math.round(toNumber(days)), 1);
    const pointCount = Math.min(safeDays, safeDays <= 10 ? safeDays : 10);

    return Array.from({ length: pointCount }, (_, index) => {
      const date = new Date(today);
      const offset =
        pointCount === 1
          ? 0
          : Math.round(((safeDays - 1) * (pointCount - 1 - index)) / (pointCount - 1));
      date.setUTCDate(today.getUTCDate() - offset);
      return date.toISOString().slice(0, 10);
    });
  }

  function formatDateLabel(dateParam) {
    const parts = String(dateParam).split("-").map((part) => Number.parseInt(part, 10));

    if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) {
      return dateParam;
    }

    return `${parts[0]}/${parts[1]}/${parts[2]}`;
  }

  function formatShortDateLabel(dateParam) {
    const parts = String(dateParam).split("-").map((part) => Number.parseInt(part, 10));

    if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) {
      return dateParam;
    }

    return `${parts[1]}/${parts[2]}`;
  }

  function formatAxisDistance(meters) {
    if (meters >= 1000) {
      return `${(meters / 1000).toLocaleString("ja-JP", {
        maximumFractionDigits: meters >= 10000 ? 0 : 1
      })}km`;
    }

    return `${Math.round(meters).toLocaleString("ja-JP")}m`;
  }

  function getNiceAxisStep(rawStep) {
    if (!Number.isFinite(rawStep) || rawStep <= 0) {
      return 1;
    }

    const magnitude = 10 ** Math.floor(Math.log10(rawStep));
    const normalizedStep = rawStep / magnitude;
    const niceSteps = [1, 2, 2.5, 5, 10];
    const niceStep = niceSteps.find((step) => normalizedStep <= step) || 10;

    return niceStep * magnitude;
  }

  function getTrendAxisValues(maxValue, forceInteger = false) {
    const safeMax = Math.max(toNumber(maxValue), 1);
    let bestAxis = null;

    for (let tickCount = 6; tickCount <= 10; tickCount += 1) {
      const rawStep = getNiceAxisStep((safeMax * 1.08) / (tickCount - 1));
      const step = forceInteger ? Math.max(1, Math.ceil(rawStep)) : rawStep;
      const axisMax = step * (tickCount - 1);
      const overhead = axisMax - safeMax;
      const balance = Math.abs(tickCount - 8) * step;
      const score = overhead + balance;

      if (!bestAxis || score < bestAxis.score) {
        bestAxis = {
          axisMax,
          score,
          values: Array.from({ length: tickCount }, (_, index) => step * index)
        };
      }
    }

    return bestAxis.values;
  }

  function formatTrendDetailDistance(meters) {
    return `${(toNumber(meters) / 1000).toLocaleString("ja-JP", {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3
    })}km`;
  }

  function formatUserCount(value) {
    return `${Math.round(toNumber(value)).toLocaleString("ja-JP")}人`;
  }

  function formatMonthDayLabel(dateParam) {
    const parts = String(dateParam).split("-").map((part) => Number.parseInt(part, 10));

    if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) {
      return dateParam;
    }

    return `${parts[1]}月${parts[2]}日`;
  }

  function getInitial(name) {
    return String(name).trim().charAt(0).toUpperCase() || "?";
  }

  function extractRankingEntries(data) {
    const candidates = [
      data,
      data?.ranking,
      data?.rankings,
      data?.items,
      data?.records,
      data?.rows,
      data?.results,
      data?.users,
      data?.data,
      data?.data?.ranking,
      data?.data?.rankings,
      data?.data?.items,
      data?.data?.records,
      data?.data?.rows,
      data?.data?.results,
      data?.data?.users,
      data?.ranking?.items,
      data?.ranking?.records,
      data?.ranking?.rows
    ];

    return candidates.find(Array.isArray) || [];
  }

  function extractRecordEntries(data) {
    const candidates = [
      data,
      data?.paths,
      data?.records,
      data?.items,
      data?.results,
      data?.data,
      data?.data?.paths,
      data?.data?.records,
      data?.data?.items,
      data?.data?.results
    ];

    return candidates.find(Array.isArray) || [];
  }

  function getRecordGeometry(record) {
    const rawGeometry = getFirstValue(
      [record],
      ["geom_geojson", "geomGeojson", "geometry", "geojson", "path", "line"]
    );

    if (!rawGeometry) return null;

    if (typeof rawGeometry === "object") {
      return rawGeometry;
    }

    try {
      return JSON.parse(rawGeometry);
    } catch (error) {
      console.error("Failed to parse tactile record geometry", error);
      return null;
    }
  }

  function toRadians(degrees) {
    return (degrees * Math.PI) / 180;
  }

  function getCoordinateDistanceMeters(first, second) {
    const firstLongitude = toNumber(first?.[0]);
    const firstLatitude = toNumber(first?.[1]);
    const secondLongitude = toNumber(second?.[0]);
    const secondLatitude = toNumber(second?.[1]);

    if (
      !Number.isFinite(firstLongitude) ||
      !Number.isFinite(firstLatitude) ||
      !Number.isFinite(secondLongitude) ||
      !Number.isFinite(secondLatitude)
    ) {
      return 0;
    }

    const earthRadiusMeters = 6371008.8;
    const latitudeDelta = toRadians(secondLatitude - firstLatitude);
    const longitudeDelta = toRadians(secondLongitude - firstLongitude);
    const firstLatitudeRadians = toRadians(firstLatitude);
    const secondLatitudeRadians = toRadians(secondLatitude);
    const haversine =
      Math.sin(latitudeDelta / 2) ** 2 +
      Math.cos(firstLatitudeRadians) *
        Math.cos(secondLatitudeRadians) *
        Math.sin(longitudeDelta / 2) ** 2;

    return earthRadiusMeters * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
  }

  function getLineDistanceMeters(coordinates) {
    if (!Array.isArray(coordinates) || coordinates.length < 2) {
      return 0;
    }

    return coordinates.reduce((total, coordinate, index) => {
      if (index === 0) return 0;
      return total + getCoordinateDistanceMeters(coordinates[index - 1], coordinate);
    }, 0);
  }

  function getGeometryDistanceMeters(geometry) {
    if (!geometry || typeof geometry !== "object") return 0;

    if (geometry.type === "Feature") {
      return getGeometryDistanceMeters(geometry.geometry);
    }

    if (geometry.type === "LineString") {
      return getLineDistanceMeters(geometry.coordinates);
    }

    if (geometry.type === "MultiLineString" && Array.isArray(geometry.coordinates)) {
      return geometry.coordinates.reduce((total, coordinates) => {
        return total + getLineDistanceMeters(coordinates);
      }, 0);
    }

    if (geometry.type === "GeometryCollection" && Array.isArray(geometry.geometries)) {
      return geometry.geometries.reduce((total, childGeometry) => {
        return total + getGeometryDistanceMeters(childGeometry);
      }, 0);
    }

    return 0;
  }

  function getRecordDistanceMeters(record) {
    const providedDistance = toNumber(
      getFirstValue(
        [record],
        [
          "distance_m",
          "distanceM",
          "distance_meters",
          "distanceMeters",
          "meters",
          "length_m",
          "lengthM"
        ]
      )
    );

    if (providedDistance > 0) {
      return providedDistance;
    }

    return getGeometryDistanceMeters(getRecordGeometry(record));
  }

  function setRankingMessage(message, detail = "") {
    const item = document.createElement("li");
    item.className = "tactile-ranking__message";

    const messageElement = document.createElement("span");
    messageElement.className = "tactile-ranking__message-text";
    messageElement.textContent = message;
    item.append(messageElement);

    if (detail) {
      const detailElement = document.createElement("span");
      detailElement.className = "tactile-ranking__message-detail";
      detailElement.textContent = `詳細: ${detail}`;
      item.append(detailElement);
    }

    rankingList.replaceChildren(item);
  }

  async function getResponseErrorDetail(response) {
    const statusDetail = `${response.status} ${response.statusText}`.trim();

    try {
      const contentType = response.headers.get("content-type") || "";

      if (contentType.includes("application/json")) {
        const data = await response.json();
        const apiMessage = getFirstValue(
          [data, data?.error],
          ["message", "detail", "error", "code", "status", "type"]
        );

        return apiMessage ? `${statusDetail} / ${apiMessage}` : statusDetail;
      }

      if (contentType.includes("text/html")) {
        return `${statusDetail} / HTMLのエラーページが返されました。APIのURLを確認してください。`;
      }

      const text = (await response.text()).replace(/\s+/g, " ").trim();

      if (text) {
        return `${statusDetail} / ${text.slice(0, 160)}`;
      }
    } catch (error) {
      console.error("Failed to read tactile ranking error response", error);
    }

    return statusDetail;
  }

  function fetchJson(url) {
    const key = String(url);
    if (pendingJsonRequests.has(key)) return pendingJsonRequests.get(key);
    const request = requestJson(url).finally(() => pendingJsonRequests.delete(key));
    pendingJsonRequests.set(key, request);
    return request;
  }

  async function requestJson(url) {
    const response = await fetch(url, {
      cache: "no-store",
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      const detail = await getResponseErrorDetail(response);
      const error = new Error(`API responded with ${detail}`);
      error.detail = detail;
      error.status = response.status;
      throw error;
    }

    return response.json();
  }

  function setStatsStatus(message, detail = "") {
    if (!statsStatus) return;

    statsStatus.textContent = detail ? `${message} 詳細: ${detail}` : message;
  }

  function setTrendStatus(message, detail = "") {
    if (!trendStatus) return;

    trendStatus.textContent = detail ? `${message} 詳細: ${detail}` : message;
  }

  function setUserTrendStatus(message, detail = "") {
    if (!userTrendStatus) return;

    userTrendStatus.textContent = detail ? `${message} 詳細: ${detail}` : message;
  }

  function setStatsValue(key, value) {
    const element = statsValues[key];

    if (element) {
      element.textContent = value;
    }
  }

  function parseStatsData(data) {
    const sources = [data, data?.stats, data?.data, data?.data?.stats];

    return {
      totalTactileLengthMeters: toNumber(
        getFirstValue(sources, [
          "totalTactileLengthMeters",
          "total_tactile_length_meters",
          "totalTactileDistanceMeters",
          "total_tactile_distance_meters",
          "totalTactileLength",
          "total_tactile_length"
        ])
      ),
      totalRoadInfoPosts: toNumber(
        getFirstValue(sources, [
          "totalRoadInfoPosts",
          "total_road_info_posts",
          "totalRoadPosts",
          "total_road_posts",
          "roadInfoPosts",
          "road_info_posts",
          "roadInfoCount",
          "road_info_count"
        ])
      ),
      totalUsers: toNumber(
        getFirstValue(sources, [
          "totalUsers",
          "total_users",
          "userCount",
          "user_count",
          "activeUsers",
          "active_users"
        ])
      )
    };
  }

  function setChartMessage(chart, message) {
    if (!chart) return;

    const messageElement = document.createElement("p");
    messageElement.className = "stats-trend__message";
    messageElement.textContent = message;
    chart.replaceChildren(messageElement);
  }

  function setTrendMessage(message) {
    setChartMessage(trendChart, message);
  }

  function setUserTrendMessage(message) {
    setChartMessage(userTrendChart, message);
  }

  function createSvgElement(name, attributes = {}) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", name);

    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, String(value));
    });

    return element;
  }

  function renderStatsTrend(points, chart = trendChart, options = {}) {
    if (!chart) return;

    if (points.length === 0) {
      setChartMessage(chart, "表示できる推移データがありません。");
      return;
    }

    const chartTitle = options.title || "総点字ブロック記録距離推移";
    const chartDescription = options.description || "総点字ブロック記録距離";
    const formatAxisValue = options.formatAxisValue || formatAxisDistance;
    const formatDetailValue = options.formatDetailValue || formatTrendDetailDistance;
    const forceIntegerAxis = Boolean(options.forceIntegerAxis);
    const titleId = `${options.idPrefix || "stats-trend"}-title`;
    const descId = `${options.idPrefix || "stats-trend"}-desc`;

    const width = 640;
    const height = 280;
    const padding = {
      top: 24,
      right: 24,
      bottom: 48,
      left: 78
    };
    const plotWidth = width - padding.left - padding.right;
    const plotHeight = height - padding.top - padding.bottom;
    const maxValue = Math.max(...points.map((point) => point.value), 1);
    const axisValues = getTrendAxisValues(maxValue, forceIntegerAxis);
    const yMax = axisValues[axisValues.length - 1];
    const baselineY = padding.top + plotHeight;
    const getX = (index) => {
      if (points.length === 1) {
        return padding.left + plotWidth / 2;
      }

      return padding.left + (plotWidth / (points.length - 1)) * index;
    };
    const getY = (value) => baselineY - (value / yMax) * plotHeight;
    const coordinates = points.map((point, index) => ({
      ...point,
      x: getX(index),
      y: getY(point.value)
    }));
    const linePath = coordinates
      .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
      .join(" ");
    const areaPath = `${linePath} L ${coordinates[coordinates.length - 1].x.toFixed(2)} ${baselineY} L ${coordinates[0].x.toFixed(2)} ${baselineY} Z`;
    let longPressTimer = 0;
    let tooltipGroup;
    const svg = createSvgElement("svg", {
      class: "stats-trend__svg",
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-labelledby": `${titleId} ${descId}`
    });
    const title = createSvgElement("title", { id: titleId });
    title.textContent = chartTitle;
    const desc = createSvgElement("desc", { id: descId });
    desc.textContent = `${formatDateLabel(points[0].date)}から${formatDateLabel(points[points.length - 1].date)}までの${chartDescription}です。`;

    svg.append(title, desc);

    function hideTooltip() {
      tooltipGroup?.setAttribute("display", "none");
    }

    function clearLongPressTimer() {
      if (longPressTimer) {
        window.clearTimeout(longPressTimer);
        longPressTimer = 0;
      }
    }

    function showTooltip(point) {
      const dateText = formatMonthDayLabel(point.date);
      const valueText = formatDetailValue(point.value);
      const tooltipWidth = Math.max(104, Math.max(dateText.length, valueText.length) * 12 + 28);
      const tooltipHeight = 56;
      const tooltipGap = 16;
      const tooltipX = Math.min(
        Math.max(point.x - tooltipWidth / 2, 8),
        width - tooltipWidth - 8
      );
      const tooltipY =
        point.y - tooltipHeight - tooltipGap < 8
          ? point.y + tooltipGap
          : point.y - tooltipHeight - tooltipGap;
      const rect = createSvgElement("rect", {
        class: "stats-trend__tooltip-box",
        x: tooltipX,
        y: tooltipY,
        width: tooltipWidth,
        height: tooltipHeight,
        rx: 10,
        ry: 10
      });
      const dateLine = createSvgElement("text", {
        class: "stats-trend__tooltip-text",
        x: tooltipX + tooltipWidth / 2,
        y: tooltipY + 22,
        "text-anchor": "middle"
      });
      const distanceLine = createSvgElement("text", {
        class: "stats-trend__tooltip-text stats-trend__tooltip-text--distance",
        x: tooltipX + tooltipWidth / 2,
        y: tooltipY + 42,
        "text-anchor": "middle"
      });

      dateLine.textContent = dateText;
      distanceLine.textContent = valueText;
      tooltipGroup.replaceChildren(rect, dateLine, distanceLine);
      tooltipGroup.removeAttribute("display");
    }

    function startLongPress(point) {
      clearLongPressTimer();
      hideTooltip();
      longPressTimer = window.setTimeout(() => {
        longPressTimer = 0;
        showTooltip(point);
      }, 520);
    }

    axisValues.forEach((value) => {
      const y = baselineY - (value / yMax) * plotHeight;
      const gridLine = createSvgElement("line", {
        class: "stats-trend__grid-line",
        x1: padding.left,
        y1: y,
        x2: width - padding.right,
        y2: y
      });
      const label = createSvgElement("text", {
        class: "stats-trend__axis-label stats-trend__axis-label--y",
        x: padding.left - 12,
        y: y + 5,
        "text-anchor": "end"
      });

      label.textContent = formatAxisValue(value);
      svg.append(gridLine, label);
    });

    coordinates.forEach((point, index) => {
      const label = createSvgElement("text", {
        class: "stats-trend__axis-label stats-trend__axis-label--x",
        x: point.x,
        y: height - 18,
        "text-anchor": "middle"
      });

      label.textContent = formatShortDateLabel(point.date);
      svg.append(label);

      if (index > 0 && index < coordinates.length - 1) {
        const tick = createSvgElement("line", {
          class: "stats-trend__tick-line",
          x1: point.x,
          y1: padding.top,
          x2: point.x,
          y2: baselineY
        });
        svg.append(tick);
      }
    });

    svg.append(
      createSvgElement("path", {
        class: "stats-trend__area",
        d: areaPath
      }),
      createSvgElement("path", {
        class: "stats-trend__line",
        d: linePath
      })
    );

    coordinates.forEach((point) => {
      const markerGroup = createSvgElement("g", {
        class: "stats-trend__point-target",
        tabindex: "0",
        role: "button",
        "aria-label": `${formatMonthDayLabel(point.date)} ${formatDetailValue(point.value)}`
      });
      const touchTarget = createSvgElement("circle", {
        class: "stats-trend__point-hit-area",
        cx: point.x,
        cy: point.y,
        r: 18
      });
      const marker = createSvgElement("circle", {
        class: "stats-trend__point",
        cx: point.x,
        cy: point.y,
        r: 5
      });

      markerGroup.append(touchTarget, marker);
      markerGroup.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        startLongPress(point);
      });
      markerGroup.addEventListener("pointerup", clearLongPressTimer);
      markerGroup.addEventListener("pointercancel", clearLongPressTimer);
      markerGroup.addEventListener("pointerleave", clearLongPressTimer);
      markerGroup.addEventListener("contextmenu", (event) => {
        event.preventDefault();
      });
      markerGroup.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          showTooltip(point);
        }
      });
      svg.append(markerGroup);
    });

    tooltipGroup = createSvgElement("g", {
      class: "stats-trend__tooltip",
      display: "none"
    });
    svg.append(tooltipGroup);
    svg.addEventListener("pointerdown", (event) => {
      if (!event.target.closest(".stats-trend__point-target")) {
        clearLongPressTimer();
        hideTooltip();
      }
    });

    chart.replaceChildren(svg);
  }

  async function loadStats() {
    if (!statsStatus) return;

    const targetDate = getTodayDateParam();
    setStatsStatus("全体統計を読み込み中です。");

    if (statsDateLabel) {
      statsDateLabel.textContent = `${formatDateLabel(targetDate)}時点の累計`;
    }

    try {
      const data = await fetchJson(buildStatsUrl(targetDate));
      const stats = parseStatsData(data);

      setStatsValue("totalTactileLengthMeters", formatDistance(stats.totalTactileLengthMeters));
      setStatsValue("totalRoadInfoPosts", formatCount(stats.totalRoadInfoPosts, "件"));
      setStatsValue("totalUsers", formatCount(stats.totalUsers, "人"));
      setStatsStatus("");
    } catch (error) {
      console.error("Failed to load site stats", error);
      setStatsValue("totalTactileLengthMeters", "--");
      setStatsValue("totalRoadInfoPosts", "--");
      setStatsValue("totalUsers", "--");
      setStatsStatus(
        "全体統計を取得できませんでした。",
        error.detail || error.message || "不明なエラー"
      );
    }
  }

  async function loadStatsTrend() {
    if (!trendChart) return;

    const requestId = ++trendRequestId;
    const trendDays = currentTrendDays;

    trendChart.setAttribute("aria-busy", "true");
    setTrendMessage(`過去${getSelectedTrendPeriodLabel()}の推移を読み込み中です。`);
    setTrendStatus("");

    try {
      const dates = getTrendDateParams(trendDays);
      const statsList = await Promise.all(
        dates.map(async (date) => {
          const data = await fetchJson(buildStatsUrl(date));
          const stats = parseStatsData(data);

          return {
            date,
            value: stats.totalTactileLengthMeters
          };
        })
      );

      if (requestId !== trendRequestId) {
        return;
      }

      renderStatsTrend(statsList);
    } catch (error) {
      if (requestId !== trendRequestId) {
        return;
      }

      console.error("Failed to load stats trend", error);
      setTrendMessage("推移を取得できませんでした。");
      setTrendStatus("推移を取得できませんでした。", error.detail || error.message || "不明なエラー");
    } finally {
      if (requestId === trendRequestId) {
        trendChart.setAttribute("aria-busy", "false");
      }
    }
  }

  async function loadUserTrend() {
    if (!userTrendChart) return;

    const requestId = ++userTrendRequestId;
    const trendDays = currentUserTrendDays;

    userTrendChart.setAttribute("aria-busy", "true");
    setUserTrendMessage(`過去${getSelectedUserTrendPeriodLabel()}の推移を読み込み中です。`);
    setUserTrendStatus("");

    try {
      const dates = getTrendDateParams(trendDays);
      const statsList = await Promise.all(
        dates.map(async (date) => {
          const data = await fetchJson(buildStatsUrl(date));
          const stats = parseStatsData(data);

          return {
            date,
            value: stats.totalUsers
          };
        })
      );

      if (requestId !== userTrendRequestId) {
        return;
      }

      renderStatsTrend(statsList, userTrendChart, {
        title: "ユーザー数推移",
        description: "ユーザー数",
        formatAxisValue: formatUserCount,
        formatDetailValue: formatUserCount,
        forceIntegerAxis: true,
        idPrefix: "user-trend"
      });
    } catch (error) {
      if (requestId !== userTrendRequestId) {
        return;
      }

      console.error("Failed to load user trend", error);
      setUserTrendMessage("推移を取得できませんでした。");
      setUserTrendStatus("推移を取得できませんでした。", error.detail || error.message || "不明なエラー");
    } finally {
      if (requestId === userTrendRequestId) {
        userTrendChart.setAttribute("aria-busy", "false");
      }
    }
  }

  async function fetchSessionInfo(sessionId) {
    if (!sessionId) return null;

    try {
      const data = await fetchJson(buildApiUrl(sessionInfoEndpoint, { sessionId }));
      return data?.session || data?.data?.session || null;
    } catch (error) {
      console.error("Failed to load tactile session info", error);
      return null;
    }
  }

  async function loadRankingFromRecords() {
    const data = await fetchJson(buildApiUrl(recordsEndpoint));
    const records = extractRecordEntries(data);
    const cutoffTime = Date.now() - currentRankingDays * 24 * 60 * 60 * 1000;
    const users = new Map();

    records.forEach((record) => {
      const recordedAt = Date.parse(
        getFirstValue([record], ["started_at", "startedAt", "created_at", "createdAt"])
      );

      if (!Number.isFinite(recordedAt) || recordedAt < cutoffTime) {
        return;
      }

      const userId = String(getFirstValue([record], ["user_id", "userId", "userid", "uid"]));
      const sessionId = getFirstValue([record], ["session_id", "sessionId"]);
      const distanceMeters = getRecordDistanceMeters(record);

      if (!userId || distanceMeters <= 0) {
        return;
      }

      const user = users.get(userId) || {
        userId,
        sessionId,
        distanceMeters: 0
      };

      user.distanceMeters += distanceMeters;

      if (!user.sessionId && sessionId) {
        user.sessionId = sessionId;
      }

      users.set(userId, user);
    });

    const topUsers = Array.from(users.values())
      .sort((first, second) => second.distanceMeters - first.distanceMeters)
      .slice(0, rankingLimit);

    const sessionInfos = await Promise.all(
      topUsers.map((user) => fetchSessionInfo(user.sessionId))
    );

    return topUsers.map((user, index) => {
      const sessionInfo = sessionInfos[index] || {};

      return {
        rank: index + 1,
        userId: user.userId,
        username: sessionInfo.username || `ユーザー${user.userId}`,
        iconUrl: sessionInfo.iconUrl || "",
        distanceMeters: user.distanceMeters
      };
    });
  }

  function createAvatar(iconUrl, userName) {
    const avatar = document.createElement("span");
    avatar.className = "tactile-ranking__avatar";

    const fallback = document.createElement("span");
    fallback.className = "tactile-ranking__avatar-fallback";
    fallback.textContent = getInitial(userName);

    if (iconUrl) {
      const image = document.createElement("img");
      image.src = resolveApiAssetUrl(iconUrl);
      image.alt = `${userName}のアイコン`;
      image.loading = "lazy";
      image.referrerPolicy = "no-referrer";
      fallback.hidden = true;

      image.addEventListener("error", () => {
        image.remove();
        fallback.hidden = false;
      });

      avatar.append(image, fallback);
      return avatar;
    }

    avatar.append(fallback);
    return avatar;
  }

  function createRankingItem(entry, index) {
    const user = entry?.user || entry?.profile || {};
    const sources = [entry, user];
    const rawRank = getFirstValue(sources, ["rank", "ranking", "position"]);
    const rank = toNumber(rawRank) || index + 1;
    const userName =
      getFirstValue(sources, [
        "user_name",
        "userName",
        "username",
        "display_name",
        "displayName",
        "name",
        "nickname"
      ]) || `ユーザー${index + 1}`;
    const iconUrl = getFirstValue(sources, [
      "icon_url",
      "iconUrl",
      "avatar_url",
      "avatarUrl",
      "user_icon",
      "userIcon",
      "user_icon_url",
      "userIconUrl",
      "icon",
      "profile_image_url",
      "profileImageUrl",
      "image_url",
      "imageUrl",
      "photo_url",
      "photoUrl"
    ]);
    const distanceMeters = toNumber(
      getFirstValue(sources, [
        "total_distance_m",
        "totalDistanceM",
        "total_distance_meters",
        "totalDistanceMeters",
        "recorded_distance_m",
        "recordedDistanceM",
        "recorded_distance_meters",
        "recordedDistanceMeters",
        "distance_m",
        "distanceM",
        "distance_meters",
        "distanceMeters",
        "total_meters",
        "totalMeters",
        "total_length_m",
        "totalLengthM",
        "meters",
        "distance",
        "total_distance",
        "totalDistance"
      ])
    );

    const item = document.createElement("li");
    item.className = "tactile-ranking__item";

    const rankElement = document.createElement("span");
    rankElement.className = "tactile-ranking__rank";
    rankElement.textContent = String(rank);

    const userElement = document.createElement("span");
    userElement.className = "tactile-ranking__user";

    const nameElement = document.createElement("span");
    nameElement.className = "tactile-ranking__name";
    nameElement.textContent = userName;

    const periodElement = document.createElement("span");
    periodElement.className = "tactile-ranking__period";
    periodElement.textContent = "点字ブロック記録距離";

    const distanceElement = document.createElement("span");
    distanceElement.className = "tactile-ranking__distance";
    distanceElement.textContent = formatDistance(distanceMeters);

    userElement.append(nameElement, periodElement);
    item.append(rankElement, createAvatar(iconUrl, userName), userElement, distanceElement);

    return item;
  }

  async function loadRanking() {
    if (!rankingList) return;
    const requestId = ++rankingRequestId;

    rankingList.setAttribute("aria-busy", "true");
    setRankingMessage(`過去${getSelectedPeriodLabel()}のランキングを読み込み中です。`);

    try {
      let entries = [];

      try {
        const data = await fetchJson(buildRankingUrl());
        entries = extractRankingEntries(data).slice(0, rankingLimit);
      } catch (error) {
        if (error.status !== 404) {
          throw error;
        }

        console.warn("Tactile ranking API was not found. Falling back to records API.", error);
        entries = await loadRankingFromRecords();
      }

      if (requestId !== rankingRequestId) {
        return;
      }

      if (entries.length === 0) {
        setRankingMessage(`過去${getSelectedPeriodLabel()}の記録はまだありません。`);
        return;
      }

      rankingList.replaceChildren(...entries.map(createRankingItem));
    } catch (error) {
      if (requestId !== rankingRequestId) {
        return;
      }

      console.error("Failed to load tactile ranking", error);
      setRankingMessage(
        "ランキングを取得できませんでした。",
        error.detail || error.message || "不明なエラー"
      );
    } finally {
      if (requestId === rankingRequestId) {
        rankingList.setAttribute("aria-busy", "false");
      }
    }
  }

  // Serialize each panel independently. Automatic refreshes skip busy panels;
  // a period change queues one reload using the latest selection.
  function serializedLoader(loader) {
    let pending = null;
    let reloadRequested = false;
    return function run(queueReload = false) {
      if (pending) {
        reloadRequested ||= queueReload;
        return pending;
      }
      pending = (async () => {
        do {
          reloadRequested = false;
          await loader();
        } while (reloadRequested);
      })().finally(() => { pending = null; });
      return pending;
    };
  }

  const refreshStats = serializedLoader(loadStats);
  const refreshTrend = serializedLoader(loadStatsTrend);
  const refreshUserTrend = serializedLoader(loadUserTrend);
  const refreshRanking = serializedLoader(loadRanking);

  function refreshVisibleData() {
    if (document.visibilityState === "hidden") return;
    refreshStats();
    refreshTrend();
    refreshUserTrend();
    refreshRanking();
  }

  document.addEventListener("visibilitychange", refreshVisibleData);
  window.setInterval(refreshVisibleData, 60_000);

  periodSelect?.addEventListener("change", () => {
    currentRankingDays = getSelectedRankingDays();
    rankingRequestId++;
    refreshRanking(true);
  });

  trendPeriodSelect?.addEventListener("change", () => {
    currentTrendDays = getSelectedTrendDays();
    trendRequestId++;
    refreshTrend(true);
  });

  userTrendPeriodSelect?.addEventListener("change", () => {
    currentUserTrendDays = getSelectedUserTrendDays();
    userTrendRequestId++;
    refreshUserTrend(true);
  });

  currentRankingDays = getSelectedRankingDays();
  currentTrendDays = getSelectedTrendDays();
  currentUserTrendDays = getSelectedUserTrendDays();
  refreshVisibleData();
})();
