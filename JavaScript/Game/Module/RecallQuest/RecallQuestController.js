"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RecallQuestController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    InstanceDungeonController_1 = require("../InstanceDungeon/InstanceDungeonController"),
    QuestController_1 = require("../QuestNew/Controller/QuestController"),
    RecallInventoryDataProxy_1 = require("./Model/RecallInventoryDataProxy"),
    RecallQuestTrackProxy_1 = require("./Model/RecallQuestTrackProxy"),
    RecallQuestDefine_1 = require("./RecallQuestDefine");
class RecallQuestController extends UiControllerBase_1.UiControllerBase {
        static OnRegisterNetEvent() {
            super.OnRegisterNetEvent(), Net_1.Net.Register(28712, RecallQuestController.FO0), Net_1.Net.Register(
                    15002, RecallQuestController.VO0), Net_1.Net.Register(17696, RecallQuestController.HO0), Net_1
                .Net.Register(27631, RecallQuestController.jO0), Net_1.Net.Register(23833, RecallQuestController
                    .unv), Net_1.Net.Register(28957, RecallQuestController.$O0), Net_1.Net.Register(18547,
                    RecallQuestController.cnv), Net_1.Net.Register(25581, RecallQuestController.WO0), Net_1.Net
                .Register(19826, RecallQuestController.KO0), Net_1.Net.Register(22260, RecallQuestController.QO0),
                Net_1.Net.Register(19375, RecallQuestController.dnv), Net_1.Net.Register(26108,
                    RecallQuestController.mnv)
        }
        static OnUnRegisterNetEvent() {
            super.OnUnRegisterNetEvent(), Net_1.Net.UnRegister(28712), Net_1.Net.UnRegister(22260), Net_1.Net
                .UnRegister(19826), Net_1.Net.UnRegister(15002), Net_1.Net.UnRegister(17696), Net_1.Net.UnRegister(
                    27631), Net_1.Net.UnRegister(23833), Net_1.Net.UnRegister(28957), Net_1.Net.UnRegister(18547),
                Net_1.Net.UnRegister(25581), Net_1.Net.UnRegister(19826), Net_1.Net.UnRegister(19375), Net_1.Net
                .UnRegister(26108)
        }
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, RecallQuestController.nye),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DoLeaveLevel, RecallQuestController.Cu1)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, RecallQuestController.nye),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DoLeaveLevel, RecallQuestController.Cu1)
        }
        static RequestRecallQuestFinishAction(e, l, t, o) {
            e = Protocol_1.Aki.Protocol.YS0.create({
                cM0: e,
                b5n: l,
                uHn: t,
                zBs: o
            });
            Net_1.Net.Call(23335, e, e => {
                e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.BEs, 23121)
            })
        }
        static RequestRecallAction(e, l, t, o) {
            e = Protocol_1.Aki.Protocol.JS0.create({
                cM0: e,
                b5n: l,
                uHn: t,
                zBs: o
            });
            Net_1.Net.Call(18663, e, e => {
                e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.BEs, 29209)
            })
        }
        static RequestRecallQuestNpcMoveOver(e) {
            e = Protocol_1.Aki.Protocol.eM0.create({
                F4n: e
            });
            Net_1.Net.Call(16545, e, e => {
                e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.BEs, 25896)
            })
        }
        static RequestRecallFinishActionEnd(e) {
            e = Protocol_1.Aki.Protocol.oM0.create({
                cM0: e
            });
            Net_1.Net.Call(18293, e, e => {
                e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.BEs, 27666)
            })
        }
        static RequestStartRecall(o, e) {
            e = Protocol_1.Aki.Protocol.lhp.create({
                ghp: o,
                NId: e
            });
            Net_1.Net.Call(23119, e, e => {
                var l, t;
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15565) : (Log_1.Log.CheckInfo() &&
                        Log_1.Log.Info("QuestRecall", 27, "开始回顾", ["CanContinue", e.php]), ModelManager_1
                        .ModelManager.RecallQuestModel.SetCurrentRecallId(o), l = {
                            ghp: o,
                            NId: e.php
                        }, t = ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData
                        ?.GetRoleIdList, ModelManager_1.ModelManager.InstanceDungeonModel
                        .InstanceEnterContentText.sS0 = l, InstanceDungeonController_1
                        .InstanceDungeonController.PrewarTeamFightRequest(e.I_0, t ?? [], 0, 0))
            })
        }
    }(exports.RecallQuestController = RecallQuestController)
    .gnv = !1, RecallQuestController.XO0 = e => {
        e = Protocol_1.Aki.Protocol.ED0.create({
            cM0: e
        });
        Net_1.Net.Call(28958, e, e => {
            e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController
                .OpenErrorCodeTipView(e.BEs, 19576)
        })
    }, RecallQuestController.WO0 = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 27, "回顾任务 GiveUp 通知", ["RecallQuestId", e.cM0], [
            "TreeIncId", e.C9n
        ]), QuestController_1.QuestNewController.HandleGiveUpNotify(e.cM0, e.C9n, e.YE_, RecallQuestController.XO0,
            "任务结束打断剧情")
    }, RecallQuestController.dnv = e => {
        var l = ModelManager_1.ModelManager.RecallQuestModel.GetInventoryData();
        for (const t of e.bMs) l.SetItem(t.L8n, t.m9n);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, 0, 0)
    }, RecallQuestController.mnv = e => {
        var l = ModelManager_1.ModelManager.RecallQuestModel.GetInventoryData();
        for (const t of e.$fp) l.RemoveItem(t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, 0, 0)
    }, RecallQuestController.fnv = e => {
        var l;
        e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (e = e.bMs.map(e => ({
                ItemId: e.L8n,
                Count: e.m9n
            })), (l = ModelManager_1.ModelManager.RecallQuestModel)
            .GetInventoryData()
            .InitFromFullSnapshot(e), ModelManager_1.ModelManager.InventoryModel.SetInventoryDataProxy(
                new RecallInventoryDataProxy_1.RecallInventoryDataProxy(l.GetInventoryData())), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, 0, 0))
    }, RecallQuestController.nye = () => {
        var e = ModelManager_1.ModelManager.RecallQuestModel;
        e.IsInRecallInstance() && (RecallQuestController.gnv || (ModelManager_1.ModelManager.QuestNewModel
                .AttachTrackSlot(new RecallQuestTrackProxy_1.RecallQuestTrackProxy), RecallQuestController.gnv = !0,
                Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 27, "回顾副本：QuestTrack Slot 已挂载")), e
            .HasQueriedItemBag || (e.HasQueriedItemBag = !0, e = Protocol_1.Aki.Protocol.mO0.create({
                ghp: e.GetCurrentRecallId()
            }), Net_1.Net.Call(20841, e, RecallQuestController.fnv)))
    }, RecallQuestController.Cu1 = () => {
        RecallQuestController.gnv && (ModelManager_1.ModelManager.QuestNewModel?.DetachTrackSlot(),
            RecallQuestController.gnv = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("QuestRecall", 27,
            "回顾副本：QuestTrack Slot 已卸下")
    }, RecallQuestController.FO0 = e => {
        e = e.dM0.map(e => {
            var l = e.cM0,
                e = RecallQuestDefine_1.RecallQuestDefine.ToStatus(e.H6n);
            return Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 27, "下发回顾任务列表", ["questId", l]), {
                QuestId: l,
                State: RecallQuestDefine_1.RecallQuestDefine.ToProtoQuestState(e),
                UpdateReason: RecallQuestDefine_1.RecallQuestDefine.ToQuestUpdateReason(0)
            }
        });
        QuestController_1.QuestNewController.HandleQuestListNotify(e)
    }, RecallQuestController.KO0 = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 27, "回顾任务追踪切换", ["questIds", e.mM0]);
        e = 0 < e.mM0.length ? e.mM0[0] : 0;
        e && ModelManager_1.ModelManager.QuestNewModel.SetQuestTrackState(e, !0)
    }, RecallQuestController.VO0 = e => {
        var l = e.cM0,
            t = RecallQuestDefine_1.RecallQuestDefine.ToStatus(e.H6n);
        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 27, "回顾任务状态变更", ["questId", l], ["Status", e.H6n]),
            QuestController_1.QuestNewController.HandleQuestStateUpdate({
                QuestId: l,
                State: RecallQuestDefine_1.RecallQuestDefine.ToProtoQuestState(t),
                UpdateReason: RecallQuestDefine_1.RecallQuestDefine.ToQuestUpdateReason(1)
            })
    }, RecallQuestController.HO0 = e => {
        QuestController_1.QuestNewController.HandleFinishListNotify({
            QuestIds: e.mM0,
            EmitEventName: EventDefine_1.EEventName.OnQuestFinishListNotify,
            TryChangeTrackedQuest: () => ControllerHolder_1.ControllerHolder.QuestNewController
                .TryChangeTrackedQuest2(void 0)
        })
    }, RecallQuestController.jO0 = e => {
        for (const l of e.mM0) Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 27, "销毁回顾任务", ["RecallId", l]),
            ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()
            ?.Id === l && ModelManager_1.ModelManager.QuestNewModel.SetQuestTrackState(l, !1), ModelManager_1
            .ModelManager.QuestNewModel.RemoveQuest(l)
    }, RecallQuestController.unv = e => {
        for (const l of e.Ziv) Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 27, "离开回顾销毁任务", ["RecallId", l]),
            ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()
            ?.Id === l && ModelManager_1.ModelManager.QuestNewModel.SetQuestTrackState(l, !1), ModelManager_1
            .ModelManager.QuestNewModel.RemoveQuest(l)
    }, RecallQuestController.$O0 = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 27, "回顾任务信息推送", ["RecallIds", e.Chp]), ModelManager_1
            .ModelManager.RecallQuestModel.SetPastRecallIds(e.Chp)
    }, RecallQuestController.cnv = e => {
        e = e.FQ0 ?? 0;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 27, "玩家当前回顾信息推送", ["CurRecallId", e]), ModelManager_1
            .ModelManager.RecallQuestModel.SetCurrentRecallId(e)
    }, RecallQuestController.QO0 = e => {
        QuestController_1.QuestNewController.NotifyTraceQuestFromServer(e.cM0)
    };
//# sourceMappingURL=RecallQuestController.js.map
