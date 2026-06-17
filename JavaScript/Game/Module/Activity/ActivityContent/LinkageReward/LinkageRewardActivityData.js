"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LinkageRewardActivityData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ActivityData_1 = require("../../ActivityData");
ActivityTimePointRewardData_1 = require("../TimePointReward/ActivityTimePointRewardData");
class LinkageRewardActivityData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.HUp = new Map;
        this.jUp = new Map;
        this.$Up = 0
    }
    PhraseEx(t)
    {

        this.HUp.clear();
        this.jUp.clear();
        t = t.jZC;
        if (t)
        {

            var e = t.$ZC ?? 0;
            i = (this.$Up = e, new Set(t.WZC ?? []));
            r = new Set(t.KZC ?? []);
            t = ConfigManager_1.ConfigManager.LinkageRewardActivityConfig?.GetListByActivityId(this.Id);
            if (t?.length)
            {

                var a = [...t].sort((t, e) => t.Id - e.Id);
                for (let t = 0; t < a.length; t++)
                {

                    var n = a[t];
                    o = LinkageRewardActivityData.WUp(t);
                    s = new ActivityTimePointRewardData_1.TimePointRewardData;
                    s.Id = n.Id;
                    s.RewardTime = o;
                    s.HasClaimed = i.has(n.Id);
                    s.HasUnlock = !s.HasClaimed && o <= e;
                    this.HUp.set(n.Id, s), 0 < n.KeepDropId && ((s = new ActivityTimePointRewardData_1.TimePointRewardData).Id = n.Id; s.RewardTime = o; s.HasClaimed = r.has(n.Id); s.HasUnlock = !s.HasClaimed && o <= e; this.jUp.set(n.Id, s))
                }
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
        }
    }
    static WUp(t)
    {

        return t + 1
    }
    GetExDataRedPointShowState()
    {

        return this.wWC()
    }
    GetExDataFinishShowState()
    {

        return this.Rl0()
    }
    Rl0()
    {

        if (this.HUp.size <= 0) return !1;
        for (const t of this.HUp.values())
            if (2 !== t.RewardState) return !1;
        for (const e of this.jUp.values())
            if (2 !== e.RewardState) return !1;
        return !0
    }
    wWC()
    {

        for (const t of this.HUp.values())
            if (1 === t.RewardState) return !0;
        for (const e of this.jUp.values())
            if (1 === e.RewardState) return !0;
        return !1
    }
    SetRewardsToGotState(t, e)
    {

        let i = !1;
        var r = e === Protocol_1.Aki.Protocol.QZC.Proto_KeepCheckIn ? this.jUp : this.HUp;
        for (const n of t)
        {

            var a = r.get(n);
            a && !a.HasClaimed && (a.HasClaimed = !0; i = !0)
        }
        i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    RevertOptimisticClaimReward(t, e)
    {

        let i = !1;
        var r = e === Protocol_1.Aki.Protocol.QZC.Proto_KeepCheckIn ? this.jUp : this.HUp;
        for (const n of t)
        {

            var a = r.get(n);
            a && a.HasClaimed && (a.HasClaimed = !1; i = !0)
        }
        i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    GetUnlockUnclaimedRewardIds(t)
    {

        var e = [];
        for (const i of (t === Protocol_1.Aki.Protocol.QZC.Proto_KeepCheckIn ? this.jUp : this.HUp).values()) 1 === i.RewardState && e.push(i.Id);
        return e
    }
    GetRewardDataList()
    {

        return Array.from(this.HUp.values()).sort((t, e) => t.Id - e.Id)
    }
    GetKeepRewardDataList()
    {

        return Array.from(this.jUp.values()).sort((t, e) => t.Id - e.Id)
    }
    GetCurrentCheckInDay()
    {

        return this.$Up
    }
}
exports.LinkageRewardActivityData = LinkageRewardActivityData;
//# sourceMappingURL=LinkageRewardActivityData.js.map
