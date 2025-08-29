import { Box, Paper, Stack } from "@mui/material";

type Props = {
  title?: React.ReactNode;
  input?: React.ReactNode;
  tabs?: React.ReactNode;
  list?: React.ReactNode;
  footer?: React.ReactNode;
};

export function TodoListLayout({ title, input, footer, tabs, list }: Props) {
  return (
    <Box sx={{ margin: "0 auto", padding: 2 }}>
      <Stack spacing={2}>
        {title}
        {input}
        {tabs}
        <Paper>{list}</Paper>
        {footer}
      </Stack>
    </Box>
  );
}
