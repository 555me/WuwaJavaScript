"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckPlayerEnterClientTriggerDir = void 0;
const UE = require("ue"),
    Macro_1 = require("../../../Core/Preprocessor/Macro"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ColorUtils_1 = require("../../Utils/ColorUtils"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    LevelGeneralModel_1 = require("../LevelGeneralModel"),
    DEBUG_DRAW_DURATION = 5,
    DEBUG_DRAW_THICKNESS = 2;
class LevelConditionCheckPlayerEnterClientTriggerDir extends LevelGeneralBase_1.LevelConditionBase {
    static CheckPitchAndYaw(e, r, t, l) {
        return ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(LevelGeneralModel_1
                .LEVLE_CONDITION_DEBUG_KEY), e.UnRotateVector(t, MathUtils_1.MathUtils.CommonTempVector), !(
                MathUtils_1.MathUtils.CommonTempVector.Size() < MathUtils_1.MathUtils.SmallNumber) && (
                MathUtils_1.MathUtils.CommonTempVector.ToOrientationRotator(MathUtils_1.MathUtils
                    .CommonTempRotator), Math.abs(MathUtils_1.MathUtils.CommonTempRotator.Pitch) < Rotator_1
                .Rotator.ClampAxis(l.VerticalAngle)) && Math.abs(MathUtils_1.MathUtils.CommonTempRotator.Yaw) <
            Rotator_1.Rotator.ClampAxis(l.HorizontalAngle)
    }
    CheckNew(e, r, t) {
        var l = e.DirConfigs;
        if (!l || !t) return !1;
        if (5 !== t.Type) return !1;
        var a = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t.TriggerEntityId ?? 0)
            ?.Entity?.CheckGetComponent(93)
            ?.GetRangeActor()
            ?.K2_GetActorQuaternion();
        if (!a) return !1;
        MathUtils_1.MathUtils.CommonTempQuat.FromUeQuat(a);
        a = e.TargetType;
        let i = void 0,
            o = void 0;
        if (a) switch (a) {
            case "Player":
                i = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity, o = 3;
                break;
            case "DrivingVehicle":
                var s = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity.CheckGetComponent(
                    246);
                if (!s || !s.VehicleEntity?.Valid) return !1;
                i = s.VehicleEntity, o = 251
        } else i = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(r, t)
            ?.Entity;
        if (!i?.Valid || !o) return !1;
        for (const _ of l) {
            let e = void 0;
            var n = i.CheckGetComponent(o)
                ?.ActorLocationProxy;
            switch (_.Type) {
                case "ForwardAngle":
                    e = i.CheckGetComponent(o)
                        ?.ActorForwardProxy;
                    break;
                case "VelocityDirAngle":
                    e = i.CheckGetComponent(o)
                        ?.ActorVelocityProxy
            }
            if (!e || !n) return !1;
            if (!LevelConditionCheckPlayerEnterClientTriggerDir.CheckPitchAndYaw(MathUtils_1.MathUtils
                    .CommonTempQuat, n, e, _.AngleRange)) return !1
        }
        return !0
    }
}
exports.LevelConditionCheckPlayerEnterClientTriggerDir = LevelConditionCheckPlayerEnterClientTriggerDir;
//# sourceMappingURL=LevelConditionCheckPlayerEnterClientTriggerDir.js.map
