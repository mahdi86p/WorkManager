type TodoItemProps = {
  header: string;
  description: string | null;
  headerClassName: string;
  descriptionClassName: string;
};

const TodoItem = ({
  header,
  description,
  headerClassName,
  descriptionClassName,
}: TodoItemProps) => {
  return (
    <div className="flex flex-col gap-1">
      <h3 className={headerClassName}>{header}</h3>
      <h3 className={descriptionClassName}>{description}</h3>
    </div>
  );
};

export default TodoItem;
