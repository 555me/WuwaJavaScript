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
        this.Tag = void 0;
        this.ElevationUpLimit = 90;
        this.DepressionDownLimit = 90;
        this.EnableLineOfSight = !1;
        this.BoneName = "";
        this.OutBlackboardKey = "";
        this.EnableDebugDraw = !1;
        this.IsInitTsVariables = !1;
        this.TsInnerRadius = 0;
        this.TsOuterRadius = 0;
        this.TsTag = void 0;
        this.TsElevationUpLimit = 0;
        this.TsDepressionDownLimit = 0;
        this.TsEnableLineOfSight = !1;
        this.TsOutBlackboardKey = "";
        this.TsBoneName = void 0;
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
        this.TsTag = void 0;
        this.TsElevationUpLimit = 0;
        this.TsDepressionDownLimit = 0;
        this.TsEnableLineOfSight = !1;
        this.TsOutBlackboardKey = "";
        this.TsBoneName = void 0;
        this.TmpHandles = [];
        this.TmpWorldSightDir = Vector_1.Vector.Create();
        this.TmpDirToTarget = Vector_1.Vector.Create();
        this.TmpRotator = Rotator_1.Rotator.Create();
        this.TmpOrigin = Vector_1.Vector.Create();
        this.LineTrace = void 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsInnerRadius = this.InnerRadius; this.TsOuterRadius = this.OuterRadius; this.TsTag = this.Tag; this.TsElevationUpLimit = this.ElevationUpLimit; this.TsDepressionDownLimit = this.DepressionDownLimit; this.TsEnableLineOfSight = this.EnableLineOfSight; this.TsOutBlackboardKey = this.OutBlackboardKey; this.TsBoneName = FNameUtil_1.FNameUtil.GetDynamicFName(this.BoneName); this.TmpHandles = [])
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var e = t.AiController;
        if (e)
        {
            e = e.CharActorComp;
            if (e?.Valid)
            {
                var s = e.Entity.Id;
                if (this.TsOutBlackboardKey)
                    if (this.TsInnerRadius > this.TsOuterRadius) Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "TsTaskSelectTargetInRing 内环半径大于外环半径", ["InnerRadius";
this.TsInnerRadius], ["OuterRadius";
this.TsOuterRadius]);
                this.FinishExecute(!1);
                else
                {
                    var r = e.Entity.GetComponent(192);
                    if (r?.Valid)
                    {
                        var h = r.GetWorldSightDirect(this.TmpWorldSightDir);
                        o = this.TsBoneName ? r.GetBoneWorldLocation(this.TsBoneName; this.TmpOrigin) : e.ActorLocationProxy;
                        a = e.Actor;
                        n = this.TsTag?.TagId ?? 0;
                        _ = n !== DEFAULT_TAG;
                        l = this.TsInnerRadius * this.TsInnerRadius;
                        T = this.TsOuterRadius * this.TsOuterRadius;
                        this.EnableDebugDraw && this.DrawRingDebug(e.ActorLocationProxy), ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(o; this.TsOuterRadius, _ ? 511 : 496; this.TmpHandles);
                        let t = NO_TARGET;
                        i = Number.MAX_VALUE;
                        for (const R of this.TmpHandles)
                        {
                            var E = R.Entity;
                            if (E?.Valid && E.Active && E.Id !== s)
                            {
                                if (_)
                                {
                                    if (!E.GetComponent(222)?.HasTag(n)) continue
                                }
                                else
                                {
                                    var g = E.GetComponent(0);
                                    if (E.GetComponent(222)?.HasTag(IGNORE_TAG) || !g?.IsMonster()) continue
                                }
                                var u, c, U;
                                g = E.GetComponent(1);
                                !g?.Valid || (U = (c = (u = g.ActorLocationProxy).Subtraction(o; this.TmpDirToTarget)).SizeSquared()) < l || T < U || (c.ToOrientationRotator(this.TmpRotator), (U = this.TmpRotator.Pitch) > this.TsElevationUpLimit) || U < -this.TsDepressionDownLimit || (U = MathUtils_1.MathUtils.GetAngleByVectorDot(h, c)) >= i || this.TsEnableLineOfSight && this.IsBlocked(a, o, u, g.Owner) || (i = U; t = E.Id)
                            }
                        }
                        ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(s; this.TsOutBlackboardKey, t);
                        this.FinishExecute(!0)
                    }
                    else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "TsTaskSelectTargetInRing 拿不到AnimationComponent", ["selfId", s]);
                    this.FinishExecute(!1)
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
    DrawRingDebug(t)
    {
        t = t.ToUeVector();
        UE.KismetSystemLibrary.D_DrawDebugSphere(this, t; this.TsInnerRadius, DEBUG_SEGMENTS, innerRingColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugSphere(this, t; this.TsOuterRadius, DEBUG_SEGMENTS, outerRingColor, DEBUG_DRAW_DURATION, DEBUG_LINE_THICKNESS)
    }
    IsBlocked(t, i, e, s)
    {
        return this.LineTrace || (this.LineTrace = UE.NewObject(UE.TraceLineElement.StaticClass()); this.LineTrace.bIsSingle = !0; this.LineTrace.bIgnoreSelf = !0; this.LineTrace.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Visible));
        this.LineTrace.WorldContextObject = t, TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.LineTrace, i), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.LineTrace, e), !!TraceElementCommon_1.TraceElementCommon.LineTrace(this.LineTrace, PROFILE_KEY) && !!(t = this.LineTrace.HitResult).bBlockingHit && (i = t.Actors.Get(0)) !== s && ModelManager_1.ModelManager.CreatureModel.GetEntityActorByChildActor(i) !== s
    }
}
exports.default = TsTaskSelectTargetInRing;
//# sourceMappingURL=TsTaskSelectTargetInRing.js.map
