import { useState, useEffect } from "react";
import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";
import { getVehicules, getReparations, getTechniciens } from "../services/api";

function Dashboard() {
    const { user, handleLogout } = useAuth();
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        vehicules: 0,
        reparations: 0,
        techniciens: 0,
    });

    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState("");

    useEffect(() => {
        const chargerStats = async () => {
            try {
                const [v, r, t] = await Promise.all([
                    getVehicules(),
                    getReparations(),
                    getTechniciens(),
                ]);
                setStats({
                    vehicules: v.data.length,
                    reparations: r.data.length,
                    techniciens: t.data.length,
                });
            } catch {
                setErreur("Impossible de charger les donnees.");
            } finally {
                setChargement(false);
            }
        };

        chargerStats();
    }, []);

    const handleDeconnexion = async () => {
        await handleLogout();
        navigate("/login");
    };

    return (
        <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
            <nav
                className="navbar navbar-dark px-4"
                style={{ backgroundColor: "#212529" }}
            >
                <span className="navbar-brand fw-bold">Mini Garage</span>
                <div className="d-flex align-items-center gap-3">
                    <span className="text-white small">
                        Bonjour, {user?.name}
                    </span>
                    <button
                        className="btn btn-outline-light btn-sm"
                        onClick={handleDeconnexion}
                    >
                        Se deconnecter
                    </button>
                </div>
            </nav>

            <div className="container py-5">
                <h2 className="mb-1 fw-bold">Tableau de bord</h2>
                <p className="text-muted mb-4">
                    Vue generale du garage
                </p>

                {erreur && (
                    <div className="alert alert-danger">{erreur}</div>
                )}

                {chargement ? (
                    <div className="text-center py-5">
                        <div
                            className="spinner-border text-dark"
                            role="status"
                        >
                            <span className="visually-hidden">
                                Chargement...
                            </span>
                        </div>
                    </div>
                ) : (
                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="card border-0 shadow-sm h-100">
                                <div className="card-body text-center py-4">
                                    <div
                                        className="display-4 fw-bold mb-2"
                                        style={{ color: "#212529" }}
                                    >
                                        {stats.vehicules}
                                    </div>
                                    <p className="text-muted mb-0 fw-semibold">
                                        Vehicules
                                    </p>
                                </div>
                                <div
                                    className="card-footer text-center border-0"
                                    style={{ backgroundColor: "#212529" }}
                                >
                                    <span className="text-white small">
                                        Parc automobile
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card border-0 shadow-sm h-100">
                                <div className="card-body text-center py-4">
                                    <div
                                        className="display-4 fw-bold mb-2"
                                        style={{ color: "#212529" }}
                                    >
                                        {stats.reparations}
                                    </div>
                                    <p className="text-muted mb-0 fw-semibold">
                                        Reparations
                                    </p>
                                </div>
                                <div
                                    className="card-footer text-center border-0"
                                    style={{ backgroundColor: "#212529" }}
                                >
                                    <span className="text-white small">
                                        Interventions enregistrees
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card border-0 shadow-sm h-100">
                                <div className="card-body text-center py-4">
                                    <div
                                        className="display-4 fw-bold mb-2"
                                        style={{ color: "#212529" }}
                                    >
                                        {stats.techniciens}
                                    </div>
                                    <p className="text-muted mb-0 fw-semibold">
                                        Techniciens
                                    </p>
                                </div>
                                <div
                                    className="card-footer text-center border-0"
                                    style={{ backgroundColor: "#212529" }}
                                >
                                    <span className="text-white small">
                                        Equipe technique
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="card border-0 shadow-sm mt-4">
                    <div className="card-header fw-semibold"
                         style={{ backgroundColor: "#212529", color: "#fff" }}>
                        Informations de session
                    </div>
                    <div className="card-body">
                        <table className="table table-borderless mb-0">
                            <tbody>
                                <tr>
                                    <th className="text-muted" style={{ width: "30%" }}>
                                        Utilisateur
                                    </th>
                                    <td>{user?.name}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted">Email</th>
                                    <td>{user?.email}</td>
                                </tr>
                                <tr>
                                    <th className="text-muted">Statut</th>
                                    <td>
                                        <span className="badge bg-success">
                                            Connecte
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;