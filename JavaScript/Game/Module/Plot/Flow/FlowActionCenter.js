"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowAction = exports.FlowActionCenter = void 0;
const ControllerAssistantBase_1 = require("../../GeneralLogicTree/ControllerAssistant/ControllerAssistantBase"),
    FlowActionAddPlayBubble_1 = require("../FlowActions/FlowActionAddPlayBubble"),
    FlowActionAvgFocusRole_1 = require("../FlowActions/FlowActionAvgFocusRole"),
    FlowActionAvgMoveRole_1 = require("../FlowActions/FlowActionAvgMoveRole"),
    FlowActionAvgPlayRoleAction_1 = require("../FlowActions/FlowActionAvgPlayRoleAction"),
    FlowActionAvgShakeUi_1 = require("../FlowActions/FlowActionAvgShakeUi"),
    FlowActionAwakeEntity_1 = require("../FlowActions/FlowActionAwakeEntity"),
    FlowActionBeginFlowTemplate_1 = require("../FlowActions/FlowActionBeginFlowTemplate"),
    FlowActionCameraLookAt_1 = require("../FlowActions/FlowActionCameraLookAt"),
    FlowActionChangeActorTalker_1 = require("../FlowActions/FlowActionChangeActorTalker"),
    FlowActionChangeEntityPerformanceState_1 = require("../FlowActions/FlowActionChangeEntityPerformanceState"),
    FlowActionChangeEntitySelfState_1 = require("../FlowActions/FlowActionChangeEntitySelfState"),
    FlowActionChangeEntityState_1 = require("../FlowActions/FlowActionChangeEntityState"),
    FlowActionChangeFormation_1 = require("../FlowActions/FlowActionChangeFormation"),
    FlowActionChangeInteractOptionText_1 = require("../FlowActions/FlowActionChangeInteractOptionText"),
    FlowActionChangeState_1 = require("../FlowActions/FlowActionChangeState"),
    FlowActionChangeTrapDefenseMiniMap_1 = require("../FlowActions/FlowActionChangeTrapDefenseMiniMap"),
    FlowActionCloseFlowTemplate_1 = require("../FlowActions/FlowActionCloseFlowTemplate"),
    FlowActionDestroyEntity_1 = require("../FlowActions/FlowActionDestroyEntity"),
    FlowActionFadeInScreen_1 = require("../FlowActions/FlowActionFadeInScreen"),
    FlowActionFadeOutScreen_1 = require("../FlowActions/FlowActionFadeOutScreen"),
    FlowActionFinishState_1 = require("../FlowActions/FlowActionFinishState"),
    FlowActionFinishTalk_1 = require("../FlowActions/FlowActionFinishTalk"),
    FlowActionHideByRangeInFlow_1 = require("../FlowActions/FlowActionHideByRangeInFlow"),
    FlowActionJumpTalk_1 = require("../FlowActions/FlowActionJumpTalk"),
    FlowActionLeisureInteract_1 = require("../FlowActions/FlowActionLeisureInteract"),
    FlowActionLevelSyncAction_1 = require("../FlowActions/FlowActionLevelSyncAction"),
    FlowActionLockTodTime_1 = require("../FlowActions/FlowActionLockTodTime"),
    FlowActionNpcLeisureInteract_1 = require("../FlowActions/FlowActionNpcLeisureInteract"),
    FlowActionOpenQuestChapterView_1 = require("../FlowActions/FlowActionOpenQuestChapterView"),
    FlowActionOpenSimpleGameplay_1 = require("../FlowActions/FlowActionOpenSimpleGameplay"),
    FlowActionOpenSystemBoard_1 = require("../FlowActions/FlowActionOpenSystemBoard"),
    FlowActionPhoneSystemInteract_1 = require("../FlowActions/FlowActionPhoneSystemInteract"),
    FlowActionPlayMovie_1 = require("../FlowActions/FlowActionPlayMovie"),
    FlowActionPlaySequenceData_1 = require("../FlowActions/FlowActionPlaySequenceData"),
    FlowActionPlaySpine_1 = require("../FlowActions/FlowActionPlaySpine"),
    FlowActionPreEnableSubLevel_1 = require("../FlowActions/FlowActionPreEnableSubLevel"),
    FlowActionServerAction_1 = require("../FlowActions/FlowActionServerAction"),
    FlowActionSetAudioState_1 = require("../FlowActions/FlowActionSetAudioState"),
    FlowActionSetCameraAnim_1 = require("../FlowActions/FlowActionSetCameraAnim"),
    FlowActionSetEntityVisible_1 = require("../FlowActions/FlowActionSetEntityVisible"),
    FlowActionSetFlowTemplate_1 = require("../FlowActions/FlowActionSetFlowTemplate"),
    FlowActionSetHeadIconVisible_1 = require("../FlowActions/FlowActionSetHeadIconVisible"),
    FlowActionSetNpcGroupPerform_1 = require("../FlowActions/FlowActionSetNpcGroupPerform"),
    FlowActionSetPlayerPos_1 = require("../FlowActions/FlowActionSetPlayerPos"),
    FlowActionSetPlotMode_1 = require("../FlowActions/FlowActionSetPlotMode"),
    FlowActionSetTime_1 = require("../FlowActions/FlowActionSetTime"),
    FLowActionShowAllHidedGroupInFlow_1 = require("../FlowActions/FLowActionShowAllHidedGroupInFlow"),
    FlowActionShowCenterText_1 = require("../FlowActions/FlowActionShowCenterText"),
    FlowActionShowTalk_1 = require("../FlowActions/FlowActionShowTalk"),
    FlowActionStopUiScreenEffect_1 = require("../FlowActions/FlowActionStopUiScreenEffect"),
    FlowActionSwitchSubLevels_1 = require("../FlowActions/FlowActionSwitchSubLevels"),
    FlowActionTakePlotPhoto_1 = require("../FlowActions/FlowActionTakePlotPhoto"),
    FlowActionUnlockEntity_1 = require("../FlowActions/FlowActionUnlockEntity"),
    FlowActionWait_1 = require("../FlowActions/FlowActionWait");
