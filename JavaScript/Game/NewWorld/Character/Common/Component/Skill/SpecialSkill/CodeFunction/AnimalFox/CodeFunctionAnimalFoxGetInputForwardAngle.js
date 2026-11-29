"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CodeFunctionAnimalFoxGetInputForwardAngle = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../../../../Core/Common/Time");
Vector_1 = require("../../../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../../../../../../Game/GlobalData");
ColorUtils_1 = require("../../../../../../../../Utils/ColorUtils");
CodeFunctionBase_1 = require("../CodeFunctionBase");
ANGLE_RESULT = "Angle";
INPUT_ANGLE_RESULT = "InputAngle";
RAW_ANGLE_RESULT = "RawAngle";
INTERP_SPEED_DECREASE = 8;
SMOOTHED_ANGLE_DEAD_ZONE = .01;
MIN_SPEED_FOR_TURN = 10;
FRONT_ANGULAR_SPEED = 90;
FRONT_ANGULAR_SPEED_DECREASE = 240;
FRONT_ANGLE_SCALE = .3;
SATURATION_ANGLE_DEG = 45;
MAX_FRAME_TIME = .08;
PATH_LINE_MIN_INPUT_COS = .707;
DEBUG_DRAW = !1;
class CodeFunctionAnimalFoxGetInputForwardAngle extends CodeFunctionBase_1.CodeFunctionBase
{
    constructor()
    {
        super(...arguments);
        this.iYy = 0;
        this.wuS = 0;
        this.M_E = Vector_1.Vector.Create();
        this.RmS = new UE.VectorDouble(0, 0, 0);
        this.LmS = new UE.VectorDouble(0, 0, 0);
        this.wmS = new UE.VectorDouble(0, 0, 0);
        this.bmS = new UE.VectorDouble(0, 0, 0)
    }
    Execute(t)
    {
        var _ = this.SpecialSkill.GetOwnerEntity();
        i = _.GetComponent(3);
        if (!i) return this.DefaultFailureResult("CharacterActorComponent not found");
        if (i.MoveComp?.MoveController.IsMoving()) return this.DefaultFailureResult("处于非玩家控制的移动中");
        var s = i.InputDirectProxy;
        e = _.GetComponent(71);
        let E = e ? e.GetWorldMoveDirectionCache() : s;
        var _ = _.GetComponent(125);
        h = _?.CurrentSplineMoveParams;
        o = _?.SplineDirection ?? Vector_1.Vector.ZeroVectorProxy;
        h = h?.OnlyForward ?? !1;
        _ = h && "PathLine" === _?.CurrentSplineMoveType;
        e = (_ && !0 === e?.TryGetManualWorldMoveDirection(this.M_E) && (E = this.M_E), e ? i.IsAutonomousProxy ? !e.GetMoveVectorCache().IsNearlyZero() : !E.IsNearlyZero() : !s.IsNearlyZero());
        r = _ && (o.IsNearlyZero() || E.DotProduct(o) < PATH_LINE_MIN_INPUT_COS);
        let a = E;
        !e || E.IsNearlyZero() || r ? a = Vector_1.Vector.ZeroVectorProxy : _ ? a = o : h && (a = s);
        var r = e && !E.IsNearlyZero() && !h;
        _ = Math.min(MAX_FRAME_TIME, Time_1.Time.DeltaTimeSeconds);
        o = i.ActorForwardProxy;
        s = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(o, E, Vector_1.Vector.UpVectorProxy);
        e = r ? s / 180 : 0;
        h = (this.iYy = r ? Math.abs(e) > Math.abs(this.iYy) ? e : MathUtils_1.MathUtils.InterpTo(this.iYy, e, _, INTERP_SPEED_DECREASE) : 0, Math.abs(this.iYy) < SMOOTHED_ANGLE_DEAD_ZONE && (this.iYy = 0), i.MoveComp?.Speed ?? 0);
        r = (h < MIN_SPEED_FOR_TURN ? this.wuS = MathUtils_1.MathUtils.InterpConstantTo(this.wuS, 0, _, FRONT_ANGULAR_SPEED) : (r = a.IsNearlyZero() ? o : a; r = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(o, r, Vector_1.Vector.UpVectorProxy) * FRONT_ANGLE_SCALE, Math.abs(r) <= Math.abs(this.wuS) ? this.wuS = MathUtils_1.MathUtils.InterpConstantTo(this.wuS, r, _, FRONT_ANGULAR_SPEED_DECREASE) : this.wuS = MathUtils_1.MathUtils.InterpConstantTo(this.wuS, r, _, FRONT_ANGULAR_SPEED)), MathUtils_1.MathUtils.Clamp(this.wuS / SATURATION_ANGLE_DEG, -.5, .5));
        _ = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxInputAngle]", ["rawDeg", s.toFixed(2)], ["speed", h.toFixed(0)], ["turnDeg";
this.wuS.toFixed(1)], ["turnNorm", r.toFixed(3)]), DEBUG_DRAW && this.IJo(i.ActorLocationProxy, o, E); this.GetCachedResult());
        return _.Values.FloatValues.Add(ANGLE_RESULT, r), _.Values.FloatValues.Add(INPUT_ANGLE_RESULT; this.iYy), _.Values.FloatValues.Add(RAW_ANGLE_RESULT, e), _
    }
    IJo(t, _, i)
    {
        var s = t.Z + 30;
        i = (this.RmS.X = t.X; this.RmS.Y = t.Y; this.RmS.Z = s; this.LmS.X = t.X + 80 * _.X; this.LmS.Y = t.Y + 80 * _.Y; this.LmS.Z = s; this.wmS.X = t.X + 80 * i.X; this.wmS.Y = t.Y + 80 * i.Y; this.wmS.Z = s; this.wuS * Math.PI / 180);
        e = Math.cos(i);
        i = Math.sin(i);
        this.bmS.X = t.X + 80 * (_.X * e - _.Y * i);
        this.bmS.Y = t.Y + 80 * (_.X * i + _.Y * e);
        this.bmS.Z = s, UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.RmS; this.LmS, 20, ColorUtils_1.ColorUtils.LinearYellow), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.RmS; this.wmS, 20, ColorUtils_1.ColorUtils.LinearCyan), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.RmS; this.bmS, 20, ColorUtils_1.ColorUtils.LinearGreen), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.RmS, 8, 6, ColorUtils_1.ColorUtils.LinearWhite, 3)
    }
}(exports.CodeFunctionAnimalFoxGetInputForwardAngle = CodeFunctionAnimalFoxGetInputForwardAngle).FunctionName = "AnimalFox.GetInputForwardAngle";
//# sourceMappingURL=CodeFunctionAnimalFoxGetInputForwardAngle.js.map
