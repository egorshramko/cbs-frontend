import IFileLoader from "./IFileLoader";

export default class UrlFileLoader implements IFileLoader {

    private _url: string;

    constructor(url: string) {
        this._url = url;
    }

    public async getFileContent(): Promise<string> {
        
        const response = await fetch(this._url);
        if (!response.ok) {
            throw new Error("Ошибка загрузки файла по URL: " + this._url);
        }
        return response.text();

    }

}