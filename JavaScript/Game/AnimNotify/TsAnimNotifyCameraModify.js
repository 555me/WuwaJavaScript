"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    CameraUtility_1 = require("../Camera/CameraUtility"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    CharacterUtils_1 = require("../NewWorld/Character/CharacterUtils"),
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyCameraModify extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.Tag = void 0, this.持续时间 = -0, this.淡入时间 = -0, this.淡出时间 = -0, this.淡入曲线 =
            void 0, this.淡出曲线 = void 0, this.打断淡出时间 = -0, this.相机修改配置 = void 0, this.生效客户端类型 = 0, this
            .CameraAttachSocket = "CameraPosition", this.条件 = void 0
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(i, e) {
        i = i.GetOwner();
        if (!(i instanceof TsBaseCharacter_1.default || i instanceof TsBaseVehicle_1.default)) return !1;
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(i.EntityId);
        if (!t?.Valid) return !1;
        if (!CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(t)) return !1;
        var r = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent;
        if (!r?.Valid) return !1;
        let s = void 0;
        if (e instanceof UE.AnimMontage && (s = e), CameraUtility_1.CameraUtility
            .CheckApplyCameraModifyCondition(t, this.相机修改配置, this.生效客户端类型, this.条件)) {
            let e = void 0;
            0 !== this.生效客户端类型 && 1 !== this.生效客户端类型 && 6 !== this.生效客户端类型 && 13 !== this.生效客户端类型 && 9 !== this
                .生效客户端类型 && 10 !== this.生效客户端类型 && (e = i, 7 !== this.生效客户端类型) && 8 !== this.生效客户端类型 && 11 !==
                this.生效客户端类型 && 12 !== this.生效客户端类型 && (this.相机修改配置.IsLockInput = !0, this.相机修改配置
                    .OverrideCameraInput = !0), r.ApplyCameraModify(this.Tag, this.持续时间, this.淡入时间, this.淡出时间,
                    this.相机修改配置, s, this.打断淡出时间, this.淡入曲线, this.淡出曲线, e, this.CameraAttachSocket, i)
        }
        return !0
    }
    GetNotifyName() {
        return "Modify镜头"
    }
}
exports.default = TsAnimNotifyCameraModify;
//# sourceMappingURL=TsAnimNotifyCameraModify.js.map
