"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CalabashController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
InventoryController_1 = require("../Inventory/InventoryController");
PhantomStackUtil_1 = require("../Inventory/PhantomStackUtil");
CalabashDefine_1 = require("./CalabashDefine");
VisionRefineAttributeItem_1 = require("./New/VisionRefine/VisionRefineAttributeItem");
VisionRefineSubResultView_1 = require("./New/VisionRefine/VisionRefineSubResultView");
class CalabashController extends UiControllerBase_1.UiControllerBase
{
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView, CalabashController.Oft), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVisionRefineSubNeedAck, CalabashController.q4g)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView, CalabashController.Oft), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVisionRefineSubNeedAck, CalabashController.q4g)
    }
    static OpenCalabashUpgradeSuccessView(e)
    {
        UiManager_1.UiManager.OpenView("CalabashUpgradeSuccessView", e)
    }
    static BuildRefineSubVerticalLeftDataByUid(o, a, t)
    {
        var r = [];
        for (let e = 0; e < 5; e++)
        {
            var n = new VisionRefineAttributeItem_1.VisionRefineAttributeItemData;
            if (void 0 !== o)
            {
                var l = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(o)?.GetEquipmentViewPreviewData();
                if (void 0 !== l && void 0 !== l[e])
                {
                    n.NameTextId = l[e].GetSubPropName();
                    n.NumberText = l[e].GetAttributeValueString();
                    n.IsChosen = a.has(e);
                    n.CanInteractive = !1;
                    l = l[e].PhantomSubProp.Yws;
                    const i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(l);
                    n.IsRecommend = !!t && void 0 !== t.find(e => e.GetAttrId() === i.PropId && e.GetAddType() === i.AddType)
                }
                else n.NameTextId = CalabashDefine_1.VISION_REFINE_NON_UPGRADE_TEXT_ID;
                n.CanInteractive = !1
            }
            else n.NameTextId = CalabashDefine_1.VISION_REFINE_UNSELECTED_TEXT_ID;
            n.CanInteractive = !1;
            r.push(n)
        }
        return r
    }
    static BuildRefineSubVerticalRightDataByUid(o, a, t, r)
    {
        var n = [];
        for (let e = 0; e < 5; e++)
        {
            var l = new VisionRefineAttributeItem_1.VisionRefineAttributeItemData;
            if (void 0 !== o)
            {
                var i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(o);
                s = t.has(e);
                i = i?.GetEquipmentViewPreviewData();
                if (void 0 !== i && void 0 !== i[e])
                {
                    var i = i[e];
                    _ = a[e].Yws;
                    const C = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(_);
                    l.NameTextId = i.GetSubPropNameByPropId(_);
                    l.NumberText = i.GetAttributeValueStringByPropId(_, a[e].e5n);
                    l.ForceCheckboxActive = !1;
                    l.HasNewIcon = !s;
                    l.IsChosen = s;
                    l.CanInteractive = !1;
                    l.IsRecommend = !!r && void 0 !== r.find(e => e.GetAttrId() === C.PropId && e.GetAddType() === C.AddType)
                }
                else l.NameTextId = CalabashDefine_1.VISION_REFINE_NON_UPGRADE_TEXT_ID;
                l.CanInteractive = !1
            }
            else l.NameTextId = CalabashDefine_1.VISION_REFINE_UNSELECTED_TEXT_ID;
            l.CanInteractive = !1;
            n.push(l)
        }
        return n
    }
    static kft()
    {
        UiManager_1.UiManager.IsViewShow("CalabashUnlockItemView") || !UiManager_1.UiManager.IsViewShow("BattleView") || ModelManager_1.ModelManager.SundryModel.IsBlockTips || UiManager_1.UiManager.OpenView("CalabashUnlockItemView", ModelManager_1.ModelManager.CalabashModel.CalabashUnlockTipsList.shift())
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(26231; this.Fft), Net_1.Net.Register(19232; this.Vft), Net_1.Net.Register(19704; this.Hft), Net_1.Net.Register(29235; this.jft), Net_1.Net.Register(17696; this.PhantomDirectRefiningWeeklyResetNotify)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(26231), Net_1.Net.UnRegister(19232), Net_1.Net.UnRegister(19704), Net_1.Net.UnRegister(29235), Net_1.Net.UnRegister(17696)
    }
    static RequestMultiCalabashLevelReward(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "请求领取幻象等级奖励");
        var o = Protocol_1.Aki.Protocol.C8u.create();
        o.F6n = e, Net_1.Net.Call(24758, o; e =>
        {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25936)
        })
    }
    static TwS(e)
    {
        var o = [];
        for (const t of e)
        {
            var a = Protocol_1.Aki.Protocol.jeS.create();
            a.b9n = t.IncId;
            a.m9n = PhantomStackUtil_1.PhantomStackUtil.GetUnitCount(t), o.push(a)
        }
        return o
    }
    static RequestPhantomRefiningRequest(e)
    {
        var o = Protocol_1.Aki.Protocol.Gls.create();
        o.HeS = CalabashController.TwS(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 96, "[声骸堆叠] 单次回收请求", ["request", o]), Net_1.Net.Call(18241, o; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23831) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRecoveryResult, e))
        })
    }
    static PhantomBatchDirectRefiningRequest(e)
    {
        var o = Protocol_1.Aki.Protocol.dyg.create();
        o.HeS = CalabashController.TwS(e);
        o.Cyg = ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTargetFetterGroup, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 96, "[声骸堆叠] 定向融合回收请求", ["request", o]), Net_1.Net.Call(21585, o; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25536) : (ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTime = e.gyg, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRecoveryBatchResult, e)))
        })
    }
    static RequestBatchRefiningRequest(e)
    {
        var o = Protocol_1.Aki.Protocol.$m_.create();
        o.HeS = CalabashController.TwS(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 96, "[声骸堆叠] 批量回收请求", ["request", o]), Net_1.Net.Call(27681, o; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25267) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRecoveryBatchResult, e))
        })
    }
    static JumpToCalabashCollectTabView(e)
    {
        this.JumpToCalabashRootView("CalabashCollectTabView",
        {
            MonsterId: e
        })
    }
    static JumpToCalabashCollectTabViewOnlyShow(e, o)
    {
        this.JumpToCalabashRootView("CalabashCollectTabView",
        {
            MonsterId: e,
            OnlyShow: o
        })
    }
    static JumpToCalabashRootView(e, o)
    {
        let a = 10003;
        "VisionRecoveryTabView" === e ? a = 10024001 : "VisionRefineTabView" === e && (a = 10083), ModelManager_1.ModelManager.FunctionModel.IsOpen(a) ? (e = {
            TabViewName: e,
            Param: o
        }, UiManager_1.UiManager.OpenView("CalabashRootView", e)) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1.VISION_REFINE_FUNCTION_NOT_OPEN_TIP_TEXT_ID)
    }
    static RequestPhantomPolishRequest(e, o)
    {
        var a = Protocol_1.Aki.Protocol.Jrc.create();
        a.b9n = e;
        a.zrc = o, Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 76, "RequestPhantomPolishRequest", ["id", e], ["propItemId", o]), Net_1.Net.Call(29975, a; e =>
        {
            if (e && e.xPs)
            {
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) return e.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrPhantomPkgFull ? void ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeScrollingTipsView(e.Q4n, []) : void ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19231);
                (e.FeS || e.VeS) && InventoryController_1.InventoryController.ApplyPhantomStackSplitAndMerge(e.FeS ? [e.FeS] : void 0, e.VeS ? [e.VeS] : void 0, "PhantomPolish"), ModelManager_1.ModelManager.InventoryModel.UpdatePhantomItemData(e.xPs, "PhantomPolish"), ModelManager_1.ModelManager.PhantomBattleModel.UpdatePhantomBattleData(e.xPs), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRefineResult, e)
            }
        })
    }
    static async RequestPhantomBatchPolishRequest(e, o)
    {
        var a = Protocol_1.Aki.Protocol.SSg.create();
        e = (a.HeS = CalabashController.TwS(e); a.zrc = o, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 96, "[声骸堆叠] 批量洗练请求", ["request", a]), await Net_1.Net.CallAsync(20797, a));
        if (void 0 !== e)
        {
            if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) return e.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_ErrPhantomPkgFull ? void ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeScrollingTipsView(e.Q4n, []) : void ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28353);
            InventoryController_1.InventoryController.ApplyPhantomStackSplitAndMerge(e.NeS, e.VeS, "PhantomBatchPolish");
            for (const t of e.RSg) ModelManager_1.ModelManager.InventoryModel.UpdatePhantomItemData(t, "PhantomBatchPolish"), ModelManager_1.ModelManager.PhantomBattleModel.UpdatePhantomBattleData(t);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRefineBatchMainResult, e)
        }
    }
    static async RequestPhantomVicePolishRequest(e, o)
    {
        var a = Protocol_1.Aki.Protocol.ESg.create();
        e = (a.b9n = e; a.LSg = o, await Net_1.Net.CallAsync(21516, a));
        void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23904) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Calabash", 65, "RequestPhantomVicePolishRequest", ["response", e]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRefineSubPreviewResult, e)))
    }
    static async RequestPhantomVicePolishAckRequest(e, o)
    {
        var a = Protocol_1.Aki.Protocol.TSg.create();
        e = (a.b9n = e; a.wSg = o, await Net_1.Net.CallAsync(19970, a));
        void 0 !== e && void 0 !== e.xPs && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22960) : (ModelManager_1.ModelManager.InventoryModel.UpdatePhantomItemData(e.xPs, "PhantomVicePolishAck"), ModelManager_1.ModelManager.PhantomBattleModel.UpdatePhantomBattleData(e.xPs), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Calabash", 65, "RequestPhantomVicePolishAckRequest", ["response", e], ["ack", o]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRefineSubResult, e, o)))
    }
}
exports.CalabashController = CalabashController, (_a = CalabashController).Oft = () =>
{
    0 !== ModelManager_1.ModelManager.CalabashModel.CalabashUnlockTipsList.length && CalabashController.kft()
};
CalabashController.q4g = () =>
{
    var t;
    r = ModelManager_1.ModelManager.PhantomBattleModel?.GetPhantomBattleDataMap();
    if (void 0 !== r)
    {
        let e = void 0;
        o = void 0;
        a = void 0;
        for (var [n, l] of r)
            if (0 < l.GetUnAckSubProp().length)
            {
                e = n;
                o = l.GetUnAckSubProp();
                a = l.GetLockSubPropIndices();
                break
            } Log_1.Log.CheckDebug() && Log_1.Log.Debug("Calabash", 65, "OnVisionRefineSubNeedAck", ["uid", e]), void 0 !== e && (r = new VisionRefineSubResultView_1.VisionRefineBatchResultViewData; t = new Set(a); r.LeftAttrList = CalabashController.BuildRefineSubVerticalLeftDataByUid(e, t, void 0); r.RightAttrList = CalabashController.BuildRefineSubVerticalRightDataByUid(e, o, t, void 0); r.OnClickCancel = async () =>
        {
            await ControllerHolder_1.ControllerHolder.CalabashController.RequestPhantomVicePolishAckRequest(e, !1)
        }; r.OnClickConfirm = async () =>
        {
            await ControllerHolder_1.ControllerHolder.CalabashController.RequestPhantomVicePolishAckRequest(e, !0)
        }; r.UniqueId = e; r.ConfirmTipTextId = "Text_UnconfirmedResultTips_Text", UiManager_1.UiManager.OpenView("VisionRefineSubResultView", r))
    }
};
CalabashController.Fft = e =>
{
    var o;
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "服务端推送吸收器信息"), ModelManager_1.ModelManager.CalabashModel.CalabashInstance && (o = ModelManager_1.ModelManager.CalabashModel.GetCurrentExp(), ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel() !== e.ELs.F6n) && (o = {
        AddExp: !1,
        PreLevel: ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel(),
        PreExp: o,
        CurLevel: e.ELs.F6n,
        CurExp: o
    }, _a.OpenCalabashUpgradeSuccessView(o)), ModelManager_1.ModelManager.CalabashModel.SetCalabashInstanceBaseInfo(e.ELs), ModelManager_1.ModelManager.CalabashModel.SetCalabashInstanceConfigInfo(e.yLs), ModelManager_1.ModelManager.CalabashModel.UpdateCalabashDevelopRewardData()
};
CalabashController.Vft = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "服务端推送吸收器经验变化信息");
    var o = e.TLs;
    a = e.ILs;
    t = ModelManager_1.ModelManager.CalabashModel.GetCurrentExp();
    r = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel();
    t = {
        AddExp: !0,
        PreLevel: r,
        PreExp: t,
        CurLevel: o,
        CurExp: a
    };
    ModelManager_1.ModelManager.CalabashModel.SetCurrentExp(a), ModelManager_1.ModelManager.CalabashModel.SetCalabashLevel(o), ModelManager_1.ModelManager.CalabashModel.SetCalabashInstanceConfigInfo(e.yLs), ModelManager_1.ModelManager.CalabashModel.UpdateCalabashDevelopRewardData(), _a.OpenCalabashUpgradeSuccessView(t), r < o && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotRefreshCalabash)
};
CalabashController.Hft = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "服务端更新的葫芦经验图谱信息"), ModelManager_1.ModelManager.CalabashModel.SetUnlockCalabashDevelopReward(e.LLs), ModelManager_1.ModelManager.CalabashModel.UpdateCalabashDevelopRewardData()
};
CalabashController.jft = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "服务端更新的葫芦已获得奖励等级列表数据"), ModelManager_1.ModelManager.CalabashModel.SetCalabashLevelsReward(e.RLs)
};
CalabashController.PhantomDirectRefiningWeeklyResetNotify = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 5, "服务端更新定向融合次数");
    ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTime = e.gyg, UiManager_1.UiManager.IsViewOpen("CalabashRootView") && UiManager_1.UiManager.GetViewByName("CalabashRootView").GetIsVisionRecoveryTabViewOpen() && ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(439)).FunctionMap.set(1, () =>
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomDirectRefiningWeeklyReset)
    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
};
//# sourceMappingURL=CalabashController.js.map
