import React from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { Table, Text, ActionIcon, Loader } from "@mantine/core";
import { AiOutlineDelete } from "react-icons/ai";
import { getAllContactsAdmin, deleteContactAdmin } from "../../utils/api";
import { toast } from "react-toastify";
import dayjs from "dayjs";

const ManageContacts = () => {
  const queryClient = useQueryClient();

  const { data: contacts, isLoading, isError } = useQuery("adminContacts", getAllContactsAdmin);

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteContactAdmin(id),
    onSuccess: () => {
      toast.success("Message deleted");
      queryClient.invalidateQueries("adminContacts");
    },
    onError: () => {
      toast.error("Failed to delete message");
    },
  });

  if (isLoading) return <Loader color="blue" />;
  if (isError) return <Text color="red">Error loading messages</Text>;

  const rows = contacts?.map((contact) => (
    <tr key={contact.id}>
      <td>{contact.name}</td>
      <td>{contact.email}</td>
      <td style={{ maxWidth: "300px", wordWrap: "break-word", whiteSpace: "normal" }}>{contact.message}</td>
      <td>{dayjs(contact.createdAt).format("MMM DD, YYYY hh:mm A")}</td>
      <td>
        <ActionIcon color="red" onClick={() => deleteMutation.mutate(contact.id)} disabled={deleteMutation.isLoading}>
          <AiOutlineDelete size={20} />
        </ActionIcon>
      </td>
    </tr>
  ));

  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <Table striped highlightOnHover withBorder withColumnBorders>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Received On</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows?.length > 0 ? rows : <tr><td colSpan={5}><Text align="center">No messages found</Text></td></tr>}
        </tbody>
      </Table>
    </div>
  );
};

export default ManageContacts;
