// ==========================================================
//  Internship NOC Portal - JavaScript
//  CSE 326 Mini Project
//  Linked to index.html using:
//  <script src="script.js"></script>
// ==========================================================

// Helpers
function byId(id) {
  return document.getElementById(id);
}

function showToast(message) {
  var box = document.createElement("div");
  box.className = "toast";
  box.textContent = message;
  byId("toastWrap").appendChild(box);
  setTimeout(function () {
    box.remove();
  }, 3000);
}

function formatDate(value) {
  if (value === "") {
    return "Not added yet";
  }
  var parts = value.split("-");
  if (parts.length !== 3) {
    return value;
  }
  return parts[2] + "/" + parts[1] + "/" + parts[0];
}

// Login
var registerMode = false;

byId("showPass").addEventListener("click", function () {
  var input = byId("password");
  if (input.type === "password") {
    input.type = "text";
    this.textContent = "Hide";
  } else {
    input.type = "password";
    this.textContent = "Show";
  }
});

byId("switchBtn").addEventListener("click", function () {
  registerMode = !registerMode;
  byId("loginError").textContent = "";
  if (registerMode) {
    byId("formTitle").textContent = "Create Account";
    byId("formSub").textContent = "Fill your details to create a new account.";
    byId("submitBtn").textContent = "Create account";
    this.textContent = "Back to sign in";
    byId("loginBox").className = "login-right register";
  } else {
    byId("formTitle").textContent = "Student Login";
    byId("formSub").textContent = "Sign in with your registered email to continue.";
    byId("submitBtn").textContent = "Sign in";
    this.textContent = "Create an account";
    byId("loginBox").className = "login-right";
  }
});

byId("loginForm").addEventListener("submit", function (event) {
  event.preventDefault();
  var email = byId("email").value;
  var password = byId("password").value;

  if (email === "" || password === "") {
    byId("loginError").textContent = "Please fill email and password.";
    return;
  }
  if (password.length < 8) {
    byId("loginError").textContent = "Password must be at least 8 characters.";
    return;
  }

  var name = "Student";
  if (registerMode && byId("fullName").value !== "") {
    name = byId("fullName").value;
  }

  byId("loginError").textContent = "";
  byId("loginPage").classList.add("hidden");
  byId("app").classList.remove("hidden");

  var shortName = name.split(" ")[0];
  byId("sideName").textContent = name;
  byId("topName").textContent = name;
  byId("sideEmail").textContent = email;
  byId("docStudent").textContent = name;
  byId("sumStudent").textContent = name;

  var letters = name.substring(0, 2).toUpperCase();
  byId("sideAvatar").textContent = letters;
  byId("topAvatar").textContent = letters;

  showToast("Welcome " + shortName + "!");
});

byId("logoutBtn").addEventListener("click", function () {
  byId("app").classList.add("hidden");
  byId("loginPage").classList.remove("hidden");
  byId("loginForm").reset();
  showToast("You have been signed out.");
});


// Navigation
function openPage(pageId) {
  document.querySelectorAll(".page").forEach(function (page) {
    page.classList.toggle("active", page.id === pageId);
  });

  document.querySelectorAll(".menu-item").forEach(function (item) {
    var active = item.dataset.page === pageId;
    item.classList.toggle("active", active);
    if (active) {
      byId("pageTitle").textContent = item.textContent.trim();
    }
  });

  // close mobile menu
  byId("sidebar").classList.remove("open");
  byId("overlay").classList.remove("open");
  window.scrollTo(0, 0);
}

document.querySelectorAll("[data-page], [data-go]").forEach(function (button) {
  button.addEventListener("click", function () {
    openPage(this.dataset.page || this.dataset.go);
  });
});

byId("hamburger").addEventListener("click", function () {
  byId("sidebar").classList.add("open");
  byId("overlay").classList.add("open");
});

byId("overlay").addEventListener("click", function () {
  byId("sidebar").classList.remove("open");
  byId("overlay").classList.remove("open");
});

function fillText(id, value) {
  byId(id).textContent = value || "Not added yet";
}

function completeTask(id, message) {
  byId(id).classList.add("done");
  byId(id + "Text").textContent = "Done";
  var count = document.querySelectorAll(".check-row.done").length;
  byId("checkCount").textContent = count + " / 4";
  byId("cardProgress").textContent = count + " / 4";
  byId("cardBar").style.width = count * 25 + "%";
  byId("cardProgressText").textContent = count === 4 ? "All steps completed" : message;
}


// Internship registration
byId("offerBrowse").addEventListener("click", function () {
  byId("offerFile").click();
});

byId("offerFile").addEventListener("change", function () {
  if (this.files.length > 0) {
    byId("offerName").textContent = this.files[0].name;
  }
});

