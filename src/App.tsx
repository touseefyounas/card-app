import CardCanvas from './components/editor/CardCanvas';
import Counter from './features/counter/counter';
import type { Template } from './types';
const template: Template = {
  "id": "classic-bottom-name",
  "size": { "width": 480, "height": 640 },
  "background": "https://images.unsplash.com/photo-1634055980590-1a44e5a8b3e4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "fields": {
    "names": {
      "type": "text",
      "x": 240,
      "y": 320,
      "align": "center",
      "fontSize": 48,
      "fontFamily": "Playfair Display"
    },
    "date": {
      "type": "text",
      "x": 240,
      "y": 240,
      "align": "center",
      "fontSize": 36
    }
  }
}

function App() {

  return (
    <>
    <div>
      <CardCanvas template={template} values={{ name: "John Doe", date: "January 1, 2022" }} />
      <Counter />
    </div>
    </>
  );
}

export default App;
