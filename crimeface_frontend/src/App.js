import MainNavigator from "./src/MainNavigator";
import { AuthProvider } from "./src/contexts/AuthContext";

function App() {
  return (
    <div style={{ backgroundColor: "#050d19ff", minHeight: "100vh" }}>
      <AuthProvider>
        <MainNavigator />
      </AuthProvider>
    </div>
  );
}

export default App;
