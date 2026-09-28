"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
ActivityControllerBase_1 = require("../Activity/ActivityControllerBase");
ConditionGroupData_1 = require("../Activity/ConditionGroupData");
SheriffActivityData_1 = require("./SheriffActivityData");
SheriffSubView_1 = require("./View/SheriffSubView");
class SheriffController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityId = 0;
        this.ZoneConfigMap = new Map;
        this.yUv = (e, t, i) =>
        {
            e.s5n !== ModelManager_1.ModelManager.SheriffModel.GetShopCurrencyId() || t <= i || ModelManager_1.ModelManager.SheriffModel.ReArmShopRedDot()
        };
        this.rn0 = e =>
        {
            ModelManager_1.ModelManager.SheriffModel.UpdateAnomalyInfo(e.ci0), ModelManager_1.ModelManager.SheriffModel.CheckNeedOpenReportPop()
        };
        this.on0 = e =>
        {
            ModelManager_1.ModelManager.SheriffModel.UpdateCriminalInfo(e.di0)
        };
        this.nyy = e =>
        {
            ModelManager_1.ModelManager.SheriffModel.UpdateZoneItemCount(e.ui0, MathUtils_1.MathUtils.LongToNumber(e.n9n)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshGoods, 0, ModelManager_1.ModelManager.SheriffModel.ShopId, 0)
        };
        this.nn0 = (e, t) =>
        {
            if (0 === this.ZoneConfigMap.size)
                for (const i of ConfigManager_1.ConfigManager.SheriffConfig.GetZoneConfigAll()) this.ZoneConfigMap.set(i.AnomalyFuncId, i.Id);
            this.ZoneConfigMap.has(e) && t && (t = new Protocol_1.Aki.Protocol.ei0; e = this.ZoneConfigMap.get(e); t.mi0 = [e], Net_1.Net.Call(17467, t; e =>
            {
                ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 25267) || ModelManager_1.ModelManager.SheriffModel.UpdateZoneInfo(e.gi0)
            }))
        }
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {
        return "UiView_ActivitySkyEye"
    }
    OnCreateSubPageComponent(e)
    {
        return new SheriffSubView_1.SheriffSubView
    }
    OnCreateActivityData(e)
    {
        return this.ActivityId = e.s5n, new SheriffActivityData_1.SheriffActivityData
    }
    GetActivityData()
    {
        var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId);
        if (e) return e
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet; this.nn0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.nn0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountRefresh; this.yUv)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet; this.nn0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.nn0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountRefresh; this.yUv)
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(20999; this.rn0), Net_1.Net.Register(22065; this.on0), Net_1.Net.Register(28846; this.nyy)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(20999), Net_1.Net.UnRegister(22065), Net_1.Net.UnRegister(28846)
    }
    OpenAnalysisClueView(e)
    {
        UiManager_1.UiManager.OpenView("SheriffMainView", e)
    }
    async OnUiGameplayFinish(e, t, i)
    {
        var r = Protocol_1.Aki.Protocol.wJn.create();
        e = (r.h5n = Protocol_1.Aki.Protocol.h3s.Proto_SheriffInference; r.a5n = "" + e; r.si0 = new Protocol_1.Aki.Protocol.Ci0; r.si0.ni0 = new Protocol_1.Aki.Protocol.fi0; r.si0.ni0.oi0 = t; r.si0.ni0.ax1 = i, await Net_1.Net.CallAsync(20564, r));
        return !(!e || e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 18181), 1))
    }
    ReadTerminalFirstOpenRedDot()
    {
        this.GetActivityData()?.ReadTerminalFirstOpenRedDot()
    }
    OpenSheriffMap(e)
    {
        this.GetActivityData()?.ReadRedDot();
        var t = e ??
        {};
        if (t.TabType || (t.TabType = 0), void 0 === t.TargetMarkId) switch (t.TabType)
        {
            case 0:
                t.TargetMarkId = ModelManager_1.ModelManager.SheriffModel.GetTargetAnomalyMarkId();
                break;
            case 1:
                var i = ModelManager_1.ModelManager.SheriffModel.GetQuestState(1, 1);
                t.TargetMarkId = ModelManager_1.ModelManager.SheriffModel.GetTargetMapMarkIdByQuestIds(i.TotalList);
                0 === t.TargetMarkId && (i = ModelManager_1.ModelManager.SheriffModel.GetQuestState(1, 2); t.TargetMarkId = ModelManager_1.ModelManager.SheriffModel.GetTargetMapMarkIdByQuestIds(i.TotalList))
        }
        e = {
            MarkType: 49,
            MarkId: t.TargetMarkId,
            IsNotFocal: !0,
            IsNotFocusTween: !0,
            SkipToExtraUiName: "SheriffMapPanel",
            SkipToExtraUiParam: t
        };
        ControllerHolder_1.ControllerHolder.WorldMapController.OpenExtraUi("SheriffMapPanel", e, t)
    }
    OpenDetailClueFromQuestPanel()
    {
        var e = {
            AnomalyId: ModelManager_1.ModelManager.SheriffModel.LastCacheAnomaly,
            ClueId: ModelManager_1.ModelManager.SheriffModel.LastCacheClue
        };
        UiManager_1.UiManager.OpenView("SheriffShowClueViewPop", e)
    }
    OpenAnomalyConditionView(e)
    {
        e = ConfigManager_1.ConfigManager.SheriffConfig?.GetAnomalyConfigById(e);
        if (e)
        {
            var t = [];
            i = ConfigManager_1.ConfigManager.ConditionConfig?.GetGroupConditionIds(e.UnlockConditionGroupId);
            if (i)
            {
                for (const a of i)
                {
                    var r;
                    n = ConfigManager_1.ConfigManager.ConditionConfig?.GetConditionConfig(a);
                    if (n)
                    {
                        let e = -1;
                        if (!StringUtils_1.StringUtils.IsEmpty(n.Description))
                        {
                            n.AccessId && (r = ConfigManager_1.ConfigManager.GetWayConfig?.GetConfigById(n.AccessId); e = r?.SkipName ?? -1);
                            const o = {
                                ConditionId: a,
                                ConditionTextId: n.Description,
                                IsFinished: !1,
                                AccessId: n.AccessId,
                                AccessType: e
                            };
                            t.push(o)
                        }
                    }
                }
                const o = new ConditionGroupData_1.ConditionGroupData(e.UnlockConditionGroupId, t);
                UiManager_1.UiManager.OpenView("CommonConditionView", o)
            }
        }
    }
    OpenSheriffReportPop(e, t)
    {
        e = {
            CriminalId: e,
            BothPage: t
        };
        UiManager_1.UiManager.OpenView("SheriffReportPop", e)
    }
}
exports.SheriffController = SheriffController;
//# sourceMappingURL=SheriffController.js.map
