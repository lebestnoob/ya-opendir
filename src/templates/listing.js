import style from "./style.js";
import script from "./script.js";

const template = async (path = String, content) => {
	let pathname = path;
	let divStyle = `style = "display:none"`;
	if (pathname != "/") {
		if (pathname.endsWith("/")) {
			pathname = pathname.slice(0, -1);
		}
		pathname = pathname.replace(/[^/]+$/, "");
		divStyle = "";
	}
	return `<!DOCTYPE html>
		<html>
			<head>
				<meta name="color-scheme" content="light dark" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<title>Index of ${decodeURIComponent(path)}</title>
				<style>
					${style()}
				</style>
			</head>
			<body>
				<h1>Index of ${decodeURIComponent(path)}</h1>
				<div id="parentDirLinkBox" ${divStyle}>
					<a id="parentDirLink" class="icon up" href="${pathname}">
						<span id="parentDirText">[previous directory]</span>
					</a>
				</div>
				<table>
					<thead>
						<tr class="header" id="theader">
							<th id="nameColumnHeader" tabindex="0" role="button">Name</th>
							<th
								id="sizeColumnHeader"
								class="detailsColumn"
								tabindex="0"
								role="button">
								Size
							</th>
							<th
								id="dateColumnHeader"
								class="detailsColumn"
								tabindex="0"
								role="button">
								Date Modified
							</th>
						</tr>
					</thead>
					<tbody id="tbody">
						${content}
					</tbody>
				</table>
				<script>
					${script()}
				</script>
			</body>
		</html>`;
};

export default template;
