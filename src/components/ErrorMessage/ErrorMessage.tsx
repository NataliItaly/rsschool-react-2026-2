export interface ErrorMessageProps {
  readonly message: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div role="alert" className="error-message">
      {message}
    </div>
  );
}
