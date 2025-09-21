
import LsService, { storageKey } from './services/localstorage' // sasi off

import Box from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'

const SIDEBAR_WIDTH_EXPANDED = 220
const SIDEBAR_WIDTH_COLLAPSED = 60

const AppContent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // sasi off
  // const [isLoggedIn, setIsLoggedIn] = useState(true); // sasi on
  const isMobile = useMediaQuery('(max-width:768px)');
  const sidebarWidth = sidebarOpen ? SIDEBAR_WIDTH_EXPANDED : SIDEBAR_WIDTH_COLLAPSED;

  // sasi off from here
  const user = LsService.getItem(storageKey)

  useEffect(() => {
    if (user) {
      // console.log(user);
      setIsLoggedIn(true)
    } else {
      setIsLoggedIn(false)
    }
  }, [user])
  // sasi till here

  const handleSidebarToggle = () => setSidebarOpen((open) => !open)
  const handleSidebarClose = () => setSidebarOpen(false)

  return (
    <Box sx={{ minHeight: '100vh', width: '100%', overflowX: 'hidden', background: '#fff' }}>
      {isLoggedIn && (
        <>
          <Sidebar open={sidebarOpen} onToggle={handleSidebarToggle} onClose={handleSidebarClose} />
          <Box
            sx={{
              position: 'fixed',
              top: 0,
              left: isMobile ? 0 : sidebarWidth,
              right: 0,
              zIndex: 1200,
              transition: 'left 0.3s cubic-bezier(0.4,0,0.2,1)',
            }}
          >
            <Navbar onMenuClick={handleSidebarToggle} sidebarOpen={sidebarOpen} />
          </Box>
        </>
      )}
      <Box
        sx={{
          marginLeft: isLoggedIn ? (isMobile ? 0 : `${sidebarWidth}px`) : 0,
          marginTop: isLoggedIn ? '56px' : 0,
          minHeight: isLoggedIn ? 'calc(100vh - 56px)' : '100vh',
          width: isLoggedIn
            ? isMobile
              ? '100vw'
              : `calc(100vw - ${sidebarWidth}px)`
            : '100vw',
          background: '#fff',
          transition: 'margin-left 0.3s cubic-bezier(0.4,0,0.2,1), width 0.3s cubic-bezier(0.4,0,0.2,1)',
          overflowX: 'auto',
        }}
      >
      </Box>
    </Box>
  )
}

const App = () => (
  <Router>
    <AppContent />
  </Router>
)

export default App