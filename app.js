$(document).ready(function () {

  // 1. REST API Style AJAX Call for Announcements
  if ($("#announcementList").length) {
    $.ajax({
      url: "announcements.json",
      method: "GET",
      success: function (data) {
        data.value.forEach(function (item) {
          $("#announcementList").append("<li><b>" + item.Title + "</b> (" + item.Created + ")</li>");
        });
      }
    });
  }

  // 2. Group-Based & Page-Level Permissions Function
  function checkPermission(group) {
    $("#addBtn, #hrBtn, #itBtn, #financeSecret").hide();

    if (group === "HR Team") {
      $("#addBtn, #hrBtn, #financeSecret").show();
    } else if (group === "IT Team") {
      $("#addBtn, #itBtn, #financeSecret").show();
    }
  }

  // Remember selected group across pages
  var currentGroup = localStorage.getItem("selectedGroup") || "Employees";
  $("#groupSelect").val(currentGroup);
  checkPermission(currentGroup);

  // Change permissions when dropdown changes
  $("#groupSelect").change(function () {
    var chosenGroup = $(this).val();
    localStorage.setItem("selectedGroup", chosenGroup);
    checkPermission(chosenGroup);
  });

});
