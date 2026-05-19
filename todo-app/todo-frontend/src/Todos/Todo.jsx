export function Todo({ onClickDelete, todo, onClickComplete }) {
    return (
        <>
            {todo.done ? <span>This todo is done</span> : <span>todo isn't done</span>}
            <span>
                <button onClick={() => onClickDelete(todo)}> Delete </button> :
                {!todo.done && <button onClick={() => onClickComplete(todo)}>Set as done</button>}
            </span>
        </>
    );
}