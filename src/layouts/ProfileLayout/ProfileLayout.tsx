import { NavLink, Outlet } from "react-router-dom";
import { Col, Row, ListGroup} from "react-bootstrap";
const ProfileLayout = () => {
  return (
    <>
      <Row>
        <Col md={3}>
          <ListGroup>
            <ListGroup.Item as={NavLink} to={''}end>Account</ListGroup.Item>
            <ListGroup.Item as={NavLink} to={'orders'}end>Orders</ListGroup.Item>
          </ListGroup>
        </Col>
        <Col md={9}>
          <Outlet />
        </Col>
      </Row>
    </>
  );
};

export default ProfileLayout;
