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
        this.z30 = new Map;
        this.J30 = new Set;
        this.Z30 = 0
    }
    get ProgressScore()
    {
        return this.Z30
    }
    PhraseEx(e)
    {
        e = e.eA0;
        e && (this.e40(e.hA0); this.t40(e.lA0); this.Z30 = e._A0)
    }
    e40(e)
    {
        if (this.z30.clear(), e)
            for (const a of e)
            {
                var t = new NewbieMainTabData_1.NewbieMainTabData(a.mBs);
                t.SetCompletedTaskIds(a.uA0 ?? []);
                this.z30.set(a.mBs, t)
            }
    }
    t40(e)
    {
        this.J30 = new Set(e ?? [])
    }
    UpdateTabs(e)
    {
        if (e)
            for (const t of e)
            {
                let e = this.z30.get(t.mBs);
                e || (e = new NewbieMainTabData_1.NewbieMainTabData(t.mBs); this.z30.set(t.mBs, e));
                e.SetCompletedTaskIds(t.uA0 ?? [])
            }
    }
    UpdateProgressScore(e)
    {
        this.Z30 = e
    }
    AddTakenScoreRewardIds(e)
    {
        for (const t of e) this.J30.add(t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    IsScoreRewardTaken(e)
    {
        return this.J30.has(e)
    }
    GetTakenScoreRewardIds()
    {
        return this.J30
    }
    GetTabData(e)
    {
        return this.z30.get(e)
    }
    GetAllTabData()
    {
        return this.z30
    }
    GetExDataRedPointShowState()
    {
        var e = ConfigManager_1.ConfigManager.NewbieMainConfig.GetRewardListByActivityId(this.Id);
        if (e)
            for (const t of e)
                if (!this.J30.has(t.Id) && this.Z30 >= t.Score) return !0;
        return !1
    }
    GetExDataFinishShowState()
    {
        var e = ConfigManager_1.ConfigManager.NewbieMainConfig.GetRewardListByActivityId(this.Id);
        if (!e || 0 === e.length) return !1;
        for (const t of e)
            if (!this.J30.has(t.Id)) return !1;
        return !0
    }
}
exports.NewbieMainData = NewbieMainData;
//# sourceMappingURL=NewbieMainData.js.map
