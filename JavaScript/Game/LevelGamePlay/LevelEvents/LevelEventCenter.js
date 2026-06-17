"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventCenter = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    GlobalData_1 = require("../../GlobalData"),
    LevelEventSetClientEntityVisibleSave_1 = require("../LevelConditions/LevelEventSetClientEntityVisibleSave"),
    LevelEventChangePhantomFormation_1 = require("../LevelEventChangePhantomFormation"),
    LevelEventClientUnlockAchievement_1 = require("../LevelEventClientUnlockAchievement"),
    LevelEventRestorePhantomFormation_1 = require("../LevelEventRestorePhantomFormation"),
    LevelGameplayActionsDefine_1 = require("../LevelGameplayActionsDefine"),
    LevelEventRunDemoActorCustomEvent_1 = require("./DemoInteract/LevelEventRunDemoActorCustomEvent"),
    LevelEventSetDemoActorVar_1 = require("./DemoInteract/LevelEventSetDemoActorVar"),
    LevelEventAddBuffToEntity_1 = require("./LevelEventAddBuffToEntity"),
    LevelEventAddBuffToPlayer_1 = require("./LevelEventAddBuffToPlayer"),
    LevelEventAddBuffToTriggeredEntity_1 = require("./LevelEventAddBuffToTriggeredEntity"),
    LevelEventAddInputTag_1 = require("./LevelEventAddInputTag"),
    LevelEventAddTrialCharacter_1 = require("./LevelEventAddTrialCharacter"),
    LevelEventAdjustPlayerCamera_1 = require("./LevelEventAdjustPlayerCamera"),
    LevelEventAdjustTodTime_1 = require("./LevelEventAdjustTodTime"),
    LevelEventBreakWeakness_1 = require("./LevelEventBreakWeakness"),
    LevelEventBvbPlayDialog_1 = require("./LevelEventBvbPlayDialog"),
    LevelEventBvbPlayerOperationConstraint_1 = require("./LevelEventBvbPlayerOperationConstraint"),
    LevelEventCameraLookAtPosition_1 = require("./LevelEventCameraLookAtPosition"),
    LevelEventCaptureRequest_1 = require("./LevelEventCaptureRequest"),
    LevelEventChangeEntityPerformanceState_1 = require("./LevelEventChangeEntityPerformanceState"),
    LevelEventChangeEntityState_1 = require("./LevelEventChangeEntityState"),
    LevelEventChangeNpcPerformState_1 = require("./LevelEventChangeNpcPerformState"),
    LevelEventChangeSelfEntityState_1 = require("./LevelEventChangeSelfEntityState"),
    LevelEventChangeToVision_1 = require("./LevelEventChangeToVision"),
    LevelEventCharacterMove_1 = require("./LevelEventCharacterMove"),
    LevelEventCheckBattleState_1 = require("./LevelEventCheckBattleState"),
    LevelEventClaimDungeonReward_1 = require("./LevelEventClaimDungeonReward"),
    LevelEventClaimLevelPlayReward_1 = require("./LevelEventClaimLevelPlayReward"),
    LevelEventClientChangeTeamPosition_1 = require("./LevelEventClientChangeTeamPosition"),
    LevelEventClientModifyTargetTag_1 = require("./LevelEventClientModifyTargetTag"),
    LevelEventClientPlayFlow_1 = require("./LevelEventClientPlayFlow"),
    LevelEventClientSetPlayerPos_1 = require("./LevelEventClientSetPlayerPos"),
    LevelEventClientTeleportVehicle_1 = require("./LevelEventClientTeleportVehicle"),
    LevelEventCloseWalkingOverlayMontage_1 = require("./LevelEventCloseWalkingOverlayMontage"),
    LevelEventCollect_1 = require("./LevelEventCollect"),
    LevelEventCommonTip2_1 = require("./LevelEventCommonTip2"),
    LevelEventCompleteGuide_1 = require("./LevelEventCompleteGuide"),
    LevelEventDeliverQuestBehavior_1 = require("./LevelEventDeliverQuestBehavior"),
    LevelEventDestroyDynamicEntities_1 = require("./LevelEventDestroyDynamicEntities"),
    LevelEventDestroySelf_1 = require("./LevelEventDestroySelf"),
    LevelEventDisableEntityLookAt_1 = require("./LevelEventDisableEntityLookAt"),
    LevelEventDrinksRollRoleRequirement_1 = require("./LevelEventDrinksRollRoleRequirement"),
    LevelEventDriveMotorInSpecConfig_1 = require("./LevelEventDriveMotorInSpecConfig"),
    LevelEventEnableAi_1 = require("./LevelEventEnableAi"),
    LevelEventEnableEntityLookAt_1 = require("./LevelEventEnableEntityLookAt"),
    LevelEventEnableHostility_1 = require("./LevelEventEnableHostility"),
    LevelEventEnableKey4Func_1 = require("./LevelEventEnableKey4Func"),
    LevelEventEnableSceneItemDurabilityUI_1 = require("./LevelEventEnableSceneItemDurabilityUI"),
    LevelEventEnableSplineMoveModel_1 = require("./LevelEventEnableSplineMoveModel"),
    LevelEventEnableTakePhotoClip_1 = require("./LevelEventEnableTakePhotoClip"),
    LevelEventEndPrompt_1 = require("./LevelEventEndPrompt"),
    LevelEventEnterMovieCamera_1 = require("./LevelEventEnterMovieCamera"),
    LevelEventEnterMovieMode_1 = require("./LevelEventEnterMovieMode"),
    LevelEventEnterOrbitalCamera_1 = require("./LevelEventEnterOrbitalCamera"),
    LevelEventEnterSequenceCamera_1 = require("./LevelEventEnterSequenceCamera"),
    LevelEventEnterVehicleNpc_1 = require("./LevelEventEnterVehicleNpc"),
    LevelEventEntityLookAt_1 = require("./LevelEventEntityLookAt"),
    LevelEventEntityTurnTo_1 = require("./LevelEventEntityTurnTo"),
    LevelEventExecBpActorFunc_1 = require("./LevelEventExecBpActorFunc"),
    LevelEventExecClientBattleAction_1 = require("./LevelEventExecClientBattleAction"),
    LevelEventExecution_1 = require("./LevelEventExecution"),
    LevelEventExitDungeon_1 = require("./LevelEventExitDungeon"),
    LevelEventExitMovieCamera_1 = require("./LevelEventExitMovieCamera"),
    LevelEventExitMovieMode_1 = require("./LevelEventExitMovieMode"),
    LevelEventExitOrbitalCamera_1 = require("./LevelEventExitOrbitalCamera"),
    LevelEventFadeInScreen_1 = require("./LevelEventFadeInScreen"),
    LevelEventFadeOutScreen_1 = require("./LevelEventFadeOutScreen"),
    LevelEventFakePlayerInput_1 = require("./LevelEventFakePlayerInput"),
    LevelEventFocusOnMapMark_1 = require("./LevelEventFocusOnMapMark"),
    LevelEventForceLockOnSpecialTagTarget_1 = require("./LevelEventForceLockOnSpecialTagTarget"),
    LevelEventGuideTrigger_1 = require("./LevelEventGuideTrigger"),
    LevelEventHideTargetRange_1 = require("./LevelEventHideTargetRange"),
    LevelEventHighlightExploreUi_1 = require("./LevelEventHighlightExploreUi"),
    LevelEventHonamiStoryInteractPickUp_1 = require("./LevelEventHonamiStoryInteractPickUp"),
    LevelEventInteractFan_1 = require("./LevelEventInteractFan"),
    LevelEventInteractGravityFlip_1 = require("./LevelEventInteractGravityFlip"),
    LevelEventInterludeActions_1 = require("./LevelEventInterludeActions"),
    LevelEventLeisureInteract_1 = require("./LevelEventLeisureInteract"),
    LevelEventLockEntity_1 = require("./LevelEventLockEntity"),
    LevelEventLog_1 = require("./LevelEventLog"),
    LevelEventModifyActorMaterial_1 = require("./LevelEventModifyActorMaterial"),
    LevelEventModifyActorMedia_1 = require("./LevelEventModifyActorMedia"),
    LevelEventMoveJigsawItem_1 = require("./LevelEventMoveJigsawItem"),
    LevelEventMoveWithSpline_1 = require("./LevelEventMoveWithSpline"),
    LevelEventNewMoveWithSpline_1 = require("./LevelEventNewMoveWithSpline"),
    LevelEventNpcLeisureInteract_1 = require("./LevelEventNpcLeisureInteract"),
    LevelEventOpenChapterUi_1 = require("./LevelEventOpenChapterUi"),
    LevelEventOpenQte_1 = require("./LevelEventOpenQte"),
    LevelEventOpenSimpleGameplay_1 = require("./LevelEventOpenSimpleGameplay"),
    LevelEventOpenSystem_1 = require("./LevelEventOpenSystem"),
    LevelEventPhoneSystemInteract_1 = require("./LevelEventPhoneSystemInteract"),
    LevelEventPickupDropItem_1 = require("./LevelEventPickupDropItem"),
    LevelEventPlayBubble_1 = require("./LevelEventPlayBubble"),
    LevelEventPlayDynamicSettlement_1 = require("./LevelEventPlayDynamicSettlement"),
    LevelEventPlayerLoockAt_1 = require("./LevelEventPlayerLoockAt"),
    LevelEventPlayerLookTowards_1 = require("./LevelEventPlayerLookTowards"),
    LevelEventPlayGuestAnimation_1 = require("./LevelEventPlayGuestAnimation"),
    LevelEventPlayLevelSequence_1 = require("./LevelEventPlayLevelSequence"),
    LevelEventPlayMontage_1 = require("./LevelEventPlayMontage"),
    LevelEventPlayRegisteredMontage_1 = require("./LevelEventPlayRegisteredMontage"),
    LevelEventPlayWalkingOverlayMontage_1 = require("./LevelEventPlayWalkingOverlayMontage"),
    LevelEventPlotInterludeAction_1 = require("./LevelEventPlotInterludeAction"),
    LevelEventPostAkEvent_1 = require("./LevelEventPostAkEvent"),
    LevelEventPreload_1 = require("./LevelEventPreload"),
    LevelEventPrompt_1 = require("./LevelEventPrompt"),
    LevelEventQuickHackCameraControl_1 = require("./LevelEventQuickHackCameraControl"),
    LevelEventRefreshInputTag_1 = require("./LevelEventRefreshInputTag"),
    LevelEventReignsSetPropertyVisible_1 = require("./LevelEventReignsSetPropertyVisible"),
    LevelEventRemoveBuffFromCreature_1 = require("./LevelEventRemoveBuffFromCreature"),
    LevelEventRemoveNpcGroupPerform_1 = require("./LevelEventRemoveNpcGroupPerform"),
    LevelEventResetAiBehaviorTree_1 = require("./LevelEventResetAiBehaviorTree"),
    LevelEventResetPlayerCameraFocus_1 = require("./LevelEventResetPlayerCameraFocus"),
    LevelEventRestoreCameraLookAtPosition_1 = require("./LevelEventRestoreCameraLookAtPosition"),
    LevelEventRestoreFromVision_1 = require("./LevelEventRestoreFromVision"),
    LevelEventRestorePlayerCameraAdjustment_1 = require("./LevelEventRestorePlayerCameraAdjustment"),
    LevelEventRogueReceiveReward_1 = require("./LevelEventRogueReceiveReward"),
    LevelEventRunAction_1 = require("./LevelEventRunAction"),
    LevelEventSceneItemMove_1 = require("./LevelEventSceneItemMove"),
    LevelEventSendAiEvent_1 = require("./LevelEventSendAiEvent"),
    LevelEventSendClientEvent_1 = require("./LevelEventSendClientEvent"),
    LevelEventSendGameplayEventToPlayer_1 = require("./LevelEventSendGameplayEventToPlayer"),
    LevelEventSendSceneActorsEvent_1 = require("./LevelEventSendSceneActorsEvent"),
    LevelEventSeparateCamera_1 = require("./LevelEventSeparateCamera"),
    LevelEventSetActorVisible_1 = require("./LevelEventSetActorVisible"),
    LevelEventSetAiBehaviorTree_1 = require("./LevelEventSetAiBehaviorTree"),
    LevelEventSetBattleState_1 = require("./LevelEventSetBattleState"),
    LevelEventSetClientEntityVisible_1 = require("./LevelEventSetClientEntityVisible"),
    LevelEventSetDataLayerTransition_1 = require("./LevelEventSetDataLayerTransition"),
    LevelEventSetExploreState_1 = require("./LevelEventSetExploreState"),
    LevelEventSetInteractionLockState_1 = require("./LevelEventSetInteractionLockState"),
    LevelEventSetNpcGroupPerform_1 = require("./LevelEventSetNpcGroupPerform"),
    LevelEventSetNpcPosition_1 = require("./LevelEventSetNpcPosition"),
    LevelEventSetPlayerMoveControl_1 = require("./LevelEventSetPlayerMoveControl"),
    LevelEventSetPlayerOperation_1 = require("./LevelEventSetPlayerOperation"),
    LevelEventSetRegionConfig_1 = require("./LevelEventSetRegionConfig"),
    LevelEventSetSkillButtonEffect_1 = require("./LevelEventSetSkillButtonEffect"),
    LevelEventSetSubLevelsVisible_1 = require("./LevelEventSetSubLevelsVisible"),
    LevelEventSetTeleControl_1 = require("./LevelEventSetTeleControl"),
    LevelEventSetTimeScale_1 = require("./LevelEventSetTimeScale"),
    LevelEventSettlementDungeon_1 = require("./LevelEventSettlementDungeon"),
    LevelEventSetupSeqCamera_1 = require("./LevelEventSetupSeqCamera"),
    LevelEventSetWuYinQuState_1 = require("./LevelEventSetWuYinQuState"),
    LevelEventShowPlotPhoto_1 = require("./LevelEventShowPlotPhoto"),
    LevelEventShowTargetRange_1 = require("./LevelEventShowTargetRange"),
    LevelEventSlidePerformStart_1 = require("./LevelEventSlidePerformStart"),
    LevelEventSpawnBlueprintActor_1 = require("./LevelEventSpawnBlueprintActor"),
    LevelEventSpawnDestructibleActorWithTrackCapability_1 = require(
        "./LevelEventSpawnDestructibleActorWithTrackCapability"),
    LevelEventSpawnEffect_1 = require("./LevelEventSpawnEffect"),
    LevelEventSpawnEffectV2_1 = require("./LevelEventSpawnEffectV2"),
    LevelEventSpawnTraceEffect_1 = require("./LevelEventSpawnTraceEffect"),
    LevelEventSportsState_1 = require("./LevelEventSportsState"),
    LevelEventStartMotorCruise_1 = require("./LevelEventStartMotorCruise"),
    LevelEventStartRailSlide_1 = require("./LevelEventStartRailSlide"),
    LevelEventsToggleScanSplineEffect_1 = require("./LevelEventsToggleScanSplineEffect"),
    LevelEventStopMotorCruise_1 = require("./LevelEventStopMotorCruise"),
    LevelEventStopSceneItemMove_1 = require("./LevelEventStopSceneItemMove"),
    LevelEventStopUiScreenEffect_1 = require("./LevelEventStopUiScreenEffect"),
    LevelEventSubmitQuestBehavior_1 = require("./LevelEventSubmitQuestBehavior"),
    LevelEventSwitchDataLayers_1 = require("./LevelEventSwitchDataLayers"),
    LevelEventSwitchSubLevels_1 = require("./LevelEventSwitchSubLevels"),
    LevelEventSystemFunction_1 = require("./LevelEventSystemFunction"),
    LevelEventTeleportDungeon_1 = require("./LevelEventTeleportDungeon"),
    LevelEventTetrisGameComplete_1 = require("./LevelEventTetrisGameComplete"),
    LevelEventTetrisThrowBlock_1 = require("./LevelEventTetrisThrowBlock"),
    LevelEventTetrisTriggerDelayFall_1 = require("./LevelEventTetrisTriggerDelayFall"),
    LevelEventTimeTrackControl_1 = require("./LevelEventTimeTrackControl"),
    LevelEventToggleAirWall_1 = require("./LevelEventToggleAirWall"),
    LevelEventToggleMapMarkState_1 = require("./LevelEventToggleMapMarkState"),
    LevelEventTrapDefenseChangeMiniMap_1 = require("./LevelEventTrapDefenseChangeMiniMap"),
    LevelEventTrapDefensePlayerOperationConstraint_1 = require("./LevelEventTrapDefensePlayerOperationConstraint"),
    LevelEventTriggerCameraShake_1 = require("./LevelEventTriggerCameraShake"),
    LevelEventTriggerDeadEyeMode_1 = require("./LevelEventTriggerDeadEyeMode"),
    LevelEventTriggerGamepadShake_1 = require("./LevelEventTriggerGamepadShake"),
    LevelEventTriggerSpecificScanEffect_1 = require("./LevelEventTriggerSpecificScanEffect"),
    LevelEventTriggerSystemRandomPlot_1 = require("./LevelEventTriggerSystemRandomPlot"),
    LevelEventUnlockDungeonEntry_1 = require("./LevelEventUnlockDungeonEntry"),
    LevelEventUnlockEntity_1 = require("./LevelEventUnlockEntity"),
    LevelEventUsePhantomSkill_1 = require("./LevelEventUsePhantomSkill"),
    LevelEventVehicleMoveWithPathLine_1 = require("./LevelEventVehicleMoveWithPathLine"),
    LevelEventVehiclePlayPassengerVoice_1 = require("./LevelEventVehiclePlayPassengerVoice"),
    LevelEventVehicleSprint_1 = require("./LevelEventVehicleSprint"),
    LevelEventVehicleWaterfallMove_1 = require("./LevelEventVehicleWaterfallMove"),
    LevelEventWaitSceneRefEntityPlaySequence_1 = require("./LevelEventWaitSceneRefEntityPlaySequence"),
    LevelEventWaitTime_1 = require("./LevelEventWaitTime"),
    LevelEventToggleDragActorPlay_1 = require("./LevelplayCapability/LevelEventToggleDragActorPlay"),
    LevelEventModifyActorMaterialParamBySplineProgress_1 = require(
        "./SceneActorRef/LevelEventModifyActorMaterialParamBySplineProgress"),
    LevelEventMotorSoarInWindField_1 = require("./Vehicle/LevelEventMotorSoarInWindField"),
    LevelEventVehicleSetSpeedImmediately_1 = require("./Vehicle/LevelEventVehicleSetSpeedImmediately"),
    DEFAULT = 1,
    LEVEL_1 = 4,
    LEVEL_2 = 8,
    LEVEL_MAX = 1024;
