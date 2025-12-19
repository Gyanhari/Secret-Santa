import express from 'express';
import bcrypt from 'bcryptjs';
import cors from 'cors';
import { JSONFilePreset } from  'lowdb/node';

const app = express();
app.use(express.json());
app.use(cors());

// Initialize the JSON Database
const defaultData = { users: [], isLocked: false };

async function startServer() {
    const db = await JSONFilePreset('db.json', defaultData);

    // 1. Register User
    app.post('/register', async (req, res) => {
        const { name, password } = req.body;
        if (db.data.isLocked) return res.status(400).json({ error: "DB is Locked!" });

        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Add user and save to file
        db.data.users.push({ name, password: hashedPassword, recipient: null });
        await db.write();
        
        res.status(200).json({ message: 'User added to db.json' });
    });


    
    // 2. Lock and Shuffle (Unique Pairings)
    app.post('/lock', async (req, res) => {
        const users = db.data.users;
        if (users.length < 2) return res.status(400).json({ error: "Need at least 2 users" });

        db.data.isLocked = true;

        // Shuffle logic for unique pairings (Circular Loop)
        let shuffled = [...users].sort(() => Math.random() - 0.5);
        for (let i = 0; i < shuffled.length; i++) {
            const giverName = shuffled[i].name;
            const receiverName = shuffled[(i + 1) % shuffled.length].name;

            const userIndex = db.data.users.findIndex(u => u.name === giverName);
            db.data.users[userIndex].recipient = receiverName;
        }

        await db.write();
        res.status(200).json({ message: "Database locked. Pairings generated!" });
    });

    // 3. Reveal Recipient
    app.post('/reveal', async (req, res) => {
        if (!db.data.isLocked) return res.status(400).json({ error: "Wait for admin to lock DB" });

        const { name, password } = req.body;
        const user = db.data.users.find(u => u.name === name);

        if (!user) return res.status(404).json({ error: "User not found" });

        const valid = await bcrypt.compare(password, user.password);
        if (valid) {
            res.json({ recipient: user.recipient });
        } else {
            res.status(401).json({ error: "Wrong password" });
        }
    });

    app.listen(3000, () => console.log("Server running on port 3000"));
}

startServer();
