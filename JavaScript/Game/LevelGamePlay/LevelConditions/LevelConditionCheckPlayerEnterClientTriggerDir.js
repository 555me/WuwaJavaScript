"use strict";
var __decorate = this && this.__decorate || function (e, t, r, a)
{
    var l;
    i = arguments.length;
    o = i < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, r) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, r, a);
    else
        for (var _ = e.length - 1; 0 <= _; _--)(l = e[_]) && (o = (i < 3 ? l(o) : 3 < i ? l(t, r, o) : l(t, r)) || o);
    return 3 < i && o && Object.defineProperty(t, r, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckPlayerEnterClientTriggerDir = void 0;
const UE = require("ue");
Macro_1 = require("../../../Core/Preprocessor/Macro");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
ColorUtils_1 = require("../../Utils/ColorUtils");
LevelGamePlayUtils_1 = require("../LevelGamePlayUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
LevelGeneralModel_1 = require("../LevelGeneralModel");
DEBUG_DRAW_DURATION = 5;
DEBUG_DRAW_THICKNESS = 2;
class LevelConditionCheckPlayerEnterClientTriggerDir extends LevelGeneralBase_1.LevelConditionBase
{
    static DebugDrawPitchAndYaw(e, t, r, a)
    {
        r.Multiply(500, MathUtils_1.MathUtils.CommonTempVector), t.Addition(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempVector), UE.KismetSystemLibrary.D_DrawDebugArrow(GlobalData_1.GlobalData.World, t.ToUeVector(), MathUtils_1.MathUtils.CommonTempVector.ToUeVector(), 100, ColorUtils_1.ColorUtils.LinearRed, DEBUG_DRAW_DURATION, DEBUG_DRAW_THICKNESS);
        var r = Rotator_1.Rotator.ClampAxis(a.HorizontalAngle) * MathUtils_1.MathUtils.DegToRad;
        l = Rotator_1.Rotator.ClampAxis(a.VerticalAngle) * MathUtils_1.MathUtils.DegToRad;
        e = (e.GetForwardVector(MathUtils_1.MathUtils.CommonTempVector), UE.KismetSystemLibrary.D_DrawDebugCone(GlobalData_1.GlobalData.World, t.ToUeVector(), MathUtils_1.MathUtils.CommonTempVector.ToUeVector(), 500, r, l, 25, ColorUtils_1.ColorUtils.LinearGreen, DEBUG_DRAW_DURATION, DEBUG_DRAW_THICKNESS), "当前Pitch: " + MathUtils_1.MathUtils.CommonTempRotator.Pitch.toFixed(2));
        r = "当前Yaw: " + MathUtils_1.MathUtils.CommonTempRotator.Yaw.toFixed(2);
        l = `允许范围 -Pitch: ${Rotator_1.Rotator.ClampAxis(a.VerticalAngle).toFixed(2)}, Pitch: ${Rotator_1.Rotator.ClampAxis(a.VerticalAngle).toFixed(2)}, -Yaw: ${Rotator_1.Rotator.ClampAxis(a.HorizontalAngle).toFixed(2)}, Yaw: ` + Rotator_1.Rotator.ClampAxis(a.HorizontalAngle).toFixed(2);
        t.Addition(Vector_1.Vector.Create(0, 0, 500), MathUtils_1.MathUtils.CommonTempVector), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.CommonTempVector.ToUeVector(), e, void 0, ColorUtils_1.ColorUtils.LinearYellow, DEBUG_DRAW_DURATION), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.CommonTempVector.ToUeVector(), r, void 0, ColorUtils_1.ColorUtils.LinearYellow, DEBUG_DRAW_DURATION), t.Addition(Vector_1.Vector.Create(0, 0, 400), MathUtils_1.MathUtils.CommonTempVector), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.CommonTempVector.ToUeVector(), l, void 0, ColorUtils_1.ColorUtils.LinearYellow, DEBUG_DRAW_DURATION)
    }
    static CheckPitchAndYaw(e, t, r, a)
    {
        return ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(LevelGeneralModel_1.LEVLE_CONDITION_DEBUG_KEY) && LevelConditionCheckPlayerEnterClientTriggerDir.DebugDrawPitchAndYaw(e, t, r, a), e.UnRotateVector(r, MathUtils_1.MathUtils.CommonTempVector), !(MathUtils_1.MathUtils.CommonTempVector.Size() < MathUtils_1.MathUtils.SmallNumber) && (MathUtils_1.MathUtils.CommonTempVector.ToOrientationRotator(MathUtils_1.MathUtils.CommonTempRotator), Math.abs(MathUtils_1.MathUtils.CommonTempRotator.Pitch) < Rotator_1.Rotator.ClampAxis(a.VerticalAngle)) && Math.abs(MathUtils_1.MathUtils.CommonTempRotator.Yaw) < Rotator_1.Rotator.ClampAxis(a.HorizontalAngle)
    }
    CheckNew(e, t, r)
    {
        var a = e.DirConfigs;
        if (!a || !r) return !1;
        if (5 !== r.Type) return !1;
        var l = ModelManager_1.ModelManager.CreatureModel.GetEntityById(r.TriggerEntityId ?? 0)?.Entity?.CheckGetComponent(95)?.GetRangeActor()?.K2_GetActorQuaternion();
        if (!l) return !1;
        MathUtils_1.MathUtils.CommonTempQuat.FromUeQuat(l);
        l = e.TargetType;
        let i = void 0;
        o = void 0;
        if (l) switch (l)
        {
            case "Player":
                i = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity;
                o = 3;
                break;
            case "DrivingVehicle":
                var _ = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity.CheckGetComponent(254);
                if (!_ || !_.VehicleEntity?.Valid) return !1;
                i = _.VehicleEntity;
                o = 259
        }
        else i = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(t, r)?.Entity;
        if (!i?.Valid || !o) return !1;
        for (const U of a)
        {
            let e = void 0;
            var s = i.CheckGetComponent(o)?.ActorLocationProxy;
            switch (U.Type)
            {
                case "ForwardAngle":
                    e = i.CheckGetComponent(o)?.ActorForwardProxy;
                    break;
                case "VelocityDirAngle":
                    e = i.CheckGetComponent(o)?.ActorVelocityProxy
            }
            if (!e || !s) return !1;
            if (!LevelConditionCheckPlayerEnterClientTriggerDir.CheckPitchAndYaw(MathUtils_1.MathUtils.CommonTempQuat, s, e, U.AngleRange)) return !1
        }
        return !0
    }
}
__decorate([Macro_1.MethodPruner], LevelConditionCheckPlayerEnterClientTriggerDir, "DebugDrawPitchAndYaw", null);
exports.LevelConditionCheckPlayerEnterClientTriggerDir = LevelConditionCheckPlayerEnterClientTriggerDir;
//# sourceMappingURL=LevelConditionCheckPlayerEnterClientTriggerDir.js.map
