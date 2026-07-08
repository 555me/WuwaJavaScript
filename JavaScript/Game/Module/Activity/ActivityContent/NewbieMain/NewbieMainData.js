"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewbieMainData = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ActivityData_1 = require("../../ActivityData");
NewbieMainTabData_1 = require("./NewbieMainTabData");
class NewbieMainData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.p30 = new Map;
        this.v30 = new Set;
        this.y30 = 0
    }
    get ProgressScore()
    {
        return this.y30
    }
    PhraseEx(e)
    {
        e = e.MP0;
        e && (this.S30(e.PP0); this.M30(e.AP0); this.y30 = e.UP0)
    }
    S30(e)
    {
        if (this.p30.clear(), e)
            for (const a of e)
            {
                var t = new NewbieMainTabData_1.NewbieMainTabData(a.mBs);
                t.SetCompletedTaskIds(a.DP0 ?? []);
                this.p30.set(a.mBs, t)
            }
    }
    M30(e)
    {
        this.v30 = new Set(e ?? [])
    }
    UpdateTabs(e)
    {
        if (e)
            for (const t of e)
            {
                let e = this.p30.get(t.mBs);
                e || (e = new NewbieMainTabData_1.NewbieMainTabData(t.mBs); this.p30.set(t.mBs, e));
                e.SetCompletedTaskIds(t.DP0 ?? [])
            }
    }
    UpdateProgressScore(e)
    {
        this.y30 = e
    }
    AddTakenScoreRewardIds(e)
    {
        for (const t of e) this.v30.add(t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    IsScoreRewardTaken(e)
    {
        return this.v30.has(e)
    }
    GetTakenScoreRewardIds()
    {
        return this.v30
    }
    GetTabData(e)
    {
        return this.p30.get(e)
    }
    GetAllTabData()
    {
        return this.p30
    }
    GetExDataRedPointShowState()
    {
        var e = ConfigManager_1.ConfigManager.NewbieMainConfig.GetRewardListByActivityId(this.Id);
        if (e)
            for (const t of e)
                if (!this.v30.has(t.Id) && this.y30 >= t.Score) return !0;
        return !1
    }
    GetExDataFinishShowState()
    {
        var e = ConfigManager_1.ConfigManager.NewbieMainConfig.GetRewardListByActivityId(this.Id);
        if (!e || 0 === e.length) return !1;
        for (const t of e)
            if (!this.v30.has(t.Id)) return !1;
        return !0
    }
}
exports.NewbieMainData = NewbieMainData;
//# sourceMappingURL=NewbieMainData.js.map
