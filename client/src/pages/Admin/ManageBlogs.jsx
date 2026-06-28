import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { Table, Button, Text, ActionIcon, Loader, Modal, TextInput, Group } from "@mantine/core";
import { AiOutlineDelete, AiOutlinePlus, AiOutlineEdit } from "react-icons/ai";
import { getAllBlogs, createBlog, deleteBlogAdmin } from "../../utils/api";
import { toast } from "react-toastify";
import EditBlogModal from "../../components/EditBlogModal/EditBlogModal";
import dayjs from "dayjs";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const ManageBlogs = () => {
  const queryClient = useQueryClient();
  const [opened, setOpened] = useState(false);
  const [editModalOpened, setEditModalOpened] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("Admin");

  const { data: blogs, isLoading, isError } = useQuery("adminBlogs", getAllBlogs);

  const createMutation = useMutation({
    mutationFn: (data) => createBlog(data),
    onSuccess: () => {
      toast.success("Blog post created");
      queryClient.invalidateQueries("adminBlogs");
      setOpened(false);
      setTitle("");
      setContent("");
    },
    onError: () => toast.error("Failed to create blog post"),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteBlogAdmin(id),
    onSuccess: () => {
      toast.success("Blog post deleted");
      queryClient.invalidateQueries("adminBlogs");
    },
    onError: () => toast.error("Failed to delete blog post"),
  });

  if (isLoading) return <Loader color="blue" />;
  if (isError) return <Text color="red">Error loading blogs</Text>;

  const rows = blogs?.map((blog) => (
    <tr key={blog.id}>
      <td>{blog.title}</td>
      <td>{blog.author}</td>
      <td>{dayjs(blog.createdAt).format("MMM DD, YYYY")}</td>
      <td>
        <Group spacing="xs">
          <ActionIcon color="blue" onClick={() => { setEditingBlog(blog); setEditModalOpened(true); }}>
            <AiOutlineEdit size={20} />
          </ActionIcon>
          <ActionIcon color="red" onClick={() => deleteMutation.mutate(blog.id)} disabled={deleteMutation.isLoading}>
            <AiOutlineDelete size={20} />
          </ActionIcon>
        </Group>
      </td>
    </tr>
  ));

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['link', 'image'],
      ['clean']
    ],
  };

  return (
    <div style={{ width: "100%" }}>
      <Button leftIcon={<AiOutlinePlus />} color="blue" mb="md" onClick={() => setOpened(true)}>
        Add New Blog Post
      </Button>

      <Modal opened={opened} onClose={() => setOpened(false)} title="Create Blog Post" centered size="xl">
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <TextInput label="Title" required value={title} onChange={(e) => setTitle(e.target.value)} />
          <TextInput label="Author" required value={author} onChange={(e) => setAuthor(e.target.value)} />
          <div>
            <Text size="sm" weight={500} mb={4}>Content *</Text>
            <ReactQuill theme="snow" value={content} onChange={setContent} modules={modules} style={{ height: "300px", marginBottom: "40px" }} />
          </div>
          <Button onClick={() => createMutation.mutate({ title, content, author, image: "" })} disabled={!title || !content || createMutation.isLoading}>
            Publish
          </Button>
        </div>
      </Modal>

      <EditBlogModal opened={editModalOpened} setOpened={setEditModalOpened} initialData={editingBlog} />

      <div style={{ overflowX: "auto" }}>
        <Table striped highlightOnHover withBorder withColumnBorders>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Published On</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows?.length > 0 ? rows : <tr><td colSpan={4}><Text align="center">No blog posts found</Text></td></tr>}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default ManageBlogs;
