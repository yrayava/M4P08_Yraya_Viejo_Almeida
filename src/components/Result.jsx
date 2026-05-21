function Result ({ texto }) {
    return (
        <div className="result">
            <input
            type="text"
            value={texto}
            readOnly
            placeholder="Empieza a escribir..."
            />
        </div>
    );
}

export default Result;