"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineBranchPageData = void 0;
const QuestMultiLineConfig_1 = require("../QuestMultiLineConfig");
QuestMultiLineBranchData_1 = require("./QuestMultiLineBranchData");
class QuestMultiLineBranchPageData
{
    constructor(t)
    {
        this.Lo = void 0;
        this.vbp = void 0;
        this.Lo = QuestMultiLineConfig_1.QuestMultiLineConfig.GetBranchPageConfigById(t.s5n);
        this.vbp = [];
        for (const i of this.Branch)
        {
            var e = new QuestMultiLineBranchData_1.QuestMultiLineBranchData(i);
            this.vbp.push(e);
            e.BranchId === t.cCp ? e.State = 1 : t.dCp.includes(e.BranchId) && (e.State = 2)
        }
    }
    get Id()
    {
        return this.Lo.Id
    }
    get Branch()
    {
        return this.Lo.Branch
    }
    get QuestNodes()
    {
        return this.Lo.QuestNodes
    }
    get BranchData()
    {
        return this.vbp
    }
}
exports.QuestMultiLineBranchPageData = QuestMultiLineBranchPageData;
//# sourceMappingURL=QuestMultiLineBranchPageData.js.map
