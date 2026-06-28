import React from "react";
import { useQuery, useMutation, useQueryClient } from "react-query";
import { Table, Button, Text, Group, ActionIcon, Loader } from "@mantine/core";
import { AiOutlineDelete } from "react-icons/ai";
import { getAllBookingsAdmin, deleteBookingAdmin } from "../../utils/api";
import { toast } from "react-toastify";
import dayjs from "dayjs";

const ManageBookings = () => {
  const queryClient = useQueryClient();

  const { data: bookings, isLoading, isError } = useQuery("adminBookings", getAllBookingsAdmin);

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteBookingAdmin(id),
    onSuccess: () => {
      toast.success("Booking deleted successfully");
      queryClient.invalidateQueries("adminBookings");
    },
    onError: () => {
      toast.error("Failed to delete booking");
    },
  });

  if (isLoading) return <Loader color="blue" />;
  if (isError) return <Text color="red">Error loading bookings</Text>;

  const rows = bookings?.map((booking) => (
    <tr key={booking.id}>
      <td>{booking.residency?.title || "Unknown Property"}</td>
      <td>{booking.name}</td>
      <td>{booking.email}</td>
      <td>{booking.phone || "N/A"}</td>
      <td>{booking.date}</td>
      <td>{dayjs(booking.createdAt).format("MMM DD, YYYY")}</td>
      <td>
        <ActionIcon color="red" onClick={() => deleteMutation.mutate(booking.id)} disabled={deleteMutation.isLoading}>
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
            <th>Property</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Visit Date</th>
            <th>Booked On</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows?.length > 0 ? rows : <tr><td colSpan={7}><Text align="center">No bookings found</Text></td></tr>}
        </tbody>
      </Table>
    </div>
  );
};

export default ManageBookings;
