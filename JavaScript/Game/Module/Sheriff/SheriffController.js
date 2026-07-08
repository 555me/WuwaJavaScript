"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SheriffController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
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
        this.CacheZoneData = new Set;
        this.CTv = (e, t, i) =>
        {
            e.s5n !== ModelManager_1.ModelManager.SheriffModel.GetShopCurrencyId() || t <= i || ModelManager_1.ModelManager.SheriffModel.ReArmShopRedDot()
        };
        this.Yo0 = e =>
        {
            ModelManager_1.ModelManager.SheriffModel.UpdateAnomalyInfo(e.Ni0), ModelManager_1.ModelManager.SheriffModel.CheckNeedOpenReportPop()
        };
        this.zo0 = e =>
        {
            ModelManager_1.ModelManager.SheriffModel.UpdateCriminalInfo(e.Vi0)
        };
        this.Jo0 = (e, t) =>
        {
            if (0 === this.ZoneConfigMap.size)
                for (const i of ConfigManager_1.ConfigManager.SheriffConfig.GetZoneConfigAll()) this.ZoneConfigMap.set(i.AnomalyFuncId, i.Id);
            if (this.ZoneConfigMap.has(e) && t)
                if (this.GetActivityData())
                {
                    t = new Protocol_1.Aki.Protocol.bi0;
                    const r = this.ZoneConfigMap.get(e);
                    t.Hi0 = [r], Net_1.Net.Call(27179, t; e =>
                    {
                        ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 24703) || ModelManager_1.ModelManager.SheriffModel.UpdateZoneInfo(e.ji0)
                    })
                }
            else
            {
                const r = this.ZoneConfigMap.get(e);
                void this.CacheZoneData.add(r)
            }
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
        this.ActivityId = e.s5n;
        e = new SheriffActivityData_1.SheriffActivityData;
        return 0 < this.CacheZoneData.size && this.ST0(e), e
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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenSet; this.Jo0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.Jo0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountRefresh; this.CTv)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenSet; this.Jo0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFunctionOpenUpdate; this.Jo0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountRefresh; this.CTv)
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(20335; this.Yo0), Net_1.Net.Register(28580; this.zo0)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(20335), Net_1.Net.UnRegister(28580)
    }
    OpenAnalysisClueView(e)
    {
        UiManager_1.UiManager.OpenView("SheriffMainView", e)
    }
    async OnUiGameplayFinish(e, t, i)
    {
        var r = Protocol_1.Aki.Protocol.wJn.create();
        e = (r.h5n = Protocol_1.Aki.Protocol.h3s.Proto_SheriffInference; r.a5n = "" + e; r.Bi0 = new Protocol_1.Aki.Protocol.Wi0; r.Bi0.xi0 = new Protocol_1.Aki.Protocol.$i0; r.Bi0.xi0.Di0 = t; r.Bi0.xi0.ax1 = i, await Net_1.Net.CallAsync(29133, r));
        return !(!e || e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 28156), 1))
    }
    ST0(e)
    {
        var t;
        0 !== this.CacheZoneData.size && ((t = new Protocol_1.Aki.Protocol.bi0).Hi0 = Array.from(this.CacheZoneData); this.CacheZoneData.clear(), Net_1.Net.Call(27179, t; e =>
        {
            ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 24703) || ModelManager_1.ModelManager.SheriffModel.UpdateZoneInfo(e.ji0)
        }))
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
