import { Container, Row, Col, Form, Button } from "react-bootstrap";
import Logo from "../assets/netflix_logo.png";
import Profilo from "../assets/avatar.png";

const AccountPage = () => {
  return (
    <div className="bg-dark text-white min-vh-100">
      <Container fluid className="px-4 py-3">
        <img src={Logo} alt="Netflix" height="50" />
      </Container>

      <Container className="mt-5">
        <Row className="justify-content-center">
          <Col xs={12} md={8}>
            <h1 className="mb-4">Edit Profile</h1>
            <hr className="border-secondary" />

            <Row className="g-4 align-items-start">
              <Col xs={12} md={3}>
                <img src={Profilo} alt="avatar" className="img-fluid rounded" />
              </Col>

              <Col xs={12} md={9}>
                <Form.Control type="text" defaultValue="Strive Student" className="bg-secondary border-0 text-white mb-3" />

                <Form.Label>Language:</Form.Label>
                <Form.Select className="w-50 mb-4">
                  <option>English</option>
                  <option>Italian</option>
                </Form.Select>

                <hr className="border-secondary" />

                <p className="fw-bold mb-1">Maturity Settings:</p>
                <Button variant="secondary" size="sm" className="mb-2">
                  ALL MATURITY RATINGS
                </Button>

                <p className="small text-secondary">Show titles of all maturity ratings for this profile.</p>

                <Button variant="outline-secondary" size="sm" className="mb-3">
                  EDIT
                </Button>

                <hr className="border-secondary" />

                <p className="fw-bold">Autoplay controls</p>

                <Form.Check type="checkbox" label="Autoplay next episode in a series on all devices." defaultChecked className="mb-2" />

                <Form.Check type="checkbox" label="Autoplay previews while browsing on all devices." defaultChecked />
              </Col>
            </Row>

            <hr className="border-secondary" />

            <div className="d-flex flex-wrap gap-3">
              <Button variant="light" className="fw-bold px-4">
                SAVE
              </Button>
              <Button variant="outline-secondary" className="px-4">
                CANCEL
              </Button>
              <Button variant="outline-secondary" className="px-4">
                DELETE PROFILE
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AccountPage;
