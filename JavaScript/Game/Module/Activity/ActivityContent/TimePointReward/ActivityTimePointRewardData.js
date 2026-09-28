"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityTimePointRewardData = exports.TimePointRewardData = exports.CLICKKEY = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
exports.CLICKKEY = 100;
class TimePointRewardData
{
    constructor()
    {
        this.Id = 0;
        this.RewardTime = 0;
        this.HasClaimed = !1;
        this.HasUnlock = !1;
        this.CurrentCheckInCount = 0;
        this.ConditionCount = 0
    }
    get RewardState()
    {
        return this.HasClaimed ? 2 : this.HasUnlock ? 1 : 0
    }
}
exports.TimePointRewardData = TimePointRewardData;
class ActivityTimePointRewardData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.nJs = new Map
    }
    PhraseEx(t)
    {
        this.nJs.clear();
        const e = t.xYs;
        if (e)
        {
            for (const i of e.nBs)
            {
                const e = new TimePointRewardData;
                e.Id = i.s5n;
                e.RewardTime = Number(MathUtils_1.MathUtils.LongToBigInt(i.bYs));
                e.HasClaimed = i.mLs;
                e.HasUnlock = i.Txs;
                e.CurrentCheckInCount = i.vlu.lMs;
                e.ConditionCount = i.vlu.j6n;
                this.nJs.set(i.s5n, e)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    OnTimePointRewardUpdate(t, e)
    {
        if (t)
        {
            for (const i of t.nBs)
            {
                let t = this.nJs.get(i.s5n);
                t || (t = new TimePointRewardData; this.nJs.set(i.s5n, t));
                t.Id = i.s5n;
                t.RewardTime = Number(MathUtils_1.MathUtils.LongToBigInt(i.bYs));
                t.HasClaimed = i.mLs;
                t.HasUnlock = i.Txs;
                t.CurrentCheckInCount = i.vlu.lMs;
                t.ConditionCount = i.vlu.j6n
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e)
        }
    }
    GetClickRedDotState()
    {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, exports.CLICKKEY, 0, 0)
    }
    SaveClickRedDotState()
    {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, exports.CLICKKEY, 0, 0, 1)
    }
    GetExDataRedPointShowState()
    {
        return this.wWC() || super.GetExDataRedPointShowState()
    }
    GetExDataFinishShowState()
    {
        if (this.nJs.size <= 0) return !1;
        for (const t of this.nJs.values())
            if (2 !== t.RewardState) return !1;
        return !0
    }
    wWC()
    {
        for (const t of this.nJs.values())
            if (1 === t.RewardState) return !0;
        return !1
    }
    SetRewardToGotState(t)
    {
        t = this.nJs.get(t);
        t && (t.HasClaimed = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    GetRewardDataList()
    {
        return Array.from(this.nJs.values()).sort((t, e) => t.Id - e.Id)
    }
}
exports.ActivityTimePointRewardData = ActivityTimePointRewardData;
//# sourceMappingURL=ActivityTimePointRewardData.js.map
