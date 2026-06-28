# 🚀 AI Code Reviewer

An AI-powered full-stack web application that analyzes source code using the **Groq API** and **Llama Large Language Model (LLM)** to provide intelligent code reviews in real time. The application supports multiple programming languages and helps developers identify bugs, improve code quality, optimize performance, and follow coding best practices through an intuitive web interface.

---

## ✨ Features

- 🤖 AI-powered code review using **Groq API** and **Llama LLM**
- 🌍 Multi-language code support
- 🐞 Detects bugs and logical errors
- ⚡ Provides optimization and performance suggestions
- 📖 Improves code readability and maintainability
- 💡 Suggests coding best practices
- 🔄 Real-time AI-generated feedback
- 💻 Modern and responsive React interface
- 🔗 RESTful API communication using FastAPI

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Python
- FastAPI
- Uvicorn

### AI Technologies
- Groq API
- Llama Large Language Model (LLM)
- Prompt Engineering

### Development Tools
- Git
- GitHub
- Visual Studio Code

---

## 🏗️ System Architecture

```
                  User
                    │
                    ▼
         React + Vite Frontend
                    │
           REST API Request
                    │
                    ▼
           Python FastAPI Backend
                    │
         Prompt Construction Layer
                    │
                    ▼
      Groq API + Llama Large Language Model
                    │
          AI Code Analysis & Review
                    │
                    ▼
        Suggestions Returned to User
```

---

## 📌 How It Works

1. User enters or pastes source code into the web application.
2. The React frontend sends the code to the FastAPI backend.
3. The backend prepares an optimized prompt for the AI model.
4. The request is sent to the **Groq API**, which runs the **Llama LLM**.
5. The AI analyzes the submitted code.
6. The generated review includes:
   - Bug detection
   - Code quality improvements
   - Performance optimization suggestions
   - Readability enhancements
   - Best practice recommendations
7. The AI-generated feedback is displayed instantly in the frontend.

---

## 📂 Project Structure

```
code-reviewer-ai/
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── .env
│   └── ...
│
├── code-reviewer-frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── .venv/
└── README.md
```

---

## 🚀 Installation

### Clone the Repository

```bash
git clone https://github.com/Jaanvimutreja/code-reviewer-ai.git
cd code-reviewer-ai
```

### Backend Setup

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment and install dependencies:

```bash
pip install -r backend/requirements.txt
```

Create a `.env` file inside the backend folder and add your API key:

```env
GROQ_API_KEY=your_api_key_here
```

Start the backend server:

```bash
uvicorn backend.main:app --reload
```

---

### Frontend Setup

```bash
cd code-reviewer-frontend
npm install
npm run dev
```

The application will be available at the local Vite development URL.

---

## 🎯 Future Enhancements

- GitHub repository analysis
- Pull Request review
- Authentication and user profiles
- AI-powered code refactoring
- Download review reports as PDF
- Review history and saved sessions
- Complexity and security analysis
- Support for additional LLM providers

---

## 📸 Screenshots

> Add screenshots of:
>
> - Home Page
> - Code Input Interface
> - AI Review Output
> - Multi-language Code Example

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repository, open issues, and submit pull requests to improve the project.

---

## 👩‍💻 Author

**Jaanvi Mutreja**

B.Tech Computer Science (AI & ML)  
Bennett University

**Interests:** Artificial Intelligence • Machine Learning • Computer Vision • Large Language Models • Full-Stack AI Applications
