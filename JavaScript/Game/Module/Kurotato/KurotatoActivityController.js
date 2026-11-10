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
        Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 72, "Kurotato活动数据不存在")
    }
    async OnOpenSubView(t)
    {
        return this.CNe && "KurotatoMainView" === t ? !!await UiManager_1.UiManager.OpenViewAsync("KurotatoMainView"; this.CNe) : Promise.resolve(!1)
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(16470; this.pTp), Net_1.Net.Register(17855; this.vTp), Net_1.Net.Register(17432; this.yTp), Net_1.Net.Register(20943; this.STp), Net_1.Net.Register(27726; this.nqp), Net_1.Net.Register(29083; this.sqp)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(16470), Net_1.Net.UnRegister(17855), Net_1.Net.UnRegister(17432), Net_1.Net.UnRegister(20943), Net_1.Net.UnRegister(27726), Net_1.Net.UnRegister(29083)
    }
    RequestNormalReward(e)
    {
        var t = Protocol_1.Aki.Protocol._Ep.create();
        t.B6n = e, Net_1.Net.Call(16881, t; t =>
        {
            t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 21172) : (t = this.GetActivityData()) && t?.SetNormalRewardReceived(e))
        })
    }
    RequestLimitTimeReward(e, i)
    {
        var t = Protocol_1.Aki.Protocol.dEp.create();
        t.B6n = e, Net_1.Net.Call(19700, t; t =>
        {
            t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 20933); t = this.GetActivityData()) && (t?.SetLimitTimeRewardReceived(e), i?.())
        })
    }
    RequestScoreRewardReceive(e)
    {
        var t = Protocol_1.Aki.Protocol.aEp.create();
        const i = this.GetActivityData();
        if (i)
        {
            const r = i.GetCanClaimedScoreRewardList();
            t.B6n = r, Net_1.Net.Call(25395, t; t =>
            {
                t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 20122) : (i?.SetScoreRewardReceived(r), e?.()))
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
