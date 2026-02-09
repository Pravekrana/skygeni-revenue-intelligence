import { Card, CardContent, Typography } from "@mui/material";

interface Props {
  title: string;
  value: string;
  subtitle?: string;
  color?: string;
}

export default function SummaryCard({
  title,
  value,
  subtitle,
  color
}: Props) {
  return (
    <Card>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>

        <Typography variant="h5" sx={{ color }}>
          {value}
        </Typography>

        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
