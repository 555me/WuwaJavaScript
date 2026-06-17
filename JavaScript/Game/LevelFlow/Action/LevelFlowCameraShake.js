"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowCameraShake = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase"),
    MAX_SHAKE_DURATION = CommonDefine_1.SECOND_PER_MINUTE;
class LevelFlowCameraShake extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.xgf = void 0
    }
    Init(e) {
        return this.xgf = e, this
    }
    OnExecute() {
        var e = this.xgf;
        if (e) {
            const a = e.CameraShakeConfig;
            ResourceSystem_1.ResourceSystem.LoadAsync(e.CameraShakeBp + "_C", UE.Class, r => {
                if (r?.IsValid()) {
                    var o = (0, puerts_1.$ref)(void 0);
                    if (UE.KuroStaticLibrary.GetCameraShakeInfo(r, o)) {
                        o = (0, puerts_1.$unref)(o);
                        if (1 === o.Duration.Type || o.Duration.Duration > MAX_SHAKE_DURATION) Log_1.Log
                            .CheckError() && Log_1.Log.Error("LevelEvent", 39, "振荡类型为无限或时长过长，取消振荡", [
                                "时长类型", o.Duration.Type
                            ], ["时长", o.Duration.Duration], ["限制最大时长", MAX_SHAKE_DURATION]);
                        else if ("Constant" === a.Type) ControllerHolder_1.ControllerHolder
                            .CameraController.PlayCameraShake(r, ControllerHolder_1.ControllerHolder
                                .CameraController.MainModel.ShakeModify);
                        else if ("LinearOverRange" === a.Type) {
                            var l, o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(a
                                .CenterEntityId);
                            let e = void 0;
                            o?.Valid ? (l = ControllerHolder_1.ControllerHolder.CharacterController
                                    .GetActorComponent(o), e = l ? l.ActorLocation : o.Entity
                                    .GetComponent(0)
                                    ?.GetLocation()) : (l = ModelManager_1.ModelManager.CreatureModel
                                    .GetCompleteEntityData(a.CenterEntityId)
                                    ?.Transform?.Pos) && (MathUtils_1.MathUtils.CommonTempVector
                                    .FromConfigVector(l), e = MathUtils_1.MathUtils.CommonTempVector
                                    .ToUeVector()), e ? ControllerHolder_1.ControllerHolder
                                .CameraController.PlayWorldCameraShake(r, e, a.MinRange, a.MaxRange, 0,
                                    !1) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                                    "[TriggerCameraShake] 找不到对应的实体坐标", ["EntityConfigId", a
                                        .CenterEntityId
                                    ])
                        }
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 39,
                        "[TriggerCameraShake] 振荡时长检测失败，取消振荡", ["CameraShakeClass", r])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                    "[TriggerCameraShake] 相机振荡类加载失败", ["CameraShakeClass", r])
            }), this.FinishExecute(!0)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "[TriggerCameraShake] 参数为空"), this
            .FinishExecute(!1)
    }
}
exports.LevelFlowCameraShake = LevelFlowCameraShake;
//# sourceMappingURL=LevelFlowCameraShake.js.map
