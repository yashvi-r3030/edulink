
/* =====================================
   EDULINK WEBSITE
   JAVASCRIPT
===================================== */


/* 1. WEBSITE DATA */    
// edulink website javascript//

var interests = [
    {
        name: "Business & Management",
        description: "Learn about business operations, leadership and management.",
        careers: ["Business Analyst", "Management Trainee"]
    },



    
    {
        name: "Marketing & Sales",
        description: "Explore marketing, branding, advertising and sales.",
        careers: ["Marketing Executive", "Sales Executive"]
    },
    {
        name: "Finance & Banking",
        description: "Explore money management, banking and financial analysis.",
        careers: ["Financial Analyst", "Banking Associate"]
    },
    {
        name: "Technology & IT",
        description: "Discover software, technology and digital solutions.",
        careers: ["Web Developer", "IT Support Executive"]
    },
    {
        name: "Human Resources",
        description: "Learn about recruitment, employee management and HR.",
        careers: ["HR Executive", "Recruitment Coordinator"]
    },
    {
        name: "Design & Creativity",
        description: "Explore creative design, visuals and digital content.",
        careers: ["Graphic Designer", "Content Creator"]
    }
];

var skills = [
    "Communication",
    "Teamwork",
    "Leadership",
    "Problem Solving",
    "Computer Skills",
    "Creativity",
    "Time Management",
    "Presentation Skills"
];

var selectedInterests = [];
var selectedSkills = [];
var customSkills = [];
var savedJobs = [];
var appliedJobs = [];
var currentAccountMode = "register";


/* 2. SAMPLE JOB DATA */

var jobs = [
    {
        id: 1,
        title: "Marketing Intern",
        company: "Demo Company",
        location: "Rajkot",
        type: "Internship",
        salary: "₹5,000 - ₹8,000/month",
        interest: "Marketing & Sales"
    },
    {
        id: 2,
        title: "HR Intern",
        company: "Demo Company",
        location: "Rajkot",
        type: "Internship",
        salary: "₹4,000 - ₹7,000/month",
        interest: "Human Resources"
    },
    {
        id: 3,
        title: "Finance Trainee",
        company: "Demo Company",
        location: "Rajkot",
        type: "Entry Level",
        salary: "₹10,000 - ₹15,000/month",
        interest: "Finance & Banking"
    },
    {
        id: 4,
        title: "Business Development Intern",
        company: "Demo Company",
        location: "Rajkot",
        type: "Internship",
        salary: "₹5,000 - ₹9,000/month",
        interest: "Business & Management"
    },
    {
        id: 5,
        title: "Web Development Intern",
        company: "Demo Company",
        location: "Remote",
        type: "Internship",
        salary: "₹6,000 - ₹10,000/month",
        interest: "Technology & IT"
    },
    {
        id: 6,
        title: "Graphic Design Intern",
        company: "Demo Company",
        location: "Remote",
        type: "Internship",
        salary: "₹5,000 - ₹8,000/month",
        interest: "Design & Creativity"
    }
];


/* 3. PAGE NAVIGATION */

function goTo(page) {
    var screens = document.querySelectorAll(".screen");

    screens.forEach(function(screen) {
        screen.classList.remove("active");
    });

    var selectedPage = document.getElementById("screen-" + page);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    if (page === "interests") {
        renderInterests();

    }

    if (page === "profile") {
        renderSkillOptions();
        renderCustomSkills();
    }


    if (page === "careers") {
        renderCareers();
    }


    if (page === "jobs") {
        renderJobs();
    }

    if (page === "dashboard") {
        renderDashboard();
    }

    window.scrollTo(0, 0);
}


/* 4. INTEREST SELECTION for*/

function renderInterests() {
    var grid = document.getElementById("interestGrid");

    if (!grid) return;

    grid.innerHTML = "";

    interests.forEach(function(interest, index) {
        var card = document.createElement("div");

        card.className = "interest-card";

        if (selectedInterests.includes(interest.name)) {
            card.classList.add("selected");
        }

        card.innerHTML =
            "<h3>" + interest.name + "</h3>" +
            "<p>" + interest.description + "</p>" +
            "<button class='btn btn-secondary btn-small' " +
            "onclick='showInterestDetails(" + index + ")'>View Details</button>" +
            "<button class='btn btn-primary btn-small' " +
            "onclick='toggleInterest(" + index + ")'>" +
            (selectedInterests.includes(interest.name) ? "Selected ✓" : "Select") +
            "</button>";

        grid.appendChild(card);
    });

    renderSelectedInterests();
}


function toggleInterest(index) {
    var name = interests[index].name;

    if (selectedInterests.includes(name)) {
        selectedInterests = selectedInterests.filter(function(item) {
            return item !== name;
        });
    } else {
        selectedInterests.push(name);
    }

    renderInterests();
}


