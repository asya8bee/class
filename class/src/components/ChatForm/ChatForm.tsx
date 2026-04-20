import { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';
import { axiosApi } from '../../axiosApi.ts';

export const ChatForm = () => {
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');

  const onFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !message) return;

    try {
      await axiosApi.post('/messages.json', { author, message });
      setAuthor('');
      setMessage('');
    } catch (e) {
      console.error('Ошибка при отправке:', e);
    }
  };

  return (
    <Box component="form" onSubmit={onFormSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 4 }}>
      <TextField 
        label="Author" 
        variant="outlined"
        value={author} 
        onChange={(e) => setAuthor(e.target.value)} 
        required 
      />
      <TextField 
        label="Message" 
        variant="outlined"
        value={message} 
        onChange={(e) => setAuthor(e.target.value)}
        required 
      />
      <Button type="submit" variant="contained">Отправить</Button>
    </Box>
  );
};