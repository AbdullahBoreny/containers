export function Todo({ onClickDelete, todo, onClickComplete }) {
    return (
        <>
            {todo.done ? <div>This todo is done</div> : <div>todo isn't done</div>}
            <span>
                <button onClick={onClickDelete(todo)}> Delete </button>
                {!todo.done && <button onClick={onClickComplete(todo)}>Set as done</button>}
            </span>
        </>
    );
}