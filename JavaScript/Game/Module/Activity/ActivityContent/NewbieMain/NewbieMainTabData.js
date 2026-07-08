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
        this.k30 = new Set;
        this.TabId = e
    }
    SetCompletedTaskIds(e)
    {
        this.k30 = new Set(e)
    }
    IsTaskCompleted(e)
    {
        return this.k30.has(e)
    }
    GetCompletedTaskIds()
    {
        return this.k30
    }
    GetCompletedTaskCount()
    {
        return this.k30.size
    }
}
exports.NewbieMainTabData = NewbieMainTabData;
//# sourceMappingURL=NewbieMainTabData.js.map
