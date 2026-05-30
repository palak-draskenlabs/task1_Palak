function DashboardCards() {
  const cards = [
    {
      title: "Total Customers",
      value: "1,245",
    },
    {
      title: "Revenue",
      value: "$18,450",
    },
    {
      title: "Pending Leads",
      value: "89",
    },
    {
      title: "Completed Deals",
      value: "320",
    },
  ];

  return (
    <div className="cards-container">
      {cards.map((card, index) => (
        <div className="card" key={index}>
          <h3>{card.title}</h3>
          <p>{card.value}</p>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;