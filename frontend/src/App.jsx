import AppRoutes from './routes/AppRoutes'
import { ThemeProvider } from './components/layouts/ThemeContext'


// Router: BrowserRouter in the browser, StaticRouter when pages are pre-built.
const App = ({ Router, routerProps }) => {
  return (
    <div>
      <ThemeProvider>
        <Router {...routerProps}>
          <AppRoutes/>
        </Router>
      </ThemeProvider>
    </div>
  )
}

export default App
