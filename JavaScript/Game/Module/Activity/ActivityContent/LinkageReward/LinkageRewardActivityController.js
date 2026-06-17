"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LinkageRewardActivityController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
RewardItemData_1 = require("../../../ItemReward/RewardData/RewardItemData");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
LinkageRewardActivityData_1 = require("./LinkageRewardActivityData");
LinkageRewardActivitySubView_1 = require("./LinkageRewardActivitySubView");
class LinkageRewardActivityController extends ActivityControllerBase_1.ActivityControllerBase
{

    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {

        return "UiItem_ActivityCyberWelfare"
    }
    OnCreateSubPageComponent(e)
    {

        return new LinkageRewardActivitySubView_1.LinkageRewardActivitySubView
    }
    OnCreateActivityData(e)
    {

        return new LinkageRewardActivityData_1.LinkageRewardActivityData
    }
    OnGetIsOpeningActivityRelativeView()
    {

        return !1
    }
    static ClaimAllRewardsByController(t, e, r, a)
    {

        var i = this.RSc(t);
        if (i)
        {

            var o = Protocol_1.Aki.Protocol.QZC.Proto_KeepCheckIn;
            const l = Protocol_1.Aki.Protocol.QZC.Proto_NormalCheckIn;
            var n = i.GetUnlockUnclaimedRewardIds(o);
            const s = i.GetUnlockUnclaimedRewardIds(l);
            c = this.U5p(n, o);
            _ = this.U5p(s, l);
            if (0 < n.length && 0 < s.length)
            {

                const v = [];
                void this.GetRewardById(t, n[0], o, n; e =>
                {

                    e ? (v.push(...c); this.GetRewardById(t, s[0], l, s; e =>
                    {

                        e && v.push(..._);
                        this.A5p(this.CYp(v)), a?.()
                    })) : a?.()
                })
            }
            else 0 < n.length ? this.GetRewardById(t, n[0], o, n; e =>
            {

                e && this.A5p(c), a?.()
            }) : 0 < s.length ? this.GetRewardById(t, s[0], l, s; e =>
            {

                e && this.A5p(_), a?.()
            }) : this.GetRewardById(t, e, r, [e], () =>
            {

                a?.()
            })
        }
        else this.GetRewardById(t, e, r, [e], () =>
        {

            a?.()
        })
    }
    static GetRewardById(e, t, r, a, i)
    {

        var o = Protocol_1.Aki.Protocol.VZC.create();
        const n = a?.length ? [...a] : [t];
        l = (o.B6n = n; o.h5n = r, ModelManager_1.ModelManager.ActivityModel.GetActivityById(e));
        l && l.SetRewardsToGotState(n, r), Net_1.Net.Call(28423, o; e =>
        {

            var t = e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs;
            t || (l?.RevertOptimisticClaimReward(n, r), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25674)), i?.(t)
        })
    }
    static RSc(e)
    {

        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(e)
    }
    static U5p(e, t)
    {

        var r = new Map;
        for (const _ of e)
        {

            var a = ConfigManager_1.ConfigManager.LinkageRewardActivityConfig?.GetById(_);
            if (a)
            {

                var i, o;
                a = t === Protocol_1.Aki.Protocol.QZC.Proto_KeepCheckIn && a.KeepDropId && 0 < a.KeepDropId ? a.KeepDropId : a.DropId;
                if (a && !(a <= 0))
                    for ([i, o] of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(a))
                    {

                        var n = i.ItemId;
                        l = i.IncId ?? 0;
                        s = "" + n;
                        c = r.get(s);
                        c ? c.Count += o : r.set(s, new RewardItemData_1.RewardItemData(n, o, l))
                    }
            }
        }
        return Array.from(r.values())
    }
    static A5p(e)
    {

        e.length <= 0 || ControllerHolder_1.ControllerHolder.ItemRewardController.OpenCommonRewardView(1009, e)
    }
    static CYp(e)
    {

        var t = new Map;
        for (const i of e)
        {

            var r = i.ConfigId;
            a = t.get(r);
            a ? a.Count += i.Count : t.set(r, new RewardItemData_1.RewardItemData(r, i.Count, i.UniqueId))
        }
        return Array.from(t.values())
    }
}
exports.LinkageRewardActivityController = LinkageRewardActivityController;
//# sourceMappingURL=LinkageRewardActivityController.js.map
