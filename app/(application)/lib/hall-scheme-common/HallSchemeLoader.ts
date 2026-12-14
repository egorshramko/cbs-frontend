export default interface HallSchemeLoader {
    loadSchemeFromJson(json: string): Promise<void>;
}