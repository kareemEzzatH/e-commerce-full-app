import { useAppDispatch, useAppSelector } from "@store/hooks";
import { setLogOut } from "@store/Auth/authSlice";
import { Badge, Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { NavLink } from "react-router-dom";

import styles from "./style.module.css";

import HeaderLeftBar from "./HeaderLeftBar/HeaderLeftBar";
import { useEffect } from "react";
import { actGetWishList } from "@store/WishList/wishListSlice";

const Header = () => {
  const dispatch = useAppDispatch();
  const { accessToken, user } = useAppSelector((state) => state.auth);
  useEffect(() => {
    if (accessToken && user) {
      dispatch(actGetWishList("productsId"));
    }
  }, [accessToken, user, dispatch]);

  return (
    <header>
      <div className={styles.headerContainer}>
        <h1>
          <span>our</span>
          <Badge>ecom</Badge>
        </h1>
        <div className={styles.headerIconContainer}>
          <HeaderLeftBar />
        </div>
      </div>
      <Navbar
        expand="lg"
        className="bg-body-tertiary"
        bg="dark"
        data-bs-theme="dark"
      >
        <Container>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={NavLink} to="">
                Home
              </Nav.Link>
              <Nav.Link as={NavLink} to="/categories">
                Category
              </Nav.Link>
              <Nav.Link as={NavLink} to="/about-us">
                About
              </Nav.Link>
            </Nav>
            <Nav>
              {!accessToken ? (
                <>
                  <Nav.Link as={NavLink} to="/login">
                    Login
                  </Nav.Link>
                  <Nav.Link as={NavLink} to="/register">
                    Register
                  </Nav.Link>
                </>
              ) : (
                <>
                  <NavDropdown title={`welcome ${user?.firstName}  ${user?.lastName}`} id="basic-nav-dropdown">
                    <NavDropdown.Item as={NavLink} to="profile" end>Profile</NavDropdown.Item>

                    <NavDropdown.Item as={NavLink} to={'profile/orders'} end>Orders</NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item
                      as={NavLink}
                      to="/"
                      onClick={() => dispatch(setLogOut())}
                    >
                      Logout
                    </NavDropdown.Item>
                  </NavDropdown>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
