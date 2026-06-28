import React from 'react';
import { useQuery } from 'react-query';
import { useParams } from 'react-router-dom';
import { getAllBlogs } from '../../utils/api';
import { PuffLoader } from 'react-spinners';
import { Container, Title, Text, Image, Box } from '@mantine/core';
import dayjs from 'dayjs';

const BlogDetail = () => {
  const { blogId } = useParams();
  const { data: blogs, isLoading, isError } = useQuery("blogs", getAllBlogs);

  if (isLoading) {
    return (
      <div className="wrapper flexCenter" style={{ height: "60vh" }}>
        <PuffLoader height="80" width="80" radius={1} color="#4066ff" />
      </div>
    );
  }

  if (isError) return <div className="wrapper">Error fetching blog</div>;

  const blog = blogs?.find(b => b.id === blogId);

  if (!blog) return <div className="wrapper">Blog not found</div>;

  const defaultContent = `
    <h2 style="font-family: 'Instrument Serif', serif; font-size: 2.2rem; color: #111827; margin-bottom: 1.5rem; font-weight: 400;">The Future of Luxury Living</h2>
    <p style="margin-bottom: 1.5rem;">As we move deeper into the 21st century, the concept of luxury real estate is rapidly evolving. Gone are the days when square footage and gold-leaf trimmings alone defined a premium property. Today's discerning buyers are looking for something much more profound: spaces that enhance their well-being, integrate seamlessly with cutting-edge technology, and respect the natural environment.</p>
    
    <h3 style="font-family: 'Instrument Serif', serif; font-size: 1.8rem; color: #111827; margin-top: 2rem; margin-bottom: 1rem; font-weight: 400;">1. The Rise of Biophilic Design</h3>
    <p style="margin-bottom: 1.5rem;">One of the most significant trends we're observing is the integration of biophilic design. This approach seeks to connect building occupants more closely to nature. We're seeing an unprecedented demand for homes that feature indoor-outdoor living spaces, massive floor-to-ceiling windows that erase the boundary between the living room and the landscape, and interior living walls.</p>
    <p style="margin-bottom: 1.5rem;">Properties that offer seamless transitions to private gardens or feature organic, sustainable materials like reclaimed wood and natural stone are commanding premium valuations in the current market.</p>
    
    <blockquote style="border-left: 4px solid #D2B48C; padding-left: 1.5rem; margin: 2rem 0; font-style: italic; color: #4b5563; font-size: 1.2rem; background: #FCFBF8; padding: 1.5rem; border-radius: 0 8px 8px 0;">
      "True luxury is no longer just about aesthetics; it's about how a space makes you feel. It's about harmony, wellness, and peace of mind."
    </blockquote>
    
    <h3 style="font-family: 'Instrument Serif', serif; font-size: 1.8rem; color: #111827; margin-top: 2rem; margin-bottom: 1rem; font-weight: 400;">2. Smart Homes and Invisible Technology</h3>
    <p style="margin-bottom: 1.5rem;">Technology in luxury homes has shifted from being highly visible (like massive server racks or intrusive control panels) to becoming entirely invisible. The ultimate luxury is a home that anticipates your needs without you having to press a button. Automated climate control that adjusts based on the time of day and your body temperature, lighting that mimics the circadian rhythm, and AI-driven security systems are becoming standard expectations.</p>
    
    <h3 style="font-family: 'Instrument Serif', serif; font-size: 1.8rem; color: #111827; margin-top: 2rem; margin-bottom: 1rem; font-weight: 400;">3. Wellness and Resort-Style Amenities</h3>
    <p style="margin-bottom: 1.5rem;">Since 2020, the home has become the ultimate sanctuary. High-end properties now frequently include commercial-grade wellness facilities. We're talking about far-infrared saunas, cold plunge pools, dedicated yoga studios, and professional-grade air and water purification systems throughout the entire HVAC network.</p>
    
    <h3 style="font-family: 'Instrument Serif', serif; font-size: 1.8rem; color: #111827; margin-top: 2rem; margin-bottom: 1rem; font-weight: 400;">Conclusion</h3>
    <p style="margin-bottom: 1.5rem;">Investing in luxury real estate today means investing in your quality of life. At Homyz, we curate our portfolio to exclusively feature properties that meet these modern standards of holistic luxury. Whether you're looking for an architectural masterpiece in the hills or a hyper-modern penthouse in the city core, the future of living is already here.</p>
  `;

  const finalContent = (blog.content && blog.content.length > 50) ? blog.content : defaultContent;

  return (
    <div className="wrapper">
      <Container size="md" py="xl" style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
        <Title align="center" mb="md" style={{ fontFamily: "'Instrument Serif', serif", fontSize: '3rem', fontWeight: 400 }}>{blog.title}</Title>
        <Text align="center" color="dimmed" mb="xl">
          By {blog.author || 'Homyz Admin'} • {dayjs(blog.createdAt).format("MMMM DD, YYYY")}
        </Text>

        {blog.image && (
          <Box mb="xl" style={{ borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <Image src={blog.image} alt={blog.title} height={400} fit="cover" />
          </Box>
        )}

        <div 
          className="blog-content" 
          style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#4b5563', fontFamily: "'Inter', sans-serif" }}
          dangerouslySetInnerHTML={{ __html: finalContent }} 
        />
      </Container>
    </div>
  );
};

export default BlogDetail;
