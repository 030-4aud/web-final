/* 페이지: 플러스원(pages/030-4aud/index.html)   만든 사람: 허은서(030-4aud)
   맡은 기능: 그날의 영화표(쓰는 API: TMDB 영화 검색, TMDB_KEY)
   수업 밖 문법: Canvas API, Date, Blob URL (사용하는 부분 위에 출처 주석)
   생성형 AI 사용 기록: 있음 / 내 사이트 README.md의 생성형 AI 사용 내역에 */

// app.js : 키가 필요한 API를 불러와 결과 칸에 넣기(4단계).
const result = document.getElementById("result");
const search = document.getElementById("movie-search");
const watchedDate = document.getElementById("watched-date");
const review = document.getElementById("short-review");
const ticket = document.getElementById("ticket");
const saveButton = document.getElementById("save-ticket");
const status = document.getElementById("ticket-status");
const posterBase = "https://image.tmdb.org/t/p/";
const serif = '"Noto Serif KR", "Noto Serif CJK KR", "Batang", Georgia, serif';
const searchStatus = document.getElementById("movie-search-status");
const dateDisplay = document.getElementById("date-display");
const sampleTitle = document.getElementById("q").placeholder;
const sampleReview = review.placeholder;
const sampleCover = new Image();
const paperTexture = new Image();
const exportScale = 3;
const ticketWidth = ticket.width / exportScale;
const ticketHeight = ticket.height / exportScale;

// 출처: MDN CanvasRenderingContext2D, MDN Date
const ctx = ticket.getContext("2d");
ctx.scale(exportScale, exportScale);
const today = new Date();
const month = ("0" + (today.getMonth() + 1)).slice(-2);
const day = ("0" + today.getDate()).slice(-2);
watchedDate.value = today.getFullYear() + "-" + month + "-" + day;

let selectedMovie = null;
let poster = null;
let posterLoading = false;
let exporting = false;

function showSearchStatus(message) {
  searchStatus.textContent = message;
  searchStatus.hidden = !message;
}

async function loadPlusOne(event) {
  event.preventDefault();
  const query = document.getElementById("q").value.trim();
  if (query === "") {
    showSearchStatus("영화 제목을 입력해 주세요.");
    return;
  }

  const key = typeof getKey === "function"
    ? getKey("TMDB_KEY")
    : (typeof KEYS !== "undefined" ? KEYS.TMDB_KEY : "");
  result.replaceChildren();
  result.hidden = true;
  if (!key || !key.trim()) {
    showSearchStatus("이 폴더의 keys.js에 TMDB_KEY를 넣어 주세요.");
    return;
  }

  const submit = search.querySelector("button");
  submit.disabled = true;
  showSearchStatus("불러오는 중입니다.");
  try {
    // 공용 사이트에서 제공하는 API 도우미를 우선 사용합니다.
    const params = { query, include_adult: "false" };
    let data;
    if (typeof tmdbUrl === "function" && typeof fetchJSON === "function") {
      data = await fetchJSON(tmdbUrl("search/movie", params));
    } else {
      const queryString = new URLSearchParams({ ...params, api_key: key, language: "ko-KR" });
      const response = await fetch("https://api.themoviedb.org/3/search/movie?" + queryString);
      if (!response.ok) throw new Error("TMDB " + response.status);
      data = await response.json();
    }
    // 3. 응답 경로 찾기
    const movies = data.results;
    if (movies.length === 0) {
      showSearchStatus("찾은 영화가 없습니다.");
      return;
    }

    // 4. 화면에 넣기: textContent로 제목을 넣습니다.
    showSearchStatus("");
    movies.slice(0, 8).forEach(addMovieButton);
    result.hidden = false;
  } catch (err) {
    showSearchStatus("불러오지 못했습니다(" + err.message + ")");
  } finally {
    submit.disabled = false;
  }
}

function addMovieButton(movie) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ticket-movie";
  button.setAttribute("aria-pressed", String(selectedMovie !== null && movie.id === selectedMovie.id));
  if (movie.poster_path) {
    const thumb = document.createElement("img");
    thumb.src = posterBase + "w92" + movie.poster_path;
    thumb.alt = "";
    thumb.addEventListener("error", function () { thumb.remove(); });
    button.append(thumb);
  }

  const title = document.createElement("span");
  const year = (movie.release_date || "").slice(0, 4);
  title.textContent = movie.title + (year ? " (" + year + ")" : "");
  button.append(title);
  button.addEventListener("click", function () {
    result.querySelectorAll("button").forEach(function (item) {
      item.setAttribute("aria-pressed", String(item === button));
    });
    document.getElementById("q").value = movie.title;
    selectMovie(movie);
  });
  result.append(button);
}

