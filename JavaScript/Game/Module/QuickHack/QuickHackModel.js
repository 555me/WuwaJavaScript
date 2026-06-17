"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
class QuickHackModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.IsQuickHacking = !1;
        this.DeviceConfig = void 0;
        this.SkillInstanceMap = void 0;
        this.RamManager = void 0;
        this.TargetSelector = void 0;
        this.ConditionHelper = void 0;
        this.TimeScaleManager = void 0;
        this.HighlightManagerList = void 0;
        this.MarkManager = void 0;
        this.EntityIdToDisableActorHandleMap = void 0;
        this.CombatMessageId = void 0;
        this.UsedSkillIdList = void 0;
        this.TargetBeenUsedSkillRecordMap = void 0;
        this.OnCloseQuickHack = void 0;
        this.CloseWhenInteractFinish = !0;
        this.InteractFinishGameplayEventTag = void 0;
        this.OwnerEntityId = 0;
        this.IsInteractFinish = !1;
        this.InteractFinishTimer = void 0;
        this.DurationLimitTotalTime = 0;
        this.DurationLimitRemainTime = 0;
        this.DurationLimitStartTime = 0;
        this.DurationLimitTimer = void 0;
        this.CurrentLockOnEntityHandle = void 0;
        this.CurrentSelectSkill = void 0;
        this.CurrentSkillList = void 0;
        this.IsCameraControlling = !1;
        this.CameraControlDeviceId = 0;
        this.CurrentCameraControlIndex = -1;
        this.CameraControlPbDataIdList = void 0;
        this.CameraControlMaxFov = 0;
        this.CameraControlMinFov = 0;
        this.CameraControlDefaultFov = 0;
        this.CameraControlDefaultPitch = 0;
        this.CameraControlPitchMin = 0;
        this.CameraControlPitchMax = 0;
        this.CameraControlDefaultYaw = 0;
        this.CameraControlYawMin = 0;
        this.CameraControlYawMax = 0;
        this.CameraControlAutoOpenQuickHack = !1;
        this.PostProcessEffectHandle = 0
    }
    OnChangeMode()
    {

        return this.MarkManager?.Clear(), !(this.MarkManager = void 0)
    }
    OnLeaveLevel()
    {

        return this.MarkManager?.Clear(), !(this.MarkManager = void 0)
    }
    ClearQuickHack()
    {

        if (this.HighlightManagerList)
        {

            for (const i of this.HighlightManagerList) i.Clear();
            this.HighlightManagerList = void 0
        }
        if (this.SkillInstanceMap)
        {

            for (const s of this.SkillInstanceMap.values()) s.Clear();
            this.SkillInstanceMap = void 0
        }
        this.IsQuickHacking = !1;
        this.DeviceConfig = void 0;
        this.CombatMessageId = void 0;
        this.UsedSkillIdList = void 0;
        this.RamManager?.Clear();
        this.RamManager = void 0;
        this.TargetSelector?.Clear();
        this.TargetSelector = void 0;
        this.TimeScaleManager = void 0;
        this.ConditionHelper = void 0;
        this.CloseWhenInteractFinish = !0;
        this.InteractFinishGameplayEventTag = void 0;
        this.OwnerEntityId = 0;
        this.IsInteractFinish = !1;
        this.InteractFinishTimer?.Remove();
        this.InteractFinishTimer = void 0;
        this.DurationLimitTotalTime = 0;
        this.DurationLimitRemainTime = 0;
        this.DurationLimitStartTime = 0;
        this.DurationLimitTimer?.Remove();
        this.DurationLimitTimer = void 0;
        this.CurrentSelectSkill = void 0;
        this.CurrentLockOnEntityHandle = void 0;
        this.CurrentSkillList = void 0;
        this.EntityIdToDisableActorHandleMap = void 0;
        this.OnCloseQuickHack = void 0;
        this.PostProcessEffectHandle = 0;
        this.TargetBeenUsedSkillRecordMap = void 0
    }
    ClearCameraControl()
    {

        this.IsCameraControlling = !1;
        this.CameraControlDeviceId = 0;
        this.CurrentCameraControlIndex = -1;
        this.CameraControlPbDataIdList = void 0;
        this.CameraControlMaxFov = 0;
        this.CameraControlMinFov = 0;
        this.CameraControlDefaultFov = 0;
        this.CameraControlPitchMin = 0;
        this.CameraControlPitchMax = 0;
        this.CameraControlYawMin = 0;
        this.CameraControlYawMax = 0;
        this.CameraControlDefaultPitch = 0;
        this.CameraControlDefaultYaw = 0;
        this.CameraControlAutoOpenQuickHack = !1
    }
}
exports.QuickHackModel = QuickHackModel;
//# sourceMappingURL=QuickHackModel.js.map
