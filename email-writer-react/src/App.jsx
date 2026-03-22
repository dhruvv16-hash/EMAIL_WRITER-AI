import { useState } from 'react'
import './App.css'

import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import axios from 'axios';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generateReply, setGenerateReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try{
      const response = await axios.post('http://localhost:8080/api/email/generate', {
        emailContent,
        tone
      });
      setGenerateReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));
    } catch (error){
      setError('Failed to generate reply. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{py: 4 }}>
      <Typography variant ='h3' component= 'h1' gutterBottom>
        Email Reply Generator
      </Typography>

      <Box sx={{mx: 3}}>
        <TextField
          fullWidth
          multiline
          rows={6}
          variant='outlined'
          label="Original Email Content"
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{mb:2}}/>

          <FormControl fullWidth sx={{mb:2}}>
            <InputLabel>Tone (Optional)</InputLabel>
            <Select
              value = {tone || ''}
              label = {"Tone (Optional)"}
              onChange = {(e) => setTone(e.target.value)}>
                <MenuItem value = "">None</MenuItem>
                <MenuItem value = "professional">Professional</MenuItem>
                <MenuItem value = "friendly">Friendly</MenuItem>
                <MenuItem value = "casual">Casual</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant='contained'
            onClick={handleSubmit}
            disabled={!emailContent || loading}
            fullWidth>
            {loading ? <CircularProgress size={24}/> : "Generate Reply"}
          </Button>
      </Box>

        {error && (
          <Typography color='error' sx={{mt:2}}>
            {error}
          </Typography>
        )}
        
        {generateReply && (
          <Box sx={{mt:4}}>
            <Typography variant='h6' gutterBottom>
              Generated Reply:
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={6}
              variant='outlined'
              value={generateReply || ''}
              InputProps={{
                readOnly: true,
              }}/>
          <Button
            variant='outlined'
            onClick={() => navigator.clipboard.writeText(generateReply)}
            sx={{mt:2}}>
            Copy to Clipboard
          </Button>
        </Box>
        )}
    </Container>
  )
}

export default App
