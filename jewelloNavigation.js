/*
  Jewello navigation bridge.
  In the Jewello Flutter WebView, Toaster.postMessage() sends the
  navigation command to the mobile application.
*/

function sendNavigation(message) {

    if (typeof Toaster !== "undefined" &&
        typeof Toaster.postMessage === "function") {

        Toaster.postMessage(message);

    } else {

        console.log("Preview mode:", message);

    }
}

function navigateToScheme(){sendNavigation('navigateScheme');}
function navigateToCatalogues(){sendNavigation('navigateToCatalogues');}
function navigateToQuickPurchase(){sendNavigation('navigateToQuickPurchase');}
function navigateToBankDetails(){sendNavigation('navigateBankDetails');}
function navigateToKyc(){sendNavigation('navigateKyc');}
function navigateToRate(){sendNavigation('navigateRate');}
function navigateSchemeRecords(){sendNavigation('navigateSchemeRecords');}
function navigateToCustomerCard(){sendNavigation('navigateCustomerCard');}
function navigateToTransactionHistory(){sendNavigation('navigateTransactionHistory');}
function navigateToMyOrder(){sendNavigation('navigateToMyOrder');}
function navigateToUserProfile(){sendNavigation('navigateToUserProfile');}
function navigateToDigitalGold(){sendNavigation('navigateToDigitalGold');}
function navigateToPanchang(){sendNavigation('navigateToPanchang');}
function navigateToFeedback(){sendNavigation('navigateToFeedback');}
function navigateToSetting(){sendNavigation('navigateToSetting');}
function navigateToHomePage(){sendNavigation('navigateToHomePage');}
function navigateToNotification(){sendNavigation('navigateToNotification');}
function navigateToLogout(){sendNavigation('navigateToLogout');}
