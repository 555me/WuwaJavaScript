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
        this.c8y = 0;
        this.OJy = 0;
        this.IwM = Vector_1.Vector.Create();
        this.CtS = new UE.VectorDouble(0, 0, 0);
        this.ptS = new UE.VectorDouble(0, 0, 0);
        this.vtS = new UE.VectorDouble(0, 0, 0);
        this.ytS = new UE.VectorDouble(0, 0, 0)
    }
    Execute(t)
    {
        var _ = this.SpecialSkill.GetOwnerEntity();
        i = _.GetComponent(3);
        if (!i) return this.DefaultFailureResult("CharacterActorComponent not found");
        if (i.MoveComp?.MoveController.IsMoving()) return this.DefaultFailureResult("处于非玩家控制的移动中");
        var s = i.InputDirectProxy;
        e = _.GetComponent(70);
        let E = e ? e.GetWorldMoveDirectionCache() : s;
        var _ = _.GetComponent(124);
        h = _?.CurrentSplineMoveParams;
        o = _?.SplineDirection ?? Vector_1.Vector.ZeroVectorProxy;
        h = h?.OnlyForward ?? !1;
        _ = h && "PathLine" === _?.CurrentSplineMoveType;
        e = (_ && !0 === e?.TryGetManualWorldMoveDirection(this.IwM) && (E = this.IwM), e ? i.IsAutonomousProxy ? !e.GetMoveVectorCache().IsNearlyZero() : !E.IsNearlyZero() : !s.IsNearlyZero());
        r = _ && (o.IsNearlyZero() || E.DotProduct(o) < PATH_LINE_MIN_INPUT_COS);
        let a = E;
        !e || E.IsNearlyZero() || r ? a = Vector_1.Vector.ZeroVectorProxy : _ ? a = o : h && (a = s);
        var r = e && !E.IsNearlyZero() && !h;
        _ = Math.min(MAX_FRAME_TIME, Time_1.Time.DeltaTimeSeconds);
        o = i.ActorForwardProxy;
        s = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(o, E, Vector_1.Vector.UpVectorProxy);
        e = r ? s / 180 : 0;
        h = (this.c8y = r ? Math.abs(e) > Math.abs(this.c8y) ? e : MathUtils_1.MathUtils.InterpTo(this.c8y, e, _, INTERP_SPEED_DECREASE) : 0, Math.abs(this.c8y) < SMOOTHED_ANGLE_DEAD_ZONE && (this.c8y = 0), i.MoveComp?.Speed ?? 0);
        r = (h < MIN_SPEED_FOR_TURN ? this.OJy = MathUtils_1.MathUtils.InterpConstantTo(this.OJy, 0, _, FRONT_ANGULAR_SPEED) : (r = a.IsNearlyZero() ? o : a; r = MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(o, r, Vector_1.Vector.UpVectorProxy) * FRONT_ANGLE_SCALE, Math.abs(r) <= Math.abs(this.OJy) ? this.OJy = MathUtils_1.MathUtils.InterpConstantTo(this.OJy, r, _, FRONT_ANGULAR_SPEED_DECREASE) : this.OJy = MathUtils_1.MathUtils.InterpConstantTo(this.OJy, r, _, FRONT_ANGULAR_SPEED)), MathUtils_1.MathUtils.Clamp(this.OJy / SATURATION_ANGLE_DEG, -.5, .5));
        _ = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxInputAngle]", ["rawDeg", s.toFixed(2)], ["speed", h.toFixed(0)], ["turnDeg";
this.OJy.toFixed(1)], ["turnNorm", r.toFixed(3)]), DEBUG_DRAW && this.IJo(i.ActorLocationProxy, o, E); this.GetCachedResult());
        return _.Values.FloatValues.Add(ANGLE_RESULT, r), _.Values.FloatValues.Add(INPUT_ANGLE_RESULT; this.c8y), _.Values.FloatValues.Add(RAW_ANGLE_RESULT, e), _
    }
    IJo(t, _, i)
    {
        var s = t.Z + 30;
        i = (this.CtS.X = t.X; this.CtS.Y = t.Y; this.CtS.Z = s; this.ptS.X = t.X + 80 * _.X; this.ptS.Y = t.Y + 80 * _.Y; this.ptS.Z = s; this.vtS.X = t.X + 80 * i.X; this.vtS.Y = t.Y + 80 * i.Y; this.vtS.Z = s; this.OJy * Math.PI / 180);
        e = Math.cos(i);
        i = Math.sin(i);
        this.ytS.X = t.X + 80 * (_.X * e - _.Y * i);
        this.ytS.Y = t.Y + 80 * (_.X * i + _.Y * e);
        this.ytS.Z = s, UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.CtS; this.ptS, 20, ColorUtils_1.ColorUtils.LinearYellow), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.CtS; this.vtS, 20, ColorUtils_1.ColorUtils.LinearCyan), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World; this.CtS; this.ytS, 20, ColorUtils_1.ColorUtils.LinearGreen), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.CtS, 8, 6, ColorUtils_1.ColorUtils.LinearWhite, 3)
    }
}(exports.CodeFunctionAnimalFoxGetInputForwardAngle = CodeFunctionAnimalFoxGetInputForwardAngle).FunctionName = "AnimalFox.GetInputForwardAngle";
//# sourceMappingURL=CodeFunctionAnimalFoxGetInputForwardAngle.js.map
