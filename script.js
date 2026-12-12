const games = [
  ["Neon Drift", "4.8", "Racing", "8.4 GB"],
  ["Shadow Siege", "4.6", "Action", "12.1 GB"],
  ["Phantom Racer", "4.7", "Racing", "6.9 GB"],
  ["Void Runner", "4.5", "Arcade", "3.2 GB"],
  ["Spectral Arena", "4.9", "Action", "13.2 GB"],
  ["Crypt Rush", "4.4", "Arcade", "2.8 GB"],
  ["Night Reaper", "4.6", "Action", "9.7 GB"],
  ["Grave Circuit", "4.3", "Racing", "5.4 GB"],
  ["Moon Haunt", "4.5", "Adventure", "11.0 GB"],
  ["Wraith Strike", "4.7", "Action", "14.5 GB"],
  ["Echo Chamber", "4.2", "Adventure", "4.1 GB"],
  ["Ash Drifters", "4.4", "Racing", "7.3 GB"],
  ["Pale Hunters", "4.6", "Action", "10.8 GB"],
  ["Specter Skies", "4.8", "Adventure", "15.6 GB"],
  ["Hollow Knights", "4.5", "Action", "6.2 GB"],
  ["Mist Runners", "4.1", "Arcade", "1.9 GB"],
  ["Dread Harbor", "4.3", "Adventure", "8.9 GB"],
  ["Ghost Lap", "4.7", "Racing", "5.0 GB"]
];

const pages = document.querySelectorAll(".page");
const menuButtons = document.querySelectorAll("[data-nav]");
const search = document.getElementById("search");
const loadingText = document.getElementById("loadingText");

function showPage(name) {
  pages.forEach(function (page) {
    page.classList.remove("active");
  });
  document.getElementById("page-" + name).classList.add("active");

  let menuName = name;
  if (name === "game") {
    menuName = "browse";
  }
  menuButtons.forEach(function (button) {
    button.classList.toggle("active", button.dataset.nav === menuName);
  });

  document.body.classList.toggle("auth", name === "signin");
  loadingText.textContent = "";
  document.getElementById("scroller").scrollTop = 0;
}

function photoTag(index) {
  const photo = "images/game" + (index + 1) + ".jpg";
  const backup = "images/game" + ((index % 6) + 1) + ".jpg";
  return '<img src="' + photo + '" data-backup="' + backup + '" alt="' + games[index][0] + '">';
}

function makeCard(index) {
  const game = games[index];
  return '<div class="card">' +
    '<div class="thumb">' + photoTag(index) + '</div>' +
    '<div class="info">' +
    '<h3>' + game[0] + '</h3>' +
    '<span class="meta">\u2605 ' + game[1] + ' \u00b7 ' + game[2] + '</span>' +
    '<button class="btn sm primary play-btn" data-index="' + index + '">Play</button>' +
    '</div></div>';
}

function makeRow(index, text, percent) {
  let bar = "";
  if (percent !== null) {
    bar = '<div class="bar"><i style="width:' + percent + '%"></i></div>';
  }
  return '<div class="item">' +
    '<div class="thumb">' + photoTag(index) + '</div>' +
    '<div><b>' + games[index][0] + '</b><div class="meta">' + text + '</div>' + bar + '</div>' +
    '<button class="btn sm primary play-btn" data-index="' + index + '">Play</button>' +
    '</div>';
}

function showHome() {
  let html = "";
  games.forEach(function (game, index) {
    html += makeCard(index);
  });
  document.getElementById("homeGrid").innerHTML = html;
}

function showBrowse(text) {
  const word = text.trim().toLowerCase();
  let html = "";
  let count = 0;
  games.forEach(function (game, index) {
    const name = game[0].toLowerCase();
    const type = game[2].toLowerCase();
    if (name.includes(word) || type.includes(word)) {
      html += makeCard(index);
      count += 1;
    }
  });
  document.getElementById("browseGrid").innerHTML = html;
  document.getElementById("browseCount").textContent = count + " games";
}

function showLibrary() {
  document.getElementById("libraryList").innerHTML =
    makeRow(0, games[0][3] + " \u00b7 Installed", null) +
    makeRow(3, games[3][3] + " \u00b7 Installed", null);
}

function showDownloads() {
  document.getElementById("downloadList").innerHTML =
    makeRow(1, "72% \u00b7 " + games[1][3], 72) +
    makeRow(2, "38% \u00b7 " + games[2][3], 38) +
    makeRow(5, "Queued \u00b7 " + games[5][3], 0);
}

function openGame(index) {
  const game = games[index];
  const image = document.getElementById("detailImage");
  document.getElementById("detailTitle").textContent = game[0];
  document.getElementById("detailMeta").textContent = "\u2605 " + game[1] + " \u00b7 " + game[2] + " \u00b7 " + game[3];
  image.dataset.backup = "images/game" + ((index % 6) + 1) + ".jpg";
  image.src = "images/game" + (index + 1) + ".jpg";
  image.alt = game[0];
  image.style.visibility = "visible";
  showPage("game");
}

document.addEventListener("click", function (event) {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    showPage(pageButton.dataset.page);
    return;
  }

  const playButton = event.target.closest(".play-btn");
  if (playButton) {
    openGame(Number(playButton.dataset.index));
    return;
  }

  const chip = event.target.closest(".chip");
  if (chip) {
    chip.parentElement.querySelectorAll(".chip").forEach(function (other) {
      other.classList.remove("on");
    });
    chip.classList.add("on");
  }
});

document.getElementById("playNow").addEventListener("click", function () {
  showPage("signin");
});

document.getElementById("exploreGames").addEventListener("click", function () {
  document.getElementById("games").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("signinForm").addEventListener("submit", function (event) {
  event.preventDefault();
  showPage("home");
});

document.getElementById("requestForm").addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("requestNote").textContent = "Request sent";
});

document.getElementById("startGame").addEventListener("click", function () {
  loadingText.textContent = "Loading... Game Starting";
});

search.addEventListener("input", function () {
  showPage("browse");
  showBrowse(search.value);
});

document.addEventListener("keydown", function (event) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    search.focus();
  }
});

document.addEventListener("error", function (event) {
  const image = event.target;
  if (image.tagName !== "IMG") {
    return;
  }
  if (image.dataset.backup && image.getAttribute("src") !== image.dataset.backup) {
    image.src = image.dataset.backup;
  } else {
    image.style.visibility = "hidden";
  }
}, true);

showHome();
showBrowse("");
showLibrary();
showDownloads();
showPage("signin");
