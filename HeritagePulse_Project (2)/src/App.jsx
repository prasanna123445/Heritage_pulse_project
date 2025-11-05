import React, { useState, useEffect, createContext, useContext } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom'
import { AppBar, Toolbar, Button, TextField, Card, CardContent, CardMedia, Grid, Container, Typography, Box, IconButton } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { motion } from 'framer-motion'
import PLACES from './data/places'

const AppContext = createContext()
function AppProvider({children}){
  const [user,setUser] = useState(JSON.parse(localStorage.getItem('hp_user')) || null)
  const [favorites,setFavorites] = useState(JSON.parse(localStorage.getItem('hp_favs')) || [])
  useEffect(()=> localStorage.setItem('hp_user', JSON.stringify(user)), [user])
  useEffect(()=> localStorage.setItem('hp_favs', JSON.stringify(favorites)), [favorites])
  const toggleFav = id => setFavorites(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev,id])
  return <AppContext.Provider value={{user,setUser,favorites,toggleFav}}>{children}</AppContext.Provider>
}
function useApp(){ return useContext(AppContext) }

function Navbar(){
  const { user, setUser } = useApp()
  const nav = useNavigate()
  return (
    <div className='appbar'>
      <img src='https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Indian_Elephant_Elegant_Icon.png/1200px-Indian_Elephant_Elegant_Icon.png' alt='logo' className='logo-img' />
      <div>
        <Typography variant='h6' component='div' sx={{fontWeight:700}}>HeritagePulse India</Typography>
        <Typography variant='caption'>Discover culture, festivals & monuments</Typography>
      </div>
      <div className='navlinks'>
        <Button component={Link} to='/home' color='inherit'>Home</Button>
        <Button component={Link} to='/culture' color='inherit'>Culture</Button>
        <Button component={Link} to='/heritage' color='inherit'>Heritage</Button>
        <Button component={Link} to='/places' color='inherit'>Places</Button>
        <Button component={Link} to='/rubric' color='inherit'>Rubric</Button>
        {user ? <Button onClick={()=>{setUser(null); nav('/login')}} color='inherit'>Logout</Button> : <Button component={Link} to='/login' color='inherit'>Login</Button>}
      </div>
    </div>
  )
}

function Home(){
  return (
    <Container className='container'>
      <motion.div className='hero' initial={{opacity:0, y:10}} animate={{opacity:1, y:0}}>
        <Typography variant='h3' sx={{mb:1}}>Explore India's Living Heritage</Typography>
        <Typography sx={{mb:2}}>HeritagePulse India brings together monuments, festivals and cultural stories — beautifully presented and interactive.</Typography>
        <Box sx={{display:'flex',gap:2}}>
          <Button variant='contained' component={Link} to='/culture'>Culture</Button>
          <Button variant='contained' component={Link} to='/heritage'>Heritage</Button>
          <Button variant='contained' component={Link} to='/places'>Places</Button>
        </Box>
      </motion.div>
    </Container>
  )
}

function Login(){
  const [email,setEmail] = useState(''); const [password,setPassword] = useState('')
  const { setUser } = useApp(); const nav = useNavigate()
  const handle = e => { e.preventDefault(); const acc = JSON.parse(localStorage.getItem('hp_accounts')||'{}'); if(acc[email]===password){ setUser({email}); nav('/home') } else { alert('Invalid (demo). Sign up first.') } }
  return (
    <Container className='container'>
      <Card sx={{p:2}}>
        <Typography variant='h5'>Login</Typography>
        <Box component='form' onSubmit={handle} sx={{mt:2,display:'grid',gap:2}}>
          <TextField label='Email' value={email} onChange={e=>setEmail(e.target.value)} />
          <TextField label='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
          <Button type='submit' variant='contained'>Login</Button>
          <Button component={Link} to='/signup'>Create account</Button>
        </Box>
      </Card>
    </Container>
  )
}

function Signup(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('')
  const { setUser } = useApp(); const nav = useNavigate()
  const submit = e => { e.preventDefault(); const acc = JSON.parse(localStorage.getItem('hp_accounts')||'{}'); acc[email]=password; localStorage.setItem('hp_accounts', JSON.stringify(acc)); setUser({email}); nav('/home') }
  return (
    <Container className='container'>
      <Card sx={{p:2}}>
        <Typography variant='h5'>Sign up</Typography>
        <Box component='form' onSubmit={submit} sx={{mt:2,display:'grid',gap:2}}>
          <TextField label='Email' value={email} onChange={e=>setEmail(e.target.value)} />
          <TextField label='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
          <Button type='submit' variant='contained'>Create</Button>
        </Box>
      </Card>
    </Container>
  )
}

