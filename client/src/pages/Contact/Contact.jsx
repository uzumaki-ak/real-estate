import React, { useState } from "react";
import { TextInput, Textarea, Button, Container, Title, Text, Paper } from "@mantine/core";
import { useMutation } from "react-query";
import { toast } from "react-toastify";
import { api } from "../../utils/api";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submitContact = async (data) => {
    const res = await api.post(`/user/contact`, data);
    return res.data;
  };

  const mutation = useMutation({
    mutationFn: submitContact,
    onSuccess: () => {
      toast.success("Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    },
    onError: () => toast.error("Failed to send message."),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && message) {
      mutation.mutate({ name, email, message });
    }
  };

  return (
    <div className="wrapper">
      <Container size={500} my={40}>
        <Title align="center" order={2} className="primaryText" mb="sm">
          Get in Touch
        </Title>
        <Text align="center" className="secondaryText" mb="xl">
          Have a question about a property? Leave us a message!
        </Text>

        <Paper withBorder shadow="md" p={30} radius="md">
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <TextInput
              label="Name"
              placeholder="Your name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <TextInput
              label="Email"
              placeholder="Your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Textarea
              label="Message"
              placeholder="What can we help you with?"
              required
              minRows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <Button type="submit" fullWidth mt="xl" loading={mutation.isLoading}>
              Send Message
            </Button>
          </form>
        </Paper>
      </Container>
    </div>
  );
};

export default Contact;
