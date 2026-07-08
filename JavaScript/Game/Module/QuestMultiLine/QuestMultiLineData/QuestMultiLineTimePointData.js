"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineTimePointData = void 0;
const QuestMultiLineConfig_1 = require("../QuestMultiLineConfig");
QuestMultiLineBranchPageData_1 = require("./QuestMultiLineBranchPageData");
QuestMultiLineComponentData_1 = require("./QuestMultiLineComponentData");
class QuestMultiLineTimePointData
{
    constructor(t)
    {
        this.Mne = 0;
        this.ybp = !1;
        this.Sbp = void 0;
        this.Mbp = void 0;
        this.Ebp = void 0;
        this.Ibp = new Map;
        this.Tbp = new Map;
        this.Lo = void 0;
        this.Lo = t;
        this.Mne = t.Id
    }
    RefreshUnComponentGroups(t)
    {
        this.Sbp = [];
        for (const e of this.ComponentGroup) t.get(e) && this.Sbp.push(e);
        this.Rbp()
    }
    get FightAreas()
    {
        var t = [];
        for (const e of this.Tbp.keys()) t.push(e);
        return t
    }
    get UnlockComponentArray()
    {
        var t = [];
        for (const e of this.Ibp.values()) t.push(e);
        return t
    }
    get UnlockComponent()
    {
        return this.Ibp
    }
    get UnlockComponents()
    {
        var t = [];
        for (const e of this.Ibp.values()) t.push(e);
        return t
    }
    get FightingAreaMap()
    {
        return this.Tbp
    }
    get IsUnLock()
    {
        return this.ybp
    }
    set IsUnLock(t)
    {
        this.ybp = t
    }
    get Id()
    {
        return this.Mne
    }
    get Name()
    {
        return this.Lo.Name
    }
    get NameBottom()
    {
        return this.Lo.NameBottom
    }
    get Title()
    {
        return this.Lo.Title
    }
    get Desc()
    {
        return this.Lo.Desc
    }
    get QuestId()
    {
        return this.Lo.QuestId
    }
    get ScreenEffect()
    {
        return this.Lo.ScreenEffect
    }
    get BranchPage()
    {
        return this.Lo.BranchPage
    }
    get Sort()
    {
        return this.Lo.Sort
    }
    get ComponentGroup()
    {
        return this.Lo.ComponentGroup
    }
    get IsBranchNode()
    {
        return this.Lo.IsBranchNode
    }
    Rbp()
    {
        if (this.Ibp.clear(); this.Tbp.clear(); this.Sbp)
            for (const e of this.Sbp)
            {
                var t = QuestMultiLineConfig_1.QuestMultiLineConfig.GetBranchComponentGroupConfig(e);
                if (t)
                {
                    for (const i of t.ShownArea) this.Tbp.get(i) || this.Tbp.set(i, !0);
                    for (const s of t.BranchComponents) this.Ibp.get(s) || this.Ibp.set(s, new QuestMultiLineComponentData_1.QuestMultiLineComponentData(s))
                }
            }
    }
    RefreshBranchInfo(t)
    {
        0 === this.BranchPage ? (this.Ebp = void 0; this.Mbp = void 0) : (t = t.get(this.BranchPage) ??
        {
            s5n: this.BranchPage,
            cCp: 0,
            dCp: []
        }; this.Ebp = t; this.Mbp = new QuestMultiLineBranchPageData_1.QuestMultiLineBranchPageData(this.Ebp))
    }
    get BranchPageData()
    {
        return this.Mbp
    }
    get IsBranchTimePoint()
    {
        return 0 !== this.BranchPage
    }
    get BranchPageInfoData()
    {
        return this.Ebp
    }
}
exports.QuestMultiLineTimePointData = QuestMultiLineTimePointData;
//# sourceMappingURL=QuestMultiLineTimePointData.js.map
