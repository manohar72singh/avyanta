import { useEffect, useState } from "react";
import {
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Stack,
} from "@mui/material";
import HotelForm from "./HotelForm";
import * as api from "../../services/hotelApi";

export default function HotelsPage() {
  const [hotels, setHotels] = useState([]);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const loadHotels = async () => {
    const res = await api.getHotels();
    setHotels(res.data);
  };

  useEffect(() => {
    loadHotels();
  }, []);

  const handleDelete = async (id) => {
    await api.deleteHotel(id);
    loadHotels();
  };

  return (
    <>
      <Stack direction="row" justifyContent="space-between" mb={2}>
        <h2>Hotels</h2>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Add Hotel
        </Button>
      </Stack>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {hotels.map((h) => (
            <TableRow key={h.id}>
              <TableCell>{h.name}</TableCell>
              <TableCell>{h.location}</TableCell>
              <TableCell>₹{h.price_per_night}</TableCell>
              <TableCell>
                <Button onClick={() => { setSelected(h); setOpen(true); }}>
                  Edit
                </Button>
                <Button color="error" onClick={() => handleDelete(h.id)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {open && (
        <HotelForm
          open={open}
          setOpen={setOpen}
          selected={selected}
          refresh={loadHotels}
        />
      )}
    </>
  );
}
