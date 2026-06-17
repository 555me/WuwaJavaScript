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
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    FloroRanchActivityData_1 = require("./Data/FloroRanchActivityData"),
    FloroRanchEntityActionSystem_1 = require("./Entity/FloroRanchEntityActionSystem"),
    FloroRanchActivityView_1 = require("./View/FloroRanchActivityView");
class FloroRanchController extends ActivityControllerBase_1.ActivityControllerBase {
        OnOpenView(e) {
            throw new Error("Method not implemented.")
        }
        OnGetActivityResource(e) {
            return "UiItem_ActivityPastureGuide"
        }
        OnCreateSubPageComponent(e) {
            return new FloroRanchActivityView_1.FloroRanchActivityView
        }
        OnCreateActivityData(e) {
            var o = new FloroRanchActivityData_1.FloroRanchActivityData,
                e = ModelManager_1.ModelManager.FloroRanchModel.GetActivityDataType(e.s5n);
            return ModelManager_1.ModelManager.FloroRanchModel.SetActivityData(e, o), o
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        OnShowActivityFirstUnlockView(e) {
            UiManager_1.UiManager.OpenView("FloroRanchUnlockTipView")
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(17779, FloroRanchController.bnu), Net_1.Net.Register(23967, FloroRanchController
                .MVu), Net_1.Net.Register(18581, FloroRanchController.CK0)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(17779), Net_1.Net.UnRegister(23967), Net_1.Net.UnRegister(18581)
        }
        OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange, FloroRanchController
                .qdi)
        }
        OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange,
                FloroRanchController.qdi)
        }
        static SendFloroRanchStartPlayRequest(t, r, e, o, l) {
            var n = Protocol_1.Aki.Protocol.$iu.create();
            n.w6n = t, n.vru = r, e && o && (n.Jru = e, n.r5n = o), Net_1.Net.Call(23970, n, e => {
                var o;
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17083), l?.(void 0)) : (Log_1.Log
                        .CheckInfo() && Log_1.Log.Info("FloroRanchGamePlay", 78, "弗洛洛牧场 游戏开始", ["SubInsId",
                            e.Zru.vru
                        ], ["SkillId", e.Zru.RUs.Y2u.r5n], ["Races", e.Zru.Jru.join(",")], ["Stage", e
                            .Zru.Gru
                        ], ["Day", e.Zru.Fru]), ModelManager_1.ModelManager.FloroRanchGamePlayModel
                        .InitGame(t, e.Zru.Jru, e.Zru.RUs.Y2u.r5n, e.Zru.AEd), o = ModelManager_1
                        .ModelManager.FloroRanchModel.GetActivityDataType(t), o = ModelManager_1
                        .ModelManager.FloroRanchModel.GetActivityData(o), ModelManager_1.ModelManager
                        .FloroRanchGamePlayModel.SetCurrentActivityData(o), ModelManager_1.ModelManager
                        .FloroRanchGamePlayModel.EnterGame(e), l?.(e), o.SetUnFinishedSubDungeonId(r)) : l?.
                    (void 0)
            })
        }
        static SendFloroRanchPlayNextDayRequest(e, o, t) {
            var r = Protocol_1.Aki.Protocol.Yiu.create();
            r.w6n = e, r.vru = o, Net_1.Net.Call(27486, r, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18691), t(void 0)) : (EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchNextDayTaskRefresh, e.vlu),
                    t(e)) : t(void 0)
            })
        }
        static FloroRanchPlayGachaRequest(e, o, t, r, l) {
            var n = Protocol_1.Aki.Protocol.Jiu.create();
            n.w6n = e, n.vru = o, n.J7n = t, n.w5n = r, Net_1.Net.Call(27615, n, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27397), l(void 0)) :
                    FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.AddEntities(e.b6s)
                    .then(() => {
                        l(e)
                    }) : l(void 0)
            })
        }
        static FloroRanchPlayRefreshGachaRequest(e, o, t, r) {
            var l = Protocol_1.Aki.Protocol.H2u.create();
            l.w6n = e, l.vru = o, l.w5n = t, Net_1.Net.Call(18039, l, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25817), r(void 0)) : (
                    ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnCurrencyChange(Number(
                        MathUtils_1.MathUtils.LongToBigInt(e.nlu)), Number(MathUtils_1.MathUtils
                        .LongToBigInt(e.slu))), r(e)) : r(void 0)
            })
        }
        static SendFloroRanchPlayShopBuyRequest(e, o, t, r, l, n, a) {
            var _ = Protocol_1.Aki.Protocol.eru.create();
            _.w6n = e, _.vru = o, _.rou = r, _.h5n = l, _.w5n = t, _.Xxs = n, Net_1.Net.Call(15767, _, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27623), a(void 0)) : (
                        ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnShopItemPurchased(e), a(e)) :
                    a(void 0)
            })
        }
        static SendFloroRanchPlayRefreshShopRequest(e, o, t, r) {
            var l = Protocol_1.Aki.Protocol.A1u.create();
            l.w6n = e, l.vru = o, l.w5n = t, Net_1.Net.Call(25423, l, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22413), r(void 0)) : (
                    ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnCurrencyChange(Number(
                        MathUtils_1.MathUtils.LongToBigInt(e.nlu)), Number(MathUtils_1.MathUtils
                        .LongToBigInt(e.slu))), r(e)) : r(void 0)
            })
        }
        static SendFloroRanchPlaySelectCardGroupRequest(e, o, t, r) {
            var l = Protocol_1.Aki.Protocol.CRu.create();
            l.w6n = e, l.vru = o, l.J7n = t, Net_1.Net.Call(18574, l, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27135), r(void 0)) :
                    FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.AddEntities(e.vdu)
                    .then(() => {
                        r(e)
                    }))
            })
        }
        static SendFloroRanchExecuteSkillPlayRequest(e, o, t) {
            var r = Protocol_1.Aki.Protocol.W2u.create();
            r.w6n = e, r.vru = o, Net_1.Net.Call(22564, r, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26012), t(!1)) : (EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchNextDayTaskRefresh, e.vlu),
                    t(!0)) : t(!1)
            })
        }
        static SendFloroRanchEventChoiceRequest(e, o, t, r, l) {
            var n = Protocol_1.Aki.Protocol.t9p.create();
            n.w6n = e, n.vru = o, n.w5n = t, n.zru = r, Net_1.Net.Call(29420, n, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17721), l(void 0)) : (EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchNextDayTaskRefresh, e.vlu),
                    l(e)) : l(void 0)
            })
        }
        static SendFloroRanchPlayTributeRequest(e, o, t) {
            var r = Protocol_1.Aki.Protocol.oru.create();
            r.w6n = e, r.vru = o, Net_1.Net.Call(20822, r, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17215), t(void 0)) : (
                    ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnTributeResult(e),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnFloroRanchNextDayTaskRefresh, e.vlu), t(e)) : t(void 0)
            })
        }
        static SendFloroRanchPlayUnlimitedModeRequest(e, o, t) {
            var r = Protocol_1.Aki.Protocol.sru.create();
            r.w6n = e, r.vru = o, Net_1.Net.Call(18665, r, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25129), t?.(void 0)) : (
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchInsertTask, e
                            .vlu), ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsEndlessMode = !0,
                        ModelManager_1.ModelManager.FloroRanchGamePlayModel.CurStage = e.tDu, EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchStageInfoRefresh), t?.(e)) :
                    t?.(void 0)
            })
        }
        static SendFloroRanchPlayRemoveUnitRequest(e, o, t, r) {
            var l = Protocol_1.Aki.Protocol.rlu.create();
            l.w6n = e, l.vru = o, l.Slu = t, Net_1.Net.Call(28935, l, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17335), r(void 0)) :
                    FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.RemoveEntity(t)
                    .then(() => {
                        ModelManager_1.ModelManager.FloroRanchGamePlayModel.OnCurrencyChange(Number(
                            MathUtils_1.MathUtils.LongToBigInt(e.nlu)), Number(MathUtils_1
                            .MathUtils.LongToBigInt(e.slu))), EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.OnFloroRanchInsertTask, e.vlu), r(e)
                    }) : r(void 0)
            })
        }
        static SendFloroRanchSettleDataRequest(e, o, t) {
            var r = Protocol_1.Aki.Protocol.N4u.create();
            r.w6n = e, r.vru = o, Net_1.Net.Call(24906, r, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21838), t(void 0)) : t(e) : t(
                    void 0)
            })
        }
        static SendFloroRanchSettleRequest(e, t, o, r) {
            var l = Protocol_1.Aki.Protocol.Qiu.create();
            l.w6n = e, l.vru = t, l.eou = o, Net_1.Net.Call(20329, l, e => {
                var o;
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28583), r(void 0)) : (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("FloroRanch", 71, "副本结算", ["isWin", e.ulu], [
                        "subInstanceId", t
                    ]), r(e), o = ModelManager_1.ModelManager.FloroRanchGamePlayModel
                    .GetCurrentActivityData(), e.ulu && o?.UpdateFloroRanchSubDungeonPass(t), o
                    ?.ClearUnFinishedSubDungeonId(), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.FloroRanchSettlement), ModelManager_1.ModelManager
                    .FloroRanchGamePlayModel.GameEnd()) : r(void 0)
            })
        }
        static SendFloroRanchAbandonArchiveRequest(t, e, r) {
            var o = Protocol_1.Aki.Protocol.Qiu.create();
            o.w6n = t, o.vru = e, o.eou = !0, Net_1.Net.Call(20329, o, e => {
                var o;
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28583), r(void 0)) : (o =
                    ModelManager_1.ModelManager.FloroRanchModel.GetActivityDataType(t), ModelManager_1
                    .ModelManager.FloroRanchModel.GetActivityData(o)
                    ?.ClearUnFinishedSubDungeonId(), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.FloroRanchSettlement), r(e)) : r(void 0)
            })
        }
        static async SendFloroRanchReStartRequest(e, o, t, r) {
            var l, n = Protocol_1.Aki.Protocol.Qiu.create(),
                n = (n.w6n = e, n.vru = o, n.eou = !0, await Net_1.Net.CallAsync(20329, n));
            n ? n.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController
                .OpenErrorCodeTipView(n.Q4n, 28583) : (l = ModelManager_1.ModelManager.FloroRanchModel
                    .GetActivityDataType(e), l = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(l), n
                    .ulu && l.UpdateFloroRanchSubDungeonPass(o), l.ClearUnFinishedSubDungeonId(), this
                    .SendFloroRanchStartPlayRequest(e, o, t, r), await TimerSystem_1.GameplayTimerSystem.Wait(1e3)
                    ) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
                    "SendFloroRanchReStartRequest 失败")
        }
        static SendFloroRanchCloseTaskRequest(e, o, t, r) {
            var l = Protocol_1.Aki.Protocol.wCd.create();
            l.w6n = e, l.vru = o, l.PCd = t, Net_1.Net.Call(27765, l, e => {
                e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20186), r?.(void 0)) : r?.(e) : r?.
                    (void 0)
            })
        }
        static SendFloroRanchOutRequest(e, o) {
            var t = Protocol_1.Aki.Protocol.cw0.create();
            t.w6n = e, t.vru = o, Net_1.Net.Call(25454, t, e => {
                e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26793)
            })
        }
        static RequestTaskReward(o) {
            const t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
            var e = new Protocol_1.Aki.Protocol.Niu;
            e.B6n = o, e.w6n = t.Id, Net_1.Net.Call(19622, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16205) : t.UpdateTaskRewardStatus(
                        o))
            })
        }
        static RequestMilestoneReward(o) {
            const t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
            var e = Protocol_1.Aki.Protocol.jiu.create();
            e.w6n = t.Id, e.Iru = o, Net_1.Net.Call(17459, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22043), t
                    .UpdateFloroRanchMilestoneDataList(o))
            })
        }
        static RequestUnlockTechPoint(o, t) {
            const r = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
            var e = Protocol_1.Aki.Protocol.Giu.create();
            e.w6n = r.Id, e.Eru = o, Net_1.Net.Call(28814, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20620) : (r
                        .UpdateFloroRanchTechnologyData(o), t(e)))
            })
        }
        static RequestComicRead() {
            const o = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
            var e;
            o.GetIsReadComic() || ((e = new Protocol_1.Aki.Protocol.jZu)
                .w6n = o.Id, Net_1.Net.Call(17848, e, e => {
                    e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                        .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15937) : o.ReadComic())
                }))
        }
        static RequestSubDungeonRead(o) {
            const t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData();
            var e = new Protocol_1.Aki.Protocol.NZu;
            e.w6n = t.Id, e.vru = o, Net_1.Net.Call(15055, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23382) : (t
                        .UpdateFloroRanchSubDungeonRedDot([o]), EventSystem_1.EventSystem.Emit(
                            EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id)))
            })
        }
    }(exports.FloroRanchController = FloroRanchController)
    .bnu = e => {
        var o = ModelManager_1.ModelManager.FloroRanchModel.GetActivityDataType(e.w6n),
            t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(o);
        switch (e.fEu) {
            case Protocol_1.Aki.Protocol.vEu.Proto_FloroCard:
                t.UpdateFloroRanchCardData(e.gEu);
                break;
            case Protocol_1.Aki.Protocol.vEu.Proto_FloroToy:
                t.UpdateFloroRanchToyData(e.CEu);
                break;
            case Protocol_1.Aki.Protocol.vEu.Proto_FloroSkill:
                t.UpdateFloroRanchSkillData(e.pEu);
                break;
            case Protocol_1.Aki.Protocol.vEu.Proto_FloroTask:
                t.UpdateFloroRanchTaskData(e.Dwu);
                break;
            case Protocol_1.Aki.Protocol.vEu.Proto_FloroRace:
                t.UpdateFloroRanchRaceData(e.mEu);
                break;
            case Protocol_1.Aki.Protocol.vEu.Proto_FloroIns:
                t.UpdateFloroRanchDungeonUnLock(e.Nld);
                break;
            case Protocol_1.Aki.Protocol.vEu.Proto_FloroSubIns:
                t.UpdateFloroRanchSubDungeon(e.oAu);
                break;
            case Protocol_1.Aki.Protocol.vEu.q9u:
                t.UpdateFloroRanchSubDungeonHistoryData(e.G9u), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .FloroRanchSubInsHistoryUpdate)
        }
    }, FloroRanchController.MVu = e => {}, FloroRanchController.CK0 = e => {
        var o;
        ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsInGamePlay ? ((o = new ConfirmBoxDefine_1
                    .ConfirmBoxDataNew(537))
                .FunctionMap.set(1, () => {
                    ModelManager_1.ModelManager.FloroRanchGamePlayModel.ExitGame(!1), UiManager_1.UiManager
                        .CloseView("FloroRanchWeeklyMainView")
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)) : UiManager_1
            .UiManager.IsViewOpen("FloroRanchWeeklyMainView") && ((o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(537))
                .FunctionMap.set(1, () => {
                    UiManager_1.UiManager.CloseView("FloroRanchWeeklyMainView")
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o))
    }, FloroRanchController.qdi = (e, o) => {
        var t = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(void 0, !1);
        t && (t.GetFloroRanchParamConfig()
            .MilestoneItemId === e && t.UpdateFloroRanchMilestoneItemCount(), t.GetFloroRanchParamConfig()
            .TechPointItem === e) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FloroRanchDataRedDot)
    };
//# sourceMappingURL=FloroRanchController.js.map
