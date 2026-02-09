const script = () => {
	return `// Shamelessly stolen Chromium Code to sort my stolen directory browser template
	function sortTable(column) {
		var theader = document.getElementById("theader");
		var oldOrder = theader.cells[column].dataset.order || "1";
		oldOrder = parseInt(oldOrder, 10);
		var newOrder = 0 - oldOrder;
		theader.cells[column].dataset.order = newOrder;

		var tbody = document.getElementById("tbody");
		var rows = tbody.rows;
		var list = [],
			i;
		for (i = 0; i < rows.length; i++) {
			list.push(rows[i]);
		}

		list.sort(function (row1, row2) {
			var a = row1.cells[column].dataset.value;
			var b = row2.cells[column].dataset.value;
			if (column) {
				a = parseInt(a, 10);
				b = parseInt(b, 10);
				return a > b ? newOrder : a < b ? oldOrder : 0;
			}

			// Column 0 is text.
			if (a > b) return newOrder;
			if (a < b) return oldOrder;
			return 0;
		});

		// Appending an existing child again just moves it.
		for (i = 0; i < list.length; i++) {
			tbody.appendChild(list[i]);
		}
	}

	// Add event handlers to column headers.
	function addHandlers(element, column) {
		element.onclick = (e) => sortTable(column);
		element.onkeydown = (e) => {
			if (e.key == "Enter" || e.key == " ") {
				sortTable(column);
				e.preventDefault();
			}
		};
	}

	function onLoad() {
		addHandlers(document.getElementById("nameColumnHeader"), 0);
		addHandlers(document.getElementById("sizeColumnHeader"), 1);
		addHandlers(document.getElementById("dateColumnHeader"), 2);
	}

	window.addEventListener("DOMContentLoaded", onLoad);`;
};

export default script;
