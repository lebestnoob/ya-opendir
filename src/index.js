/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npx wrangler dev src/index.js` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npx wrangler publish src/index.js --name my-worker` to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */
import { Hono } from "hono";
import {env} from "hono/adapter";
import { filesize } from "filesize";
import template from "./templates/listing.js";
import { getFiles, getDownloads } from "./fileUtils.js";
import { parseAcceptLanguage } from "intl-parse-accept-language";

const app = new Hono();

// TODO rework this into its own function
app.get("*", async (c) => {
	let { pathname, searchParams } = new URL(c.req.url);
	const {KEY} = env(c);

	const files = await getFiles({url: pathname, key: KEY});

	let content = "";

	if (searchParams.has("dl")) {
		const file = await getDownloads({url: pathname, key: KEY});

		// Get rid of wrong paths by checking if the JSON is a string and has a URL
		if (!String(file) && !file?.startsWith("https://")) {
			return c.notFound()
		}
		// Fetch the file
		let response = await fetch(file, { ...c.req });

		return response;
	}

	// TODO: make downloads possible without query parameter. Check if output is Object and only contains {})
	if (files && files?.file && files.file.startsWith("https://")) {
		let response = await fetch(files.file, { ...c.req });
		const newResponse = new Response(response.body, { ...c.req });
		newResponse.headers.delete("Content-Disposition");
		newResponse.headers.set("Content-Type", `${files.mime_type}`);
		return newResponse;
	}

	if (!Array?.isArray(files)) {
		return c.notFound();
	}

	files?.forEach(async (item) => {
		const time = new Date(item?.modified);
		const timestamp = time.getTime() / 1000;
		const language = parseAcceptLanguage(
			c.req.header("accept-language"), {
				validate: Intl.DateTimeFormat.supportedLocalesOf,
			}
		);
		const locale = new Intl.DateTimeFormat(language[0] || "en", {
			dateStyle: "short",
			timeStyle: "long",
			timeZone: c.req?.raw?.cf?.timezone ?? "UTC",
		}).format(time);

		const size = filesize(item?.size || "", { base: 2, standard: "jedec" });
		content += `<tr>`;
		content += `<td data-value="${item?.name}">`;
		if (item.type == "dir") {
			content += `<a class="icon dir" href="${item?.path}">${item?.name}/</a>`;
		} else {
			content += `<a class="icon file" href="${item?.path}">${item?.name}</a>`;
		}
		content += `</td>`;
		content += `<td class="detailsColumn" data-value="${item?.size || 0}">${
			size || ""
		}</td>`;
		content += `<td class="detailsColumn" data-value="${timestamp}">`;
		content += `${locale}`;
		content += `</td></tr>`;
	});

	return new Response(await template(pathname, content), {
		headers: {
			"Content-Type": "text/html",
		},
	});
});

app.notFound((c) => {
	return c.text('Not found.', 404)
  })

export default app;