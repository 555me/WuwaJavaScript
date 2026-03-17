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
    TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
class TsAnimNotifyCameraModify extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.Tag = void 0, this.持续时间 = -0, this.淡入时间 = -0, this.淡出时间 = -0, this.打断淡出时间 = -0, this.相机修改配置 = void 0, this.生效客户端类型 = 0, this.CameraAttachSocket = "CameraPosition", this.条件 = void 0
    }
    Constructor() {}
    K2_Notify(t, e) {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default || t instanceof TsBaseVehicle_1.default)) return !1;
        var i = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t.EntityId);
        if (!i?.Valid) return !1;
        if (!CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(i)) return !1;
        var r = ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent;
        if (!r?.Valid) return !1;
        let s = void 0;
        if (e instanceof UE.AnimMontage && (s = e), CameraUtility_1.CameraUtility.CheckApplyCameraModifyCondition(i, this.相机修改配置, this.生效客户端类型, this.条件)) {
            let e = void 0;
            0 !== this.生效客户端类型 && 1 !== this.生效客户端类型 && 6 !== this.生效客户端类型 && 9 !== this.生效客户端类型 && 10 !== this.生效客户端类型 && (e = t, 7 !== this.生效客户端类型) && 8 !== this.生效客户端类型 && 11 !== this.生效客户端类型 && 12 !== this.生效客户端类型 && (this.相机修改配置.IsLockInput = !0, this.相机修改配置.OverrideCameraInput = !0), r.ApplyCameraModify(this.Tag, this.持续时间, this.淡入时间, this.淡出时间, this.相机修改配置, s, this.打断淡出时间, void 0, void 0, e, this.CameraAttachSocket, t)
        }
        return !0
    }
    GetNotifyName() {
        return "Modify镜头"
    }
}
exports.default = TsAnimNotifyCameraModify;
//# sourceMappingURL=TsAnimNotifyCameraModify.js.map