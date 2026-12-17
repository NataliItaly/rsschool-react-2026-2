import './errorTest.css';

interface ErrorTestProps {
  readonly shouldThrow: boolean;
}

export default function ErrorTest({ shouldThrow }: ErrorTestProps) {
  if (shouldThrow) {
    throw new Error('Test error from ErrorTest');
  }

  return (
    <div className="error-test">
      <p>This is a test component for ErrorBoundary.</p>
    </div>
  );
}
