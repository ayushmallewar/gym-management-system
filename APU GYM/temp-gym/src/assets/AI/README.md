# AI-Generated Bodybuilder Images

This directory contains AI-generated bodybuilder images used in the Home.jsx hero section.

## Expected Files

Please add the following image files to this directory:

1. **bodybuilder-1.jpg** - First AI-generated bodybuilder image (hero section)
2. **bodybuilder-2.jpg** - Second AI-generated bodybuilder image (hero section)
3. **bodybuilder-3.jpg** - Third AI-generated bodybuilder image (hero section)

## Image Specifications

- **Format**: JPG or PNG
- **Recommended Size**: 500x600px (width x height)
- **Quality**: High resolution (72 DPI minimum)
- **Style**: AI-generated, professional bodybuilder poses, modern gym aesthetic

## How to Add Images

1. Generate or obtain AI images from sources like:
   - Midjourney
   - DALL-E
   - Stable Diffusion
   - Adobe Firefly

2. Save them with the exact filenames listed above

3. Place them in this directory: `src/assets/ai/`

4. The images will automatically be imported and used in Home.jsx

## Current Status

The Home.jsx file is already configured to use local imports for these images:
```javascript
import aiBodybuilder1 from '../assets/ai/bodybuilder-1.jpg';
import aiBodybuilder2 from '../assets/ai/bodybuilder-2.jpg';
import aiBodybuilder3 from '../assets/ai/bodybuilder-3.jpg';
```

No code changes are needed - just add the image files!
