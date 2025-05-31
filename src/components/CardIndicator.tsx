import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { SvgIconComponent } from "@mui/icons-material";

interface CardIndicatorProps {
  title: string;
  indicator: string | number | React.ReactNode;
  icon: SvgIconComponent;
}

const CardIndicator: React.FC<CardIndicatorProps> = ({
  title,
  indicator,
  icon: Icon,
}) => {
  return (
    <Card sx={{ display: "flex", alignItems: "center", p: 2 }}>
      <Box
        sx={{
          backgroundColor: "#f5f5f5",
          borderRadius: 2,
          p: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mr: 2,
        }}
      >
        <Icon sx={{ fontSize: 32, color: "text.secondary" }} />
      </Box>
      <CardContent sx={{ flex: 1, p: 0 }}>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>
        <Typography variant="h5" fontWeight="bold">
          {indicator}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default CardIndicator;
