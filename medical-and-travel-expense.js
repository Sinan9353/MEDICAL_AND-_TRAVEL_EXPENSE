
const prescriptionDrugs = [];
const addPrescriptionButton = document.getElementById("addPrescription");
const prescriptionBody = document.getElementById("prescriptionBody");
addPrescriptionButton.addEventListener("click", addPrescription);

function addPrescription() {
  const drugName = document.getElementById("drugName").value.trim();
  const purchaseDate = document.getElementById("purchaseDate").value;
  const prescriptionDate = document.getElementById("prescriptionDate").value;
  const doctor = document.getElementById("doctor").value.trim();
  const amount = document.getElementById("amount").value;

  if (drugName === "" || purchaseDate === "" || prescriptionDate === "" || doctor === "" || amount === "") {
    alert("Please fill all fields.");
    return;
  }

 
  const prescription = {
    drugName: drugName,
    purchaseDate: purchaseDate,
    prescriptionDate: prescriptionDate,
    doctor: doctor,
    amount: amount
  };


  prescriptionDrugs.push(prescription);


  displayPrescription();

  clearPrescription();
}

function displayPrescription() {
  
  prescriptionBody.innerHTML = "";

  
  prescriptionDrugs.forEach(function(item) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.drugName}</td>
      <td>${item.purchaseDate}</td>
      <td>${item.prescriptionDate}</td>
      <td>${item.doctor}</td>
      <td>$${item.amount}</td>
    `;
    prescriptionBody.appendChild(row);
  });
}

function clearPrescription() {
  document.getElementById("drugName").value = "";
  document.getElementById("purchaseDate").value = "";
  document.getElementById("prescriptionDate").value = "";
  document.getElementById("doctor").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("drugName").focus();
}

const otcDrugs = [];
const addOTCButton = document.getElementById("addOTC");
const otcBody = document.getElementById("otcBody");

addOTCButton.addEventListener("click", addOTC);

function addOTC() {
  const drugName = document.getElementById("otcDrugName").value.trim();
  const purchaseDate = document.getElementById("otcPurchaseDate").value;
  const amount = document.getElementById("otcAmount").value;
  const sellerName = document.getElementById("sellerName").value.trim();
  const reason = document.getElementById("reason").value.trim();

  if (drugName === "" || purchaseDate === "" || amount === "" || sellerName === "" || reason === "") {
    alert("Please fill all fields.");
    return;
  }

  const otcDrug = {
    drugName: drugName,
    purchaseDate: purchaseDate,
    amount: amount,
    sellerName: sellerName,
    reason: reason
  };

  otcDrugs.push(otcDrug);
  displayOTC();
  clearOTC();
}

function displayOTC() {
  otcBody.innerHTML = "";
  otcDrugs.forEach(function(item) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.drugName}</td>
      <td>${item.purchaseDate}</td>
      <td>$${item.amount}</td>
      <td>${item.sellerName}</td>
      <td>${item.reason}</td>
    `;
    otcBody.appendChild(row);
  });
}

function clearOTC() {
  document.getElementById("otcDrugName").value = "";
  document.getElementById("otcPurchaseDate").value = "";
  document.getElementById("otcAmount").value = "";
  document.getElementById("sellerName").value = "";
  document.getElementById("reason").value = "";
  document.getElementById("otcDrugName").focus();
}


const medicalSupplies = [];
const addSupplyButton = document.getElementById("addSupply");
const supplyBody = document.getElementById("supplyBody");

addSupplyButton.addEventListener("click", addMedicalSupply);

function addMedicalSupply() {
  const itemName = document.getElementById("itemName").value.trim();
  const itemDate = document.getElementById("itemDate").value;
  const prescribed = document.getElementById("prescribed").value;
  const itemAmount = document.getElementById("itemAmount").value;
  const itemSeller = document.getElementById("itemSeller").value.trim();

  if (itemName === "" || itemDate === "" || prescribed === "" || itemAmount === "" || itemSeller === "") {
    alert("Please fill all fields.");
    return;
  }

  const supply = {
    itemName: itemName,
    itemDate: itemDate,
    prescribed: prescribed,
    itemAmount: itemAmount,
    itemSeller: itemSeller
  };

  medicalSupplies.push(supply);
  displayMedicalSupplies();
  clearMedicalSupplies();
}

