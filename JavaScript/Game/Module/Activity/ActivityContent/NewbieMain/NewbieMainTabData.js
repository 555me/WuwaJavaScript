"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewbieMainTabData = void 0;
class NewbieMainTabData
{
    constructor(e)
    {
        this.TabId = 0;
        this.g40 = new Set;
        this.TabId = e
    }
    SetCompletedTaskIds(e)
    {
        this.g40 = new Set(e)
    }
    IsTaskCompleted(e)
    {
        return this.g40.has(e)
    }
    GetCompletedTaskIds()
    {
        return this.g40
    }
    GetCompletedTaskCount()
    {
        return this.g40.size
    }
}
exports.NewbieMainTabData = NewbieMainTabData;
//# sourceMappingURL=NewbieMainTabData.js.map
