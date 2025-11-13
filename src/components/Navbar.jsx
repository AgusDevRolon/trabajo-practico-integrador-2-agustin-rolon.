import Link from "react-router";

export const Navbar = ({isAuth, onLogout}) => {
    const logoutClick = async () => {
        try{
            await fetch ("http://localhost:5173/api/logout", {
                method: "POST",
                credentials: "include",
            });
        } catch (error) {
            console.error("Error al cerrar sesión desde el backend: ", error);
        } finally {
            onLogout();
        }
        
    };
    return(
        <nav>
            <div>
                <h1><span>AgusAkira</span></h1>
            </div>
            <div>
                {isAuth === "authenticated" ? (
                    <>
                    <Link to="/home">Inicio</Link>          
                    <Link to="/task">Tareas</Link>
                    <Link to="/profile">Mi Perfil</Link>
                    <button onClick={logoutClick}>Cerrar Sesión</button>
                    </>
                ) : (
                    <>
                    <Link to="/login">Iniciar Sesión</Link>
                    <Link to="/register">Registrarse</Link>
                    </>
                )}
            </div>
        </nav>
    );
};