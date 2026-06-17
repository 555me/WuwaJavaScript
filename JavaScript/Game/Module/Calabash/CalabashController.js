"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CalabashController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    CalabashDefine_1 = require("./CalabashDefine"),
    VisionRefineAttributeItem_1 = require("./New/VisionRefine/VisionRefineAttributeItem"),
    VisionRefineSubResultView_1 = require("./New/VisionRefine/VisionRefineSubResultView");
class CalabashController extends UiControllerBase_1.UiControllerBase {
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView, CalabashController.Oft),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVisionRefineSubNeedAck, CalabashController
                .q4g)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView, CalabashController.Oft),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVisionRefineSubNeedAck,
                CalabashController.q4g)
    }
    static OpenCalabashUpgradeSuccessView(e) {
        UiManager_1.UiManager.OpenView("CalabashUpgradeSuccessView", e)
    }
    static BuildRefineSubVerticalLeftDataByUid(a, o, t) {
        var r = [];
        for (let e = 0; e < 5; e++) {
            var n = new VisionRefineAttributeItem_1.VisionRefineAttributeItemData;
            if (void 0 !== a) {
                var l = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(a)
                    ?.GetEquipmentViewPreviewData();
                if (void 0 !== l && void 0 !== l[e]) {
                    n.NameTextId = l[e].GetSubPropName(), n.NumberText = l[e].GetAttributeValueString(), n
                        .IsChosen = o.has(e), n.CanInteractive = !1;
                    l = l[e].PhantomSubProp.Yws;
                    const i = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(l);
                    n.IsRecommend = !!t && void 0 !== t.find(e => e.GetAttrId() === i.PropId && e
                    .GetAddType() === i.AddType)
                } else n.NameTextId = CalabashDefine_1.VISION_REFINE_NON_UPGRADE_TEXT_ID, n.CanInteractive = !1
            } else n.NameTextId = CalabashDefine_1.VISION_REFINE_UNSELECTED_TEXT_ID, n.CanInteractive = !1;
            r.push(n)
        }
        return r
    }
    static BuildRefineSubVerticalRightDataByUid(a, o, t, r) {
        var n = [];
        for (let e = 0; e < 5; e++) {
            var l = new VisionRefineAttributeItem_1.VisionRefineAttributeItemData;
            if (void 0 !== a) {
                var i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(a),
                    s = t.has(e),
                    i = i?.GetEquipmentViewPreviewData();
                if (void 0 !== i && void 0 !== i[e]) {
                    var i = i[e],
                        _ = o[e].Yws;
                    const C = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomSubPropertyById(_);
                    l.NameTextId = i.GetSubPropNameByPropId(_), l.NumberText = i
                        .GetAttributeValueStringByPropId(_, o[e].e5n), l.ForceCheckboxActive = !1, l
                        .HasNewIcon = !s, l.IsChosen = s, l.CanInteractive = !1, l.IsRecommend = !!r &&
                        void 0 !== r.find(e => e.GetAttrId() === C.PropId && e.GetAddType() === C.AddType)
                } else l.NameTextId = CalabashDefine_1.VISION_REFINE_NON_UPGRADE_TEXT_ID, l.CanInteractive = !1
            } else l.NameTextId = CalabashDefine_1.VISION_REFINE_UNSELECTED_TEXT_ID, l.CanInteractive = !1;
            n.push(l)
        }
        return n
    }
    static kft() {
        UiManager_1.UiManager.IsViewShow("CalabashUnlockItemView") || !UiManager_1.UiManager.IsViewShow(
                "BattleView") || ModelManager_1.ModelManager.SundryModel.IsBlockTips || UiManager_1.UiManager
            .OpenView("CalabashUnlockItemView", ModelManager_1.ModelManager.CalabashModel.CalabashUnlockTipsList
                .shift())
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(25240, this.Fft), Net_1.Net.Register(15894, this.Vft), Net_1.Net.Register(26061, this
            .Hft), Net_1.Net.Register(24902, this.jft), Net_1.Net.Register(16988, this
            .PhantomDirectRefiningWeeklyResetNotify)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(25240), Net_1.Net.UnRegister(15894), Net_1.Net.UnRegister(26061), Net_1.Net
            .UnRegister(24902), Net_1.Net.UnRegister(16988)
    }
    static RequestMultiCalabashLevelReward(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "请求领取幻象等级奖励");
        var a = Protocol_1.Aki.Protocol.C8u.create();
        a.F6n = e, Net_1.Net.Call(15448, a, e => {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29444)
        })
    }
    static RequestPhantomRefiningRequest(e) {
        const a = [];
        e.forEach(e => {
            a.push(e.IncId)
        });
        e = Protocol_1.Aki.Protocol.Gls.create();
        e.A8n = a, Net_1.Net.Call(17169, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20466) : EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.OnVisionRecoveryResult, e))
        })
    }
    static PhantomBatchDirectRefiningRequest(e) {
        const a = [];
        e.forEach(e => {
            a.push(e.IncId)
        });
        e = Protocol_1.Aki.Protocol.dyg.create();
        e.A8n = a, e.Cyg = ModelManager_1.ModelManager.CalabashModel.DirectionalFusionTargetFetterGroup, Net_1
            .Net.Call(23060, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23354) : (ModelManager_1
                        .ModelManager.CalabashModel.DirectionalFusionTime = e.gyg, EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.OnVisionRecoveryBatchResult, e)))
            })
    }
    static RequestBatchRefiningRequest(e) {
        const a = [];
        e.forEach(e => {
            a.push(e.IncId)
        });
        e = Protocol_1.Aki.Protocol.$m_.create();
        e.A8n = a, Net_1.Net.Call(23128, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19858) : EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.OnVisionRecoveryBatchResult, e))
        })
    }
    static JumpToCalabashCollectTabView(e) {
        this.JumpToCalabashRootView("CalabashCollectTabView", {
            MonsterId: e
        })
    }
    static JumpToCalabashCollectTabViewOnlyShow(e, a) {
        this.JumpToCalabashRootView("CalabashCollectTabView", {
            MonsterId: e,
            OnlyShow: a
        })
    }
    static JumpToCalabashRootView(e, a) {
        let o = 10003;
        "VisionRecoveryTabView" === e ? o = 10024001 : "VisionRefineTabView" === e && (o = 10083),
            ModelManager_1.ModelManager.FunctionModel.IsOpen(o) ? (e = {
                TabViewName: e,
                Param: a
            }, UiManager_1.UiManager.OpenView("CalabashRootView", e)) : ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId(CalabashDefine_1
                .VISION_REFINE_FUNCTION_NOT_OPEN_TIP_TEXT_ID)
    }
    static RequestPhantomPolishRequest(e, a) {
        var o = Protocol_1.Aki.Protocol.Jrc.create();
        o.b9n = e, o.zrc = a, Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 75,
            "RequestPhantomPolishRequest", ["id", e], ["propItemId", a]), Net_1.Net.Call(28904, o, e => {
            e && e.xPs && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1
                .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26576) : (
                    ModelManager_1.ModelManager.InventoryModel.UpdatePhantomItemData(e.xPs),
                    ModelManager_1.ModelManager.PhantomBattleModel.UpdatePhantomBattleData(e.xPs),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRefineResult, e)
                    ))
        })
    }
    static async RequestPhantomBatchPolishRequest(e, a) {
        var o = Protocol_1.Aki.Protocol.SSg.create(),
            e = (o.izl = e, o.zrc = a, await Net_1.Net.CallAsync(22198, o));
        if (void 0 !== e)
            if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20732);
            else {
                for (const t of e.RSg) ModelManager_1.ModelManager.InventoryModel.UpdatePhantomItemData(t),
                    ModelManager_1.ModelManager.PhantomBattleModel.UpdatePhantomBattleData(t);
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRefineBatchMainResult, e)
            }
    }
    static async RequestPhantomVicePolishRequest(e, a) {
        var o = Protocol_1.Aki.Protocol.ESg.create(),
            e = (o.b9n = e, o.LSg = a, await Net_1.Net.CallAsync(16307, o));
        void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15910) : (Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Calabash", 64, "RequestPhantomVicePolishRequest", ["response", e]), EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.OnVisionRefineSubPreviewResult, e)))
    }
    static async RequestPhantomVicePolishAckRequest(e, a) {
        var o = Protocol_1.Aki.Protocol.TSg.create(),
            e = (o.b9n = e, o.wSg = a, await Net_1.Net.CallAsync(15895, o));
        void 0 !== e && void 0 !== e.xPs && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1
            .ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20774) : (ModelManager_1
                .ModelManager.InventoryModel.UpdatePhantomItemData(e.xPs), ModelManager_1.ModelManager
                .PhantomBattleModel.UpdatePhantomBattleData(e.xPs), Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Calabash", 64, "RequestPhantomVicePolishAckRequest", ["response", e], ["ack", a]),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnVisionRefineSubResult, e, a)))
    }
}
exports.CalabashController = CalabashController, (_a = CalabashController)
    .Oft = () => {
        0 !== ModelManager_1.ModelManager.CalabashModel.CalabashUnlockTipsList.length && CalabashController.kft()
    }, CalabashController.q4g = () => {
        var t, r = ModelManager_1.ModelManager.PhantomBattleModel?.GetPhantomBattleDataMap();
        if (void 0 !== r) {
            let e = void 0,
                a = void 0,
                o = void 0;
            for (var [n, l] of r)
                if (0 < l.GetUnAckSubProp()
                    .length) {
                    e = n, a = l.GetUnAckSubProp(), o = l.GetLockSubPropIndices();
                    break
                } Log_1.Log.CheckDebug() && Log_1.Log.Debug("Calabash", 64, "OnVisionRefineSubNeedAck", ["uid", e]),
                void 0 !== e && (r = new VisionRefineSubResultView_1.VisionRefineBatchResultViewData, t = new Set(o), r
                    .LeftAttrList = CalabashController.BuildRefineSubVerticalLeftDataByUid(e, t, void 0), r
                    .RightAttrList = CalabashController.BuildRefineSubVerticalRightDataByUid(e, a, t, void 0), r
                    .OnClickCancel = async () => {
                        await ControllerHolder_1.ControllerHolder.CalabashController
                            .RequestPhantomVicePolishAckRequest(e, !1)
                    }, r.OnClickConfirm = async () => {
                            await ControllerHolder_1.ControllerHolder.CalabashController
                                .RequestPhantomVicePolishAckRequest(e, !0)
                        }, r.UniqueId = e, r.ConfirmTipTextId = "Text_UnconfirmedResultTips_Text", UiManager_1
                        .UiManager.OpenView("VisionRefineSubResultView", r))
        }
    }, CalabashController.Fft = e => {
        var a;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "服务端推送吸收器信息"), ModelManager_1.ModelManager.CalabashModel
            .CalabashInstance && (a = ModelManager_1.ModelManager.CalabashModel.GetCurrentExp(), ModelManager_1
                .ModelManager.CalabashModel.GetCalabashLevel() !== e.ELs.F6n) && (a = {
                AddExp: !1,
                PreLevel: ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel(),
                PreExp: a,
                CurLevel: e.ELs.F6n,
                CurExp: a
            }, _a.OpenCalabashUpgradeSuccessView(a)), ModelManager_1.ModelManager.CalabashModel
            .SetCalabashInstanceBaseInfo(e.ELs), ModelManager_1.ModelManager.CalabashModel
            .SetCalabashInstanceConfigInfo(e.yLs), ModelManager_1.ModelManager.CalabashModel
            .UpdateCalabashDevelopRewardData()
    }, CalabashController.Vft = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "服务端推送吸收器经验变化信息");
        var a = e.TLs,
            o = e.ILs,
            t = ModelManager_1.ModelManager.CalabashModel.GetCurrentExp(),
            r = ModelManager_1.ModelManager.CalabashModel.GetCalabashLevel(),
            t = {
                AddExp: !0,
                PreLevel: r,
                PreExp: t,
                CurLevel: a,
                CurExp: o
            };
        ModelManager_1.ModelManager.CalabashModel.SetCurrentExp(o), ModelManager_1.ModelManager.CalabashModel
            .SetCalabashLevel(a), ModelManager_1.ModelManager.CalabashModel.SetCalabashInstanceConfigInfo(e.yLs),
            ModelManager_1.ModelManager.CalabashModel.UpdateCalabashDevelopRewardData(), _a
            .OpenCalabashUpgradeSuccessView(t), r < a && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RedDotRefreshCalabash)
    }, CalabashController.Hft = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "服务端更新的葫芦经验图谱信息"), ModelManager_1.ModelManager
            .CalabashModel.SetUnlockCalabashDevelopReward(e.LLs), ModelManager_1.ModelManager.CalabashModel
            .UpdateCalabashDevelopRewardData()
    }, CalabashController.jft = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 10, "服务端更新的葫芦已获得奖励等级列表数据"), ModelManager_1.ModelManager
            .CalabashModel.SetCalabashLevelsReward(e.RLs)
    }, CalabashController.PhantomDirectRefiningWeeklyResetNotify = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Calabash", 5, "服务端更新定向融合次数"), ModelManager_1.ModelManager.CalabashModel
            .DirectionalFusionTime = e.gyg, UiManager_1.UiManager.IsViewOpen("CalabashRootView") && UiManager_1
            .UiManager.GetViewByName("CalabashRootView")
            .GetIsVisionRecoveryTabViewOpen() && ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(439))
                .FunctionMap.set(1, () => {
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.PhantomDirectRefiningWeeklyReset)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
    };
//# sourceMappingURL=CalabashController.js.map
