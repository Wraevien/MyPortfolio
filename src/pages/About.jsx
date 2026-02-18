import { Card, Row, Col, ListGroup, Badge } from "react-bootstrap";
import profilePic from "../assets/profile.jpg";

export default function About() {
  return (
    <Row className="g-3">
      <Col md={8}>
        <Card className="section-card shadow-sm">
          <Card.Body className="p-4">
            <h1 className="page-title mb-2">About Me</h1>
            <p className="text-muted mb-3">
              I’m <strong>Your Name</strong>, currently studying <strong>Your Course</strong>.
              I enjoy <strong>(your hobby)</strong> and I like creating simple, clean web apps.
              I’m improving my skills in React, UI design, and building user-friendly interfaces.
            </p>

            <div className="d-flex gap-2 flex-wrap">
              <Badge bg="primary">React</Badge>
              <Badge bg="success">Teamwork</Badge>
              <Badge bg="warning" text="dark">UI/UX</Badge>
              <Badge bg="dark">Problem Solving</Badge>
            </div>
          </Card.Body>
        </Card>
      </Col>

      <Col md={4}>
        <Card className="section-card shadow-sm h-100">
          <Card.Body className="p-3">
            <img src={profilePic} alt="Profile" className="avatar-lg w-100 mb-3" />
            <h5 className="fw-bold mb-2">Highlights</h5>
            <ListGroup variant="flush">
              <ListGroup.Item>🎓 Student Developer</ListGroup.Item>
              <ListGroup.Item>⚡ Learning React</ListGroup.Item>
              <ListGroup.Item>🎨 Interested in UI/UX</ListGroup.Item>
              <ListGroup.Item>📌 Goal: Front-end Career</ListGroup.Item>
            </ListGroup>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}
