import { useEffect, useState } from 'react';
import type { ApiMessage, IMessageFull } from '../../types.ts';
import { axiosApi } from '../../axiosApi.ts';
import { Button, Card, CardContent, Typography, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';

export const MessagesList = () => {
    const [messages, setMessages] = useState<IMessageFull[]>([]);

    const getMessages = async () => {
        try {
            const response = await axiosApi<ApiMessage>('/messages.json');
            const data = response.data;

            if (!data) return;

            const newMessages: IMessageFull[] = Object.keys(data).map(key => {
                const newMessage = data[key];
                return {
                    ...newMessage,
                    id: key,
                    likes: newMessage.likes || 0 
                };
            });
            setMessages(newMessages.reverse()); 
        } catch (e) {
            console.log(e);
        }
    };

    const handleLike = async (id: string, messageData: IMessageFull) => {
        try {
            const updatedLikes = (messageData.likes || 0) + 1;
            await axiosApi.put(`/messages/${id}.json`, {
                author: messageData.author,
                message: messageData.message,
                likes: updatedLikes
            });
            getMessages(); 
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        getMessages();
       
        const interval = setInterval(getMessages, 30000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {messages.map(item => (
                <Card key={item.id} variant="outlined">
                    <CardContent>
                        <Typography color="textSecondary" variant="subtitle2">
                            Автор: {item.author}
                        </Typography>
                        <Typography variant="body1">
                            {item.message}
                        </Typography>
                        <Box sx={{ mt: 1 }}>
                            <Button 
                                size="small" 
                                variant="outlined" 
                                startIcon={<FavoriteIcon />}
                                onClick={() => handleLike(item.id, item)}
                            >
                                Like ({item.likes || 0})
                            </Button>
                        </Box>
                    </CardContent>
                </Card>
            ))}
        </Box>
    );
};