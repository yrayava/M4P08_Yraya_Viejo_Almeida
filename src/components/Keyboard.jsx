import Button from "./Button";

const FILA_1 = ['q','w','e','r','t','y','u','i','o','p'];
const FILA_2 = ['a','s','d','f','g','h','j','k','l','ñ'];
const FILA_3 = ['z','x','c','v','b','n','m'];

function Keyboard ({ onKeyPress, onDelete}) {
    return (
        <div className="keyboard">
            <div className="fila">
                {FILA_1.map(letra => (
                    <Button
                    key={letra}
                    label={letra}
                    onClick={()=> onKeyPress(letra)}
                    />
                ))}
            </div>

             <div className="fila">
                {FILA_2.map(letra => (
                    <Button
                    key={letra}
                    label={letra}
                    onClick={()=> onKeyPress(letra)}
                    />
                ))}
            </div>

             <div className="fila">
                {FILA_3.map(letra => (
                    <Button
                    key={letra}
                    label={letra}
                    onClick={()=> onKeyPress(letra)}
                    />
                ))}

                <Button label= "espacio" onClick={()=> onKeyPress(' ')} tipo="espacio" />
                <Button label= "retroceso" onClick={onDelete} tipo="borrar" />
            </div>

        </div>
    );
}
export default Keyboard;