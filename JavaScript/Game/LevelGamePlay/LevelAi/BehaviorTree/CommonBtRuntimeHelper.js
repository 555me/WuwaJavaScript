"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonBtRuntimeHelper = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
GameSplineComponent_1 = require("../../Common/GameSplineComponent");
BehaviorTreeDefines_1 = require("./BehaviorTreeDefines");
BehaviorTreeParamsParser_1 = require("./BehaviorTreeParamsParser");
class CommonBtRuntimeHelper
{
    static GetCommonActionNodeId(e; o = !0)
    {
        e = this.noy.get(e);
        if (void 0 !== e) return o ? e : -e
    }
    static TryInitCommonBehaviorTree(e, o)
    {
        var t = new Set;
        for (const n of o.OverridePlaceholders)
            if ("Action" === n.Value.Type)
                for (const a of n.RefTaskIds) t.add(a);
        var i = ConfigManager_1.ConfigManager.CommonBtConfig?.GetCommonBtData(o.CommonBtId);
        i && this.RwS(e, o.CommonBtId, i.Tree.Root, t);
        for (const s of o.OverridePlaceholders)
            if ("Action" === s.Value.Type)
                if ("PerformerAiSplineMove" === s.Value.Action.Name)
                {
                    var r = s.Value.Action.Params.SplineEntityId ?? 0;
                    for (const l of s.RefTaskIds) this.LwS(e, o.CommonBtId, l, r, "Override");
                    this.InitSplineCommonTree(e, l, r)
                }
        else
            for (const d of s.RefTaskIds) this.soy(e, d, s.Value.Action);
        else if ("Condition" === s.Value.Type)
            for (const m of s.RefTaskIds) this.aoy(e, m, s.Value.Condition)
    }
    static RwS(e, o, t, i)
    {
        var r, n;
        if ("Task" === t.Type) r = t.ActionInfo.TaskId;
        n = t.ActionInfo.Action, i.has(r) || "PerformerAiSplineMove" !== n.Name || (n = n.Params.SplineEntityId ?? 0; this.LwS(e, o, r, n, "Default"); this.InitSplineCommonTree(e, r, n));
        else if ("Start" === t.Type) this.RwS(e, o, t.Child, i);
        else
            for (const a of t.Children) this.RwS(e, o, a, i)
    }
    static LwS(e, o, t, i, r)
    {
        var n = e.GetComponent(3)?.Actor?.GetName() ?? "Unknown";
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 118, "[CommonBtRuntimeHelper] 初始化PerformerAiSplineMove", ["EntityName", n], ["EntityId", e.Id], ["CommonBtId", o], ["TaskId", t], ["SplineId", i], ["Source", r])
    }
    static soy(e, o, t)
    {
        var i;
        r = e.GetComponent(54)?.TsAiController.BrainComponent;
        return !(!r || !r.IsA(UE.BehaviorTreeComponent.StaticClass()) || (r = r, (r = UE.KuroAILibrary.GetNodeFromBehaviorTree(r, o))?.IsValid() ? (i = this.hoy(e, t)) ? !this.loy(r, i) && (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[InitCommonActionNode] 无法为节点设置属性", ["EntityId", e.Id], ["NodeId", o], ["Action", t.Name]), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[InitCommonActionNode] 无法解析对应行为参数", ["EntityId", e.Id], ["NodeId", o], ["Action", t.Name]), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[InitCommonActionNode] 无法获取对应行为树节点实例", ["EntityId", e.Id], ["NodeId", o], ["Action", t.Name]), 1)))
    }
    static aoy(e, o, t)
    {
        var i;
        r = e.GetComponent(54)?.TsAiController.BrainComponent;
        return !(!r || !r.IsA(UE.BehaviorTreeComponent.StaticClass()) || (r = r, (r = UE.KuroAILibrary.GetNodeFromBehaviorTree(r, o))?.IsValid() ? (i = this._oy(e, t)) ? !this.loy(r, i) && (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[InitCommonConditionNode] 无法为节点设置属性", ["EntityId", e.Id], ["NodeId", o], ["Condition", t.Type]), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[InitCommonConditionNode] 无法解析对应行为参数", ["EntityId", e.Id], ["NodeId", o], ["Condition", t.Type]), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[InitCommonConditionNode] 无法获取对应行为树节点实例", ["EntityId", e.Id], ["NodeId", o], ["Condition", t.Type]), 1)))
    }
    static loy(e, o)
    {
        if (!o) return !1;
        for (const i of Object.keys(o))
        {
            var t = o[i];
            void 0 !== t && "object" != typeof t && UE.KuroAILibrary.SetBtNodePropertyFromString(e, new UE.FName(i), "" + t)
        }
        return !0
    }
    static hoy(e, o; t = 0; i = 0)
    {
        e = this.uoy(e, t, i);
        t = BehaviorTreeParamsParser_1.BehaviorTreeParseRegistry.Instance();
        i = this.jYv();
        t = t.ParseAction(o.Name, o.Params, e, i);
        return t && "PlayFlow" === o.Name && (t.IsAsync = o.Async ?? !1), t
    }
    static _oy(e, o)
    {
        e = this.uoy(e, 0, 0);
        return BehaviorTreeParamsParser_1.BehaviorTreeParseRegistry.Instance().ParseCondition(o.Type, o, e)
    }
    static InitSplineCommonTree(t, e, i)
    {
        var o = t.GetComponent(54)?.TsAiController.BrainComponent;
        return !(!o || !o.IsA(UE.BehaviorTreeComponent.StaticClass()) || (o = o, !(o = UE.KuroAILibrary.GetNodeFromBehaviorTree(o, e))) || !o.IsA(UE.BTTask_RunBehaviorWithDelegate.StaticClass()) || ((e = o).OnAfterExecuteDelegate.Bind((e, o) =>
        {
            this.TryLoadSubtreeSaveLoadRecord(t, e, o);
            this.coy(t, e, o, i)
        }), e.OnSubtreeDeactivatedDelegate.Bind((e, o) =>
        {
            this.TryClearSaveLoadRecord(t, e, o)
        }), 0))
    }
    static coy(t, e, o, i)
    {
        var r, n;
        a = UE.KuroAILibrary.GetNodeFromSubtree(e, o; this.doy);
        a && (UE.KuroAILibrary.SetBtNodePropertyFromString(a, new UE.FName("SplineId"), i.toString()); a = UE.KuroAILibrary.GetNodeFromSubtree(e, o; this.moy)) && (UE.KuroAILibrary.SetBtNodePropertyFromString(a, new UE.FName("SplineId"), i.toString()); a = UE.KuroAILibrary.GetNodeFromSubtree(e, o; this.goy)) && (r = BehaviorTreeDefines_1.BehaviorTreeDefines.GetPatrolStateName(i), UE.KuroAILibrary.SetBtNodePropertyFromString(a, new UE.FName("CompareValue"), r); a = UE.KuroAILibrary.GetNodeFromSubtree(e, o; this.foy)) && (n = BehaviorTreeDefines_1.BehaviorTreeDefines.GetPatrolActionStateName(i, 0, !0), UE.KuroAILibrary.SetBtNodePropertyFromString(a, new UE.FName("CompareValue"), n); a = UE.KuroAILibrary.GetNodeFromSubtree(e, o; this.Coy)) && (UE.KuroAILibrary.SetBtNodePropertyFromString(a, new UE.FName("StringValue"), r); n = UE.KuroAILibrary.GetNodeFromBehaviorTree(e; this.poy)) && n.IsA(UE.BTTask_RunBehaviorWithDelegate.StaticClass()) && ((o = n).OnAfterExecuteDelegate.Bind((e, o) =>
        {
            this.TryLoadSubtreeSaveLoadRecord(t, e, o);
            this.InitSplineActionCommonTreeParams(t, e, o, i)
        }), o.OnSubtreeDeactivatedDelegate.Bind((e, o) =>
        {
            this.TryClearSaveLoadRecord(t, e, o)
        }))
    }
    static InitSplineActionCommonTreeParams(o, t, i, r)
    {
        var n = ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(o.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolPointIndexName);
        a = ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(o.Id, BehaviorTreeDefines_1.BehaviorTreeDefines.BehaviorTreePatrolActionIndexName);
        if (!(void 0 === n || void 0 === a || a <= 0))
        {
            let e = void 0;
            var s = o.GetComponent(55);
            if ((e = s?.HasPatrolRecord() ? s?.GetPointActions(n) : this.voy(r, n))?.length && !(a > e.length))
            {
                var l = e[a - 1];
                s = this.GetCommonActionNodeId(l.Name);
                if (s)
                {
                    var d = UE.KuroAILibrary.GetNodeFromSubtree(t, i, s);
                    if (d)
                    {
                        var m = this.hoy(o, l, r, n);
                        if (m)
                            for (const _ of Object.keys(m))
                            {
                                var v = m[_];
                                void 0 !== v && ("object" == typeof v ? Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[InitSplineActionCommonTreeParams] 暂不支持复杂对象类型的属性设置", ["EntityId", o.Id], ["Action", l.Name], ["Key", _]) : UE.KuroAILibrary.SetBtNodePropertyFromString(d, new UE.FName(_), "" + v))
                            }
                        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[InitSplineActionCommonTreeParams] 解析行为参数失败", ["EntityId", o.Id], ["Action", l.Name], ["SplineId", r], ["PointIndex", n], ["ActionIdnex", a])
                    }
                }
            }
        }
    }
    static uoy(e, o, t)
    {
        return {
            CurEntityInfo: e.GetComponent(0)?.GetPbEntityInitData(),
            LevelEntities: new Map,
            StateId: -1,
            SplineId: o,
            SplinePointIndex: t
        }
    }
    static jYv()
    {
        return {
            GetMontageConfig: (e, o, t) =>
            {
                var i = ModelManager_1.ModelManager.PlotModel;
                if (i) return o ? i.GetOverlayAbpMontageConfig(e) : t ? i.GetAbpMontageConfig(e) : i.GetMontageConfig(e)
            }
        }
    }
    static voy(e, o)
    {
        var t = new GameSplineComponent_1.GameSplineComponent(e);
        if (t.Initialize())
        {
            if (!(o < 0 || o >= t.PathPoint.length)) return t.PathPoint[o].Actions;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 51, "[GetSplinePointActions] 样条点下标越界", ["SplineId", e], ["PointIndex", o], ["PointsLength", t.PathPoint.length])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 51, "[GetSplinePointActions] 样条初始化失败", ["SplineId", e])
    }
    static TryLoadSubtreeSaveLoadRecord(e, o, t)
    {
        var i, r, n;
        e.GetComponent(209)?.CanLoadTimetableSavedData() && (i = (e = e.GetComponent(0)).GetCreatureDataId(), (n = (r = ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimetableSavedData(i)).BehaviorTreeData.ConsumeRecord()).RunBehaviorNodeId !== t ? ControllerHolder_1.ControllerHolder.NpcTimetableController.ClearTimetableSavedData(i, "InvalidSubtreeRecord") : (UE.KuroAILibrary.LoadBehaviorTreeNodeInfoFromRecordItem(o, n), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 51, "[NpcTimetable] 读取日程存档 (Subtree)", ["PbDataId";
e.GetPbDataId()], ["BTPath", r.BehaviorTreeData.Path], ["ParentNodeId", n.RunBehaviorNodeId], ["NodeInfo", n.SavedNodeMap]), r.BehaviorTreeData.IsValid() || ControllerHolder_1.ControllerHolder.NpcTimetableController.ClearTimetableSavedData(i, "NoNextRecord")))
    }
    static TryClearSaveLoadRecord(e, o, t)
    {
        e.GetComponent(209)?.CanLoadTimetableSavedData() && (e = e.GetComponent(0).GetCreatureDataId(), ControllerHolder_1.ControllerHolder.NpcTimetableController.ClearTimetableSavedData(e, "AnySubtreeDeactivate"))
    }
}(exports.CommonBtRuntimeHelper = CommonBtRuntimeHelper).doy = 1;
CommonBtRuntimeHelper.foy = 6;
CommonBtRuntimeHelper.poy = 8;
CommonBtRuntimeHelper.Coy = 9;
CommonBtRuntimeHelper.goy = 10;
CommonBtRuntimeHelper.moy = 11;
CommonBtRuntimeHelper.noy = new Map([["Log", 2], ["SetVar", 3], ["PlayRegisteredMontage", 4], ["PlayWalkingOverlayMontage", 5], ["PlayBubble", 6], ["AddPlayBubble", 7], ["ClearPlayBubble", 8], ["EntityLookAt", 9], ["EntityTurnTo", 10], ["NpcLeisureInteract", 11], ["PerformerAiMoveTo", 12], ["Wait", 13], ["ChangeNpcAbpState", 14], ["EnableEntityLookAt", 15], ["DisableEntityLookAt", 16], ["EnterPatrolState", 17], ["PlayFlow", 18]]);
//# sourceMappingURL=CommonBtRuntimeHelper.js.map
