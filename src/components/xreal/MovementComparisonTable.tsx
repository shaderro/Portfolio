export function MovementComparisonTable() {
  return (
    <table className="xreal-movement-table" aria-label="Window movement comparison">
      <colgroup><col className="movement-type" /><col className="movement-velocity" /><col /></colgroup>
      <thead><tr><th scope="col">Movement type</th><th scope="col">Window velocity</th><th scope="col">User action &amp; window behavior</th></tr></thead>
      <tbody>
        <tr><th scope="row">Static Adjustment</th><td>Low window velocity</td><td>User is only adjusting the position</td></tr>
        <tr><th scope="row">Follow-Along Movement</th><td>High window velocity</td><td>User is moving while dragging the window<br />Window follows the user while maintaining relative distance</td></tr>
      </tbody>
    </table>
  );
}
