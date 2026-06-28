import React, { useContext, useState } from "react";
import { useMutation, useQuery } from "react-query";
import { useLocation } from "react-router-dom";
import { getProperty, removeBooking } from "../../utils/api";
import { PuffLoader } from "react-spinners";
import { AiFillHeart } from "react-icons/ai";
import "./Property.css";
import { FaShower } from "react-icons/fa";
import { AiTwotoneCar } from "react-icons/ai";
import { MdLocationPin, MdMeetingRoom } from "react-icons/md";
import Map from "../../components/Map/Map";
import BookingModal from "../../components/BookingModal/BookingModal";
import UserDetailContext from "../../context/UserDetailContext.js";
import { Button, Modal } from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import { toast } from "react-toastify";
import Heart from "../../components/Heart/Heart";
import { useAuth0 } from "@auth0/auth0-react";

const Property = () => {
  const { user } = useAuth0();
  const { pathname } = useLocation();
  const id = pathname.split("/").slice(-1)[0];
  const { data, isLoading, isError } = useQuery(["resd", id], () =>
    getProperty(id)
  );

  const [modalOpened, setModalOpened] = useState(false);
  const [lightboxOpened, setLightboxOpened] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const {
    userDetails: { bookings },
    setUserDetails,
  } = useContext(UserDetailContext);

  const { mutate: cancelBooking, isLoading: cancelling } = useMutation({
    mutationFn: () => removeBooking(id, "temp@email.com"),
    onSuccess: () => {
      setUserDetails((prev) => ({
        ...prev,
        bookings: prev.bookings.filter((booking) => booking?.id !== id),
      }));
      toast.success("Booking cancelled", { position: "bottom-right" });
    },
  });

  if (isLoading) {
    return (
      <div className="wrapper">
        <div className="flexCenter paddings">
          <PuffLoader />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="wrapper">
        <div className="flexCenter paddings">
          <span>Error while fetching the property details</span>
        </div>
      </div>
    );
  }

  const imagesToDisplay = data?.images?.length > 0 ? data.images : (data?.image ? [data.image] : []);

  return (
    <div className="wrapper">
      <div className="flexColStart paddings innerWidth property-container">
        {/* like button */}
        <div className="like">
          <Heart id={id}/>
        </div>

        {/* image carousel */}
        <div style={{ width: "100%", height: "60vh", marginBottom: "2rem", overflow: "hidden", borderRadius: "20px", background: "#f5f5f5", position: "relative" }}>
          <Carousel
            withIndicators
            height="100%"
            slideSize="100%"
            loop
            align="start"
            styles={{
              viewport: { height: "100%" },
              container: { height: "100%" },
              control: {
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                color: '#1f3e72',
                border: 'none',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                width: '40px',
                height: '40px',
              },
            }}
          >
            {imagesToDisplay.map((img, i) => (
              <Carousel.Slide key={i} style={{ height: "100%", display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img 
                  src={img} 
                  alt={`property-${i}`} 
                  style={{ width: "100%", height: "100%", objectFit: "contain", cursor: "pointer", background: "#e0e0e0" }} 
                  onClick={() => {
                    setLightboxIndex(i);
                    setLightboxOpened(true);
                  }}
                />
              </Carousel.Slide>
            ))}
          </Carousel>
        </div>

        {/* Lightbox Modal */}
        <Modal
          opened={lightboxOpened}
          onClose={() => setLightboxOpened(false)}
          size="100%"
          padding={0}
          withCloseButton={true}
          styles={{
            header: { position: 'absolute', top: 0, right: 0, zIndex: 1000, background: 'transparent' },
            close: { color: 'white', backgroundColor: 'rgba(0,0,0,0.5)', '&:hover': { backgroundColor: 'rgba(0,0,0,0.8)' } },
            body: { height: '100vh', background: 'rgba(0, 0, 0, 0.9)' },
            inner: { padding: 0 }
          }}
        >
          <div style={{ width: '100%', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Carousel
              withIndicators
              height="90vh"
              slideSize="100%"
              loop
              align="center"
              initialSlide={lightboxIndex}
              styles={{
                root: { width: '100%' },
                viewport: { height: "100%" },
                container: { height: "100%" },
                control: {
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  border: 'none',
                  width: '50px',
                  height: '50px',
                  '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.4)' }
                },
              }}
            >
              {imagesToDisplay.map((img, i) => (
                <Carousel.Slide key={i} style={{ height: "100%", display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={img} alt={`property-fullscreen-${i}`} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                </Carousel.Slide>
              ))}
            </Carousel>
          </div>
        </Modal>

        <div className="flexCenter property-details">
          {/* left */}
          <div className="flexColStart left">
            {/* head */}
            <div className="flexStart head">
              <span className="p-detail-title">{data?.title}</span>
              <span className="p-detail-price">
                ₹ {data?.price}
              </span>
            </div>

            {/* facilities */}
            <div className="flexStart facilities">
              <div className="flexStart facility">
                <div className="facility-icon"><FaShower size={20} /></div>
                <span>{data?.facilities?.bathrooms} Bathrooms</span>
              </div>
              <div className="flexStart facility">
                <div className="facility-icon"><AiTwotoneCar size={20} /></div>
                <span>{data?.facilities?.parkings} Parking</span>
              </div>
              <div className="flexStart facility">
                <div className="facility-icon"><MdMeetingRoom size={20} /></div>
                <span>{data?.facilities?.bedrooms} Room/s</span>
              </div>
            </div>

            {/* description */}
            <span className="p-detail-description">
              {data?.description}
            </span>

            {/* address */}
            <div className="flexStart address-container">
              <MdLocationPin size={24} className="address-icon" />
              <span className="address-text">
                {data?.address} {data?.city} {data?.country}
              </span>
            </div>

            {/* booking button */}
            {bookings?.map((booking) => booking.id).includes(id) ? (
              <>
                <button
                  className="cancel-btn"
                  onClick={() => cancelBooking()}
                  disabled={cancelling}
                >
                  Cancel booking
                </button>
                <span>
                  Your visit already booked for date{" "}
                  {bookings?.filter((booking) => booking?.id === id)[0].date}
                </span>
              </>
            ) : (
              <button
                className="button"
                onClick={() => setModalOpened(true)}
              >
                Book your visit
              </button>
            )}

            <BookingModal
              opened={modalOpened}
              setOpened={setModalOpened}
              propertyId={id}
            />
          </div>

          {/* right side */}
          <div className="map">
            <Map
              address={data?.address}
              city={data?.city}
              country={data?.country}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Property;
