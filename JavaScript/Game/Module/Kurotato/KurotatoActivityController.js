"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoActivityController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
UiManager_1 = require("../../Ui/UiManager");
ActivityControllerBase_1 = require("../Activity/ActivityControllerBase");
KurotatoActivityData_1 = require("./Data/KurotatoActivityData");
ActivitySubViewKurotato_1 = require("./View/Activity/ActivitySubViewKurotato");
class KurotatoActivityController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.CNe = void 0;
        this.pTp = t =>
        {
            var e = this.GetActivityData();
            e && e.UpdateRoleData(t.vEp, !0)
        };
        this.vTp = t =>
        {
            var e = this.GetActivityData();
            e && e.UpdateLevelData(t.pEp, !0)
        };
        this.yTp = t =>
        {
            var e = this.GetActivityData();
            e && e.UpdateKurotatoWeaponDataList(t.yEp, !0)
        };
        this.STp = t =>
        {
            var e = this.GetActivityData();
            e && e.UpdateKurotatoItemDataList(t.SEp, !0)
        };
        this.nqp = t =>
        {
            var e = this.GetActivityData();
            e && e?.UpdateNormalRewardData(t.MEp)
        };
        this.sqp = t =>
        {
            var e = this.GetActivityData();
            e && e?.UpdateLimitTimeRewardData(t.EEp)
        }
    }
    OnOpenView(t)
    {}
    OnGetActivityResource(t)
    {
        return "UiView_ActivitySurvivorMain"
    }
    OnCreateSubPageComponent(t)
    {
        return new ActivitySubViewKurotato_1.ActivitySubViewKurotato
    }
    OnCreateActivityData(t)
    {
        var e = new KurotatoActivityData_1.KurotatoActivityData;
        return this.CNe = e
    }
    OnGetIsOpeningActivityRelativeView()
    {
        for (const t of ["KurotatoMainView", "KurotatoLimitedTimeRewardView"])
            if (UiManager_1.UiManager.IsViewOpen(t)) return !0;
        return !1
    }
    GetActivityData()
    {
        if (this.CNe) return this.CNe;
        Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 71, "Kurotato活动数据不存在")
    }
    async OnOpenSubView(t)
    {
        return this.CNe && "KurotatoMainView" === t ? !!await UiManager_1.UiManager.OpenViewAsync("KurotatoMainView"; this.CNe) : Promise.resolve(!1)
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(17103; this.pTp), Net_1.Net.Register(16274; this.vTp), Net_1.Net.Register(27342; this.yTp), Net_1.Net.Register(26083; this.STp), Net_1.Net.Register(22195; this.nqp), Net_1.Net.Register(25437; this.sqp)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(17103), Net_1.Net.UnRegister(16274), Net_1.Net.UnRegister(27342), Net_1.Net.UnRegister(26083), Net_1.Net.UnRegister(22195), Net_1.Net.UnRegister(25437)
    }
    RequestNormalReward(e)
    {
        var t = Protocol_1.Aki.Protocol._Ep.create();
        t.B6n = e, Net_1.Net.Call(19911, t; t =>
        {
            t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 29908) : (t = this.GetActivityData()) && t?.SetNormalRewardReceived(e))
        })
    }
    RequestLimitTimeReward(e, i)
    {
        var t = Protocol_1.Aki.Protocol.dEp.create();
        t.B6n = e, Net_1.Net.Call(21271, t; t =>
        {
            t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 23492); t = this.GetActivityData()) && (t?.SetLimitTimeRewardReceived(e), i?.())
        })
    }
    RequestScoreRewardReceive(e)
    {
        var t = Protocol_1.Aki.Protocol.aEp.create();
        const i = this.GetActivityData();
        if (i)
        {
            const r = i.GetCanClaimedScoreRewardList();
            t.B6n = r, Net_1.Net.Call(22521, t; t =>
            {
                t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 16384) : (i?.SetScoreRewardReceived(r), e?.()))
            })
        }
    }
    OnShowActivityFirstUnlockView(t)
    {
        UiManager_1.UiManager.OpenView("KurotatoActivityOpenView")
    }
}
exports.KurotatoActivityController = KurotatoActivityController;
//# sourceMappingURL=KurotatoActivityController.js.map