function Culture(){
  const festivals = [
    {name:'Diwali',desc:'Festival of Lights — celebrates victory of light over darkness.'},
    {name:'Holi',desc:'Festival of Colours — celebrates spring and renewal.'},
    {name:'Navratri / Dussehra',desc:'Nine nights of worship and dance — culminating in Dussehra.'},
    {name:'Pongal / Makar Sankranti',desc:'Harvest festivals across regions.'},
    {name:'Onam',desc:'Kerala harvest festival celebrating King Mahabali.'}
  ]
  return (
    <Container className='container'>
      <Typography variant='h4' sx={{mb:2}}>Ancient Festivals & Cultural Practices</Typography>
      <Grid container spacing={2}>
        {festivals.map((f,i)=>(
          <Grid item xs={12} md={4} key={i}>
            <Card sx={{p:2}}>
              <Typography variant='h6'>{f.name}</Typography>
              <Typography>{f.desc}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

function Heritage(){
  return (
    <Container className='container'>
      <Typography variant='h4' sx={{mb:2}}>Heritage Overview</Typography>
      <Typography sx={{mb:1}}>India's heritage spans millennia — rock-cut caves, temples, forts, colonial structures, stepwells and living forts. This project highlights 25 representative sites.</Typography>
    </Container>
  )
}

function Places(){
  const { favorites, toggleFav } = useApp()
  const [q,setQ] = useState('')
  const filtered = PLACES.filter(p=> p.name.toLowerCase().includes(q.toLowerCase()) || p.state.toLowerCase().includes(q.toLowerCase()))
  return (
    <Container className='container'>
      <Typography variant='h4' sx={{mb:2}}>Places & Monuments</Typography>
      <input className='search' placeholder='Search by name or state' value={q} onChange={e=>setQ(e.target.value)} />
      <Grid container spacing={2} sx={{mt:1}}>
        {filtered.map(p=>(
          <Grid item xs={12} md={4} key={p.id}>
            <Card sx={{p:1}}>
              <img src={p.image} alt={p.name} className='card-img' />
              <CardContent>
                <Typography variant='h6'>{p.name}</Typography>
                <Typography variant='caption'>{p.state}</Typography>
                <Typography sx={{mt:1}}>{p.short}</Typography>
                <Box sx={{display:'flex',justifyContent:'space-between',mt:1}}>
                  <Button component={Link} to={`/places/${p.id}`}>View</Button>
                  <Button onClick={()=>toggleFav(p.id)}>{favorites.includes(p.id)? 'Unfav':'Fav'}</Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

function PlaceDetail(){
  const { id } = useParams()
  const place = PLACES.find(p=>p.id===Number(id))
  if(!place) return <Container className='container'><Typography>Not found</Typography></Container>
  return (
    <Container className='container'>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <img src={place.image} alt={place.name} style={{width:'100%',borderRadius:8}} />
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant='h4'>{place.name}</Typography>
          <Typography variant='subtitle1'>{place.state}</Typography>
          <Typography sx={{mt:2}}>{place.details}</Typography>
          <Box sx={{mt:2}}>
            <iframe title='map' width='100%' height='300' src={`https://www.google.com/maps?q=${place.coords[0]},${place.coords[1]}&z=14&output=embed`} style={{border:0}} />
          </Box>
        </Grid>
      </Grid>
    </Container>
  )
}

function Rubric(){
  const rubric = [
    ['Component Design & Structure',10],
    ['React Hooks',10],
    ['State Management (Context API)',10],
    ['Routing & Navigation',10],
    ['API Integration',10],
    ['Data Persistence',10],
    ['UI/UX Design',10],
    ['Git & Deployment',10],
    ['Additional / Advanced Features',10]
  ]
  return (
    <Container className='container'>
      <Typography variant='h4'>SDP Project Review Rubrics</Typography>
      {rubric.map((r,i)=>(
        <Card sx={{p:2,mt:2}} key={i}><Typography variant='h6'>{r[0]} — {r[1]} marks</Typography></Card>
      ))}
      <Typography sx={{mt:2}}>Total: 100 marks</Typography>
    </Container>
  )
}

export default function App(){
  return (
    <Router>
      <AppProvider>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/home' element={<Home/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/signup' element={<Signup/>} />
          <Route path='/culture' element={<Culture/>} />
          <Route path='/heritage' element={<Heritage/>} />
          <Route path='/places' element={<Places/>} />
          <Route path='/places/:id' element={<PlaceDetail/>} />
          <Route path='/rubric' element={<Rubric/>} />
        </Routes>
        <Box className='footer'>
          <Typography variant='caption'>© HeritagePulse India</Typography>
        </Box>
      </AppProvider>
    </Router>
  )
}
