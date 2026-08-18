"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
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
innerRingColor = new UE.LinearColor(1, 1, 0, 1);
outerRingColor = new UE.LinearColor(0, 1, 1, 1);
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
        this.TsBoneName = void 0;
        this.TsTargetCamp = 13;
        this.TmpHandles = [];
        this.TmpWorldSightDir = Vector_1.Vector.Create();
        this.TmpDirToTarget = Vector_1.Vector.Create();
        this.TmpRotator = Rotator_1.Rotator.Create();
        this.TmpOrigin = Vector_1.Vector.Create();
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
        this.TsBoneName = void 0;
        this.TsTargetCamp = 13;
        this.TmpHandles = [];
        this.TmpWorldSightDir = Vector_1.Vector.Create();
        this.TmpDirToTarget = Vector_1.Vector.Create();
        this.TmpRotator = Rotator_1.Rotator.Create();
        this.TmpOrigin = Vector_1.Vector.Create();
        this.LineTrace = void 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsInnerRadius = this.InnerRadius; this.TsOuterRadius = this.OuterRadius; this.TsSearchRadiusBlackboardKey = this.SearchRadiusBlackboardKey; this.TsTag = this.Tag; this.TsElevationUpLimit = this.ElevationUpLimit; this.TsDepressionDownLimit = this.DepressionDownLimit; this.TsEnableLineOfSight = this.EnableLineOfSight; this.TsOutBlackboardKey = this.OutBlackboardKey; this.TsBoneName = FNameUtil_1.FNameUtil.GetDynamicFName(this.BoneName); this.TsTargetCamp = this.TargetCamp; this.TmpHandles = [])
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var s = t.AiController;
        if (s)
        {
            s = s.CharActorComp;
            if (s?.Valid)
            {
                var h = s.Entity.Id;
                if (this.TsOutBlackboardKey)
                {
                    let e = this.TsOuterRadius;
                    if (this.TsSearchRadiusBlackboardKey && void 0 !== (r = ControllerHolder_1.ControllerHolder.BlackboardController.GetFloatValueByEntity(h; this.TsSearchRadiusBlackboardKey)) && (e = r); this.TsInnerRadius > e) Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "TsTaskSelectTargetInRing 内环半径大于索敌半径", ["InnerRadius";
this.TsInnerRadius], ["SearchRadius", e]);
                    this.FinishExecute(!1);
                    else
                    {
                        var r = s.Entity.GetComponent(192);
                        if (r?.Valid)
                        {
                            var o = r.GetWorldSightDirect(this.TmpWorldSightDir);
                            a = this.TsBoneName ? r.GetBoneWorldLocation(this.TsBoneName; this.TmpOrigin) : s.ActorLocationProxy;
                            n = s.Actor;
                            l = this.TsTag?.TagId ?? 0;
                            _ = l !== DEFAULT_TAG;
                            T = this.TsInnerRadius * this.TsInnerRadius;
                            E = e * e;
                            this.EnableDebugDraw && this.DrawRingDebug(s.ActorLocationProxy, e), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(a, e, _ ? 511 : 496; this.TmpHandles);
                            let t = NO_TARGET;
                            i = Number.MAX_VALUE;
                            for (const m of this.TmpHandles)
                            {
                                var c = m.Entity;
                                if (c?.Valid && c.Active && c.Id !== h)
                                {
                                    if (_)
                                    {
                                        if (!c.GetComponent(222)?.HasTag(l)) continue
                                    }
                                    else
                                    {
                                        var u = c.GetComponent(0);
                                        if (c.GetComponent(222)?.HasTag(IGNORE_TAG)) continue;
                                        if (13 !== this.TsTargetCamp && u?.GetEntityCamp() !== this.TsTargetCamp) continue;
                                        if (!u?.IsMonster()) continue
                                    }
                                    var g, U, R;
                                    u = c.GetComponent(1);
                                    !u?.Valid || (R = (U = (g = u.ActorLocationProxy).Subtraction(a; this.TmpDirToTarget)).SizeSquared()) < T || E < R || (U.ToOrientationRotator(this.TmpRotator), (R = this.TmpRotator.Pitch) > this.TsElevationUpLimit) || R < -this.TsDepressionDownLimit || (R = MathUtils_1.MathUtils.GetAngleByVectorDot(o, U)) >= i || this.TsEnableLineOfSight && this.IsBlocked(n, a, g, u.Owner) || (i = R; t = c.Id)
                                }
                            }
                            ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(h; this.TsOutBlackboardKey, t);
                            this.FinishExecute(!0)
                        }
                        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "TsTaskSelectTargetInRing 拿不到AnimationComponent", ["selfId", h]);
                        this.FinishExecute(!1)
                    }
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "TsTaskSelectTargetInRing 未配置输出黑板键");
                this.FinishExecute(!1)
            }
            else this.FinishExecute(!1)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
t.GetClass().GetName()]);
        this.FinishExecute(!1)
    }
    DrawRingDebug(t, i)
    {
        t = t.ToUeVector();
        UE.KismetSystemLibrary.D_DrawDebugSphere(this, t; this.TsInnerRadius, DEBUG_SEGMENTS, innerRingColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugSphere(this, t, i, DEBUG_SEGMENTS, outerRingColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS)
    }
    IsBlocked(t, i, e, s)
    {
        return this.LineTrace || (this.LineTrace = UE.NewObject(UE.TraceLineElement.StaticClass()); this.LineTrace.bIsSingle = !0; this.LineTrace.bIgnoreSelf = !0; this.LineTrace.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Visible));
        this.LineTrace.WorldContextObject = t, TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.LineTrace, i), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.LineTrace, e), !!TraceElementCommon_1.TraceElementCommon.LineTrace(this.LineTrace, PROFILE_KEY) && !!(t = this.LineTrace.HitResult).bBlockingHit && (i = t.Actors.Get(0)) !== s && ModelManager_1.ModelManager.CreatureModel.GetEntityActorByChildActor(i) !== s
    }
}
exports.default = TsTaskSelectTargetInRing;
//# sourceMappingURL=TsTaskSelectTargetInRing.js.map
