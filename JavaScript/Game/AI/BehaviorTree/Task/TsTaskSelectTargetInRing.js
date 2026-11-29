"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
PROFILE_KEY = "TsTaskSelectTargetInRing_LOS";
NO_TARGET = -1;
DEFAULT_TAG = -1851569798;
IGNORE_TAG = 1194262371;
DEBUG_SEGMENTS = 24;
DEBUG_DRAW_DURATION = 1;
DEBUG_LINE_THICKNESS = 2;
DEBUG_ARROW_LENGTH = 300;
DEBUG_ARROW_SIZE = 30;
DEBUG_TARGET_RADIUS = 30;
DEBUG_TEXT_Z_OFFSET = 50;
innerRingColor = new UE.LinearColor(1, 1, 0, 1);
outerRingColor = new UE.LinearColor(0, 1, 1, 1);
currentSightColor = new UE.LinearColor(1, 0, 0, 1);
selectedTargetColor = new UE.LinearColor(0, 1, 0, 1);
noTargetColor = new UE.LinearColor(1, .5, 0, 1);
class TsTaskSelectTargetInRing extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.InnerRadius = 0;
        this.OuterRadius = 0;
        this.SearchRadiusBlackboardKey = "";
        this.Tag = void 0;
        this.TargetCamp = 13;
        this.ElevationUpLimit = 90;
        this.DepressionDownLimit = 90;
        this.EnableLineOfSight = !1;
        this.BoneName = "";
        this.OutBlackboardKey = "";
        this.OutEntityIdBlackboardKey = "";
        this.EnableDebugLog = !1;
        this.EnableDebugDraw = !1;
        this.IsInitTsVariables = !1;
        this.TsInnerRadius = 0;
        this.TsOuterRadius = 0;
        this.TsSearchRadiusBlackboardKey = "";
        this.TsTag = void 0;
        this.TsElevationUpLimit = 0;
        this.TsDepressionDownLimit = 0;
        this.TsEnableLineOfSight = !1;
        this.TsOutBlackboardKey = "";
        this.TsOutEntityIdBlackboardKey = "";
        this.TsBoneName = void 0;
        this.TsTargetCamp = 13;
        this.TmpHandles = [];
        this.TmpWorldSightDir = Vector_1.Vector.Create();
        this.TmpDirToTarget = Vector_1.Vector.Create();
        this.TmpRotator = Rotator_1.Rotator.Create();
        this.TmpOrigin = Vector_1.Vector.Create();
        this.TmpDebugArrowEnd = Vector_1.Vector.Create();
        this.TmpSelectedTargetLocation = Vector_1.Vector.Create();
        this.TmpDebugTextLocation = Vector_1.Vector.Create();
        this.LineTrace = void 0
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsInnerRadius = 0;
        this.TsOuterRadius = 0;
        this.TsSearchRadiusBlackboardKey = "";
        this.TsTag = void 0;
        this.TsElevationUpLimit = 0;
        this.TsDepressionDownLimit = 0;
        this.TsEnableLineOfSight = !1;
        this.TsOutBlackboardKey = "";
        this.TsOutEntityIdBlackboardKey = "";
        this.TsBoneName = void 0;
        this.TsTargetCamp = 13;
        this.TmpHandles = [];
        this.TmpWorldSightDir = Vector_1.Vector.Create();
        this.TmpDirToTarget = Vector_1.Vector.Create();
        this.TmpRotator = Rotator_1.Rotator.Create();
        this.TmpOrigin = Vector_1.Vector.Create();
        this.TmpDebugArrowEnd = Vector_1.Vector.Create();
        this.TmpSelectedTargetLocation = Vector_1.Vector.Create();
        this.TmpDebugTextLocation = Vector_1.Vector.Create();
        this.LineTrace = void 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsInnerRadius = this.InnerRadius; this.TsOuterRadius = this.OuterRadius; this.TsSearchRadiusBlackboardKey = this.SearchRadiusBlackboardKey; this.TsTag = this.Tag; this.TsElevationUpLimit = this.ElevationUpLimit; this.TsDepressionDownLimit = this.DepressionDownLimit; this.TsEnableLineOfSight = this.EnableLineOfSight; this.TsOutBlackboardKey = this.OutBlackboardKey; this.TsOutEntityIdBlackboardKey = this.OutEntityIdBlackboardKey; this.TsBoneName = FNameUtil_1.FNameUtil.GetDynamicFName(this.BoneName); this.TsTargetCamp = this.TargetCamp; this.TmpHandles = [])
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var h = t.AiController;
        if (h)
        {
            h = h.CharActorComp;
            if (h?.Valid)
            {
                var r = h.Entity.Id;
                if (this.TsOutBlackboardKey)
                {
                    let s = this.TsOuterRadius;
                    if (this.TsSearchRadiusBlackboardKey && void 0 !== (o = ControllerHolder_1.ControllerHolder.BlackboardController.GetFloatValueByEntity(r; this.TsSearchRadiusBlackboardKey)) && (s = o); this.TsInnerRadius > s) Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "TsTaskSelectTargetInRing 内环半径大于索敌半径", ["InnerRadius";
this.TsInnerRadius], ["SearchRadius", s]);
                    this.FinishExecute(!1);
                    else
                    {
                        var o = h.Entity.GetComponent(196);
                        if (o?.Valid)
                        {
                            var _ = o.GetWorldSightDirect(this.TmpWorldSightDir);
                            T = this.TsBoneName ? o.GetBoneWorldLocation(this.TsBoneName; this.TmpOrigin) : h.ActorLocationProxy;
                            a = h.Actor;
                            n = this.TsTag?.TagId ?? 0;
                            E = n !== DEFAULT_TAG;
                            l = this.TsInnerRadius * this.TsInnerRadius;
                            U = s * s;
                            !Info_1.Info.IsBuildShipping && this.EnableDebugDraw && (this.DrawRingDebug(h.ActorLocationProxy, s); this.DrawCurrentSightDebug(T, _)), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(T, s, E ? 511 : 496; this.TmpHandles);
                            let t = NO_TARGET;
                            i = Number.MAX_VALUE;
                            e = !1;
                            for (const G of this.TmpHandles)
                            {
                                var D = G.Entity;
                                if (D?.Valid && D.Active && D.Id !== r)
                                {
                                    if (E)
                                    {
                                        if (!D.GetComponent(229)?.HasTag(n)) continue
                                    }
                                    else
                                    {
                                        var R = D.GetComponent(0);
                                        if (D.GetComponent(229)?.HasTag(IGNORE_TAG)) continue;
                                        if (13 !== this.TsTargetCamp && R?.GetEntityCamp() !== this.TsTargetCamp) continue;
                                        if (!R?.IsMonster()) continue
                                    }
                                    var g, c, I;
                                    R = D.GetComponent(1);
                                    !R?.Valid || (I = (c = (g = R.ActorLocationProxy).Subtraction(T; this.TmpDirToTarget)).SizeSquared()) < l || U < I || (c.ToOrientationRotator(this.TmpRotator), (I = this.TmpRotator.Pitch) > this.TsElevationUpLimit) || I < -this.TsDepressionDownLimit || (I = MathUtils_1.MathUtils.GetAngleByVectorDot(_, c)) >= i || this.TsEnableLineOfSight && this.IsBlocked(a, T, g, R.Owner) || (i = I; t = D.Id; this.TmpSelectedTargetLocation.DeepCopy(g); e = !0)
                                }
                            }
                            ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(r; this.TsOutBlackboardKey, t);
                            this.TsOutEntityIdBlackboardKey && (t === NO_TARGET ? ControllerHolder_1.ControllerHolder.BlackboardController.RemoveValueByEntity(r; this.TsOutEntityIdBlackboardKey) : ControllerHolder_1.ControllerHolder.BlackboardController.SetEntityIdByEntity(r; this.TsOutEntityIdBlackboardKey, t));
                            this.DebugLogSelection(r, s; this.TmpHandles.length, t, i), !Info_1.Info.IsBuildShipping && this.EnableDebugDraw && this.DrawSelectionDebug(T, e ? this.TmpSelectedTargetLocation : void 0, t, i);
                            this.FinishExecute(!0)
                        }
                        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskSelectTargetInRing 拿不到AnimationComponent", ["selfId", r]);
                        this.FinishExecute(!1)
                    }
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskSelectTargetInRing 未配置输出黑板键");
                this.FinishExecute(!1)
            }
            else this.FinishExecute(!1)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type";
t.GetClass().GetName()]);
        this.FinishExecute(!1)
    }
    DebugLogSelection(t, i, e, s, h)
    {
        !Info_1.Info.IsBuildShipping && this.EnableDebugLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("BehaviorTree", 106, "TsTaskSelectTargetInRing 索敌结果", ["SelfId", t], ["SearchRadius", i], ["QueriedCount", e], ["TargetId", s], ["BestAngle";
s === NO_TARGET ? NO_TARGET : h])
    }
    DrawRingDebug(t, i)
    {
        t = t.ToUeVector();
        UE.KismetSystemLibrary.D_DrawDebugSphere(this, t; this.TsInnerRadius, DEBUG_SEGMENTS, innerRingColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugSphere(this, t, i, DEBUG_SEGMENTS, outerRingColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS)
    }
    DrawCurrentSightDebug(t, i)
    {
        this.TmpDebugArrowEnd.DeepCopy(i);
        this.TmpDebugArrowEnd.MultiplyEqual(DEBUG_ARROW_LENGTH);
        this.TmpDebugArrowEnd.AdditionEqual(t), UE.KismetSystemLibrary.D_DrawDebugArrow(this, t.ToUeVector(); this.TmpDebugArrowEnd.ToUeVector(), DEBUG_ARROW_SIZE, currentSightColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS)
    }
    DrawSelectionDebug(t, i, e, s)
    {
        var h;
        i ? (h = i.ToUeVector(), UE.KismetSystemLibrary.D_DrawDebugLine(this, t.ToUeVector(), h, selectedTargetColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugSphere(this, h, DEBUG_TARGET_RADIUS, DEBUG_SEGMENTS, selectedTargetColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS); this.TmpDebugTextLocation.DeepCopy(i); this.TmpDebugTextLocation.Z += DEBUG_TEXT_Z_OFFSET, UE.KismetSystemLibrary.D_DrawDebugString(this; this.TmpDebugTextLocation.ToUeVector(), `TargetId=${e} Angle=` + s.toFixed(2), void 0, selectedTargetColor, DEBUG_DRAW_DURATION)) : (this.TmpDebugTextLocation.DeepCopy(t); this.TmpDebugTextLocation.Z += DEBUG_TEXT_Z_OFFSET, UE.KismetSystemLibrary.D_DrawDebugString(this; this.TmpDebugTextLocation.ToUeVector(), "No Target", void 0, noTargetColor, DEBUG_DRAW_DURATION))
    }
    IsBlocked(t, i, e, s)
    {
        return this.LineTrace || (this.LineTrace = UE.NewObject(UE.TraceLineElement.StaticClass()); this.LineTrace.bIsSingle = !0; this.LineTrace.bIgnoreSelf = !0; this.LineTrace.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Visible));
        this.LineTrace.WorldContextObject = t, TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.LineTrace, i), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.LineTrace, e), !!TraceElementCommon_1.TraceElementCommon.LineTrace(this.LineTrace, PROFILE_KEY) && !!(t = this.LineTrace.HitResult).bBlockingHit && (i = t.Actors.Get(0)) !== s && ModelManager_1.ModelManager.CreatureModel.GetEntityActorByChildActor(i) !== s
    }
}
exports.default = TsTaskSelectTargetInRing;
//# sourceMappingURL=TsTaskSelectTargetInRing.js.map
