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
DEBUG_DRAW = !1;
class CodeFunctionAnimalFoxGetInputForwardAngle extends CodeFunctionBase_1.CodeFunctionBase
{
    constructor()
    {
        super(...arguments);
        this.c8y = 0;
        this.OJy = 0;
        this.CtS = new UE.VectorDouble(0, 0, 0);
        this.ptS = new UE.VectorDouble(0, 0, 0);
        this.vtS = new UE.VectorDouble(0, 0, 0);
        this.ytS = new UE.VectorDouble(0, 0, 0)
    }
    Execute(t)
    {
        var i, _, s, E, e, h;
        o = this.SpecialSkill.GetOwnerEntity();
        a = o.GetComponent(3);
        return a ? a.MoveComp?.MoveController.IsMoving() ? this.DefaultFailureResult("处于非玩家控制的移动中") : (_ = a.InputDirectProxy; i = (h = o.GetComponent(70)) ? h.GetWorldMoveDirectionCache() : _; h = h ? a.IsAutonomousProxy ? !h.GetMoveVectorCache().IsNearlyZero() : !i.IsNearlyZero() : !_.IsNearlyZero(); o = o.GetComponent(124); h = h ? o?.CurrentSplineMoveParams?.OnlyForward ? _ : i : Vector_1.Vector.ZeroVectorProxy; o = Math.min(MAX_FRAME_TIME, Time_1.Time.DeltaTimeSeconds); _ = a.ActorForwardProxy; E = (s = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(_, i, Vector_1.Vector.UpVectorProxy)) / 180, i.IsNearlyZero() ? this.c8y = MathUtils_1.MathUtils.InterpTo(this.c8y, 0, o, INTERP_SPEED_DECREASE) : this.c8y = Math.abs(E) > Math.abs(this.c8y) ? E : MathUtils_1.MathUtils.InterpTo(this.c8y, E, o, INTERP_SPEED_DECREASE), Math.abs(this.c8y) < SMOOTHED_ANGLE_DEAD_ZONE && (this.c8y = 0), (e = a.MoveComp?.Speed ?? 0) < MIN_SPEED_FOR_TURN ? this.OJy = MathUtils_1.MathUtils.InterpConstantTo(this.OJy, 0, o, FRONT_ANGULAR_SPEED) : (h = h.IsNearlyZero() ? _ : h; h = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(_, h, Vector_1.Vector.UpVectorProxy) * FRONT_ANGLE_SCALE, Math.abs(h) <= Math.abs(this.OJy) ? this.OJy = MathUtils_1.MathUtils.InterpConstantTo(this.OJy, h, o, FRONT_ANGULAR_SPEED_DECREASE) : this.OJy = MathUtils_1.MathUtils.InterpConstantTo(this.OJy, h, o, FRONT_ANGULAR_SPEED)); h = MathUtils_1.MathUtils.Clamp(this.OJy / SATURATION_ANGLE_DEG, -.5, .5), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxInputAngle]", ["rawDeg", s.toFixed(2)], ["speed", e.toFixed(0)], ["turnDeg";
this.OJy.toFixed(1)], ["turnNorm", h.toFixed(3)]), DEBUG_DRAW && this.IJo(a.ActorLocationProxy, _, i), (o = this.GetCachedResult()).Values.FloatValues.Add(ANGLE_RESULT, h), o.Values.FloatValues.Add(INPUT_ANGLE_RESULT; this.c8y), o.Values.FloatValues.Add(RAW_ANGLE_RESULT, E), o) : this.DefaultFailureResult("CharacterActorComponent not found")
    }
    IJo(t, i, _)
    {
        var s = t.Z + 30;
        _ = (this.CtS.X = t.X; this.CtS.Y = t.Y; this.CtS.Z = s; this.ptS.X = t.X + 80 * i.X; this.ptS.Y = t.Y + 80 * i.Y; this.ptS.Z = s; this.vtS.X = t.X + 80 * _.X; this.vtS.Y = t.Y + 80 * _.Y; this.vtS.Z = s; this.OJy * Math.PI / 180);
        E = Math.cos(_);
        _ = Math.sin(_);
        this.ytS.X = t.X + 80 * (i.X * E - i.Y * _);
        this.ytS.Y = t.Y + 80 * (i.X * _ + i.Y * E);
        this.ytS.Z = s, UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.CtS; this.ptS, 20, ColorUtils_1.ColorUtils.LinearYellow), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.CtS; this.vtS, 20, ColorUtils_1.ColorUtils.LinearCyan), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.CtS; this.ytS, 20, ColorUtils_1.ColorUtils.LinearGreen), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.CtS, 8, 6, ColorUtils_1.ColorUtils.LinearWhite, 3)
    }
}(exports.CodeFunctionAnimalFoxGetInputForwardAngle = CodeFunctionAnimalFoxGetInputForwardAngle).FunctionName = "AnimalFox.GetInputForwardAngle";
//# sourceMappingURL=CodeFunctionAnimalFoxGetInputForwardAngle.js.map
