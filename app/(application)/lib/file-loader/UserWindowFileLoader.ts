import IFileLoader from "./IFileLoader";

export default class UserWindowFileLoader implements IFileLoader {
    public getFileContent(): Promise<string> {
        
        return new Promise<string> ((resolve, reject) => {

            const fileInput = document.createElement('input');
            fileInput.type = "file";
            fileInput.hidden = true;
            fileInput.accept = ".json";

            fileInput.addEventListener("change", async () => {
                const file = fileInput.files?.[0];

                if (!file) {
                    fileInput.remove();
                    return;
                }

                try {
                    const fileContent = await file.text();
                    resolve(fileContent);
                }
                catch (e) {
                    console.error(e);
                    reject(e);
                }
                finally {
                    fileInput.remove();
                }

            });

            document.body.appendChild(fileInput);
            fileInput.click();

        });
        
    }
}