import { Alert, Card, ListGroup } from "react-bootstrap";

export default function SubmissionSuccess({ data, onReset }) {
  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Alert variant="success" className="mb-3">
          <h4 className="mb-1">Thank you, {data.name}!</h4>
          <div>Your message has been sent.</div>
        </Alert>

        <h5 className="mb-2">Submitted Data</h5>
        <ListGroup className="mb-3">
          <ListGroup.Item>
            <strong>Name:</strong> {data.name}
          </ListGroup.Item>
          <ListGroup.Item>
            <strong>Email:</strong> {data.email}
          </ListGroup.Item>
          <ListGroup.Item>
            <strong>Message:</strong> {data.message}
          </ListGroup.Item>
        </ListGroup>

        <button className="btn btn-outline-primary" onClick={onReset}>
          Send another message
        </button>
      </Card.Body>
    </Card>
  );
}
