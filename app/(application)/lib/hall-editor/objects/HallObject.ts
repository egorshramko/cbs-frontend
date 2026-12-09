import { FabricObject, Group, GroupProps } from "fabric";

export abstract class HallObject extends Group {

    constructor(
        objects: FabricObject[],
        options: Partial<GroupProps>
    ) {
        super(objects, {
            ...options,
            borderColor: "red",
            cornerColor: "red"
        });
    }

    public abstract getType(): string;

    enableReadMode(): void {
        this.selectable = false;
    }

}