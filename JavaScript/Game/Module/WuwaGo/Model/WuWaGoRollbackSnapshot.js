"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoRollbackSnapshot = void 0;
class WuWaGoRollbackSnapshot
{
    constructor(t, e)
    {
        this.Round = t;
        this.fK0 = e
    }
    static CreateFromCaptures(t, e)
    {
        return new WuWaGoRollbackSnapshot(t, e)
    }
    get Size()
    {
        return this.fK0.size
    }
    GetCaptures()
    {
        return Array.from(this.fK0.values())
    }
    RestoreToGameData(t)
    {
        t.Round = this.Round;
        for (var [, e] of this.fK0) e.Restore()
    }
}
exports.WuWaGoRollbackSnapshot = WuWaGoRollbackSnapshot;
//# sourceMappingURL=WuWaGoRollbackSnapshot.js.map
