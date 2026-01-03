import type { Field } from "../../types";
function TextField({ field, value }: { field: Field; value: string }) {
  return (
    <div
      style={{
        position: "absolute",
        left: field.x,
        top: field.y,
        width: '90%',
        transform: "translate(-50%, -50%)",
        textAlign: field.align,
        fontFamily: field.fontFamily,
        fontSize: field.fontSize
      }}
      contentEditable
      suppressContentEditableWarning
    >
      {value}
    </div>
  );
}

export default TextField;
