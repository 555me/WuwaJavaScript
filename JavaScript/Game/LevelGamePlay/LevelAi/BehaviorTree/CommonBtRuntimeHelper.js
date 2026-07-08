"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonBtRuntimeHelper = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
GameSplineComponent_1 = require("../../Common/GameSplineComponent");
BehaviorTreeDefines_1 = require("./BehaviorTreeDefines");
BehaviorTreeParamsParser_1 = require("./BehaviorTreeParamsParser");
class CommonBtRuntimeHelper
{
    static GetCommonActionNodeId(e; o = !0)
    {
        e = this.mPv.get(e);
        if (void 0 !== e) return o ? e : -e
    }
    static TryInitCommonBehaviorTree(e, o)
    {
        for (const i of o.OverridePlaceholders)
            if ("Action" === i.Value.Type)
                if ("PerformerAiSplineMove" === i.Value.Action.Name)
                {
                    var t = i.Value.Action.Params.SplineEntityId ?? 0;
                    for (const r of i.RefTaskIds) this.InitSplineCommonTree(e, r, t)
                }
        else
            for (const n of i.RefTaskIds) this.gPv(e, n, i.Value.Action);
        else if ("Condition" === i.Value.Type)
            for (const a of i.RefTaskIds) this.fPv(e, a, i.Value.Condition)
    }
    static gPv(e, o, t)
    {
        var i;
        r = e.GetComponent(53)?.TsAiController.BrainComponent;
        return !(!r || !r.IsA(UE.BehaviorTreeComponent.StaticClass()) || (r = r, (r = UE.KuroAILibrary.GetNodeFromBehaviorTree(r, o))?.IsValid() ? (i = this.CPv(e, t)) ? !this.pPv(r, i) && (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 50, "[InitCommonActionNode] 无法为节点设置属性", ["EntityId", e.Id], ["NodeId", o], ["Action", t.Name]), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 50, "[InitCommonActionNode] 无法解析对应行为参数", ["EntityId", e.Id], ["NodeId", o], ["Action", t.Name]), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 50, "[InitCommonActionNode] 无法获取对应行为树节点实例", ["EntityId", e.Id], ["NodeId", o], ["Action", t.Name]), 1)))
    }
    static fPv(e, o, t)
    {
        var i;
        r = e.GetComponent(53)?.TsAiController.BrainComponent;
        return !(!r || !r.IsA(UE.BehaviorTreeComponent.StaticClass()) || (r = r, (r = UE.KuroAILibrary.GetNodeFromBehaviorTree(r, o))?.IsValid() ? (i = this.vPv(e, t)) ? !this.pPv(r, i) && (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 50, "[InitCommonConditionNode] 无法为节点设置属性", ["EntityId", e.Id], ["NodeId", o], ["Condition", t.Type]), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 50, "[InitCommonConditionNode] 无法解析对应行为参数", ["EntityId", e.Id], ["NodeId", o], ["Condition", t.Type]), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 50, "[InitCommonConditionNode] 无法获取对应行为树节点实例", ["EntityId", e.Id], ["NodeId", o], ["Condition", t.Type]), 1)))
    }
    static pPv(e, o)
    {
        if (!o) return !1;
        for (const i of Object.keys(o))
        {
            var t = o[i];
            void 0 !== t && "object" != typeof t && UE.KuroAILibrary.SetBtNodePropertyFromString(e, new UE.FName(i), "" + t)
        }
        return !0
    }
    static CPv(e, o)
    {
        var e = this.yPv(e, 0, 0);
        t = BehaviorTreeParamsParser_1.BehaviorTreeParseRegistry.Instance();
        i = this.lbv();
        return t.ParseAction(o.Name, o.Params, e, i)
    }
    static vPv(e, o)
    {
        e = this.yPv(e, 0, 0);
        return BehaviorTreeParamsParser_1.BehaviorTreeParseRegistry.Instance().ParseCondition(o.Type, o, e)
    }
    static InitSplineCommonTree(t, e, i)
    {
        var o = t.GetComponent(53)?.TsAiController.BrainComponent;
        return !(!o || !o.IsA(UE.BehaviorTreeComponent.StaticClass()) || (o = o, !(o = UE.KuroAILibrary.GetNodeFromBehaviorTree(o, e))) || !o.IsA(UE.BTTask_RunBehaviorWithDelegate.StaticClass()) || ((e = o).OnAfterExecuteDelegate.Bind((e, o) =>
        {
            this.TryLoadSubtreeSaveLoadRecord(t, e, o);
            this.SPv(t, e, o, i)
        }), e.OnSubtreeDeactivatedDelegate.Bind((e, o) =>
        {
            this.TryClearSaveLoadRecord(t, e, o)
        }), 0))
    }
    static SPv(t, e, o, i)
    {
        var r, n;
        a = UE.KuroAILibrary.GetNodeFromSubtree(e, o; this.MPv);
        a && (UE.KuroAILibrary.SetBtNodePropertyFromString(a, new UE.FName("SplineId"), i.toString()); a = UE.KuroAILibrary.GetNodeFromSubtree(e, o; this.EPv)) && (UE.KuroAILibrary.SetBtNodePropertyFromString(a, new UE.FName("SplineId"), i.toString()); a = UE.KuroAILibrary.GetNodeFromSubtree(e, o; this.IPv)) && (r = BehaviorTreeDefines_1.BehaviorTreeDefines.GetPatrolStateName(i), UE.KuroAILibrary.SetBtNodePropertyFromString(a, new UE.FName("CompareValue"), r); a = UE.KuroAILibrary.GetNodeFromSubtree(e, o; this.TPv)) && (n = BehaviorTreeDefines_1.BehaviorTreeDefines.GetPatrolActionStateName(i, 0, !0), UE.KuroAILibrary.SetBtNodePropertyFromString(a, new UE.FName("CompareValue"), n); a = UE.KuroAILibrary.GetNodeFromSubtree(e, o; this.RPv)) && (UE.KuroAILibrary.SetBtNodePropertyFromString(a, new UE.FName("StringValue"), r); n = UE.KuroAILibrary.GetNodeFromBehaviorTree(e; this.LPv)) && n.IsA(UE.BTTask_RunBehaviorWithDelegate.StaticClass()) && ((o = n).OnAfterExecuteDelegate.Bind((e, o) =>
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
            var s = o.GetComponent(54);
            if ((e = s?.HasPatrolRecord() ? s?.GetPointActions(n) : this.wPv(r, n))?.length && !(a > e.length))
            {
                var d = e[a - 1];
                s = this.GetCommonActionNodeId(d.Name);
                if (s)
                {
                    var l = UE.KuroAILibrary.GetNodeFromSubtree(t, i, s);
                    if (l)
                    {
                        var m = this.CPv(o, d);
                        if (m)
                            for (const _ of Object.keys(m))
                            {
                                var v = m[_];
                                void 0 !== v && ("object" == typeof v ? Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 50, "[InitSplineActionCommonTreeParams] 暂不支持复杂对象类型的属性设置", ["EntityId", o.Id], ["Action", d.Name], ["Key", _]) : UE.KuroAILibrary.SetBtNodePropertyFromString(l, new UE.FName(_), "" + v))
                            }
                        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 50, "[InitSplineActionCommonTreeParams] 解析行为参数失败", ["EntityId", o.Id], ["Action", d.Name], ["SplineId", r], ["PointIndex", n], ["ActionIdnex", a])
                    }
                }
            }
        }
    }
    static yPv(e, o, t)
    {
        return {
            CurEntityInfo: e.GetComponent(0)?.GetPbEntityInitData(),
            LevelEntities: new Map,
            StateId: -1,
            SplineId: o,
            SplinePointIndex: t
        }
    }
    static lbv()
    {
        return {
            GetMontageConfig: (e, o, t) =>
            {
                var i = ModelManager_1.ModelManager.PlotModel;
                if (i) return o ? i.GetOverlayAbpMontageConfig(e) : t ? i.GetAbpMontageConfig(e) : i.GetMontageConfig(e)
            }
        }
    }
    static wPv(e, o)
    {
        var t = new GameSplineComponent_1.GameSplineComponent(e);
        if (t.Initialize())
        {
            if (!(o < 0 || o >= t.PathPoint.length)) return t.PathPoint[o].Actions;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 50, "[GetSplinePointActions] 样条点下标越界", ["SplineId", e], ["PointIndex", o], ["PointsLength", t.PathPoint.length])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 50, "[GetSplinePointActions] 样条初始化失败", ["SplineId", e])
    }
    static TryLoadSubtreeSaveLoadRecord(e, o, t)
    {
        var i, r, n;
        e.GetComponent(202)?.CanLoadTimetableSavedData() && (i = (e = e.GetComponent(0)).GetCreatureDataId(), (n = (r = ControllerHolder_1.ControllerHolder.NpcTimetableController.GetTimetableSavedData(i)).BehaviorTreeData.ConsumeRecord()).RunBehaviorNodeId !== t ? ControllerHolder_1.ControllerHolder.NpcTimetableController.ClearTimetableSavedData(i, "InvalidSubtreeRecord") : (UE.KuroAILibrary.LoadBehaviorTreeNodeInfoFromRecordItem(o, n), Log_1.Log.CheckDebug() && Log_1.Log.Debug("NPC", 50, "[NpcTimetable] 读取日程存档 (Subtree)", ["PbDataId";
e.GetPbDataId()], ["BTPath", r.BehaviorTreeData.Path], ["ParentNodeId", n.RunBehaviorNodeId], ["NodeInfo", n.SavedNodeMap]), r.BehaviorTreeData.IsValid() || ControllerHolder_1.ControllerHolder.NpcTimetableController.ClearTimetableSavedData(i, "NoNextRecord")))
    }
    static TryClearSaveLoadRecord(e, o, t)
    {
        e.GetComponent(202)?.CanLoadTimetableSavedData() && (e = e.GetComponent(0).GetCreatureDataId(), ControllerHolder_1.ControllerHolder.NpcTimetableController.ClearTimetableSavedData(e, "AnySubtreeDeactivate"))
    }
}(exports.CommonBtRuntimeHelper = CommonBtRuntimeHelper).MPv = 1;
CommonBtRuntimeHelper.TPv = 6;
CommonBtRuntimeHelper.LPv = 8;
CommonBtRuntimeHelper.RPv = 9;
CommonBtRuntimeHelper.IPv = 10;
CommonBtRuntimeHelper.EPv = 11;
CommonBtRuntimeHelper.mPv = new Map([["Log", 2], ["SetVar", 3], ["PlayRegisteredMontage", 4], ["PlayWalkingOverlayMontage", 5], ["PlayBubble", 6], ["AddPlayBubble", 7], ["ClearPlayBubble", 8], ["EntityLookAt", 9], ["EntityTurnTo", 10], ["NpcLeisureInteract", 11], ["PerformerAiMoveTo", 12], ["Wait", 13], ["ChangeNpcAbpState", 14], ["EnableEntityLookAt", 15], ["DisableEntityLookAt", 16], ["EnterPatrolState", 17]]);
//# sourceMappingURL=CommonBtRuntimeHelper.js.map
