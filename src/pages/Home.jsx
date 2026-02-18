import { Row, Col, Button, Card, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";


export default function Home() {
  return (
    <>
      <Card className="hero shadow-sm p-4 mb-4">
        <Row className="align-items-center g-4">
          <Col md={8}>
            <h1 className="page-title mb-2">Hi, I’m Alyssa Grace R. Brillante 👋</h1>
            <p className="subtitle mb-3">
              I’m a student/developer who builds clean, responsive web apps using
              React. My goal is to become a professional front-end developer.
            </p>

            <div className="d-flex gap-2 flex-wrap mb-3">
              <Badge bg="light" text="dark">React</Badge>
              <Badge bg="light" text="dark">JavaScript</Badge>
              <Badge bg="light" text="dark">Bootstrap</Badge>
              <Badge bg="light" text="dark">Git</Badge>
            </div>

            <div className="d-flex gap-2 flex-wrap">
              <Button as={Link} to="/contact" variant="light" className="fw-semibold">
                Contact Me
              </Button>
              <Button as={Link} to="/about" variant="outline-light" className="fw-semibold">
                About Me
              </Button>
            </div>
          </Col>

          <Col md={4} className="text-center">
            <div className="mt-3">
              <div className="fw-bold">Your Name</div>
              <div className="subtitle">Front-end / Student</div>
            </div>
          </Col>
        </Row>
      </Card>

      <Row className="g-3">
        <Col md={4}>
          <Card className="section-card shadow-sm h-100">
            <Card.Body>
              <h5 className="fw-bold">What I do</h5>
              <p className="text-muted mb-0">
                Build responsive pages, forms, and clean layouts using React and Bootstrap.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="section-card shadow-sm h-100">
            <Card.Body>
              <h5 className="fw-bold">Projects</h5>
              <p className="text-muted mb-0">
                Portfolio, CRUD apps, and school capstone prototypes.
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="section-card shadow-sm h-100">
            <Card.Body>
              <h5 className="fw-bold">Focus</h5>
              <p className="text-muted mb-0">
                Improving UI/UX, React skills, and building job-ready apps.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}
