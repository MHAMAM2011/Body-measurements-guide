const menWeightTable = { 140: [42, 49], 145: [45, 53], 150: [47, 56], 155: [50, 59], 160: [53, 63], 165: [56, 66], 170: [63, 72], 175: [66, 77], 180: [70, 82], 185: [74, 87], 190: [78, 92], 195: [82, 97], 200: [86, 102] }; 
const womenWeightTable = { 140: [40, 47], 145: [43, 50], 150: [45, 53], 155: [48, 56], 160: [51, 60], 165: [54, 63], 170: [58, 67], 175: [62, 72], 180: [66, 77] };




function calculate() {



  const weight = parseInt(document.getElementById("weight").value);
  document.getElementById("weight-value").textContent = weight + " kg";
  const height = parseInt(document.getElementById("height").value);
  document.getElementById("height-value").textContent = height + " cm";
  const gender = document.getElementById("gender").value;

  if (!weight || !height) {
    document.getElementById("ideal-range").textContent =
      "Please enter height and weight";
    document.getElementById("ideal-result").textContent = "";
    return;
  }

  let minWeight, maxWeight;
  const table = gender === "male" ? menWeightTable : womenWeightTable;

  if (table[height]) {
    minWeight = table[height][0];
    maxWeight = table[height][1];
  } else {
    const heightM = height / 100;
    minWeight = Math.round(
      (gender === "male" ? 22 : 21) * heightM * heightM
    );
    maxWeight = Math.round(
      (gender === "male" ? 24.9 : 23.9) * heightM * heightM
    );
  }

  document.getElementById("ideal-range").textContent =
    `Healthy weight range: ${minWeight} – ${maxWeight} kg`;

  let message = "";

  if (weight < minWeight) {
    message = `You need to gain ${(minWeight - weight).toFixed(1)} kg`;
  } else if (weight > maxWeight) {
    message = `You need to lose ${(weight - maxWeight).toFixed(1)} kg`;
  } else {
    message = "Your weight is within the healthy range 👌";
  }

  document.getElementById("ideal-result").textContent = message;
}

