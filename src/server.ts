import express from 'express';

const app = express();
// An online host chooses the port and passes it in PORT. On your PC we use 3000.
const PORT = Number(process.env.PORT) || 3000;

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Spotify Lite backend is running' });
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Server running on port ${PORT}`);
});
