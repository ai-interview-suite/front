type LoadingStateProps = {
  message: string;
};

export default function LoadingState({ message }: LoadingStateProps) {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-16">
      <p role="status" className="text-slate-600">
        {message}
      </p>
    </main>
  );
}
