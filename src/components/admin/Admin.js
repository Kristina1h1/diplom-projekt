import { useState } from "react";
import { supabase } from "../../supabase";
import "./Admin.css";

function Admin() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const [activeTab, setActiveTab] = useState("applications");
    const [applications, setApplications] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === "admin123") {
            setIsLoggedIn(true);
            setError("");
            fetchData();
        } else {
            setError("Неверный пароль");
        }
    };

    const fetchData = async () => {
        setIsLoading(true);
        const { data: apps } = await supabase.from("applications").select("*").order("created_at", { ascending: false });
        if (apps) setApplications(apps);
        setIsLoading(false);
    };

    const markAsProcessed = async (id) => {
        const { error } = await supabase.from("applications").update({ status: "processed" }).eq("id", id);
        if (!error) {
            setApplications(applications.map(app => app.id === id ? { ...app, status: "processed" } : app));
        }
    };

    const moveToArchive = async (id) => {
        const { error } = await supabase.from("applications").update({ status: "archived" }).eq("id", id);
        if (!error) {
            setApplications(applications.map(app => app.id === id ? { ...app, status: "archived" } : app));
        }
    };

    if (!isLoggedIn) {
        return (
            <div className="admin-login-wrapper">
                <div className="admin-login-card">
                    <h2>Вход для заводчика</h2>
                    <form onSubmit={handleLogin}>
                        <input type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} />
                        {error && <p className="error-text">{error}</p>}
                        <button type="submit" className="btn-primary">Войти</button>
                    </form>
                </div>
            </div>
        );
    }

    const activeApplications = applications.filter(app =>
        activeTab === "archive" ? app.status === "archived" : app.status !== "archived"
    );

    return (
        <div className="admin-dashboard">
            <div className="container">
                <h2 className="catalog-title" style={{ textAlign: "center", marginBottom: "30px" }}>Панель управления</h2>

                <div className="admin-tabs">
                    <button className={activeTab === "applications" ? "active" : ""} onClick={() => setActiveTab("applications")}>
                        Активные заявки
                    </button>
                    <button className={activeTab === "archive" ? "active" : ""} onClick={() => setActiveTab("archive")}>
                        Архив
                    </button>
                </div>

                {isLoading ? (
                    <p style={{ textAlign: "center" }}>Загрузка данных...</p>
                ) : (
                    <div className="applications-list">
                        {activeApplications.length === 0 ? <p style={{ textAlign: "center" }}>Нет заявок</p> :
                            activeApplications.map((app) => (
                                <div key={app.id} className={`application-card ${app.status === "processed" ? "processed" : ""}`}>
                                    <div className="app-info">
                                        <h3>{app.name}</h3>
                                        <p>📞 {app.phone}</p>
                                        <p className="app-message">💬 {app.message}</p>
                                        <p style={{ fontSize: "12px", marginTop: "5px", opacity: 0.6 }}>
                                            Статус: {app.status === "processed" ? "Обработана" : app.status === "archived" ? "В архиве" : "Новая"}
                                        </p>
                                    </div>

                                    {activeTab === "applications" && (
                                        <div className="app-actions">
                                            {app.status !== "processed" && (
                                                <button className="process-btn" onClick={() => markAsProcessed(app.id)}>Обработать</button>
                                            )}
                                            <button className="archive-btn" onClick={() => moveToArchive(app.id)}>В архив</button>
                                        </div>
                                    )}
                                </div>
                            ))
                        }
                    </div>
                )}
            </div>
        </div>
    );
}

export default Admin;