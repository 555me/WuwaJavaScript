"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallQuestController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
InstanceDungeonController_1 = require("../InstanceDungeon/InstanceDungeonController");
ItemHintController_1 = require("../ItemHint/ItemHintController");
ItemRewardController_1 = require("../ItemReward/ItemRewardController");
RewardItemData_1 = require("../ItemReward/RewardData/RewardItemData");
QuestController_1 = require("../QuestNew/Controller/QuestController");
RecallExtraItemIdProxy_1 = require("./Model/RecallExtraItemIdProxy");
RecallInventoryDataProxy_1 = require("./Model/RecallInventoryDataProxy");
RecallQuestTrackProxy_1 = require("./Model/RecallQuestTrackProxy");
RecallQuestDefine_1 = require("./RecallQuestDefine");
class RecallQuestController extends UiControllerBase_1.UiControllerBase
{
    static OnRegisterNetEvent()
    {
        super.OnRegisterNetEvent(), Net_1.Net.Register(15128, RecallQuestController.yF0), Net_1.Net.Register(22409, RecallQuestController.MF0), Net_1.Net.Register(24990, RecallQuestController.EF0), Net_1.Net.Register(29553, RecallQuestController.IF0), Net_1.Net.Register(25029, RecallQuestController.ssv), Net_1.Net.Register(19798, RecallQuestController.TF0), Net_1.Net.Register(26052, RecallQuestController.asv), Net_1.Net.Register(20763, RecallQuestController.RF0), Net_1.Net.Register(27681, RecallQuestController.wF0), Net_1.Net.Register(23434, RecallQuestController.hsv), Net_1.Net.Register(15269, RecallQuestController.lsv), Net_1.Net.Register(20956, RecallQuestController._zv)
    }
    static OnUnRegisterNetEvent()
    {
        super.OnUnRegisterNetEvent(), Net_1.Net.UnRegister(15128), Net_1.Net.UnRegister(27681), Net_1.Net.UnRegister(22409), Net_1.Net.UnRegister(24990), Net_1.Net.UnRegister(29553), Net_1.Net.UnRegister(25029), Net_1.Net.UnRegister(19798), Net_1.Net.UnRegister(26052), Net_1.Net.UnRegister(20763), Net_1.Net.UnRegister(23434), Net_1.Net.UnRegister(15269), Net_1.Net.UnRegister(20956)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, RecallQuestController.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DoLeaveLevel, RecallQuestController.Cu1)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, RecallQuestController.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DoLeaveLevel, RecallQuestController.Cu1)
    }
    static SendRecallExploreSkillRouletteSet(e, l)
    {
        e = Protocol_1.Aki.Protocol.Vwv.create(
        {
            QHn: e
        });
        Net_1.Net.Call(15853, e; e =>
        {
            e ? e.BEs === Protocol_1.Aki.Protocol.Q4n.KRs ? l?.(!0) : (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 25665), l?.(!1)) : l?.(!1)
        })
    }
    static RequestRecallQuestFinishAction(e, l, t, o)
    {
        e = Protocol_1.Aki.Protocol.uM0.create(
        {
            LM0: e,
            b5n: l,
            uHn: t,
            zBs: o
        });
        Net_1.Net.Call(18088, e; e =>
        {
            e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 19105)
        })
    }
    static RequestRecallAction(e, l, t, o)
    {
        e = Protocol_1.Aki.Protocol.dM0.create(
        {
            LM0: e,
            b5n: l,
            uHn: t,
            zBs: o
        });
        Net_1.Net.Call(15365, e; e =>
        {
            e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 17551)
        })
    }
    static RequestRecallQuestNpcMoveOver(e)
    {
        e = Protocol_1.Aki.Protocol.gM0.create(
        {
            F4n: e
        });
        Net_1.Net.Call(21068, e; e =>
        {
            e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 17798)
        })
    }
    static RequestRecallFinishActionEnd(e)
    {
        e = Protocol_1.Aki.Protocol.vM0.create(
        {
            LM0: e
        });
        Net_1.Net.Call(20049, e; e =>
        {
            e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 29407)
        })
    }
    static RequestStartRecall(o, e)
    {
        e = Protocol_1.Aki.Protocol.lhp.create(
        {
            ghp: o,
            NId: e
        });
        Net_1.Net.Call(16941, e; e =>
        {
            var l, t;
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29876) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "开始回顾", ["CanContinue", e.php]), ModelManager_1.ModelManager.RecallQuestModel.SetCurrentRecallId(o); l = {
                ghp: o,
                NId: e.php
            }; t = ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList; ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.dS0 = l, InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(e.k_0, t ?? [], 0, 0))
        })
    }
}(exports.RecallQuestController = RecallQuestController)._sv = !1;
RecallQuestController.bF0 = e =>
{
    e = Protocol_1.Aki.Protocol.rx0.create(
    {
        LM0: e
    });
    Net_1.Net.Call(25307, e; e =>
    {
        e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 23868)
    })
};
RecallQuestController.RF0 = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾任务 GiveUp 通知", ["RecallQuestId", e.LM0], ["TreeIncId", e.C9n]), QuestController_1.QuestNewController.HandleGiveUpNotify(e.LM0, e.C9n, e.YE_, RecallQuestController.bF0, "任务结束打断剧情")
};
RecallQuestController.hsv = e =>
{
    var l = ModelManager_1.ModelManager.RecallQuestModel.GetInventoryData();
    t = [];
    o = [];
    for (const a of e.bMs)
    {
        var r = l.GetCount(a.L8n);
        r = a.m9n - r;
        l.SetItem(a.L8n, a.m9n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, a.L8n, a.m9n), 0 < r && (t.push([a.L8n, r]), o.push(new RewardItemData_1.RewardItemData(a.L8n, r)))
    }
    0 < t.length && ItemHintController_1.ItemHintController.AddRecallItemList(t), 0 < o.length && ItemRewardController_1.ItemRewardController.DispatchPackagedReward(e.x9n, o, [], [], [], [], [], 0)
};
RecallQuestController.lsv = e =>
{
    var l = ModelManager_1.ModelManager.RecallQuestModel.GetInventoryData();
    for (const t of e.$fp) l.RemoveItem(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, t, 0)
};
RecallQuestController.usv = e =>
{
    if (e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
    {
        var e = e.bMs.map(e => (
        {
            ItemId: e.L8n,
            Count: e.m9n
        }));
        l = ModelManager_1.ModelManager.RecallQuestModel;
        l.GetInventoryData().InitFromFullSnapshot(e), ModelManager_1.ModelManager.InventoryModel.SetInventoryDataProxy(new RecallInventoryDataProxy_1.RecallInventoryDataProxy(l.GetInventoryData()));
        for (const t of e) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, t.ItemId, t.Count)
    }
};
RecallQuestController.nye = () =>
{
    var e = ModelManager_1.ModelManager.RecallQuestModel;
    e.IsInRecallInstance() && !e.HasQueriedItemBag && (e.HasQueriedItemBag = !0; e = Protocol_1.Aki.Protocol.WG0.create(
    {
        ghp: e.GetCurrentRecallId()
    }), Net_1.Net.Call(18068, e, RecallQuestController.usv))
};
RecallQuestController.Cu1 = () =>
{};
RecallQuestController.yF0 = e =>
{
    RecallQuestController._sv || (ModelManager_1.ModelManager.QuestNewModel.AttachTrackSlot(new RecallQuestTrackProxy_1.RecallQuestTrackProxy); RecallQuestController._sv = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾副本：QuestTrack Slot 已挂载"));
    e = e.wM0.map(e =>
    {
        var l = e.LM0;
        e = RecallQuestDefine_1.RecallQuestDefine.ToStatus(e.H6n);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "下发回顾任务列表", ["questId", l]),
        {
            QuestId: l,
            State: RecallQuestDefine_1.RecallQuestDefine.ToProtoQuestState(e),
            UpdateReason: RecallQuestDefine_1.RecallQuestDefine.ToQuestUpdateReason(0)
        }
    });
    QuestController_1.QuestNewController.HandleQuestListNotify(e), ModelManager_1.ModelManager.RecallQuestModel.TryReTrackRecallQuest()
};
RecallQuestController.MF0 = e =>
{
    RecallQuestController._sv || (ModelManager_1.ModelManager.QuestNewModel.AttachTrackSlot(new RecallQuestTrackProxy_1.RecallQuestTrackProxy); RecallQuestController._sv = !0);
    var l = e.LM0;
    t = RecallQuestDefine_1.RecallQuestDefine.ToStatus(e.H6n);
    Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾任务状态变更", ["questId", l], ["Status", e.H6n]), QuestController_1.QuestNewController.HandleQuestStateUpdate(
    {
        QuestId: l,
        State: RecallQuestDefine_1.RecallQuestDefine.ToProtoQuestState(t),
        UpdateReason: RecallQuestDefine_1.RecallQuestDefine.ToQuestUpdateReason(1)
    })
};
RecallQuestController.EF0 = e =>
{
    QuestController_1.QuestNewController.HandleFinishListNotify(
    {
        QuestIds: e.bM0,
        EmitEventName: EventDefine_1.EEventName.OnQuestFinishListNotify,
        TryChangeTrackedQuest: () => ControllerHolder_1.ControllerHolder.QuestNewController.TryChangeTrackedQuest2(void 0)
    })
};
RecallQuestController.IF0 = e =>
{
    for (const l of e.bM0) Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "销毁回顾任务", ["RecallId", l]), ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()?.Id === l && ModelManager_1.ModelManager.QuestNewModel.SetQuestTrackState(l, !1), ModelManager_1.ModelManager.QuestNewModel.RemoveQuest(l)
};
RecallQuestController.ssv = e =>
{
    for (const l of e.Lov) Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "离开回顾销毁任务", ["RecallId", l]), ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()?.Id === l && ModelManager_1.ModelManager.QuestNewModel.SetQuestTrackState(l, !1), ModelManager_1.ModelManager.QuestNewModel.RemoveQuest(l);
    e = ModelManager_1.ModelManager.RouletteModel?.RouletteListDataMap.get(0);
    e && (e.SetExtraItemIdProxy(void 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "退出回顾：探索轮盘 ExtraItemIdProxy 已还原为 Normal"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSpecialItemUpdate; e.GetExtraItemId())), RecallQuestController._sv && (ModelManager_1.ModelManager.QuestNewModel?.DetachTrackSlot(); RecallQuestController._sv = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("QuestRecall", 28, "回顾副本：QuestTrack Slot 已卸下")
};
RecallQuestController._zv = e =>
{
    var l;
    t = ModelManager_1.ModelManager.RouletteModel?.RouletteListDataMap.get(0);
    t ? (e = e.QHn, (l = t.GetExtraItemIdProxy()) instanceof RecallExtraItemIdProxy_1.RecallExtraItemIdProxy ? (l.ApplyServerSnapshot(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾道具同步：复用现有 Recall Proxy 灌入服务端值", ["ExtraItemId", e])) : (t.SetExtraItemIdProxy(new RecallExtraItemIdProxy_1.RecallExtraItemIdProxy(e)), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "进入回顾：切换 ExtraItemIdProxy 为 Recall", ["ExtraItemId", e])), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSpecialItemUpdate; t.GetExtraItemId()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, e, 0)) : Log_1.Log.CheckError() && Log_1.Log.Error("QuestRecall", 28, "收到 RecallExploreSkillRouletteNotify 但探索轮盘数据不存在")
};
RecallQuestController.TF0 = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾任务信息推送", ["RecallIds", e.fhp]), ModelManager_1.ModelManager.RecallQuestModel.SetPastRecallIds(e.fhp)
};
RecallQuestController.asv = e =>
{
    e = e.VX0 ?? 0;
    Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "玩家当前回顾信息推送", ["CurRecallId", e]), ModelManager_1.ModelManager.RecallQuestModel.SetCurrentRecallId(e)
};
RecallQuestController.wF0 = e =>
{
    var l;
    e = e.LM0;
    t = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
    t ? (l = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), t.DungeonId !== l ? Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾任务跟踪目标修改：Quest绑定的副本与当前副本不一致，忽略 Notify", ["RecallQuestId", e], ["Quest.DungeonId", t.DungeonId], ["CurInstanceId", l]) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾任务跟踪目标修改", ["RecallQuestId", e]), QuestController_1.QuestNewController.NotifyTraceQuestFromServer(e))) : Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾任务跟踪目标修改：本地未找到对应Quest，忽略 Notify", ["RecallQuestId", e])
};
//# sourceMappingURL=RecallQuestController.js.map
