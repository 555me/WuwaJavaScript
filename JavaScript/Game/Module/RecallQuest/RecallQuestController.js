"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RecallQuestController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LevelEventLockInputState_1 = require("../../LevelGamePlay/LevelEventLockInputState");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
UiManager_1 = require("../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
InstanceDungeonController_1 = require("../InstanceDungeon/InstanceDungeonController");
ItemHintController_1 = require("../ItemHint/ItemHintController");
ItemRewardController_1 = require("../ItemReward/ItemRewardController");
RewardItemData_1 = require("../ItemReward/RewardData/RewardItemData");
LogReportController_1 = require("../LogReport/LogReportController");
LogReportDefine_1 = require("../LogReport/LogReportDefine");
QuestController_1 = require("../QuestNew/Controller/QuestController");
RecallExtraItemIdProxy_1 = require("./Model/RecallExtraItemIdProxy");
RecallInventoryDataProxy_1 = require("./Model/RecallInventoryDataProxy");
RecallQuestTrackProxy_1 = require("./Model/RecallQuestTrackProxy");
RecallQuestDefine_1 = require("./RecallQuestDefine");
class RecallQuestController extends UiControllerBase_1.UiControllerBase
{
    static OnRegisterNetEvent()
    {
        super.OnRegisterNetEvent(), Net_1.Net.Register(22473, RecallQuestController.SF0), Net_1.Net.Register(21520, RecallQuestController.EF0), Net_1.Net.Register(17631, RecallQuestController.IF0), Net_1.Net.Register(22519, RecallQuestController.TF0), Net_1.Net.Register(23747, RecallQuestController.glv), Net_1.Net.Register(28194, RecallQuestController.RF0), Net_1.Net.Register(24022, RecallQuestController.flv), Net_1.Net.Register(18350, RecallQuestController.LF0), Net_1.Net.Register(21037, RecallQuestController.bF0), Net_1.Net.Register(20360, RecallQuestController.KJM), Net_1.Net.Register(21677, RecallQuestController.Clv), Net_1.Net.Register(23519, RecallQuestController.MUM), Net_1.Net.Register(29489, RecallQuestController.plv), Net_1.Net.Register(24918, ItemHintController_1.ItemHintController.HandleRecallItemRewardNotify), Net_1.Net.Register(25160, RecallQuestController.hEy), Net_1.Net.Register(18288, RecallQuestController.EUM), Net_1.Net.Register(28295, RecallQuestController.IUM)
    }
    static OnUnRegisterNetEvent()
    {
        super.OnUnRegisterNetEvent(), Net_1.Net.UnRegister(22473), Net_1.Net.UnRegister(21037), Net_1.Net.UnRegister(21520), Net_1.Net.UnRegister(17631), Net_1.Net.UnRegister(22519), Net_1.Net.UnRegister(23747), Net_1.Net.UnRegister(28194), Net_1.Net.UnRegister(24022), Net_1.Net.UnRegister(18350), Net_1.Net.UnRegister(20360), Net_1.Net.UnRegister(21677), Net_1.Net.UnRegister(23519), Net_1.Net.UnRegister(29489), Net_1.Net.UnRegister(24918), Net_1.Net.UnRegister(25160), Net_1.Net.UnRegister(18288), Net_1.Net.UnRegister(28295)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, RecallQuestController.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DoLeaveLevel, RecallQuestController.Cu1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputDistribute; this.rhi)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, RecallQuestController.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DoLeaveLevel, RecallQuestController.Cu1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputDistribute; this.rhi)
    }
    static LogReportRecallClick(e, t)
    {
        var l = new LogReportDefine_1.RecallQuestClickLogEvent;
        l.i_recall_id = e;
        l.i_result = t, LogReportController_1.LogReportController.LogReport(l)
    }
    static ClearAcceptQuestTrack(e)
    {
        var t, l;
        e = ModelManager_1.ModelManager.QuestNewModel.GetQuest(e);
        15 === e?.Type && 0 !== (e = e.GetCanAcceptMapMarkId()) && (12 === (l = (t = ModelManager_1.ModelManager.MapModel).GetCurTrackMark())?.MarkType && l.MarkId === e && t.SetCurTrackMark(void 0), ControllerHolder_1.ControllerHolder.TrackController.EndTrack(5, e), ControllerHolder_1.ControllerHolder.TrackController.EndTrack(1, e))
    }
    static TZy(e)
    {
        var t;
        l = ModelManager_1.ModelManager.RouletteModel?.RouletteListDataMap.get(0);
        l ? (e = e.QHn, (t = l.GetExtraItemIdProxy()) instanceof RecallExtraItemIdProxy_1.RecallExtraItemIdProxy ? (t.ApplyServerSnapshot(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾道具同步：复用现有 Recall Proxy 灌入服务端值", ["ExtraItemId", e])) : (t = new RecallExtraItemIdProxy_1.RecallExtraItemIdProxy; l.SetExtraItemIdProxy(t), t.ApplyServerSnapshot(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "进入回顾：切换 ExtraItemIdProxy 为 Recall", ["ExtraItemId", e])), void 0 === ModelManager_1.ModelManager.RecallQuestModel.CacheRecallExploreSkillRouletteData && 0 === e && (t = ModelManager_1.ModelManager.RouletteModel.GetCurrentExploreRouletteListData().GetRouletteIdList(), ModelManager_1.ModelManager.ExploreModel.SetExploreSkillId(t[0], 0, "OnRecallItemBagRemoveNotify"), ControllerHolder_1.ControllerHolder.RouletteController.ExploreSkillSetRequest(t[0])), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSpecialItemUpdate; l.GetExtraItemId())) : Log_1.Log.CheckError() && Log_1.Log.Error("QuestRecall", 28, "收到 RecallExploreSkillRouletteNotify 但探索轮盘数据不存在")
    }
    static SendRecallExploreSkillRouletteSet(e, t)
    {
        e = Protocol_1.Aki.Protocol.i2v.create(
        {
            QHn: e
        });
        Net_1.Net.Call(20218, e; e =>
        {
            e ? e.BEs === Protocol_1.Aki.Protocol.Q4n.KRs ? t?.(!0) : (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 25830), t?.(!1)) : t?.(!1)
        })
    }
    static RequestRecallQuestFinishAction(e, t, l, o)
    {
        e = Protocol_1.Aki.Protocol.uM0.create(
        {
            LM0: e,
            b5n: t,
            uHn: l,
            zBs: o
        });
        Net_1.Net.Call(23709, e; e =>
        {
            e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 23111)
        })
    }
    static RequestRecallAction(e, t, l, o)
    {
        e = Protocol_1.Aki.Protocol.dM0.create(
        {
            LM0: e,
            b5n: t,
            uHn: l,
            zBs: o
        });
        Net_1.Net.Call(24826, e; e =>
        {
            e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 22724)
        })
    }
    static RequestRecallQuestNpcMoveOver(e)
    {
        e = Protocol_1.Aki.Protocol.gM0.create(
        {
            F4n: e
        });
        Net_1.Net.Call(19796, e; e =>
        {
            e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 28003)
        })
    }
    static RequestRecallTeleportToMarkId(e)
    {
        e = Protocol_1.Aki.Protocol.kjy.create(
        {
            T7n: e
        });
        Net_1.Net.Call(21693, e; e =>
        {
            e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 21293)
        })
    }
    static RequestRecallFinishActionEnd(e)
    {
        e = Protocol_1.Aki.Protocol.vM0.create(
        {
            LM0: e
        });
        Net_1.Net.Call(21535, e; e =>
        {
            e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 21871)
        })
    }
    static RequestItemUse(e, t, l)
    {
        e = Protocol_1.Aki.Protocol.KhS.create(
        {
            L8n: e,
            m9n: t
        });
        Net_1.Net.Call(23998, e; e =>
        {
            l(e?.G9n)
        })
    }
    static RequestStartRecall(t, l)
    {
        var e;
        ModelManager_1.ModelManager.SubPackageDownLoadModel.CheckAndDownLoadRecallResource(t) ? ModelManager_1.ModelManager.QuestNewModel.IsInFocusMode() ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(341)).FunctionMap.set(2, () =>
        {
            var e = ModelManager_1.ModelManager.QuestNewModel.GetCurFocusQuestId();
            ControllerHolder_1.ControllerHolder.QuestNewController.RequestCancelQuestFocusMode(e, () =>
            {
                this.JXy(t, l)
            })
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : this.JXy(t, l) : Log_1.Log.CheckInfo() && Log_1.Log.Info("SubPackageDownLoad", 5, "回顾资源不完备，需要下载对应任务资源", ["recallId", t])
    }
    static JXy(o, e)
    {
        e = Protocol_1.Aki.Protocol.lhp.create(
        {
            ghp: o,
            NId: e
        });
        Net_1.Net.Call(29155, e; e =>
        {
            var t, l;
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24478) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "开始回顾", ["CanContinue", e.php]), ModelManager_1.ModelManager.RecallQuestModel.SetCurrentRecallId(o); t = {
                ghp: o,
                NId: e.php
            }; l = ModelManager_1.ModelManager.FormationModel.CurrentFormationData?.RoleIdList; ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.dS0 = t, InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(e.k_0, l ?? [], 0, 0))
        })
    }
}
exports.RecallQuestController = RecallQuestController, (_a = RecallQuestController).vlv = !1;
RecallQuestController.PF0 = e =>
{
    e = Protocol_1.Aki.Protocol.rx0.create(
    {
        LM0: e
    });
    Net_1.Net.Call(27176, e; e =>
    {
        e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.BEs, 18020)
    })
};
RecallQuestController.LF0 = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾任务 GiveUp 通知", ["RecallQuestId", e.LM0], ["TreeIncId", e.C9n]), QuestController_1.QuestNewController.HandleGiveUpNotify(e.LM0, e.C9n, e.YE_, RecallQuestController.PF0, "任务结束打断剧情")
};
RecallQuestController.Clv = e =>
{
    var t = ModelManager_1.ModelManager.RecallQuestModel.GetInventoryData();
    l = [];
    o = [];
    r = [];
    for (const c of e.bMs)
    {
        var a = t.GetCount(c.L8n);
        n = c.m9n;
        _ = n - a;
        s = (0 < n ? t.SetItem(c.L8n, n) : (t.RemoveItem(c.L8n), r.push(c.L8n)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, c.L8n, n), new Protocol_1.Aki.Protocol.Y6s);
        s.s5n = c.L8n;
        s.m9n = n, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountRefresh, s, n, a), 0 < _ && ((s = new Protocol_1.Aki.Protocol.Y6s).s5n = c.L8n; s.m9n = _, o.push(s), l.push([c.L8n, _]))
    }
    0 < r.length && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemoveCommonItem, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddCommonItemNotify, o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAddCommonItemList, o), 0 < l.length && ItemHintController_1.ItemHintController.AddRecallItemList(l)
};
RecallQuestController.MUM = e =>
{
    var t = e.bMs.map(e => new RewardItemData_1.RewardItemData(e.L8n, e.m9n));
    0 < t.length && ItemRewardController_1.ItemRewardController.DispatchPackagedReward(e.x9n, t, [], [], [], [], [], 0)
};
RecallQuestController.plv = e =>
{
    var t = ModelManager_1.ModelManager.RouletteModel.CurrentEquipItemId;
    let l = !1;
    var o = ModelManager_1.ModelManager.RecallQuestModel.GetInventoryData();
    for (const r of e.$fp) o.RemoveItem(r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, r, 0);
    t === r && (l = !0);
    0 < e.$fp.length && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemoveCommonItem, e.$fp), l && (e = ModelManager_1.ModelManager.RouletteModel.GetCurrentExploreRouletteListData().GetRouletteIdList(), ModelManager_1.ModelManager.ExploreModel.SetExploreSkillId(e[0], 0, "OnRecallItemBagRemoveNotify"), ControllerHolder_1.ControllerHolder.RouletteController.ExploreSkillSetRequest(e[0]))
};
RecallQuestController.ylv = e =>
{
    if (e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs)
    {
        var e = e.bMs.map(e => (
        {
            ItemId: e.L8n,
            Count: e.m9n
        }));
        t = ModelManager_1.ModelManager.RecallQuestModel;
        t.GetInventoryData().InitFromFullSnapshot(e), ModelManager_1.ModelManager.InventoryModel.SetInventoryDataProxy(new RecallInventoryDataProxy_1.RecallInventoryDataProxy(t.GetInventoryData()));
        for (const l of e) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCommonItemCountAnyChange, l.ItemId, l.Count)
    }
};
RecallQuestController.nye = () =>
{
    var e = ModelManager_1.ModelManager.RecallQuestModel;
    e.IsInRecallInstance() && !e.HasQueriedItemBag && (ModelManager_1.ModelManager.RecallQuestModel.CacheRecallExploreSkillRouletteData && (_a.TZy(ModelManager_1.ModelManager.RecallQuestModel.CacheRecallExploreSkillRouletteData); ModelManager_1.ModelManager.RecallQuestModel.CacheRecallExploreSkillRouletteData = void 0); e.HasQueriedItemBag = !0; e = Protocol_1.Aki.Protocol.WO0.create(
    {
        ghp: e.GetCurrentRecallId()
    }), Net_1.Net.Call(29419, e, RecallQuestController.ylv))
};
RecallQuestController.Cu1 = () =>
{};
RecallQuestController.KJM = e =>
{
    ModelManager_1.ModelManager.RecallQuestModel.SetInstanceIdsWithSaveData(e.ghp, e.BVn.map(e => MathUtils_1.MathUtils.LongToNumber(e)))
};
RecallQuestController.SF0 = e =>
{
    RecallQuestController.vlv || (ModelManager_1.ModelManager.QuestNewModel.AttachTrackSlot(new RecallQuestTrackProxy_1.RecallQuestTrackProxy); RecallQuestController.vlv = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾副本：QuestTrack Slot 已挂载"));
    e = e.wM0.map(e =>
    {
        var t = e.LM0;
        e = (ModelManager_1.ModelManager.RecallQuestModel.RecordCurrentRecallQuestId(t), RecallQuestDefine_1.RecallQuestDefine.ToStatus(e.H6n));
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "下发回顾任务列表", ["questId", t], ["status", e]),
        {
            QuestId: t,
            State: RecallQuestDefine_1.RecallQuestDefine.ToProtoQuestState(e),
            UpdateReason: RecallQuestDefine_1.RecallQuestDefine.ToQuestUpdateReason(0)
        }
    });
    QuestController_1.QuestNewController.HandleQuestListNotify(e), ModelManager_1.ModelManager.RecallQuestModel.TryReTrackRecallQuest()
};
RecallQuestController.EF0 = e =>
{
    RecallQuestController.vlv || (ModelManager_1.ModelManager.QuestNewModel.AttachTrackSlot(new RecallQuestTrackProxy_1.RecallQuestTrackProxy); RecallQuestController.vlv = !0);
    var t = e.LM0;
    l = (ModelManager_1.ModelManager.RecallQuestModel.RecordCurrentRecallQuestId(t), RecallQuestDefine_1.RecallQuestDefine.ToStatus(e.H6n));
    Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾任务状态变更", ["questId", t], ["Status", e.H6n]), QuestController_1.QuestNewController.HandleQuestStateUpdate(
    {
        QuestId: t,
        State: RecallQuestDefine_1.RecallQuestDefine.ToProtoQuestState(l),
        UpdateReason: RecallQuestDefine_1.RecallQuestDefine.ToQuestUpdateReason(1)
    })
};
RecallQuestController.IF0 = e =>
{
    ModelManager_1.ModelManager.RecallQuestModel.RecordCurrentRecallQuestIds(e.bM0), QuestController_1.QuestNewController.HandleFinishListNotify(
    {
        QuestIds: e.bM0,
        EmitEventName: EventDefine_1.EEventName.OnQuestFinishListNotify,
        TryChangeTrackedQuest: () => ControllerHolder_1.ControllerHolder.QuestNewController.TryChangeTrackedQuest2(void 0)
    })
};
RecallQuestController.TF0 = e =>
{
    ModelManager_1.ModelManager.RecallQuestModel.RecordCurrentRecallQuestIds(e.bM0);
    for (const t of e.bM0) Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "销毁回顾任务", ["RecallId", t]), ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()?.Id === t && ModelManager_1.ModelManager.QuestNewModel.SetQuestTrackState(t, !1), RecallQuestController.ClearAcceptQuestTrack(t), ModelManager_1.ModelManager.QuestNewModel.RemoveQuest(t)
};
RecallQuestController.glv = e =>
{
    var t = new Set(ModelManager_1.ModelManager.RecallQuestModel.TakeCurrentRecallQuestIds());
    for (const l of e.Gav) t.add(l);
    for (const o of ModelManager_1.ModelManager.QuestNewModel.GetQuests()) 15 === o.Type && t.add(o.Id);
    for (const r of t) Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "离开回顾销毁任务", ["RecallId", r]), ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()?.Id === r && ModelManager_1.ModelManager.QuestNewModel.SetQuestTrackState(r, !1), RecallQuestController.ClearAcceptQuestTrack(r), ModelManager_1.ModelManager.QuestNewModel.RemoveQuest(r), ModelManager_1.ModelManager.QuestNewModel.RemoveCanAcceptQuest(r), ModelManager_1.ModelManager.QuestNewModel.RemoveFinishedQuest(r);
    e = ModelManager_1.ModelManager.RouletteModel?.RouletteListDataMap.get(0);
    e && (e.SetExtraItemIdProxy(void 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "退出回顾：探索轮盘 ExtraItemIdProxy 已还原为 Normal"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSpecialItemUpdate; e.GetExtraItemId())), RecallQuestController.vlv && (ModelManager_1.ModelManager.QuestNewModel?.DetachTrackSlot(); RecallQuestController.vlv = !1, Log_1.Log.CheckInfo()) && Log_1.Log.Info("QuestRecall", 28, "回顾副本：QuestTrack Slot 已卸下")
};
RecallQuestController.hEy = e =>
{
    ModelManager_1.ModelManager.GameModeModel.WorldDone ? _a.TZy(e) : ModelManager_1.ModelManager.RecallQuestModel.CacheRecallExploreSkillRouletteData = e
};
RecallQuestController.RF0 = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾任务信息推送", ["RecallIds", e.fhp]), ModelManager_1.ModelManager.RecallQuestModel.SetPastRecallIds(e.fhp)
};
RecallQuestController.flv = e =>
{
    e = e.tY0 ?? 0;
    Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "玩家当前回顾信息推送", ["CurRecallId", e]), ModelManager_1.ModelManager.RecallQuestModel.SetCurrentRecallId(e)
};
RecallQuestController.EUM = e =>
{
    for (const t of e.Fjy) ModelManager_1.ModelManager.MapModel.SetMarkExtraShowState(t.T7n, !1, t.Cbs)
};
RecallQuestController.IUM = e =>
{
    e = e.B7n;
    e && ModelManager_1.ModelManager.MapModel.SetMarkExtraShowState(e.T7n, !1, e.Cbs)
};
RecallQuestController.bF0 = e =>
{
    e = e.LM0;
    ModelManager_1.ModelManager.QuestNewModel.GetQuest(e) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾任务跟踪目标修改", ["RecallQuestId", e]), QuestController_1.QuestNewController.NotifyTraceQuestFromServer(e)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("QuestRecall", 28, "回顾任务跟踪目标修改：本地未找到对应Quest，忽略 Notify", ["RecallQuestId", e])
};
RecallQuestController.rhi = e =>
{
    ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && e === InputMappingsDefine_1.actionMappings.功能菜单 && ModelManager_1.ModelManager.RecallQuestModel.IsInRecallInstance() && !LevelEventLockInputState_1.LevelEventLockInputState.InputLimitEsc && UiManager_1.UiManager.OpenView("RecallFunctionView")
};
//# sourceMappingURL=RecallQuestController.js.map
