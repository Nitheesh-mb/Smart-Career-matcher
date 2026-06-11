# 🚀 Smart Career Matcher

An AI-inspired Resume Analyzer and Career Recommendation System built using Flask and Python. The application analyzes resumes, extracts skills, and matches candidates with suitable career paths based on their qualifications and technical expertise.

## 📌 Features

* Upload resumes in PDF, DOCX, or TXT format
* Automatic resume text extraction
* Skill identification and analysis
* Career role matching based on skills
* Match score calculation
* Missing skill recommendations
* Interactive and user-friendly interface
* Resume preview functionality

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Python
* Flask

### Libraries

* PyMuPDF (PDF processing)
* docx2txt (DOCX processing)

## 📂 Project Structure

```bash
Smart-Career-Matcher/
│
├── app.py
├── jobs.json
├── requirements.txt
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
└── uploads/
```

## ⚙️ How It Works

1. User uploads a resume.
2. The system extracts text from the document.
3. Skills are identified from the resume.
4. Resume skills are compared with predefined job roles.
5. Matching scores are calculated.
6. Top matching careers and missing skills are displayed.

## 🚀 Installation

### Clone the Repository

```bash
git clone https://github.com/Nitheesh-mb/Smart-Career-matcher.git
cd Smart-Career-matcher
```

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Virtual Environment

Windows:

```bash
venv\Scripts\activate
```

Linux/Mac:

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Run the Application

```bash
python app.py
```

Visit:

```bash
http://localhost:5000
```

## 🎯 Example Output

For an uploaded resume, the system provides:

* Top Matching Roles
* Match Percentage
* Matched Skills
* Missing Skills
* Resume Content Preview

## 💡 Future Enhancements

* Machine Learning based career recommendations
* TF-IDF and Cosine Similarity matching
* Resume scoring against real job descriptions
* Personalized learning roadmap generation
* Integration with LinkedIn Jobs API
* AI-powered resume improvement suggestions
* User authentication and profile management

## 📈 Project Highlights

* Built a resume analysis system using Python and Flask.
* Automated extraction of text from PDF, DOCX, and TXT files.
* Implemented skill-based career matching and recommendation logic.
* Designed an intuitive interface for seamless user interaction.
* Helps students and job seekers identify suitable career opportunities and skill gaps.

## 👨‍💻 Author

**Nitheesh M B**

* GitHub: https://github.com/Nitheesh-mb
* LinkedIn: Add Your LinkedIn Profile Here

## 📜 License

This project is open-source and available under the MIT License.
