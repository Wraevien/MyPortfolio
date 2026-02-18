import { useState } from "react";
import { Card, Form, Button, Row, Col, Container } from "react-bootstrap";
import SubmissionSuccess from "./SubmissionSuccess";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  }

  function resetForm() {
    setFormData({ name: "", email: "", message: "" });
    setSubmitted(false);
  }

  if (submitted) {
    return <SubmissionSuccess data={formData} onReset={resetForm} />;
  }

  return (
    <Container>
      <Row className="justify-content-center">
        <Col lg={8}>
          <Card className="shadow-lg border-0 rounded-4">
            <Card.Body className="p-4">
              <h1 className="mb-4 fw-bold text-center">Contact Me</h1>

              <Form onSubmit={handleSubmit}>
                <Row className="g-3">

                  <Col md={6}>
                    <Form.Group controlId="name">
                      <Form.Label className="fw-semibold">Name</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="email">
                      <Form.Label className="fw-semibold">Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12}>
                    <Form.Group controlId="message">
                      <Form.Label className="fw-semibold">Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        name="message"
                        placeholder="Write your message..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12} className="text-end">
                    <Button
                      type="submit"
                      variant="primary"
                      className="px-4 py-2 rounded-pill"
                    >
                      Send Message
                    </Button>
                  </Col>

                </Row>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
