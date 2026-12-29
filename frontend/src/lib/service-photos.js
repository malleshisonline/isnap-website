import scene from '@/assets/product-categories.webp'
import sneaker from '@/assets/services/sneaker.jpg'
import headphones from '@/assets/services/headphones.jpg'
import skincare from '@/assets/services/skincare.jpg'
import cookware from '@/assets/services/cookware.jpg'
import homeDecor from '@/assets/services/home-decor.jpg'

// Product photos, used only on the brand store and photography pages.
export const photos = { scene, sneaker, headphones, skincare, homeDecor }

// Photo next to the challenges on those two pages: [image, alt text].
export const challengePhotos = {
    'd2c-website-brand-store': [homeDecor, 'Home decor products: a cushion, a vase and a wooden toy'],
    'product-photography-studio': [cookware, 'Styled photo of cookware and bowls'],
}
