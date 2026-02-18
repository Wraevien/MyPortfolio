import { Row, Col, Card } from "react-bootstrap";
import { FaReact, FaJsSquare, FaHtml5, FaCss3Alt, FaGitAlt } from "react-icons/fa";

export default function Skills() {
  const skills = [
    { name: "React", icon: <FaReact size={22} />, note: "Components, routing, state" },
    { name: "JavaScript", icon: <FaJsSquare size={22} />, note: "Basics to intermediate" },
    { name: "HTML", icon: <FaHtml5 size={22} />, note: "Semantic structure" },
    { name: "CSS", icon: <FaCss3Alt size={22} />, note: "Responsive layouts" },
    { name: "Git/GitHub", icon: <FaGitAlt size={22} />, note: "Version control" },
  ];

  return (
    <>
      <h1 className="page-title mb-3">My Skills</h1>

      <Row className="g-3">
        {skills.map((s) => (
          <Col md={6} key={s.name}>
            <Card className="section-card shadow-sm h-100">
              <Card.Body className="d-flex gap-3 align-items-start p-4">
                <div className="skill-icon text-primary">{s.icon}</div>
                <div>
                  <h5 className="fw-bold mb-1">{s.name}</h5>
                  <div className="text-muted">{s.note}</div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}
