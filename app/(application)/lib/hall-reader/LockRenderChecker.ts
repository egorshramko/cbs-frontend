export default class LockRenderChecker {

    private _locked: boolean;
    private static instance?: LockRenderChecker;

    private constructor() {
        this._locked = false;
    }

    public static getInstance(): LockRenderChecker {
        if (!LockRenderChecker.instance) {
            LockRenderChecker.instance = new LockRenderChecker();
        }

        return LockRenderChecker.instance;
    }

    public locked(): boolean {
        return this._locked;
    }

    public lock(ms: number = 7) {
        this._locked = true;
        setTimeout(() => {
            this.unlock();
        }, ms);
    } 

    public unlock() {
        this._locked = false;
    }

}