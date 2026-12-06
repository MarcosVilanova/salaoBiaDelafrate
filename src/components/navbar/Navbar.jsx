// React Router
import {NavLink} from "react-router-dom";
// Bootstrap
import {Button, Container, Nav, Navbar} from "react-bootstrap";
// Estilos e imagem
import "./navbar.css";
import salonLogo from "../../assets/logos-icons/salon-logo.png";

function SiteNavbar() {
    return (
        <Navbar expand="md" className="fixed-top navbar-background">
            <Container>
                {/* Logo */}
                <Navbar.Brand as={NavLink} to="/">
                    <img
                        src={salonLogo}
                        alt="Logo"
                        className="ms-2 ms-md-0"
                        style={{height: "70px", width: "auto"}}
                    />
                </Navbar.Brand>

                {/* Botão do menu mobile */}
                <Navbar.Toggle
                    aria-controls="basic-navbar-nav"
                    className="navbar-toggle-button"
                />

                {/* Links da navbar */}
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link as={NavLink} to="/" end>
                            Inicio
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/produtos">
                            Produtos
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/contato">
                            Contato
                        </Nav.Link>

                        {/* Botão Agendar */}
                        <Button
                            href="https://wa.me/5517988245969?text=Ol%C3%A1%2C%20quero%20agendar%20um%20hor%C3%A1rio"
                            target="_blank"
                            className="ms-md-4 mt-2 mt-md-0 appointment-button"
                        >
                            Agendar
                        </Button>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default SiteNavbar;

