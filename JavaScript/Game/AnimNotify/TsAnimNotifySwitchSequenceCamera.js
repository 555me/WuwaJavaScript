"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TimerSystem_1 = require("../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    CameraUtility_1 = require("../Camera/CameraUtility"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    GlobalData_1 = require("../GlobalData"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    CharacterUtils_1 = require("../NewWorld/Character/CharacterUtils"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifySwitchSequenceCamera extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.生效客户端 = 0, this.特写镜头配置 = void 0, this.bResetLockOnCamera = !1, this
            .AdditiveRotation = void 0, this.CameraAttachSocket = "", this.CameraDetectSocket = "", this
            .强制播放Sequence = !1, this.ExtraDetectSphereRadius = -0, this.ExtraSphereLocation = void 0, this
            .IsShowExtraSphere = !1, this.IsIgnoreCharacterCollision = !1, this.DisableMovementInput = !0, this
            .DisableLookAtInput = !0, this.DisableMotionBlur = !0, this.启用特定功能下的镜头配置 = !1, this.特定功能下的镜头配置 =
            void 0, this.ShotBeforePlaying = !1, this.ShotDuration = 5
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(t, i) {
        const e = t.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return !1;
        t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.EntityId);
        if (!t?.Valid) return !1;
        if (!CharacterUtils_1.CharacterUtils.CanCharacterMonsterOrSummonedDisplayEffect(t)) return !1;
        let r = void 0,
            s = this.生效客户端;
        if (this.启用特定功能下的镜头配置 && (r = this.GetSpecificConfig()) && (s = r.OverrideCondition), !CameraUtility_1
            .CameraUtility.CheckCameraSequenceCondition(e, s)) return !1;
        t = (t.Entity?.GetComponent(44))
            ?.CurrentSkill;
        const a = t ? e.EntityId : void 0,
            h = t?.SkillId ?? void 0;
        return this.ShotBeforePlaying ? (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData
                .World, "r.GetSceneColorShotBeforeTonemapNow 1"), TimerSystem_1.TimerSystem.Next(() => {
                ControllerHolder_1.ControllerHolder.CameraController.MainModel.SequenceCamera
                    .PlayerComponent.PlayCameraSequence(this.特写镜头配置, this.bResetLockOnCamera, this
                        .AdditiveRotation, e, FNameUtil_1.FNameUtil.GetDynamicFName(this
                            .CameraAttachSocket), FNameUtil_1.FNameUtil.GetDynamicFName(this
                            .CameraDetectSocket), this.ExtraSphereLocation, this
                        .ExtraDetectSphereRadius, this.IsShowExtraSphere, this
                        .IsIgnoreCharacterCollision, this.DisableMovementInput, this.DisableLookAtInput,
                        this.DisableMotionBlur, this.强制播放Sequence, r, a, h)
            }), TimerSystem_1.TimerSystem.Delay(() => {
                UE.KuroRenderingRuntimeBPPluginBPLibrary.ReleaseGetSceneColorShotBefore()
            }, this.ShotDuration)) : ControllerHolder_1.ControllerHolder.CameraController.MainModel
            .SequenceCamera.PlayerComponent.PlayCameraSequence(this.特写镜头配置, this.bResetLockOnCamera, this
                .AdditiveRotation, e, FNameUtil_1.FNameUtil.GetDynamicFName(this.CameraAttachSocket),
                FNameUtil_1.FNameUtil.GetDynamicFName(this.CameraDetectSocket), this.ExtraSphereLocation, this
                .ExtraDetectSphereRadius, this.IsShowExtraSphere, this.IsIgnoreCharacterCollision, this
                .DisableMovementInput, this.DisableLookAtInput, this.DisableMotionBlur, this.强制播放Sequence, r, a,
                h), !0
    }
    GetNotifyName() {
        return "特写镜头"
    }
    GetSpecificConfig() {
        if (this.特定功能下的镜头配置) {
            var i = this.特定功能下的镜头配置.Num();
            for (let t = 0; t < i; t++) {
                var e = this.特定功能下的镜头配置.Get(t);
                if (e && 0 !== e.SpecificType && (1 === e.SpecificType && ModelManager_1.ModelManager
                        .BattleLinkModel?.CheckInDreamLink())) return e
            }
        }
    }
}
exports.default = TsAnimNotifySwitchSequenceCamera;
//# sourceMappingURL=TsAnimNotifySwitchSequenceCamera.js.map
