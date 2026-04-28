"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    Macro_1 = require("../../../Core/Preprocessor/Macro"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../Activity/ActivityControllerBase"),
    FloroRanchActivityData_1 = require("./Data/FloroRanchActivityData"),
    FloroRanchEntityActionSystem_1 = require("./Entity/FloroRanchEntityActionSystem"),
    FloroRanchActivityView_1 = require("./View/FloroRanchActivityView");
class FloroRanchController extends ActivityControllerBase_1.ActivityControllerBase {
    OnOpenView(o) {
        throw new Error("Method not implemented.")
    }
    OnGetActivityResource(o) {
        return "UiItem_ActivityPastureGuide"
    }
    OnCreateSubPageComponent(o) {
        return new FloroRanchActivityView_1.FloroRanchActivityView
    }
    OnCreateActivityData(o) {
        var e = new FloroRanchActivityData_1.FloroRanchActivityData;
        return ModelManager_1.ModelManager.FloroRanchModel.SetActivityData(e), e
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnShowActivityFirstUnlockView(o) {
        UiManager_1.UiManager.OpenView("FloroRanchUnlockTipView")
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(28956, FloroRanchController.bnu), Net_1.Net.Register(25717, FloroRanchController.MVu)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(28956), Net_1.Net.UnRegister(25717)
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange, FloroRanchController.qdi)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, FloroRanchController.qdi)
    }
    static SendFloroRanchStartPlayRequest(e, t, o, r, l) {
        var a = Protocol_1.Aki.Protocol.$iu.create();
        a.w6n = e, a.vru = t, o && r && (a.Jru = o, a.r5n = r), Net_1.Net.Call(15074, a, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 20463), l?.(void 0)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("FloroRanchGamePlay", 78, "弗洛洛牧场 游戏开始", ["SubInsId", o.Zru.vru], ["SkillId", o.Zru.RUs.Y2u.r5n], ["Races", o.Zru.Jru.join(",")], ["Stage", o.Zru.Gru], ["Day", o.Zru.Fru]), ModelManager_1.ModelManager.FloroRanchGamePlayModel.InitGame(e, o.Zru.Jru, o.Zru.RUs.Y2u.r5n, o.Zru.AEd), ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnterGame(o), l?.(o), ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().SetUnFinishedSubDungeonId(t)) : l?.(void 0)
        })
    }
    static SendFloroRanchPlayNextDayRequest(o, e, t) {
        var r = Protocol_1.Aki.Protocol.Yiu.create();
        r.w6n = o, r.vru = e, Net_1.Net.Call(19430, r, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 25094), t(void 0)) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchNextDayTaskRefresh, o.vlu), t(o)) : t(void 0)
        })
    }
    static FloroRanchPlayGachaRequest(o, e, t, r, l) {
        var a = Protocol_1.Aki.Protocol.Jiu.create();
        a.w6n = o, a.vru = e, a.J7n = t, a.w5n = r, Net_1.Net.Call(15821, a, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 28428), l(void 0)) : FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.AddEntities(o.b6s).then(() => {
                l(o)
            }) : l(void 0)
        })
    }
    static FloroRanchPlayRefreshGachaRequest(o, e, t, r) {
        var l = Protocol_1.Aki.Protocol.H2u.create();
        l.w6n = o, l.vru = e, l.w5n = t, Net_1.Net.Call(29716, l, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 27531), r(void 0)) : (ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnCurrencyChange(Number(MathUtils_1.MathUtils.LongToBigInt(o.nlu)), Number(MathUtils_1.MathUtils.LongToBigInt(o.slu))), r(o)) : r(void 0)
        })
    }
    static SendFloroRanchPlayShopBuyRequest(o, e, t, r, l, a, n) {
        var _ = Protocol_1.Aki.Protocol.eru.create();
        _.w6n = o, _.vru = e, _.rou = r, _.h5n = l, _.w5n = t, _.Xxs = a, Net_1.Net.Call(19130, _, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 19934), n(void 0)) : (ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnShopItemPurchased(o), n(o)) : n(void 0)
        })
    }
    static SendFloroRanchPlayRefreshShopRequest(o, e, t, r) {
        var l = Protocol_1.Aki.Protocol.A1u.create();
        l.w6n = o, l.vru = e, l.w5n = t, Net_1.Net.Call(19197, l, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 15287), r(void 0)) : (ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnCurrencyChange(Number(MathUtils_1.MathUtils.LongToBigInt(o.nlu)), Number(MathUtils_1.MathUtils.LongToBigInt(o.slu))), r(o)) : r(void 0)
        })
    }
    static SendFloroRanchPlaySelectCardGroupRequest(o, e, t, r) {
        var l = Protocol_1.Aki.Protocol.CRu.create();
        l.w6n = o, l.vru = e, l.J7n = t, Net_1.Net.Call(15553, l, o => {
            o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 26990), r(void 0)) : FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.AddEntities(o.vdu).then(() => {
                r(o)
            }))
        })
    }
    static SendFloroRanchExecuteSkillPlayRequest(o, e, t) {
        var r = Protocol_1.Aki.Protocol.W2u.create();
        r.w6n = o, r.vru = e, Net_1.Net.Call(19797, r, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 22359), t(!1)) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchNextDayTaskRefresh, o.vlu), t(!0)) : t(!1)
        })
    }
    static SendFloroRanchPlayEventChoiceRequest(o, e, t, r, l) {
        var a = Protocol_1.Aki.Protocol.iru.create();
        a.w6n = o, a.vru = e, a.J2s = t, a.l4c = r, Net_1.Net.Call(25486, a, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 28075), l(void 0)) : l(o) : l(void 0)
        })
    }
    static SendFloroRanchPlayTributeRequest(o, e, t) {
        var r = Protocol_1.Aki.Protocol.oru.create();
        r.w6n = o, r.vru = e, Net_1.Net.Call(29069, r, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 29219), t(void 0)) : (ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnTributeResult(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchNextDayTaskRefresh, o.vlu), t(o)) : t(void 0)
        })
    }
    static SendFloroRanchPlayUnlimitedModeRequest(o, e, t) {
        var r = Protocol_1.Aki.Protocol.sru.create();
        r.w6n = o, r.vru = e, Net_1.Net.Call(27495, r, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 16303), t?.(void 0)) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchInsertTask, o.vlu), ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsEndlessMode = !0, ModelManager_1.ModelManager.FloroRanchGamePlayModel.CurStage = o.tDu, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchStageInfoRefresh), t?.(o)) : t?.(void 0)
        })
    }
    static SendFloroRanchPlayRemoveUnitRequest(o, e, t, r) {
        var l = Protocol_1.Aki.Protocol.rlu.create();
        l.w6n = o, l.vru = e, l.Slu = t, Net_1.Net.Call(24506, l, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 22642), r(void 0)) : FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.RemoveEntity(t).then(() => {
                ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnCurrencyChange(Number(MathUtils_1.MathUtils.LongToBigInt(o.nlu)), Number(MathUtils_1.MathUtils.LongToBigInt(o.slu))), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchInsertTask, o.vlu), r(o)
            }) : r(void 0)
        })
    }
    static SendFloroRanchSettleDataRequest(o, e, t) {
        var r = Protocol_1.Aki.Protocol.N4u.create();
        r.w6n = o, r.vru = e, Net_1.Net.Call(29816, r, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 26326), t(void 0)) : t(o) : t(void 0)
        })
    }
    static SendFloroRanchSettleRequest(o, t, e, r) {
        var l = Protocol_1.Aki.Protocol.Qiu.create();
        l.w6n = o, l.vru = t, l.eou = e, Net_1.Net.Call(28219, l, o => {
            var e;
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 29300), r(void 0)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("FloroRanch", 71, "副本结算", ["isWin", o.ulu], ["subInstanceId", t]), r(o), e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(), o.ulu && e.UpdateFloroRanchSubDungeonPass(t), e.ClearUnFinishedSubDungeonId(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FloroRanchSettlement)) : r(void 0)
        })
    }
    static async SendFloroRanchReStartRequest(o, e, t, r) {
        var l, a = Protocol_1.Aki.Protocol.Qiu.create(),
            a = (a.w6n = o, a.vru = e, a.eou = !0, await Net_1.Net.CallAsync(28219, a));
        a ? a.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(a.Q4n, 29300) : (l = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(), a.ulu && l.UpdateFloroRanchSubDungeonPass(e), this.SendFloroRanchStartPlayRequest(o, e, t, r), await TimerSystem_1.GameplayTimerSystem.Wait(1e3)) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, "SendFloroRanchReStartRequest 失败")
    }
    static SendFloroRanchCloseTaskRequest(o, e, t, r) {
        var l = Protocol_1.Aki.Protocol.wCd.create();
        l.w6n = o, l.vru = e, l.PCd = t, Net_1.Net.Call(22576, l, o => {
            o ? o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 21598), r?.(void 0)) : r?.(o) : r?.(void 0)
        })
    }
    static RequestTaskReward(e) {
        const t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
        var o = new Protocol_1.Aki.Protocol.Niu;
        o.B6n = e, o.w6n = t.Id, Net_1.Net.Call(29880, o, o => {
            o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 27542) : t.UpdateTaskRewardStatus(e))
        })
    }
    static RequestMilestoneReward(e) {
        const t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
        var o = Protocol_1.Aki.Protocol.jiu.create();
        o.w6n = t.Id, o.Iru = e, Net_1.Net.Call(24181, o, o => {
            o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 29685), t.UpdateFloroRanchMilestoneDataList(e))
        })
    }
    static RequestUnlockTechPoint(e, t) {
        const r = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
        var o = Protocol_1.Aki.Protocol.Giu.create();
        o.w6n = r.Id, o.Eru = e, Net_1.Net.Call(22885, o, o => {
            o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 21610) : (r.UpdateFloroRanchTechnologyData(e), t(o)))
        })
    }
    static RequestComicRead() {
        const e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
        var o;
        e.GetIsReadComic() || ((o = new Protocol_1.Aki.Protocol.jZu).w6n = e.Id, Net_1.Net.Call(19752, o, o => {
            o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 23379) : e.ReadComic())
        }))
    }
    static RequestSubDungeonRead(e) {
        const t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
        var o = new Protocol_1.Aki.Protocol.NZu;
        o.w6n = t.Id, o.vru = e, Net_1.Net.Call(28623, o, o => {
            o && (o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 17332) : (t.UpdateFloroRanchSubDungeonRedDot([e]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id)))
        })
    }
}(exports.FloroRanchController = FloroRanchController).bnu = o => {
    var e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
    switch (o.fEu) {
        case Protocol_1.Aki.Protocol.vEu.Proto_FloroCard:
            e.UpdateFloroRanchCardData(o.gEu);
            break;
        case Protocol_1.Aki.Protocol.vEu.Proto_FloroToy:
            e.UpdateFloroRanchToyData(o.CEu);
            break;
        case Protocol_1.Aki.Protocol.vEu.Proto_FloroSkill:
            e.UpdateFloroRanchSkillData(o.pEu);
            break;
        case Protocol_1.Aki.Protocol.vEu.Proto_FloroTask:
            e.UpdateFloroRanchTaskData(o.Dwu);
            break;
        case Protocol_1.Aki.Protocol.vEu.Proto_FloroRace:
            e.UpdateFloroRanchRaceData(o.mEu);
            break;
        case Protocol_1.Aki.Protocol.vEu.Proto_FloroIns:
            e.UpdateFloroRanchDungeonUnLock(o.Nld);
            break;
        case Protocol_1.Aki.Protocol.vEu.Proto_FloroSubIns:
            e.UpdateFloroRanchSubDungeon(o.oAu);
            break;
        case Protocol_1.Aki.Protocol.vEu.q9u:
            e.UpdateFloroRanchSubDungeonHistoryData(o.G9u)
    }
}, FloroRanchController.MVu = o => {}, FloroRanchController.qdi = (o, e) => {
    var t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(!1);
    t && (t.GetFloroRanchParamConfig().MilestoneItemId === o && t.UpdateFloroRanchMilestoneItemCount(), t.GetFloroRanchParamConfig().TechPointItem === o) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FloroRanchDataRedDot)
};
//# sourceMappingURL=FloroRanchController.js.map