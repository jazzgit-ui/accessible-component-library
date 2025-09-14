import { useState } from "react";
import { Form, Button, Container } from "react-bootstrap";

export default function MyForm() {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Submitted:\nName: ${form.name}\nEmail: ${form.email}`);
    setForm({ name: "", email: "" });
  };

  return (
    <Container className="mt-5" id="form">
      <h2>Contact Form</h2>
      <Form onSubmit={handleSubmit} className="mt-3">
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Button type="submit" variant="primary" aria-label="Submit the contact form">
          Submit
        </Button>
      </Form>
    </Container>
  );
}
