"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComposeController = void 0;
const AudioController_1 = require("../../../../Core/Audio/AudioController");
Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
Net_1 = require("../../../../Core/Net/Net");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiControllerBase_1 = require("../../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../../Ui/UiManager");
ItemRewardController_1 = require("../../ItemReward/ItemRewardController");
RewardItemData_1 = require("../../ItemReward/RewardData/RewardItemData");
CommonManager_1 = require("../Common/CommonManager");
ComposeDefine_1 = require("./ComposeDefine");
ENTER_AUDIO_ID = "play_ui_fx_spl_gen_page_open";
LEAVE_AUDIO_ID = "play_ui_fx_spl_gen_page_close";
SUCCESS_AUDIO_ID = "play_ui_fx_spl_gen_robot_success_vo";
class ComposeController extends UiControllerBase_1.UiControllerBase
{
    static get ComposeCoinId()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("ComposeCost") ?? -1
    }
    static OnClear()
    {
        return this.ClearCurrentInteractionEntityDisplay(), !0
    }
    static OnLeaveLevel()
    {
        return this.ClearCurrentInteractionEntityDisplay(), !0
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveRole, ComposeController.QIi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SwitchViewType, ComposeController.XIi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, ComposeController.Nqt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemUse, ComposeController.$Ii), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, ComposeController.$Ge)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveRole, ComposeController.QIi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SwitchViewType, ComposeController.XIi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, ComposeController.Nqt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemUse, ComposeController.$Ii), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, ComposeController.$Ge)
    }
    static RegisterCurrentInteractionEntity()
    {
        this.YIi = ModelManager_1.ModelManager.InteractionModel.CurrentInteractEntityId
    }
    static ClearCurrentInteractionEntityDisplay()
    {
        this.YIi && (this.ClearCompositeDisplay(); this.YIi = void 0)
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(26909; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 50, "10277_服务端主动推送合成数据更新"), ModelManager_1.ModelManager.ComposeModel.UpdateComposeDataList(e.nGs), ModelManager_1.ModelManager.ComposeModel.HideComposeDataList(e._Gs)
        }), Net_1.Net.Register(18205; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 50, "10280_服务端主动推送合成等级数据更新"), ModelManager_1.ModelManager.ComposeModel.UpdateComposeInfo(e.aGs), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdateComposeInfo)
        })
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(26909), Net_1.Net.UnRegister(18205)
    }
    static JIi(e)
    {
        ModelManager_1.ModelManager.ComposeModel.CreateComposeDataList(e.nGs), ModelManager_1.ModelManager.ComposeModel.UpdateComposeByServerConfig(e.sGs), ModelManager_1.ModelManager.ComposeModel.CreateComposeLevelInfo(e.aGs), ModelManager_1.ModelManager.ComposeModel.SaveLimitRefreshTime(e.APs)
    }
    static async SendSynthesisInfoRequestAsync()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 50, "10273_客户端请求合成系统相关数据(异步刷新)");
        var e = new Protocol_1.Aki.Protocol.tCs;
        e = await Net_1.Net.CallAsync(25534, e);
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 50, "10273_返回请求合成系统相关数据(异步刷新)");
        e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? ComposeController.JIi(e) : (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 19842, void 0, !0, !1), UiManager_1.UiManager.IsViewShow("ComposeCarryOnView") && UiManager_1.UiManager.CloseView("ComposeCarryOnView"))
    }
    static async SendSynthesisItemRequestBatchNew(e, o)
    {
        var t = new Protocol_1.Aki.Protocol.gmm;
        for (const n of e)
        {
            var r = n.UsedCount ?? 0;
            r = n.Item.Count - n.Item.SelectedCount + r;
            if (!(r <= 0))
            {
                var a = [];
                for (const s of n.ComposeList) a.push(
                {
                    L8n: s.ItemId,
                    UVn: s.Count
                });
                t.vmm.push(
                {
                    s5n: n.Item.ItemId,
                    m9n: r,
                    pmm: a
                })
            }
        }
        if (t.vmm.length <= 0) o?.();
        else
        {
            const _ = await Net_1.Net.CallAsync(19088, Protocol_1.Aki.Protocol.gmm.create(t));
            if (_.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs)
            {
                const l = [];
                Object.keys(_.bMs).forEach(e =>
                {
                    l.push(
                    {
                        L8n: Number(e),
                        UVn: _.bMs[e]
                    })
                }), ComposeController.zfm(l, o)
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Compose", 91, "批量合成被服务端拒绝", ["code", _.Cvs], ["batchItems", ComposeController.BnS(t.vmm)]), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(_.Cvs, 26720), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ComposeFail)
        }
    }
    static async SendSynthesisItemRequestNew(e, o, t, r)
    {
        var a = new Protocol_1.Aki.Protocol.gmm;
        a.vmm = [
        {
            s5n: e,
            m9n: o,
            pmm: t.filter(e => 0 < e.UVn)
        }];
        const n = await Net_1.Net.CallAsync(19088, Protocol_1.Aki.Protocol.gmm.create(a));
        if (n.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs)
        {
            const s = [];
            Object.keys(n.bMs).forEach(e =>
            {
                s.push(
                {
                    L8n: Number(e),
                    UVn: n.bMs[e]
                })
            }), ComposeController.zfm(s, r)
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Compose", 91, "纯化合成被服务端拒绝", ["itemId", e], ["count", o], ["code", n.Cvs], ["costItems", ComposeController.knS(a.vmm[0].pmm)]), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(n.Cvs, 26720), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ComposeFail)
    }
    static async SendSynthesisItemRequest(e, o, t)
    {
        var r = new Protocol_1.Aki.Protocol.rCs;
        a = (r.s5n = e; r.Q6n = o; r.m9n = t; r.AVn = ModelManager_1.ModelManager.ComposeModel.CurrentInteractCreatureDataLongId, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 50, "10275_请求合成道具"), await Net_1.Net.CallAsync(24085, Protocol_1.Aki.Protocol.rCs.create(r)));
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 50, "10275_请求合成道具返回"); a.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs)
        {
            let e = void 0;
            (e = (e = (e = (e = e || ModelManager_1.ModelManager.ComposeModel.GetStructureDataById(a.s5n)) || ModelManager_1.ModelManager.ComposeModel.GetReagentProductionDataById(a.s5n)) || ModelManager_1.ModelManager.ComposeModel.GetPurificationDataById(a.s5n)) || ModelManager_1.ModelManager.ComposeModel.GetCollectDataById(a.s5n)) && (e.LastRoleId = a.Q6n);
            var n = a.MPs;
            0 !== a.EPs.length && n.push(...a.EPs), ComposeController.zfm(n)
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Compose", 91, "合成道具被服务端拒绝", ["id", e], ["roleId", o], ["count", t], ["interactEntityId", r.AVn], ["code", a.Cvs]), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(a.Cvs, 24774), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ComposeFail)
    }
    static knS(e)
    {
        return e.map(e => e.L8n + "x" + e.UVn).join(",")
    }
    static BnS(e)
    {
        return e.map(e => `${e.s5n}x${e.m9n}{${ComposeController.knS(e.pmm)}}`).join("|")
    }
    static GnS(e)
    {
        var o, t;
        r = [];
        for ([o, t] of e) r.push(o + "x" + t);
        return r.join(",")
    }
    static zfm(e, o)
    {
        var t = ModelManager_1.ModelManager.ComposeModel;
        r = t.GetComposeInfo();
        a = r.ComposeLevel;
        n = t.GetComposeMaxLevel();
        s = t.GetComposeLevelByLevel(n);
        r = r.TotalProficiency;
        s = s.Completeness;
        let _ = void 0;
        1 === t.CurrentComposeListType && (t.LastExp < s || a < n && r < s) && (s = t.GetComposeLevelByLevel(Math.min(n, a + 1)); n = {
            FromProgress: t.LastExp,
            ToProgress: r,
            MaxProgress: s.Completeness
        }; _ = [n]);
        t.LastExp = r;
        const l = [];
        for (const m of e)
        {
            var i = m.L8n;
            C = m.UVn;
            i = new RewardItemData_1.RewardItemData(i, C);
            l.push(i)
        }
        o ? o() : ComposeController.PlayCompositeWorkingDisplay(() =>
        {
            ComposeController.ZIi(SUCCESS_AUDIO_ID), ComposeController.PlayCompositeLoopDisplay(), ItemRewardController_1.ItemRewardController.OpenCompositeRewardView(2004, !0, l, _)
        }) || ItemRewardController_1.ItemRewardController.OpenCompositeRewardView(2004, !0, l, _), ModelManager_1.ModelManager.ComposeModel.UpdateComposeItemList(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ComposeSuccess)
    }
    static async SendExchangeItemRequest(e, o, t, r)
    {
        var a, n, s, _;
        l = new Protocol_1.Aki.Protocol.Np_;
        l = (l.Mjl = e; l.Ejl = o; l.Ijl = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 5, "请求置换"), await Net_1.Net.CallAsync(26427, Protocol_1.Aki.Protocol.Np_.create(l)));
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 5, "请求置换返回");
        l.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? (n = []; s = e; _ = t / (a = ModelManager_1.ModelManager.ComposeModel.GetExchangeCountByTargetId(e)); s = new RewardItemData_1.RewardItemData(s, _), n.push(s), r ? r() : ItemRewardController_1.ItemRewardController.OpenCompositeRewardView(2004, !0, n, void 0); _ = {
            L8n: e,
            UVn: t / a
        }, ModelManager_1.ModelManager.ComposeModel.UpdateComposeItemList([_]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ComposeSuccess)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Compose", 91, "置换被服务端拒绝", ["targetId", e], ["consumeItemId", o], ["consumeCount", t], ["code", l.Cvs]), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(l.Cvs, 24774), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ComposeFail))
    }
    static async SendBatchMaterialReplaceRequest(o, t, r)
    {
        var e, a;
        n = ModelManager_1.ModelManager.ComposeModel.GetExchangeCountByTargetId(o);
        s = {};
        let _ = 0;
        for ([e, a] of t) s[e.toString()] = a, _ += a / n;
        var l = {
            Mjl: o,
            uGm: _,
            tpc: s
        };
        i = new Protocol_1.Aki.Protocol.lQp;
        l = (i.uQp = [l], Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 5, "请求批量置换"), await Net_1.Net.CallAsync(25690, Protocol_1.Aki.Protocol.lQp.create(i)));
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 5, "请求批量置换返回"); l.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs)
        {
            let e = 0;
            for (var [, C] of t) e += C / n;
            var i = [];
            m = new RewardItemData_1.RewardItemData(o, e);
            m = (i.push(m), r ? r() : ItemRewardController_1.ItemRewardController.OpenCompositeRewardView(2004, !0, i, void 0),
            {
                L8n: o,
                UVn: e
            });
            ModelManager_1.ModelManager.ComposeModel.UpdateComposeItemList([m]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ComposeSuccess)
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Compose", 91, "批量置换被服务端拒绝", ["targetId", o], ["targetNum", _], ["code", l.Cvs], ["consumeItems", ComposeController.GnS(t)]), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(l.Cvs, 21431), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ComposeFail)
    }
    static SendSynthesisLevelRewardRequest()
    {
        var e;
        ComposeController.eTi ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 50, "已经请求过10278_领取制药等级奖励，等待返回") : (e = new Protocol_1.Aki.Protocol.sCs; ComposeController.eTi = !0, Net_1.Net.Call(15075, Protocol_1.Aki.Protocol.sCs.create(e); e =>
        {
            ComposeController.eTi = !1;
            e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 50, "10278_领取制药等级奖励返回"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpgradeComposeLevel)) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 21274)
        }))
    }
    static SendSynthesisFormulaUnlockRequest(t)
    {
        var e = new Protocol_1.Aki.Protocol.lCs;
        e.s5n = t, Net_1.Net.Call(23511, Protocol_1.Aki.Protocol.lCs.create(e); e =>
        {
            var o;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Compose", 50, "10281_制药配方解锁请求返回");
            e.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs ? (ModelManager_1.ModelManager.ComposeModel.UnlockReagentProductionData(e.s5n), ModelManager_1.ModelManager.ComposeModel.UnlockStructureData(e.s5n); o = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(t); o = ConfigManager_1.ConfigManager.ComposeConfig.GetLocalText(o.Name), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("ComposeStudy", o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdateComposeFormula)) : ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 23763)
        })
    }
    static CheckIsBuff(e, o)
    {
        return ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(o).RoleList.includes(e)
    }
    static GetComposeInfoText(e)
    {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        let o = "";
        for (const t of ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillList(e.SkillId)) 0 !== t.LeftSkillEffect && (o = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.SkillDescribe), ...t.SkillDetailNum));
        return o
    }
    static GetComposeItemList()
    {
        return ModelManager_1.ModelManager.ComposeModel.GetComposeItemList()
    }
    static SetSelectedComposeLevel(e)
    {
        ModelManager_1.ModelManager.ComposeModel.SelectedComposeLevel = e
    }
    static GetSelectedComposeLevel()
    {
        return ModelManager_1.ModelManager.ComposeModel.SelectedComposeLevel
    }
    static GetRewardLevelInfo()
    {
        return ModelManager_1.ModelManager.ComposeModel.GetComposeInfo()
    }
    static GetComposeLevelByLevel(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.GetComposeLevelByLevel(e)
    }
    static GetSumExpByLevel(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.GetSumExpByLevel(e)
    }
    static GetDropIdByLevel(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.GetDropIdByLevel(e)
    }
    static GetComposeMaxLevel()
    {
        return ModelManager_1.ModelManager.ComposeModel.GetComposeMaxLevel()
    }
    static CheckCanReagentProduction(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.CheckCanReagentProduction(e)
    }
    static CheckCanPurification(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.CheckCanPurification(e)
    }
    static CheckCanCollect(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.CheckCanCollect(e)
    }
    static CheckCanExchange(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.CheckCanExchange(e)
    }
    static CheckCanStructure(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.CheckCanStructure(e)
    }
    static CheckIsBuffEx(e, o)
    {
        var t = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(o);
        if (!t.RoleList.includes(e))
            for (const r of ModelManager_1.ModelManager.RoleModel.GetRoleIdList())
                if (t.RoleList.includes(r)) return !0;
        return !1
    }
    static GetComposeText(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.GetComposeText(e)
    }
    static GetComposeId(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.GetComposeId(e)
    }
    static CheckShowRoleView()
    {
        return !0
    }
    static GetMaxCreateCount(e, o)
    {
        return ModelManager_1.ModelManager.ComposeModel?.IsInPurificationList() ? ModelManager_1.ModelManager.ComposeModel.GetMaxCreateCountPurification(e, o) : (e = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(e); e = ComposeController.Hqt(e.ConsumeItems, e.LimitCount), !o || o.TotalMakeCountInLimitTime <= 0 ? e : (o = o.TotalMakeCountInLimitTime - o.MadeCountInLimitTime, Math.min(e, o)))
    }
    static Hqt(e, o)
    {
        let t = 0;
        t = 0 !== o ? o : CommonParamById_1.configCommonParamById.GetIntConfig("max_cooking_count");
        for (const n of e)
        {
            var r = n.Count;
            a = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(n.ItemId);
            if (a < r) return 0;
            a = MathUtils_1.MathUtils.GetFloatPointFloor(a / r, 0);
            t = t < a ? t : a
        }
        return t
    }
    static async SendManufacture(e, o)
    {
        var t, r;
        ModelManager_1.ModelManager.ComposeModel.CheckComposeMaterialEnough(e) ? (1 === ModelManager_1.ModelManager.ComposeModel.CurrentComposeListType && ModelManager_1.ModelManager.ComposeModel.CleanAddExp(), ModelManager_1.ModelManager.ComposeModel?.IsInPurificationList() ? (t = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(e).ItemId; r = [...ModelManager_1.ModelManager.ComposeModel.GetCurrentComposeMaterialList()], ModelManager_1.ModelManager.ComposeModel.SetCurrentComposeMaterialList(void 0), await ComposeController.SendSynthesisItemRequestNew(t, o, r)) : await ComposeController.SendSynthesisItemRequest(e; ComposeController.GetCurrentRoleId(), o)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Compose", 91, "合成材料不足,本地拦截未发请求", ["configId", e], ["count", o], ["listType", ModelManager_1.ModelManager.ComposeModel.CurrentComposeListType]), ComposeController.PlayCompositeFailDisplay(() =>
        {
            ComposeController.PlayCompositeLoopDisplay()
        }))
    }
    static async SendExchangeRequest(e, o, t, r)
    {
        var a = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(o);
        a < t ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Compose", 91, "置换材料不足,本地拦截未发请求", ["targetId", e], ["consumeItemId", o], ["need", t], ["have", a]), ComposeController.PlayCompositeFailDisplay(() =>
        {
            ComposeController.PlayCompositeLoopDisplay()
        })) : await this.SendExchangeItemRequest(e, o, t, r)
    }
    static GetCurrentRoleId()
    {
        return ModelManager_1.ModelManager.ComposeModel.CurrentComposeRoleId
    }
    static SetCurrentRoleId(e)
    {
        ModelManager_1.ModelManager.ComposeModel.CurrentComposeRoleId = e
    }
    static GetManufactureMaterialList(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.GetComposeMaterialList(e)
    }
    static GetHelpRoleItemDataList(e)
    {
        return ModelManager_1.ModelManager.ComposeModel.GetHelpRoleItemDataList(e)
    }
    static GetComposeRoleId(e)
    {
        switch (ModelManager_1.ModelManager.ComposeModel.CurrentComposeListType)
        {
            case 1:
                return ModelManager_1.ModelManager.ComposeModel.GetReagentProductionRoleId(e);
            case 2:
                return ModelManager_1.ModelManager.ComposeModel.GetStructureRoleId(e);
            case 3:
                return ModelManager_1.ModelManager.ComposeModel.GetPurificationRoleId(e);
            case 5:
                return ModelManager_1.ModelManager.ComposeModel.GetCollectRoleId(e);
            default:
                return 0
        }
    }
    static CheckCanShowExpItem()
    {
        return 1 === ModelManager_1.ModelManager.ComposeModel.CurrentComposeListType
    }
    static CheckCanGetComposeLevel()
    {
        var e = ModelManager_1.ModelManager.ComposeModel.GetComposeInfo();
        if (e.ComposeLevel !== ModelManager_1.ModelManager.ComposeModel.GetComposeMaxLevel())
        {
            var o = ModelManager_1.ModelManager.ComposeModel.GetSumExpByLevel(e.ComposeLevel);
            if (e.TotalProficiency >= o) return !0
        }
        return !1
    }
    static PlayCompositeEnterDisplay(e)
    {
        this.ClearCompositeDisplay();
        var o;
        t = this.jqt();
        t && (o = ModelManager_1.ModelManager.ComposeModel.ComposeEnterFlow, ComposeController.PlayCompositeFlow(o), ComposeController.ZIi(ENTER_AUDIO_ID), Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 65, "[CompositeDisplay]播放进入合成表现"), t.AddTag(-234527092); this.tTi = e; this.iTi = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.tTi && this.tTi()
        }, ComposeDefine_1.COMPOSITE_ENTER_SEQUENCE_TIME_LENGTH))
    }
    static PlayCompositeLoopDisplay()
    {
        this.ClearCompositeDisplay();
        var e = this.jqt();
        e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 65, "[CompositeDisplay]播放合成循环表现"), e.AddTag(236686531))
    }
    static PlayCompositeWorkingDisplay(e)
    {
        this.ClearCompositeDisplay();
        var o = this.jqt();
        if (!o) return !1;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBeginPlayCompositeWorkingDisplay), Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 65, "[CompositeDisplay]播放合成工作中表现");
        return o.AddTag(686058684);
        this.oTi = e;
        this.iTi = TimerSystem_1.TimerSystem.Delay(() =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayCompositeWorkingDisplayFinished);
            this.oTi && this.oTi()
        }, ComposeDefine_1.COMPOSITE_WORKING_SEQUENCE_TIME_LENGTH), !0
    }
    static PlayCompositeFlow(e)
    {
        var o;
        e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 65, "[PlayCompositeFlow]播放D级剧情", ["FlowListName", e.FlowListName], ["StateId", e.StateId], ["FlowId", e.FlowId]); o = {
            ViewName: "ComposeCarryOnView",
            Position: 2,
            TextWidth: 700
        }, ControllerHolder_1.ControllerHolder.FlowController.StartFlowForView(e.FlowListName, e.StateId, e.FlowId, o))
    }
    static ZIi(e, o)
    {
        var t = ConfigManager_1.ConfigManager.AudioConfig.GetAudioPath(e);
        t && (AudioController_1.AudioController.PostEventByUi(t.Path, o), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Compose", 65, "播放合成台音频", ["audioId", e])
    }
    static PlayLeaveCompositeAudio()
    {
        this.ZIi(LEAVE_AUDIO_ID)
    }
    static PlayCompositeFailDisplay(e)
    {
        this.ClearCompositeDisplay();
        var o;
        t = this.jqt();
        t && (o = ModelManager_1.ModelManager.ComposeModel.ComposeFailFlow, ComposeController.PlayCompositeFlow(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 65, "[CompositeDisplay]播放合成失败表现"), t.AddTag(-269686894); this.rTi = e; this.iTi = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.rTi && this.rTi()
        }, ComposeDefine_1.COMPOSITE_FAIL_SEQUENCE_TIME_LENGTH))
    }
    static ClearCompositeDisplay()
    {
        var e = this.jqt();
        e && (e.RemoveTag(-269686894), e.RemoveTag(686058684), e.RemoveTag(236686531), e.RemoveTag(-234527092), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Test", 65, "[CompositeDisplay]清理所有GameplayTag");
        this.tTi = void 0;
        this.oTi = void 0;
        this.rTi = void 0;
        this.iTi && TimerSystem_1.TimerSystem.Has(this.iTi) && (TimerSystem_1.TimerSystem.Remove(this.iTi); this.iTi = void 0)
    }
    static jqt()
    {
        if (this.YIi)
        {
            var e = EntitySystem_1.EntitySystem.Get(this.YIi);
            if (e) return e.GetComponent(218)
        }
    }
}(exports.ComposeController = ComposeController).iTi = void 0;
ComposeController.tTi = void 0;
ComposeController.oTi = void 0;
ComposeController.rTi = void 0;
ComposeController.YIi = void 0;
ComposeController.Nqt = () =>
{
    ModelManager_1.ModelManager.ComposeModel.CreatePurificationDataList()
};
ComposeController.XIi = e =>
{
    if (1 === CommonManager_1.CommonManager.GetCurrentSystem()) switch (e)
    {
        case 0:
            ModelManager_1.ModelManager.ComposeModel.CurrentComposeViewType = 1;
            break;
        case 1:
            ModelManager_1.ModelManager.ComposeModel.CurrentComposeViewType = 2;
            break;
        case 2:
            ModelManager_1.ModelManager.ComposeModel.CurrentComposeViewType = 3
    }
}, ComposeController.$Ii = (e, o) =>
{
    var t = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(e);
    (t.ShowTypes.includes(35) || t.ShowTypes.includes(37)) && (t = ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaByFormulaItemId(e); e = ConfigManager_1.ConfigManager.ComposeConfig.GetLocalText(t.Name), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("ComposeStudy", e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UpdateFormula))
}, ComposeController.$Ge = e =>
{
    "ItemTipsView" === e && (ModelManager_1.ModelManager.ComposeModel.ComposeSelectItem = void 0)
};
ComposeController.QIi = () =>
{
    ModelManager_1.ModelManager.ComposeModel.UpdateHelpRoleItemDataList()
};
ComposeController.eTi = !1;
//# sourceMappingURL=ComposeController.js.map
