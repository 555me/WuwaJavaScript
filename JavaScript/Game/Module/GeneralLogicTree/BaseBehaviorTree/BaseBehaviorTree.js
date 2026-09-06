"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BaseBehaviorTree = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Queue_1 = require("../../../../Core/Container/Queue");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
IQuest_1 = require("../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../Common/PublicUtil");
GuaranteeController_1 = require("../../../LevelGamePlay/Guarantee/GuaranteeController");
LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine");
LevelGeneralController_1 = require("../../../LevelGamePlay/LevelGeneralController");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
FastReturnUtil_1 = require("../../QuestNew/FastReturnUtil");
GeneralLogicTreeDefine_1 = require("../Define/GeneralLogicTreeDefine");
NodeTypeDefine_1 = require("../Define/NodeTypeDefine");
GeneralLogicTreeController_1 = require("../GeneralLogicTreeController");
BehaviorTreeSuspendComponent_1 = require("./BehaviorTreeSuspendComponent");
BehaviorTreeTimerComponent_1 = require("./BehaviorTreeTimerComponent");
BlackBoard_1 = require("./BlackBoard");
BehaviorTreeExpressionComponent_1 = require("./Express/BehaviorTreeExpressionComponent");
BindingExpressionComponentHolder_1 = require("./Express/BindingExpressionComponentHolder");
class BaseBehaviorTree
{
    constructor(e, t, i, r, s, o, n, h, a)
    {
        this.BlackBoard = new BlackBoard_1.Blackboard;
        this.FlowInfo = void 0;
        this.Expression = void 0;
        this.BindingExpressionHolder = void 0;
        this.TimerCenter = void 0;
        this.Suspend = void 0;
        this.YKt = [];
        this.JKt = new Queue_1.Queue;
        this.InnerFailNodeId = 0;
        this.IsPendingDestroy = !1;
        this.t$s = (e, t, i) =>
        {
            e && 1 === t && 1 === i && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTeamLivingStateChange; this.t$s); this.ZKt(Protocol_1.Aki.Protocol.NEs.Proto_CharacterDieFail))
        };
        this.ZKt = e =>
        {
            this.BlackBoard.ContainTag(6) && GeneralLogicTreeController_1.GeneralLogicTreeController.RequestRollback(this.TreeIncId, e)
        };
        this.BlackBoard.Init(i, e, t, r, s, o, n, a ?? !1), h && this.BlackBoard.AddTag(8)
    }
    get BtType()
    {
        return this.BlackBoard.BtType
    }
    get TreeIncId()
    {
        return this.BlackBoard.TreeIncId
    }
    get TreeConfigId()
    {
        return this.BlackBoard.TreeConfigId
    }
    get DungeonId()
    {
        return this.BlackBoard.DungeonId
    }
    get FailNodeId()
    {
        return this.InnerFailNodeId
    }
    ClearFailNodeId()
    {
        this.InnerFailNodeId = 0
    }
    InitTree(e; t = !1)
    {
        this.eQt();
        this.SetSleep(t);
        this.Recover(e);
        this.tQt()
    }
    Destroy()
    {
        this.iQt();
        this.BlackBoard.Dispose();
        this.Expression?.Dispose();
        this.FlowInfo?.Dispose();
        this.TimerCenter?.Dispose();
        this.BindingExpressionHolder?.Destroy()
    }
    CreateNode(e, t)
    {
        if (this.BlackBoard.IsSleeping) this.oQt(
        {
            ProcessType: 0,
            Reason: e,
            NodeInfo: t
        });
        else if (t)
        {
            var i = this.BlackBoard.GetNodeConfig(t.NodeId);
            r = (0, NodeTypeDefine_1.newNodeObj)(i);
            if (r) return this.BlackBoard.AddNode(t.NodeId, r);
            this.BlackBoard.AddNodeToStatusGroup(r, t.H6n), r.Init(this.BlackBoard, e, t, i; this.BtType), r
        }
    }
    oQt(e)
    {
        this.JKt.Push(e)
    }
    eQt()
    {
        this.FlowInfo = new DynamicFlowInfo;
        this.TimerCenter = new BehaviorTreeTimerComponent_1.BehaviorTreeTimerCenter(this.TreeIncId; this.BlackBoard);
        this.Suspend = new BehaviorTreeSuspendComponent_1.BehaviorTreeSuspendComponent(this.TreeIncId; this.BlackBoard);
        this.BlackBoard.NoExpression || (this.Expression = new BehaviorTreeExpressionComponent_1.BehaviorTreeExpressionComponent(this.BlackBoard); this.Expression.Init(); this.BindingExpressionHolder = new BindingExpressionComponentHolder_1.BindingExpressionComponentHolder(this.BlackBoard); this.BindingExpressionHolder.Init())
    }
    Recover(e)
    {
        e && (this.rQt(e.aEs); this.nQt(e.lEs); this.sQt(e.hEs); this.UpdateOccupations(e.J61, e._Es, e.uEs), ControllerHolder_1.ControllerHolder.PerformController.RecoverTreeInfo(e.hK_))
    }
    rQt(e)
    {
        if (e)
            for (const r of Object.keys(e))
            {
                var t = e[r];
                i = (t.NodeId = Number(r); this.GetNode(t.NodeId));
                i ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("GeneralLogicTree", 19, "创建节点时：节点已存在", ["节点Id", t.NodeId]) : this.CreateNode(1, t)
            }
    }
    nQt(e)
    {
        if (e)
            for (const t of e) this.UpdateTimer(t)
    }
    sQt(e)
    {
        for (const i of Object.keys(e))
        {
            var t = e[i];
            this.BlackBoard.UpdateTreeVar(i, t)
        }
    }
    tQt()
    {
        EventSystem_1.EventSystem.AddWithTarget(this.BlackBoard, EventDefine_1.EEventName.GeneralLogicTreeRollbackWaitingUpdate; this.ZKt)
    }
    iQt()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnTeamLivingStateChange; this.t$s) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTeamLivingStateChange; this.t$s), EventSystem_1.EventSystem.HasWithTarget(this.BlackBoard, EventDefine_1.EEventName.GeneralLogicTreeRollbackWaitingUpdate; this.ZKt) && EventSystem_1.EventSystem.RemoveWithTarget(this.BlackBoard, EventDefine_1.EEventName.GeneralLogicTreeRollbackWaitingUpdate; this.ZKt)
    }
    SetSleep(e)
    {
        if (this.BlackBoard.IsSleeping = e, !this.BlackBoard.IsSleeping && 0 !== this.JKt.Size)
        {
            let e = this.JKt.Pop();
            for (; void 0 !== e;)
            {
                switch (e.ProcessType)
                {
                    case 0:
                        this.CreateNode(e.Reason, e.NodeInfo);
                        break;
                    case 1:
                        this.UpdateNodeState(e.Reason, e.NodeId, e.NodeStatus);
                        break;
                    case 2:
                        this.UpdateNodeProgress(e.NodeId, e.NodeInfo);
                        break;
                    case 3:
                        this.UpdateChildQuestNodeState(e.NodeId, e.NodeStatus, e.Reason);
                        break;
                    case 4:
                        this.SetTrack(e.Value);
                        break;
                    case 5:
                        this.DoAction(e.Context, e.NodeId, e.PlayerId, e.SessionId, e.StartIndex, e.EndIndex, e.NeedFinishReq);
                        break;
                    case 6:
                        this.UpdateTimer(e.TimerInfo);
                        break;
                    case 7:
                        this.UpdateOccupations(e.SuspendNodeId, e.SuspendType, e.OccupationInfo);
                        break;
                    case 8:
                        this.UpdateTreeVars(e.Notify)
                }
                e = 0 < this.JKt.Size ? this.JKt.Pop() : void 0
            }
        }
    }
    UpdateNodeState(e, t, i)
    {
        var r;
        this.BlackBoard.IsSleeping ? this.oQt(
        {
            ProcessType: 1,
            Reason: e,
            NodeId: t,
            NodeStatus: i
        }) : (r = this.GetNode(t)) ? (this.BlackBoard.UpdateNodeInStatusGroup(r, r.Status, i), r.UpdateStatus(e, i)) : ((r = new GeneralLogicTreeDefine_1.NodeInfo).NodeId = t; r.H6n = i; this.CreateNode(e, r))
    }
    UpdateNodeProgress(e, t)
    {
        this.BlackBoard.IsSleeping ? this.oQt(
        {
            ProcessType: 2,
            NodeId: e,
            NodeInfo: t
        }) : t && (e = this.GetNode(e)) && e.UpdateProgress(t)
    }
    UpdateChildQuestNodeState(e, t, i)
    {
        this.BlackBoard.IsSleeping ? this.oQt(
        {
            ProcessType: 3,
            NodeId: e,
            NodeStatus: t,
            Reason: i
        }) : (e = this.GetNode(e)) && "ChildQuest" === e.NodeType && e.UpdateChildQuestStatus(t, i)
    }
    GetNode(e)
    {
        return this.BlackBoard.GetNode(e)
    }
    GetNodesByGroupId(e)
    {
        return this.BlackBoard.GetNodesByGroupId(e)
    }
    GetTreeVarByKey(e)
    {
        return this.BlackBoard.GetTreeVar(e)
    }
    AddTreeVarUpdateDelegate(e, t)
    {
        this.BlackBoard.AddTreeVarUpdateDelegate(e, t)
    }
    RemoveTreeVarUpdateDelegate(e, t)
    {
        this.BlackBoard.RemoveTreeVarUpdateDelegate(e, t)
    }
    CheckCanGiveUp()
    {
        if (!ModelManager_1.ModelManager.CreatureModel.IsMyWorld()) return !1;
        var e = this.GetProcessingCanGiveupFailedNode();
        if (!e) return !1;
        if (!e.CanGiveUp) return !1;
        var t;
        e = this.GetNodesByGroupId(1);
        if (!e) return !1;
        let i = !0;
        for ([, t] of e)
            if ("ChildQuest" === t.NodeType && !t.CanGiveUp)
            {
                i = !1;
                break
            } return i
    }
    GetProcessingCanGiveupFailedNode()
    {
        var t = this.GetNodesByGroupId(1);
        if (t)
        {
            let e = void 0;
            for (var [, i] of t)
                if ("QuestFailed" === i.NodeType && i.CanGiveUp)
                {
                    e = i;
                    break
                } return e
        }
    }
    GetProcessingFailedNode()
    {
        var t = this.GetNodesByGroupId(1);
        if (t)
        {
            let e = void 0;
            for (var [, i] of t)
                if ("QuestFailed" === i.NodeType)
                {
                    e = i;
                    break
                } return e
        }
    }
    GetCurrentActiveChildQuestNode(e = !0)
    {
        return this.BlackBoard.GetCurrentActiveChildQuestNode(e)
    }
    GetActiveChildQuestNodesId()
    {
        return this.BlackBoard.GetActiveChildQuestNodesId()
    }
    GetCurrentActiveChildQuestNodes()
    {
        return this.BlackBoard.GetActiveChildQuestNodes()
    }
    GetCurrentActiveLogicNodes()
    {
        var e = this.BlackBoard.GetNodesByGroupId(1);
        if (!e) return [];
        var t;
        i = [];
        for ([, t] of e) "ConditionSelector" !== t.NodeType && "ParallelSelect" !== t.NodeType && "Select" !== t.NodeType && "Sequence" !== t.NodeType || i.push(t);
        return i
    }
    GetCurrentCorrelativeEntities()
    {
        var e = this.GetNodesByGroupId(1);
        if (e)
        {
            this.YKt.splice(0; this.YKt.length);
            for (var [, t] of e)
                if ("ChildQuest" === t.NodeType)
                {
                    t = t.GetCorrelativeEntities();
                    if (t)
                        for (const i of t) this.YKt.push(i)
                } return this.YKt
        }
    }
    ContainTag(e)
    {
        return this.BlackBoard.ContainTag(e)
    }
    GetBlackBoard()
    {
        return this.BlackBoard
    }
    AddDynamicFlowNpc(e)
    {
        this.FlowInfo.AddDynamicFlowNpc(e)
    }
    PrepareRollback(e, t)
    {
        this.SetRollbackWaiting(!0);
        this.InnerFailNodeId = t ?? 0;
        for (const i of this.BlackBoard.GetCurrentExecuteActions()) LevelGeneralController_1.LevelGeneralController.StopActionsExecute(i);
        t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        t = ModelManager_1.ModelManager.SceneTeamModel.GetGroupLivingState(t, 1);
        e === Protocol_1.Aki.Protocol.NEs.Proto_CharacterDieFail && 2 === t ? EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTeamLivingStateChange; this.t$s) : this.ZKt(e)
    }
    StopCurrentActions()
    {
        for (const e of this.BlackBoard.GetCurrentExecuteActions()) LevelGeneralController_1.LevelGeneralController.StopActionsExecute(e)
    }
    ExecuteTreeGuaranteeActions(e = 0)
    {
        var t = this.BlackBoard.GetGuaranteeActions();
        0 !== t.length && (t = t.reverse(); e = 1 === e ? LevelGeneralContextDefine_1.GuaranteeContext.Create(void 0, 1) : LevelGeneralContextDefine_1.GuaranteeContext.Create(void 0, 2), GuaranteeController_1.GuaranteeController.ExecuteActions(t, e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("LevelEvent", 40, "树保底行为已全部完成", ["treeIncId";
this.BlackBoard.TreeConfigId], ["保底行为列表", t])
    }
    SetRollbackWaiting(e)
    {
        e && !this.BlackBoard.ContainTag(6) ? this.BlackBoard.AddTag(6) : !e && this.BlackBoard.ContainTag(6) && this.BlackBoard.RemoveTag(6)
    }
    IsTracking()
    {
        return this.BlackBoard.IsTracking
    }
    SetTrack(e; t = 0)
    {
        e && this.BlackBoard.IsSuspend() || (this.BlackBoard.NoExpression ? Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "没有表现的行为树设置了追踪", ["btType";
this.BtType], ["treeConfigId";
this.TreeConfigId], ["treeIncId";
this.TreeIncId]) : this.BlackBoard.IsSleeping ? this.oQt(
        {
            ProcessType: 4,
            Value: e
        }) : this.BlackBoard.IsTracking !== e && (this.BlackBoard.IsTracking = e, !this.BindingExpressionHolder?.IsValid() && e || this.BindingExpressionHolder?.EnableTrack(e, t); this.BindingExpressionHolder?.IsValid() && e || (this.Expression.UpdateLevelPlayConditionalMarks(); this.Expression.EnableTrack(e, t)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLogicTreeTrackUpdate; this.BtType; this.TreeIncId)))
    }
    SetMapMarkResident(e)
    {
        this.BlackBoard.SetMapMarkResident(e)
    }
    GetMapMarkResident()
    {
        return this.BlackBoard.GetMapMarkResident()
    }
    SetUseInnerTrackIconId(e)
    {
        this.BlackBoard.SetUseInnerTrackIconId(e)
    }
    StartTextExpress(e = 0)
    {
        this.Expression?.StartTextExpress(e)
    }
    EndTextExpress(e = 0)
    {
        this.Expression?.EndTextExpress(e)
    }
    GetSilentAreaShowInfo()
    {
        return this.BlackBoard.GetSilentAreaShowInfo()
    }
    GetModifyTrackAreaConfig()
    {
        return this.BlackBoard.GetModifyTrackAreaConfig()
    }
    GetTrackIconId()
    {
        return this.BlackBoard.TaskMarkTableId
    }
    CheckCanShow()
    {
        return this.Expression?.CheckCanShow() ?? !1
    }
    CanShowTrackExpression()
    {
        return this.Expression?.CheckCanShowTrackExpression() ?? !1
    }
    GetNodeTrackPosition(e)
    {
        return this.BindingExpressionHolder?.IsValid() ? this.BindingExpressionHolder.GetNodeTrackPosition() : this.Expression?.GetNodeTrackPosition(e)
    }
    GetClosestMapMarkId()
    {
        return this.Expression?.GetClosestMapMarkId() ?? 0
    }
    GetTrackAreaInfo(e)
    {
        return this.Expression?.GetTrackAreaInfo(e)
    }
    GetTrackDistance(e)
    {
        return this.BindingExpressionHolder?.IsValid() ? this.BindingExpressionHolder.GetTrackDistance() : this.Expression?.GetTrackDistance(e) ?? 0
    }
    GetDefaultMark(e)
    {
        return this.BindingExpressionHolder?.IsValid() ? this.BindingExpressionHolder.GetDefaultMark() : this.Expression?.GetDefaultMark(e)
    }
    IsInTrackRange()
    {
        return this.BlackBoard.ContainTag(13)
    }
    IsRangeTrack(e)
    {
        return 0 !== this.GetRangeMarkSize(e)
    }
    GetRangeMarkSize(e)
    {
        return this.BindingExpressionHolder?.IsValid() ? this.BindingExpressionHolder.GetRangeMarkSize() : this.Expression?.GetRangeMarkSize(e) ?? 0
    }
    GetRangeMarkShowDis(e)
    {
        return this.BindingExpressionHolder?.IsValid() ? this.BindingExpressionHolder.GetRangeMarkShowDis() : this.Expression?.GetRangeMarkShowDis(e) ?? 0
    }
    GetGuideLineHideDistance(e)
    {
        return this.IsInTrackRange() ? this.GetRangeMarkSize(e) : 0
    }
    GetCurrentNodeShortcutShow()
    {
        var e;
        return this.BlackBoard.ContainTag(7) ? 2 : this.BlackBoard.ContainTag(15) ? 3 : this.CheckCanGiveUp() ? 1 : (e = this.GetCurrentNodeCustomTrackBoard())?.TrackPhoneMessageBoard ? 5 : void 0 !== FastReturnUtil_1.FastReturnUtil.Resolve(this) ? 6 : e?.TrackQuestBranchBoard ? 7 : e?.SheriffAnomalyProgressBoard ? 8 : e?.SheriffReasoningBoard ? 9 : ModelManager_1.ModelManager.SheriffModel.IsShortcutShowMainBoard(this) ? 10 : e?.SheriffClueDetailBoard ? 11 : 0
    }
    GetGiveUpText()
    {
        var e = this.GetProcessingCanGiveupFailedNode();
        return e && e.GiveUpText ? PublicUtil_1.PublicUtil.GetConfigTextByKey(e.GiveUpText) : ""
    }
    CreateMapMarks()
    {
        this.Expression?.CreateMapMarks()
    }
    GetCurrentNodeCustomTrackBoard()
    {
        var e;
        let t = void 0;
        i = 0;
        for (const r of this.GetCurrentActiveChildQuestNodes() ?? []) "ChildQuest" === r.NodeType && r.TrackCustomBoard && (e = this.GetNodeCustomTrackBoardPriority(r); t = e > i ? r.TrackCustomBoard : t; i = e > i ? e : i);
        return t
    }
    GetNodeCustomTrackBoardPriority(e)
    {
        return "ChildQuest" !== e.NodeType ? 0 : e.TrackCustomBoard?.TrackReturnDungeon ? 2 : e.TrackCustomBoard?.TrackPhoneMessageBoard ? 3 : e.TrackCustomBoard?.SheriffAnomalyProgressBoard ? 4 : e.TrackCustomBoard?.SheriffReasoningBoard ? 7 : e.TrackCustomBoard?.SheriffClueDetailBoard ? 6 : 1
    }
    DoAction(t, i, r, s, o, n, h)
    {
        if (this.BlackBoard.IsSleeping) this.oQt(
        {
            ProcessType: 5,
            Context: t,
            NodeId: i,
            PlayerId: r,
            SessionId: s,
            StartIndex: o,
            EndIndex: n,
            NeedFinishReq: h
        });
        else
        {
            var a;
            l = this.BlackBoard.GetNodeConfig(i);
            if (l)
            {
                let e = void 0;
                switch (t.fvs)
                {
                    case Protocol_1.Aki.Protocol.TOs.qvs:
                        "QuestSucceed" === l.Type && (e = l.FinishActions);
                        break;
                    case Protocol_1.Aki.Protocol.TOs.$vs:
                        "Action" === l.Type && (e = l.Actions);
                        break;
                    case Protocol_1.Aki.Protocol.TOs.Ovs:
                        "ConditionSelector" !== l.Type && "ParallelSelect" !== l.Type && "Select" !== l.Type && "Sequence" !== l.Type || (e = l.SaveConfig?.EnterActions);
                        break;
                    case Protocol_1.Aki.Protocol.TOs.R3u:
                        "ConditionSelector" !== l.Type && "ParallelSelect" !== l.Type && "Select" !== l.Type && "Sequence" !== l.Type || (a = t.R3u.t5n; a = l.SaveConfig?.InitConditionActions?.[a]; e = a?.Action);
                        break;
                    case Protocol_1.Aki.Protocol.TOs.Gvs:
                        "QuestFailed" === l.Type && (e = l.FinishActions);
                        break;
                    case Protocol_1.Aki.Protocol.TOs.bvs:
                        "ChildQuest" === l.Type && (e = l.EnterActions);
                        break;
                    case Protocol_1.Aki.Protocol.TOs.Bvs:
                        "ChildQuest" === l.Type && (e = l.FinishActions);
                        break;
                    case Protocol_1.Aki.Protocol.TOs.Proto_ChildQuestNodeStuckCheckAction:
                        "ChildQuest" === l.Type && (e = l.StuckCheck[t.IId.c5n].Actions);
                        break;
                    case Protocol_1.Aki.Protocol.TOs.Proto_RollBlockGamePlayActionCtx:
                        "ChildQuest" === l.Type && l.Condition.Type === IQuest_1.EChildQuest.FinishRollBlock && (t.sEf?.h5n === Protocol_1.Aki.Protocol.aEf.Proto_RbEnter ? e = l.Condition.EnterActions : t.sEf?.h5n === Protocol_1.Aki.Protocol.aEf.Proto_RbMidWayExit ? e = l.Condition.ExitActions : t.sEf?.h5n === Protocol_1.Aki.Protocol.aEf.Proto_RbPass && (e = l.Condition.CompleteActions))
                }
                e && 0 !== e.length ? (this.BlackBoard.AddCurrentExecuteActions(s), ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsByServerNotify(e, LevelGeneralContextDefine_1.GeneralLogicTreeContext.Create(this.BtType; this.TreeIncId; this.TreeConfigId, i, t.fvs), r, s, o, n, h, () =>
                {
                    this.BlackBoard.RemoveCurrentExecuteActions(s)
                })) : Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "服务器推送执行行为时，没有找到行为配置", ["contextType", t.fvs], ["treeConfigId";
this.TreeConfigId], ["nodeId", i])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("GeneralLogicTree", 19, "服务器推送执行行为时，没有找到节点配置", ["context", t], ["treeConfigId";
this.TreeConfigId], ["nodeId", i])
        }
    }
    UpdateTimer(e)
    {
        this.BlackBoard.IsSleeping ? this.oQt(
        {
            ProcessType: 6,
            TimerInfo: e
        }) : (this.TimerCenter.UpdateTimerInfo(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGeneralLogicTreeTimerUpdate; this.TreeIncId))
    }
    GetChallengeRemainTime(e = "CountDownChallenge")
    {
        return this.TimerCenter.GetRemainTime(e)
    }
    HasRunningTimers(e, t)
    {
        return this.TimerCenter.HasRunningTimers(e, t)
    }
    UpdateTreeVars(e)
    {
        this.BlackBoard.IsSleeping ? this.oQt(
        {
            ProcessType: 8,
            Notify: e
        }) : (this.BlackBoard.UpdateTreeVar(e.jEs, e.WEs), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GeneralLogicTreeViewForceRefresh; this.TreeIncId))
    }
    IsSuspend()
    {
        return this.BlackBoard.IsSuspend()
    }
    GetSuspendType()
    {
        return this.Suspend.GetSuspendType()
    }
    GetSuspendText()
    {
        return this.Suspend.GetSuspendText()
    }
    GetOccupations()
    {
        return this.Suspend.GetOccupations()
    }
    UpdateOccupations(e, t, i)
    {
        this.BlackBoard.IsSleeping ? this.oQt(
        {
            ProcessType: 7,
            SuspendNodeId: e,
            SuspendType: t,
            OccupationInfo: i
        }) : this.Suspend.UpdateOccupations(e, t, i)
    }
    HasRefOccupiedEntity()
    {
        return this.BlackBoard.HasRefOccupiedEntity()
    }
    GetRefOccupiedEntityText()
    {
        return this.BlackBoard.GetRefOccupiedEntityText()
    }
    GetNodeConfig(e)
    {
        return this.BlackBoard.GetNodeConfig(e)
    }
    AddGuaranteeActionInfo(e, t, i, r)
    {
        this.BlackBoard.AddGuaranteeActionInfo(e, t, i, r)
    }
    PopGuaranteeActionInfo(e, t; i = 2)
    {
        return this.BlackBoard.PopGuaranteeActionInfo(e, t, i)
    }
    ClearGuaranteeActions(e)
    {
        this.BlackBoard.ClearGuaranteeActions(e)
    }
    GetRollbackPoint()
    {
        return this.BlackBoard.RollbackPoint
    }
}
exports.BaseBehaviorTree = BaseBehaviorTree;
class DynamicFlowInfo
{
    constructor()
    {
        this.hQt = void 0;
        this.hQt = []
    }
    Dispose()
    {
        this.ClearDynamicFlowNpcList()
    }
    AddDynamicFlowNpc(e)
    {
        this.hQt.push(e)
    }
    ClearDynamicFlowNpcList()
    {
        for (const t of this.hQt)
        {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
            e && (e = e.Entity.GetComponent(204)) && e.PlayDynamicFlowEnd()
        }
        this.hQt.splice(0; this.hQt.length)
    }
}
//# sourceMappingURL=BaseBehaviorTree.js.map
