interface StatusMessageProps {
  message: string;
  type?: 'loading' | 'error' | 'empty';
}

function StatusMessage({
  message,
  type = 'empty',
}: StatusMessageProps) {
  return (
    <p
      className={`status-message status-${type}`}
      role={type === 'error' ? 'alert' : 'status'}
    >
      {message}
    </p>
  );
}

export default StatusMessage;