function selectMovie(movie) {
  selectedMovie = movie;
  review.placeholder = "오늘 기억하고 싶은 장면";
  poster = null;
  posterLoading = Boolean(movie.poster_path);
  status.textContent = posterLoading ? "포스터 불러오는 중…" : "";
  drawTicket();

  if (!posterLoading) {
    return;
  }

  // 출처: MDN Use cross-origin images in a canvas
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.onload = function () {
    if (selectedMovie !== movie) return;
    poster = image;
    posterLoading = false;
    status.textContent = "";
    drawTicket();
  };
  image.onerror = function () {
    if (selectedMovie !== movie) return;
    posterLoading = false;
    status.textContent = "포스터를 불러오지 못해 기본 표지를 사용합니다.";
    drawTicket();
  };
  image.src = posterBase + "w500" + movie.poster_path;
}

// 포인트, 좌표와 글자 크기는 시안의 영화표(502×244)에 맞춥니다.
function traceTicket() {
  const edgeHoles = [50, 79, 108, 137, 166, 195];
  const radius = 8;
  ctx.beginPath();
  ctx.moveTo(25, 0);
  ctx.lineTo(396, 0);
  ctx.quadraticCurveTo(401, 0, 401, 5);
  ctx.quadraticCurveTo(401, 0, 406, 0);
  ctx.lineTo(477, 0);
  ctx.quadraticCurveTo(479, 24, 502, 30);
  for (const y of edgeHoles) {
    ctx.lineTo(502, y - radius);
    ctx.arc(502, y, radius, -Math.PI / 2, Math.PI / 2, true);
  }
  ctx.lineTo(502, 214);
  ctx.quadraticCurveTo(480, 219, 477, 244);
  ctx.lineTo(406, 244);
  ctx.quadraticCurveTo(401, 244, 401, 239);
  ctx.quadraticCurveTo(401, 244, 396, 244);
  ctx.lineTo(25, 244);
  ctx.quadraticCurveTo(22, 220, 0, 214);
  for (const y of edgeHoles.slice().reverse()) {
    ctx.lineTo(0, y + radius);
    ctx.arc(0, y, radius, Math.PI / 2, -Math.PI / 2, true);
  }
  ctx.lineTo(0, 30);
  ctx.quadraticCurveTo(23, 24, 25, 0);
  ctx.closePath();
}

function traceFrame(inset) {
  ctx.beginPath();
  ctx.moveTo(39 + inset, 13 + inset);
  ctx.lineTo(465 - inset, 13 + inset);
  ctx.lineTo(485 - inset, 34 + inset);
  ctx.lineTo(485 - inset, 210 - inset);
  ctx.lineTo(465 - inset, 231 - inset);
  ctx.lineTo(39 + inset, 231 - inset);
  ctx.lineTo(18 + inset, 210 - inset);
  ctx.lineTo(18 + inset, 34 + inset);
  ctx.closePath();
}

function drawPoster() {
  const x = 29;
  const y = 23;
  const width = 158;
  const height = 199;
  ctx.save();
  traceFrame(8);
  ctx.clip();
  const image = poster || sampleCover;
  if (image.complete && image.naturalWidth) {
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const imageWidth = image.naturalWidth * scale;
    const imageHeight = image.naturalHeight * scale;
    ctx.beginPath();
    ctx.rect(x, y, width, height);
    ctx.clip();
    ctx.drawImage(image, x + (width - imageWidth) / 2, y + (height - imageHeight) / 2,
      imageWidth, imageHeight);
  } else {
    ctx.fillStyle = "#68454a";
    ctx.fillRect(x, y, width, height);
  }
  ctx.restore();
}

// 출처: MDN CanvasRenderingContext2D.measureText
function wrapText(text, width) {
  const lines = [];
  let line = "";
  for (const character of text) {
    if (line && ctx.measureText(line + character).width > width) {
      lines.push(line.trimEnd());
      line = "";
    }
    if (line || character !== " ") line += character;
  }
  if (line) lines.push(line.trimEnd());
  return lines;
}

function drawFittedText(text, centerX, centerY, width, maxLines, size, minSize, weight) {
  ctx.font = weight + " " + size + "px " + serif;
  let lines = wrapText(text, width);
  while (lines.length > maxLines && size > minSize) {
    size -= 1;
    ctx.font = weight + " " + size + "px " + serif;
    lines = wrapText(text, width);
  }
  if (lines.length > maxLines) {
    lines = lines.slice(0, maxLines);
    lines[maxLines - 1] = Array.from(lines[maxLines - 1]).slice(0, -1).join("") + "…";
  }
  const lineHeight = size * 1.16;
  const firstLineY = centerY - (lines.length - 1) * lineHeight / 2;
  lines.forEach(function (line, index) {
    ctx.fillText(line, centerX, firstLineY + index * lineHeight, width);
  });
}

