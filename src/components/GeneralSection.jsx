import { Container, Dropdown, Button } from "react-bootstrap";

const GeneralSection = () => {
  return (
    <section className="container-fluid px-4 mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3">
          <h1 className="h3 mb-0 text-white">TV Shows</h1>

          <Dropdown>
            <Dropdown.Toggle size="sm" variant="outline-light">
              Genres
            </Dropdown.Toggle>

            <Dropdown.Menu variant="dark">
              <Dropdown.Item>Action</Dropdown.Item>
              <Dropdown.Item>Comedy</Dropdown.Item>
              <Dropdown.Item>Drama</Dropdown.Item>
              <Dropdown.Item>Thriller</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>

        <div className="d-flex gap-2">
          <Button size="sm" variant="outline-light">
            <i className="bi bi-list"></i>
          </Button>
          <Button size="sm" variant="outline-light">
            <i className="bi bi-grid-fill"></i>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GeneralSection;
