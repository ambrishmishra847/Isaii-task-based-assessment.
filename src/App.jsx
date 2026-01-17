import React, { useState, useMemo, useRef } from 'react';
import { 
  ThemeProvider, 
  createTheme, 
  CssBaseline, 
  AppBar, 
  Toolbar, 
  Typography, 
  Container, 
  Grid, 
  Card, 
  CardMedia, 
  CardContent, 
  CardActions, 
  Button, 
  Box, 
  Badge, 
  IconButton, 
  Chip, 
  Stack, 
  Drawer, 
  List, 
  ListItem, 
  ListItemText, 
  Divider,
  TextField,
  InputAdornment,
  useMediaQuery,
  Tabs,
  Tab,
  ListItemSecondaryAction,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Avatar,
  Fab,
  Tooltip,
  SvgIcon,
  responsiveFontSizes,
  GlobalStyles
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import FavoriteIcon from '@mui/icons-material/Favorite';
import StarIcon from '@mui/icons-material/Star';
import InstagramIcon from '@mui/icons-material/Instagram';

// ----------------------------------------------------------------------
// ICONS & ASSETS
// ----------------------------------------------------------------------

const XIcon = (props) => (
  <SvgIcon {...props} viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </SvgIcon>
);

// ----------------------------------------------------------------------
// DATA & CONFIG
// ----------------------------------------------------------------------

const SERIES_CONFIG = {
  ALL: {
    label: 'Our Full Colletion', // Kept the typo "Colletion"
    primary: '#00E5FF',
    hero: 'Find Your Perfect Match',
    sub: "Whether you're conquering new worlds or crafting your next masterpiece, we've got the right machine for your journey. Honestly, we just want you to have a great experiance.", // "experiance" typo
    bg: 'linear-gradient(45deg, #0a0a0a 30%, #222 90%)'
  },
  ROG: {
    label: 'ROG Elagance Elite', // "Elagance" typo
    primary: '#FF0032',
    hero: 'For Those Who Dare to Lead',
    sub: 'Experience the cutting edge of perfomance, designed for the elite competitive spirit. Seriously fast.',
    bg: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url("https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop")'
  },
  TUF: {
    label: 'TUF Reliability',
    primary: '#FFC107',
    hero: 'Built for the Long Haul',
    sub: 'Dependable power that stays in the fight. Miliatary-grade for daily victory. It wont let you down.',
    bg: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=2068&auto=format&fit=crop")'
  },
  VIVOBOOK: {
    label: 'Vivobook Expression',
    primary: '#00BCD4',
    hero: 'Show the World Your Spark',
    sub: 'Light, vibrant, and ready to go. Express yourself with some real style and color.',
    bg: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url("https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=2071&auto=format&fit=crop")'
  }
};

const PRODUCTS = [
  // ROG Series
  { id: 1, series: 'ROG', name: "ROG Strix SCAR 18", price: 359990, image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?q=80&w=1000&auto=format&fit=crop", specs: "i9-14900HX • RTX 4090 • 32GB DDR5", badge: "Staff Pick", tagline: "Unmatched power for pro gaming." },
  { id: 2, series: 'ROG', name: "ROG Zephyrus G16", price: 189990, image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=1000&auto=format&fit=crop", specs: "Ultra 9 • RTX 4070 • OLED 240Hz", badge: "Editors Choice", tagline: "The ultimate balance of style and speed." },
  { id: 7, series: 'ROG', name: "ROG Flow X16", price: 210000, image: "https://images.unsplash.com/photo-1611078481915-0395018cc06e?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 9 • RTX 4060 • 360° Flip", badge: "Versatile", tagline: "A tablet that plays like a beast." },
  { id: 8, series: 'ROG', name: "ROG Zephyrus M16", price: 250000, image: "https://images.unsplash.com/photo-1580522151917-c5e4ec1ca9b1?q=80&w=1000&auto=format&fit=crop", specs: "i9 • RTX 4080 • Nebula HDR", badge: "Premium", tagline: "Elegance meets raw power." },
  { id: 9, series: 'ROG', name: "ROG Strix G17", price: 160000, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 7 • RTX 4060 • 17.3\" Display", badge: "Large Screen", tagline: "Big screen, bigger wins." },
  { id: 10, series: 'ROG', name: "ROG Flow Z13", price: 150000, image: "https://images.unsplash.com/photo-1544244015-0cd4b3ffc6b0?q=80&w=1000&auto=format&fit=crop", specs: "i7 • RTX 4050 • Detachable", badge: "Innovative", tagline: "The world's most powerful tablet." },
  { id: 11, series: 'ROG', name: "ROG Zephyrus Duo 16", price: 420000, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 9 • RTX 4090 • Dual Screen", badge: "Workstation", tagline: "Two screens. Zero limits." },
  { id: 22, series: 'ROG', name: "ROG Zephyrus G14 (2025)", price: 149990, image: "https://images.unsplash.com/photo-1511385348-a52b4a160dc2?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 9 • RTX 4060 • OLED", badge: "Highly Rated", tagline: "Compact gaming perfection." },
  { id: 23, series: 'ROG', name: "ROG Strix SCAR 16", price: 289990, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1000&auto=format&fit=crop", specs: "i9 • RTX 4080 • Nebula HDR", badge: "Powerhouse", tagline: "Dominate the battlefield." },
  { id: 24, series: 'ROG', name: "ROG Strix G16 (2025)", price: 135000, image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=1000&auto=format&fit=crop", specs: "i7 • RTX 4050 • 165Hz", badge: "Essential", tagline: "The gamer's daily driver." },
  // TUF Series
  { id: 3, series: 'TUF', name: "ASUS TUF Gaming F16", price: 94990, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=1000&auto=format&fit=crop", specs: "i5-13450HX • RTX 5050 • 16GB DDR5", badge: "New Arrival", tagline: "Reliable performance that never quits." },
  { id: 4, series: 'TUF', name: "ASUS TUF Gaming A15", price: 82990, image: "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 7 7735HS • RTX 4050 • 144Hz", badge: "Best Value", tagline: "Entry-level price, pro-level specs." },
  { id: 12, series: 'TUF', name: "ASUS TUF Gaming F17", price: 89990, image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=1000&auto=format&fit=crop", specs: "i7 • RTX 3050 • 17.3\" Big Panel", badge: "Tough", tagline: "Durability in a massive frame." },
  { id: 13, series: 'TUF', name: "ASUS TUF Gaming A16", price: 104990, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 9 • RX 7600S • Sandstorm Color", badge: "Edition", tagline: "All-AMD powerhouse." },
  { id: 14, series: 'TUF', name: "ASUS TUF Gaming F15 V2", price: 74990, image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1000&auto=format&fit=crop", specs: "i5-12500H • RTX 3050 • 144Hz", badge: "Budget", tagline: "Greatness for less." },
  { id: 15, series: 'TUF', name: "ASUS TUF Gaming A17", price: 84990, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 5 • RTX 2050 • Built Solid", badge: "Classic", tagline: "The original tank of gaming." },
  { id: 16, series: 'TUF', name: "ASUS TUF Dash F15", price: 109990, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=1000&auto=format&fit=crop", specs: "i7 • RTX 3060 • Slim Chassis", badge: "Portable", tagline: "Toughness meets portability." },
  { id: 27, series: 'TUF', name: "ASUS TUF Gaming A16 Adv.", price: 115000, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 9 • RX 7700S • 165Hz", badge: "Special", tagline: "The ultimate Advantage." },
  { id: 28, series: 'TUF', name: "ASUS TUF Gaming F15 (2025)", price: 92000, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=1000&auto=format&fit=crop", specs: "i7 • RTX 4050 • Nebula", badge: "New Tech", tagline: "F15 refreshed for today." },
  { id: 29, series: 'TUF', name: "ASUS TUF Gaming A15 OLED", price: 110000, image: "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 7 • RTX 4060 • OLED", badge: "Vibrant", tagline: "Durability meets beauty." },
  // Vivobook Series
  { id: 5, series: 'VIVOBOOK', name: "Vivobook S 16 OLED", price: 89990, image: "https://images.unsplash.com/photo-1517336714460-d13061595180?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 7 8845HS • OLED 3.2K • 1.5kg", badge: "Creator Pick", tagline: "Visuals so real, they jump off the screen." },
  { id: 6, series: 'VIVOBOOK', name: "Vivobook 16 Lifestyle", price: 45990, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 5 7530U • 16GB RAM • 512GB SSD", badge: "Daily Essential", tagline: "The perfect companion for study and work." },
  { id: 17, series: 'VIVOBOOK', name: "Vivobook Pro 16X OLED", price: 119990, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop", specs: "i9 • RTX 3050 Ti • DialPad", badge: "Pro", tagline: "Unlock your creative potential." },
  { id: 18, series: 'VIVOBOOK', name: "Vivobook Flip 14", price: 54990, image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 5 • Touchscreen • 2-in-1", badge: "Flip", tagline: "Work from any angle." },
  { id: 19, series: 'VIVOBOOK', name: "Vivobook Go 15", price: 34990, image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 3 • 8GB RAM • Lightweight", badge: "Student", tagline: "Go anywhere, do everything." },
  { id: 20, series: 'VIVOBOOK', name: "Vivobook Pro 14 OLED", price: 74990, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 7 • OLED 90Hz • Slim", badge: "Bright", tagline: "Compact size, brilliant colors." },
  { id: 21, series: 'VIVOBOOK', name: "Vivobook S 14", price: 64990, image: "https://images.unsplash.com/photo-1517336714460-d13061595180?q=80&w=1000&auto=format&fit=crop", specs: "i5 • 16GB RAM • Metal Lid", badge: "Sleek", tagline: "Your style, your speed." },
  { id: 32, series: 'VIVOBOOK', name: "Vivobook 15 OLED (2025)", price: 59990, image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1000&auto=format&fit=crop", specs: "i5 • OLED • 16GB RAM", badge: "New", tagline: "OLED for everyone." },
  { id: 33, series: 'VIVOBOOK', name: "Vivobook S 15 M3502", price: 69990, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=1000&auto=format&fit=crop", specs: "Ryzen 7 • OLED • Midnight Black", badge: "Stylish", tagline: "The trendsetter." },
  { id: 34, series: 'VIVOBOOK', name: "Vivobook Flip 16 (2025)", price: 79990, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1000&auto=format&fit=crop", specs: "i7 • Touch • 16\" Large Screen", badge: "Hybrid", tagline: "The big-screen 2-in-1." },
];

const REVIEWS = [
  { name: "Arjun K.", avatar: "A", text: "The F16 has been my rock for college. Durable and fast.", rating: 5 },
  { name: "Sarah M.", avatar: "S", text: "The OLED on my Vivobook changed how I edit my photos. Stunning.", rating: 5 },
  { name: "Leo T.", avatar: "L", text: "ROG SCAR is a beast. Finally I can play Cyberpunk at max settings!", rating: 4 }
];

// ----------------------------------------------------------------------
// THEME SETUP
// ----------------------------------------------------------------------

// Base theme structure
let baseTheme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#080808', paper: '#121212' },
    text: { primary: '#FFFFFF', secondary: '#B0B0B0' }
  },
  typography: {
    fontFamily: '"Inter", "Outfit", sans-serif',
    h2: { fontWeight: 800, letterSpacing: '-0.02em' },
    h3: { fontWeight: 800 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 }
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: { 
      styleOverrides: { 
        root: { textTransform: 'none', padding: '10px 24px', borderRadius: 100 } 
      } 
    },
    MuiCard: { 
      styleOverrides: { 
        root: { 
          transition: '0.3s cubic-bezier(.4,0,.2,1)', 
          border: '1px solid #222',
          '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 12px 40px rgba(0,0,0,0.6)' } 
        } 
      } 
    },
    // CRITICAL FIX: Reset global box-sizing and overflow behavior
    MuiCssBaseline: {
      styleOverrides: {
        html: { 
          width: '100%', 
          height: '100%', 
          overflowX: 'hidden' 
        }, 
        body: { 
          width: '100%', 
          height: '100%', 
          overflowX: 'hidden',
          backgroundColor: '#080808' // Ensure bg color matches theme
        },
        '#root': {
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        }
      }
    }
  }
});
baseTheme = responsiveFontSizes(baseTheme);

// ----------------------------------------------------------------------
// MAIN APPLICATION
// ----------------------------------------------------------------------

export default function App() {
  const [activeSeries, setActiveSeries] = useState('ALL');
  const [view, setView] = useState('HOME'); // 'HOME' | 'CHECKOUT'
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Responsive helpers
  const isMobile = useMediaQuery(baseTheme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(baseTheme.breakpoints.down('md'));
  
  const productGridRef = useRef(null);

  // Dynamic Theme Generation based on Series
  const theme = useMemo(() => {
    let t = createTheme({
      ...baseTheme,
      palette: {
        ...baseTheme.palette,
        primary: { main: SERIES_CONFIG[activeSeries].primary }
      }
    });
    return responsiveFontSizes(t);
  }, [activeSeries]);

  // Derived state
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => 
      (activeSeries === 'ALL' || p.series === activeSeries) &&
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeSeries, searchQuery]);

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price, 0), [cart]);

  // Handlers
  const handleAddToCart = (product) => setCart(prev => [...prev, { ...product, cartId: Date.now() }]);
  const removeFromCart = (cartId) => setCart(prev => prev.filter(item => item.cartId !== cartId));
  const scrollToProducts = () => productGridRef.current?.scrollIntoView({ behavior: 'smooth' });

  // ----------------------------------------------------------------------
  // SUB-COMPONENTS
  // ----------------------------------------------------------------------

  const LandingPage = () => (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Hero Section */}
      <Box sx={{ 
        width: '100%',
        py: { xs: 8, md: 18 }, 
        backgroundImage: SERIES_CONFIG[activeSeries].bg,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        minHeight: { xs: '60vh', md: '75vh' },
        position: 'relative'
      }}>
        <Container maxWidth="md">
          <Chip label={SERIES_CONFIG[activeSeries].label} color="primary" sx={{ mb: 3, fontWeight: 'bold' }} />
          <Typography variant="h2" sx={{ mb: 2, color: '#FFFFFF', textShadow: '0 4px 15px rgba(0,0,0,0.8)' }}>
            {SERIES_CONFIG[activeSeries].hero}
          </Typography>
          <Typography variant="h6" sx={{ mb: 5, color: '#FFFFFF', opacity: 0.95, textShadow: '0 2px 4px rgba(0,0,0,0.7)', maxWidth: 700, mx: 'auto' }}>
            {SERIES_CONFIG[activeSeries].sub}
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" alignItems="center">
            <Button variant="contained" size="large" onClick={scrollToProducts} sx={{ py: 2, px: 5, fontSize: '1.1rem', minWidth: 200 }}>
              Shop Now
            </Button>
            <Button variant="outlined" size="large" sx={{ color: '#fff', borderColor: '#fff', py: 2, px: 5, minWidth: 200 }}>
              Our Story
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Floating Search Bar */}
      <Container maxWidth="md" sx={{ mt: -4, position: 'relative', zIndex: 2 }}>
        <TextField 
          fullWidth
          placeholder="Chek out our new lineup..." 
          variant="outlined"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ 
            bgcolor: 'background.paper', 
            borderRadius: 4, 
            boxShadow: '0 15px 45px rgba(0,0,0,0.5)',
            '& .MuiOutlinedInput-root': { borderRadius: 4 }
          }}
          InputProps={{
            startAdornment: <InputAdornment position="start"><SearchIcon color="primary" /></InputAdornment>,
            sx: { height: { xs: 60, md: 70 }, fontSize: { xs: '1rem', md: '1.2rem' } }
          }}
        />
      </Container>

      {/* Product Grid */}
      <Container ref={productGridRef} maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Typography variant="h4" sx={{ mb: { xs: 4, md: 6 }, textAlign: 'center' }}>Curated for You</Typography>
        <Grid container spacing={3} justifyContent="center">
          {filteredProducts.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={4} sx={{ display: 'flex' }}>
              <Card sx={{ width: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#181818' }}>
                <Box sx={{ position: 'relative' }}>
                  <CardMedia component="img" image={product.image} alt={product.name} sx={{ height: 260, objectFit: 'cover' }} />
                  <Chip label={product.badge} size="small" color="primary" sx={{ position: 'absolute', top: 16, left: 16, fontWeight: 700 }} />
                </Box>
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography variant="caption" color="primary" sx={{ fontWeight: 800, textTransform: 'uppercase' }}>
                    {product.series} Selection
                  </Typography>
                  <Typography variant="h5" sx={{ my: 1 }}>{product.name}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontStyle: 'italic' }}>
                    "{product.tagline}"
                  </Typography>
                  <Divider sx={{ my: 2, opacity: 0.1 }} />
                  <Typography variant="body2" color="text.secondary">{product.specs}</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, mt: 2 }}>₹{product.price.toLocaleString()}</Typography>
                </CardContent>
                <CardActions sx={{ p: 3, pt: 0 }}>
                  <Button fullWidth variant="contained" onClick={() => handleAddToCart(product)} startIcon={<ShoppingCartIcon />}>
                    Add to Cart
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Reviews Section */}
      <Box sx={{ width: '100%', bgcolor: '#111', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ mb: 2, textAlign: 'center' }}>Voices of the Community</Typography>
          <Typography variant="body1" sx={{ mb: 8, textAlign: 'center', color: 'text.secondary' }}>
            Real stories from people who rely on Asus gear every day.
          </Typography>
          <Grid container spacing={3} justifyContent="center">
            {REVIEWS.map((rev, idx) => (
              <Grid item key={idx} xs={12} md={4} sx={{ display: 'flex' }}>
                <Paper sx={{ p: 4, width: '100%', bgcolor: '#1a1a1a', borderRadius: 4 }}>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Avatar sx={{ bgcolor: 'primary.main', fontWeight: 'bold' }}>{rev.avatar}</Avatar>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>{rev.name}</Typography>
                      <Stack direction="row" spacing={0.5}>
                        {[...Array(rev.rating)].map((_, i) => <StarIcon key={i} sx={{ fontSize: 16, color: '#FFC107' }} />)}
                      </Stack>
                    </Box>
                  </Stack>
                  <Typography variant="body1" sx={{ fontStyle: 'italic', lineHeight: 1.8 }}>"{rev.text}"</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Mission Statement */}
      <Container maxWidth="md" sx={{ py: 15, textAlign: 'center' }}>
        <FavoriteIcon color="primary" sx={{ fontSize: 50, mb: 3 }} />
        <Typography variant="h3" gutterBottom>More Than Just Pixels</Typography>
        <Typography variant="h6" color="text.secondary" sx={{ lineHeight: 1.8 }}>
          At the Asus Shop, we honostly believe tech should be an extension of who you are. Whether you’re a late-night gamin fan, a digital nomad, or just a pro creator, our goal is to help you find the companion you need to achieve your best.
        </Typography>
      </Container>
    </Box>
  );

  const CheckoutPage = () => {
    const [step, setStep] = useState(0);
    const steps = ['Shipping', 'Payment', 'Review'];

    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => setView('HOME')} sx={{ mb: 4 }}>Back to Store</Button>
        <Typography variant="h3" sx={{ fontWeight: 900, mb: 4 }}>Almost Yours...</Typography>
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <Stepper activeStep={step} orientation={isMobile ? "vertical" : "horizontal"} sx={{ mb: 5 }}>
              {steps.map((label) => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
            </Stepper>
            <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, borderRadius: 4 }}>
              {step === 0 && (
                <Stack spacing={3}>
                  <Typography variant="h5">Where should we send it?</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}><TextField fullWidth label="First Name" variant="outlined" /></Grid>
                    <Grid item xs={12} sm={6}><TextField fullWidth label="Last Name" variant="outlined" /></Grid>
                  </Grid>
                  <TextField fullWidth label="Full Address" variant="outlined" multiline rows={2} />
                  <Button variant="contained" size="large" onClick={() => setStep(1)}>Looks Good, Continue</Button>
                </Stack>
              )}
              {step === 1 && (
                <Stack spacing={3}>
                  <Typography variant="h5">Payment Details</Typography>
                  <Box sx={{ p: 3, border: '1px solid #333', borderRadius: 2 }}>
                    <Typography variant="subtitle2" color="primary" sx={{ mb: 2 }}>Secure Encrypted Payment</Typography>
                    <TextField fullWidth label="Card Number" variant="outlined" sx={{ mb: 3 }} />
                    <Grid container spacing={2}>
                      <Grid item xs={8}><TextField fullWidth label="Expiry" variant="outlined" /></Grid>
                      <Grid item xs={4}><TextField fullWidth label="CVV" variant="outlined" /></Grid>
                    </Grid>
                  </Box>
                  <Button variant="contained" size="large" onClick={() => setStep(2)}>Review Order</Button>
                </Stack>
              )}
              {step === 2 && (
                <Box textAlign="center" py={4}>
                  <CheckCircleOutlineIcon color="success" sx={{ fontSize: 80, mb: 3 }} />
                  <Typography variant="h4" gutterBottom>All Set!</Typography>
                  <Typography color="text.secondary" sx={{ mb: 4 }}>
                    We're ready to ship your order. Just click the button below.
                  </Typography>
                  <Button variant="contained" fullWidth size="large" onClick={() => { alert("Thanks for your order!"); setCart([]); setView('HOME'); }}>
                    Confirm & Pay
                  </Button>
                </Box>
              )}
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 4, borderRadius: 4, bgcolor: '#0a0a0a' }}>
              <Typography variant="h6" gutterBottom>Order Summary</Typography>
              <List>
                {cart.map((item) => (
                  <ListItem key={item.cartId} sx={{ px: 0 }}>
                    <Avatar variant="rounded" src={item.image} sx={{ width: 60, height: 60, mr: 2 }} />
                    <ListItemText primary={item.name} secondary={`₹${item.price.toLocaleString()}`} />
                  </ListItem>
                ))}
              </List>
              <Divider sx={{ my: 2 }} />
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography color="text.secondary">Subtotal</Typography>
                  <Typography>₹{cartTotal.toLocaleString()}</Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography color="text.secondary">Shipping</Typography>
                  <Typography color="success.main">FREE</Typography>
                </Stack>
                <Divider />
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="h6">Total</Typography>
                  <Typography variant="h6" color="primary">₹{(cartTotal * 1.18).toLocaleString()}</Typography>
                </Stack>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    );
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* This global style block forces the entire HTML/Body to lock width to 100% 
        and hide any horizontal overflow. This fixes the "white bar" issue on Windows.
      */}
      <GlobalStyles styles={{
        html: { width: '100%', overflowX: 'hidden' },
        body: { width: '100%', overflowX: 'hidden', margin: 0, padding: 0 }
      }} />

      {/* Main App Container */}
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', overflowX: 'hidden' }}>
        
        {/* Navigation */}
        <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid #222', bgcolor: 'rgba(8,8,8,0.9)', backdropFilter: 'blur(15px)' }}>
          <Container maxWidth="lg">
            <Toolbar disableGutters>
              {isTablet && (
                <IconButton color="inherit" onClick={() => setIsMenuOpen(true)} sx={{ mr: 1 }}>
                  <MenuIcon />
                </IconButton>
              )}
              <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 900, color: 'primary.main', cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={() => setView('HOME')}>
                ASUS<span style={{ color: '#fff', marginLeft: '4px' }}>SHOP</span>
              </Typography>
              {!isTablet && view === 'HOME' && (
                <Tabs value={activeSeries} onChange={(_, v) => setActiveSeries(v)} textColor="primary" indicatorColor="primary">
                  {['ALL', 'ROG', 'TUF', 'VIVOBOOK'].map(s => <Tab key={s} label={s} value={s} sx={{ fontWeight: 'bold' }} />)}
                </Tabs>
              )}
              <Box sx={{ flexGrow: 1 }} />
              <IconButton color="inherit" onClick={() => setIsCartOpen(true)}>
                <Badge badgeContent={cart.length} color="primary"><ShoppingCartIcon /></Badge>
              </IconButton>
            </Toolbar>
          </Container>
        </AppBar>

        {/* Drawers */}
        <Drawer anchor="left" open={isMenuOpen} onClose={() => setIsMenuOpen(false)}>
          <Box sx={{ width: 280, p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Categories</Typography>
            <Divider sx={{ mb: 2 }} />
            <List>
              {['ALL', 'ROG', 'TUF', 'VIVOBOOK'].map(s => (
                <ListItem button key={s} onClick={() => { setActiveSeries(s); setIsMenuOpen(false); }}>
                  <ListItemText primary={s === 'ALL' ? 'Everything' : s} />
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>

        <Drawer anchor="right" open={isCartOpen} onClose={() => setIsCartOpen(false)}>
          <Box sx={{ width: { xs: '100vw', sm: 400 }, p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight="bold">Your Cart</Typography>
              <IconButton onClick={() => setIsCartOpen(false)}><CloseIcon /></IconButton>
            </Stack>
            <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
              {cart.length === 0 ? (
                <Box textAlign="center" mt={10}>
                  <ShoppingCartIcon sx={{ fontSize: 60, color: '#333', mb: 2 }} />
                  <Typography color="text.secondary">Your cart feels a bit light.</Typography>
                </Box>
              ) : (
                <List>
                  {cart.map((item) => (
                    <ListItem key={item.cartId}>
                      <Avatar src={item.image} variant="rounded" sx={{ mr: 2 }} />
                      <ListItemText primary={item.name} secondary={`₹${item.price.toLocaleString()}`} />
                      <IconButton onClick={() => removeFromCart(item.cartId)} color="error"><DeleteOutlineIcon /></IconButton>
                    </ListItem>
                  ))}
                </List>
              )}
            </Box>
            {cart.length > 0 && (
              <Box sx={{ mt: 2 }}>
                <Button fullWidth variant="contained" size="large" onClick={() => { setIsCartOpen(false); setView('CHECKOUT'); }}>
                  Checkout (₹{cartTotal.toLocaleString()})
                </Button>
              </Box>
            )}
          </Box>
        </Drawer>

        {/* Content Area */}
        <Box component="main" sx={{ flexGrow: 1 }}>
          {view === 'HOME' ? <LandingPage /> : <CheckoutPage />}
        </Box>

        {/* Footer */}
        <Box sx={{ bgcolor: '#000', py: 8, borderTop: '1px solid #222' }}>
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              <Grid item xs={12} md={5}>
                <Typography variant="h6" color="primary" gutterBottom sx={{ fontWeight: 900 }}>ASUS SHOP</Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  We're a team of tech enthusiasts dedicated to bringing you the best in perfomance. Join us.
                </Typography>
                <Stack direction="row" spacing={2}>
                  <IconButton sx={{ border: '1px solid white', color: 'white' }}><InstagramIcon /></IconButton>
                  <IconButton sx={{ border: '1px solid white', color: 'white' }}><XIcon /></IconButton>
                </Stack>
              </Grid>
              <Grid item xs={6} md={3}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Support</Typography>
                <Typography variant="body2" color="text.secondary">Help Center</Typography>
                <Typography variant="body2" color="text.secondary">Order Status</Typography>
              </Grid>
              <Grid item xs={6} md={4}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Stay Updated</Typography>
                <TextField fullWidth placeholder="Email address" size="small" variant="filled" />
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Floating Action Button */}
        <Tooltip title="Need Help?" placement="left">
          <Fab color="primary" sx={{ position: 'fixed', bottom: 32, right: 32 }}>
            <ChatBubbleOutlineIcon />
          </Fab>
        </Tooltip>

      </Box>
    </ThemeProvider>
  );
}