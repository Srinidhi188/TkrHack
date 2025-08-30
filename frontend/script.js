document.getElementById("deadlineForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const course = document.getElementById("course").value;
  const deadline = new Date(document.getElementById("date").value);
  const reminderDiv = document.getElementById("reminder");

  if (!deadline || isNaN(deadline)) {
    reminderDiv.textContent = "⚠️ Please select a valid date.";
    return;
  }

  const today = new Date();
  const diffTime = deadline - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays > 0) {
    reminderDiv.textContent = `⏳ ${course} expires in ${diffDays} days. Stay on track!`;
  } else if (diffDays === 0) {
    reminderDiv.textContent = `⚡ Today is the last day for ${course}!`;
  } else {
    reminderDiv.textContent = `❌ The deadline for ${course} has already passed.`;
  }

   
});
