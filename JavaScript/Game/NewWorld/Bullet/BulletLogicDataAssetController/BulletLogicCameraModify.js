"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BulletLogicCameraModify = void 0;
const CameraUtility_1 = require("../../../Camera/CameraUtility"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    CharacterUtils_1 = require("../../Character/CharacterUtils"),
    BulletLogicController_1 = require("./BulletLogicController");
class BulletLogicCameraModify extends BulletLogicController_1.BulletLogicController {
    constructor(t, i) {
        super(t, i), this.Lo = void 0, this.Lo = t
    }
    BulletLogicAction(t) {
        var i = this.Lo.Player;
        0 !== i && 2 !== i || this.UOm(this.Bullet.GetBulletInfo()
            .AttackerHandle), 1 !== i && 2 !== i || this.UOm(t?.EntityHandle)
    }
    UOm(t) {
        if (t?.Valid) {
            var i = t.Entity.GetComponent(3)
                ?.Actor;
            if (i && CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(t)) {
                var r = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera
                    .LogicComponent;
                if (r?.Valid && CameraUtility_1.CameraUtility.CheckApplyCameraModifyCondition(t, this.Lo
                        .ModifierSettings, this.Lo.ClientType, this.Lo.Conditions)) {
                    let t = void 0;
                    0 !== this.Lo.ClientType && 1 !== this.Lo.ClientType && 6 !== this.Lo.ClientType && 13 !==
                        this.Lo.ClientType && (t = i, this.Lo.ModifierSettings.IsLockInput = !0, this.Lo
                            .ModifierSettings.OverrideCameraInput = !0), r.ApplyCameraModify(this.Lo.Tag, this
                            .Lo.Duration, this.Lo.BlendIn, this.Lo.BlendOut, this.Lo.ModifierSettings, void 0,
                            this.Lo.BlendOutInterrupt, void 0, void 0, t, this.Lo.CameraAttachSocket, i)
                }
            }
        }
    }
}
exports.BulletLogicCameraModify = BulletLogicCameraModify;
//# sourceMappingURL=BulletLogicCameraModify.js.map