function renderSelectedInterests() {
    var box = document.getElementById("selectedInterests");

    if (!box) return;

    box.innerHTML = "";

    if (selectedInterests.length === 0) {
        box.innerHTML = "<span class='empty-note'>No interests selected yet.</span>";
        return;
    }

    selectedInterests.forEach(function(name) {
        box.innerHTML += "<span class='chip'>" + name + "</span>";
    });
}


function showInterestDetails(index) {
    var interest = interests[index];

    openModal(
        interest.name,
        "<p>" + interest.description + "</p>" +
        "<h3>Possible Career Paths</h3>" +
        "<p>" + interest.careers.join(", ") + "</p>" +
        "<p>Choose this field if you want to explore these career possibilities.</p>"
    );
}


function continueFromInterests() {
    var notice = document.getElementById("interestNotice");

    if (selectedInterests.length === 0) {
        notice.style.display = "block";
        return;
    }

    notice.style.display = "none";
    goTo("account");
}


/* 5. REGISTER AND LOGIN */

function openLogin() {
    goTo("account");
    setAccountMode("login");
}


function setAccountMode(mode) {
    currentAccountMode = mode;

    var registerFields = document.getElementById("registerFields");
    var loginFields = document.getElementById("loginFields");
    var heading = document.getElementById("accountHeading");
    var intro = document.getElementById("accountIntro");
    var submit = document.getElementById("accountSubmit");
    var switchText = document.getElementById("formSwitch");

    var notice = document.getElementById("accountNotice");
    notice.style.display = "none";

    if (mode === "login") {
        registerFields.hidden = true;
        loginFields.hidden = false;

        heading.textContent = "Welcome Back";
        intro.textContent = "Log in to continue your career journey.";
        submit.textContent = "Log In";

        switchText.innerHTML =
            "New to EduLink? " +
            "<button class='text-button' type='button' onclick=\"setAccountMode('register')\">Create Account</button>";

    } else {
        registerFields.hidden = false;
        loginFields.hidden = true;

        heading.textContent = "Create Your Account";
        intro.textContent = "Create your account to continue building your student profile.";
        submit.textContent = "Create Account";

        switchText.innerHTML =
            "Already have an account? " +
            "<button class='text-button' type='button' onclick=\"setAccountMode('login')\">Log in</button>";
    }
}


function showAccountNotice(message, type) {
    var notice = document.getElementById("accountNotice");

    notice.textContent = message;
    notice.className = "notice " + type;
    notice.style.display = "block";
}


function hashPassword(password) {
    return password;
}


document.getElementById("accountForm").addEventListener("submit", function(event) {
    event.preventDefault();

    if (currentAccountMode === "register") {
        registerAccount();
    } else {
        loginAccount();
    }
});


function registerAccount() {
    var name = document.getElementById("fullName").value.trim();
    var email = document.getElementById("email").value.trim().toLowerCase();
    var mobile = document.getElementById("mobile").value.trim();
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;

    if (!name || !email || !mobile || !password || !confirmPassword) {
        showAccountNotice("Please fill in all fields.", "error");
        return;
    }

    if (password !== confirmPassword) {
        showAccountNotice("Passwords do not match.", "error");
        return;
    }

    var account = {
        name: name,
        email: email,
        mobile: mobile,
        password: hashPassword(password)
    };

    localStorage.setItem("edulinkAccount", JSON.stringify(account));

    showAccountNotice("Account created successfully!", "success");

    setTimeout(function() {
        goTo("profile");
    }, 500);
}


function loginAccount() {
    var email = document.getElementById("loginEmail").value.trim().toLowerCase();
    var password = document.getElementById("loginPassword").value;

    var account = JSON.parse(localStorage.getItem("edulinkAccount") || "null");

    if (!account) {
        showAccountNotice("Please create an account first.", "error");
        return;
    }

    if (account.email === email && account.password === hashPassword(password)) {
        showAccountNotice("Login successful!", "success");
        setTimeout(function() {
            goTo("dashboard");
        }, 500);
    } else {
        showAccountNotice("Incorrect email or password.", "error");
    }
}


function forgotPassword() {
    alert("For this demo, create a new account if you forget your password.");
}


/* 6. PROFILE AND SKILLS */

function renderSkillOptions() {
    var box = document.getElementById("skillOptions");

    if (!box) return;

    box.className = "skill-options";
    box.innerHTML = "";

    skills.forEach(function(skill) {
        var button = document.createElement("button");

        button.type = "button";
        button.className = "skill-option";

        if (selectedSkills.includes(skill)) {
            button.classList.add("selected");
        }

        button.textContent = skill;
        button.onclick = function() {
            toggleSkill(skill);
        };

        box.appendChild(button);
    });
}


