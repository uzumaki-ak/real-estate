import React, { useState } from "react";
import { useQuery } from "react-query";
import { getAllBlogs } from "../../utils/api";
import { PuffLoader } from "react-spinners";
import { Card, Image, Text, Button, Group, Grid } from "@mantine/core";
import { Pagination } from "@mantine/core";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

const Blog = () => {
  const navigate = useNavigate();
  const { data: blogs, isLoading, isError } = useQuery("blogs", getAllBlogs);
  const [activePage, setPage] = useState(1);
  const itemsPerPage = 6;

  if (isLoading) {
    return (
      <div className="wrapper flexCenter" style={{ height: "60vh" }}>
        <PuffLoader height="80" width="80" radius={1} color="#4066ff" aria-label="puff-loading" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="wrapper">
        <div className="flexCenter paddings">
          <span>Error while fetching blogs</span>
        </div>
      </div>
    );
  }

  const blogsList = blogs || [];
  const totalPages = Math.ceil(blogsList.length / itemsPerPage);
  const startIndex = (activePage - 1) * itemsPerPage;
  const currentData = blogsList.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="wrapper">
      <div className="flexColStart paddings innerWidth" style={{ paddingTop: "8rem", paddingBottom: "4rem" }}>
        <div className="flexColStart" style={{ marginBottom: "3rem" }}>
          <span style={{ color: "#D2B48C", fontSize: "0.9rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>Real Estate News</span>
          <span style={{ fontFamily: "'Instrument Serif', serif", color: "#111827", fontSize: "clamp(2.5rem, 4vw, 3.5rem)", fontWeight: 400, lineHeight: 1.1 }}>Our Latest Blog Posts</span>
        </div>

        <Grid gutter="xl" style={{ width: "100%" }}>
          {currentData.length > 0 ? (
            currentData.map((blog) => (
              <Grid.Col xs={6} sm={6} md={4} lg={4} key={blog.id}>
                <Card shadow="sm" p="lg" radius="md" withBorder style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Card.Section>
                    <div style={{ height: 160, background: "#f0f0f0", display: "flex", justifyContent: "center", alignItems: "center" }}>
                      {blog.image ? (
                        <Image src={blog.image} height={160} alt={blog.title} />
                      ) : (
                        <span style={{ color: "#aaa" }}>No Image</span>
                      )}
                    </div>
                  </Card.Section>

                  <Group position="apart" mt="md" mb="xs" style={{ flex: 1, alignItems: 'flex-start' }}>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", height: '100%' }}>
                      <Text weight={500} lineClamp={2} style={{ minHeight: '44px' }}>{blog.title}</Text>
                      
                      <div 
                        style={{ fontSize: '0.9rem', color: 'gray', marginTop: '10px', flex: 1 }}
                        className="blog-snippet"
                        dangerouslySetInnerHTML={{ __html: blog.content ? blog.content.substring(0, 100) + '...' : 'Read our latest insights on the luxury real estate market and architectural trends...' }}
                      />

                      <Text size="xs" color="dimmed" mt="md">
                        By {blog.author || 'Homyz'} • {dayjs(blog.createdAt).format("MMM DD, YYYY")}
                      </Text>
                    </div>
                  </Group>

                  <Button 
                    variant="light" 
                    color="dark" 
                    fullWidth 
                    mt="md"
                    onClick={() => navigate(`/blog/${blog.id}`)}
                    style={{ background: '#111827', color: 'white' }}
                  >
                    Read More
                  </Button>
                </Card>
              </Grid.Col>
            ))
          ) : (
            <span className="secondaryText">No blog posts found. Check back later!</span>
          )}
        </Grid>

        {/* Pagination UI */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', width: '100%', marginTop: '3rem' }}>
            <Pagination 
              value={activePage} 
              onChange={setPage} 
              total={totalPages} 
              color="dark" 
              radius="xl"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
