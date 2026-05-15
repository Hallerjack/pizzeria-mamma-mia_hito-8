import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";

const Profile = () => {
    const { getProfile, logout } = useContext(UserContext);
    const [userEmail, setUserEmail] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            const data = await getProfile();
            if (data && data.email) {
                setUserEmail(data.email);
            }
        };
        fetchProfile();
    }, []);

    return (
        <div className="profile-container">
            <h2>Perfil de Usuario</h2>
            <p>Email: {userEmail}</p>
            <button className="logout-btn" onClick={logout}>Cerrar sesión</button>
        </div>
    );
};

export default Profile;