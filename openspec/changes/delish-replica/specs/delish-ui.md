# Delish Restaurant - UI Specification

## Design Tokens

### Colors (extracted from Figma)
- **Primary**: #CB3A1A (warm orange-red)
- **Secondary**: #111111 (near black)
- **Paragraph**: #74787C (gray)
- **White**: #FFFFFF

### Typography
- **Title Font**: Jost (Bold 700, SemiBold 600)
- **Body Font**: Be Vietnam (Regular 400, Medium 500)
- **Heading sizes**: 40px, 32px, 24px, 18px
- **Body sizes**: 16px, 14px

### Layout
- **Container max-width**: 1440px
- **Section padding**: 80px vertical
- **Grid**: 12-column with 24px gutter
- **Responsive**: Mobile < 768px, Tablet 768-1024px, Desktop > 1024px

## Component Map

| Section | Component | Key Elements |
|---------|-----------|--------------|
| Navigation | NavBar | Logo, Menu items (Home, Menu, About, Contact, Reservation), CTA Button |
| Hero | HeroSection | Background image, Headline "The Delightful Taste of Coffee", Subheadline, CTA Button |
| Products | ProductCard | Image, Title, Price, Rating stars |
| About | AboutSection | Image left, Text right (or alternating), Stats (Years, Happy Customers, Events) |
| Reservation | ReservationForm | Name, Phone, Number of People, Date, Time, Submit Button |
| Footer | Footer | Logo, Quick Links, Contact Info, Social Icons, Newsletter |

## Interactive Behaviors

### Hover States
- Buttons: Darken background, subtle scale transform
- Cards: Slight lift with shadow
- Links: Color change to primary

### Animations
- Fade-in on scroll for sections
- Button hover: 0.3s ease transition
- Card hover: translateY(-4px) with shadow

## Acceptance Criteria

1. Navigation is sticky with blur background on scroll
2. Hero has parallax-like background with overlay text
3. Product cards display in responsive grid (4 cols desktop, 2 tablet, 1 mobile)
4. Reservation form validates all required fields
5. Footer has proper dark background with light text
6. All hover states implemented
7. Mobile menu toggles correctly