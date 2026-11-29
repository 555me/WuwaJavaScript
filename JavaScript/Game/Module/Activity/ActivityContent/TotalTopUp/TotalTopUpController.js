"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUpController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
UiModel_1 = require("../../../../Ui/UiModel");
ErrorCodeController_1 = require("../../../ErrorCode/ErrorCodeController");
PayShopRootView_1 = require("../../../PayShop/PayShopRootView");
SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
TotalTopUpData_1 = require("./TotalTopUpData");
TotalTopUpDefine_1 = require("./TotalTopUpDefine");
TotalTopUpViewModel_1 = require("./TotalTopUpViewModel");
TotalTopUp37View_1 = require("./View/TotalTopUp37View/TotalTopUp37View");
TotalTopUpView_1 = require("./View/TotalTopUpView");
class TotalTopUpController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.jXg = e =>
        {
            "PayShopRootView" === e && (e = this.GetSingleActivityData()) && (e.HasRequestedScoreInfo = !1, TotalTopUpDefine_1.TotalTopUpUtil.Debug("商店界面关闭，重置积分信息请求状态"))
        };
        this.hBg = e =>
        {
            var t;
            TotalTopUpDefine_1.TotalTopUpUtil.Debug("收到Activity Info Notify"), e.mRf && (t = this.GetSingleActivityData()) && (t.InitData(e.mRf, t.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent, t.Id ?? 0))
        };
        this.lBg = e =>
        {
            TotalTopUpDefine_1.TotalTopUpUtil.Debug("收到奖励通知", ["RewardId", e.vRf.map(e => e.s5n).join(",")]);
            var t = this.GetSingleActivityData();
            t && (t.UpdateReward(e.vRf), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent, t.Id ?? 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id ?? 0))
        }
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(23378; this.hBg), Net_1.Net.Register(28888; this.lBg)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(23378), Net_1.Net.UnRegister(28888)
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnViewDone; this.jXg)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnViewDone; this.jXg)
    }
    GetSingleActivityData()
    {
        var e = Protocol_1.Aki.Protocol.uks.Proto_TotalTopUp;
        e = ModelManager_1.ModelManager.ActivityModel?.GetActivitiesByType(e);
        if (e && !(e.length <= 0))
            if (1 < e.length) Log_1.Log.CheckError() && Log_1.Log.Error("ActivityTotalTopUp", 96, "multiple data found: " + e.length);
            else
            {
                e = e[0];
                if (e && e.CheckIfInOpenTime()) return e
            }
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {
        return this.DTM(e) ? TotalTopUpDefine_1.TOTAL_TOP_UP_37_RESOURCE_ID : TotalTopUpDefine_1.TOTAL_TOP_UP_RESOURCE_ID
    }
    OnCreateSubPageComponent(e)
    {
        return new(this.DTM(e) ? TotalTopUp37View_1.TotalTopUp37View : TotalTopUpView_1.TotalTopUpView)
    }
    DTM(e)
    {
        return 1 === (ConfigManager_1.ConfigManager.TotalTopUpConfig?.GetViewConfigByActivityId(e.Id))?.ViewType
    }
    OnCreateActivityData(e)
    {
        var t = new TotalTopUpData_1.TotalTopUpData;
        return e.mRf && t.InitData(e.mRf, e.s5n), t
    }
    OnGetIsOpeningActivityRelativeView()
    {
        var e = UiManager_1.UiManager.GetViewByName("TotalTopUpPickRoleRewardView")?.OpenParam;
        return e instanceof TotalTopUpViewModel_1.TotalTopUpPickRoleViewModel && e.IsFromActivity
    }
    RequestClaim(t, e)
    {
        TotalTopUpDefine_1.TotalTopUpUtil.Debug("发送请求领取奖励");
        var o = new Protocol_1.Aki.Protocol.cRf;
        o.CRf = t, void 0 !== e && (o.N9n = [e]), Net_1.Net.Call(19078, o; e =>
        {
            e?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (TotalTopUpDefine_1.TotalTopUpUtil.Error("领取奖励失败", ["RewardId", t], ["ErrorCode", e?.Q4n]), ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(e?.Q4n ?? Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError, 19078, []))
        })
    }
    async RequestScoreInfoAsync(e = 0)
    {
        var t = this.GetSingleActivityData();
        if (t && !t.HasRequestedScoreInfo)
        {
            var o = t.Id;
            r = (TotalTopUpDefine_1.TotalTopUpUtil.Debug("发送请求更新积分信息"), new Protocol_1.Aki.Protocol.hRf);
            r = (r.w6n = o, await Net_1.Net.CallAsync(29365, r, e));
            if (!r || r.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) return TotalTopUpDefine_1.TotalTopUpUtil.Error("请求积分信息失败", ["ActivityId", o], ["ErrorCode", r?.Q4n]), ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(r?.Q4n ?? Protocol_1.Aki.Protocol.Q4n.Proto_UnKnownError, 29365, []), !1;
            t.UpdateGoodsScore(r.OUs ?? [])
        }
        return !0
    }
    GetGoodsScore(e)
    {
        var t = this.GetSingleActivityData();
        return t ? t.GoodsScoreMap.get(e) ?? 0 : 0
    }
    GetRechargeItemScore(e)
    {
        var t = this.GetSingleActivityData();
        return t ? t.RechargeItemMap.get(e) ?? 0 : 0
    }
    CheckCurrentTotalUpRunning()
    {
        var e = this.GetSingleActivityData();
        return !!e && e.CheckIfInOpenTime()
    }
    SkipToCurrentActivityView()
    {
        var e = this.GetSingleActivityData();
        e ? SkipTaskManager_1.SkipTaskManager.Run(17, e.Id) : TotalTopUpDefine_1.TotalTopUpUtil.Error("跳转累计充值活动界面失败，找不到活动数据")
    }
    SkipToPayShop(t, o)
    {
        this.TryResumePreviousView("CommonActivityView", "PayShopRootView"; e =>
        {
            e instanceof PayShopRootView_1.PayShopRootView && (TotalTopUpDefine_1.TotalTopUpUtil.Debug("恢复商业化商城界面到指定Tab", ["ShopId", t], ["TabIndex", o]), e.SwitchPayShopTabItem(t, o))
        }) || SkipTaskManager_1.SkipTaskManager.Run(20, String(t), String(o))
    }
    TryResumePreviousView(e, t, o)
    {
        var r = UiModel_1.UiModel.PeekNormalView(0);
        return !(!r || r.Info?.Name !== e || !(e = UiModel_1.UiModel.PeekNormalView(1)) || e.Info?.Name !== t || (o?.(e), r.CloseMe(), 0))
    }
    GetCurrentScoreIconPath()
    {
        var e = this.GetSingleActivityData();
        return e ? e.ViewConfig?.ScoreIcon ?? "" : ""
    }
    GetCurrentEnterResourcesId()
    {
        return this.GetSingleActivityData()?.ViewConfig?.EnterResourcesId ?? ""
    }
    GetCurrentTagResourcesId()
    {
        return this.GetSingleActivityData()?.ViewConfig?.TagResourcesId ?? ""
    }
}
exports.TotalTopUpController = TotalTopUpController;
//# sourceMappingURL=TotalTopUpController.js.map