class LevelEventCenter {
    static AU() {
        this.FLe = new Map, this.VLe = new Array, this.HLe = new Map, this.jLe = new Set, this.WLe = new Map, this
            .KLe = new Map
    }
    static RegistEvents() {
        this.AU();
        var e = LevelEventCenter.QLe;
        e("PlayerLookAt", LevelEventPlayerLoockAt_1.LevelEventPlayerLoockAt), e("CameraLookAt",
                LevelEventCameraLookAtPosition_1.LevelEventCameraLookAtPosition, LEVEL_1), e("StopCameraLookAt",
                LevelEventRestoreCameraLookAtPosition_1.LevelEventRestoreCameraLookAtPosition), e(
                LevelGameplayActionsDefine_1.ActionCaptureRequest.name, LevelEventCaptureRequest_1
                .LevelEventCaptureRequest, LEVEL_2), e(LevelGameplayActionsDefine_1.ActionExecution.name,
                LevelEventExecution_1.LevelEventExecution, LEVEL_2), e(LevelGameplayActionsDefine_1.BreakWeakness
                .name, LevelEventBreakWeakness_1.LevelEventBreakWeakness, LEVEL_2), e(LevelGameplayActionsDefine_1
                .ActionSendGameplayEvent.name, LevelEventSendGameplayEventToPlayer_1
                .LevelEventSendGameplayEventToPlayer), e(LevelGameplayActionsDefine_1.ActionSubmitQuestBehavior
                .name, LevelEventSubmitQuestBehavior_1.LevelEventSubmitQuestBehavior), e(
                LevelGameplayActionsDefine_1.ActionDeliverQuestBehavior.name, LevelEventDeliverQuestBehavior_1
                .LevelEventDeliverQuestBehavior), e("Log", LevelEventLog_1.LevelEventLog), e("Wait",
                LevelEventWaitTime_1.LevelEventWaitTime, LEVEL_2, !0), e("LeisureInteract",
                LevelEventLeisureInteract_1.LevelEventLeisureInteract, LEVEL_1), e("Prompt", LevelEventPrompt_1
                .LevelEventPrompt), e("GuideTrigger", LevelEventGuideTrigger_1.LevelEventGuideTrigger, LEVEL_2, !0),
            e("CompleteGuide", LevelEventCompleteGuide_1.LevelEventCompleteGuide, LEVEL_1), e("OpenSystemBoard",
                LevelEventOpenSystem_1.LevelEventOpenSystem, LEVEL_1), e("AddBuffToEntity",
                LevelEventAddBuffToEntity_1.LevelEventAddBuffToEntity, LEVEL_1), e("AddBuffToPlayer",
                LevelEventAddBuffToPlayer_1.LevelEventAddBuffToPlayer), e("RemoveBuffFromEntity",
                LevelEventRemoveBuffFromCreature_1.LevelEventRemoveBuffFromCreature, LEVEL_1), e("SetForceLock",
                LevelEventForceLockOnSpecialTagTarget_1.LevelEventForceLockOnSpecialTagTarget), e("SetWuYinQuState",
                LevelEventSetWuYinQuState_1.LevelEventSetWuYinQuState), e("SetPlayerMoveControl",
                LevelEventSetPlayerMoveControl_1.LevelEventSetPlayerMoveControl), e("PlayEffect",
                LevelEventSpawnEffect_1.LevelEventSpawnEffect), e("PlayEffect2", LevelEventSpawnEffectV2_1
                .LevelEventSpawnEffectV2), e("ClaimLevelPlayReward", LevelEventClaimLevelPlayReward_1
                .LevelEventClaimLevelPlayReward), e("PromptQuestChapterUI", LevelEventOpenChapterUi_1
                .LevelEventOpenChapterUi), e("InterludeActions", LevelEventInterludeActions_1
                .LevelEventInterludeActions, LEVEL_1), e("AddBuffToTriggeredEntity",
                LevelEventAddBuffToTriggeredEntity_1.LevelEventAddBuffToTriggeredEntity), e("SetTime",
                LevelEventAdjustTodTime_1.LevelEventAdjustTodTime, LEVEL_1), e("SetBattleState",
                LevelEventSetBattleState_1.LevelEventSetBattleState, LEVEL_1, !0), e("WaitBattleCondition",
                LevelEventCheckBattleState_1.LevelEventCheckBattleState, LEVEL_2), e("EnableHostility",
                LevelEventEnableHostility_1.LevelEventEnableHostility, LEVEL_2), e("RunActions",
                LevelEventRunAction_1.LevelEventRunAction, LEVEL_1), e("EntityLookAt", LevelEventEntityLookAt_1
                .LevelEventEntityLookAt, LEVEL_1), e("CommonTip", LevelEventPrompt_1.LevelEventPrompt), e(
                "EndCommonTip", LevelEventEndPrompt_1.LevelEventEndPrompt), e("ClaimDungeonReward",
                LevelEventClaimDungeonReward_1.LevelEventClaimDungeonReward), e("TraceSpline",
                LevelEventSpawnTraceEffect_1.LevelEventSpawnTraceEffect), e("ToggleScanSplineEffect",
                LevelEventsToggleScanSplineEffect_1.LevelEventToggleScanSplineEffect), e("PostAkEvent",
                LevelEventPostAkEvent_1.LevelEventPostAkEvent), e("MoveSceneItem", LevelEventSceneItemMove_1
                .LevelEventSceneItemMove, LEVEL_1, !0), e("StopSceneItemMove", LevelEventStopSceneItemMove_1
                .LevelEventStopSceneItemMove), e("SendAiEvent", LevelEventSendAiEvent_1.LevelEventSendAiEvent), e(
                "UnlockDungeonEntry", LevelEventUnlockDungeonEntry_1.LevelEventUnlockDungeonEntry), e(
                "TeleportDungeon", LevelEventTeleportDungeon_1.LevelEventTeleportDungeon, DEFAULT), e(
                "LimitPlayerOperation", LevelEventAddInputTag_1.LevelEventAddInputTag), e("UnLimitPlayerOperation",
                LevelEventRefreshInputTag_1.LevelEventRefreshInputTag), e("ClientModifyTargetTag",
                LevelEventClientModifyTargetTag_1.LevelEventClientModifyTargetTag), e("FadeInScreen",
                LevelEventFadeInScreen_1.LevelEventFadeInScreen, LEVEL_1), e("FadeOutScreen",
                LevelEventFadeOutScreen_1.LevelEventFadeOutScreen, LEVEL_1), e("ChangePhantom",
                LevelEventChangeToVision_1.LevelEventChangeToVision), e("RestorePhantom",
                LevelEventRestoreFromVision_1.LevelEventRestoreFromVision), e("TakePlotPhoto",
                LevelEventShowPlotPhoto_1.LevelEventShowPlotPhoto, DEFAULT), e("OpenSimpleGameplay",
                LevelEventOpenSimpleGameplay_1.LevelEventOpenSimpleGameplay), e("SwitchSubLevels",
                LevelEventSwitchSubLevels_1.LevelEventSwitchLevels, LEVEL_1), e("ClientPreEnableSubLevels",
                LevelEventSetSubLevelsVisible_1.LevelEventSetSubLevelsVisible, LEVEL_1), e("AdjustPlayerCamera",
                LevelEventAdjustPlayerCamera_1.LevelEventAdjustPlayerCamera, LEVEL_1), e("SetSubScreenMode",
                LevelEventSeparateCamera_1.LevelEventSeparateCamera, LEVEL_1, !0), e(
                "RestorePlayerCameraAdjustment", LevelEventRestorePlayerCameraAdjustment_1
                .LevelEventRestorePlayerCameraAdjustment), e("ResetPlayerCameraFocus",
                LevelEventResetPlayerCameraFocus_1.LevelEventResetPlayerCameraFocus), e("EnterMovieCamera",
                LevelEventEnterMovieCamera_1.LevelEventEnterMovieCamera), e("ExitMovieCamera",
                LevelEventExitMovieCamera_1.LevelEventExitMovieCamera), e("UsePhantomSkill",
                LevelEventUsePhantomSkill_1.LevelEventUsePhantomSkill), e("EnterOrbitalCamera",
                LevelEventEnterOrbitalCamera_1.LevelEventEnterOrbitalCamera), e("ExitOrbitalCamera",
                LevelEventExitOrbitalCamera_1.LevelEventExitOrbitalCamera), e("EnableSplineMoveModel",
                LevelEventEnableSplineMoveModel_1.LevelEventEnableSplineMoveModel), e("SetSportsState",
                LevelEventSportsState_1.LevelEventSportsState), e("EnableActor", LevelEventSetActorVisible_1
                .LevelEventSetActorVisible), e("PlayLevelSequence", LevelEventPlayLevelSequence_1
                .LevelEventPlayLevelSequence), e("ModifyActorMaterial", LevelEventModifyActorMaterial_1
                .LevelEventModifyActorMaterial), e("SpecialOpModifyActorMaterialParamBySplineProgress",
                LevelEventModifyActorMaterialParamBySplineProgress_1
                .LevelEventModifyActorMaterialParamBySplineProgress), e("ModifyActorMedia",
                LevelEventModifyActorMedia_1.LevelEventModifyActorMedia), e("EnableAI", LevelEventEnableAi_1
                .LevelEventEnableAi), e("SetExploreState", LevelEventSetExploreState_1.LevelEventSetExploreState),
            e("ToggleAirWall", LevelEventToggleAirWall_1.LevelEventToggleAirWall), e("TriggerCameraShake",
                LevelEventTriggerCameraShake_1.LevelEventTriggerCameraShake), e("HideTargetRange",
                LevelEventHideTargetRange_1.LevelEventHideTargetRange, LEVEL_1), e("ShowTargetRange",
                LevelEventShowTargetRange_1.LevelEventShowTargetRange, LEVEL_1), e("ExitDungeon",
                LevelEventExitDungeon_1.LevelEventExitDungeon, LEVEL_1), e("ToggleMapMarkState",
                LevelEventToggleMapMarkState_1.LevelEventToggleMapMarkState, LEVEL_1), e("FocusOnMapMark",
                LevelEventFocusOnMapMark_1.LevelEventFocusOnMapMark, LEVEL_1), e("SettlementDungeon",
                LevelEventSettlementDungeon_1.LevelEventSettlementDungeon, LEVEL_1), e("AddTrialCharacter",
                LevelEventAddTrialCharacter_1.LevelEventAddTrialCharacter, LEVEL_1), e(
                "SetPlayerOperationRestriction", LevelEventSetPlayerOperation_1.LevelEventSetPlayerOperation), e(
                "ChangePhantomFormation", LevelEventChangePhantomFormation_1.LevelEventChangePhantomFormation,
                LEVEL_1), e("RestorePhantomFormation", LevelEventRestorePhantomFormation_1
                .LevelEventRestorePhantomFormation, LEVEL_1), e("ChangeEntityPrefabPerformance",
                LevelEventChangeEntityPerformanceState_1.LevelEventChangeEntityPerformanceState), e("SetJigsawItem",
                LevelEventMoveJigsawItem_1.LevelEventMoveJigsawItem), e("PlayRegisteredMontage",
                LevelEventPlayRegisteredMontage_1.LevelEventPlayRegisteredMontage, LEVEL_2, !0), e(
                "ToggleHighlightExploreUi", LevelEventHighlightExploreUi_1.LevelEventHighlightExploreUi), e(
                "SetRegionConfig", LevelEventSetRegionConfig_1.LevelEventSetRegionConfig, LEVEL_1, !0), e("Collect",
                LevelEventCollect_1.LevelEventCollect), e("PlayDynamicSettlement", LevelEventPlayDynamicSettlement_1
                .LevelEventPlayDynamicSettlement, LEVEL_1), e("SetInteractionLockState",
                LevelEventSetInteractionLockState_1.LevelEventSetInteractionLockState), e("SetTeleControl",
                LevelEventSetTeleControl_1.LevelEventSetTeleControl), e("OpenQte", LevelEventOpenQte_1
                .LevelEventOpenQte), e("Preload", LevelEventPreload_1.LevelEventPreload), e("RogueReceiveReward",
                LevelEventRogueReceiveReward_1.LevelEventRogueReceiveReward), e("SetEntityClientVisibleSave",
                LevelEventSetClientEntityVisibleSave_1.LevelEventSetClientEntityVisibleSave), e("EntityTurnTo",
                LevelEventEntityTurnTo_1.LevelEventEntityTurnTo, LEVEL_2), e("GuestOperateUiAnimation",
                LevelEventPlayGuestAnimation_1.LevelEventGuestAnimation), e("TriggerSpecificScanEffect",
                LevelEventTriggerSpecificScanEffect_1.LevelEventTriggerSpecificScanEffect), e(
                "ExecClientBattleAction", LevelEventExecClientBattleAction_1.LevelEventExecClientBattleAction), e(
                "OpenSystemFunction", LevelEventSystemFunction_1.LevelEventSystemFunction), e("StopUiScreenEffect",
                LevelEventStopUiScreenEffect_1.LevelEventStopUiScreenEffect, LEVEL_1), e("EnableKey4Func",
                LevelEventEnableKey4Func_1.LevelEventEnableKey4Func), e("TriggerSystemRandomPlot",
                LevelEventTriggerSystemRandomPlot_1.LevelEventTriggerSystemRandomPlot), e("SetEntityClientVisible",
                LevelEventSetClientEntityVisible_1.LevelEventSetClientEntityVisible), e("ClientSetPlayerPos",
                LevelEventClientSetPlayerPos_1.LevelEventClientSetPlayerPos), e("ClientVehicleTeleport",
                LevelEventClientTeleportVehicle_1.LevelEventClientTeleportVehicle), e("LockEntity",
                LevelEventLockEntity_1.LevelEventLockEntity, LEVEL_1), e("UnlockEntity", LevelEventUnlockEntity_1
                .LevelEventUnlockEntity), e("DestroySelf", LevelEventDestroySelf_1.LevelEventDestroySelf), e(
                "PlayerInput", LevelEventFakePlayerInput_1.LevelEventFakePlayerInput), e("SlideRailStart",
                LevelEventStartRailSlide_1.LevelEventStartRailSlide), e("SlidePerformStart",
                LevelEventSlidePerformStart_1.LevelEventSlidePerformStart), e("ClientChangeTeamPosition",
                LevelEventClientChangeTeamPosition_1.LevelEventClientChangeTeamPosition, LEVEL_1), e(
                "OverrideAiBehaviorTree", LevelEventSetAiBehaviorTree_1.LevelEventSetAiBehaviorTree), e(
                "RestoreAiBehaviorTree", LevelEventResetAiBehaviorTree_1.LevelEventResetAiBehaviorTree), e(
                "EnableEntityLookAt", LevelEventEnableEntityLookAt_1.LevelEventEnableEntityLookAt), e(
                "DisableEntityLookAt", LevelEventDisableEntityLookAt_1.LevelEventDisableEntityLookAt), e(
                "PlayWalkingOverlayMontage", LevelEventPlayWalkingOverlayMontage_1
                .LevelEventPlayWalkingOverlayMontage), e("CloseWalkingOverlayMontage",
                LevelEventCloseWalkingOverlayMontage_1.LevelEventCloseWalkingOverlayMontage), e(
                "NpcLeisureInteract", LevelEventNpcLeisureInteract_1.LevelEventNpcLeisureInteract), e("PlayFlow",
                LevelEventClientPlayFlow_1.LevelEventClientPlayFlow, LEVEL_1), e("ChangeEntityState",
                LevelEventChangeEntityState_1.LevelEventChangeEntityState, LEVEL_1, !0), e("ChangeSelfEntityState",
                LevelEventChangeSelfEntityState_1.LevelEventChangeSelfEntityState), e("ChangeNpcPerformState",
                LevelEventChangeNpcPerformState_1.LevelEventChangeNpcPerformState), e("SwitchDataLayers",
                LevelEventSwitchDataLayers_1.LevelEventSwitchDataLayers), e("WaitUntilLevelSequenceReachMark",
                LevelEventWaitSceneRefEntityPlaySequence_1.LevelEventWaitSceneRefEntityPlaySequence, LEVEL_1), e(
                "TriggerDeadeyeMode", LevelEventTriggerDeadEyeMode_1.LevelEventTriggerDeadEyeMode), e(
                "SendClientEvent", LevelEventSendClientEvent_1.LevelEventSendClientEvent), e("PlayerLookTowards",
                LevelEventPlayerLookTowards_1.LevelEventPlayerLookTowards), e("TetrisThrowBlock",
                LevelEventTetrisThrowBlock_1.LevelEventTetrisThrowBlock), e("TetrisGameComplete",
                LevelEventTetrisGameComplete_1.LevelEventTetrisGameComplete), e("TetrisTriggerDelayFall",
                LevelEventTetrisTriggerDelayFall_1.LevelEventTetrisTriggerDelayFall), e("EnableTakePhotoClip",
                LevelEventEnableTakePhotoClip_1.LevelEventEnableTakePhotoClip), e(LevelGameplayActionsDefine_1
                .ActionSetNpcPosition.name, LevelEventSetNpcPosition_1.LevelEventSetNpcPosition), e(
                LevelGameplayActionsDefine_1.ActionPlotInterludeAction.name, LevelEventPlotInterludeAction_1
                .LevelEventPlotInterludeAction, LEVEL_1), e(LevelGameplayActionsDefine_1.ActionSetSeqCameraTransform
                .name, LevelEventSetupSeqCamera_1.LevelEventSetupSeqCamera), e(LevelGameplayActionsDefine_1
                .ActionEnterSequenceCamera.name, LevelEventEnterSequenceCamera_1.LevelEventEnterSequenceCamera), e(
                LevelGameplayActionsDefine_1.ActionPickupDropItem.name, LevelEventPickupDropItem_1
                .LevelEventPickupDropItem, LEVEL_1, !0), e(LevelGameplayActionsDefine_1
                .ActionSpawnDestructibleActorWithTrackCapability.name,
                LevelEventSpawnDestructibleActorWithTrackCapability_1
                .LevelEventSpawnDestructibleActorWithTrackCapability), e(LevelGameplayActionsDefine_1
                .ActionTimeTrackControl.name, LevelEventTimeTrackControl_1.LevelEventTimeTrackControl, LEVEL_1), e(
                LevelGameplayActionsDefine_1.ActionInteractFan.name, LevelEventInteractFan_1.LevelEventInteractFan),
            e(LevelGameplayActionsDefine_1.ActionInteractGravityFlip.name, LevelEventInteractGravityFlip_1
                .LevelEventInteractGravityFlip), e(LevelGameplayActionsDefine_1.ActionSpawnBlueprintActor.name,
                LevelEventSpawnBlueprintActor_1.LevelEventSpawnBlueprintActor), e("PlayMontage",
                LevelEventPlayMontage_1.LevelEventPlayMontage, LEVEL_1), e("PlayBubble", LevelEventPlayBubble_1
                .LevelEventPlayBubble, LEVEL_2), e("MoveWithSpline", LevelEventMoveWithSpline_1
                .LevelEventMoveWithSpline, LEVEL_1), e("NewMoveWithSpline", LevelEventNewMoveWithSpline_1
                .LevelEventNewMoveWithSpline), e("CharacterMoveToPoint", LevelEventCharacterMove_1
                .LevelEventCharacterMove, LEVEL_1), e("VehicleEnterNpc", LevelEventEnterVehicleNpc_1
                .LevelEventEnterVehicleNpc), e("VehicleWaterfallClimbing", LevelEventVehicleWaterfallMove_1
                .LevelEventVehicleWaterfallMove, LEVEL_1), e("VehiclePlayPassengerVoice",
                LevelEventVehiclePlayPassengerVoice_1.LevelEventVehiclePlayPassengerVoice), e(
                "VehicleMoveWithPathLine", LevelEventVehicleMoveWithPathLine_1.LevelEventVehicleMoveWithPathLine),
            e("VehicleSprint", LevelEventVehicleSprint_1.LevelEventVehicleSprint), e("DriveMotorInSpecConfig",
                LevelEventDriveMotorInSpecConfig_1.LevelEventDriveMotorInSpecConfig, LEVEL_1), e(
                "VehicleSetSpeedImmediately", LevelEventVehicleSetSpeedImmediately_1
                .LevelEventVehicleSetSpeedImmediately), e("MotorSoarInWindField", LevelEventMotorSoarInWindField_1
                .LevelEventMotorSoarInWindField), Info_1.Info.IsPlayInEditor && (e("SetActorVar",
                LevelEventSetDemoActorVar_1.LevelEventSetDemoActorVar), e("RunActorCustomEvent",
                LevelEventRunDemoActorCustomEvent_1.LevelEventRunDemoActorCustomEvent)), e("BvbPlayDialog",
                LevelEventBvbPlayDialog_1.LevelEventBvbPlayDialog, LEVEL_1), e("BvbPlayerOperationConstraint",
                LevelEventBvbPlayerOperationConstraint_1.LevelEventBvbPlayerOperationConstraint, LEVEL_1), e(
                "TrapDefensePlayerOperationConstraint", LevelEventTrapDefensePlayerOperationConstraint_1
                .LevelEventTrapDefensePlayerOperationConstraint, LEVEL_1), e("CommonTip2", LevelEventCommonTip2_1
                .LevelEventCommonTip2, LEVEL_1), e("SetTimeScale", LevelEventSetTimeScale_1.LevelEventSetTimeScale),
            e("ReignsSetPropertyVisible", LevelEventReignsSetPropertyVisible_1.LevelEventReignsSetPropertyVisible),
            e("TrapDefenseChangeMiniMap", LevelEventTrapDefenseChangeMiniMap_1.LevelEventTrapDefenseChangeMiniMap),
            e("SetSkillButtonEffect", LevelEventSetSkillButtonEffect_1.LevelEventSetSkillButtonEffect), e(
                "ToggleDragActorPlay", LevelEventToggleDragActorPlay_1.LevelEventToggleDragActorPlay), e(
                "SetNpcGroupPerform", LevelEventSetNpcGroupPerform_1.LevelEventSetNpcGroupPerform), e(
                "RemoveNpcGroupPerform", LevelEventRemoveNpcGroupPerform_1.LevelEventRemoveNpcGroupPerform), e(
                "HonamiStoryInteractPickUp", LevelEventHonamiStoryInteractPickUp_1
                .LevelEventHonamiStoryInteractPickUp), e("SetDataLayerTransitions",
                LevelEventSetDataLayerTransition_1.LevelEventSetDataLayerTransition), e("EnterMovieMode",
                LevelEventEnterMovieMode_1.LevelEventEnterMovieMode, LEVEL_1), e("ExitMovieMode",
                LevelEventExitMovieMode_1.LevelEventExitMovieMode, LEVEL_1), e("PhoneSystemInteract",
                LevelEventPhoneSystemInteract_1.LevelEventPhoneSystemInteract), e("StartMotorCruise",
                LevelEventStartMotorCruise_1.LevelEventStartMotorCruise, LEVEL_1), e("StopMotorCruise",
                LevelEventStopMotorCruise_1.LevelEventStopMotorCruise, LEVEL_1), e("SendSceneActorsEvent",
                LevelEventSendSceneActorsEvent_1.LevelEventSendSceneActorsEvent, LEVEL_2, !0), e(
                "DrinksRollRoleRequirement", LevelEventDrinksRollRoleRequirement_1
                .LevelEventDrinksRollRoleRequirement), e("TriggerGamepadShake", LevelEventTriggerGamepadShake_1
                .LevelEventTriggerGamepadShake), e("ClientUnlockAchievementSystemItem",
                LevelEventClientUnlockAchievement_1.LevelEventClientUnlockAchievement), e("DestroyDynamicEntities",
                LevelEventDestroyDynamicEntities_1.LevelEventDestroyDynamicEntities, LEVEL_1), e(
                "OpenQuickHackSystem", LevelEventQuickHackCameraControl_1.LevelEventQuickHackCameraControl), e(
                "ExecBpActorFunc", LevelEventExecBpActorFunc_1.LevelEventExecBpActorFunc), e("EnableClientFunction",
                LevelEventEnableSceneItemDurabilityUI_1.LevelEventEnableSceneItemDurabilityUI)
    }
    static GetEvent(t) {
        var n = this.HLe.get(t);
        if (n) {
            if (0 < n.length) return this.jLe.has(t) ? ((e = n.pop())
                .Reset(), e) : n[0];
            if (this.WLe.has(t)) {
                var e, v = this.WLe.get(t);
                for (let e = 0; e < LEVEL_1; e++) {
                    var l = new v(e);
                    l.Type = t, n.push(l)
                }
                return GlobalData_1.GlobalData.IsPlayInEditor && (e = this.KLe.get(t) + LEVEL_1, this.KLe.set(t, e),
                    e > LEVEL_MAX) && Log_1.Log.CheckError() && Log_1.Log.Error("Level", 7, "动态扩容超上限，请检查", [
                    "Type", t
                ], ["Capacity", e]), n.pop()
            }
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 7, "事件组容量不足，建议扩容，请检查！！！", ["Type", t])
        }
    }
    static XLe(e) {
        var t;
        this.jLe.has(e.Type) && (t = this.HLe.get(e.Type)) && !t.includes(e) && t.push(e)
    }
    static AddToTickList(e, t) {
        var n = t.GroupId;
        if (e) {
            let e = this.FLe.get(n);
            e || (e = new Array, this.FLe.set(n, e)), e.includes(t) || e.push(t)
        } else this.VLe.includes(t) || this.VLe.push(t)
    }
    static RemoveEventGroup(e) {
        e = this.FLe.get(e);
        if (e)
            for (const t of e) t.Release()
    }
    static Tick(t) {
        if (void 0 !== this.VLe && void 0 !== this.FLe) {
            for (; 0 < this.VLe.length;) {
                var e, n = this.VLe.pop(),
                    v = this.FLe.get(n.GroupId);
                v && (-1 !== (e = v.indexOf(n)) && v.splice(e, 1), 0 === v.length) && this.FLe.delete(n.GroupId), n
                    .Reset(), this.XLe(n)
            }
            for (const i of this.FLe.values()) {
                var l = i.length;
                for (let e = 0; e < l; e++) {
                    var r = i[e];
                    r.Tick(t) && r.Finish()
                }
            }
        }
    }
    static IsNeedTick(e) {
        return this.jLe.has(e)
    }
    static HasAction(e) {
        return this.HLe.has(e)
    }
}(exports.LevelEventCenter = LevelEventCenter)
.HLe = void 0, LevelEventCenter.FLe = void 0, LevelEventCenter.VLe = void 0, LevelEventCenter.jLe = void 0,
    LevelEventCenter.WLe = void 0, LevelEventCenter.KLe = void 0, LevelEventCenter.QLe = (n, v, l = DEFAULT, e = !
    1) => {
        if (!LevelEventCenter.HLe.has(n)) {
            let t = void 0;
            if (e) {
                t = new Array;
                for (let e = 0; e < l; e++) {
                    var r = new v(e);
                    r.Type = n, t.push(r)
                }
            } else {
                t = new Array(l);
                for (let e = 0; e < l; e++) {
                    var i = new v(e);
                    i.Type = n, t[e] = i
                }
            }
            LevelEventCenter.HLe.set(n, t), 1 < l && (LevelEventCenter.jLe.add(n), LevelEventCenter.KLe.set(n, l), e) &&
                LevelEventCenter.WLe.set(n, v)
        }
    };
//# sourceMappingURL=LevelEventCenter.js.map