function toggleSkill(skill) {
    if (selectedSkills.includes(skill)) {
        selectedSkills = selectedSkills.filter(function(item) {
            return item !== skill;
        });
    } else {
        selectedSkills.push(skill);
    }

    renderSkillOptions();
}


function addCustomSkill() {
    var input = document.getElementById("customSkill");
    var skill = input.value.trim();

    if (skill !== "" && !customSkills.includes(skill)) {
        customSkills.push(skill);
        input.value = "";
        renderCustomSkills();
    }
}


function removeCustomSkill(index) {
    customSkills.splice(index, 1);
    renderCustomSkills();
}


function renderCustomSkills() {
    var box = document.getElementById("customSkills");

    if (!box) return;

    box.innerHTML = "";

    customSkills.forEach(function(skill, index) {
        box.innerHTML +=
            "<span class='chip custom-skill'>" + skill +
            " <button onclick='removeCustomSkill(" + index + ")'>×</button></span>";
    });
}


document.getElementById("profileForm").addEventListener("submit", function(event) {
    event.preventDefault();

    var education = document.getElementById("educationLevel").value.trim();
    var course = document.getElementById("course").value.trim();
    var college = document.getElementById("college").value.trim();
    var year = document.getElementById("gradYear").value.trim();

    if (!education || !course || !college || !year) {
        alert("Please complete all education details.");
        return;
    }

    var profile = {
        education: education,
        course: course,
        college: college,
        year: year,
        skills: selectedSkills.concat(customSkills)
    };

    localStorage.setItem("edulinkProfile", JSON.stringify(profile));

    goTo("dashboard");
});


/* 7. CAREER RECOMMENDATIONS */

function careerScore(interest) {
    if (selectedInterests.includes(interest)) {
        return 90;
    }

    return 50;
}


function careerReason(interest) {
    if (selectedInterests.includes(interest)) {
        return "This career connects with your selected interests.";
    }

    return "Explore this career to discover new possibilities.";
}


function renderCareers() {
    var list = document.getElementById("careerList");
    var chips = document.getElementById("careerInterestChips");

    list.innerHTML = "";
    chips.innerHTML = "";

    selectedInterests.forEach(function(name) {
        chips.innerHTML += "<span class='chip'>" + name + "</span>";
    });

    interests.forEach(function(interest) {
        if (selectedInterests.includes(interest.name)) {
            interest.careers.forEach(function(career) {
                list.innerHTML +=
                    "<div class='career-card'>" +
                    "<span class='match-badge'>90% Interest Match</span>" +
                    "<h3>" + career + "</h3>" +
                    "<p>" + careerReason(interest.name) + "</p>" +
                    "<button class='btn btn-secondary btn-small' " +
                    "onclick='showCareerDetails(\"" + career + "\")'>View Details</button>" +
                    "</div>";
            });
        }
    });

    if (list.innerHTML === "") {
        list.innerHTML = "<p>Please select interests first.</p>";
    }
}


function showCareerDetails(career) {
    openModal(
        career,
        "<p>This career is connected to your selected interests.</p>" +
        "<h3>Skills to Improve</h3>" +
        "<p>Communication, teamwork, problem solving and basic computer skills.</p>" +
        "<h3>Next Step</h3>" +
        "<p>Explore internships, courses and entry-level opportunities related to this career.</p>"
    );
}


/* 8. JOBS */

function renderJobs() {
    var list = document.getElementById("jobList");
    var chips = document.getElementById("jobCareerChips");

    list.innerHTML = "";
    chips.innerHTML = "";

    selectedInterests.forEach(function(name) {
        chips.innerHTML += "<span class='chip'>" + name + "</span>";
    });

    jobs.forEach(function(job) {
        if (selectedInterests.includes(job.interest)) {
            list.innerHTML += createJobCard(job);
        }
    });

    if (list.innerHTML === "") {
        list.innerHTML = "<p>No sample jobs available for these interests.</p>";
    }
}


function createJobCard(job) {
    var saved = savedJobs.includes(job.id);
    var applied = appliedJobs.includes(job.id);

    return (
        "<div class='job-card'>" +
        "<h3>" + job.title + "</h3>" +
        "<p>" + job.company + "</p>" +
        "<p>" + job.location + " · " + job.type + "</p>" +
        "<p>" + job.salary + "</p>" +
        "<p>Field: " + job.interest + "</p>" +
        "<button class='btn btn-secondary btn-small' onclick='showJobDetails(" + job.id + ")'>View Details</button>" +
        "<button class='btn btn-secondary btn-small' onclick='saveJob(" + job.id + ")'>" +
        (saved ? "Saved ✓" : "Save Job") + "</button>" +
        "<button class='btn btn-primary btn-small' onclick='applyJob(" + job.id + ")'>" +
        (applied ? "Applied ✓" : "Apply") + "</button>" +
        "</div>"
    );
}


