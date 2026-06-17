"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckSceneItemDirection = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGamePlayUtils_1 = require("../LevelGamePlayUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckSceneItemDirection extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, t, o) {
        var i, r, a, n = e.Target;
        let l = void 0;
        switch (n.Type) {
            case "Self":
                l = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(t, o);
                break;
            case "Target":
                l = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(n.EntityId);
                break;
            case "Triggered": {
                let e = void 0;
                5 === o?.Type ? e = o.OtherEntityId : 11 === o?.Type && (e = o.GetContextByType(5)
                    ?.OtherEntityId), e && (l = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(e));
                break
            }
        }
        return l?.Valid ? (a = l.Entity?.GetComponent(218))
            ?.Valid ? (i = e.RotatePoint ? a.GetReferenceActor(e.RotatePoint) : a.GetInteractionMainActor())
            ?.IsValid() ? (r = e.Direction, MathUtils_1.MathUtils.CommonTempRotator.Set(r.Y ?? 0, r.Z ?? 0, r
                    .X ?? 0), r = a.Owner.D_GetTransform()
                .TransformRotation(MathUtils_1.MathUtils.CommonTempRotator.Quaternion()
                    .ToUeQuat()), a = i.K2_GetActorQuaternion()
                .AngularDistance(r) * MathUtils_1.MathUtils.RadToDeg, Math.abs(a) <= e.AngleInterval) : (Log_1
                .Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 39,
                    "[LevelConditionCheckSceneItemDirection] 获取指定实体的指定旋转点Actor失败", ["Target", n], [
                        "RotatePoint", e.RotatePoint
                    ]), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 39,
                    "[LevelConditionCheckSceneItemDirection] 获取指定实体的SceneItemActorComponent失败", ["Target", n]),
                !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 39,
                "[LevelConditionCheckSceneItemDirection] 获取指定实体失败", ["Target", n]), !1)
    }
}
exports.LevelConditionCheckSceneItemDirection = LevelConditionCheckSceneItemDirection;
//# sourceMappingURL=LevelConditionCheckSceneItemDirection.js.map
