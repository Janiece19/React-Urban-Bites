# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Urban Bites is a React-based food delivery app built with:
- **React 19** with TypeScript
- **Vite** as the build tool and dev server
- **React Router v7** for page navigation
- **CSS Modules** for component styling
- **Context API** for state management

The app fetches recipe data from the dummyjson.com API and allows users to browse, search, filter, and add items to a shopping cart.

## Development Commands

```bash
npm run dev      # Start Vite dev server (http://localhost:5173)
npm run build    # Build TypeScript and Vite bundle (outputs to dist/)
npm run lint     # Run ESLint
npm run preview  # Preview production build locally
```

## Architecture

### State Management (Context API)

The app uses two context providers in nested configuration:

1. **CartContextProvider** (outer)
   - Manages shopping cart state: `cartItem` (Record<id, quantity>)
   - Provides `addToCart(id)` and `removeFromCart(id)` methods
   - Location: `src/context/CartContext.tsx`

2. **FoodContextProvider** (inner)
   - Manages food/recipe data from dummyjson API
   - Provides `recipes`, `filteredFoods`, `selectedCategory`, `searchValue`
   - Filters recipes by category (tags) and search term using `useMemo`
   - Handles loading and error states
   - Location: `src/context/FoodContext.tsx`

Both contexts provide custom hooks: `useCart()` and `useFoodContext()`. Always use these hooks instead of `useContext()` directly — they throw if used outside their providers.

### Page Structure

- **Home** (`src/pages/Home/Home.tsx`): Main browse page with food display and filters
- **Cart** (`src/pages/Cart/Cart.tsx`): Shopping cart review and checkout
- **NavBar** (`src/components/NavBar/NavBar.tsx`): Top navigation (shared across pages)

### Custom Hooks

- **useCartSummary()** (`src/hooks/useCartSummary.ts`): Computes cart totals (items, amount) by joining cart state with recipe prices

### Component Structure

- `FoodDisplay`: Grid of food items
- `FoodItem`: Individual item card with add-to-cart button
- `CategoryFilter`: Filter by recipe tags
- `Header`: Page header with search functionality

### Data Model

**Recipe Type** (`src/types.ts`):
```typescript
type Recipe = {
  id: number;
  name: string;
  image: string;
  instructions: string[];
  rating: number;
  price: number;        // Added dynamically (not from API)
  tags: string[]        // Used for category filtering
}
```

Prices are randomly generated in FoodContext (`getRandomPrice(30, 150)`) since the dummyjson API doesn't provide prices.

## Key Implementation Details

### FoodContext Data Flow
1. On mount, fetches recipes from dummyjson.com/recipes
2. Adds random prices to each recipe
3. Filters recipes using `useMemo` based on selectedCategory and searchValue
4. Category filtering checks if recipe tags include selectedCategory (or "All" for no filter)

### Cart State
The cart is stored as a Record where key = recipe id, value = quantity. This design:
- Makes quantity updates efficient (direct key assignment)
- Allows `removeFromCart()` to decrement without removing items at 0 quantity (caller must handle deletion)
- Integrates with `useCartSummary` to compute totals on demand

### Error Handling
- FoodContext catches fetch errors and stores error message
- No error UI currently implemented — just stored in context

## File Organization

```
src/
├── App.tsx                    # Root component with router and providers
├── App.css                    # Root styles
├── main.tsx                   # Entry point
├── types.ts                   # Shared TypeScript types
├── index.css                  # Global styles
├── assets/                    # Images and SVGs
├── context/                   # Context providers
│   ├── FoodContext.tsx        # Recipe data and filtering
│   └── CartContext.tsx        # Cart state management
├── hooks/                     # Custom hooks
│   └── useCartSummary.ts      # Cart total calculations
├── pages/                     # Page components
│   ├── Home/                  # Browse and filter recipes
│   └── Cart/                  # Cart review
└── components/                # Reusable UI components
    ├── NavBar/
    ├── Header/
    ├── Footer/
    ├── FoodDisplay/
    ├── FoodItem/
    └── CategoryFilter/
```

All components use CSS Modules (`.module.css`).

## Common Development Tasks

### Adding a New Page
1. Create page component in `src/pages/YourPage/YourPage.tsx`
2. Add route in `App.tsx` with `<Route path="/your-page" element={<YourPage/>}>`
3. Update NavBar with new navigation link

### Adding a New Feature to Cart
1. Update CartContext type and state if needed
2. Add method to CartContextProvider
3. Use `useCart()` hook in components that need the new method

### Filtering or Searching
- Both are handled centrally in FoodContext using `useMemo`
- Changes to `selectedCategory` or `searchValue` automatically recompute `filteredFoods`
- Components use `filteredFoods` from context instead of filtering locally

### Styling Components
- Use CSS Modules (import `.module.css` file)
- Keep styles scoped to component file
- Global styles in `src/index.css`

## Testing Notes

Currently, there are no tests configured. If adding tests:
- Vite supports Vitest configuration for unit tests
- Context providers would need mocking for component tests
- useCartSummary calculations are pure and easy to unit test

## API Notes

- **Data source**: dummyjson.com/recipes (public, no auth required)
- **Recipe API response** includes name, image, instructions, rating, tags — price is added client-side
- No backend API integration (fully client-side state management)

## Performance Considerations

- `filteredFoods` uses `useMemo` to avoid unnecessary recomputes
- `useCartSummary` also uses `useMemo` for cart calculations
- Each recipe gets a random price on initial fetch (could vary across page reloads — consider saving to localStorage if consistency is needed)
