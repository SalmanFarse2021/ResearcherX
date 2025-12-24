import express from 'express';
import { User } from '../models/User';

const router = express.Router();

// Sync user from Firebase to MongoDB
router.post('/sync', async (req, res) => {
    const { firebaseUid, email, displayName, photoURL } = req.body;

    if (!firebaseUid || !email) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    try {
        let user = await User.findOne({ firebaseUid });

        if (user) {
            // Update existing user
            user.email = email;
            user.displayName = displayName;
            user.photoURL = photoURL;
            await user.save();
        } else {
            // Create new user
            user = await User.create({
                firebaseUid,
                email,
                displayName,
                photoURL
            });
        }

        res.status(200).json(user);
    } catch (error) {
        console.error('User sync error:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;
