import { GridPattern } from "./GridPatternProps";
import { Navbar } from "./Navbar";

export default function App() {
    return (
        <div className="page">
            <div className="page-grid">
                <GridPattern />
            </div>
            <div className="page-content">
                <Navbar />
                <h2 className="heading">Test</h2>
            </div>
        </div>
    );
}
