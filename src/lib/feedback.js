const STORAGE_KEY = "facultypulse_feedback";
export const getFeedbackList = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    }
    catch {
        return [];
    }
};
export const saveFeedback = (entry) => {
    const list = getFeedbackList();
    const newEntry = {
        ...entry,
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
    };
    list.push(newEntry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return newEntry;
};
export const deleteFeedback = (id) => {
    const list = getFeedbackList().filter((e) => e.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
};
export const FACULTY_LIST = [
    "Dr. Anjali Sharma",
    "Prof. Rajesh Kumar",
    "Dr. Priya Nair",
    "Prof. Suresh Menon",
    "Dr. Kavitha Iyer",
    "Prof. Arjun Patel",
    "Dr. Meena Desai",
];
