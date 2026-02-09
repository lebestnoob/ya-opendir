const getDownloads = async ({url, key}) => {
	const APIRoot =
		"https://cloud-api.yandex.net/v1/disk/public/resources/download";
	const path = decodeURIComponent(url.url || "/");

	const API = `${APIRoot}?public_key=${encodeURIComponent(key)}&path=${path}`;

	try {
		const response = await fetch(API);
		const data = await response.json();
		if ("error" in (await data)) {
			throw new Error(`No files found at ${path}!`);
		}
		const items = data.href;
		return items;
	} catch (e) {
		console.error(e);
	}
};

const getFiles = async ({url, key}) => {
	const APIRoot = "https://cloud-api.yandex.net/v1/disk/public/resources";
	const fields = "_embedded,file,mime_type";
	const limit = "100";
	const path = decodeURIComponent(url || "/");

	const API = `${APIRoot}?public_key=${encodeURIComponent(
		key
	)}&fields=${fields}&path=${path}&limit=${limit}`;

	try {
		const response = await fetch(API);
		const data = await response.json();
		if ("error" in (await data)) {
			throw new Error(`No files found at ${path}!`);
		}
		const items = await data?._embedded?.items;
		const file = await data?.file;
		const mime = await data?.mime_type;
		return items || { file: file, mime_type: mime };
	} catch (e) {
		console.error(e);
	}
};

export { getFiles, getDownloads };
