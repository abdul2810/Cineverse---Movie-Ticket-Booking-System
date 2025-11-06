import React from "react";
import { Modal, Nav } from "react-bootstrap";
import Login from "./Login";
import Register from "./Register";
import UserLogin from "./UserLogin";
import UserRegister from "./UserRegistration";

const AuthModal = ({ show, onHide, tab, setTab, handleLogin }) => {
  // ✅ Detect if it's a user flow
  const isUserFlow = tab.startsWith("user-");

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <Nav variant="tabs" activeKey={tab}>
            {/* ✅ Admin Tabs */}
            {!isUserFlow && (
              <>
                <Nav.Item>
                  <Nav.Link
                    eventKey="login"
                    active={tab === "login"}
                    onClick={() => setTab("login")}
                  >
                    Admin Login
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link
                    eventKey="register"
                    active={tab === "register"}
                    onClick={() => setTab("register")}
                  >
                    Admin Register
                  </Nav.Link>
                </Nav.Item>
              </>
            )}

            {/* ✅ User Tabs */}
            {isUserFlow && (
              <>
                <Nav.Item>
                  <Nav.Link
                    eventKey="user-login"
                    active={tab === "user-login"}
                    onClick={() => setTab("user-login")}
                  >
                    User Login
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link
                    eventKey="user-register"
                    active={tab === "user-register"}
                    onClick={() => setTab("user-register")}
                  >
                    User Register
                  </Nav.Link>
                </Nav.Item>
              </>
            )}
          </Nav>
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/* ✅ Admin Auth */}
        {tab === "login" && (
          <Login
            onSuccess={handleLogin}
            switchToRegister={() => setTab("register")}
          />
        )}
        {tab === "register" && (
          <Register
            onSuccess={handleLogin}
            switchToLogin={() => setTab("login")}
          />
        )}

        {/* ✅ User Auth */}
        {tab === "user-login" && (
          <UserLogin
            onSuccess={handleLogin}
            switchToRegister={() => setTab("user-register")}
          />
        )}
        {tab === "user-register" && (
          <UserRegister
            onSuccess={handleLogin}
            switchToLogin={() => setTab("user-login")}
          />
        )}
      </Modal.Body>
    </Modal>
  );
};

export default AuthModal;
