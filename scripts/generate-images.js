import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, '..');

// Load API key from scripts/.env.local
dotenv.config({ path: path.join(__dirname, '.env.local') });

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('GEMINI_API_KEY not found. Create .env.local with GEMINI_API_KEY=your_key');
  process.exit(1);
}

const MODEL_NAME = 'gemini-3-pro-image-preview';
const ai = new GoogleGenAI({ apiKey: API_KEY });

// Simon Templar Villas — Image Prompts
const IMAGE_PROMPTS = [
  {
    filename: 'hero.jpg',
    prompt: 'Brutalist concrete entrance gate overgrown with tropical vegetation, Bali. A name carved into raw concrete stone, barely visible. Morning golden hour light filtering through palm fronds onto the concrete. Ironwood door slightly ajar. Frangipani flowers on the ground. Cinematic, moody, film grain. Shot on medium format, shallow depth of field. Gregory Crewdson meets Tadao Ando.',
  },
  {
    filename: 'villa-alibi.jpg',
    prompt: 'Brutalist concrete villa infinity pool dissolving into Indian Ocean, Bali coast. Raw concrete walls, ironwood louvers casting geometric shadow patterns. Golden hour, warm light. Minimal furniture, linen daybed. Black volcanic sand beach visible below. Architectural photography, cinematic mood. Dwell Magazine aesthetic.',
  },
  {
    filename: 'villa-halo.jpg',
    prompt: 'Interior of a brutalist tropical villa, Bali. A perfect circular opening in the concrete roof casting a ring of sunlight on polished concrete floor. Courtyard garden visible through floor-to-ceiling openings. Ironwood staircase carved from single tree. Leather and linen furniture. Morning light. Architectural Digest meets wabi-sabi. Medium format film aesthetic.',
  },
  {
    filename: 'villa-calling-card.jpg',
    prompt: 'Private walled tropical villa entrance, Bali. Narrow corridor of frangipani trees leading to an opening revealing double-height concrete interior. Plunge pool surrounded by volcanic stone. Polished concrete floors reflecting light. Minimal, monastic, powerful. Shot from the corridor looking in. Cinematic depth, film grain. Tadao Ando tropical brutalism.',
  },
  {
    filename: 'location-aerial.jpg',
    prompt: 'Aerial view of Bali coastline where rice terraces meet black sand beach. Pererenan area, morning mist. Three concrete structures barely visible among tropical canopy. Indian Ocean waves. Cinematic drone shot, golden hour. Film grain, desaturated greens and warm golds.',
  },
  {
    filename: 'detail-concrete.jpg',
    prompt: 'Concrete wall detail with tropical plant shadow cast on it. Brutalist texture, Bali. Warm golden light, film grain.',
  },
  {
    filename: 'detail-ironwood.jpg',
    prompt: 'Close-up of ironwood grain texture with morning light, tropical setting. Minimal, abstract, warm tones.',
  },
  {
    filename: 'detail-materials.jpg',
    prompt: 'Leather and linen textures on concrete surface. Frangipani flower. Minimal still life, wabi-sabi. Kodak Portra colors.',
  },
  {
    filename: 'simon-portrait.jpg',
    prompt: 'Cinematic portrait of a mysterious man in his 50s, seen from behind or in deep shadow, only the silhouette and jawline visible. He stands on a brutalist concrete terrace overlooking a tropical coastline at golden hour. Wearing a linen shirt, slightly weathered. Balinese frangipani petals on the ground. The light catches a thin gold ring on his hand. Film grain, Kodak Portra 400 aesthetic. No face visible — only presence. Shot by Gregory Crewdson.',
  },
  {
    filename: 'detail-ocean-frame.jpg',
    prompt: 'Ocean view through brutalist concrete frame, Bali. Black sand beach, morning mist. Cinematic, minimal.',
  },
];

async function generateImage(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts: [{ text: prompt }] },
      config: {
        responseModalities: ['image', 'text'],
        imageConfig: {
          imageSize: '1K',
          aspectRatio: '16:9',
        },
      },
    });

    if (response.candidates && response.candidates.length > 0) {
      const candidate = response.candidates[0];
      if (candidate.content && candidate.content.parts) {
        for (const part of candidate.content.parts) {
          if (part.inlineData && part.inlineData.data) {
            return part.inlineData.data;
          }
        }
      }
    }

    console.log('No image in response');
    return null;
  } catch (error) {
    console.error('Error generating image:', error.message || JSON.stringify(error));
    return null;
  }
}

async function main() {
  const outputDir = path.join(projectRoot, 'public', 'images');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log(`Output directory: ${outputDir}`);
  console.log(`Generating ${IMAGE_PROMPTS.length} images...\n`);

  for (let i = 0; i < IMAGE_PROMPTS.length; i++) {
    const { filename, prompt } = IMAGE_PROMPTS[i];
    console.log(`[${i + 1}/${IMAGE_PROMPTS.length}] Generating: ${filename}`);
    console.log(`   Prompt: ${prompt.substring(0, 80)}...`);

    const imageData = await generateImage(prompt);

    if (imageData) {
      const filePath = path.join(outputDir, filename);
      const buffer = Buffer.from(imageData, 'base64');
      fs.writeFileSync(filePath, buffer);
      console.log(`   ✓ Saved: ${filePath}\n`);
    } else {
      console.log(`   ✗ Failed\n`);
    }

    // Delay between requests to avoid rate limiting
    if (i < IMAGE_PROMPTS.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }

  console.log('\nDone! Images saved to:', outputDir);
}

main().catch(console.error);