class FlowActionCenter extends ControllerAssistantBase_1.ControllerAssistantBase {
    constructor() {
        super(...arguments), this.EXi = new Map
    }
    OnInit() {
        this.LTe()
    }
    OnDestroy() {
        this.EXi?.clear()
    }
    LTe() {
        this.SXi("ShowTalk", FlowActionShowTalk_1.FlowActionShowTalk), this.SXi("ChangeState",
                FlowActionChangeState_1.FlowActionChangeState), this.SXi("FinishState", FlowActionFinishState_1
                .FlowActionFinishState), this.SXi("JumpTalk", FlowActionJumpTalk_1.FlowActionJumpTalk), this
            .SXi("FinishTalk", FlowActionFinishTalk_1.FlowActionFinishTalk), this.SXi("PlaySequenceData",
                FlowActionPlaySequenceData_1.FlowActionPlaySequenceData), this.SXi("SetPlotMode",
                FlowActionSetPlotMode_1.FlowActionSetPlotMode), this.SXi("ShowCenterText",
                FlowActionShowCenterText_1.FlowActionShowCenterText), this.SXi("SetHeadIconVisible",
                FlowActionSetHeadIconVisible_1.FlowActionSetHeadIconVisible), this.SXi("Wait", FlowActionWait_1
                .FlowActionWait), this.SXi("PlayMovie", FlowActionPlayMovie_1.FlowActionPlayMovie), this.SXi(
                "ChangeInteractOptionText", FlowActionChangeInteractOptionText_1
                .FlowActionChangeInteractOptionText, !0), this.SXi("FadeInScreen", FlowActionFadeInScreen_1
                .FlowActionFadeInScreen), this.SXi("FadeOutScreen", FlowActionFadeOutScreen_1
                .FlowActionFadeOutScreen), this.SXi("BeginFlowTemplate", FlowActionBeginFlowTemplate_1
                .FlowActionBeginFlowTemplate), this.SXi("SetFlowTemplate", FlowActionSetFlowTemplate_1
                .FlowActionSetFlowTemplate), this.SXi("CloseFlowTemplate", FlowActionCloseFlowTemplate_1
                .FlowActionCloseFlowTemplate), this.SXi("SetPlayerPos", FlowActionSetPlayerPos_1
                .FlowActionSetPlayerPos), this.SXi("AwakeEntity", FlowActionAwakeEntity_1
            .FlowActionAwakeEntity), this.SXi("DestroyEntity", FlowActionDestroyEntity_1
                .FlowActionDestroyEntity), this.SXi("PlayerLookAt", FlowActionLevelSyncAction_1
                .FlowActionLevelSyncAction, !0), this.SXi("PostAkEvent", FlowActionLevelSyncAction_1
                .FlowActionLevelSyncAction, !0), this.SXi("CameraLookAt", FlowActionCameraLookAt_1
                .FlowActionCameraLookAt), this.SXi("PlayBubble", FlowActionLevelSyncAction_1
                .FlowActionLevelSyncAction, !0), this.SXi("AddPlayBubble", FlowActionAddPlayBubble_1
                .FlowActionAddPlayBubble, !0), this.SXi("SetCameraAnim", FlowActionSetCameraAnim_1
                .FlowActionSetCameraAnim, !0), this.SXi("TakePlotPhoto", FlowActionTakePlotPhoto_1
                .FlowActionTakePlotPhoto), this.SXi("SetTime", FlowActionSetTime_1.FlowActionSetTime, !0), this
            .SXi("HideByRangeInFlow", FlowActionHideByRangeInFlow_1.FlowActionHideByRangeInFlow, !0), this.SXi(
                "ShowAllHidedGroupInFlow", FLowActionShowAllHidedGroupInFlow_1
                .FlowActionShowAllHidedGroupInFlow, !0), this.SXi("ChangeActorTalker",
                FlowActionChangeActorTalker_1.FlowActionChangeActorTalker, !0), this.SXi("SetWeather",
                FlowActionServerAction_1.FlowActionServerAction), this.SXi("SetTimeLockState",
                FlowActionLockTodTime_1.FlowActionLockTodTime, !0), this.SXi("SetWeatherLockState",
                FlowActionServerAction_1.FlowActionServerAction), this.SXi("PromptQuestChapterUI",
                FlowActionOpenQuestChapterView_1.FlowActionOpenQuestChapterView), this.SXi("OpenSystemBoard",
                FlowActionOpenSystemBoard_1.FlowActionOpenSystemBoard), this.SXi("PhoneSystemInteract",
                FlowActionPhoneSystemInteract_1.FlowActionPhoneSystemInteract), this.SXi("ChangeEntityState",
                FlowActionChangeEntityState_1.FlowActionChangeEntityState), this.SXi("UnlockEntity",
                FlowActionUnlockEntity_1.FlowActionUnlockEntity, !0), this.SXi("AdjustPlayerCamera",
                FlowActionLevelSyncAction_1.FlowActionLevelSyncAction, !0), this.SXi(
                "RestorePlayerCameraAdjustment", FlowActionLevelSyncAction_1.FlowActionLevelSyncAction, !0),
            this.SXi("ChangeEntityPrefabPerformance", FlowActionChangeEntityPerformanceState_1
                .FlowActionChangeEntityPerformanceState, !0), this.SXi("ChangeSelfEntityState",
                FlowActionChangeEntitySelfState_1.FlowActionChangeEntitySelfState, !0), this.SXi(
                "SetEntityVisible", FlowActionSetEntityVisible_1.FlowActionSetEntityVisible), this.SXi(
                "ChangePhantomFormation", FlowActionChangeFormation_1.FlowActionChangeFormation), this.SXi(
                "RestorePhantomFormation", FlowActionChangeFormation_1.FlowActionChangeFormation), this.SXi(
                "AddTrialCharacter", FlowActionChangeFormation_1.FlowActionChangeFormation), this.SXi(
                "RemoveTrialCharacter", FlowActionChangeFormation_1.FlowActionChangeFormation), this.SXi(
                "SwitchSubLevels", FlowActionSwitchSubLevels_1.FlowActionSwitchSubLevels), this.SXi(
                "LeisureInteract", FlowActionLeisureInteract_1.FlowActionLeisureInteract), this.SXi(
                "SetSpineAnimation", FlowActionPlaySpine_1.FlowActionPlaySpine, !0), this.SXi("SetAudioState",
                FlowActionSetAudioState_1.FlowActionSetAudioState, !0), this.SXi("StopUiScreenEffect",
                FlowActionStopUiScreenEffect_1.FlowActionStopUiScreenEffect, !0), this.SXi("OpenSimpleGameplay",
                FlowActionOpenSimpleGameplay_1.FlowActionOpenSimpleGameplay), this.SXi(
                "FlowDefineNpcGroupPerform", FlowActionSetNpcGroupPerform_1.FlowActionSetNpcGroupPerform), this
            .SXi("TrapDefenseChangeMiniMap", FlowActionChangeTrapDefenseMiniMap_1
                .FlowActionChangeTrapDefenseMiniMap, !0), this.SXi("ClientPreEnableSubLevels",
                FlowActionPreEnableSubLevel_1.FlowActionPreEnableSubLevel), this.SXi("NpcLeisureInteract",
                FlowActionNpcLeisureInteract_1.FlowActionNpcLeisureInteract, !0), this.SXi(
                "TriggerGamepadShake", FlowActionLevelSyncAction_1.FlowActionLevelSyncAction, !0), this.SXi(
                "AvgPlayRoleAction", FlowActionAvgPlayRoleAction_1.FlowActionAvgPlayRoleAction, !1), this.SXi(
                "AvgMoveRole", FlowActionAvgMoveRole_1.FlowActionAvgMoveRole, !1), this.SXi("AvgFocusRole",
                FlowActionAvgFocusRole_1.FlowActionAvgFocusRole, !0), this.SXi("AvgShakeUi",
                FlowActionAvgShakeUi_1.FlowActionAvgShakeUi, !0)
    }
    SXi(o, t, e = !1) {
        var i;
        this.EXi.has(o) || ((i = new FlowAction)
            .Init(o, t, e), this.EXi.set(o, i))
    }
    GetFlowAction(o) {
        return this.EXi.get(o)
    }
}
exports.FlowActionCenter = FlowActionCenter;
class FlowAction {
    constructor() {
        this.Type = "", this.ActionClass = void 0, this.IsAutoFinish = !1, this.ActionInstanceList = void 0
    }
    Init(o, t, e = !1) {
        this.Type = o, this.ActionClass = t, this.IsAutoFinish = e, this.ActionInstanceList = new Array;
        o = this.dZ();
        this.ActionInstanceList.push(o)
    }
    dZ() {
        var o = new this.ActionClass;
        return o.Type = this.Type, o
    }
    GetAction() {
        var o = this.yXi();
        return o.Owner = this, o
    }
    yXi() {
        return this.IsAutoFinish ? this.ActionInstanceList[0] : this.ActionInstanceList.length <= 0 ? this.dZ() :
            this.ActionInstanceList.pop()
    }
    RecycleAction(o) {
        o.Owner = void 0, this.IsAutoFinish || this.ActionInstanceList.push(o)
    }
}
exports.FlowAction = FlowAction;
//# sourceMappingURL=FlowActionCenter.js.map
