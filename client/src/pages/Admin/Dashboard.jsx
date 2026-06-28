import React, { useState, useEffect } from "react";
import AdminLogin from "./AdminLogin";
import { supabase } from "../../utils/supabase";
import { AppShell, Navbar, Header, Title, Button, NavLink, Box, ScrollArea, Text, Group } from "@mantine/core";
import { toast } from "react-toastify";
import { AiOutlineHome, AiOutlineBook, AiOutlineMessage, AiOutlineFileText, AiOutlineLogout } from "react-icons/ai";
import ManageProperties from "./ManageProperties";
import ManageBookings from "./ManageBookings";
import ManageContacts from "./ManageContacts";
import ManageBlogs from "./ManageBlogs";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [session, setSession] = useState(null);
  const [activeTab, setActiveTab] = useState("properties");
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
  };

  if (!session) {
    return <AdminLogin setSession={setSession} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case "properties": return <ManageProperties />;
      case "bookings": return <ManageBookings />;
      case "contacts": return <ManageContacts />;
      case "blog": return <ManageBlogs />;
      default: return <ManageProperties />;
    }
  };

  return (
    <AppShell
      padding="md"
      navbar={
        <Navbar width={{ base: 250 }} p="xs">
          <Navbar.Section grow component={ScrollArea} mx="-xs" px="xs">
            <Box py="md">
              <NavLink
                label="Manage Properties"
                icon={<AiOutlineHome size="1rem" stroke={1.5} />}
                active={activeTab === "properties"}
                onClick={() => setActiveTab("properties")}
                variant="filled"
              />
              <NavLink
                label="Manage Bookings"
                icon={<AiOutlineBook size="1rem" stroke={1.5} />}
                active={activeTab === "bookings"}
                onClick={() => setActiveTab("bookings")}
                variant="filled"
              />
              <NavLink
                label="Contact Messages"
                icon={<AiOutlineMessage size="1rem" stroke={1.5} />}
                active={activeTab === "contacts"}
                onClick={() => setActiveTab("contacts")}
                variant="filled"
              />
              <NavLink
                label="Manage Blog"
                icon={<AiOutlineFileText size="1rem" stroke={1.5} />}
                active={activeTab === "blog"}
                onClick={() => setActiveTab("blog")}
                variant="filled"
              />
            </Box>
          </Navbar.Section>
          <Navbar.Section>
            <NavLink
              label="Back to Website"
              icon={<AiOutlineHome size="1rem" stroke={1.5} />}
              onClick={() => navigate("/")}
            />
            <NavLink
              label="Logout"
              icon={<AiOutlineLogout size="1rem" stroke={1.5} />}
              onClick={handleLogout}
              color="red"
            />
          </Navbar.Section>
        </Navbar>
      }
      header={
        <Header height={60} p="xs">
          <Group position="apart" sx={{ height: '100%' }}>
            <Title order={3} style={{ color: 'var(--blue)' }}>Homyz Admin</Title>
            <Text size="sm">Logged in as {session.user.email}</Text>
          </Group>
        </Header>
      }
      styles={(theme) => ({
        main: { backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[8] : theme.colors.gray[0] },
      })}
    >
      <Box p="md" style={{ background: 'white', borderRadius: '8px', minHeight: 'calc(100vh - 100px)' }}>
        {renderContent()}
      </Box>
    </AppShell>
  );
};

export default Dashboard;
