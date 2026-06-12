export default function GuestsDropdown({ data, setData }) {
  const update = (i, key, val) => {
    const copy = [...data];
    copy[i][key] = Math.max(0, copy[i][key] + val);
    setData(copy);
  };

  return (
    <div className="w-[320px] font-[Arial]">
      <h3 className="text-xl mb-4 font-[Times_New_Roman] uppercase">
        Rooms & Guests
      </h3>

      {data.map((room, i) => (
        <div key={i} className="mb-4 border-b pb-3">
          <p className="text-sm mb-2">Room {i + 1}</p>

          <div className="flex justify-between">
            <span>Adults</span>
            <div className="flex gap-3">
              <button onClick={() => update(i, "adults", -1)}>-</button>
              {room.adults}
              <button onClick={() => update(i, "adults", 1)}>+</button>
            </div>
          </div>

          <div className="flex justify-between mt-2">
            <span>Children</span>
            <div className="flex gap-3">
              <button onClick={() => update(i, "children", -1)}>-</button>
              {room.children}
              <button onClick={() => update(i, "children", 1)}>+</button>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={() => setData([...data, { adults: 2, children: 0 }])}
        className="text-[#3B2C26] text-sm uppercase tracking-widest"
      >
        Add More Rooms
      </button>
    </div>
  );
}
