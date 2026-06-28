import React, { useState } from "react";
import { Modal, Button, TextInput } from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useMutation } from "react-query";
import { bookVisit } from "../../utils/api.js";
import { toast } from "react-toastify";
import dayjs from "dayjs";
import "./BookingModal.css";

const BookingModal = ({ opened, setOpened, propertyId }) => {
  const [value, setValue] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleBookingSuccess = () => {
    toast.success("You have booked your visit", {
      position: "bottom-right",
    });
  };

  const { mutate, isLoading } = useMutation({
    mutationFn: () => bookVisit(value, propertyId, name, email, phone),
    onSuccess: () => handleBookingSuccess(),
    onError: ({ response }) => toast.error(response?.data?.message || "Error booking visit"),
    onSettled: () => setOpened(false),
  });

  return (
    <Modal
      opened={opened}
      onClose={() => setOpened(false)}
      title={<span className="b-modal-title">Book Your Visit</span>}
      centered
      overlayProps={{
        color: "#111827",
        opacity: 0.55,
        blur: 3,
      }}
      radius="xl"
      padding="xl"
    >
      <div className="flexColCenter" style={{gap: "1.2rem"}}>
        <TextInput 
          placeholder="Your Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
          w="100%"
          className="b-modal-input"
        />
        <TextInput 
          placeholder="Your Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          w="100%"
          className="b-modal-input"
        />
        <TextInput 
          placeholder="Your Phone Number" 
          value={phone} 
          onChange={(e) => setPhone(e.target.value)} 
          required 
          w="100%"
          className="b-modal-input"
        />
        <DatePicker 
          value={value} 
          onChange={setValue} 
          minDate={new Date()} 
          styles={{
            day: { fontFamily: "'Inter', sans-serif" },
            weekday: { fontFamily: "'Inter', sans-serif" }
          }}
        />
        <button 
          className="b-modal-button"
          disabled={!value || !name || !email || !phone || isLoading} 
          onClick={() => mutate()}
          style={{ width: "100%" }}
        >
          {isLoading ? "Booking..." : "Confirm Booking"}
        </button>
      </div>
    </Modal>
  );
};

export default BookingModal;
