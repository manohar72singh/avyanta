import { useState, useEffect } from "react";
import {
  Dialog,
  TextField,
  Button,
  Stack,
} from "@mui/material";
import * as api from "../../services/hotelApi";

export default function HotelForm({ open, setOpen, selected, refresh }) {
  const [form, setForm] = useState({
    slug: "",
    name: "",
    description: "",
    image: "",
    location: "",
    price_per_night: "",
  });

  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (selected)
      await api.updateHotel(selected.id, form);
    else
      await api.createHotel(form);

    refresh();
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)}>
      <Stack spacing={2} sx={{ p: 3, width: 400 }}>
        {Object.keys(form).map((k) => (
          <TextField
            key={k}
            name={k}
            label={k}
            value={form[k]}
            onChange={handleChange}
            multiline={k === "description"}
          />
        ))}

        <Button variant="contained" onClick={handleSubmit}>
          Save
        </Button>
      </Stack>
    </Dialog>
  );
}
