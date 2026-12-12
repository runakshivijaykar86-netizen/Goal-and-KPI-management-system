
console.log("KPI Goal Tracking System loaded");

// 1. Dashboard: Create Goal button navigation
const createGoalBtn = document.getElementById("createGoalBtn");

if (createGoalBtn) {
    createGoalBtn.addEventListener("click", function () {
        window.location.href = "create-goal.html";
    });
}


// 2. Create Goal form: Save goal
const goalForm = document.getElementById("goalForm");


if (goalForm) {
    goalForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const title = document.getElementById("goalTitle").value;
        const description = document.getElementById("goalDescription").value;
        const keyResult = document.getElementById("keyResult").value;
        const target = document.getElementById("target").value;
        const weightage = Number(
            document.getElementById("weightage").value
        );

        // Get previously saved goals
        let goals = JSON.parse(localStorage.getItem("goals")) || [];

        // Calculate already assigned weightage
        const totalWeightage = goals.reduce(function (total, goal) {
            return total + goal.weightage;
        }, 0);

        // Prevent weightage from exceeding 100%

        if (weightage < 1 || weightage > 100) {
    alert("Weightage must be between 1 and 100!");
    return;
}

        if (totalWeightage + weightage > 100) {
            alert("Total weightage cannot exceed 100%!");
            return;
        }

        const goal = {
            title: title,
            description: description,
            keyResult: keyResult,
            target: target,
            weightage: weightage,
            status: "Draft"
        };

        goals.push(goal);

        localStorage.setItem("goals", JSON.stringify(goals));

        alert("Goal saved successfully!");

        window.location.href = "index.html";
    });
}



// 3. Dashboard: Display saved goals

const goalsTableBody = document.getElementById("goalsTableBody");

if (goalsTableBody) {
    const savedGoals = JSON.parse(localStorage.getItem("goals")) || [];

    const totalWeightage = savedGoals.reduce(function (total, goal) {
        return total + Number(goal.weightage);
    }, 0);

    const remainingWeightage = 100 - totalWeightage;

    document.getElementById("assignedWeightage").textContent = totalWeightage;
    document.getElementById("remainingWeightage").textContent = remainingWeightage;

    if (savedGoals.length === 0) {
        goalsTableBody.innerHTML = `
            <tr>
                <td colspan="4">No goals created yet.</td>
            </tr>
        `;
    }

    savedGoals.forEach(function (goal, index) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${goal.title}</td>
            <td>${goal.weightage}%</td>
            <td>
                <span class="status ${goal.status.toLowerCase()}">
                    ${goal.status}
                </span>
            </td>
            <td>
                <button class="view-btn" data-index="${index}">
                    View
                </button>
            </td>
        `;

        goalsTableBody.appendChild(row);
    });

    const viewButtons = document.querySelectorAll(".view-btn");

    viewButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const index = Number(button.dataset.index);
            const goal = savedGoals[index];

            alert(
                "Goal: " + goal.title +
                "\nDescription: " + goal.description +
                "\nKey Result: " + goal.keyResult +
                "\nTarget: " + goal.target +
                "\nWeightage: " + goal.weightage + "%" +
                "\nStatus: " + goal.status
            );
        });
    });
}
