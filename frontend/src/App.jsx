import AppRoutes from './routes/AppRoutes'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './components/layouts/ThemeContext'


const App = () => {
  return (
    <div>
      <ThemeProvider>
        <BrowserRouter>
          <AppRoutes/>
        </BrowserRouter>
      </ThemeProvider>
    </div>
  )
}

export default App
