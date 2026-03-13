# AI Trainer Avatars

This directory contains AI-generated trainer avatar images for the gym management system.

## Expected Files

Please add the following trainer avatar images to this directory:

### Trainer Avatars

1. **marcus.jpg** - Marcus Steel (Strength Training trainer)
2. **sarah.jpg** - Sarah Johnson (HIIT & Cardio trainer)
3. **alex.jpg** - Alex Chen (Yoga & Flexibility trainer)
4. **david.jpg** - David Miller (CrossFit trainer)
5. **emma.jpg** - Emma Wilson (Personal Training trainer)
6. **james.jpg** - James Rodriguez (Boxing & MMA trainer)

## Image Specifications

- **Format**: JPG or PNG
- **Recommended Size**: 400x400px (square format, best for avatars)
- **Quality**: High resolution (72 DPI minimum)
- **Style**: AI-generated professional trainer headshots/profile photos

## How to Add Images

1. Generate or obtain AI trainer avatars from sources like:
   - Midjourney
   - DALL-E
   - Stable Diffusion
   - Adobe Firefly
   - Avatar generation tools

2. Save them with the exact filenames listed above

3. Place them in this directory: `src/assets/trainers-ai/`

4. The images will automatically be imported and used in:
   - Users.jsx (trainer list cards)
   - TrainerDetail.jsx (trainer detail page)

## Current Status

The following files are already configured to use local imports for these images:

### Users.jsx
```javascript
import trainer1 from '../assets/trainers-ai/marcus.jpg';
import trainer2 from '../assets/trainers-ai/sarah.jpg';
import trainer3 from '../assets/trainers-ai/alex.jpg';
import trainer4 from '../assets/trainers-ai/david.jpg';
import trainer5 from '../assets/trainers-ai/emma.jpg';
import trainer6 from '../assets/trainers-ai/james.jpg';
```

### TrainerDetail.jsx
```javascript
import trainer1 from '../assets/trainers-ai/marcus.jpg';
import trainer2 from '../assets/trainers-ai/sarah.jpg';
import trainer3 from '../assets/trainers-ai/alex.jpg';
import trainer4 from '../assets/trainers-ai/david.jpg';
import trainer5 from '../assets/trainers-ai/emma.jpg';
import trainer6 from '../assets/trainers-ai/james.jpg';
```

No code changes are needed - just add the image files!

## Trainer Descriptions (for AI Generation Prompts)

- **Marcus Steel**: Male bodybuilder, muscular build, athletic wear, professional gym setting
- **Sarah Johnson**: Female fitness trainer, athletic build, energetic expression, modern gym background
- **Alex Chen**: Yoga instructor appearance, fit physique, calm demeanor, wellness aesthetic
- **David Miller**: CrossFit athlete, muscular build, intense expression, training equipment background
- **Emma Wilson**: Personal trainer, fit physique, approachable smile, professional gym setting
- **James Rodriguez**: Boxing/MMA trainer, athletic build, confident expression, combat sport aesthetic
