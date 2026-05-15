import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(UserContext);

    const validarLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            alert("Todos los campos son obligatorios.");
            return;
        }
        if (password.length < 6) {
            alert("El password debe tener al menos 6 caracteres.");
            return;
        }

        await login(email, password);
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={validarLogin}>
                <h2>Login</h2>
                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        className="form-control"
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                    />
                </div>
                <div className="form-group">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        className="form-control"
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                    />
                </div>
                <button type="submit" className="btn btn-primary">Ingresar</button>
            </form>
        </div>
    );
};

export default Login;