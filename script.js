// Modal for Project Details
const projectsDetails = [
    {
        title: "Sales Dashboard with Power BI",
        details: `
            <strong>Tools:</strong> Power BI, DAX, Excel<br>
            <strong>Description:</strong> Developed an interactive dashboard to visualize sales data across regions and products. Created calculated columns and measures using DAX for advanced KPIs and trend analysis.<br>
            <strong>Key Features:</strong>
            <ul>
                <li>Dynamic filtering by region and time period</li>
                <li>Visualizations: bar, line, pie charts</li>
                <li>Exportable summary reports for stakeholders</li>
            </ul>
        `
    },
    {
        title: "Customer Churn Prediction",
        details: `
            <strong>Tools:</strong> Python, pandas, scikit-learn, matplotlib<br>
            <strong>Description:</strong> Built a predictive model to identify customers at risk of churning based on historical data.<br>
            <strong>Key Steps:</strong>
            <ul>
                <li>Data cleaning and feature engineering</li>
                <li>Model training (Logistic Regression, Random Forest)</li>
                <li>Performance evaluation and visualization</li>
            </ul>
        `
    },
    {
        title: "Survey Data Analysis",
        details: `
            <strong>Tools:</strong> SQL, Excel<br>
            <strong>Description:</strong> Analyzed survey data to extract actionable business insights.<br>
            <strong>Key Outcomes:</strong>
            <ul>
                <li>Cleaned and transformed raw data using SQL queries</li>
                <li>Identified key trends and patterns</li>
                <li>Presented findings via charts in Excel</li>
            </ul>
        `
    }
];

function showProjectDetails(index) {
    event.preventDefault();
    const modal = document.getElementById('project-details-modal');
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `<h3>${projectsDetails[index].title}</h3>${projectsDetails[index].details}`;
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('project-details-modal').style.display = 'none';
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('project-details-modal');
    if (event.target === modal) {
        modal.style.display = "none";
    }
}

// Simple contact form handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    form && form.addEventListener('submit', function(e) {
        e.preventDefault();
        document.getElementById('form-message').textContent = "Thank you for reaching out! I'll get back to you soon.";
        form.reset();
    });
});