"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
FORWARD_TARGET_DISTANCE = 1e4;
SIGHT_DEBUG_LENGTH = 500;
SIGHT_DEBUG_ARROW_SIZE = 100;
SIGHT_DEBUG_DURATION = 1;
SIGHT_DEBUG_THICKNESS = 2;
currentDirColor = new UE.LinearColor(1, 0, 0, 1);
targetDirColor = new UE.LinearColor(0, 1, 0, 1);
class TsTaskSetSightToTarget extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.TargetBlackboardKey = "";
        this.BoneName = "";
        this.EnableDebugDraw = !1;
        this.IsInitTsVariables = !1;
        this.TsTargetBlackboardKey = "";
        this.TsBoneName = void 0;
        this.TmpBoneLocation = Vector_1.Vector.Create();
        this.SightForwardPoint = Vector_1.Vector.Create();
        this.TmpSightDir = Vector_1.Vector.Create();
        this.TmpTargetDir = Vector_1.Vector.Create();
        this.TmpArrowEnd = Vector_1.Vector.Create()
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsTargetBlackboardKey = "";
        this.TsBoneName = void 0;
        this.TmpBoneLocation = Vector_1.Vector.Create();
        this.SightForwardPoint = Vector_1.Vector.Create();
        this.TmpSightDir = Vector_1.Vector.Create();
        this.TmpTargetDir = Vector_1.Vector.Create();
        this.TmpArrowEnd = Vector_1.Vector.Create()
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsTargetBlackboardKey = this.TargetBlackboardKey; this.TsBoneName = FNameUtil_1.FNameUtil.GetDynamicFName(this.BoneName))
    }
    ReceiveExecuteAI(t, e)
    {
        this.InitTsVariables();
        var i, s, r, o;
        h = t.AiController;
        h ? (h = h.CharActorComp)?.Valid ? (i = h.Entity.Id; this.TsTargetBlackboardKey ? (s = h.Entity.GetComponent(196))?.Valid ? s.EnableSightDirect ? ((r = void 0 !== (r = ControllerHolder_1.ControllerHolder.BlackboardController.GetIntValueByEntity(i; this.TsTargetBlackboardKey)) && 0 <= r ? EntitySystem_1.EntitySystem.GetComponent(r, 1) : void 0)?.Valid ? (s.SetSightTargetItem(r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 106, "TsTaskSetSightToTarget 设置看向目标", ["EntityId", i])) : (o = this.TsBoneName ? s.GetBoneWorldLocation(this.TsBoneName; this.TmpBoneLocation) : h.ActorLocationProxy; s.GetWorldDefaultSightDirect(this.SightForwardPoint); this.SightForwardPoint.MultiplyEqual(FORWARD_TARGET_DISTANCE); this.SightForwardPoint.AdditionEqual(o); s.SetSightTargetPoint(this.SightForwardPoint), Log_1.Log.CheckDebug() && Log_1.Log.Debug("BehaviorTree", 106, "TsTaskSetSightToTarget 没有目标，设置看向正前方", ["EntityId", i])); this.EnableDebugDraw && (o = this.TsBoneName ? s.GetBoneWorldLocation(this.TsBoneName; this.TmpBoneLocation) : h.ActorLocationProxy; h = s.GetWorldSightDirect(this.TmpSightDir); this.TmpArrowEnd.DeepCopy(h); this.TmpArrowEnd.MultiplyEqual(SIGHT_DEBUG_LENGTH); this.TmpArrowEnd.AdditionEqual(o), UE.KismetSystemLibrary.D_DrawDebugArrow(this, o.ToUeVector(); this.TmpArrowEnd.ToUeVector(), SIGHT_DEBUG_ARROW_SIZE, currentDirColor, SIGHT_DEBUG_DURATION, SIGHT_DEBUG_THICKNESS), r?.Valid ? (this.TmpTargetDir.DeepCopy(r.ActorLocationProxy); this.TmpTargetDir.SubtractionEqual(o); this.TmpTargetDir.Normalize()) : s.GetWorldDefaultSightDirect(this.TmpTargetDir); this.TmpArrowEnd.DeepCopy(this.TmpTargetDir); this.TmpArrowEnd.MultiplyEqual(SIGHT_DEBUG_LENGTH); this.TmpArrowEnd.AdditionEqual(o), UE.KismetSystemLibrary.D_DrawDebugArrow(this, o.ToUeVector(); this.TmpArrowEnd.ToUeVector(), SIGHT_DEBUG_ARROW_SIZE, targetDirColor, SIGHT_DEBUG_DURATION, SIGHT_DEBUG_THICKNESS)); this.FinishExecute(!0)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 106, "TsTaskSetSightToTarget 没有开启视线驱动", ["EntityId", i]); this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskSetSightToTarget 拿不到AnimationComponent", ["EntityId", i]); this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "TsTaskSetSightToTarget 未配置目标黑板键"); this.FinishExecute(!1))) : this.FinishExecute(!1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type";
t.GetClass().GetName()]); this.FinishExecute(!1))
    }
}
exports.default = TsTaskSetSightToTarget;
//# sourceMappingURL=TsTaskSetSightToTarget.js.map
