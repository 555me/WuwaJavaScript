"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    CameraUtility_1 = require("../Camera/CameraUtility"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    CharacterUtils_1 = require("../NewWorld/Character/CharacterUtils"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle"),
    MODIFY_TIME_LENGTH = 100;
class TsAnimNotifyStateCameraModify extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.Tag = void 0, this.淡入时间 = -0, this.淡出时间 = -0, this.淡入曲线 = void 0, this.淡出曲线 =
            void 0, this.打断淡出时间 = -0, this.相机修改配置 = void 0, this.生效客户端类型 = 0, this.CameraAttachSocket =
            "CameraPosition", this.条件 = void 0, this.打断后继续 = !1, this.ModifyInstance = 0, this
            .IsStopByCharacterType = !1
    }
    Constructor() {
        this.ModifyInstance = 0, this.IsStopByCharacterType = !1
    }
    K2_NotifyBegin(e, t, i) {
        var r = e.GetOwner();
        return (r instanceof TsBaseCharacter_1.default || r instanceof TsBaseVehicle_1.default) && !!
            ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent?.Valid &&
            !!(r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(r.EntityId))
            ?.Valid && (this.IsStopByCharacterType = !CharacterUtils_1.CharacterUtils
                .CanCharacterMonsterOrSummonedDisplayEffect(r), !this.IsStopByCharacterType) && this
            .CheckAndPlayCameraModify(e, t, r)
    }
    K2_NotifyTick(e, t, i) {
        var r, s;
        return !this.打断后继续 || ((r = e.GetOwner()) instanceof TsBaseCharacter_1.default ||
                r instanceof TsBaseVehicle_1.default) && !!(s = ControllerHolder_1.ControllerHolder
                .CameraController.MainModel.FightCamera.LogicComponent)
            ?.Valid && (!!s.HasCameraModify() || !!(s = ModelManager_1.ModelManager.CreatureModel.GetEntityById(
                    r.EntityId))
                ?.Valid && !this.IsStopByCharacterType && this.CheckAndPlayCameraModify(e, t, s))
    }
    K2_NotifyEnd(e, t) {
        var e = e.GetOwner();
        return (e instanceof TsBaseCharacter_1.default || e instanceof TsBaseVehicle_1.default) && !!(e =
                ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent)
            ?.Valid && (e.StopCameraModify(t, this.ModifyInstance), !0)
    }
    GetNotifyName() {
        return "ModifyANS镜头"
    }
    CheckAndPlayCameraModify(t, i, e) {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default || t instanceof TsBaseVehicle_1.default)) return !1;
        var r = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent;
        if (!r?.Valid) return !1;
        if (CameraUtility_1.CameraUtility.CheckApplyCameraModifyCondition(e, this.相机修改配置, this.生效客户端类型, this
            .条件)) {
            let e = void 0;
            0 !== this.生效客户端类型 && 1 !== this.生效客户端类型 && 6 !== this.生效客户端类型 && 13 !== this.生效客户端类型 && 9 !== this
                .生效客户端类型 && 10 !== this.生效客户端类型 && (e = t, 7 !== this.生效客户端类型) && 8 !== this.生效客户端类型 && 11 !==
                this.生效客户端类型 && 12 !== this.生效客户端类型 && (this.相机修改配置.IsLockInput = !0, this.相机修改配置
                    .OverrideCameraInput = !0), this.ModifyInstance = r.ApplyCameraModify(this.Tag,
                    MODIFY_TIME_LENGTH, this.淡入时间, this.淡出时间, this.相机修改配置, i, this.打断淡出时间, this.淡入曲线, this.淡出曲线,
                    e, this.CameraAttachSocket, t)
        }
        return !0
    }
}
exports.default = TsAnimNotifyStateCameraModify;
//# sourceMappingURL=TsAnimNotifyStateCameraModify.js.map
