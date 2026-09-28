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
        this.Z30 = new Map;
        this.e40 = new Set;
        this.t40 = 0
    }
    get ProgressScore()
    {
        return this.t40
    }
    PhraseEx(e)
    {
        e = e.eA0;
        e && (this.i40(e.hA0); this.r40(e.lA0); this.t40 = e._A0)
    }
    i40(e)
    {
        if (this.Z30.clear(), e)
            for (const a of e)
            {
                var t = new NewbieMainTabData_1.NewbieMainTabData(a.mBs);
                t.SetCompletedTaskIds(a.uA0 ?? []);
                this.Z30.set(a.mBs, t)
            }
    }
    r40(e)
    {
        this.e40 = new Set(e ?? [])
    }
    UpdateTabs(e)
    {
        if (e)
            for (const t of e)
            {
                let e = this.Z30.get(t.mBs);
                e || (e = new NewbieMainTabData_1.NewbieMainTabData(t.mBs); this.Z30.set(t.mBs, e));
                e.SetCompletedTaskIds(t.uA0 ?? [])
            }
    }
    UpdateProgressScore(e)
    {
        this.t40 = e
    }
    AddTakenScoreRewardIds(e)
    {
        for (const t of e) this.e40.add(t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    IsScoreRewardTaken(e)
    {
        return this.e40.has(e)
    }
    GetTakenScoreRewardIds()
    {
        return this.e40
    }
    GetTabData(e)
    {
        return this.Z30.get(e)
    }
    GetAllTabData()
    {
        return this.Z30
    }
    GetExDataRedPointShowState()
    {
        var e = ConfigManager_1.ConfigManager.NewbieMainConfig.GetRewardListByActivityId(this.Id);
        if (e)
            for (const t of e)
                if (!this.e40.has(t.Id) && this.t40 >= t.Score) return !0;
        return !1
    }
    GetExDataFinishShowState()
    {
        var e = ConfigManager_1.ConfigManager.NewbieMainConfig.GetRewardListByActivityId(this.Id);
        if (!e || 0 === e.length) return !1;
        for (const t of e)
            if (!this.e40.has(t.Id)) return !1;
        return !0
    }
}
exports.NewbieMainData = NewbieMainData;
//# sourceMappingURL=NewbieMainData.js.map
