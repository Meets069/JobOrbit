import React from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import { Typography, Box } from '@mui/material';
import Nav from './Nav';


export default function WovenImageList() {
  return (
    <>
    <Nav/>
    
    

    <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
      <ImageList sx={{ width: 1000, height: 1000 }} variant="woven" cols={3} gap={8}>
        {itemData.map((item) => (
          <ImageListItem key={item.img}>
            <img
              srcSet={`${item.img}?w=161&fit=crop&auto=format&dpr=2 2x`}
              src={`${item.img}?w=161&fit=crop&auto=format`}
              alt={item.title}
              loading="lazy"
            />
          </ImageListItem>
        ))}
      </ImageList>
      <Box sx={{ ml: 4, maxWidth: 400 }}>
        <Typography variant="h6" gutterBottom color="primary">
          Welcome to JobOrbit
        </Typography>
        <Typography color="secondary">
          Your trusted partner in career advancement and talent acquisition. Our mission is to connect talented job seekers with top employers, making the job search process seamless and efficient. With a focus on integrity, innovation, and customer satisfaction, we offer a wide range of services, including job listings, resume building tools, and expert career advice. Join us today and discover how Job Portal can help you achieve your career goals or find the perfect candidate for your company.
        </Typography>
      </Box>
    </Box>
    </>
  );
}

const itemData = [
  {
    img: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?',
  },
  {
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?',
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1678453147620-d4866d7562e8?',
  },
  {
    img: 'https://images.unsplash.com/photo-1525097487452-6278ff080c31',
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1677171749367-85d6d2d1f81f?',
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1661687319127-b35cd6510f07?',
  },
  {
    img: 'https://images.unsplash.com/photo-1530731141654-5993c3016c77',
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1663100163323-bcc8b597ce4b?',
  },
  {
    img: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7',
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1683880730492-d4ece41e8617?',
  },
  {
    img: 'https://images.unsplash.com/photo-1557804483-ef3ae78eca57?',
  },
  {
    img: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?',
  },
];
