export default interface IFileLoader {
    getFileContent(): Promise<string>;
}