function showJobDetails(id) {
    var job = jobs.find(function(item) {
        return item.id === id;
    });

    openModal(
        job.title,
        "<p><strong>Company:</strong> " + job.company + "</p>" +
        "<p><strong>Location:</strong> " + job.location + "</p>" +
        "<p><strong>Type:</strong> " + job.type + "</p>" +
        "<p><strong>Estimated Salary:</strong> " + job.salary + "</p>" +
        "<p><strong>Field:</strong> " + job.interest + "</p>" +
        "<p>This is a sample opportunity for the EduLink student project.</p>"
    );
}


function saveJob(id) {
    if (!savedJobs.includes(id)) {
        savedJobs.push(id);
    }

    localStorage.setItem("edulinkSavedJobs", JSON.stringify(savedJobs));

    renderJobs();
    renderDashboard();
}


function applyJob(id) {
    if (!appliedJobs.includes(id)) {
        appliedJobs.push(id);
    }

    localStorage.setItem("edulinkAppliedJobs", JSON.stringify(appliedJobs));

    renderJobs();
    renderDashboard();

    alert("Application status updated in this demo.");
}


/* 9. DASHBOARD */

function renderDashboard() {
    document.getElementById("dashCareerCount").textContent =
        selectedInterests.length * 2;

    document.getElementById("dashSavedCount").textContent =
        savedJobs.length;

    document.getElementById("dashAppliedCount").textContent =
        appliedJobs.length;

    var profile = JSON.parse(localStorage.getItem("edulinkProfile") || "null");

    var percent = 0;

    if (profile) {
        percent = 100;
    }

    document.getElementById("dashProfilePercent").textContent = percent + "%";
    document.getElementById("dashProfileBar").style.width = percent + "%";

    document.getElementById("dashProfileMessage").textContent =
        percent === 100 ? "Your profile is complete!" : "Complete your profile to get better suggestions.";

    var careerList = document.getElementById("dashCareerList");
    careerList.innerHTML = "";

    interests.forEach(function(interest) {
        if (selectedInterests.includes(interest.name)) {
            interest.careers.forEach(function(career) {
                careerList.innerHTML +=
                    "<div class='dash-item'><h3>" + career + "</h3>" +
                    "<p>" + interest.name + "</p></div>";
            });
        }
    });

    if (careerList.innerHTML === "") {
        careerList.innerHTML = "<p>Select interests to view career recommendations.</p>";
    }

    var jobList = document.getElementById("dashJobList");
    jobList.innerHTML = "";

    jobs.forEach(function(job) {
        if (selectedInterests.includes(job.interest)) {
            jobList.innerHTML +=
                "<div class='dash-item'><h3>" + job.title + "</h3>" +
                "<p>" + job.location + " · " + job.type + "</p></div>";
        }
    });

    renderSavedApplications();
}


function renderSavedApplications() {
    var box = document.getElementById("dashSavedList");

    box.innerHTML = "";

    savedJobs.forEach(function(id) {
        var job = jobs.find(function(item) {
            return item.id === id;
        });

        if (job) {
            box.innerHTML +=
                "<div class='dash-item'><h3>" + job.title + "</h3>" +
                "<p>Status: Saved</p></div>";
        }
    });

    appliedJobs.forEach(function(id) {
        var job = jobs.find(function(item) {
            return item.id === id;
        });

        if (job) {
            box.innerHTML +=
                "<div class='dash-item'><h3>" + job.title + "</h3>" +
                "<p>Status: Applied</p></div>";
        }
    });

    if (savedJobs.length === 0 && appliedJobs.length === 0) {
        box.innerHTML = "<p>No saved jobs or applications yet.</p>";
    }
}


function showSavedApplications() {
    goTo("dashboard");

    document.getElementById("savedApplicationsPanel").scrollIntoView({
        behavior: "smooth"
    });
}


/* 10. POPUP */

function openModal(title, content) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalContent").innerHTML = content;

    document.getElementById("modalBackdrop").classList.add("open");
}


function closeModal() {
    document.getElementById("modalBackdrop").classList.remove("open");
}


function backdropClose(event) {
    if (event.target.id === "modalBackdrop") {
        closeModal();
    }
}


/* 11. RESTART JOURNEY */

function restartJourney() {
    goTo("welcome");
}


/* 12. LOAD SAVED DATA */

window.onload = function() {
    savedJobs = JSON.parse(localStorage.getItem("edulinkSavedJobs") || "[]");
    appliedJobs = JSON.parse(localStorage.getItem("edulinkAppliedJobs") || "[]");

    var profile = JSON.parse(localStorage.getItem("edulinkProfile") || "null");

    if (profile) {
        selectedSkills = profile.skills || [];
    }

    renderInterests();
};
