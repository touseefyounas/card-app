import type { Template } from '../../types';
import TextField from './TextField';
function CardCanvas({ template, values }: { template: Template; values: { [key: string]: string } }) {
  return (
    <div
      className="card-canvas"
      style={{
        position: 'relative', // This creates the positioning context
        width: template.size.width,
        height: template.size.height,
        backgroundImage: `url(${template.background})`,
        backgroundSize: 'cover', // Ensures background image covers the container
        backgroundPosition: 'center', // Centers the background image
        backgroundRepeat: 'no-repeat' // Prevents image repetition
      }}
    >
      {Object.entries(template.fields).map(([key, field]) => (
        <TextField
          key={key}
          field={field}
          value={values[key]}
        />
      ))}
    </div>
  );
}

export default CardCanvas;
