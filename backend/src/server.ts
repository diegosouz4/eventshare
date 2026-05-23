import App from './app';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3000;

App.listen(PORT, () => console.log(`Server listening on port http://localhost:${PORT}`));