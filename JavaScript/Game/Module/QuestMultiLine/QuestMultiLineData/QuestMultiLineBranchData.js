"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineBranchData = void 0;
const QuestMultiLineConfig_1 = require("../QuestMultiLineConfig");
QuestMultiLineComponentData_1 = require("./QuestMultiLineComponentData");
class QuestMultiLineBranchData
{
    constructor(t)
    {
        this.Cbp = 0;
        this.Lo = void 0;
        this.pbp = [];
        this.Lo = QuestMultiLineConfig_1.QuestMultiLineConfig.GetQuestBranchConfig(t);
        for (const i of this.Lo.Component)
        {
            var e = new QuestMultiLineComponentData_1.QuestMultiLineComponentData(i);
            this.pbp.push(e)
        }
    }
    get BranchId()
    {
        return this.Lo.Id
    }
    get Name()
    {
        return this.Lo.Name
    }
    get Icon()
    {
        return this.Lo.Icon
    }
    get Icons()
    {
        return this.Lo.Icons
    }
    get Desc()
    {
        return this.Lo.Desc
    }
    get FightingAreas()
    {
        return this.Lo.ShownAreaRoute
    }
    get Components()
    {
        return this.pbp
    }
    get State()
    {
        return this.Cbp
    }
    set State(t)
    {
        this.Cbp = t
    }
}
exports.QuestMultiLineBranchData = QuestMultiLineBranchData;
//# sourceMappingURL=QuestMultiLineBranchData.js.map
