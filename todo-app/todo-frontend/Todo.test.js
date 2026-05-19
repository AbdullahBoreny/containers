const React = require('react');
const { render, screen, fireEvent } = require('@testing-library/react');
require('@testing-library/jest-dom'); // for assertions like toBeInTheDocument
const { Todo } = require('./src/Todos/Todo'); // Adjust the path to your component file

describe('Todo Component', () => {
    // Mock functions to pass as props
    const mockOnClickDelete = jest.fn();
    const mockOnClickComplete = jest.fn();

    // Clear mocks before each test to avoid cross-test contamination
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('renders correctly when the todo is NOT done', () => {
        const incompleteTodo = { id: 1, text: 'Buy milk', done: false };

        render(
            React.createElement(Todo, {
                todo: incompleteTodo,
                onClickDelete: mockOnClickDelete,
                onClickComplete: mockOnClickComplete
            })
        );

        // Verify correct status text is displayed
        expect(screen.getByText("todo isn't done")).toBeInTheDocument();
        expect(screen.queryByText("This todo is done")).not.toBeInTheDocument();

        // Verify both buttons are present
        expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /set as done/i })).toBeInTheDocument();
    });

    test('renders correctly when the todo IS done', () => {
        const completedTodo = { id: 2, text: 'Walk the dog', done: true };

        render(
            React.createElement(Todo, {
                todo: completedTodo,
                onClickDelete: mockOnClickDelete,
                onClickComplete: mockOnClickComplete
            })
        );

        // Verify correct status text is displayed
        expect(screen.getByText("This todo is done")).toBeInTheDocument();
        expect(screen.queryByText("todo isn't done")).not.toBeInTheDocument();

        // Verify Delete button is present, but "Set as done" is hidden
        expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: /set as done/i })).not.toBeInTheDocument();
    });

    test('calls onClickDelete with the correct todo when Delete button is clicked', () => {
        const todo = { id: 1, text: 'Test Delete', done: false };

        render(
            React.createElement(Todo, {
                todo: todo,
                onClickDelete: mockOnClickDelete,
                onClickComplete: mockOnClickComplete
            })
        );

        const deleteButton = screen.getByRole('button', { name: /delete/i });
        fireEvent.click(deleteButton);

        // Verify the mock function was called exactly once with the todo object
        expect(mockOnClickDelete).toHaveBeenCalledTimes(1);
        expect(mockOnClickDelete).toHaveBeenCalledWith(todo);
    });

    test('calls onClickComplete with the correct todo when Set as done button is clicked', () => {
        const todo = { id: 1, text: 'Test Complete', done: false };

        render(
            React.createElement(Todo, {
                todo: todo,
                onClickDelete: mockOnClickDelete,
                onClickComplete: mockOnClickComplete
            })
        );

        const completeButton = screen.getByRole('button', { name: /set as done/i });
        fireEvent.click(completeButton);

        // Verify the mock function was called exactly once with the todo object
        expect(mockOnClickComplete).toHaveBeenCalledTimes(1);
        expect(mockOnClickComplete).toHaveBeenCalledWith(todo);
    });
});