import { Alert } from "@mantine/core";

interface ErrorMessageProps {
  message?: string;
}

export function ErrorMessage({
  message = "Could not load games. Try again later.",
}: ErrorMessageProps) {
  return <Alert color="red">{message}</Alert>;
}
