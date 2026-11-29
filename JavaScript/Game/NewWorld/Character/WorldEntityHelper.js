"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WorldEntityHelper = exports.USE_ENTITY_POOL = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
MonsterBattleConfById_1 = require("../../../Core/Define/ConfigQuery/MonsterBattleConfById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
IEntity_1 = require("../../../UniverseEditor/Interface/IEntity");
EntityCapabilityHostComponent_1 = require("../../Capability/EntityCapabilityHostComponent");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
SceneItemElementalCoreFoundationComponent_1 = require("../../LevelGamePlay/ElementalCasket/ElementalCore/Component/SceneItemElementalCoreFoundationComponent");
SceneItemElementalWellComponent_1 = require("../../LevelGamePlay/ElementalCasket/ElementalCore/Component/SceneItemElementalWellComponent");
NpcElementalDetectableComponent_1 = require("../../LevelGamePlay/ElementalCasket/ElementalField/Component/NpcElementalDetectableComponent");
SceneItemElementalDetectableComponent_1 = require("../../LevelGamePlay/ElementalCasket/ElementalField/Component/SceneItemElementalDetectableComponent");
SceneItemElementalFieldComponent_1 = require("../../LevelGamePlay/ElementalCasket/ElementalField/Component/SceneItemElementalFieldComponent");
PlayerElementalCasketComponent_1 = require("../../LevelGamePlay/ElementalCasket/PlayerElementalCasketComponent");
PathEffectComponent_1 = require("../../LevelGamePlay/PathEffect/PathEffectComponent");
ProjectorComponent_1 = require("../../LevelGamePlay/ProjectorPuzzle/ProjectorComponent");
RbBlockComponent_1 = require("../../LevelGamePlay/RollBlock/RbBlockComponent");
RbFloorComponent_1 = require("../../LevelGamePlay/RollBlock/RbFloorComponent");
RbItemComponent_1 = require("../../LevelGamePlay/RollBlock/RbItemComponent");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
InteractionSpotComponent_1 = require("../../Module/Interaction/InteractionSpotComponent");
InteractionTipsComponent_1 = require("../../Module/Interaction/InteractionTipsComponent");
PanoramicPointComponent_1 = require("../../Module/Panoramic/PanoramicPointComponent");
BaseActorComponent_1 = require("../Common/Component/BaseActorComponent");
BaseSplineMoveComponent_1 = require("../Common/Component/BaseSplineMoveComponent");
BaseTagComponent_1 = require("../Common/Component/BaseTagComponent");
BaseUnifiedStateComponent_1 = require("../Common/Component/BaseUnifiedStateComponent");
CharacterEmotionBubbleComponent_1 = require("../Common/Component/CharacterEmotionBubbleComponent");
ClientConditionListenerComponent_1 = require("../Common/Component/ClientConditionListenerComponent");
CommonConnectComponent_1 = require("../Common/Component/CommonConnectComponent");
CustomAudioControlComponent_1 = require("../Common/Component/CustomAudioControlComponent");
DurablityComponent_1 = require("../Common/Component/DurablityComponent");
InteractItemComponent_1 = require("../Common/Component/InteractItemComponent");
LevelQteComponent_1 = require("../Common/Component/LevelQteComponent");
LevelTagComponent_1 = require("../Common/Component/LevelTagComponent");
MotorcycleRailComponent_1 = require("../Common/Component/MotorcycleRailComponent");
PerformanceComponent_1 = require("../Common/Component/PerformanceComponent");
PostProcessBridgeComponent_1 = require("../Common/Component/PostProcessBridgeComponent");
RoadNetworkNavigationComponent_1 = require("../Common/Component/RoadNetworkNavigationComponent");
SceneItemInhalationComponent_1 = require("../Common/Component/SceneItemInhalationComponent");
SubActorPerformanceComponent_1 = require("../Common/Component/SubActorPerformanceComponent");
SubMeshComponent_1 = require("../Common/Component/SubMeshComponent");
UeActorTickManageComponent_1 = require("../Common/Component/UeActorTickManageComponent");
UeComponentTickManageComponent_1 = require("../Common/Component/UeComponentTickManageComponent");
UeMovementTickManageComponent_1 = require("../Common/Component/UeMovementTickManageComponent");
UeSkeletalTickManageComponent_1 = require("../Common/Component/UeSkeletalTickManageComponent");
PawnAdsorbComponent_1 = require("../Pawn/Component/PawnAdsorbComponent");
PawnInfoManageComponent_1 = require("../Pawn/Component/PawnInfoManageComponent");
PawnInteractNewComponent_1 = require("../Pawn/Component/PawnInteractNewComponent");
PawnPerceptionComponent_1 = require("../Pawn/Component/PawnPerceptionComponent");
PawnSelfCenterComponent_1 = require("../Pawn/Component/PawnSelfCenterComponent");
PawnSensoryComponent_1 = require("../Pawn/Component/PawnSensoryComponent");
PawnSensoryInfoComponent_1 = require("../Pawn/Component/PawnSensoryInfoComponent");
OptimizationStrategyComponent_1 = require("../Pawn/OptimizationStrategy/OptimizationStrategyComponent");
PlayerAttributeComponent_1 = require("../Player/Component/PlayerAttributeComponent");
PlayerBuffComponent_1 = require("../Player/Component/PlayerBuffComponent");
PlayerConditionalPerceptionComponent_1 = require("../Player/Component/PlayerConditionalPerceptionComponent");
PlayerFlashLightComponent_1 = require("../Player/Component/PlayerFlashLightComponent");
PlayerGameplayCueComponent_1 = require("../Player/Component/PlayerGameplayCueComponent");
PlayerLifeCycleComponent_1 = require("../Player/Component/PlayerLifeCycleComponent");
PlayerSceneInteractComponent_1 = require("../Player/Component/PlayerSceneInteractComponent");
PlayerTagComponent_1 = require("../Player/Component/PlayerTagComponent");
SquadPropComponent_1 = require("../Player/Component/SquadPropComponent");
ProceduralVisualComponent_1 = require("../ProceduralVisualComponent");
AiGearStrategyComponent_1 = require("../SceneItem/AiInteraction/AiGearStrategyComponent");
AiWeaponMovementComponent_1 = require("../SceneItem/AiInteraction/AiWeaponMovementComponent");
CollectComponent_1 = require("../SceneItem/CollectComponent");
BatchBulletCasterComponent_1 = require("../SceneItem/Common/Component/BatchBulletCasterComponent");
EffectAreaComponent_1 = require("../SceneItem/Common/Component/EffectAreaComponent");
FlowerPollutionComponent_1 = require("../SceneItem/Common/Component/FlowerPollutionComponent");
GodKingFrequencyControllerComponent_1 = require("../SceneItem/Common/Component/GodKingFrequencyControllerComponent");
RenderMaskComponent_1 = require("../SceneItem/Common/Component/RenderMaskComponent");
SceneItemAiRacingMoveComponent_1 = require("../SceneItem/Common/Component/SceneItemAiRacingMoveComponent");
SceneItemAttachTargetComponent_1 = require("../SceneItem/Common/Component/SceneItemAttachTargetComponent");
SceneItemCurveControlComponent_1 = require("../SceneItem/Common/Component/SceneItemCurveControlComponent");
SceneItemDebugComponent_1 = require("../SceneItem/Common/Component/SceneItemDebugComponent");
SceneItemDynamicAttachTargetComponent_1 = require("../SceneItem/Common/Component/SceneItemDynamicAttachTargetComponent");
SceneItemExploreInteractGroupComponent_1 = require("../SceneItem/Common/Component/SceneItemExploreInteractGroupComponent");
SceneItemGraphComponent_1 = require("../SceneItem/Common/Component/SceneItemGraphComponent");
SceneItemGraphEffectComponent_1 = require("../SceneItem/Common/Component/SceneItemGraphEffectComponent");
SceneItemInteractAudioComponent_1 = require("../SceneItem/Common/Component/SceneItemInteractAudioComponent");
SceneItemMoveComponent_1 = require("../SceneItem/Common/Component/SceneItemMoveComponent");
SceneItemNoRenderPortalComponent_1 = require("../SceneItem/Common/Component/SceneItemNoRenderPortalComponent");
SceneItemPhysicalAttachComponent_1 = require("../SceneItem/Common/Component/SceneItemPhysicalAttachComponent");
SceneItemPortalComponent_1 = require("../SceneItem/Common/Component/SceneItemPortalComponent");
SceneItemProgressControlComponent_1 = require("../SceneItem/Common/Component/SceneItemProgressControlComponent");
SceneItemPropertyComponent_1 = require("../SceneItem/Common/Component/SceneItemPropertyComponent");
SceneItemStateAudioComponent_1 = require("../SceneItem/Common/Component/SceneItemStateAudioComponent");
SceneItemStateComponent_1 = require("../SceneItem/Common/Component/SceneItemStateComponent");
SceneItemTimeTrackControlComponent_1 = require("../SceneItem/Common/Component/SceneItemTimeTrackControlComponent");
SceneItemTurntableControllerComponent_1 = require("../SceneItem/Common/Component/SceneItemTurntableControllerComponent");
SmartObjectComponent_1 = require("../SceneItem/Common/Component/SmartObjectComponent");
TemplateEntitySpawnerComponent_1 = require("../SceneItem/Common/Component/TemplateEntitySpawnerComponent");
WindDirectionalSourceComponent_1 = require("../SceneItem/Common/Component/WindDirectionalSourceComponent");
DynamicPortalCreatorComponent_1 = require("../SceneItem/DynamicPortalCreatorComponent");
GamePlayElevatorComponent_1 = require("../SceneItem/Elevator/GamePlayElevatorComponent");
GamePlayHitGearComponent_1 = require("../SceneItem/GamePlayHitGearComponent");
GamePlayTreasureBoxComponent_1 = require("../SceneItem/GamePlayTreasureBoxComponent");
GamePlayWalkingPatternComponent_1 = require("../SceneItem/GamePlayWalkingPatternComponent");
SceneItemJigsawBaseComponent_1 = require("../SceneItem/Jigsaw/SceneItemJigsawBaseComponent");
SceneItemJigsawItemComponent_1 = require("../SceneItem/Jigsaw/SceneItemJigsawItemComponent");
LevelSequenceFrameEventComponent_1 = require("../SceneItem/LevelSequenceFrameEventComponent");
PathDrivenActorSpawnerComponent_1 = require("../SceneItem/PathDrivenActorSpawner/PathDrivenActorSpawnerComponent");
SceneBulletComponent_1 = require("../SceneItem/SceneBulletComponent");
SceneItemActorComponent_1 = require("../SceneItem/SceneItemActorComponent");
SceneItemAdviceComponent_1 = require("../SceneItem/SceneItemAdviceComponent");
SceneItemAiInteractionComponent_1 = require("../SceneItem/SceneItemAiInteractionComponent");
SceneItemBeamCastComponent_1 = require("../SceneItem/SceneItemBeamCastComponent");
SceneItemBeamReceiveComponent_1 = require("../SceneItem/SceneItemBeamReceiveComponent");
SceneItemBuffConsumerComponent_1 = require("../SceneItem/SceneItemBuffConsumerComponent");
SceneItemBuffProducerComponent_1 = require("../SceneItem/SceneItemBuffProducerComponent");
SceneItemCameraAlertComponent_1 = require("../SceneItem/SceneItemCameraAlertComponent");
SceneItemCaptureComponent_1 = require("../SceneItem/SceneItemCaptureComponent");
SceneItemChessmanComponent_1 = require("../SceneItem/SceneItemChessmanComponent");
SceneItemConveyorBeltComponent_1 = require("../SceneItem/SceneItemConveyorBeltComponent");
SceneItemDamageComponent_1 = require("../SceneItem/SceneItemDamageComponent");
SceneItemDollGrabMachineComponent_1 = require("../SceneItem/SceneItemDollGrabMachineComponent");
SceneItemDollGrabShowcaseComponent_1 = require("../SceneItem/SceneItemDollGrabShowcaseComponent");
SceneItemDropItemComponent_1 = require("../SceneItem/SceneItemDropItemComponent");
SceneItemEventListenerComponent_1 = require("../SceneItem/SceneItemEventListenerComponent");
SceneItemExhibitComponent_1 = require("../SceneItem/SceneItemExhibitComponent");
SceneItemExploreInteractComponent_1 = require("../SceneItem/SceneItemExploreInteractComponent");
SceneItemFanComponent_1 = require("../SceneItem/SceneItemFanComponent");
SceneItemFishingPointComponent_1 = require("../SceneItem/SceneItemFishingPointComponent");
SceneItemGravityComponent_1 = require("../SceneItem/SceneItemGravityComponent");
SceneItemGravityFlipComponent_1 = require("../SceneItem/SceneItemGravityFlipComponent");
SceneItemGuidePathComponent_1 = require("../SceneItem/SceneItemGuidePathComponent");
SceneItemHitComponent_1 = require("../SceneItem/SceneItemHitComponent");
SceneItemInhaledItemComponent_1 = require("../SceneItem/SceneItemInhaledItemComponent");
SceneItemLevitateMagnetComponent_1 = require("../SceneItem/SceneItemLevitateMagnetComponent");
SceneItemManipulatableComponent_1 = require("../SceneItem/SceneItemManipulatableComponent");
SceneItemMonsterGachaItemComponent_1 = require("../SceneItem/SceneItemMonsterGachaItemComponent");
SceneItemMovementSyncComponent_1 = require("../SceneItem/SceneItemMovementSyncComponent");
SceneItemMultiInteractionActorComponent_1 = require("../SceneItem/SceneItemMultiInteractionActorComponent");
SceneItemNearbyTrackingComponent_1 = require("../SceneItem/SceneItemNearbyTrackingComponent");
SceneItemOutletComponent_1 = require("../SceneItem/SceneItemOutletComponent");
SceneItemPickInteractComponent_1 = require("../SceneItem/SceneItemPickInteractComponent");
SceneItemProceduralMaterialComponent_1 = require("../SceneItem/SceneItemProceduralMaterialComponent");
SceneItemQuantumDoorComponent_1 = require("../SceneItem/SceneItemQuantumDoorComponent");
SceneItemQuickHackComponent_1 = require("../SceneItem/SceneItemQuickHackComponent");
SceneItemReboundComponent_1 = require("../SceneItem/SceneItemReboundComponent");
SceneItemReferenceComponent_1 = require("../SceneItem/SceneItemReferenceComponent");
SceneItemResetPositionComponent_1 = require("../SceneItem/SceneItemResetPositionComponent");
SceneItemResetSelfPositionComponent_1 = require("../SceneItem/SceneItemResetSelfPositionComponent");
SceneItemRotatorComponent_1 = require("../SceneItem/SceneItemRotatorComponent");
SceneItemSunSpiritGearComponent_1 = require("../SceneItem/SceneItemSunSpiritGearComponent");
SceneItemSunSpiritLauncherComponent_1 = require("../SceneItem/SceneItemSunSpiritLauncherComponent");
SceneItemTextComponent_1 = require("../SceneItem/SceneItemTextComponent");
SceneItemTimeScaleComponent_1 = require("../SceneItem/SceneItemTimeScaleComponent");
SceneItemTimeStopMachineComponent_1 = require("../SceneItem/SceneItemTimeStopMachineComponent");
SceneItemTrackGuideComponent_1 = require("../SceneItem/SceneItemTrackGuideComponent");
SceneItemVehicleComponent_1 = require("../SceneItem/SceneItemVehicleComponent");
SceneItemWindPipelineComponent_1 = require("../SceneItem/SceneItemWindPipelineComponent");
DragActorPlayComponent_1 = require("../SceneItem/SplineConstrainedDrag/DragActorPlayComponent");
SceneItemStreamingTriggerComponent_1 = require("../SceneItem/StreamingTrigger/SceneItemStreamingTriggerComponent");
UeSceneItemMoveTickManagerComponent_1 = require("../SceneItem/UeSceneItemMoveTickManagerComponent");
SceneItemGenericOutletComponent_1 = require("../SceneItemGenericOutletComponent");
MotorAnimationSyncComponent_1 = require("../Vehicle/Common/MotorAnimationSyncComponent");
UeVehicleMovementTickManageComponent_1 = require("../Vehicle/Common/UeVehicleMovementTickManageComponent");
VehicleAbilityComponent_1 = require("../Vehicle/Common/VehicleAbilityComponent");
VehicleActionComponent_1 = require("../Vehicle/Common/VehicleActionComponent");
VehicleActorComponent_1 = require("../Vehicle/Common/VehicleActorComponent");
VehicleAnimationComponent_1 = require("../Vehicle/Common/VehicleAnimationComponent");
VehicleAudioComponent_1 = require("../Vehicle/Common/VehicleAudioComponent");
VehicleBuffComponent_1 = require("../Vehicle/Common/VehicleBuffComponent");
VehicleCatapultComponent_1 = require("../Vehicle/Common/VehicleCatapultComponent");
VehicleFrozenComponent_1 = require("../Vehicle/Common/VehicleFrozenComponent");
VehicleGravityComponent_1 = require("../Vehicle/Common/VehicleGravityComponent");
VehicleHitComponent_1 = require("../Vehicle/Common/VehicleHitComponent");
VehicleInputComponent_1 = require("../Vehicle/Common/VehicleInputComponent");
VehicleLockOnComponent_1 = require("../Vehicle/Common/VehicleLockOnComponent");
VehicleMontageComponent_1 = require("../Vehicle/Common/VehicleMontageComponent");
VehicleMoveComponent_1 = require("../Vehicle/Common/VehicleMoveComponent");
VehicleMovementSyncComponent_1 = require("../Vehicle/Common/VehicleMovementSyncComponent");
VehiclePerformComponent_1 = require("../Vehicle/Common/VehiclePerformComponent");
VehicleSceneItemPerformComponent_1 = require("../Vehicle/Common/VehicleSceneItemPerformComponent");
VehicleSkillComponent_1 = require("../Vehicle/Common/VehicleSkillComponent");
VehicleSplineMoveComponent_1 = require("../Vehicle/Common/VehicleSplineMoveComponent");
VehicleTagComponent_1 = require("../Vehicle/Common/VehicleTagComponent");
FishingBoatDeathComponent_1 = require("../Vehicle/FishingBoat/FishingBoatDeathComponent");
FishingBoatInputComponent_1 = require("../Vehicle/FishingBoat/FishingBoatInputComponent");
FishingBoatPerformComponent_1 = require("../Vehicle/FishingBoat/FishingBoatPerformComponent");
GongduolaAudioComponent_1 = require("../Vehicle/Gongduola/GongduolaAudioComponent");
GongduolaInputComponent_1 = require("../Vehicle/Gongduola/GongduolaInputComponent");
GongduolaPerformComponent_1 = require("../Vehicle/Gongduola/GongduolaPerformComponent");
GongduolaSplineMoveComponent_1 = require("../Vehicle/Gongduola/GongduolaSplineMoveComponent");
MotorcycleActorComponent_1 = require("../Vehicle/Motorcycle/MotorcycleActorComponent");
MotorcycleAnimationComponent_1 = require("../Vehicle/Motorcycle/MotorcycleAnimationComponent");
MotorcycleAttributeComponent_1 = require("../Vehicle/Motorcycle/MotorcycleAttributeComponent");
MotorcycleAudioComponent_1 = require("../Vehicle/Motorcycle/MotorcycleAudioComponent");
MotorcycleFreezeWaterComponent_1 = require("../Vehicle/Motorcycle/MotorcycleFreezeWaterComponent");
MotorcycleInputComponent_1 = require("../Vehicle/Motorcycle/MotorcycleInputComponent");
MotorcycleMoveComponent_1 = require("../Vehicle/Motorcycle/MotorcycleMoveComponent");
MotorcycleMovementSyncComponent_1 = require("../Vehicle/Motorcycle/MotorcycleMovementSyncComponent");
MotorcycleOutlookComponent_1 = require("../Vehicle/Motorcycle/MotorcycleOutlookComponent");
MotorcyclePerformComponent_1 = require("../Vehicle/Motorcycle/MotorcyclePerformComponent");
MotorcycleRailMoveComponent_1 = require("../Vehicle/Motorcycle/MotorcycleRailMove/MotorcycleRailMoveComponent");
MotorcycleRoadwayComponent_1 = require("../Vehicle/Motorcycle/MotorcycleRoadwayComponent");
MotorcycleSplineMoveComponent_1 = require("../Vehicle/Motorcycle/MotorcycleSplineMoveComponent");
MotorcycleStrengthComponent_1 = require("../Vehicle/Motorcycle/MotorcycleStrengthComponent");
MotorcycleTimeScaleComponent_1 = require("../Vehicle/Motorcycle/MotorcycleTimeScaleComponent");
MotorcycleUiComponent_1 = require("../Vehicle/Motorcycle/MotorcycleUiComponent");
MotorcycleWaterComponent_1 = require("../Vehicle/Motorcycle/MotorcycleWaterComponent");
MotorcycleWindFieldComponent_1 = require("../Vehicle/Motorcycle/MotorcycleWindFieldComponent");
MotorcylceConfigComponent_1 = require("../Vehicle/Motorcycle/MotorcylceConfigComponent");
AnimalDeathSyncComponent_1 = require("./Animal/Component/AnimalDeathSyncComponent");
AnimalPerformComponent_1 = require("./Animal/Component/AnimalPerformComponent");
AnimalStateMachineComponent_1 = require("./Animal/Component/AnimalStateMachineComponent");
CharacterComponentPriorityDefine_1 = require("./Common/CharacterComponentPriorityDefine");
BaseDamageComponent_1 = require("./Common/Component/Abilities/BaseDamageComponent");
CharacterAbilityComponent_1 = require("./Common/Component/Abilities/CharacterAbilityComponent");
CharacterAttributeComponent_1 = require("./Common/Component/Abilities/CharacterAttributeComponent");
CharacterBuffComponent_1 = require("./Common/Component/Abilities/CharacterBuffComponent");
CharacterCustomActionComponent_1 = require("./Common/Component/Abilities/CharacterCustomActionComponent");
CharacterDamageComponent_1 = require("./Common/Component/Abilities/CharacterDamageComponent");
CharacterGameplayCueComponent_1 = require("./Common/Component/Abilities/CharacterGameplayCueComponent");
CharacterGasDebugComponent_1 = require("./Common/Component/Abilities/CharacterGasDebugComponent");
CharacterMontageComponent_1 = require("./Common/Component/Abilities/CharacterMontageComponent");
CharacterPassiveSkillComponent_1 = require("./Common/Component/Abilities/CharacterPassiveSkillComponent");
CharacterStatisticsComponent_1 = require("./Common/Component/Abilities/CharacterStatisticsComponent");
CharacterTriggerComponent_1 = require("./Common/Component/Abilities/CharacterTriggerComponent");
CharacterUnifiedStateComponent_1 = require("./Common/Component/Abilities/CharacterUnifiedStateComponent");
DecorationFollowerComponent_1 = require("./Common/Component/Abilities/Follow/DecorationFollowerComponent");
FollowShooterComponent_1 = require("./Common/Component/Abilities/Follow/FollowShooterComponent");
PlayerFollowableComponent_1 = require("./Common/Component/Abilities/Follow/PlayerFollowableComponent");
VisionBuffComponent_1 = require("./Common/Component/Abilities/VisionBuffComponent");
CharacterActionComponent_1 = require("./Common/Component/Action/CharacterActionComponent");
CharacterSwingComponent_1 = require("./Common/Component/Action/CharacterSwingComponent");
BaseCrowdAiComponent_1 = require("./Common/Component/BaseCrowdAiComponent");
BaseGravityComponent_1 = require("./Common/Component/BaseGravityComponent");
BaseGroupAiComponent_1 = require("./Common/Component/BaseGroupAiComponent");
BaseMoveComponent_1 = require("./Common/Component/BaseMoveComponent");
BaseSceneInteractComponent_1 = require("./Common/Component/BaseSceneInteractComponent");
CharacterActorComponent_1 = require("./Common/Component/CharacterActorComponent");
CharacterAiComponent_1 = require("./Common/Component/CharacterAiComponent");
CharacterAnimationComponent_1 = require("./Common/Component/CharacterAnimationComponent");
CharacterAnimationSyncComponent_1 = require("./Common/Component/CharacterAnimationSyncComponent");
CharacterAttachComponent_1 = require("./Common/Component/CharacterAttachComponent");
CharacterAudioComponent_1 = require("./Common/Component/CharacterAudioComponent");
CharacterBirthTagComponent_1 = require("./Common/Component/CharacterBirthTagComponent");
CharacterCaughtNewComponent_1 = require("./Common/Component/CharacterCaughtNewComponent");
CharacterCombatMessageComponent_1 = require("./Common/Component/CharacterCombatMessageComponent");
CharacterConfigComponent_1 = require("./Common/Component/CharacterConfigComponent");
CharacterCrowdAiComponent_1 = require("./Common/Component/CharacterCrowdAiComponent");
CharacterCustomValueComponent_1 = require("./Common/Component/CharacterCustomValueComponent");
CharacterDivingComponent_1 = require("./Common/Component/CharacterDivingComponent");
CharacterFightStateComponent_1 = require("./Common/Component/CharacterFightStateComponent");
CharacterFollowComponent_1 = require("./Common/Component/CharacterFollowComponent");
CharacterFootEffectComponent_1 = require("./Common/Component/CharacterFootEffectComponent");
CharacterGaitComponent_1 = require("./Common/Component/CharacterGaitComponent");
CharacterGlideComponent_1 = require("./Common/Component/CharacterGlideComponent");
CharacterHitComponent_1 = require("./Common/Component/CharacterHitComponent");
CharacterHoldingHandsComponent_1 = require("./Common/Component/CharacterHoldingHandsComponent");
CharacterHoverComponent_1 = require("./Common/Component/CharacterHoverComponent");
CharacterInputComponent_1 = require("./Common/Component/CharacterInputComponent");
CharacterInteractivePerformComponent_1 = require("./Common/Component/CharacterInteractivePerformComponent");
CharacterJetFlightComponent_1 = require("./Common/Component/CharacterJetFlightComponent");
CharacterLevelShootComponent_1 = require("./Common/Component/CharacterLevelShootComponent");
CharacterLinkedAnimInstComponent_1 = require("./Common/Component/CharacterLinkedAnimInstComponent");
CharacterLogicStateSyncComponent_1 = require("./Common/Component/CharacterLogicStateSyncComponent");
CharacterManipulateComponent_1 = require("./Common/Component/CharacterManipulateComponent");
CharacterManipulateInteractComponent_1 = require("./Common/Component/CharacterManipulateInteractComponent");
CharacterMeshDitherDetectComponent_1 = require("./Common/Component/CharacterMeshDitherDetectComponent");
CharacterMoveComponent_1 = require("./Common/Component/CharacterMoveComponent");
CharacterMovementSyncComponent_1 = require("./Common/Component/CharacterMovementSyncComponent");
CharacterOutlookComponent_1 = require("./Common/Component/CharacterOutlookComponent");
CharacterOverShoulderComponent_1 = require("./Common/Component/CharacterOverShoulderComponent");
CharacterPartComponent_1 = require("./Common/Component/CharacterPartComponent");
CharacterPartScanComponent_1 = require("./Common/Component/CharacterPartScanComponent");
CharacterPendulumComponent_1 = require("./Common/Component/CharacterPendulumComponent");
CharacterPhysicsAssetComponent_1 = require("./Common/Component/CharacterPhysicsAssetComponent");
CharacterPlanComponent_1 = require("./Common/Component/CharacterPlanComponent");
CharacterRoleTransitionComponent_1 = require("./Common/Component/CharacterRoleTransitionComponent");
CharacterSelfCenterComponent_1 = require("./Common/Component/CharacterSelfCenterComponent");
CharacterShieldComponent_1 = require("./Common/Component/CharacterShieldComponent");
CharacterSkinDamageComponent_1 = require("./Common/Component/CharacterSkinDamageComponent");
CharacterSpecialTagComponent_1 = require("./Common/Component/CharacterSpecialTagComponent");
CharacterSplineMoveComponent_1 = require("./Common/Component/CharacterSplineMoveComponent");
CharacterStateMachineNewComponent_1 = require("./Common/Component/CharacterStateMachineNewComponent");
CharacterSwimComponent_1 = require("./Common/Component/CharacterSwimComponent");
CharacterThrowComponent_1 = require("./Common/Component/CharacterThrowComponent");
CharacterTimeScaleComponent_1 = require("./Common/Component/CharacterTimeScaleComponent");
CharacterTrailEffectComponent_1 = require("./Common/Component/CharacterTrailEffectComponent");
CharacterWalkOnAirComponent_1 = require("./Common/Component/CharacterWalkOnAirComponent");
CharacterWalkOnWaterComponent_1 = require("./Common/Component/CharacterWalkOnWaterComponent");
CharacterWeaponComponent_1 = require("./Common/Component/CharacterWeaponComponent");
CombatValComponent_1 = require("./Common/Component/CombatValComponent");
CreatureDataComponent_1 = require("./Common/Component/CreatureDataComponent");
DangoPerformComponent_1 = require("./Common/Component/DangoPerformComponent");
ActorDebugMovementComponent_1 = require("./Common/Component/Debug/ActorDebugMovementComponent");
BaseExploreComponent_1 = require("./Common/Component/Explore/BaseExploreComponent");
CharacterExploreComponent_1 = require("./Common/Component/Explore/CharacterExploreComponent");
MotorcycleExploreComponent_1 = require("./Common/Component/Explore/MotorcycleExploreComponent");
CharacterFlowComponent_1 = require("./Common/Component/Flow/CharacterFlowComponent");
CharacterLockOnComponent_1 = require("./Common/Component/LockOn/CharacterLockOnComponent");
CharacterMorphComponent_1 = require("./Common/Component/Morph/CharacterMorphComponent");
CharacterCatapultComponent_1 = require("./Common/Component/Move/CharacterCatapultComponent");
CharacterClimbComponent_1 = require("./Common/Component/Move/CharacterClimbComponent");
CharacterFloatingComponent_1 = require("./Common/Component/Move/CharacterFloatingComponent");
CharacterFlowerFlyingComponent_1 = require("./Common/Component/Move/CharacterFlowerFlyingComponent");
CharacterKiteComponent_1 = require("./Common/Component/Move/CharacterKiteComponent");
CharacterPatrolComponent_1 = require("./Common/Component/Move/CharacterPatrolComponent");
CharacterRailSlideComponent_1 = require("./Common/Component/Move/CharacterRailSlideComponent");
CharacterRollComponent_1 = require("./Common/Component/Move/CharacterRollComponent");
CharacterSlideComponent_1 = require("./Common/Component/Move/CharacterSlideComponent");
CharacterSplineClimbComponent_1 = require("./Common/Component/Move/CharacterSplineClimbComponent");
NpcMoveComponent_1 = require("./Common/Component/NpcMoveComponent");
PawnHeadInfoComponent_1 = require("./Common/Component/PawnHeadInfoComponent");
RolePreloadComponent_1 = require("./Common/Component/RolePreloadComponent");
ScanComponent_1 = require("./Common/Component/ScanComponent");
BaseKuroFastCollisionComponent_1 = require("./Common/Component/Skill/BaseKuroFastCollisionComponent");
BaseSkillCdComponent_1 = require("./Common/Component/Skill/BaseSkillCdComponent");
BulletPatternComponent_1 = require("./Common/Component/Skill/BulletPatternComponent");
CharacterSkillCdComponent_1 = require("./Common/Component/Skill/CharacterSkillCdComponent");
CharacterSkillComponent_1 = require("./Common/Component/Skill/CharacterSkillComponent");
CharacterSkillTriggerComponent_1 = require("./Common/Component/Skill/CharacterSkillTriggerComponent");
CharacterSpecialSkillComponent_1 = require("./Common/Component/Skill/CharacterSpecialSkillComponent");
RoleKuroFastCollisionComponent_1 = require("./Common/Component/Skill/RoleKuroFastCollisionComponent");
VisionSkillComponent_1 = require("./Common/Component/Skill/VisionSkillComponent");
CharacterVisionComponent_1 = require("./Common/Component/Vision/CharacterVisionComponent");
CreateEntityData_1 = require("./CreateEntityData");
ClientTriggerComponent_1 = require("./Custom/Components/ClientTriggerComponent");
DungeonEntranceComponent_1 = require("./Custom/Components/DungeonEntranceComponent");
GrapplingHookPointComponent_1 = require("./Custom/Components/GrapplingHookPointComponent");
RangeComponent_1 = require("./Custom/Components/RangeComponent");
SafetyLocationComponent_1 = require("./Custom/Components/SafetyLocationComponent");
TriggerComponent_1 = require("./Custom/Components/TriggerComponent");
HackManagementComponent_1 = require("./Monster/Component/HackManagementComponent");
MonsterFlowComponent_1 = require("./Monster/Component/MonsterFlowComponent");
MonsterGroupAiComponent_1 = require("./Monster/Component/MonsterGroupAiComponent");
ExecutionComponent_1 = require("./Monster/Entity/Component/ExecutionComponent");
MonsterBehaviorComponent_1 = require("./Monster/Entity/Component/MonsterBehaviorComponent");
MonsterDeathComponent_1 = require("./Monster/Entity/Component/MonsterDeathComponent");
MonsterDebugComponent_1 = require("./Monster/Entity/Component/MonsterDebugComponent");
MonsterFrozenComponent_1 = require("./Monster/Entity/Component/MonsterFrozenComponent");
MonsterWeaknessComponent_1 = require("./Monster/Entity/Component/MonsterWeaknessComponent");
CommonNpcPerformComponent_1 = require("./Npc/Component/CommonNpcPerformComponent");
NpcDriveVehicleComponent_1 = require("./Npc/Component/NpcDriveVehicleComponent");
NpcFlowComponent_1 = require("./Npc/Component/NpcFlowComponent");
NpcPasserbyComponent_1 = require("./Npc/Component/NpcPasserbyComponent");
NpcPawnPassThroughComponent_1 = require("./Npc/Component/NpcPawnPassThroughComponent");
NpcPerformComponent_1 = require("./Npc/Component/NpcPerformComponent");
NpcSitOnChairComponent_1 = require("./Npc/Component/NpcSitOnChairComponent");
NpcTimetableComponent_1 = require("./Npc/Component/NpcTimetableComponent");
NpcVehiclePerformComponent_1 = require("./Npc/Component/NpcVehiclePerformComponent");
PasserbyGeneratorComponent_1 = require("./Npc/Component/PasserbyGeneratorComponent");
RoleAttributeComponent_1 = require("./Role/Component/RoleAttributeComponent");
RoleAudioComponent_1 = require("./Role/Component/RoleAudioComponent");
RoleBreakWeaknessComponent_1 = require("./Role/Component/RoleBreakWeaknessComponent");
RoleBuffComponent_1 = require("./Role/Component/RoleBuffComponent");
RoleDeathComponent_1 = require("./Role/Component/RoleDeathComponent");
RoleDriveVehicleComponent_1 = require("./Role/Component/RoleDriveVehicleComponent");
RoleElementComponent_1 = require("./Role/Component/RoleElementComponent");
RoleEnergyComponent_1 = require("./Role/Component/RoleEnergyComponent");
RoleFrozenComponent_1 = require("./Role/Component/RoleFrozenComponent");
RoleGaitComponent_1 = require("./Role/Component/RoleGaitComponent");
RoleGrowComponent_1 = require("./Role/Component/RoleGrowComponent");
RoleInhalationComponent_1 = require("./Role/Component/RoleInhalationComponent");
RoleInheritComponent_1 = require("./Role/Component/RoleInheritComponent");
RoleLinkedAnimInstComponent_1 = require("./Role/Component/RoleLinkedAnimInstComponent");
RoleLocationSafetyComponent_1 = require("./Role/Component/RoleLocationSafetyComponent");
RolePartyComponent_1 = require("./Role/Component/RolePartyComponent");
RoleQteComponent_1 = require("./Role/Component/RoleQteComponent");
RoleSceneInteractComponent_1 = require("./Role/Component/RoleSceneInteractComponent");
RoleStrengthComponent_1 = require("./Role/Component/RoleStrengthComponent");
RoleTagComponent_1 = require("./Role/Component/RoleTagComponent");
RoleTeamComponent_1 = require("./Role/Component/RoleTeamComponent");
MechaPerformComponent_1 = require("./Role/Mecha/Component/MechaPerformComponent");
SimpleNpcActorComponent_1 = require("./SimpleNpc/Component/SimpleNpcActorComponent");
SimpleNpcAnimationComponent_1 = require("./SimpleNpc/Component/SimpleNpcAnimationComponent");
ROLE_PRIORITY = 7;
GLOBAL_PRIORITY = 7;
VISION_PRIORITY = 11;
MONSTER_PRIORITY = 10;
NPC_PRIORITY = 9;
VEHICLE_PRIORITY = 11;
OTHER_PRIORITY = 8;
exports.USE_ENTITY_POOL = !0;
class WorldEntityHelper
{
    static Initialize()
    {
        return this.InitRoleSubTypeBuildFuncMap();
        this.Nor();
        this.Oor();
        this.uOS();
        this.xIc();
        this.kor();
        this.u11();
        this.yna(), !0
    }
    static InitRoleSubTypeBuildFuncMap()
    {
        return this.b9S.set(7, (e, n) => this.GetMechaExtendComponentRecord(e, n));
        this.b9S.set(8, (e, n) => this.GetFlowerExtendComponentRecord(e, n)), !0
    }
    static Clear()
    {
        return this.ComponentPriority.clear();
        this.For.clear();
        this.cOS.clear();
        this.DIc.clear();
        this.d11.clear(), !0
    }
    static CreateWorldEntity(e)
    {
        var n = e.EntityData;
        let o = -1n;
        t = void 0;
        switch (n.zHn)
        {
            case Protocol_1.Aki.Protocol.kks.Proto_Monster:
                if (e.Priority = MONSTER_PRIORITY; this.GetMonsterComponentRecord(e)) break;
                return;
            case Protocol_1.Aki.Protocol.kks.X4S:
                e.Priority = ROLE_PRIORITY;
                var r = n.oys || 0;
                m = e.ComponentDataMap.get("oI_")?.oI_?.fI_ ?? !1;
                if (m)
                {
                    if (!this.GetAutoRoleComponentRecord(e)) return
                }
                else if (!this.GetRoleComponentRecord(e)) return;
                if (this.GetExtendRoleComponentRecord(e, r, m)) break;
                return;
            case Protocol_1.Aki.Protocol.kks.Proto_Vision:
                if (e.Priority = VISION_PRIORITY; this.GetVisionComponentRecord(e)) break;
                return;
            case Protocol_1.Aki.Protocol.kks.Proto_Animal:
                if (e.Priority = OTHER_PRIORITY; this.GetAnimalComponentRecord(e)) break;
                return;
            case Protocol_1.Aki.Protocol.kks.Proto_Custom:
                if (e.Priority = OTHER_PRIORITY; this.GetCustomComponentRecord(e)) break;
                return;
            case Protocol_1.Aki.Protocol.kks.Proto_PlayerEntity:
                if (e.Priority = GLOBAL_PRIORITY; this.GetPlayerComponentRecord(e)) break;
                return;
            case Protocol_1.Aki.Protocol.kks.Proto_SceneEntity:
                if (e.Priority = GLOBAL_PRIORITY; this.GetSceneEntityComponentRecord(e)) break;
                return;
            case Protocol_1.Aki.Protocol.kks.oVS:
                e.Priority = NPC_PRIORITY;
                r = n.oys || 0;
                if (this.dOS(e))
                {
                    if (!this.GetNpcComponentRecord(e)) return;
                    o = e.ComponentsKey
                }
                else
                {
                    switch (r)
                    {
                        case 1:
                            this.Hor && (t = ControllerHolder_1.ControllerHolder.CharacterController.SpawnEntity(this.Hor); o = this.Hor);
                            break;
                        case 2:
                            this.jor && (t = ControllerHolder_1.ControllerHolder.CharacterController.SpawnEntity(this.jor); o = this.jor);
                            break;
                        case 3:
                            this.w4l && (t = ControllerHolder_1.ControllerHolder.CharacterController.SpawnEntity(this.w4l); o = this.w4l);
                            break;
                        case 4:
                            this.Cn1 && (t = ControllerHolder_1.ControllerHolder.CharacterController.SpawnEntity(this.Cn1); o = this.Cn1);
                            break;
                        default:
                            this.Wor && (t = ControllerHolder_1.ControllerHolder.CharacterController.SpawnEntity(this.Wor); o = this.Wor)
                    }
                    if (t) e.ComponentsKey = o;
                    this.Kor(e);
                    else
                    {
                        if (!this.GetNpcComponentRecord(e)) return;
                        o = e.ComponentsKey
                    }
                }
                break;
            case Protocol_1.Aki.Protocol.kks.Proto_SceneItem:
                if (e.Priority = OTHER_PRIORITY; this.GetSceneItemComponentRecord(e)) break;
                return;
            case Protocol_1.Aki.Protocol.kks.HI_:
                if (e.Priority = VEHICLE_PRIORITY; this.GetVehicleComponentRecord(e)) break;
                return
        }
        if (o = e.ComponentsKey; t = t || ControllerHolder_1.ControllerHolder.CharacterController.SpawnEntity(o))
        {
            if (!ControllerHolder_1.ControllerHolder.CharacterController.Respawn(t, t.Entity, e.Priority, e)) return
        }
        else t = ControllerHolder_1.ControllerHolder.CharacterController.CreateEntity(o, e);
        return t
    }
    static Destroy(e)
    {
        if (exports.USE_ENTITY_POOL)
        {
            var n = e.Entity.GetComponent(0);
            if (n.IsNpc() && !this.mOS(e)) switch (n.GetSubEntityType())
            {
                case 1:
                    this.Hor = n.GetComponentKey();
                    break;
                case 2:
                    this.jor = n.GetComponentKey();
                    break;
                case 3:
                    this.w4l = n.GetComponentKey();
                    break;
                case 4:
                    this.Cn1 = n.GetComponentKey();
                    break;
                default:
                    this.Wor = n.GetComponentKey()
            }
            return ControllerHolder_1.ControllerHolder.CharacterController.DestroyToLru(e) ? !0 : !1
        }
        return !!ControllerHolder_1.ControllerHolder.CharacterController.Destroy(e)
    }
    static GetMonsterComponentRecord(e)
    {
        if (!e.AddComponent(CreatureDataComponent_1.CreatureDataComponent)) return !1;
        if (!e.AddComponent(CharacterActorComponent_1.CharacterActorComponent)) return !1;
        if (!e.AddComponent(CharacterLogicStateSyncComponent_1.CharacterLogicStateSyncComponent)) return !1;
        if (!e.AddComponent(CharacterEmotionBubbleComponent_1.CharacterEmotionBubbleComponent)) return !1;
        if (!e.AddComponent(CharacterBirthTagComponent_1.CharacterBirthTagComponent)) return !1;
        if (!e.AddComponent(CharacterStateMachineNewComponent_1.CharacterStateMachineNewComponent)) return !1;
        if (!e.AddComponent(PawnSensoryInfoComponent_1.PawnSensoryInfoComponent)) return !1;
        if (!e.AddComponent(CharacterAbilityComponent_1.CharacterAbilityComponent)) return !1;
        if (!e.AddComponent(CharacterAttributeComponent_1.CharacterAttributeComponent)) return !1;
        if (CreateEntityData_1.CreateEntityData.IsFollowShooter(e) && !e.AddComponent(CharacterSkillCdComponent_1.CharacterSkillCdComponent)) return !1;
        if (!e.AddComponent(CharacterBuffComponent_1.CharacterBuffComponent)) return !1;
        if (!e.AddComponent(CharacterGameplayCueComponent_1.CharacterGameplayCueComponent)) return !1;
        if (Info_1.Info.IsBuildDevelopmentOrDebug)
        {
            if (!e.AddComponent(CharacterGasDebugComponent_1.CharacterGasDebugComponent)) return !1;
            if (!e.AddComponent(CharacterStatisticsComponent_1.CharacterStatisticsComponent)) return !1;
            if (!e.AddComponent(ActorDebugMovementComponent_1.ActorDebugMovementComponent)) return !1
        }
        if (!e.AddComponent(CharacterUnifiedStateComponent_1.CharacterUnifiedStateComponent)) return !1;
        if (!e.AddComponent(CharacterFightStateComponent_1.CharacterFightStateComponent)) return !1;
        if (!e.AddComponent(CharacterTriggerComponent_1.CharacterTriggerComponent)) return !1;
        if (!e.AddComponent(CharacterMontageComponent_1.CharacterMontageComponent)) return !1;
        if (!e.AddComponent(CharacterDamageComponent_1.CharacterDamageComponent)) return !1;
        if (!e.AddComponent(MonsterFrozenComponent_1.MonsterFrozenComponent)) return !1;
        if (!e.AddComponent(CharacterShieldComponent_1.CharacterShieldComponent)) return !1;
        if (!e.AddComponent(LevelTagComponent_1.LevelTagComponent)) return !1;
        if (!e.AddComponent(MonsterDeathComponent_1.MonsterDeathComponent)) return !1;
        if (!e.AddComponent(MonsterDebugComponent_1.MonsterDebugComponent)) return !1;
        if (!e.AddComponent(CharacterAnimationComponent_1.CharacterAnimationComponent)) return !1;
        if (!e.AddComponent(CharacterMoveComponent_1.CharacterMoveComponent)) return !1;
        if (!e.AddComponent(BaseGravityComponent_1.BaseGravityComponent)) return !1;
        if (!e.AddComponent(CharacterSelfCenterComponent_1.CharacterSelfCenterComponent)) return !1;
        if (!e.AddComponent(CharacterMovementSyncComponent_1.CharacterMovementSyncComponent)) return !1;
        if (!e.AddComponent(CharacterAnimationSyncComponent_1.CharacterAnimationSyncComponent)) return !1;
        if (!e.AddComponent(CharacterRoleTransitionComponent_1.CharacterRoleTransitionComponent)) return !1;
        if (!e.AddComponent(CharacterSkillComponent_1.CharacterSkillComponent)) return !1;
        if (!e.AddComponent(CharacterCustomValueComponent_1.CharacterCustomValueComponent)) return !1;
        if (!e.AddComponent(CharacterPassiveSkillComponent_1.CharacterPassiveSkillComponent)) return !1;
        if (!e.AddComponent(CharacterSkillTriggerComponent_1.CharacterSkillTriggerComponent)) return !1;
        if (!e.AddComponent(CharacterSpecialSkillComponent_1.CharacterSpecialSkillComponent)) return !1;
        if (!e.AddComponent(BulletPatternComponent_1.BulletPatternComponent)) return !1;
        if (!e.AddComponent(BaseKuroFastCollisionComponent_1.BaseKuroFastCollisionComponent)) return !1;
        if (!e.AddComponent(CharacterAiComponent_1.CharacterAiComponent)) return !1;
        if (!e.AddComponent(MonsterGroupAiComponent_1.MonsterGroupAiComponent)) return !1;
        if (!e.AddComponent(CharacterFollowComponent_1.CharacterFollowComponent)) return !1;
        if (!e.AddComponent(CharacterHitComponent_1.CharacterHitComponent)) return !1;
        if (!e.AddComponent(CharacterTimeScaleComponent_1.CharacterTimeScaleComponent)) return !1;
        if (!e.AddComponent(PawnPerceptionComponent_1.PawnPerceptionComponent)) return !1;
        if (!e.AddComponent(MonsterBehaviorComponent_1.MonsterBehaviorComponent)) return !1;
        if (!e.AddComponent(CharacterWeaponComponent_1.CharacterWeaponComponent)) return !1;
        if (!e.AddComponent(UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent)) return !1;
        if (!e.AddComponent(CharacterCaughtNewComponent_1.CharacterCaughtNewComponent)) return !1;
        if (!e.AddComponent(UeMovementTickManageComponent_1.UeMovementTickManageComponent)) return !1;
        if (!e.AddComponent(UeActorTickManageComponent_1.UeActorTickManageComponent)) return !1;
        if (GlobalData_1.GlobalData.IsPlayInEditor)
        {
            if (!e.AddComponent(UeComponentTickManageComponent_1.UeComponentTickManageComponent)) return !1;
            e.SetParam(UeComponentTickManageComponent_1.UeComponentTickManageComponent, UE.TsCharacterDebugComponent_C.StaticClass())
        }
        if (!e.AddComponent(CharacterPartComponent_1.CharacterPartComponent)) return !1;
        if (!e.AddComponent(CharacterPartScanComponent_1.CharacterPartScanComponent)) return !1;
        if (CreateEntityData_1.CreateEntityData.HasScanInfo(e) && !e.AddComponent(ScanComponent_1.ScanComponent)) return !1;
        if (!e.AddComponent(CharacterAudioComponent_1.CharacterAudioComponent)) return !1;
        if (!e.AddComponent(CharacterSwimComponent_1.CharacterSwimComponent)) return !1;
        if (!e.AddComponent(CharacterWalkOnWaterComponent_1.CharacterWalkOnWaterComponent)) return !1;
        var n = CreateEntityData_1.CreateEntityData.GetAnimalComponentConfig(e);
        if (n)
        {
            if (!e.AddComponent(AnimalStateMachineComponent_1.AnimalStateMachineComponent)) return !1;
            if (!e.AddComponent(AnimalPerformComponent_1.AnimalPerformComponent)) return !1;
            e.SetParam(AnimalPerformComponent_1.AnimalPerformComponent, n)
        }
        if (!e.AddComponent(PawnInteractNewComponent_1.PawnInteractNewComponent)) return !1;
        if (!e.AddComponent(InteractionSpotComponent_1.InteractionSpotComponent)) return !1;
        do {
            if (ModelManager_1.ModelManager.GameModeModel.IsMulti) break;
            var o = CreateEntityData_1.CreateEntityData.GetMonsterComponent(e)?.FightConfigId;
            if (!o) break;
            o = MonsterBattleConfById_1.configMonsterBattleConfById.GetConfig(o);
            if (!o || 0 === o.ExecutionId.length) break;
            if (!e.AddComponent(ExecutionComponent_1.ExecutionComponent)) return !1
        } while (0);
        if (!e.AddComponent(MonsterWeaknessComponent_1.MonsterWeaknessComponent)) return !1;
        if (CreateEntityData_1.CreateEntityData.IsFollowShooter(e) && !e.AddComponent(FollowShooterComponent_1.FollowShooterComponent)) return !1;
        if (!e.AddComponent(PawnInfoManageComponent_1.PawnInfoManageComponent)) return !1;
        if (!e.AddComponent(PawnHeadInfoComponent_1.PawnHeadInfoComponent)) return !1;
        if (!e.AddComponent(MonsterFlowComponent_1.MonsterFlowComponent)) return !1;
        if (!e.AddComponent(CharacterPatrolComponent_1.CharacterPatrolComponent)) return !1;
        if (!e.AddComponent(CharacterAttachComponent_1.CharacterAttachComponent)) return !1;
        if (!e.AddComponent(CharacterMorphComponent_1.CharacterMorphComponent)) return !1;
        if (!e.AddComponent(CharacterHoldingHandsComponent_1.CharacterHoldingHandsComponent)) return !1;
        if (!e.AddComponent(NpcSitOnChairComponent_1.NpcSitOnChairComponent)) return !1;
        if (CreateEntityData_1.CreateEntityData.IsMonsterInAiGroup(e) && !e.AddComponent(BaseCrowdAiComponent_1.BaseCrowdAiComponent)) return !1;
        if (CreateEntityData_1.CreateEntityData.IsMonsterSpecialInteract(e, "SwordRiding"))
        {
            if (!e.AddComponent(CharacterRailSlideComponent_1.CharacterRailSlideComponent)) return !1;
            if (!e.AddComponent(CharacterLinkedAnimInstComponent_1.CharacterLinkedAnimInstComponent)) return !1
        }
        if (CreateEntityData_1.CreateEntityData.IsMonsterSpecialInteract(e, "GazePerform") && !e.AddComponent(CharacterCustomActionComponent_1.CharacterCustomActionComponent)) return !1;
        if (CreateEntityData_1.CreateEntityData.IsMonsterSpecialInteract(e, "Hook"))
        {
            if (!e.AddComponent(BaseExploreComponent_1.BaseExploreComponent)) return !1;
            if (!e.AddComponent(BaseSceneInteractComponent_1.BaseSceneInteractComponent)) return !1;
            if (!e.AddComponent(CharacterKiteComponent_1.CharacterKiteComponent)) return !1
        }
        if (CreateEntityData_1.CreateEntityData.IsMonsterSpecialInteract(e, "WallRun") && !e.AddComponent(CharacterSplineClimbComponent_1.CharacterSplineClimbComponent)) return !1;
        if (!e.AddComponent(CharacterTrailEffectComponent_1.CharacterTrailEffectComponent)) return !1;
        if (!e.AddComponent(CharacterCombatMessageComponent_1.CharacterCombatMessageComponent)) return !1;
        if (4 === CreateEntityData_1.CreateEntityData.GetBaseInfo(e)?.Category.MonsterMatchType)
        {
            if (!e.AddComponent(CharacterGaitComponent_1.CharacterGaitComponent)) return !1;
            if (!e.AddComponent(SubMeshComponent_1.SubMeshComponent)) return !1
        }
        return this.UIc(e; this.Ina), !!e.AddComponent(RolePreloadComponent_1.RolePreloadComponent)
    }
    static GetRoleComponentRecord(e)
    {
        if (!e.AddComponent(CreatureDataComponent_1.CreatureDataComponent)) return !1;
        if (!e.AddComponent(CharacterActorComponent_1.CharacterActorComponent)) return !1;
        if (!e.AddComponent(CharacterLogicStateSyncComponent_1.CharacterLogicStateSyncComponent)) return !1;
        if (!e.AddComponent(PawnSensoryInfoComponent_1.PawnSensoryInfoComponent)) return !1;
        if (!e.AddComponent(RoleDriveVehicleComponent_1.RoleDriveVehicleComponent)) return !1;
        if (!e.AddComponent(CharacterStateMachineNewComponent_1.CharacterStateMachineNewComponent)) return !1;
        if (!e.AddComponent(CharacterAbilityComponent_1.CharacterAbilityComponent)) return !1;
        if (!e.AddComponent(RoleGrowComponent_1.RoleGrowComponent)) return !1;
        if (!e.AddComponent(RoleAttributeComponent_1.RoleAttributeComponent)) return !1;
        if (!e.AddComponent(CharacterSkillCdComponent_1.CharacterSkillCdComponent)) return !1;
        if (!e.AddComponent(RoleBuffComponent_1.RoleBuffComponent)) return !1;
        if (!e.AddComponent(CharacterGameplayCueComponent_1.CharacterGameplayCueComponent)) return !1;
        if (Info_1.Info.IsBuildDevelopmentOrDebug)
        {
            if (!e.AddComponent(CharacterGasDebugComponent_1.CharacterGasDebugComponent)) return !1;
            if (!e.AddComponent(CharacterStatisticsComponent_1.CharacterStatisticsComponent)) return !1;
            if (!e.AddComponent(ActorDebugMovementComponent_1.ActorDebugMovementComponent)) return !1
        }
        if (!e.AddComponent(CharacterUnifiedStateComponent_1.CharacterUnifiedStateComponent)) return !1;
        if (!e.AddComponent(CharacterTriggerComponent_1.CharacterTriggerComponent)) return !1;
        if (!e.AddComponent(CharacterMontageComponent_1.CharacterMontageComponent)) return !1;
        if (!e.AddComponent(CharacterDamageComponent_1.CharacterDamageComponent)) return !1;
        if (!e.AddComponent(RoleFrozenComponent_1.RoleFrozenComponent)) return !1;
        if (!e.AddComponent(CharacterShieldComponent_1.CharacterShieldComponent)) return !1;
        if (!e.AddComponent(CombatValComponent_1.CombatValComponent)) return !1;
        if (!e.AddComponent(RoleTagComponent_1.RoleTagComponent)) return !1;
        if (!e.AddComponent(RoleElementComponent_1.RoleElementComponent)) return !1;
        if (!e.AddComponent(RoleInheritComponent_1.RoleInheritComponent)) return !1;
        if (!e.AddComponent(RoleTeamComponent_1.RoleTeamComponent)) return !1;
        if (!e.AddComponent(RoleStrengthComponent_1.RoleStrengthComponent)) return !1;
        if (!e.AddComponent(PawnHeadInfoComponent_1.PawnHeadInfoComponent)) return !1;
        if (!e.AddComponent(CharacterSkillComponent_1.CharacterSkillComponent)) return !1;
        if (!e.AddComponent(CharacterSpecialTagComponent_1.CharacterSpecialTagComponent)) return !1;
        if (!e.AddComponent(CharacterCustomValueComponent_1.CharacterCustomValueComponent)) return !1;
        if (!e.AddComponent(CharacterPassiveSkillComponent_1.CharacterPassiveSkillComponent)) return !1;
        if (!e.AddComponent(CharacterSkillTriggerComponent_1.CharacterSkillTriggerComponent)) return !1;
        if (!e.AddComponent(CharacterSpecialSkillComponent_1.CharacterSpecialSkillComponent)) return !1;
        if (!e.AddComponent(RoleKuroFastCollisionComponent_1.RoleKuroFastCollisionComponent)) return !1;
        if (!e.AddComponent(RoleDeathComponent_1.RoleDeathComponent)) return !1;
        if (!e.AddComponent(RoleEnergyComponent_1.RoleEnergyComponent)) return !1;
        if (!e.AddComponent(CharacterAnimationComponent_1.CharacterAnimationComponent)) return !1;
        if (!e.AddComponent(RoleLinkedAnimInstComponent_1.RoleLinkedAnimInstComponent)) return !1;
        if (!e.AddComponent(CharacterMoveComponent_1.CharacterMoveComponent)) return !1;
        if (!e.AddComponent(BaseGravityComponent_1.BaseGravityComponent)) return !1;
        if (!e.AddComponent(CharacterSelfCenterComponent_1.CharacterSelfCenterComponent)) return !1;
        if (!e.AddComponent(CharacterPendulumComponent_1.CharacterPendulumComponent)) return !1;
        if (!e.AddComponent(CharacterThrowComponent_1.CharacterThrowComponent)) return !1;
        if (!e.AddComponent(CharacterCaughtNewComponent_1.CharacterCaughtNewComponent)) return !1;
        if (!e.AddComponent(RoleGaitComponent_1.RoleGaitComponent)) return !1;
        if (!e.AddComponent(CharacterInputComponent_1.CharacterInputComponent)) return !1;
        if (!e.AddComponent(CharacterSplineMoveComponent_1.CharacterSplineMoveComponent)) return !1;
        if (!e.AddComponent(CharacterMovementSyncComponent_1.CharacterMovementSyncComponent)) return !1;
        if (!e.AddComponent(CharacterAnimationSyncComponent_1.CharacterAnimationSyncComponent)) return !1;
        if (!e.AddComponent(CharacterWeaponComponent_1.CharacterWeaponComponent)) return !1;
        if (!e.AddComponent(RoleSceneInteractComponent_1.RoleSceneInteractComponent)) return !1;
        if (!e.AddComponent(CharacterLockOnComponent_1.CharacterLockOnComponent)) return !1;
        if (!e.AddComponent(CharacterFollowComponent_1.CharacterFollowComponent)) return !1;
        if (!e.AddComponent(CharacterManipulateComponent_1.CharacterManipulateComponent)) return !1;
        if (!e.AddComponent(CharacterManipulateInteractComponent_1.CharacterManipulateInteractComponent)) return !1;
        if (!e.AddComponent(CharacterLevelShootComponent_1.CharacterLevelShootComponent)) return !1;
        if (!e.AddComponent(CharacterExploreComponent_1.CharacterExploreComponent)) return !1;
        if (!e.AddComponent(CharacterHitComponent_1.CharacterHitComponent)) return !1;
        if (!e.AddComponent(RoleQteComponent_1.RoleQteComponent)) return !1;
        if (!e.AddComponent(RoleBreakWeaknessComponent_1.RoleBreakWeaknessComponent)) return !1;
        if (!e.AddComponent(CharacterTimeScaleComponent_1.CharacterTimeScaleComponent)) return !1;
        if (!e.AddComponent(CharacterSwimComponent_1.CharacterSwimComponent)) return !1;
        if (!e.AddComponent(CharacterDivingComponent_1.CharacterDivingComponent)) return !1;
        if (!e.AddComponent(CharacterFloatingComponent_1.CharacterFloatingComponent)) return !1;
        if (!e.AddComponent(CharacterWalkOnWaterComponent_1.CharacterWalkOnWaterComponent)) return !1;
        if (!e.AddComponent(CharacterWalkOnAirComponent_1.CharacterWalkOnAirComponent)) return !1;
        if (!e.AddComponent(CharacterClimbComponent_1.CharacterClimbComponent)) return !1;
        if (!e.AddComponent(CharacterGlideComponent_1.CharacterGlideComponent)) return !1;
        if (!e.AddComponent(CharacterSlideComponent_1.CharacterSlideComponent)) return !1;
        if (!e.AddComponent(CharacterRailSlideComponent_1.CharacterRailSlideComponent)) return !1;
        if (!e.AddComponent(CharacterCatapultComponent_1.CharacterCatapultComponent)) return !1;
        if (!e.AddComponent(CharacterRollComponent_1.CharacterRollComponent)) return !1;
        if (!e.AddComponent(CharacterKiteComponent_1.CharacterKiteComponent)) return !1;
        if (!e.AddComponent(CharacterActionComponent_1.CharacterActionComponent)) return !1;
        if (!e.AddComponent(CharacterCustomActionComponent_1.CharacterCustomActionComponent)) return !1;
        if (!e.AddComponent(CharacterHoldingHandsComponent_1.CharacterHoldingHandsComponent)) return !1;
        if (!e.AddComponent(CharacterSplineClimbComponent_1.CharacterSplineClimbComponent)) return !1;
        if (!e.AddComponent(UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent)) return !1;
        if (!e.AddComponent(UeMovementTickManageComponent_1.UeMovementTickManageComponent)) return !1;
        if (!e.AddComponent(UeActorTickManageComponent_1.UeActorTickManageComponent)) return !1;
        if (!e.AddComponent(CharacterInteractivePerformComponent_1.CharacterInteractivePerformComponent)) return !1;
        if (GlobalData_1.GlobalData.IsPlayInEditor)
        {
            if (!e.AddComponent(UeComponentTickManageComponent_1.UeComponentTickManageComponent)) return !1;
            e.SetParam(UeComponentTickManageComponent_1.UeComponentTickManageComponent, UE.TsCharacterDebugComponent_C.StaticClass())
        }
        if (!e.AddComponent(CharacterAiComponent_1.CharacterAiComponent)) return !1;
        if (!e.AddComponent(RoleAudioComponent_1.RoleAudioComponent)) return !1;
        if (!e.AddComponent(CharacterOutlookComponent_1.CharacterOutlookComponent)) return !1;
        if (!e.AddComponent(CharacterSwingComponent_1.CharacterSwingComponent)) return !1;
        if (!e.AddComponent(RoleLocationSafetyComponent_1.RoleLocationSafetyComponent)) return !1;
        if (!e.AddComponent(CharacterVisionComponent_1.CharacterVisionComponent)) return !1;
        if (!e.AddComponent(CharacterPhysicsAssetComponent_1.CharacterPhysicsAssetComponent)) return !1;
        if (!e.AddComponent(CharacterFootEffectComponent_1.CharacterFootEffectComponent)) return !1;
        if (e.AddComponent(CharacterSkinDamageComponent_1.CharacterSkinDamageComponent)) return !!e.AddComponent(RolePartyComponent_1.RolePartyComponent) && !!e.AddComponent(CharacterCrowdAiComponent_1.CharacterCrowdAiComponent) && !!(e.AddComponent(CharacterMorphComponent_1.CharacterMorphComponent) && e.AddComponent(CharacterMeshDitherDetectComponent_1.CharacterMeshDitherDetectComponent) && e.AddComponent(CharacterOverShoulderComponent_1.CharacterOverShoulderComponent) && e.AddComponent(CharacterCombatMessageComponent_1.CharacterCombatMessageComponent) && e.AddComponent(RolePreloadComponent_1.RolePreloadComponent) && e.AddComponent(SubMeshComponent_1.SubMeshComponent) && e.AddComponent(RoleInhalationComponent_1.RoleInhalationComponent)) && (e.RegisterToGameBudgetController = !0);
        return !1
    }
    static GetExtendRoleComponentRecord(e, n, o)
    {
        for (var [t, r] of this.b9S)
            if (0 != (n & 1 << t) && !r(e, o)) return !1;
        return !0
    }
    static GetMechaExtendComponentRecord(e, n)
    {
        return !!(e.AddComponent(MechaPerformComponent_1.MechaPerformComponent) && e.AddComponent(CharacterHoverComponent_1.CharacterHoverComponent) && e.AddComponent(CharacterJetFlightComponent_1.CharacterJetFlightComponent) && e.AddComponent(CharacterConfigComponent_1.CharacterConfigComponent))
    }
    static GetFlowerExtendComponentRecord(e, n)
    {
        return !!e.AddComponent(CharacterConfigComponent_1.CharacterConfigComponent) && !!e.AddComponent(CharacterFlowerFlyingComponent_1.CharacterFlowerFlyingComponent)
    }
    static GetAutoRoleComponentRecord(e)
    {
        if (!e.AddComponent(CreatureDataComponent_1.CreatureDataComponent)) return !1;
        if (!e.AddComponent(CharacterActorComponent_1.CharacterActorComponent)) return !1;
        if (!e.AddComponent(CharacterLogicStateSyncComponent_1.CharacterLogicStateSyncComponent)) return !1;
        if (!e.AddComponent(CharacterStateMachineNewComponent_1.CharacterStateMachineNewComponent)) return !1;
        if (!e.AddComponent(CharacterAbilityComponent_1.CharacterAbilityComponent)) return !1;
        if (!e.AddComponent(RoleGrowComponent_1.RoleGrowComponent)) return !1;
        if (!e.AddComponent(RoleAttributeComponent_1.RoleAttributeComponent)) return !1;
        if (!e.AddComponent(RoleBuffComponent_1.RoleBuffComponent)) return !1;
        if (!e.AddComponent(CharacterGameplayCueComponent_1.CharacterGameplayCueComponent)) return !1;
        if (Info_1.Info.IsBuildDevelopmentOrDebug)
        {
            if (!e.AddComponent(ActorDebugMovementComponent_1.ActorDebugMovementComponent)) return !1;
            if (!e.AddComponent(CharacterGasDebugComponent_1.CharacterGasDebugComponent)) return !1;
            if (!e.AddComponent(CharacterStatisticsComponent_1.CharacterStatisticsComponent)) return !1
        }
        if (!e.AddComponent(CharacterUnifiedStateComponent_1.CharacterUnifiedStateComponent)) return !1;
        if (!e.AddComponent(CharacterFightStateComponent_1.CharacterFightStateComponent)) return !1;
        if (!e.AddComponent(CharacterTriggerComponent_1.CharacterTriggerComponent)) return !1;
        if (!e.AddComponent(CharacterMontageComponent_1.CharacterMontageComponent)) return !1;
        if (!e.AddComponent(CharacterDamageComponent_1.CharacterDamageComponent)) return !1;
        if (!e.AddComponent(MonsterFrozenComponent_1.MonsterFrozenComponent)) return !1;
        if (!e.AddComponent(CharacterShieldComponent_1.CharacterShieldComponent)) return !1;
        if (!e.AddComponent(RoleTagComponent_1.RoleTagComponent)) return !1;
        if (!e.AddComponent(RoleDeathComponent_1.RoleDeathComponent)) return !1;
        if (!e.AddComponent(CharacterSkillComponent_1.CharacterSkillComponent)) return !1;
        if (!e.AddComponent(CharacterCustomValueComponent_1.CharacterCustomValueComponent)) return !1;
        if (!e.AddComponent(CharacterPassiveSkillComponent_1.CharacterPassiveSkillComponent)) return !1;
        if (!e.AddComponent(BaseSkillCdComponent_1.BaseSkillCdComponent)) return !1;
        if (!e.AddComponent(CharacterSkillTriggerComponent_1.CharacterSkillTriggerComponent)) return !1;
        if (!e.AddComponent(CharacterSpecialSkillComponent_1.CharacterSpecialSkillComponent)) return !1;
        if (!e.AddComponent(RoleEnergyComponent_1.RoleEnergyComponent)) return !1;
        if (!e.AddComponent(CharacterAnimationComponent_1.CharacterAnimationComponent)) return !1;
        if (!e.AddComponent(CharacterMoveComponent_1.CharacterMoveComponent)) return !1;
        if (!e.AddComponent(BaseGravityComponent_1.BaseGravityComponent)) return !1;
        if (!e.AddComponent(CharacterSelfCenterComponent_1.CharacterSelfCenterComponent)) return !1;
        if (!e.AddComponent(CharacterCaughtNewComponent_1.CharacterCaughtNewComponent)) return !1;
        if (!e.AddComponent(CharacterGaitComponent_1.CharacterGaitComponent)) return !1;
        if (!e.AddComponent(CharacterMovementSyncComponent_1.CharacterMovementSyncComponent)) return !1;
        if (!e.AddComponent(CharacterAnimationSyncComponent_1.CharacterAnimationSyncComponent)) return !1;
        if (!e.AddComponent(CharacterWeaponComponent_1.CharacterWeaponComponent)) return !1;
        if (!e.AddComponent(CharacterFollowComponent_1.CharacterFollowComponent)) return !1;
        if (!e.AddComponent(CharacterHitComponent_1.CharacterHitComponent)) return !1;
        if (!e.AddComponent(CharacterTimeScaleComponent_1.CharacterTimeScaleComponent)) return !1;
        if (!e.AddComponent(CharacterSwimComponent_1.CharacterSwimComponent)) return !1;
        if (!e.AddComponent(CharacterDivingComponent_1.CharacterDivingComponent)) return !1;
        if (!e.AddComponent(UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent)) return !1;
        if (!e.AddComponent(UeMovementTickManageComponent_1.UeMovementTickManageComponent)) return !1;
        if (!e.AddComponent(UeActorTickManageComponent_1.UeActorTickManageComponent)) return !1;
        if (GlobalData_1.GlobalData.IsPlayInEditor)
        {
            if (!e.AddComponent(UeComponentTickManageComponent_1.UeComponentTickManageComponent)) return !1;
            e.SetParam(UeComponentTickManageComponent_1.UeComponentTickManageComponent, UE.TsCharacterDebugComponent_C.StaticClass())
        }
        return !!(e.AddComponent(CharacterAiComponent_1.CharacterAiComponent) && e.AddComponent(CharacterAudioComponent_1.CharacterAudioComponent) && e.AddComponent(CharacterVisionComponent_1.CharacterVisionComponent) && e.AddComponent(CharacterMeshDitherDetectComponent_1.CharacterMeshDitherDetectComponent) && e.AddComponent(CharacterCombatMessageComponent_1.CharacterCombatMessageComponent) && e.AddComponent(RolePreloadComponent_1.RolePreloadComponent) && e.AddComponent(SubMeshComponent_1.SubMeshComponent)) && (e.RegisterToGameBudgetController = !0)
    }
    static GetSceneEntityComponentRecord(e)
    {
        return !!(e.AddComponent(CreatureDataComponent_1.CreatureDataComponent) && e.AddComponent(CharacterActorComponent_1.CharacterActorComponent) && e.AddComponent(CharacterAbilityComponent_1.CharacterAbilityComponent) && e.AddComponent(CharacterAttributeComponent_1.CharacterAttributeComponent) && e.AddComponent(CharacterBuffComponent_1.CharacterBuffComponent) && e.AddDebugComponent(CharacterGasDebugComponent_1.CharacterGasDebugComponent) && e.AddDebugComponent(CharacterStatisticsComponent_1.CharacterStatisticsComponent) && e.AddComponent(CharacterTriggerComponent_1.CharacterTriggerComponent) && e.AddComponent(CharacterDamageComponent_1.CharacterDamageComponent) && e.AddComponent(LevelTagComponent_1.LevelTagComponent) && e.AddComponent(CharacterRoleTransitionComponent_1.CharacterRoleTransitionComponent) && e.AddComponent(CharacterPassiveSkillComponent_1.CharacterPassiveSkillComponent) && e.AddComponent(CharacterFollowComponent_1.CharacterFollowComponent) && e.AddComponent(CharacterHitComponent_1.CharacterHitComponent) && e.AddComponent(CharacterTimeScaleComponent_1.CharacterTimeScaleComponent) && e.AddComponent(MonsterFlowComponent_1.MonsterFlowComponent) && e.AddComponent(CharacterCombatMessageComponent_1.CharacterCombatMessageComponent) && e.AddComponent(RolePreloadComponent_1.RolePreloadComponent))
    }
    static GetPlayerComponentRecord(e)
    {
        return !!(e.AddComponent(CreatureDataComponent_1.CreatureDataComponent) && e.AddComponent(PlayerLifeCycleComponent_1.PlayerLifeCycleComponent) && e.AddComponent(PlayerAttributeComponent_1.PlayerAttributeComponent) && e.AddComponent(SquadPropComponent_1.SquadPropComponent) && e.AddComponent(PlayerTagComponent_1.PlayerTagComponent) && e.AddComponent(PlayerBuffComponent_1.PlayerBuffComponent) && e.AddComponent(PlayerFollowableComponent_1.PlayerFollowableComponent) && e.AddComponent(BaseSkillCdComponent_1.BaseSkillCdComponent) && e.AddComponent(PlayerGameplayCueComponent_1.PlayerGameplayCueComponent) && e.AddComponent(PlayerFlashLightComponent_1.PlayerFlashLightComponent) && e.AddDebugComponent(CharacterGasDebugComponent_1.CharacterGasDebugComponent) && e.AddComponent(EntityCapabilityHostComponent_1.EntityCapabilityHostComponent) && e.AddComponent(PlayerElementalCasketComponent_1.PlayerElementalCasketComponent) && e.AddComponent(PlayerSceneInteractComponent_1.PlayerSceneInteractComponent) && e.AddComponent(PlayerConditionalPerceptionComponent_1.PlayerConditionalPerceptionComponent) && e.AddComponent(PathEffectComponent_1.PathEffectComponent))
    }
    static GetVisionComponentRecord(e)
    {
        if (!e.AddComponent(CreatureDataComponent_1.CreatureDataComponent)) return !1;
        if (!e.AddComponent(CharacterActorComponent_1.CharacterActorComponent)) return !1;
        if (!e.AddComponent(CharacterLogicStateSyncComponent_1.CharacterLogicStateSyncComponent)) return !1;
        if (!e.AddComponent(CharacterBirthTagComponent_1.CharacterBirthTagComponent)) return !1;
        if (!e.AddComponent(CharacterStateMachineNewComponent_1.CharacterStateMachineNewComponent)) return !1;
        if (!e.AddComponent(PawnSensoryInfoComponent_1.PawnSensoryInfoComponent)) return !1;
        if (!e.AddComponent(CharacterAbilityComponent_1.CharacterAbilityComponent)) return !1;
        if (!e.AddComponent(CharacterAttributeComponent_1.CharacterAttributeComponent)) return !1;
        if (!e.AddComponent(VisionBuffComponent_1.VisionBuffComponent)) return !1;
        if (!e.AddComponent(CharacterGameplayCueComponent_1.CharacterGameplayCueComponent)) return !1;
        if (Info_1.Info.IsBuildDevelopmentOrDebug)
        {
            if (!e.AddComponent(CharacterGasDebugComponent_1.CharacterGasDebugComponent)) return !1;
            if (!e.AddComponent(ActorDebugMovementComponent_1.ActorDebugMovementComponent)) return !1
        }
        if (!e.AddComponent(CharacterUnifiedStateComponent_1.CharacterUnifiedStateComponent)) return !1;
        if (!e.AddComponent(CharacterTriggerComponent_1.CharacterTriggerComponent)) return !1;
        if (!e.AddComponent(CharacterMontageComponent_1.CharacterMontageComponent)) return !1;
        if (!e.AddComponent(CharacterDamageComponent_1.CharacterDamageComponent)) return !1;
        if (!e.AddComponent(MonsterFrozenComponent_1.MonsterFrozenComponent)) return !1;
        if (!e.AddComponent(CharacterShieldComponent_1.CharacterShieldComponent)) return !1;
        if (!e.AddComponent(BaseTagComponent_1.BaseTagComponent)) return !1;
        if (!e.AddComponent(MonsterDeathComponent_1.MonsterDeathComponent)) return !1;
        if (!e.AddComponent(CharacterAnimationComponent_1.CharacterAnimationComponent)) return !1;
        if (!e.AddComponent(CharacterMoveComponent_1.CharacterMoveComponent)) return !1;
        if (!e.AddComponent(BaseGravityComponent_1.BaseGravityComponent)) return !1;
        if (!e.AddComponent(CharacterSelfCenterComponent_1.CharacterSelfCenterComponent)) return !1;
        if (!e.AddComponent(CharacterAiComponent_1.CharacterAiComponent)) return !1;
        if (!e.AddComponent(CharacterPatrolComponent_1.CharacterPatrolComponent)) return !1;
        if (!e.AddComponent(CharacterMovementSyncComponent_1.CharacterMovementSyncComponent)) return !1;
        if (!e.AddComponent(CharacterAnimationSyncComponent_1.CharacterAnimationSyncComponent)) return !1;
        if (!e.AddComponent(CharacterRoleTransitionComponent_1.CharacterRoleTransitionComponent)) return !1;
        if (!e.AddComponent(VisionSkillComponent_1.VisionSkillComponent)) return !1;
        if (!e.AddComponent(CharacterSkillTriggerComponent_1.CharacterSkillTriggerComponent)) return !1;
        if (!e.AddComponent(CharacterPassiveSkillComponent_1.CharacterPassiveSkillComponent)) return !1;
        if (!e.AddComponent(BaseKuroFastCollisionComponent_1.BaseKuroFastCollisionComponent)) return !1;
        if (!e.AddComponent(CharacterLockOnComponent_1.CharacterLockOnComponent)) return !1;
        if (!e.AddComponent(CharacterFollowComponent_1.CharacterFollowComponent)) return !1;
        if (!e.AddComponent(CharacterHitComponent_1.CharacterHitComponent)) return !1;
        if (!e.AddComponent(CharacterTimeScaleComponent_1.CharacterTimeScaleComponent)) return !1;
        if (!e.AddComponent(CharacterWalkOnWaterComponent_1.CharacterWalkOnWaterComponent)) return !1;
        if (!e.AddComponent(UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent)) return !1;
        if (!e.AddComponent(UeMovementTickManageComponent_1.UeMovementTickManageComponent)) return !1;
        if (!e.AddComponent(UeActorTickManageComponent_1.UeActorTickManageComponent)) return !1;
        if (!e.AddComponent(SubMeshComponent_1.SubMeshComponent)) return !1;
        if (GlobalData_1.GlobalData.IsPlayInEditor)
        {
            if (!e.AddComponent(UeComponentTickManageComponent_1.UeComponentTickManageComponent)) return !1;
            e.SetParam(UeComponentTickManageComponent_1.UeComponentTickManageComponent, UE.TsCharacterDebugComponent_C.StaticClass())
        }
        return !!(e.AddComponent(CharacterPartComponent_1.CharacterPartComponent) && e.AddComponent(CharacterAudioComponent_1.CharacterAudioComponent) && e.AddComponent(CharacterCombatMessageComponent_1.CharacterCombatMessageComponent) && e.AddComponent(RolePreloadComponent_1.RolePreloadComponent)) && (e.RegisterToGameBudgetController = !0)
    }
    static GetAnimalComponentRecord(e)
    {
        if (!e.AddComponent(CreatureDataComponent_1.CreatureDataComponent)) return !1;
        if (!e.AddComponent(CharacterActorComponent_1.CharacterActorComponent)) return !1;
        if (Info_1.Info.IsBuildDevelopmentOrDebug && !e.AddComponent(ActorDebugMovementComponent_1.ActorDebugMovementComponent)) return !1;
        if (!e.AddComponent(PawnSensoryInfoComponent_1.PawnSensoryInfoComponent)) return !1;
        if (!e.AddComponent(CharacterMontageComponent_1.CharacterMontageComponent)) return !1;
        if (!e.AddComponent(BaseTagComponent_1.BaseTagComponent)) return !1;
        if (!e.AddComponent(BaseUnifiedStateComponent_1.BaseUnifiedStateComponent)) return !1;
        if (!e.AddComponent(CharacterAnimationComponent_1.CharacterAnimationComponent)) return !1;
        if (!e.AddComponent(AnimalStateMachineComponent_1.AnimalStateMachineComponent)) return !1;
        if (!e.AddComponent(CharacterMoveComponent_1.CharacterMoveComponent)) return !1;
        if (!e.AddComponent(BaseGravityComponent_1.BaseGravityComponent)) return !1;
        if (!e.AddComponent(CharacterSelfCenterComponent_1.CharacterSelfCenterComponent)) return !1;
        if (!e.AddComponent(CharacterAudioComponent_1.CharacterAudioComponent)) return !1;
        if (!e.AddComponent(CharacterAiComponent_1.CharacterAiComponent)) return !1;
        if (!e.AddComponent(BaseGroupAiComponent_1.BaseGroupAiComponent)) return !1;
        if (!e.AddComponent(CharacterPatrolComponent_1.CharacterPatrolComponent)) return !1;
        if (!e.AddComponent(CharacterHitComponent_1.CharacterHitComponent)) return !1;
        if (!e.AddComponent(AnimalDeathSyncComponent_1.AnimalDeathSyncComponent)) return !1;
        if (!e.AddComponent(PawnPerceptionComponent_1.PawnPerceptionComponent)) return !1;
        var n = e.PbEntityInitData;
        if (n)
        {
            if (!e.AddComponent(PawnInteractNewComponent_1.PawnInteractNewComponent)) return !1;
            if (!e.AddComponent(InteractionSpotComponent_1.InteractionSpotComponent)) return !1
        }
        if (!e.AddComponent(PawnInfoManageComponent_1.PawnInfoManageComponent)) return !1;
        if (!e.AddComponent(PawnHeadInfoComponent_1.PawnHeadInfoComponent)) return !1;
        if (!e.AddComponent(CharacterEmotionBubbleComponent_1.CharacterEmotionBubbleComponent)) return !1;
        if (n)
        {
            n = (0, IComponent_1.getComponent)(n.ComponentsData, "AnimalComponent");
            if (n)
            {
                if (!e.AddComponent(AnimalPerformComponent_1.AnimalPerformComponent)) return !1;
                e.SetParam(AnimalPerformComponent_1.AnimalPerformComponent, n)
            }
        }
        if (!e.AddComponent(CharacterPlanComponent_1.CharacterPlanComponent)) return !1;
        if (!e.AddComponent(CharacterTrailEffectComponent_1.CharacterTrailEffectComponent)) return !1;
        if (!e.AddComponent(UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent)) return !1;
        if (!e.AddComponent(UeMovementTickManageComponent_1.UeMovementTickManageComponent)) return !1;
        if (!e.AddComponent(UeActorTickManageComponent_1.UeActorTickManageComponent)) return !1;
        if (GlobalData_1.GlobalData.IsPlayInEditor)
        {
            if (!e.AddComponent(UeComponentTickManageComponent_1.UeComponentTickManageComponent)) return !1;
            e.SetParam(UeComponentTickManageComponent_1.UeComponentTickManageComponent, UE.TsCharacterDebugComponent_C.StaticClass())
        }
        return !(CreateEntityData_1.CreateEntityData.HasScanInfo(e) && !e.AddComponent(ScanComponent_1.ScanComponent))
    }
    static GetCustomComponentRecord(e)
    {
        var n = e.PbEntityInitData?.ComponentsData;
        if (!n) return !1;
        var o = e.GetPbModelConfig();
        o = IEntity_1.componentsByEntityAki[o.EntityType];
        if (!o) return !1;
        if (!e.AddComponent(CreatureDataComponent_1.CreatureDataComponent)) return !1;
        if (!e.AddComponent(PawnSensoryInfoComponent_1.PawnSensoryInfoComponent)) return !1;
        if (!e.AddComponent(LevelTagComponent_1.LevelTagComponent)) return !1;
        for (const i of o)
        {
            var t = n[i];
            if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 32, "初始化Custom Entity找不到对应的prefab配置", ["creatureDataId", e.CreatureDataId], ["pbDataId", e.PbDataId], ["componentType", i]), !1;
            if (!t.Disabled) switch (i)
            {
                case "RangeComponent":
                    var r = (0, IComponent_1.getComponent)(n, "RangeComponent");
                    if (!r) return !1;
                    if (!e.AddComponent(RangeComponent_1.RangeComponent)) return !1;
                    e.SetParam(RangeComponent_1.RangeComponent, r);
                    break;
                case "TriggerComponent":
                    r = (0, IComponent_1.getComponent)(n, "TriggerComponent");
                    if (!r) return !1;
                    if (!e.AddComponent(TriggerComponent_1.TriggerComponent)) return !1;
                    if (r.ClientPrePerformance && !e.AddComponent(ClientTriggerComponent_1.ClientTriggerComponent)) return !1;
                    e.SetParam(TriggerComponent_1.TriggerComponent, r);
                    break;
                case "LocationSafetyComponent":
                    var m = (0, IComponent_1.getComponent)(n, "LocationSafetyComponent");
                    if (!m) return !1;
                    if (!e.AddComponent(SafetyLocationComponent_1.SafetyLocationComponent)) return !1;
                    e.SetParam(SafetyLocationComponent_1.SafetyLocationComponent, m);
                    break;
                case "ClientTriggerComponent":
                    m = (0, IComponent_1.getComponent)(n, "ClientTriggerComponent");
                    if (!m) return !1;
                    if (!e.AddComponent(ClientTriggerComponent_1.ClientTriggerComponent)) return !1;
                    e.SetParam(ClientTriggerComponent_1.ClientTriggerComponent, m);
                    break;
                case "LevelQteComponent":
                    var C = (0, IComponent_1.getComponent)(n, "LevelQteComponent");
                    if (!C) return !1;
                    if (!e.AddComponent(LevelQteComponent_1.LevelQteComponent)) return !1;
                    e.SetParam(LevelQteComponent_1.LevelQteComponent, C);
                    break;
                case "EntityCustomAudioComponent":
                    C = (0, IComponent_1.getComponent)(n, "EntityCustomAudioComponent");
                    if (!C) return !1;
                    if (!e.AddComponent(CustomAudioControlComponent_1.CustomAudioControlComponent)) return !1;
                    e.SetParam(CustomAudioControlComponent_1.CustomAudioControlComponent, C);
                    break;
                case "MotorSlideComponent":
                    var a = (0, IComponent_1.getComponent)(n, "MotorSlideComponent");
                    if (!a) return !1;
                    if (!e.AddComponent(MotorcycleRailComponent_1.MotorcycleRailComponent)) return !1;
                    e.SetParam(MotorcycleRailComponent_1.MotorcycleRailComponent, a);
                    break;
                case "PerformanceOptimizationComponent":
                    a = (0, IComponent_1.getComponent)(n, "PerformanceOptimizationComponent");
                    if (!a) return !1;
                    if (!e.AddComponent(OptimizationStrategyComponent_1.OptimizationStrategyComponent)) return !1;
                    e.SetParam(OptimizationStrategyComponent_1.OptimizationStrategyComponent, a)
            }
        }
        return e.RegisterToGameBudgetController = !0
    }
    static GetNpcComponentRecord(e)
    {
        if (!e.AddComponent(CreatureDataComponent_1.CreatureDataComponent)) return !1;
        var n = e.GetPbModelConfig();
        if (n)
        {
            n = n.EntityType;
            if (IEntity_1.componentsByEntityAki[n])
            {
                n = e.PbEntityInitData;
                if (n)
                {
                    n = n.ComponentsData;
                    if (n)
                    {
                        var o = e.EntityData;
                        o = o.oys || 0;
                        t = this.For.get(o);
                        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "初始化NpcEntity类型" + o + "失败，没有对应的组件预设配置", ["CreatureDataId", e.CreatureDataId], ["PbDataId", e.PbDataId]), !1;
                        for (const r of t)
                            if (!e.HasComponent(r) && !e.AddComponent(r)) return !1;
                        o = (0, IComponent_1.getComponent)(n, "ModelComponent");
                        if (o?.CollisionChannelConfig?.OverrideCollisionChannel?.CollisionChannelPreset === IComponent_1.ECollisionChannelPreset.CanBePassedThrough && !e.AddComponent(NpcPawnPassThroughComponent_1.NpcPawnPassThroughComponent)) return !1;
                        if (!this.UIc(e; this.cOS)) return !1;
                        if (GlobalData_1.GlobalData.IsPlayInEditor)
                        {
                            if (!e.AddComponent(UeComponentTickManageComponent_1.UeComponentTickManageComponent)) return !1;
                            e.SetParam(UeComponentTickManageComponent_1.UeComponentTickManageComponent, UE.TsCharacterDebugComponent_C.StaticClass())
                        }
                    }
                }
            }
        }
        return !0
    }
    static GetSceneItemComponentRecord(n)
    {
        var o = n.PbEntityInitData;
        if (n.EnableMovement = !1, !n.AddComponent(CreatureDataComponent_1.CreatureDataComponent)) return !1;
        if (!n.AddComponent(SceneItemActorComponent_1.SceneItemActorComponent)) return !1;
        if (!n.AddComponent(PawnSensoryInfoComponent_1.PawnSensoryInfoComponent)) return !1;
        if (!n.AddComponent(PawnInfoManageComponent_1.PawnInfoManageComponent)) return !1;
        if (!n.AddComponent(LevelTagComponent_1.LevelTagComponent)) return !1;
        if (!n.AddComponent(SceneItemStateComponent_1.SceneItemStateComponent)) return !1;
        if (!n.AddComponent(SceneItemPropertyComponent_1.SceneItemPropertyComponent)) return !1;
        if (!n.AddComponent(PerformanceComponent_1.PerformanceComponent)) return !1;
        if (!n.AddComponent(SceneItemTimeScaleComponent_1.SceneItemTimeScaleComponent)) return !1;
        if (!n.AddComponent(PawnSelfCenterComponent_1.PawnSelfCenterComponent)) return !1;
        if (GlobalData_1.GlobalData.IsPlayInEditor && !n.AddComponent(SceneItemDebugComponent_1.SceneItemDebugComponent)) return !1;
        if (!this.UIc(n; this.DIc; this.d11)) return !1;
        if (o?.ComponentsData)
        {
            if ((0, IComponent_1.getComponent)(o.ComponentsData, "InteractComponent"))
            {
                if (!n.AddComponent(PawnInteractNewComponent_1.PawnInteractNewComponent)) return !1;
                if (!n.AddComponent(InteractionSpotComponent_1.InteractionSpotComponent)) return !1;
                if (!n.AddComponent(PanoramicPointComponent_1.PanoramicPointComponent)) return !1;
                if (!n.AddComponent(InteractionTipsComponent_1.InteractionTipsComponent)) return !1
            }
            else if ((0, IComponent_1.getComponent)(o.ComponentsData, "DestructibleItem") && !n.AddComponent(InteractionTipsComponent_1.InteractionTipsComponent)) return !1
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 37, "SceneItemEntity.AddInteractComponents 旧版交互已经废除");
        if (!n.AddComponent(PawnPerceptionComponent_1.PawnPerceptionComponent)) return !1;
        if (!n.AddComponent(InteractItemComponent_1.InteractItemComponent)) return !1;
        var e = CreateEntityData_1.CreateEntityData.GetBaseInfo(n);
        if (e?.IsShowNameOnHead && !n.HasComponent(PawnHeadInfoComponent_1.PawnHeadInfoComponent) && !n.AddComponent(PawnHeadInfoComponent_1.PawnHeadInfoComponent)) return !1;
        var t = e?.Category?.FishingMechanismType;
        if (("FishingPoint" === t || "DynamicFishingPoint" === t) && !n.AddComponent(SceneItemFishingPointComponent_1.SceneItemFishingPointComponent)) return !1;
        if (CreateEntityData_1.CreateEntityData.HasScanInfo(n) && !n.AddComponent(ScanComponent_1.ScanComponent)) return !1;
        if (o)
        {
            let e = !1;
            t = (0, IComponent_1.getComponent)(o.ComponentsData, "WeaponComponent");
            if (t?.WeaponId && (e = !0, !n.AddComponent(AiWeaponMovementComponent_1.AiWeaponMovementComponent))) return !1;
            if (e)
            {
                if (!n.AddComponent(SceneItemAiInteractionComponent_1.SceneItemAiInteractionComponent)) return !1;
                n.EnableMovement = !0
            }
        }
        if (o)
        {
            t = (0, IComponent_1.getComponent)(o.ComponentsData, "AiGearStrategyComponent");
            if (t?.StrategyType.Type === IComponent_1.EAiGearStrategy.RaceStrategy && !n.AddComponent(SceneItemAiRacingMoveComponent_1.SceneItemAiRacingMoveComponent)) return !1
        }
        return !(n.ComponentDataMap.get("Mys") && !n.AddComponent(SceneItemDropItemComponent_1.SceneItemDropItemComponent) || n.EnableMovement && !n.AddComponent(SceneItemMovementSyncComponent_1.SceneItemMovementSyncComponent) || "SpaceStationQuantumDoor" === e?.Category.MechanismType && !n.AddComponent(SceneItemQuantumDoorComponent_1.SceneItemQuantumDoorComponent))
    }
    static GetVehicleComponentRecord(e)
    {
        var n = e.PbEntityInitData;
        if (!n) return !1;
        n = (0, IComponent_1.getComponent)(n.ComponentsData, "BaseInfoComponent");
        if (!n) return !1;
        if (!e.AddComponent(CreatureDataComponent_1.CreatureDataComponent)) return !1;
        switch (n.Category.VehicleType)
        {
            case "Motorcycle":
                if (e.AddComponent(MotorcycleActorComponent_1.MotorcycleActorComponent) && (e.AddComponent(MotorcycleRailMoveComponent_1.MotorcycleRailMoveComponent) && e.AddComponent(MotorcycleAnimationComponent_1.MotorcycleAnimationComponent) && e.AddComponent(MotorcycleOutlookComponent_1.MotorcycleOutlookComponent) && e.AddComponent(MotorAnimationSyncComponent_1.MotorAnimationSyncComponent))) break;
                return !1;
            default:
                if (e.AddComponent(VehicleActorComponent_1.VehicleActorComponent) && (e.AddComponent(VehicleAnimationComponent_1.VehicleAnimationComponent) && e.AddComponent(CharacterAnimationSyncComponent_1.CharacterAnimationSyncComponent))) break;
                return !1
        }
        if (!e.AddComponent(VehicleAbilityComponent_1.VehicleAbilityComponent)) return !1;
        if (!e.AddComponent(VehicleTagComponent_1.VehicleTagComponent)) return !1;
        switch (n.Category.VehicleType)
        {
            case "Gongduola":
            case "AutoMoveGongduola":
                if (e.AddComponent(GongduolaSplineMoveComponent_1.GongduolaSplineMoveComponent) && (e.AddComponent(GongduolaInputComponent_1.GongduolaInputComponent) && e.AddComponent(GongduolaPerformComponent_1.GongduolaPerformComponent) && e.AddComponent(GongduolaAudioComponent_1.GongduolaAudioComponent) && e.AddComponent(VehicleMoveComponent_1.VehicleMoveComponent) && e.AddComponent(VehicleGravityComponent_1.VehicleGravityComponent))) break;
                return !1;
            case "FishingBoat":
                if (e.AddComponent(GongduolaSplineMoveComponent_1.GongduolaSplineMoveComponent) && (e.AddComponent(FishingBoatPerformComponent_1.FishingBoatPerformComponent) && e.AddComponent(FishingBoatInputComponent_1.FishingBoatInputComponent) && e.AddComponent(GongduolaAudioComponent_1.GongduolaAudioComponent) && e.AddComponent(CharacterAttributeComponent_1.CharacterAttributeComponent) && e.AddComponent(CharacterSkillCdComponent_1.CharacterSkillCdComponent) && e.AddComponent(CharacterBuffComponent_1.CharacterBuffComponent) && e.AddComponent(CharacterGameplayCueComponent_1.CharacterGameplayCueComponent) && e.AddComponent(VehicleSkillComponent_1.VehicleSkillComponent) && e.AddComponent(CharacterTriggerComponent_1.CharacterTriggerComponent) && e.AddComponent(CharacterPassiveSkillComponent_1.CharacterPassiveSkillComponent) && e.AddComponent(CharacterSkillTriggerComponent_1.CharacterSkillTriggerComponent) && e.AddComponent(CharacterTimeScaleComponent_1.CharacterTimeScaleComponent) && e.AddComponent(VehicleHitComponent_1.VehicleHitComponent) && e.AddComponent(BaseDamageComponent_1.BaseDamageComponent) && e.AddComponent(VehicleMontageComponent_1.VehicleMontageComponent) && e.AddComponent(FishingBoatDeathComponent_1.FishingBoatDeathComponent) && e.AddComponent(RolePreloadComponent_1.RolePreloadComponent) && e.AddComponent(VehicleMoveComponent_1.VehicleMoveComponent) && e.AddComponent(VehicleGravityComponent_1.VehicleGravityComponent))) break;
                return !1;
            case "NpcVehicle":
            case "WoodenOxenAndFlowingHorses":
                return !1;
            case "Motorcycle":
                if (e.AddComponent(BaseDamageComponent_1.BaseDamageComponent) && (e.AddComponent(MotorcycleWindFieldComponent_1.MotorcycleWindFieldComponent) && e.AddComponent(MotorcylceConfigComponent_1.MotorcycleConfigComponent) && e.AddComponent(MotorcycleSplineMoveComponent_1.MotorcycleSplineMoveComponent) && e.AddComponent(MotorcycleInputComponent_1.MotorcycleInputComponent) && e.AddComponent(MotorcyclePerformComponent_1.MotorcyclePerformComponent) && e.AddComponent(MotorcycleAudioComponent_1.MotorcycleAudioComponent) && e.AddComponent(MotorcycleMoveComponent_1.MotorcycleMoveComponent) && e.AddComponent(VehicleGravityComponent_1.VehicleGravityComponent) && e.AddComponent(MotorcycleWaterComponent_1.MotorcycleWaterComponent) && e.AddComponent(MotorcycleAttributeComponent_1.MotorcycleAttributeComponent) && e.AddComponent(VehicleLockOnComponent_1.VehicleLockOnComponent) && e.AddComponent(CharacterSkillCdComponent_1.CharacterSkillCdComponent) && e.AddComponent(MotorcycleTimeScaleComponent_1.MotorcycleTimeScaleComponent) && e.AddComponent(VehicleFrozenComponent_1.VehicleFrozenComponent) && e.AddComponent(VehicleBuffComponent_1.VehicleBuffComponent) && e.AddComponent(RolePreloadComponent_1.RolePreloadComponent) && e.AddComponent(VehicleSkillComponent_1.VehicleSkillComponent) && e.AddComponent(MotorcycleExploreComponent_1.MotorcycleExploreComponent) && e.AddComponent(MotorcycleFreezeWaterComponent_1.MotorcycleFreezeWaterComponent) && e.AddComponent(VehicleCatapultComponent_1.VehicleCatapultComponent) && e.AddComponent(VehicleActionComponent_1.VehicleActionComponent) && e.AddComponent(CharacterGameplayCueComponent_1.CharacterGameplayCueComponent) && e.AddComponent(MotorcycleUiComponent_1.MotorcycleUiComponent) && e.AddComponent(MotorcycleStrengthComponent_1.MotorcycleStrengthComponent) && e.AddComponent(VehicleMontageComponent_1.VehicleMontageComponent) && e.AddComponent(BaseCrowdAiComponent_1.BaseCrowdAiComponent) && e.AddComponent(MotorcycleRoadwayComponent_1.MotorcycleRoadWayComponent))) break;
                return !1;
            default:
                if (!e.AddComponent(VehicleSplineMoveComponent_1.VehicleSplineMoveComponent)) return !1;
                if (!e.AddComponent(VehicleInputComponent_1.VehicleInputComponent)) return !1;
                if (!e.AddComponent(VehiclePerformComponent_1.VehiclePerformComponent)) return !1;
                if (!e.AddComponent(VehicleAudioComponent_1.VehicleAudioComponent)) return !1;
                if (!e.AddComponent(VehicleMoveComponent_1.VehicleMoveComponent)) return !1;
                if (!e.AddComponent(VehicleGravityComponent_1.VehicleGravityComponent)) return !1
        }
        if (!e.AddComponent(PawnSelfCenterComponent_1.PawnSelfCenterComponent)) return !1;
        if ("Motorcycle" === n.Category.VehicleType)
        {
            if (!e.AddComponent(MotorcycleMovementSyncComponent_1.MotorcycleMovementSyncComponent)) return !1
        }
        else if (!e.AddComponent(VehicleMovementSyncComponent_1.VehicleMovementSyncComponent)) return !1;
        if (Info_1.Info.IsBuildDevelopmentOrDebug)
        {
            if (!e.AddComponent(ActorDebugMovementComponent_1.ActorDebugMovementComponent)) return !1;
            if (!e.AddComponent(CharacterGasDebugComponent_1.CharacterGasDebugComponent)) return !1
        }
        return !!e.AddComponent(PawnInteractNewComponent_1.PawnInteractNewComponent) && !!(e.AddComponent(InteractionSpotComponent_1.InteractionSpotComponent) && e.AddComponent(PawnPerceptionComponent_1.PawnPerceptionComponent) && e.AddComponent(PawnSensoryInfoComponent_1.PawnSensoryInfoComponent) && e.AddComponent(UeActorTickManageComponent_1.UeActorTickManageComponent) && e.AddComponent(UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent) && e.AddComponent(UeVehicleMovementTickManageComponent_1.UeVehicleMovementTickManageComponent) && (this.UIc(e; this.BIc), e.AddComponent(CharacterCombatMessageComponent_1.CharacterCombatMessageComponent)))
    }
    static UIc(n, e, o)
    {
        var t = n.PbEntityInitData;
        r = t?.ComponentsData;
        if (t && r)
        {
            t = n.GetPbModelConfig();
            if (t)
            {
                var m = t.EntityType;
                t = IEntity_1.componentsByEntityAki[m];
                if (t)
                    for (const l of t)
                    {
                        var C = r[l];
                        if (!C) return Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 32, "初始化Entity找不到对应的prefab配置", ["entityType", m], ["creatureDataId", n.CreatureDataId], ["pbDataId", n.PbDataId], ["componentType", l]), !1;
                        if (!C.Disabled)
                        {
                            var a = e.get(l);
                            if (a)
                            {
                                var i = o?.get(l);
                                if (i && i.length !== a.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 80, "组件和条件配置数量不一致", ["ctorArrayLength", a.length], ["conditionFuncArrayLength", i.length], ["componentType", l]), !1;
                                for (let e = 0; e < a.length; e++)
                                {
                                    var p = a[e];
                                    if (!n.HasComponent(p))
                                    {
                                        if (void 0 !== i)
                                        {
                                            var c = i[e];
                                            if (void 0 !== c && !c(n)) continue
                                        }
                                        if (!n.AddComponent(p)) return !1;
                                        n.SetParam(p, C)
                                    }
                                }
                            }
                        }
                    }
            }
        }
        return !0
    }
    static dOS(e)
    {
        var n = e.PbEntityInitData?.ComponentsData;
        if (n)
            for (const t of this.cOS.keys())
            {
                var o = n[t];
                if (o && !o.Disabled) return !0
            }
        return !1
    }
    static mOS(e)
    {
        var n = e.Entity;
        for (const o of this.cOS.values())
            for (const t of o)
                if (void 0 !== n.GetComponent(t.Id)) return !0;
        return !1
    }
    static Kor(e)
    {
        GlobalData_1.GlobalData.IsPlayInEditor && e.SetParam(UeComponentTickManageComponent_1.UeComponentTickManageComponent, UE.TsCharacterDebugComponent_C.StaticClass())
    }
    static Nor()
    {
        this.ComponentPriority.set(BaseActorComponent_1.BaseActorComponent, CharacterComponentPriorityDefine_1.ACTOR_TICK_PRIORITY);
        this.ComponentPriority.set(BaseMoveComponent_1.BaseMoveComponent, CharacterComponentPriorityDefine_1.MOVE_TICK_PRIORITY);
        this.ComponentPriority.set(BaseSplineMoveComponent_1.BaseSplineMoveComponent, CharacterComponentPriorityDefine_1.SPLINE_MOVE_TICK_PRIORITY);
        this.ComponentPriority.set(CharacterMovementSyncComponent_1.CharacterMovementSyncComponent, CharacterComponentPriorityDefine_1.MOVEMENT_SYNC_TICK_PRIORITY);
        this.ComponentPriority.set(CharacterInputComponent_1.CharacterInputComponent, CharacterComponentPriorityDefine_1.INPUT_TICK_PRIORITY);
        this.ComponentPriority.set(CharacterClimbComponent_1.CharacterClimbComponent, CharacterComponentPriorityDefine_1.CLIMB_TICK_PRIORITY);
        this.ComponentPriority.set(CharacterSlideComponent_1.CharacterSlideComponent, CharacterComponentPriorityDefine_1.SLIDE_TICK_PRIORITY);
        this.ComponentPriority.set(RoleGaitComponent_1.RoleGaitComponent, CharacterComponentPriorityDefine_1.GAIT_TICK_PRIORITY);
        this.ComponentPriority.set(VehicleInputComponent_1.VehicleInputComponent, CharacterComponentPriorityDefine_1.INPUT_TICK_PRIORITY);
        this.ComponentPriority.set(VehicleMoveComponent_1.VehicleMoveComponent, CharacterComponentPriorityDefine_1.MOVE_TICK_PRIORITY);
        this.ComponentPriority.set(UeActorTickManageComponent_1.UeActorTickManageComponent, CharacterComponentPriorityDefine_1.UE_ACTOR_TICK_PRIOTITY);
        this.ComponentPriority.set(UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent, CharacterComponentPriorityDefine_1.UE_SKELETAL_TICK_PRIORITY);
        this.ComponentPriority.set(UeComponentTickManageComponent_1.UeComponentTickManageComponent, CharacterComponentPriorityDefine_1.UE_OTHER_COMPONENT_TICK_PRIORITY);
        this.ComponentPriority.set(UeMovementTickManageComponent_1.UeMovementTickManageComponent, CharacterComponentPriorityDefine_1.UE_MOVE_TICK_PRIORITY);
        this.ComponentPriority.set(UeVehicleMovementTickManageComponent_1.UeVehicleMovementTickManageComponent, CharacterComponentPriorityDefine_1.UE_MOVE_TICK_PRIORITY)
    }
    static Oor()
    {
        this.For.set(3, [CharacterActorComponent_1.CharacterActorComponent, PawnSensoryInfoComponent_1.PawnSensoryInfoComponent, BaseUnifiedStateComponent_1.BaseUnifiedStateComponent, NpcMoveComponent_1.NpcMoveComponent, BaseGravityComponent_1.BaseGravityComponent, CharacterPatrolComponent_1.CharacterPatrolComponent, CharacterAnimationComponent_1.CharacterAnimationComponent, CharacterAnimationSyncComponent_1.CharacterAnimationSyncComponent, VehicleTagComponent_1.VehicleTagComponent, PawnSensoryComponent_1.PawnSensoryComponent, VehicleInputComponent_1.VehicleInputComponent, CommonNpcPerformComponent_1.CommonNpcPerformComponent, NpcVehiclePerformComponent_1.NpcVehiclePerformComponent, VehicleMovementSyncComponent_1.VehicleMovementSyncComponent, PawnInteractNewComponent_1.PawnInteractNewComponent, InteractionSpotComponent_1.InteractionSpotComponent, PawnPerceptionComponent_1.PawnPerceptionComponent, PawnInfoManageComponent_1.PawnInfoManageComponent, PawnHeadInfoComponent_1.PawnHeadInfoComponent, CharacterAiComponent_1.CharacterAiComponent, CharacterPlanComponent_1.CharacterPlanComponent, NpcFlowComponent_1.NpcFlowComponent, UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent, UeMovementTickManageComponent_1.UeMovementTickManageComponent, UeActorTickManageComponent_1.UeActorTickManageComponent, CharacterAudioComponent_1.CharacterAudioComponent, ScanComponent_1.ScanComponent]);
        this.For.set(0, [CharacterActorComponent_1.CharacterActorComponent, PawnSensoryInfoComponent_1.PawnSensoryInfoComponent, BaseUnifiedStateComponent_1.BaseUnifiedStateComponent, NpcMoveComponent_1.NpcMoveComponent, BaseGravityComponent_1.BaseGravityComponent, CharacterPatrolComponent_1.CharacterPatrolComponent, CharacterAnimationComponent_1.CharacterAnimationComponent, CharacterAnimationSyncComponent_1.CharacterAnimationSyncComponent, LevelTagComponent_1.LevelTagComponent, PawnSensoryComponent_1.PawnSensoryComponent, CommonNpcPerformComponent_1.CommonNpcPerformComponent, PawnInteractNewComponent_1.PawnInteractNewComponent, InteractionSpotComponent_1.InteractionSpotComponent, PawnPerceptionComponent_1.PawnPerceptionComponent, PawnInfoManageComponent_1.PawnInfoManageComponent, PawnHeadInfoComponent_1.PawnHeadInfoComponent, CharacterAiComponent_1.CharacterAiComponent, BaseGroupAiComponent_1.BaseGroupAiComponent, CharacterPlanComponent_1.CharacterPlanComponent, NpcFlowComponent_1.NpcFlowComponent, UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent, UeMovementTickManageComponent_1.UeMovementTickManageComponent, UeActorTickManageComponent_1.UeActorTickManageComponent, CharacterAudioComponent_1.CharacterAudioComponent, ScanComponent_1.ScanComponent, NpcDriveVehicleComponent_1.NpcDriveVehicleComponent, CharacterHoldingHandsComponent_1.CharacterHoldingHandsComponent, NpcSitOnChairComponent_1.NpcSitOnChairComponent, CharacterCustomActionComponent_1.CharacterCustomActionComponent, CharacterGameplayCueComponent_1.CharacterGameplayCueComponent, CharacterInteractivePerformComponent_1.CharacterInteractivePerformComponent, CharacterSwingComponent_1.CharacterSwingComponent, CharacterLinkedAnimInstComponent_1.CharacterLinkedAnimInstComponent, BaseCrowdAiComponent_1.BaseCrowdAiComponent, CharacterTrailEffectComponent_1.CharacterTrailEffectComponent, NpcTimetableComponent_1.NpcTimetableComponent]);
        this.For.set(1, [SimpleNpcActorComponent_1.SimpleNpcActorComponent, SimpleNpcAnimationComponent_1.SimpleNpcAnimationComponent, PawnSensoryInfoComponent_1.PawnSensoryInfoComponent, CommonNpcPerformComponent_1.CommonNpcPerformComponent, PawnPerceptionComponent_1.PawnPerceptionComponent, PawnInfoManageComponent_1.PawnInfoManageComponent, PawnHeadInfoComponent_1.PawnHeadInfoComponent, NpcFlowComponent_1.NpcFlowComponent, UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent, UeActorTickManageComponent_1.UeActorTickManageComponent, ScanComponent_1.ScanComponent, BaseCrowdAiComponent_1.BaseCrowdAiComponent, CharacterTrailEffectComponent_1.CharacterTrailEffectComponent]);
        this.For.set(2, [CharacterActorComponent_1.CharacterActorComponent, BaseUnifiedStateComponent_1.BaseUnifiedStateComponent, NpcMoveComponent_1.NpcMoveComponent, BaseGravityComponent_1.BaseGravityComponent, NpcPerformComponent_1.NpcPerformComponent, CharacterAnimationComponent_1.CharacterAnimationComponent, NpcPasserbyComponent_1.NpcPasserbyComponent, UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent, UeMovementTickManageComponent_1.UeMovementTickManageComponent, UeActorTickManageComponent_1.UeActorTickManageComponent, BaseCrowdAiComponent_1.BaseCrowdAiComponent, CharacterTrailEffectComponent_1.CharacterTrailEffectComponent]);
        this.For.set(4, [CharacterActorComponent_1.CharacterActorComponent, CharacterAnimationComponent_1.CharacterAnimationComponent, UeSkeletalTickManageComponent_1.UeSkeletalTickManageComponent, UeActorTickManageComponent_1.UeActorTickManageComponent, DangoPerformComponent_1.DangoPerformComponent]), Info_1.Info.IsBuildDevelopmentOrDebug && (this.For.get(0)?.push(ActorDebugMovementComponent_1.ActorDebugMovementComponent); this.For.get(3)?.push(ActorDebugMovementComponent_1.ActorDebugMovementComponent); this.For.get(2)?.push(ActorDebugMovementComponent_1.ActorDebugMovementComponent))
    }
    static uOS()
    {
        this.cOS.set("ElementalEffectComponent", [NpcElementalDetectableComponent_1.NpcElementalDetectableComponent])
    }
    static xIc()
    {
        this.BIc.set("NearbyTrackingComponent", [SceneItemNearbyTrackingComponent_1.SceneItemNearbyTrackingComponent])
    }
    static u11()
    {
        this.d11.set("TriggerComponent", [void 0;
e =>
            {
                var n = e.PbEntityInitData?.ComponentsData;
                return !!n && !(!(n = (0, IComponent_1.getComponent)(n, "TriggerComponent")) || !n.ClientPrePerformance && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Entity", 80, "TriggerComponent配置ClientPrePerformance为false时不添加ClientTriggerComponent", ["creatureDataId", e.CreatureDataId], ["pbDataId", e.PbDataId]), 1))
            }])
    }
    static kor()
    {
        this.DIc.set("TreasureBoxComponent", [GamePlayTreasureBoxComponent_1.SceneItemTreasureBoxComponent]);
        this.DIc.set("TeleControl2", [SceneItemHitComponent_1.SceneItemHitComponent, SceneItemMovementSyncComponent_1.SceneItemMovementSyncComponent, SceneItemManipulatableComponent_1.SceneItemManipulatableComponent, SceneItemDynamicAttachTargetComponent_1.SceneItemDynamicAttachTargetComponent]);
        this.DIc.set("ItemFoundation2", [SceneItemOutletComponent_1.SceneItemOutletComponent]);
        this.DIc.set("DestructibleItem", [SceneItemHitComponent_1.SceneItemHitComponent, DurablityComponent_1.DurabilityComponent, SceneItemDamageComponent_1.SceneItemDamageComponent]);
        this.DIc.set("AdsorbComponent", [PawnAdsorbComponent_1.PawnAdsorbComponent]);
        this.DIc.set("RangeComponent", [RangeComponent_1.RangeComponent]);
        this.DIc.set("TriggerComponent", [TriggerComponent_1.TriggerComponent, ClientTriggerComponent_1.ClientTriggerComponent]);
        this.DIc.set("TrampleComponent", [SceneItemGravityComponent_1.SceneItemGravityComponent]);
        this.DIc.set("TargetGearComponent", [SceneItemMoveComponent_1.SceneItemMoveComponent, UeSceneItemMoveTickManagerComponent_1.UeSceneItemMoveTickManagerComponent, SceneItemHitComponent_1.SceneItemHitComponent, GamePlayHitGearComponent_1.GamePlayHitGearComponent, SceneItemMovementSyncComponent_1.SceneItemMovementSyncComponent]);
        this.DIc.set("LiftComponent", [GamePlayElevatorComponent_1.GamePlayElevatorComponent]);
        this.DIc.set("FollowDecorationComponent", [DecorationFollowerComponent_1.DecorationFollowerComponent]);
        this.DIc.set("ConveyorBeltComponent", [SceneItemConveyorBeltComponent_1.SceneItemConveyorBeltComponent]);
        this.DIc.set("FollowTrackComponent", [SceneItemMoveComponent_1.SceneItemMoveComponent, UeSceneItemMoveTickManagerComponent_1.UeSceneItemMoveTickManagerComponent, SceneItemTrackGuideComponent_1.SceneItemTrackGuideComponent, SceneItemMovementSyncComponent_1.SceneItemMovementSyncComponent]);
        this.DIc.set("NearbyTrackingComponent", [SceneItemNearbyTrackingComponent_1.SceneItemNearbyTrackingComponent]);
        this.DIc.set("SkyboxComponent", [PostProcessBridgeComponent_1.PostProcessBridgeComponent]);
        this.DIc.set("DungeonEntryComponent", [DungeonEntranceComponent_1.DungeonEntranceComponent]);
        this.DIc.set("BuffProducerComponent", [SceneItemBuffProducerComponent_1.SceneItemBuffProducerComponent]);
        this.DIc.set("BuffConsumerComponent", [SceneItemHitComponent_1.SceneItemHitComponent, SceneItemBuffConsumerComponent_1.SceneItemBuffConsumerComponent]);
        this.DIc.set("ResetEntitiesPosComponent", [SceneItemResetPositionComponent_1.SceneItemResetPositionComponent]);
        this.DIc.set("RotatorComponent2", [SceneItemRotatorComponent_1.SceneItemRotatorComponent, UeSceneItemMoveTickManagerComponent_1.UeSceneItemMoveTickManagerComponent]);
        this.DIc.set("VisionItemComponent", [SceneItemCaptureComponent_1.SceneItemCaptureComponent]);
        this.DIc.set("GuideLineCreatorComponent", [SceneItemGuidePathComponent_1.SceneItemGuidePathComponent]);
        this.DIc.set("SceneItemMovementComponent", [SceneItemMoveComponent_1.SceneItemMoveComponent, UeSceneItemMoveTickManagerComponent_1.UeSceneItemMoveTickManagerComponent, SceneItemMovementSyncComponent_1.SceneItemMovementSyncComponent]);
        this.DIc.set("AdviseItemComponent", [SceneItemAdviceComponent_1.SceneItemAdviceComponent]);
        this.DIc.set("EntityStateAudioComponent", [SceneItemStateAudioComponent_1.SceneItemStateAudioComponent]);
        this.DIc.set("InteractAudioComponent", [SceneItemInteractAudioComponent_1.SceneItemInteractAudioComponent]);
        this.DIc.set("EntityCustomAudioComponent", [CustomAudioControlComponent_1.CustomAudioControlComponent]);
        this.DIc.set("TimelineTrackControlComponent", [SceneItemTimeTrackControlComponent_1.SceneItemTimeTrackControlComponent]);
        this.DIc.set("SceneActorRefComponent", [SceneItemReferenceComponent_1.SceneItemReferenceComponent]);
        this.DIc.set("LevelSequenceFrameEventComponent", [LevelSequenceFrameEventComponent_1.LevelSequenceFrameEventComponent]);
        this.DIc.set("AttachTargetComponent", [SceneItemDynamicAttachTargetComponent_1.SceneItemDynamicAttachTargetComponent, SceneItemAttachTargetComponent_1.SceneItemAttachTargetComponent]);
        this.DIc.set("ReboundComponent", [SceneItemReboundComponent_1.SceneItemReboundComponent]);
        this.DIc.set("TurntableControlComponent", [SceneItemTurntableControllerComponent_1.SceneItemTurntableControllerComponent]);
        this.DIc.set("JigsawFoundation", [SceneItemJigsawBaseComponent_1.SceneItemJigsawBaseComponent, SceneItemMultiInteractionActorComponent_1.SceneItemMultiInteractionActorComponent]);
        this.DIc.set("JigsawItem", [SceneItemJigsawItemComponent_1.SceneItemJigsawItemComponent, SceneItemMultiInteractionActorComponent_1.SceneItemMultiInteractionActorComponent]);
        this.DIc.set("SceneBulletComponent", [SceneBulletComponent_1.SceneBulletComponent]);
        this.DIc.set("LevitateMagnetComponent", [SceneItemHitComponent_1.SceneItemHitComponent, SceneItemMoveComponent_1.SceneItemMoveComponent, UeSceneItemMoveTickManagerComponent_1.UeSceneItemMoveTickManagerComponent, SceneItemLevitateMagnetComponent_1.SceneItemLevitateMagnetComponent, SceneItemMovementSyncComponent_1.SceneItemMovementSyncComponent]);
        this.DIc.set("AiAlertNotifyComponent", [SmartObjectComponent_1.SmartObjectComponent]);
        this.DIc.set("MonsterGachaItemComponent", [SceneItemMonsterGachaItemComponent_1.SceneItemMonsterGachaItemComponent]);
        this.DIc.set("ProgressBarControlComponent", [SceneItemProgressControlComponent_1.SceneItemProgressControlComponent]);
        this.DIc.set("ExploreSkillInteractComponent", [SceneItemExploreInteractComponent_1.SceneItemExploreInteractComponent]);
        this.DIc.set("ExploreSkillInteractGroupComponent", [SceneItemExploreInteractGroupComponent_1.SceneItemExploreInteractGroupComponent]);
        this.DIc.set("HookLockPoint", [GrapplingHookPointComponent_1.GrapplingHookPointComponent, SceneItemDynamicAttachTargetComponent_1.SceneItemDynamicAttachTargetComponent]);
        this.DIc.set("FanComponent", [SceneItemFanComponent_1.SceneItemFanComponent, SceneItemHitComponent_1.SceneItemHitComponent, PawnInteractNewComponent_1.PawnInteractNewComponent, InteractionSpotComponent_1.InteractionSpotComponent, RangeComponent_1.RangeComponent]);
        this.DIc.set("PickInteractComponent", [SceneItemPickInteractComponent_1.SceneItemPickInteractComponent]);
        this.DIc.set("AiGearStrategyComponent", [AiGearStrategyComponent_1.AiGearStrategyComponent]);
        this.DIc.set("ChessmanComponent", [SceneItemChessmanComponent_1.SceneItemChessmanComponent]);
        this.DIc.set("ResetSelfPosComponent", [SceneItemResetSelfPositionComponent_1.SceneItemResetSelfPositionComponent]);
        this.DIc.set("TimeStopComponent", [SceneItemTimeStopMachineComponent_1.SceneItemTimeStopMachineComponent]);
        this.DIc.set("BeamCastComponent", [SceneItemBeamCastComponent_1.SceneItemBeamCastComponent, RangeComponent_1.RangeComponent]);
        this.DIc.set("BeamReceiveComponent", [SceneItemBeamReceiveComponent_1.SceneItemBeamReceiveComponent]);
        this.DIc.set("PortalComponent", [SceneItemPortalComponent_1.SceneItemPortalComponent]);
        this.DIc.set("NoRenderPortalComponent", [SceneItemNoRenderPortalComponent_1.SceneItemNoRenderPortalComponent]);
        this.DIc.set("BubbleComponent", [CharacterFlowComponent_1.CharacterFlowComponent, PawnHeadInfoComponent_1.PawnHeadInfoComponent]);
        this.DIc.set("PasserbyNpcSpawnComponent", [PasserbyGeneratorComponent_1.PasserbyGeneratorComponent]);
        this.DIc.set("EffectAreaComponent", [EffectAreaComponent_1.EffectAreaComponent]);
        this.DIc.set("PhysicsConstraintComponent", [SceneItemHitComponent_1.SceneItemHitComponent, SceneItemPhysicalAttachComponent_1.SceneItemPhysicalAttachComponent]);
        this.DIc.set("ConnectorComponent", [CommonConnectComponent_1.CommonConnectComponent]);
        this.DIc.set("HitComponent", [SceneItemHitComponent_1.SceneItemHitComponent]);
        this.DIc.set("ClientTriggerComponent", [ClientTriggerComponent_1.ClientTriggerComponent]);
        this.DIc.set("DynamicPortalCreatorComponent", [DynamicPortalCreatorComponent_1.DynamicPortalCreatorComponent]);
        this.DIc.set("LocationSafetyComponent", [SafetyLocationComponent_1.SafetyLocationComponent]);
        this.DIc.set("CollectComponent", [CollectComponent_1.CollectComponent]);
        this.DIc.set("RenderSpecifiedRangeComponent", [RenderMaskComponent_1.RenderMaskComponent]);
        this.DIc.set("MonitorComponent", [SceneItemCameraAlertComponent_1.SceneItemCameraAlertComponent, RangeComponent_1.RangeComponent]);
        this.DIc.set("BatchBulletCasterComponent", [BatchBulletCasterComponent_1.BatchBulletCasterComponent]);
        this.DIc.set("ClientConditionListenerComponent", [ClientConditionListenerComponent_1.ClientConditionListenerComponent]);
        this.DIc.set("AirPassageComponent", [SceneItemWindPipelineComponent_1.SceneItemWindPipelineComponent]);
        this.DIc.set("InhalationAbilityComponent", [SceneItemInhalationComponent_1.SceneItemInhalationComponent]);
        this.DIc.set("InhaledItemComponent", [SceneItemInhaledItemComponent_1.SceneItemInhaledItemComponent]);
        this.DIc.set("PullingObjectFoundation", [SceneItemGenericOutletComponent_1.SceneItemGenericOutletComponent]);
        this.DIc.set("LevelPrefabPerformComponent", [SubActorPerformanceComponent_1.SubActorPerformanceComponent]);
        this.DIc.set("SceneItemAiComponent", [SmartObjectComponent_1.SmartObjectComponent]);
        this.DIc.set("LevelQteComponent", [LevelQteComponent_1.LevelQteComponent]);
        this.DIc.set("WalkingPatternComponent", [GamePlayWalkingPatternComponent_1.GamePlayWalkingPatternComponent]);
        this.DIc.set("VehicleComponent", [VehicleSceneItemPerformComponent_1.VehicleSceneItemPerformComponent, SceneItemVehicleComponent_1.SceneItemVehicleComponent]);
        this.DIc.set("GravityFlipComponent", [SceneItemGravityFlipComponent_1.SceneItemGravityFlipComponent]);
        this.DIc.set("WindSourceComponent", [WindDirectionalSourceComponent_1.WindDirectionalSourceComponent]);
        this.DIc.set("GodKingFrequencyControllerComponent", [GodKingFrequencyControllerComponent_1.GodKingFrequencyControllerComponent]);
        this.DIc.set("TemplateEntitySpawnerComponent", [TemplateEntitySpawnerComponent_1.TemplateEntitySpawnerComponent]);
        this.DIc.set("CurveControlComponent", [SceneItemCurveControlComponent_1.SceneItemCurveControlComponent]);
        this.DIc.set("SceneItemEventListenerComponent", [SceneItemEventListenerComponent_1.SceneItemEventListenerComponent]);
        this.DIc.set("RollBlockComponent", [RbBlockComponent_1.RbBlockComponent]);
        this.DIc.set("RollBlockFloorComponent", [RbFloorComponent_1.RbFloorComponent]);
        this.DIc.set("RollBlockItemComponent", [RbItemComponent_1.RbItemComponent]);
        this.DIc.set("SunSpiritGearComponent", [SceneItemSunSpiritGearComponent_1.SceneItemSunSpiritGearComponent]);
        this.DIc.set("SunSpiritLauncherComponent", [SceneItemSunSpiritLauncherComponent_1.SceneItemSunSpiritLauncherComponent]);
        this.DIc.set("ExtraRangeComponent", [BaseCrowdAiComponent_1.BaseCrowdAiComponent]);
        this.DIc.set("MotorSlideComponent", [MotorcycleRailComponent_1.MotorcycleRailComponent]);
        this.DIc.set("RoadNetworkNavigationComponent", [RoadNetworkNavigationComponent_1.RoadNetworkNavigationComponent]);
        this.DIc.set("VisionDisplayComponent", [SmartObjectComponent_1.SmartObjectComponent]);
        this.DIc.set("ProceduralVisualComponent", [ProceduralVisualComponent_1.ProceduralVisualComponent]);
        this.DIc.set("ExhibitComponent", [SceneItemExhibitComponent_1.SceneItemExhibitComponent]);
        this.DIc.set("ProceduralMaterialComponent", [SceneItemProceduralMaterialComponent_1.SceneItemProceduralMaterialComponent]);
        this.DIc.set("FlowerPollutionComponent", [FlowerPollutionComponent_1.FlowerPollutionComponent]);
        this.DIc.set("ProjectorComponent", [ProjectorComponent_1.ProjectorComponent]);
        this.DIc.set("QuickHackComponent", [SceneItemQuickHackComponent_1.SceneItemQuickHackComponent]);
        this.DIc.set("DragActorPlayComponent", [DragActorPlayComponent_1.DragActorPlayComponent]);
        this.DIc.set("DollGrabMachineComponent", [SceneItemDollGrabMachineComponent_1.SceneItemDollGrabMachineComponent]);
        this.DIc.set("PathDrivenActorSpawnerComponent", [PathDrivenActorSpawnerComponent_1.PathDrivenActorSpawnerComponent]);
        this.DIc.set("DollGrabShowcaseComponent", [SceneItemDollGrabShowcaseComponent_1.SceneItemDollGrabShowcaseComponent]);
        this.DIc.set("ElementalEffectComponent", [SceneItemElementalDetectableComponent_1.SceneItemElementalDetectableComponent]);
        this.DIc.set("ElementalHolderComponent", [SceneItemElementalFieldComponent_1.SceneItemElementalFieldComponent]);
        this.DIc.set("Graph3dComponent", [SceneItemGraphComponent_1.SceneItemGraphComponent]);
        this.DIc.set("Graph3dEffectComponent", [SceneItemGraphEffectComponent_1.SceneItemGraphEffectComponent]);
        this.DIc.set("ElementalBoxFoundationComponent", [SceneItemElementalCoreFoundationComponent_1.SceneItemElementalCoreFoundationComponent]);
        this.DIc.set("ElementalWellComponent", [SceneItemElementalWellComponent_1.SceneItemElementalWellComponent]);
        this.DIc.set("StreamingSourceTriggerPointComponent", [SceneItemStreamingTriggerComponent_1.SceneItemStreamingTriggerComponent]);
        this.DIc.set("SceneTextComponent", [SceneItemTextComponent_1.SceneItemTextComponent])
    }
    static yna()
    {
        this.Ina.set("CharacterConnectorComponent", [PawnSensoryComponent_1.PawnSensoryComponent, CommonConnectComponent_1.CommonConnectComponent]);
        this.Ina.set("HackManagementComponent", [HackManagementComponent_1.HackManagementComponent])
    }
}(exports.WorldEntityHelper = WorldEntityHelper).Hor = 0n;
WorldEntityHelper.Wor = 0n;
WorldEntityHelper.jor = 0n;
WorldEntityHelper.w4l = 0n;
WorldEntityHelper.Cn1 = 0n;
WorldEntityHelper.b9S = new Map;
WorldEntityHelper.For = new Map;
WorldEntityHelper.ComponentPriority = new Map;
WorldEntityHelper.cOS = new Map;
WorldEntityHelper.BIc = new Map;
WorldEntityHelper.DIc = new Map;
WorldEntityHelper.d11 = new Map;
WorldEntityHelper.Ina = new Map;
Global_1.Global.WorldEntityHelper = WorldEntityHelper;
//# sourceMappingURL=WorldEntityHelper.js.map
