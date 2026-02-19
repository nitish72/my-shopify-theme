function formatIndianCurrency2(amount) {
  let num = amount.toString();
  let lastThree = num.substring(num.length - 3);
  let otherNumbers = num.substring(0, num.length - 3);

  if (otherNumbers !== "") {
    lastThree = "," + lastThree;
  }

  // Adding commas to the rest of the string
  otherNumbers = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",");

  return otherNumbers + lastThree;
}

// Function to update the content in the target div
function updateProductRightContent() {
  // Get the element matching the selector
  var element = document.querySelector(".price-item");

  if (element) {
    // Get the text content of the element
    var content = element.textContent;
    var numericString = content.replace("₹ ", "").replace(",", "");

    // Convert the numeric string to a number
    var originalAmount = parseFloat(numericString);

    // Calculate 2.5% of the original amount
    var percentageToAdd = originalAmount * 0.025;

    // Calculate the new amount after adding 2.5%
    var newAmount = Math.round(originalAmount + percentageToAdd);
    // var newAmount = Math.round(originalAmount + percentageToAdd);
    var formattedAmount = formatIndianCurrency2(newAmount);
    // var targetDiv = document.querySelector(".text-var-price");
    var currentPrice = document.querySelector(".currentPrice");
    var currentPrice2 = document.querySelector(".currentPrice2");
    var currentPrice2BB = document.querySelector(".currentPrice2BB");
    var amazonCurrentPrice = document.querySelector(".amazonCurrentPrice");
    var amazonCurrentPrice2 = document.querySelector(".amazonCurrentPrice2");
    var currentPriceBlockBBPrice = document.querySelector(
      ".currentPriceBlockBBPrice"
    );
    var amazonCurrentPrice2BB = document.querySelector(
      ".amazonCurrentPrice2BB"
    );
    var dif = document.querySelector(".dif");
    var difBB = document.querySelector(".difBB");
    var totalSavedBlock = document.querySelector(".total-saved-block");
    var totalSavedBlockBB = document.querySelector(".total-saved-block-BB");
    // if (targetDiv) {
    //   // Update the innerHTML of the target div with the content
    //   targetDiv.innerHTML = "₹ " + formattedAmount;
    // }

    if (currentPrice) {
      // Update the innerHTML of the target div with the content
      currentPrice.innerHTML = parseInt(numericString);
      currentPrice2.innerHTML = parseInt(numericString);
      currentPrice2BB.innerHTML = parseInt(numericString);
      currentPriceBlockBBPrice.innerHTML = "₹" + parseInt(0.5 * numericString);
    }
    if (amazonCurrentPrice) {
      // Update the innerHTML of the target div with the content
      amazonCurrentPrice.innerHTML = numericString;
      amazonCurrentPrice2.innerHTML = numericString;
      amazonCurrentPrice2BB.innerHTML = numericString;
    }
    if (dif) {
      dif.innerHTML = numericString - numericString;
      difBB.innerHTML = numericString - numericString;
      totalSavedBlock.innerHTML =
        "₹ " + parseInt(parseInt(dif.textContent) + 1500 + 1909) + " Saved!";
      totalSavedBlockBB.innerHTML =
        "₹ " +
        parseInt(
          parseInt(difBB.textContent) + 1500 + 1909 + 0.5 * numericString
        ) +
        " Saved!";
    }
  }
}

function toggleRadio2() {
  const buybackText = document.querySelector(".buyback-text-2");
  const buybackRow = document.querySelector(".buyback-row");
  var savingResult = document.querySelector(".saving-result");
  var savingResult2 = document.querySelector(".saving-result-2");
  var amazonCurrentPrice = document.querySelector(".amazonCurrentPrice");
  var currentPrice = document.querySelector(".currentPrice");
  var content1 = amazonCurrentPrice?.textContent;
  var content2 = currentPrice?.textContent;
  var numACP = parseInt(content1);
  var numCP = parseInt(content2);
  var withoutBuyback = numACP - numCP + 1500 + 1909;
  var withBuyback = numACP - numCP + 1500 + 1909 + numCP * 0.5;

  // savingResult.style.display = "flex";
  // savingResult2.style.display = "flex";
  // buybackText.style.display = "inline-block"; // Show the buyback text
  if (buybackText) {
    buybackText.innerHTML = "₹" + withoutBuyback;
    console.log(">>>>>>>>>>>" + buybackText.textContent);
  }

  // buybackRow.style.display = "none";
}
// Function to create and configure the MutationObserver
function setupObserver() {
  // Select the element to observe
  var targetNode = document.querySelector(".price-item");

  if (!targetNode) return;
  // Callback function to execute when mutations are observed
  var observerCallback = function (mutationsList, observer) {
    for (var mutation of mutationsList) {
      if (mutation.type === "childList" || mutation.type === "characterData") {
        // Update content when mutation detected
        updateProductRightContent();
        toggleRadio2();
        break;
      }
    }
  };

  // Create an observer instance
  var observer = new MutationObserver(observerCallback);

  // Configuration of the observer
  var config = { subtree: true, childList: true, characterData: true };

  // Start observing the target node for configured mutations
  observer.observe(targetNode, config);

  // Initial update
  updateProductRightContent();
  toggleRadio2();
}

// Run setupObserver function when DOM content is loaded
document.addEventListener("DOMContentLoaded", function () {
  setupObserver();
});

// Modal
document.addEventListener("DOMContentLoaded", function () {
  const knowHowLink = document.querySelector(".saving-result-2 a");
  const modal = document.getElementById("infoModal");
  const closeModalBtn = document.getElementById("closeModal");

  knowHowLink?.addEventListener("click", function (event) {
    event.preventDefault(); // Prevent default anchor behavior
    modal.style.display = "block"; // Show the modal
  });

  closeModalBtn?.addEventListener("click", function () {
    modal.style.display = "none"; // Hide the modal
  });

  // Optional: Close the modal when clicking outside of it
  modal?.addEventListener("click", function (event) {
    if (event.target === modal) {
      modal.style.display = "none"; // Hide the modal
    }
  });
});

function toggleTable2(radio) {
  const withoutBBBlock = document.getElementById("withoutBBBlock");
  const withBBBlock = document.getElementById("withBBBlock");

  if (radio?.value === "1") {
    withoutBBBlock.style.display = "block";
    withBBBlock.style.display = "none";
  } else {
    if (withoutBBBlock) withoutBBBlock.style.display = "none";
    if (withBBBlock) withBBBlock.style.display = "block";
  }
}

// Initial setup to ensure the correct div is displayed on page load
document.addEventListener("DOMContentLoaded", () => {
  toggleTable2(document.querySelector('input[name="tableToggle2"]:checked'));
});
