// DOM Elements
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing-indicator');
const fileUpload = document.getElementById('file-upload'); // Moved to top

// Sample responses database
const responses = {
    "hello": "Hello! How can I assist you with your studies today?",
    "hi": "Hi there! What can I help you with?",
    "help": "I can assist with academic resources, campus information, registration, mental health resources, and more. What do you need help with?",
    "tutoring": "Our tutoring center offers free support in math, science, writing, and more. You can book appointments online at tutoring.university.edu or visit the Student Success Center (Room 205). Hours: Mon-Fri 9am-6pm.",
    "library": "The main library is open Monday-Thursday 7am-11pm, Friday 7am-8pm, Saturday 9am-6pm, and Sunday 12pm-11pm. You can access online resources 24/7 through the library portal.",
    "registration": "Registration for next semester opens on October 15th. Check your student portal for your specific registration date based on credit hours. Need help with course selection? Contact your academic advisor!",
    "mental health": "Our Counseling Center offers free, confidential support. Walk-in hours: Mon-Fri 1-4pm. For appointments: call (555) 123-4567 or visit counseling.university.edu. Crisis support is available 24/7 at (555) 987-6543.",
    "financial aid": "The Financial Aid Office is in Student Services Building, Room 100. Office hours: Mon-Fri 8:30am-4:30pm. You can also email finaid@university.edu or check your aid status in the student portal.",
    "advisor": "You can find your academic advisor's contact information in your student portal under 'Academic Profile'. Most advisors offer virtual and in-person appointments. Email them directly to schedule a meeting!",
    "deadline": "Important upcoming deadlines:\n- Course registration: Oct 15\n- Financial aid applications: Nov 1\n- Scholarship applications: Dec 1\n- Final exam schedule: Posted Nov 20",
    "default": "I'm still learning! For this question, I recommend contacting the Student Support Center at (555) 111-2222 or visiting student-support.university.edu. They're available Mon-Fri 8am-5pm."
};

// =============== FILE UPLOAD HANDLERS ===============
fileUpload.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        displayFilePreview(file);
        const defaultMsg = `I've uploaded a file: ${file.name}. Please review it.`;
        userInput.value = defaultMsg;
    }
});

function displayFilePreview(file) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', 'user-message');
    
    if (file.type.startsWith('image/')) {
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        img.classList.add('file-preview');
        img.alt = "Uploaded file";
        messageDiv.appendChild(img);
    } else {
        const icon = document.createElement('i');
        icon.className = getDocumentIcon(file.name);
        icon.classList.add('document-icon');
        messageDiv.appendChild(icon);
        messageDiv.innerHTML += `<small>📎 ${file.name}</small>`;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getDocumentIcon(filename) {
    const ext = filename.split('.').pop().toLowerCase();
    const icons = {
        pdf: 'fas fa-file-pdf',
        doc: 'fas fa-file-word',
        docx: 'fas fa-file-word',
        txt: 'fas fa-file-alt'
    };
    return icons[ext] || 'fas fa-file';
}

// =============== CHAT FUNCTIONS ===============
function addMessage(text, isUser) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', isUser ? 'user-message' : 'bot-message');
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse(userMessage) {
    const lowerMsg = userMessage.toLowerCase();
    
    if (lowerMsg.includes("hello") || lowerMsg.includes("hi")) 
        return responses.hello;
    if (lowerMsg.includes("help")) 
        return responses.help;
    if (lowerMsg.includes("tutor") || lowerMsg.includes("tutoring")) 
        return responses.tutoring;
    if (lowerMsg.includes("library") || lowerMsg.includes("book")) 
        return responses.library;
    if (lowerMsg.includes("register") || lowerMsg.includes("enroll")) 
        return responses.registration;
    if (lowerMsg.includes("mental") || 
        lowerMsg.includes("counsel") || 
        lowerMsg.includes("stress")) 
        return responses["mental health"];  // ✅ Bracket notation
    if (lowerMsg.includes("financial") || 
        lowerMsg.includes("aid") || 
        lowerMsg.includes("scholarship")) 
        return responses["financial aid"];  // ✅ Bracket notation
    if (lowerMsg.includes("advisor") || lowerMsg.includes("adviser")) 
        return responses.advisor;
    if (lowerMsg.includes("deadline") || lowerMsg.includes("due")) 
        return responses.deadline;
    
    return responses.default;
}

function sendMessage() {
    const message = userInput.value.trim();
    const file = fileUpload.files[0];
    
    if (!message && !file) return;
    
    // Clear inputs
    userInput.value = "";
    if (file) fileUpload.value = "";
    
    // Show user message (if text exists)
    if (message) addMessage(message, true);
    
    // Show typing indicator
    typingIndicator.style.display = "block";
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Generate bot response
    setTimeout(() => {
        typingIndicator.style.display = "none";
        const botResponse = getBotResponse(message || "file upload");
        addMessage(botResponse, false);
    }, 1000 + Math.random() * 1000);
}

function sendQuickMessage(message) {
    userInput.value = message;
    sendMessage();
}

// =============== EVENT LISTENERS ===============
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Initialize chat
window.onload = () => {
    chatMessages.scrollTop = chatMessages.scrollHeight;
};