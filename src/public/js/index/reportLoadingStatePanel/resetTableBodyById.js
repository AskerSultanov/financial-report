var resetTableBodyById = (tableBodyId) => {
  var tableBody = document.getElementById(tableBodyId);

  tableBody?.remove();
};

export default resetTableBodyById;
