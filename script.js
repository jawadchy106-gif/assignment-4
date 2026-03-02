
// job array
var jobs = [
    { id: 1, companyName: "Mobile First Corp", position: "React Native Developer", location: "Remote", type: "Full-time", salary: "$130k - $175k", description: "Build mobile apps.", status: "None" },
    { id: 2, companyName: "WebFlow Agency", position: "Web Designer", location: "LA", type: "Part-time", salary: "$80k - $120k", description: "Create web experiences.", status: "None" },
    { id: 3, companyName: "DataViz Solutions", position: "Data Specialist", location: "Boston", type: "Full-time", salary: "$125k - $165k", description: "Visualize data.", status: "None" },
    { id: 4, companyName: "CloudNet", position: "Backend Dev", location: "NYC", type: "Full-time", salary: "$110k - $150k", description: "Build APIs.", status: "None" },
    { id: 5, companyName: "NextGen Tech", position: "Frontend Dev", location: "Remote", type: "Contract", salary: "$90k - $110k", description: "Build UI.", status: "None" },
    { id: 6, companyName: "AI Labs", position: "ML Engineer", location: "SF", type: "Full-time", salary: "$140k - $190k", description: "Train AI models.", status: "None" },
    { id: 7, companyName: "CyberSecure", position: "Security Analyst", location: "Chicago", type: "Full-time", salary: "$95k - $130k", description: "Secure systems.", status: "None" },
    { id: 8, companyName: "GreenTech", position: "Software Engineer", location: "Austin", type: "Full-time", salary: "$100k - $145k", description: "Energy software.", status: "None" }
];



var jobsContainer = document.getElementById("jobs-container"); // dom selection
var totalCount = document.getElementById("total-count");
var interviewCount = document.getElementById("interview-count");
var rejectedCount = document.getElementById("rejected-count");
var jobsCountText = document.getElementById("jobs-count");

var allTab = document.getElementById("all-tab");
var interviewTab = document.getElementById("interview-tab");
var rejectedTab = document.getElementById("rejected-tab");

var currentTab = "All";



function renderJobs(filter) {

    currentTab = filter;
    jobsContainer.innerHTML = ""; // clear

    var count = 0;

    for (var i = 0; i < jobs.length; i++) { // loop through job

        var showCard = false;

        if (filter === "All") showCard = true;
        if (filter === "Interview" && jobs[i].status === "Interview") showCard = true;
        if (filter === "Rejected" && jobs[i].status === "Rejected") showCard = true;

        if (showCard) {

            count++;

            var card = document.createElement("div"); // create card
            card.classList.add("job-card");

            var badgeText = "NOT APPLIED";
            var badgeClass = "badge-default";

            if (jobs[i].status === "Interview") {
                badgeText = "INTERVIEW";
                badgeClass = "badge-interview";
            }

            if (jobs[i].status === "Rejected") {
                badgeText = "REJECTED";
                badgeClass = "badge-rejected";
            }

            card.innerHTML = `
                <button class="delete-icon" data-id="${jobs[i].id}">🗑</button>
                <h3>${jobs[i].companyName}</h3>
                <p>${jobs[i].position}</p>
                <p>${jobs[i].location} • ${jobs[i].type} • ${jobs[i].salary}</p>
                <span class="status-badge ${badgeClass}">${badgeText}</span>
                <p>${jobs[i].description}</p>
                <button class="interview-btn" data-id="${jobs[i].id}">Interview</button>
                <button class="rejected-btn" data-id="${jobs[i].id}">Rejected</button>
            `;

            jobsContainer.appendChild(card);
        }
    }

    jobsCountText.innerText = count + " jobs";

    
    
    if (count === 0) {
        jobsContainer.innerHTML = `
            <div class="empty-state">
                <h3>No jobs available</h3>
                <p>You have not marked any jobs in this category.</p>
            </div>
        `;
    }

    updateDashboard();
    updateActiveTab();
}


function updateDashboard() {

    totalCount.innerText = jobs.length;

    var interview = 0;
    var rejected = 0;

    for (var i = 0; i < jobs.length; i++) {

        if (jobs[i].status === "Interview") interview++;
        if (jobs[i].status === "Rejected") rejected++;
    }

    interviewCount.innerText = interview;
    rejectedCount.innerText = rejected;
}





jobsContainer.addEventListener("click", function (event) {

    var target = event.target;

    var jobId = target.getAttribute("data-id");

    if (!jobId) return;

    jobId = parseInt(jobId);

    if (target.classList.contains("interview-btn")) {
        toggleStatus(jobId, "Interview");
    }

    if (target.classList.contains("rejected-btn")) {
        toggleStatus(jobId, "Rejected");
    }

    if (target.classList.contains("delete-icon")) {

        var confirmDelete = confirm("Are you sure you want to delete this job?");
        if (!confirmDelete) return;

        deleteJob(jobId);
    }
});



function toggleStatus(id, newStatus) {

    for (var i = 0; i < jobs.length; i++) {

        if (jobs[i].id === id) {

            if (jobs[i].status === newStatus) {
                jobs[i].status = "None";
            } else {
                jobs[i].status = newStatus;
            }
        }
    }

    renderJobs(currentTab);
}





function deleteJob(id) {

    for (var i = 0; i < jobs.length; i++) {

        if (jobs[i].id === id) {
            jobs.splice(i, 1);
            break;
        }
    }

    renderJobs(currentTab);
}



allTab.addEventListener("click", function () {
    renderJobs("All");
});

interviewTab.addEventListener("click", function () {
    renderJobs("Interview");
});

rejectedTab.addEventListener("click", function () {
    renderJobs("Rejected");
});




function updateActiveTab() {

    allTab.classList.remove("active-tab");
    interviewTab.classList.remove("active-tab");
    rejectedTab.classList.remove("active-tab");

    if (currentTab === "All") allTab.classList.add("active-tab");
    if (currentTab === "Interview") interviewTab.classList.add("active-tab");
    if (currentTab === "Rejected") rejectedTab.classList.add("active-tab");
}



renderJobs("All");