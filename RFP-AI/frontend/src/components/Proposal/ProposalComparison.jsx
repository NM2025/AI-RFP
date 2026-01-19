const proposals = [
    {
      vendor: "ABC Technologies",
      totalPrice: 48000,
      deliveryDays: 25,
      warranty: "2 years"
    },
    {
      vendor: "XYZ Supplies",
      totalPrice: 51000,
      deliveryDays: 30,
      warranty: "1 year"
    }
  ];
  

function ProposalComparison() {
    return (
      <div>
        <h2>Proposal Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Price</th>
              <th>Delivery</th>
              <th>Warranty</th>
            </tr>
          </thead>
          <tbody>
            {proposals.map((p) => (
              <tr key={p.vendor}>
                <td>{p.vendor}</td>
                <td>${p.totalPrice}</td>
                <td>{p.deliveryDays} days</td>
                <td>{p.warranty}</td>
              </tr>
            ))}
          </tbody>
        </table>
  
        <h3>AI Recommendation</h3>
        <p>
          ABC Technologies is recommended due to lower cost, faster delivery, and
          longer warranty.
        </p>
      </div>
    );
  }

export default ProposalComparison;