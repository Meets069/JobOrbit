import * as React from 'react';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ArchiveIcon from '@mui/icons-material/Archive';
import Paper from '@mui/material/Paper';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Nav from './Nav';


function refreshMessages() {
  const getRandomInt = (max) => Math.floor(Math.random() * Math.floor(max));

  return Array.from(new Array(5)).map(
    () => messageExamples[getRandomInt(messageExamples.length)],
  );
}

export default function FixedBottomNavigation() {
  const [value, setValue] = React.useState(0);
  const ref = React.useRef(null);
  const [messages, setMessages] = React.useState(() => refreshMessages());

  React.useEffect(() => {
    ref.current.ownerDocument.body.scrollTop = 0;
    setMessages(refreshMessages());
  }, [value, setMessages]);

  return (
    <>
    <Nav/>
    <Box sx={{ pb: 7 }} ref={ref}>
      <CssBaseline />
      <List>
        {messages.map(({ primary, secondary, person }, index) => (
          <ListItemButton key={index + person}>
            <ListItemAvatar>
              <Avatar alt="Profile Picture" src={person} />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography variant="h6" sx={{ color: 'primary.main' }}>
                  {primary}
                </Typography>
              }
              secondary={
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {secondary}
                </Typography>
              }
            />
          </ListItemButton>
        ))}
      </List>
      <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
        <BottomNavigation
          showLabels
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <BottomNavigationAction label="Recents" icon={<RestoreIcon />} />
          <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
          <BottomNavigationAction label="Archive" icon={<ArchiveIcon />} />
        </BottomNavigation>
      </Paper>
    </Box>

    </>
  );
}

const messageExamples = [
  {
    primary: 'Great Experience!',
    secondary: "The JobOrbit is a job portal was user-friendly and I found a job within a week!",
    person: '/Components/img1.jpg',
  },
  {
    primary: 'Helpful Resources',
    secondary: 'The articles and tips on the portal really helped me prepare for my interviews.',
    person: '/static/images/avatar/1.jpg',
  },
  {
    primary: 'Good Job Listings',
    secondary: 'Found a wide range of job listings. Would highly recommend!',
    person: '/static/images/avatar/2.jpg',
  },
  {
    primary: 'Quick Support',
    secondary: 'Customer support was quick to resolve my issue. Very satisfied!',
    person: '/static/images/avatar/3.jpg',
  },
  {
    primary: 'Easy to Use',
    secondary: 'The website layout is intuitive and easy to navigate.',
    person: '/static/images/avatar/4.jpg',
  },
  {
    primary: 'Highly Recommend',
    secondary: "I got multiple offers through this portal. It's a great platform for job seekers.",
    person: '/static/images/avatar/5.jpg',
  },
  {
    primary: 'Good Filtering Options',
    secondary: 'The filtering options made it easy to find relevant jobs quickly.',
    person: '/static/images/avatar/1.jpg',
  },
];