function drawStub(date) {
  ctx.save();
  ctx.strokeStyle = "#793e33";
  ctx.lineWidth = 1.4;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  ctx.moveTo(401, 9);
  ctx.lineTo(401, 236);
  ctx.stroke();
  ctx.setLineDash([]);

  const barWidths = [2, 1, 3, 1, 2, 1, 2, 3, 1, 1, 3, 2, 1, 3, 2, 1, 2, 1, 3, 2, 1, 2, 3, 1, 2];
  let barY = 56;
  ctx.fillStyle = "#67231c";
  for (const barWidth of barWidths) {
    ctx.fillRect(426, barY, 35, barWidth);
    barY += barWidth + 1.8;
  }

  ctx.translate(446, 195);
  ctx.rotate(-0.2);
  ctx.strokeStyle = "#985f4a";
  ctx.lineWidth = 1;
  for (const radius of [34, 30]) {
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = "#f1dbc0";
  ctx.fillRect(-36, -9, 72, 18);
  ctx.strokeRect(-36, -9, 72, 18);
  ctx.fillStyle = "#793b2b";
  ctx.font = "12px " + serif;
  ctx.fillText(date, 0, 1, 67);
  ctx.restore();
}

function drawTicket() {
  const validDate = watchedDate.value !== "" && watchedDate.validity.valid;
  const date = validDate ? watchedDate.value.replaceAll("-", ".") : "";
  dateDisplay.textContent = date;
  const title = selectedMovie ? selectedMovie.title : sampleTitle;
  const note = review.value.trim() || (selectedMovie ? "" : sampleReview);

  // 같은 캔버스를 미리보기와 PNG에 사용합니다. 티켓 외부 픽셀은 그리지 않습니다.
  ctx.clearRect(0, 0, ticketWidth, ticketHeight);
  ctx.save();
  traceTicket();
  ctx.clip();
  ctx.fillStyle = "#efd8ba";
  ctx.fillRect(0, 0, ticketWidth, ticketHeight);
  if (paperTexture.complete && paperTexture.naturalWidth) {
    ctx.fillStyle = ctx.createPattern(paperTexture, "repeat");
    ctx.fillRect(0, 0, ticketWidth, ticketHeight);
  }
  ctx.strokeStyle = "#a16a51";
  ctx.lineWidth = 1.1;
  traceFrame(0);
  ctx.stroke();
  traceFrame(5);
  ctx.stroke();

  drawPoster();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#66211b";
  drawFittedText(title, 292, 94, 186, 3, 35, 18, "bold");

  ctx.beginPath();
  ctx.moveTo(205, 142);
  ctx.lineTo(380, 142);
  ctx.stroke();

  ctx.fillStyle = "#704333";
  drawFittedText(note.replace(/\s+/g, " "), 292, 178, 188, 4, 14, 12, "normal");
  drawStub(date);
  ctx.restore();

  ticket.setAttribute("aria-label", [title, date, note].filter(Boolean).join(", "));
  const artReady = sampleCover.complete && paperTexture.complete;
  saveButton.disabled = !validDate || !artReady || posterLoading || exporting;
}

// 출처: MDN HTMLCanvasElement.toBlob, URL.createObjectURL
function saveTicket() {
  if (saveButton.disabled) return;
  exporting = true;
  saveButton.disabled = true;
  const filename = "그날의-영화표-" + watchedDate.value + ".png";
  ticket.toBlob(function (blob) {
    exporting = false;
    drawTicket();
    if (!blob) {
      status.textContent = "이미지를 저장하지 못했습니다. 다시 시도해 주세요.";
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    status.textContent = "PNG 이미지를 저장했습니다.";
  }, "image/png");
}

search.addEventListener("submit", loadPlusOne);
watchedDate.addEventListener("input", drawTicket);
review.addEventListener("input", drawTicket);
saveButton.addEventListener("click", saveTicket);
sampleCover.addEventListener("load", drawTicket);
paperTexture.addEventListener("load", drawTicket);
sampleCover.addEventListener("error", drawTicket);
paperTexture.addEventListener("error", drawTicket);
sampleCover.src = TICKET_COVER_URL;
paperTexture.src = TICKET_PAPER_URL;
document.fonts.ready.then(drawTicket);
drawTicket();
