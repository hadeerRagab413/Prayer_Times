import React from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function prayer({name,img,time}) {
  return (
	<div>
		<Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 180,width:180 }}
        image={img}
        title="green iguana"
      />

      <CardContent>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
       {name}
        </Typography>

        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
        {time}
        </Typography>
      </CardContent>
    </Card>

    
    
	</div>
  )
}
