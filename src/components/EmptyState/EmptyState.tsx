import { Card } from "../Card";
import { AppText } from "../AppText";
import { Button } from "../Button";

interface EmptyStateProps {
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <Card direction="column" padding="large" align="center">
      <AppText variant="title">{title}</AppText>
      {message ? (
        <AppText variant="caption" align="center">
          {message}
        </AppText>
      ) : null}
      {actionLabel && onAction ? (
        <Button
          title={actionLabel}
          size="small"
          onPress={onAction}
          style={{ alignSelf: "center" }}
        />
      ) : null}
    </Card>
  );
}