function displayMedicalSupplies() {
  supplyBody.innerHTML = "";
  medicalSupplies.forEach(function(item) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.itemName}</td>
      <td>${item.itemDate}</td>
      <td>${item.prescribed}</td>
      <td>$${item.itemAmount}</td>
      <td>${item.itemSeller}</td>
    `;
    supplyBody.appendChild(row);
  });
}

function clearMedicalSupplies() {
  document.getElementById("itemName").value = "";
  document.getElementById("itemDate").value = "";
  document.getElementById("prescribed").selectedIndex = 0;
  document.getElementById("itemAmount").value = "";
  document.getElementById("itemSeller").value = "";
  document.getElementById("itemName").focus();
}


const parkingExpenses = [];
const addParkingButton = document.getElementById("addParking");
const parkingBody = document.getElementById("parkingBody");

addParkingButton.addEventListener("click", addParkingExpense);

function addParkingExpense() {
  const parkingAddress = document.getElementById("parkingAddress").value.trim();
  const parkingDate = document.getElementById("parkingDate").value;
  const parkingAmount = document.getElementById("parkingAmount").value;
  const meterNumber = document.getElementById("meterNumber").value.trim();

  if (parkingAddress === "" || parkingDate === "" || parkingAmount === "" || meterNumber === "") {
    alert("Please fill all fields.");
    return;
  }

  const parking = {
    parkingAddress: parkingAddress,
    parkingDate: parkingDate,
    parkingAmount: parkingAmount,
    meterNumber: meterNumber
  };

  parkingExpenses.push(parking);
  displayParkingExpenses();
  clearParkingFields();
}

function displayParkingExpenses() {
  parkingBody.innerHTML = "";
  parkingExpenses.forEach(function(item) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.parkingAddress}</td>
      <td>${item.parkingDate}</td>
      <td>$${item.parkingAmount}</td>
      <td>${item.meterNumber}</td>
    `;
    parkingBody.appendChild(row);
  });
}

function clearParkingFields() {
  document.getElementById("parkingAddress").value = "";
  document.getElementById("parkingDate").value = "";
  document.getElementById("parkingAmount").value = "";
  document.getElementById("meterNumber").value = "";
  document.getElementById("parkingAddress").focus();
}


const mileageRecords = [];
const addMileageButton = document.getElementById("addMileage");
const mileageBody = document.getElementById("mileageBody");

addMileageButton.addEventListener("click", addMileage);

function addMileage() {
  const appointmentDate = document.getElementById("appointmentDate").value;
  const hospitalAddress = document.getElementById("hospitalAddress").value.trim();
  const workplaceAddress = document.getElementById("workplaceAddress").value.trim();
  const kmTravelled = document.getElementById("kmTravelled").value.trim();

  if (appointmentDate === "" || hospitalAddress === "" || workplaceAddress === "" || kmTravelled === "") {
    alert("Please fill all fields.");
    return;
  }

  const mileage = {
    appointmentDate: appointmentDate,
    hospitalAddress: hospitalAddress,
    workplaceAddress: workplaceAddress,
    kmTravelled: kmTravelled
  };

  mileageRecords.push(mileage);
  displayMileage();
  clearMileageFields();
}

function displayMileage() {
  mileageBody.innerHTML = "";
  mileageRecords.forEach(function(item) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.appointmentDate}</td>
      <td>${item.hospitalAddress}</td>
      <td>${item.workplaceAddress}</td>
      <td>${item.kmTravelled}</td>
    `;
    mileageBody.appendChild(row);
  });
}

function clearMileageFields() {
  document.getElementById("appointmentDate").value = "";
  document.getElementById("hospitalAddress").value = "";
  document.getElementById("workplaceAddress").value = "";
  document.getElementById("kmTravelled").value = "";
  document.getElementById("appointmentDate").focus();
}


const travelRecords = [];
const addTravelButton = document.getElementById("addTravel");
const travelBody = document.getElementById("travelBody");

addTravelButton.addEventListener("click", addTravel);

function addTravel() {
  const travelDate = document.getElementById("travelDate").value;
  const startingPoint = document.getElementById("startingPoint").value.trim();
  const destination = document.getElementById("destination").value.trim();
  const transportType = document.getElementById("transportType").value;
  const travelFare = document.getElementById("travelFare").value;

  if (travelDate === "" || startingPoint === "" || destination === "" || transportType === "" || travelFare === "") {
    alert("Please fill all fields.");
    return;
  }

  const travel = {
    travelDate: travelDate,
    startingPoint: startingPoint,
    destination: destination,
    transportType: transportType,
    travelFare: travelFare
  };

  travelRecords.push(travel);
  displayTravel();
  clearTravelFields();
}

function displayTravel() {
  travelBody.innerHTML = "";
  travelRecords.forEach(function(item) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.travelDate}</td>
      <td>${item.startingPoint}</td>
      <td>${item.destination}</td>
      <td>${item.transportType}</td>
      <td>$${item.travelFare}</td>
    `;
    travelBody.appendChild(row);
  });
}

function clearTravelFields() {
  document.getElementById("travelDate").value = "";
  document.getElementById("startingPoint").value = "";
  document.getElementById("destination").value = "";
  document.getElementById("transportType").selectedIndex = 0;
  document.getElementById("travelFare").value = "";
  document.getElementById("travelDate").focus();
}