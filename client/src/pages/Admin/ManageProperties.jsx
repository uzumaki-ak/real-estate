import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { Table, Button, Text, ActionIcon, Loader, Group } from "@mantine/core";
import { AiOutlineDelete, AiOutlinePlus, AiOutlineEdit } from "react-icons/ai";
import { getAllProperties, deleteResidencyAdmin } from "../../utils/api";
import { toast } from "react-toastify";
import AddPropertyModal from "../../components/AddPropertyModal/AddPropertyModal";
import EditPropertyModal from "../../components/EditPropertyModal/EditPropertyModal";
import dayjs from "dayjs";

const ManageProperties = () => {
  const queryClient = useQueryClient();
  const [modalOpened, setModalOpened] = useState(false);
  const [editModalOpened, setEditModalOpened] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);

  const { data: properties, isLoading, isError } = useQuery("allProperties", getAllProperties);

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteResidencyAdmin(id),
    onSuccess: () => {
      toast.success("Property deleted successfully");
      queryClient.invalidateQueries("allProperties");
    },
    onError: () => {
      toast.error("Failed to delete property");
    },
  });

  if (isLoading) return <Loader color="blue" />;
  if (isError) return <Text color="red">Error loading properties</Text>;

  const rows = properties?.map((property) => (
    <tr key={property.id}>
      <td>
        <img src={property.images?.[0] || property.image || ""} alt={property.title} style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "8px" }} />
      </td>
      <td>{property.title}</td>
      <td>${property.price}</td>
      <td>{property.city}, {property.country}</td>
      <td>{dayjs(property.createdAt).format("MMM DD, YYYY")}</td>
      <td>
        <Group spacing="xs">
          <ActionIcon color="blue" onClick={() => { setEditingProperty(property); setEditModalOpened(true); }}>
            <AiOutlineEdit size={20} />
          </ActionIcon>
          <ActionIcon color="red" onClick={() => deleteMutation.mutate(property.id)} disabled={deleteMutation.isLoading}>
            <AiOutlineDelete size={20} />
          </ActionIcon>
        </Group>
      </td>
    </tr>
  ));

  return (
    <div style={{ width: "100%" }}>
      <Button leftIcon={<AiOutlinePlus />} color="blue" mb="md" onClick={() => setModalOpened(true)}>
        Add New Property
      </Button>

      <AddPropertyModal opened={modalOpened} setOpened={setModalOpened} />
      <EditPropertyModal opened={editModalOpened} setOpened={setEditModalOpened} initialData={editingProperty} />

      <div style={{ overflowX: "auto" }}>
        <Table striped highlightOnHover withBorder withColumnBorders>
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Location</th>
              <th>Added On</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rows?.length > 0 ? rows : <tr><td colSpan={6}><Text align="center">No properties found</Text></td></tr>}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default ManageProperties;
