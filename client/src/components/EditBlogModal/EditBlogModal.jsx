import { Container, Modal, Button, TextInput, Textarea } from "@mantine/core";
import { useForm } from "@mantine/form";
import React, { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "react-query";
import { toast } from "react-toastify";
import { updateBlog } from "../../utils/api";

const EditBlogModal = ({ opened, setOpened, initialData }) => {
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);

  const form = useForm({
    initialValues: {
      title: "",
      author: "",
      image: "",
      content: "",
    },
    validate: {
      title: (value) => (value.length < 3 ? "Title must have at least 3 letters" : null),
      content: (value) => (value.length < 10 ? "Content must have at least 10 letters" : null),
    },
  });

  useEffect(() => {
    if (initialData) {
      form.setValues({
        title: initialData.title || "",
        author: initialData.author || "",
        image: initialData.image || "",
        content: initialData.content || "",
      });
    }
  }, [initialData]);

  const { mutate, isLoading } = useMutation({
    mutationFn: (data) => updateBlog(initialData.id, data),
    onError: ({ response }) => toast.error(response?.data?.message || "Failed to update blog"),
    onSuccess: () => {
      toast.success("Blog updated successfully");
      setOpened(false);
      queryClient.invalidateQueries("allBlogs");
      // if there's a specific blog query, invalidate that too, although BlogDetail doesn't fetch via useQuery, it uses state passed down or fetches all blogs.
    }
  });

  const handleSubmit = (values) => {
    mutate(values);
  };

  return (
    <Modal
      opened={opened}
      onClose={() => setOpened(false)}
      closeOnClickOutside
      size={"60rem"}
      title="Edit Blog"
    >
      <Container w={"100%"}>
        <form onSubmit={form.onSubmit(handleSubmit)} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <TextInput
            withAsterisk
            label="Title"
            placeholder="Blog Title"
            {...form.getInputProps("title")}
          />
          <TextInput
            withAsterisk
            label="Author"
            placeholder="Author Name"
            {...form.getInputProps("author")}
          />
          <TextInput
            label="Image URL"
            placeholder="https://example.com/image.jpg"
            {...form.getInputProps("image")}
          />
          <Textarea
            withAsterisk
            label="Content"
            placeholder="Blog content in Markdown or HTML..."
            minRows={10}
            {...form.getInputProps("content")}
          />
          <Button type="submit" color="green" disabled={isLoading} style={{ marginTop: "1rem" }}>
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </Container>
    </Modal>
  );
};

export default EditBlogModal;
