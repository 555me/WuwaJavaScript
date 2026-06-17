"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventPlayerLoockAt = void 0;
const Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    CameraBlueprintFunctionLibrary_1 = require("../../Camera/CameraBlueprintFunctionLibrary"),
    Global_1 = require("../../Global"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    tmpVector = Vector_1.Vector.Create(),
    tmpQuat = Quat_1.Quat.Create(),
    tmpRotator = Rotator_1.Rotator.Create();
class LevelEventPlayerLoockAt extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(t, e) {
        var r, a, o, l;
        t && (a = t.Pos.X, o = t.Pos.Y, l = t.Pos.Z, r = t.CameraMove, a = Vector_1.Vector.Create(a ?? 0, o ??
            0, l ?? 0), o = Global_1.Global.BaseCharacter) && (l = o.CharacterActorComponent, a.Subtraction(
            l.ActorLocationProxy, tmpVector), MathUtils_1.MathUtils.LookRotationUpFirst(tmpVector, l
            .ActorUpProxy, tmpQuat), tmpQuat.IsNearZero() || (tmpQuat.Rotator(tmpRotator), t
            .PlayAnimation || l.SetActorRotation(tmpRotator.ToUeRotator(), "LevelEventPlayerLoockAt", !
                1), l.SetInputRotator(tmpRotator), r && CameraBlueprintFunctionLibrary_1.default
            .SetCameraRotation(tmpRotator.ToUeRotator())))
    }
    ExecuteInGm(t, e) {
        this.FinishExecute(!0)
    }
}
exports.LevelEventPlayerLoockAt = LevelEventPlayerLoockAt;
//# sourceMappingURL=LevelEventPlayerLoockAt.js.map
