import { Container, Row, Col, Button } from "react-bootstrap";

const MyFooter = () => {
  return (
    <footer className="container-fluid text-secondary mt-5 pt-5 pb-4">
      <Container className="px-4 mb-4">
        <Row>
          <Col className="d-flex gap-3 fs-5">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-instagram"></i>
            <i className="bi bi-twitter"></i>
            <i className="bi bi-youtube"></i>
          </Col>
        </Row>
      </Container>

      <Container className="px-4">
        <Row className="row-cols-2 row-cols-md-4 g-3">
          <Col>
            <ul className="list-unstyled">
              <li>Audio and Subtitles</li>
              <li>Media Center</li>
              <li>Privacy</li>
              <li>Contact Us</li>
            </ul>
          </Col>

          <Col>
            <ul className="list-unstyled">
              <li>Audio Description</li>
              <li>Investor Relations</li>
              <li>Legal Notices</li>
            </ul>
          </Col>

          <Col>
            <ul className="list-unstyled">
              <li>Help Center</li>
              <li>Jobs</li>
              <li>Cookie Preferences</li>
            </ul>
          </Col>

          <Col>
            <ul className="list-unstyled">
              <li>Gift Cards</li>
              <li>Terms of Use</li>
              <li>Corporate Information</li>
            </ul>
          </Col>
        </Row>
      </Container>

      <Container className="px-4 mt-4">
        <Button variant="outline-secondary" size="sm">
          Service Code
        </Button>
      </Container>

      <Container className="px-4 mt-3">
        <small>© 1997–2019 Netflix, Inc.</small>
      </Container>
    </footer>
  );
};

export default MyFooter;
