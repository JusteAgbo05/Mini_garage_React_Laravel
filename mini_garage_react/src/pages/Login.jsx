import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Login() {
    const { handleLogin } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [erreur, setErreur] = useState("");
    const [chargement, setChargement] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErreur("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            setErreur("Veuillez remplir tous les champs.");
            return;
        }

        setChargement(true);
        try {
            await handleLogin(formData);
            navigate("/dashboard");
        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErreur("Identifiants incorrects. Veuillez reessayer.");
            } else {
                setErreur("Une erreur est survenue. Veuillez reessayer.");
            }
        } finally {
            setChargement(false);
        }
    };

    return (
        <div
            className="min-vh-100 d-flex align-items-center justify-content-center"
            style={{ backgroundColor: "#f8f9fa" }}
        >
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">
                        <div className="card shadow-sm border-0">
                            <div
                                className="card-header text-white text-center py-4"
                                style={{ backgroundColor: "#212529" }}
                            >
                                <h4 className="mb-1 fw-bold">Mini Garage</h4>
                                <p className="mb-0 small">
                                    Systeme de gestion du garage
                                </p>
                            </div>

                            <div className="card-body p-4">
                                <h5 className="mb-4 text-center fw-semibold">
                                    Connexion
                                </h5>

                                {erreur && (
                                    <div
                                        className="alert alert-danger py-2 small"
                                        role="alert"
                                    >
                                        {erreur}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} noValidate>
                                    <div className="mb-3">
                                        <label
                                            htmlFor="email"
                                            className="form-label fw-semibold"
                                        >
                                            Adresse email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            className="form-control"
                                            placeholder="admin@minigarage.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            autoComplete="email"
                                            disabled={chargement}
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label
                                            htmlFor="password"
                                            className="form-label fw-semibold"
                                        >
                                            Mot de passe
                                        </label>
                                        <input
                                            type="password"
                                            id="password"
                                            name="password"
                                            className="form-control"
                                            placeholder="Votre mot de passe"
                                            value={formData.password}
                                            onChange={handleChange}
                                            autoComplete="current-password"
                                            disabled={chargement}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn w-100 text-white fw-semibold"
                                        style={{ backgroundColor: "#212529" }}
                                        disabled={chargement}
                                    >
                                        {chargement
                                            ? "Connexion en cours..."
                                            : "Se connecter"}
                                    </button>
                                </form>
                            </div>

                            <div className="card-footer text-center text-muted small py-3">
                                Mini Garage -- Acces reserve aux administrateurs
                            </div>
                        </div>

                        <p className="text-center text-muted small mt-3">
                            Identifiants de test : admin@minigarage.com /
                            password123
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;