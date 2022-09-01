import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSignOutAlt } from "@fortawesome/free-solid-svg-icons";
import { faUserCircle } from "@fortawesome/free-regular-svg-icons";
import {
  Nav,
  Image,
  Navbar,
  Dropdown,
  Container,
} from "@themesberg/react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { resetUserSlice } from "../reducer/User.reducer";
import { useLogoutUserMutation } from "../services/UserApi";
import { Link } from "react-router-dom";
import { Routes } from "../routes";

// eslint-disable-next-line import/no-anonymous-default-export
export default (props) => {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [logout] = useLogoutUserMutation();
  return (
    <Navbar
      variant="dark"
      style={{ borderBottom: "1px solid #c8c8c8" }}
      expanded
      className="ps-0 pe-2 pb-0"
    >
      <Container fluid className="px-0">
        <div className="d-flex justify-content-end w-100 ml-auto">
          <Nav className="align-items-center">
            <Dropdown as={Nav.Item}>
              <Dropdown.Toggle as={Nav.Link} className="pt-1 px-0">
                <div className="media d-flex align-items-center">
                  <Image
                    src={`${process.env.REACT_APP_BACKEND}${user.user?.profile_picture}`}
                    className="user-avatar md-avatar rounded-circle"
                  />
                  <div className="media-body ms-2 text-dark align-items-center d-none d-lg-block">
                    <span className="mb-0 font-small fw-bold">
                      {user.user?.first_name} {user.user?.last_name}
                    </span>
                  </div>
                </div>
              </Dropdown.Toggle>
              <Dropdown.Menu className="user-dropdown dropdown-menu-right mt-2">
                <Dropdown.Item
                  className="fw-bold"
                  as={Link}
                  to={Routes.MyProfile.path}
                >
                  <FontAwesomeIcon icon={faUserCircle} className="me-2" /> My
                  Profile
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item
                  className="fw-bold"
                  onClick={async () => {
                    await logout();
                    dispatch(resetUserSlice());
                    window.location.reload();
                  }}
                >
                  <FontAwesomeIcon
                    icon={faSignOutAlt}
                    className="text-danger me-2"
                  />
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Nav>
        </div>
      </Container>
    </Navbar>
  );
};