byId("regForm").addEventListener("submit", function (event) {
  event.preventDefault();

  var start = byId("startDate").value;
  var end = byId("endDate").value;

  if (start !== "" && end !== "" && end < start) {
    showToast("End date can not be before start date.");
    return;
  }

  var nomination = byId("nomination").value;
  var company = byId("company").value;
  var role = byId("role").value;

  fillText("docNomination", nomination);
  fillText("docCompany", company);
  fillText("docRole", role);
  fillText("docStart", formatDate(start));
  fillText("docEnd", formatDate(end));

  fillText("sumNomination", nomination);
  fillText("sumCompany", company);
  fillText("sumRole", role);
  fillText("sumStart", formatDate(start));
  fillText("sumEnd", formatDate(end));

  completeTask("checkReg", "Registration saved");
  byId("tlReg").textContent = "Completed";

  if (start !== "" && end !== "") {
    var days = (new Date(end) - new Date(start)) / 86400000;
    var weeks = Math.round(days / 7);
    if (weeks > 0) {
      byId("cardWeeks").innerHTML = weeks + " <small>weeks</small>";
    }
  }

  showToast("Registration saved. Continue to NOC approval.");
  openPage("noc");
});


// Faculty review
byId("guideForm").addEventListener("submit", function (event) {
  event.preventDefault();

  var guide = byId("facultyGuide").value;
  if (guide === "") {
    showToast("Please choose a faculty guide first.");
    return;
  }

  fillText("docGuide", guide);
  fillText("sumGuide", guide);

  var today = new Date();
  var requestId = "NOC-" + today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") +
    String(today.getDate()).padStart(2, "0") + "-" +
    String(Math.floor(Math.random() * 900) + 100);

  var dateText = formatDate(today.toISOString().substring(0, 10));

  byId("reqId").textContent = requestId;
  byId("reqDate").textContent = dateText;
  byId("reqStatus").textContent = "Under faculty review";
  byId("hodReqId").textContent = requestId;
  byId("hodStatus").textContent = "Waiting for faculty review";
  byId("nocPill").textContent = "In faculty review";
  byId("step1").className = "step done";
  byId("step1Text").textContent = "Completed";
  byId("step2").className = "step active";
  byId("step2Text").textContent = "In progress";
  byId("tlFaculty").textContent = "In progress";

  completeTask("checkGuide", "Faculty review in progress");

  byId("sumPill").textContent = "Submitted";
  byId("sumPill").className = "pill green";
  byId("hodHead").textContent = "Your request is under faculty review";
  byId("hodText").textContent = "The faculty guide is checking your request. After that it will go to the Head of Department.";

  showToast("Request submitted to the faculty guide.");
  openPage("hod");
});


// Training diary
var entries = [];

function renderDiary() {
  var count = entries.length;
  var countText = String(count).padStart(2, "0");

  byId("feedCount").textContent = countText + " entries";
  byId("diaryPill").textContent = count + " weeks logged";
  byId("cardEntries").innerHTML = countText + " <small>logged</small>";
  byId("sumEntries").textContent = countText;

  var html = "";
  var i;
  for (i = 0; i < entries.length; i++) {
    var item = entries[i];
    html += '<div class="entry">';
    html += '<div class="entry-top"><span class="week-no">WEEK ' + item.week + '</span>';
    html += '<span class="entry-date">' + item.date + '</span></div>';
    html += '<p>' + item.learn + "</p>";
    if (item.tools !== "") {
      html += '<div class="tags"><span>' + item.tools + "</span></div>";
    }
    if (item.remarks !== "") {
      html += '<div class="remark"><b>Mentor note:</b> ' + item.remarks + "</div>";
    }
    html += "</div>";
  }
  byId("diaryFeed").innerHTML = html;

  byId("cardEntriesText").textContent = "Latest entry: week " + entries[0].week;
  completeTask("checkDiary", "Diary entry added");
  byId("sumHighlight").textContent = entries[0].learn;
}

byId("diaryForm").addEventListener("submit", function (event) {
  event.preventDefault();

  var week = byId("dWeek").value;
  var learn = byId("dLearn").value;
  var tools = byId("dTools").value;
  var remarks = byId("dRemarks").value;

  if (learn === "") {
    showToast("Please write your weekly learnings.");
    return;
  }

  var today = new Date();
  var dateText = String(today.getDate()).padStart(2, "0") + "/" +
    String(today.getMonth() + 1).padStart(2, "0") + "/" + today.getFullYear();

  entries.unshift({
    week: week,
    learn: learn,
    tools: tools,
    remarks: remarks,
    date: dateText
  });

  this.reset();
  renderDiary();
  showToast("Week " + week + " added to your diary.");
});


// Completion certificate
byId("certBrowse").addEventListener("click", function () {
  byId("certFile").click();
});

byId("certFile").addEventListener("change", function () {
  if (this.files.length === 0) {
    return;
  }
  byId("certName").textContent = this.files[0].name;
  completeTask("checkCert", "Completion certificate selected");
  byId("tlHod").textContent = "Completed";
  byId("tlNoc").textContent = "Completed";
  byId("step3").className = "step done";
  byId("step3Text").textContent = "Completed";
  byId("step4").className = "step done";
  byId("step4Text").textContent = "Issued";
  byId("compPill").textContent = "Completed";
  byId("compPill").className = "pill green";
  showToast("Completion certificate uploaded.");
});




