const initialState = {
  filter: "",
  users: [
    { id: 1, name: "Alice Johnson" },
    { id: 2, name: "Bob Smith" },
    { id: 3, name: "Charlie Brown" },
    { id: 4, name: "Diana Prince" },
    { id: 5, name: "Ethan Walker" },
    { id: 6, name: "Fiona Carter" },
    { id: 7, name: "George Harrison" },
    { id: 8, name: "Hannah Lee" },
    { id: 9, name: "Isaac Miller" },
    { id: 10, name: "Julia Roberts" },
    { id: 11, name: "Kevin Martinez" },
    { id: 12, name: "Laura Davis" },
    { id: 13, name: "Michael Thompson" },
    { id: 14, name: "Nina Patel" },
    { id: 15, name: "Oliver Wilson" },
  ],
};

export default function reducer(state = initialState, action) {
  switch (action.type) {
    case "SET_FILTER":
      return { ...state, filter: action.payload };
    default:
      return state;
  }
}
