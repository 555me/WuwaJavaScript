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
        this.C40 = new Set;
        this.TabId = e
    }
    SetCompletedTaskIds(e)
    {
        this.C40 = new Set(e)
    }
    IsTaskCompleted(e)
    {
        return this.C40.has(e)
    }
    GetCompletedTaskIds()
    {
        return this.C40
    }
    GetCompletedTaskCount()
    {
        return this.C40.size
    }
}
exports.NewbieMainTabData = NewbieMainTabData;
//# sourceMappingURL=NewbieMainTabData.js.map
