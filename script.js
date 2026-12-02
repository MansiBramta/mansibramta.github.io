const projects = [
    {
        title: "Swiggy Delivery Time Prediction",
        description: "Built an end-to-end regression pipeline on 45,502 orders (EDA, hypothesis tests, model comparison, tuning). The final boosting model reached RMSE 3.90 min and R² 0.83, against RMSE 5.93 for the best linear model. Tracked experiments in MLflow (DagsHub) and served predictions through a FastAPI service with Docker, GitHub Actions CI and AWS deployment.",
        technologies: "Python | scikit-learn | Optuna | MLflow | FastAPI | Docker | AWS",
        links: [
            { label: "View on GitHub", url: "https://github.com/MansiBramta/swiggy-delivery-time-prediction" }
        ]
    },
    {
        title: "Comment Sentiment Analysis",
        description: "Built a stacking ensemble (LightGBM, Linear SVM, Logistic Regression, Naive Bayes) with 0.864 macro F1 on 7,333 test comments. Tested domain shift on 105 hand-labelled Hinglish comments, where F1 fell to 0.396. Created a reproducible DVC pipeline with MLflow model registry, CI/CD (Docker, AWS ECR, EC2) and a Chrome extension that shows sentiment charts for any YouTube video.",
        technologies: "Python | LightGBM | DVC | MLflow | FastAPI | Docker | AWS",
        links: [
            { label: "View on GitHub", url: "https://github.com/MansiBramta/yt-comment_sentiment_analysis" }
        ]
    },
    {
        title: "Spotify Hybrid Song Recommender",
        description: "Built content-based, collaborative and hybrid recommenders on 50,683 songs using TF-IDF, audio features and cosine similarity, with an adjustable weighting slider and a fallback for songs with little listening history. Versioned data with DVC on S3 and deployed the Dockerized app on AWS EC2 with GitHub Actions CI.",
        technologies: "Python | scikit-learn | SciPy | Streamlit | Docker | DVC | AWS",
        links: [
            { label: "View on GitHub", url: "https://github.com/MansiBramta/spotify-song-recommender" }
        ]
    },
    {
        title: "Global Superstore Sales Analysis",
        description: "End-to-end analysis answering 45 business questions in MySQL, with a 9-page Power BI dashboard covering sales performance, profitability and customer segments. Built KPIs, running totals, year-to-date measures and Pareto analysis in DAX.",
        technologies: "MySQL | Power BI | DAX | Data Visualization",
        links: [
            { label: "View on GitHub", url: "https://github.com/MansiBramta/global-superstore-sql-powerbi-analysis" }
        ]
    },
    {
        title: "HR Employee Attrition Analysis",
        description: "Analyzed 1,470 employee records to understand attrition patterns, workforce characteristics and salary trends, with a 4-page Power BI dashboard.",
        technologies: "Excel | SQL | Power BI",
        links: [
            { label: "View on GitHub", url: "https://github.com/MansiBramta/HR-Attrition-Analysis-PowerBI" }
        ]
    },
    {
        title: "Steel Energy Consumption Analysis",
        description: "Analyzed 35,040 rows of industrial energy data to identify demand patterns, peak usage periods and power factor trends, with a 3-page Power BI dashboard.",
        technologies: "Excel | SQL | Power BI",
        links: [
            { label: "View on GitHub", url: "https://github.com/MansiBramta/Steel-Sales-Analysis-PowerBI" }
        ]
    }
];

const projectContainer = document.getElementById("project-container");

projects.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";

    const linksHtml = project.links
        .map(link => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label} →</a>`)
        .join("<br>");

    card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <p><strong>${project.technologies}</strong></p>
        ${linksHtml}
    `;

    projectContainer.appendChild(card);
});
