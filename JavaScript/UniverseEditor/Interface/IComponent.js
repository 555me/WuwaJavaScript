"use strict";

function getComponent(o, e)
{
    o = o[e];
    if (o && !o.Disabled) return o
}

function getOriginalComponent(o, e)
{
    return o[e]
}
var EInteractPlayerDiractionType, EInteractTurnAround, EAiWanderType, EStateRepPerfType, EWorldLevelBonus, EFightMusicsSwitchType, ERewardDropType, EAudioRangeType, EAkEventType, EAudioType, ETrampleTipType, EEntityGroupFailureCondition, EPilotThrowPointVisualType, EPilotThrowAutoThrowType, EMotorAutoEjectType, EMotorInteractConstraintType, EHookLockScreenDetectType, EHookFetchMoveMode, EBulletCreateCondition, EScanMode, EAimPointType, ETeleControlDestroyCondition, EThrowMotion, EDirection, ETeleCtrlTriggerType, EItemFoundation, EPullingFoundation, ESpawnMonsterStartCondition, ESpawnMonsterCompleteCondition, ESpawnMonsterPreCondition, ESpawnMonsterConstraint, EHitLogicType, EHitBulletType, ETargetGearGroupSuccessCondition, ETargetGearGroupFailureCondition, EGearHitAffectType, EGroupFinishConfig, ENpcStandbyShowMode, ENpcStandbyShowFinitelyPlayMode, ENpcUiInteractType, ESpecialNpcType, ESpecialNpcMarkType, ELiftBuffType, EConveyorBeltFieldType, EConveyorBeltMoveType, ETriggerMode, EReviveType, EColorChangeStrategyOfSplineEffect, EMonsterShowOnDeathType, ESplineLine, ESplineType, EPointGroupGenerateType, EEffectSplineCreateMode, EPatrolMoveState, EPatrolCycleMode, ELevelAiCycleMode, EMotorSlideOffDirection, EControllerType, EReboundOptionType, EFillType, EJigsawCompleteCondition, EExploreSkillInteractType, EMechascoutDragType, EFoxJumpInteractPointRelationType, EExploreSkillSearchTargetCfg, EFanInteractType, EFanGearType, ECollisionChannelPreset, EBeamLayoutType, EAiGearStrategy, EPickInteraction, EDetectionFrequency, EBatchBulletMovementType, EGroupAiMode, EGroupAiFormationBasis, EGroupAiEcologyGameplayType, EInhalationPerformanceType, EInhaledPerResultType, ERenderSpecifiedRangeType, EWindSourceType, EMonsterChooseType, EPointChooseType, ERangeConstraint, EProceduralVisualType, ELookAtTargetType, ELookAtInvalidProcess, ESearchlightRotateAxis, EQuickHackAutoCloseType, EDollGrabShowcaseBelongType, EWuWaGoEntityType, EWuWaGoGridLinkType, EWuWaGoGridRotationType, EWuWaGoHintStepType, EDragHintType, EPathDrivenActorMoveType, EPathDrivenActorSpawnType, EPathDrivenActorInitialSpawnHandleType, EIntervalSplineSpawnAudioConfigType, EGraph3dType, EGraph3dEffectType, ENoiseRemovalColor, ENoiseRemovalBoarderShape;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ETargetGearGroupFailureCondition = exports.ETargetGearGroupSuccessCondition = exports.EHitBulletType = exports.EHitLogicType = exports.ESpawnMonsterConstraint = exports.ESpawnMonsterPreCondition = exports.ESpawnMonsterCompleteCondition = exports.ESpawnMonsterStartCondition = exports.EPullingFoundation = exports.EItemFoundation = exports.ETeleCtrlTriggerType = exports.EDirection = exports.EThrowMotion = exports.ETeleControlDestroyCondition = exports.EAimPointType = exports.EScanMode = exports.EBulletCreateCondition = exports.EHookFetchMoveMode = exports.EHookLockScreenDetectType = exports.EMotorInteractConstraintType = exports.EMotorAutoEjectType = exports.EPilotThrowAutoThrowType = exports.EPilotThrowPointVisualType = exports.EEntityGroupFailureCondition = exports.ETrampleTipType = exports.EAudioType = exports.EAkEventType = exports.EAudioRangeType = exports.ERewardDropType = exports.rewardTypeCollectConfig = exports.rewardTypeCommonConfig = exports.rewardTypeCnMap = exports.aoizLayerValues = exports.aoiXyLayerValues = exports.aoiLayersValidInGroup = exports.AOI_EXITRANGE_INCREMENT = exports.entityCategoryConfig = exports.EFightMusicsSwitchType = exports.EWorldLevelBonus = exports.stateRepPerfType2TagLastPart = exports.EStateRepPerfType = exports.EAiWanderType = exports.EInteractTurnAround = exports.EInteractPlayerDiractionType = exports.DEFAULT_INIT_SPEED = exports.getOriginalComponent = exports.getComponent = exports.componentList = exports.componentInterfaceMap = exports.componentMap = void 0;
exports.EPointChooseType = exports.EMonsterChooseType = exports.EWindSourceType = exports.ERenderSpecifiedRangeType = exports.EInhaledPerResultType = exports.EInhalationPerformanceType = exports.EGroupAiEcologyGameplayType = exports.EGroupAiFormationBasis = exports.EGroupAiMode = exports.EBatchBulletMovementType = exports.EDetectionFrequency = exports.EPickInteraction = exports.EAiGearStrategy = exports.EBeamLayoutType = exports.ECollisionChannelPreset = exports.levelPrefabBpPathConfig = exports.EFanGearType = exports.EFanInteractType = exports.EExploreSkillSearchTargetCfg = exports.EFoxJumpInteractPointRelationType = exports.EMechascoutDragType = exports.EExploreSkillInteractType = exports.EJigsawCompleteCondition = exports.EFillType = exports.EReboundOptionType = exports.EControllerType = exports.EMotorSlideOffDirection = exports.ELevelAiCycleMode = exports.EPatrolCycleMode = exports.patrolMoveStateNameByValue = exports.EPatrolMoveState = exports.EEffectSplineCreateMode = exports.EPointGroupGenerateType = exports.ESplineType = exports.ESplineLine = exports.EMonsterShowOnDeathType = exports.EColorChangeStrategyOfSplineEffect = exports.EReviveType = exports.runtimePlatformCnMap = exports.ETriggerMode = exports.EConveyorBeltMoveType = exports.EConveyorBeltFieldType = exports.ELiftBuffType = exports.ESpecialNpcMarkType = exports.ESpecialNpcType = exports.ENpcUiInteractType = exports.ENpcStandbyShowFinitelyPlayMode = exports.ENpcStandbyShowMode = exports.EGroupFinishConfig = exports.EGearHitAffectType = void 0;
exports.ENoiseRemovalBoarderShape = exports.ENoiseRemovalColor = exports.EGraph3dEffectType = exports.EGraph3dType = exports.EIntervalSplineSpawnAudioConfigType = exports.EPathDrivenActorInitialSpawnHandleType = exports.EPathDrivenActorSpawnType = exports.EPathDrivenActorMoveType = exports.EDragHintType = exports.EWuWaGoHintStepType = exports.EWuWaGoGridRotationType = exports.EWuWaGoGridLinkType = exports.EWuWaGoEntityType = exports.dollGrabShowcaseBelongTypeCnMapper = exports.EDollGrabShowcaseBelongType = exports.EQuickHackAutoCloseType = exports.ESearchlightRotateAxis = exports.ELookAtInvalidProcess = exports.ELookAtTargetType = exports.EProceduralVisualType = exports.ERangeConstraint = void 0;
exports.componentMap = {
    AirWallSpawnerComponent: void 0,
    ActorStateComponent: void 0,
    AiComponent: void 0,
    LevelAiComponent: void 0,
    AttributeComponent: void 0,
    BaseInfoComponent: void 0,
    BehaviorFlowComponent: void 0,
    CalculateComponent: void 0,
    EntitySpawnerComponent: void 0,
    EntityStateComponent: void 0,
    SceneItemAttributeComponent: void 0,
    EventComponent: void 0,
    FlowComponent: void 0,
    GrabComponent: void 0,
    InteractComponent: void 0,
    InteractiveComponent: void 0,
    LampComponent: void 0,
    MoveComponent: void 0,
    NpcComponent: void 0,
    RefreshComponent: void 0,
    RefreshGroupComponent: void 0,
    RefreshEntityComponent: void 0,
    RefreshSingleComponent: void 0,
    RewardComponent: void 0,
    RotatorComponent: void 0,
    RotatorComponent2: void 0,
    RoleMotionInteractComponent: void 0,
    SimpleComponent: void 0,
    SphereComponent: void 0,
    SphereFactoryComponent: void 0,
    SpringBoardComponent: void 0,
    SpringComponent: void 0,
    SpawnMonsterComponent: void 0,
    StateComponent: void 0,
    SwitcherComponent: void 0,
    TalkComponent: void 0,
    TrampleUe5Component: void 0,
    TreasureBoxComponent: void 0,
    TriggerUe5Component: void 0,
    UndergroundComponent: void 0,
    VarComponent: void 0,
    TriggerComponent: void 0,
    HookLockPoint: void 0,
    HookFetchComponent: void 0,
    TargetGearComponent: void 0,
    TargetGearGroupComponent: void 0,
    ItemFoundation: void 0,
    ItemFoundation2: void 0,
    PullingObjectFoundation: void 0,
    JigsawItem: void 0,
    JigsawFoundation: void 0,
    CollectComponent: void 0,
    TeleControl2: void 0,
    DestructibleItem: void 0,
    LevelPlayComponent: void 0,
    VisionComponent: void 0,
    VisionCaptureComponent: void 0,
    ResetEntitiesPosComponent: void 0,
    EntityGroupComponent: void 0,
    AdsorbComponent: void 0,
    TeleportComponent: void 0,
    TrampleComponent: void 0,
    NpcPerformComponent: void 0,
    InteractGearComponent: void 0,
    LiftComponent: void 0,
    FollowTrackComponent: void 0,
    SceneItemLifeCycleComponent: void 0,
    BubbleComponent: void 0,
    FightInteractComponent: void 0,
    NearbyTrackingComponent: void 0,
    EntityPackageComponent: void 0,
    SkyboxComponent: void 0,
    StateHintComponent: void 0,
    EntityVisibleComponent: void 0,
    CombinedVisibleGroupComponent: void 0,
    WeaponComponent: void 0,
    DungeonEntryComponent: void 0,
    ResurrectionComponent: void 0,
    BuffProducerComponent: void 0,
    BuffConsumerComponent: void 0,
    GuideLineCreatorComponent: void 0,
    InteractAudioComponent: void 0,
    DropComponent: void 0,
    AdviseItemComponent: void 0,
    VisionItemComponent: void 0,
    MonsterComponent: void 0,
    CombatComponent: void 0,
    EntityListComponent: void 0,
    AnimalComponent: void 0,
    EntityAudioComponent: void 0,
    EntityStateAudioComponent: void 0,
    EntityCustomAudioComponent: void 0,
    SceneItemMovementComponent: void 0,
    RangeComponent: void 0,
    ExtraRangeComponent: void 0,
    TimelineTrackControlComponent: void 0,
    SplineComponent: void 0,
    SceneActorRefComponent: void 0,
    EditCustomAoiComponent: void 0,
    SceneBulletComponent: void 0,
    TurntableControlComponent: void 0,
    ConditionListenerComponent: void 0,
    AttachTargetComponent: void 0,
    ReboundComponent: void 0,
    LevitateMagnetComponent: void 0,
    PhotoTargetComponent: void 0,
    AiAlertNotifyComponent: void 0,
    MonsterGachaItemComponent: void 0,
    MonsterGachaBaseComponent: void 0,
    ProgressBarControlComponent: void 0,
    ConveyorBeltComponent: void 0,
    DynamicTeleportComponent: void 0,
    ExploreSkillInteractComponent: void 0,
    ExploreSkillInteractGroupComponent: void 0,
    FanComponent: void 0,
    ResetSelfPosComponent: void 0,
    PasserbyNpcSpawnComponent: void 0,
    ModelComponent: void 0,
    EntityBundleComponent: void 0,
    BeamCastComponent: void 0,
    BeamReceiveComponent: void 0,
    TimeStopComponent: void 0,
    PortalComponent: void 0,
    NoRenderPortalComponent: void 0,
    EffectAreaComponent: void 0,
    PhysicsConstraintComponent: void 0,
    FollowDecorationComponent: void 0,
    FollowShooterComponent: void 0,
    ConnectorComponent: void 0,
    CharacterConnectorComponent: void 0,
    HitComponent: void 0,
    DynamicPortalCreatorComponent: void 0,
    AiGearStrategyComponent: void 0,
    PickInteractComponent: void 0,
    ClientTriggerComponent: void 0,
    LocationSafetyComponent: void 0,
    BatchBulletCasterComponent: void 0,
    VehicleComponent: void 0,
    EnrichmentAreaComponent: void 0,
    ChessmanComponent: void 0,
    MonitorComponent: void 0,
    GroupAiComponent: void 0,
    InhalationAbilityComponent: void 0,
    InhaledItemComponent: void 0,
    AirPassageComponent: void 0,
    RenderSpecifiedRangeComponent: void 0,
    LevelPrefabPerformComponent: void 0,
    SceneItemAiComponent: void 0,
    GravityFlipComponent: void 0,
    LevelSequenceFrameEventComponent: void 0,
    LevelQteComponent: void 0,
    WalkingPatternComponent: void 0,
    LifePointCenterComponent: void 0,
    HackManagementComponent: void 0,
    ClientConditionListenerComponent: void 0,
    TemplateEntitySpawnerComponent: void 0,
    WindSourceComponent: void 0,
    SlideRailComponent: void 0,
    CurveControlComponent: void 0,
    EntityBatchRefreshComponent: void 0,
    SimpleCombatComponent: void 0,
    GridObjectComponent: void 0,
    GodKingFrequencyControllerComponent: void 0,
    PerformanceOptimizationComponent: void 0,
    SceneItemEventListenerComponent: void 0,
    DynamicSpawnMonsterPointComponent: void 0,
    DynamicSpawnMonsterComponent: void 0,
    RollBlockComponent: void 0,
    RollBlockFloorComponent: void 0,
    RollBlockItemComponent: void 0,
    SunSpiritCollectComponent: void 0,
    SunSpiritLauncherComponent: void 0,
    SunSpiritGearComponent: void 0,
    MotorSlideComponent: void 0,
    ProceduralVisualComponent: void 0,
    RoadNetworkNavigationComponent: void 0,
    DynamicEntityRewardComponent: void 0,
    FurnitureSlotComponent: void 0,
    VisionDisplayComponent: void 0,
    SystemModuleDataSyncComponent: void 0,
    ExhibitComponent: void 0,
    SlidePerformComponent: void 0,
    TimeScheduleComponent: void 0,
    ProjectorComponent: void 0,
    ProceduralMaterialComponent: void 0,
    GameplayDataPersistenceComponent: void 0,
    FlowerPollutionComponent: void 0,
    QuickHackComponent: void 0,
    DollGrabMachineComponent: void 0,
    DollGrabShowcaseComponent: void 0,
    WuWaGoComponent: void 0,
    DragActorPlayComponent: void 0,
    PathDrivenActorSpawnerComponent: void 0,
    ElementalHolderComponent: void 0,
    ElementalEffectComponent: void 0,
    IndependentSystemRewardComponent: void 0,
    Graph3dComponent: void 0,
    Graph3dEffectComponent: void 0,
    ElementalBoxFoundationComponent: void 0,
    ElementalWellComponent: void 0,
    StreamingSourceTriggerPointComponent: void 0,
    NoiseRemovalComponent: void 0,
    SceneTextComponent: void 0,
    NavMeshComponent: void 0,
    DynamicLevelPlayRandomPointComponent: void 0,
    DynamicLevelPlayComponent: void 0,
    FrequencyPaintComponent: void 0,
    TurntableConnectorComponent: void 0
};
exports.componentInterfaceMap = exports.componentMap;
exports.componentList = Object.keys(exports.componentInterfaceMap).sort();
exports.getComponent = getComponent;
exports.getOriginalComponent = getOriginalComponent;
exports.DEFAULT_INIT_SPEED = 150,
    function (o)
    {
        o.Npc = "Npc";
        o.LeisureInteraction = "LeisureInteraction"
    }(EInteractPlayerDiractionType = exports.EInteractPlayerDiractionType || (exports.EInteractPlayerDiractionType = {})),
    function (o)
    {
        o.FaceEachOther = "FaceEachOther";
        o.FaceEachOtherWithRecoveryImmediately = "FaceEachOtherWithRecoveryImmediately";
        o.PlayerTurnToInteractor = "PlayerTurnToInteractor"
    }(EInteractTurnAround = exports.EInteractTurnAround || (exports.EInteractTurnAround = {})),
    function (o)
    {
        o[o.SmallRange = 300] = "SmallRange";
        o[o.MiddleRange = 600] = "MiddleRange", o[o.BigRange = 1e3] = "BigRange";
        o[o.SmallRangeLargeBody = 301] = "SmallRangeLargeBody";
        o[o.MiddleRangeLargeBody = 601] = "MiddleRangeLargeBody";
        o[o.BigRangeLargeBody = 1001] = "BigRangeLargeBody"
    }(EAiWanderType = exports.EAiWanderType || (exports.EAiWanderType = {})),
    function (o)
    {
        o.SkillId = "SkillId";
        o.MontagePath = "MontagePath";
        o.Effects = "Effects"
    }(EStateRepPerfType = exports.EStateRepPerfType || (exports.EStateRepPerfType = {}));
exports.stateRepPerfType2TagLastPart = {
        [EStateRepPerfType.MontagePath]: "替换蒙太奇",
        [EStateRepPerfType.SkillId]: "替换技能",
        [EStateRepPerfType.Effects]: "替换特效"
    },
    function (o)
    {
        o[o.WorldLevelTable = 0] = "WorldLevelTable";
        o[o.AreaBouns = 1] = "AreaBouns"
    }(EWorldLevelBonus = exports.EWorldLevelBonus || (exports.EWorldLevelBonus = {})), (EFightMusicsSwitchType = exports.EFightMusicsSwitchType || (exports.EFightMusicsSwitchType = {})).SwitchByTag = "SwitchByTag";
exports.entityCategoryConfig = {
    MonsterMatchType: "怪物类型",
    ControlMatchType: "控物类型",
    ItemFoundation: "底座类型",
    DestructibleType: "可破坏物"
};
exports.AOI_EXITRANGE_INCREMENT = 1e3;
exports.aoiLayersValidInGroup = {
    [0]: !0,
    1: !0,
    3: !0,
    7: !0,
    8: !0,
    2: !1,
    6: !0,
    9: !1
};
exports.aoiXyLayerValues = {
    [0]: 6e3,
    1: 24e3,
    2: 99e3,
    3: 11e3,
    6: 3e3,
    7: 9e3,
    8: 14e3,
    9: 49e3
};
exports.aoizLayerValues = {
    [0]: -1,
    1: 24e3,
    2: 6e3,
    3: 3e3,
    4: 5e4
};
exports.rewardTypeCnMap = {
    [0]: "附近掉落",
    1: "房主掉落",
    2: "采集物掉落",
    3: "实体行为发放"
};
exports.rewardTypeCommonConfig = [0, 1, 3];
exports.rewardTypeCollectConfig = [0, 1, 2],
    function (o)
    {
        o.Death = "Death";
        o.HostInteract = "HostInteract"
    }(ERewardDropType = exports.ERewardDropType || (exports.ERewardDropType = {})),
    function (o)
    {
        o.SceneActorRefComp = "SceneActorRefComp";
        o.RangeComp = "RangeComp";
        o.AOI = "AOI"
    }(EAudioRangeType = exports.EAudioRangeType || (exports.EAudioRangeType = {})),
    function (o)
    {
        o.Point = "Point";
        o.Box = "Box";
        o.Default = "Default"
    }(EAkEventType = exports.EAkEventType || (exports.EAkEventType = {})),
    function (o)
    {
        o.AudioAMB = "AudioAMB";
        o.AudioBGM = "AudioBGM"
    }(EAudioType = exports.EAudioType || (exports.EAudioType = {})),
    function (o)
    {
        o.CountDownTextTip = "CountDownTextTip";
        o.MechaTrackCountDownTip = "MechaTrackCountDownTip"
    }(ETrampleTipType = exports.ETrampleTipType || (exports.ETrampleTipType = {})),
    function (o)
    {
        o.SequentialState = "SequentialState";
        o.ArbitraryState = "ArbitraryState"
    }(EEntityGroupFailureCondition = exports.EEntityGroupFailureCondition || (exports.EEntityGroupFailureCondition = {})),
    function (o)
    {
        o.Normal = "Normal";
        o.MainStory = "MainStory";
        o.PlantFlag = "PlantFlag"
    }(EPilotThrowPointVisualType = exports.EPilotThrowPointVisualType || (exports.EPilotThrowPointVisualType = {})),
    function (o)
    {
        o.LowAngle = "LowAngle";
        o.HighAngle = "HighAngle"
    }(EPilotThrowAutoThrowType = exports.EPilotThrowAutoThrowType || (exports.EPilotThrowAutoThrowType = {})),
    function (o)
    {
        o.NextHook = "NextHook";
        o.PositionEntity = "PositionEntity"
    }(EMotorAutoEjectType = exports.EMotorAutoEjectType || (exports.EMotorAutoEjectType = {})), (EMotorInteractConstraintType = exports.EMotorInteractConstraintType || (exports.EMotorInteractConstraintType = {})).FaceToTarget = "FaceToTarget",
    function (o)
    {
        o.CentralEllipse = "CentralEllipse";
        o.FullScreen = "FullScreen"
    }(EHookLockScreenDetectType = exports.EHookLockScreenDetectType || (exports.EHookLockScreenDetectType = {})), (EHookFetchMoveMode = exports.EHookFetchMoveMode || (exports.EHookFetchMoveMode = {})).Uniform = "Uniform",
    function (o)
    {
        o.OnHit = "OnHit";
        o.OnMatching = "OnMatching";
        o.OnCollision = "OnCollision";
        o.OnThrowTriggerTime = "OnThrowDelayTime";
        o.OpenGravityCollision = "OpenGravityCollision"
    }(EBulletCreateCondition = exports.EBulletCreateCondition || (exports.EBulletCreateCondition = {})),
    function (o)
    {
        o[o.Camera = 0] = "Camera";
        o[o.Surround = 1] = "Surround"
    }(EScanMode = exports.EScanMode || (exports.EScanMode = {})),
    function (o)
    {
        o[o.Normal = 0] = "Normal";
        o[o.Weakness = 1] = "Weakness"
    }(EAimPointType = exports.EAimPointType || (exports.EAimPointType = {})),
    function (o)
    {
        o.LetGo = "LetGo";
        o.CreateBullet = "CreateBullet";
        o.Throw = "Throw"
    }(ETeleControlDestroyCondition = exports.ETeleControlDestroyCondition || (exports.ETeleControlDestroyCondition = {})),
    function (o)
    {
        o.Projectile = "Projectile";
        o.Circumnutation = "Circumnutation";
        o.TrackTarget = "TrackTarget";
        o.Levitate = "Levitate";
        o.FreeFall = "FreeFall"
    }(EThrowMotion = exports.EThrowMotion || (exports.EThrowMotion = {})),
    function (o)
    {
        o.Right = "Right";
        o.Left = "Left"
    }(EDirection = exports.EDirection || (exports.EDirection = {})),
    function (o)
    {
        o.MechascoutJavelin = "MechascoutJavelin";
        o.MechascoutExplosiveBarrel = "MechascoutExplosiveBarrel"
    }(ETeleCtrlTriggerType = exports.ETeleCtrlTriggerType || (exports.ETeleCtrlTriggerType = {})),
    function (o)
    {
        o.CategoryMatching = "CategoryMatching";
        o.BuildingBlock = "BuildingBlock";
        o.PulseDevice = "PulseDevice";
        o.RangeAdsorption = "RangeAdsorption"
    }(EItemFoundation = exports.EItemFoundation || (exports.EItemFoundation = {})), (EPullingFoundation = exports.EPullingFoundation || (exports.EPullingFoundation = {})).CategoryMatching = "CategoryMatching",
    function (o)
    {
        o[o.Immediate = 0] = "Immediate";
        o[o.TriggerRange = 1] = "TriggerRange"
    }(ESpawnMonsterStartCondition = exports.ESpawnMonsterStartCondition || (exports.ESpawnMonsterStartCondition = {})),
    function (o)
    {
        o[o.AllKill = 0] = "AllKill";
        o[o.Duration = 1] = "Duration";
        o[o.QuantityRefill = 2] = "QuantityRefill"
    }(ESpawnMonsterCompleteCondition = exports.ESpawnMonsterCompleteCondition || (exports.ESpawnMonsterCompleteCondition = {})), (ESpawnMonsterPreCondition = exports.ESpawnMonsterPreCondition || (exports.ESpawnMonsterPreCondition = {})).DependOnPreceding = "DependOnPreceding", (ESpawnMonsterConstraint = exports.ESpawnMonsterConstraint || (exports.ESpawnMonsterConstraint = {})).CharacterForwardAnnularSector = "CharacterForwardAnnularSector",
    function (o)
    {
        o.ChangeNextState = "ChangeNextState";
        o.ChangeCountDownState = "ChangeCountDownState";
        o.ChangeLockState = "ChangeLockState";
        o.ChangeNextAndLockTargetState = "ChangeNextAndLockTargetState";
        o.ChangeTargetState = "ChangeTargetState";
        o.ChangeByPartHit = "ChangeByPartHit";
        o.ActionByHitType = "ActionByHitType"
    }(EHitLogicType = exports.EHitLogicType || (exports.EHitLogicType = {})),
    function (o)
    {
        o.OnlyDropAttack = "OnlyDropAttack";
        o.CrystalAttack = "CrystalAttack";
        o.PlayerAttack = "PlayerAttack";
        o.FixedBulletId = "FixedBulletId";
        o.AllCharacterAttack = "AllCharacterAttack";
        o.PlayerOrThrenodianAttack = "PlayerOrThrenodianAttack"
    }(EHitBulletType = exports.EHitBulletType || (exports.EHitBulletType = {})),
    function (o)
    {
        o.SameSpecificState = "SameSpecificState";
        o.SameArbitraryState = "SameArbitraryState";
        o.CountDownState = "CountDownState";
        o.SpecificTargetState = "SpecificTargetState"
    }(ETargetGearGroupSuccessCondition = exports.ETargetGearGroupSuccessCondition || (exports.ETargetGearGroupSuccessCondition = {})),
    function (o)
    {
        o.ArbitraryState = "ArbitraryState";
        o.SequentialState = "SequentialState";
        o.HitTargetEntity = "HitTargetEntity"
    }(ETargetGearGroupFailureCondition = exports.ETargetGearGroupFailureCondition || (exports.ETargetGearGroupFailureCondition = {})), (EGearHitAffectType = exports.EGearHitAffectType || (exports.EGearHitAffectType = {})).ChangeNextState = "ChangeNextState",
    function (o)
    {
        o.Silence = "Silence";
        o.Destroy = "Destroy"
    }(EGroupFinishConfig = exports.EGroupFinishConfig || (exports.EGroupFinishConfig = {})),
    function (o)
    {
        o.Finite = "Finite";
        o.Loop = "Loop";
        o.Sit = "Sit"
    }(ENpcStandbyShowMode = exports.ENpcStandbyShowMode || (exports.ENpcStandbyShowMode = {})),
    function (o)
    {
        o.Randomly = "Randomly";
        o.Orderly = "Orderly"
    }(ENpcStandbyShowFinitelyPlayMode = exports.ENpcStandbyShowFinitelyPlayMode || (exports.ENpcStandbyShowFinitelyPlayMode = {})),
    function (o)
    {
        o.HandInItem = "HandInItem";
        o.Shop = "Shop";
        o.AntiqueShop = "AntiqueShop";
        o.ChengXiaoShanShop = "ChengXiaoShanShop";
        o.Gramophone = "Gramophone";
        o.SoundBox3 = "SoundBox3";
        o.SunSpirit = "SunSpirit";
        o.ShopNew = "ShopNew";
        o.VillageInfr = "VillageInfr";
        o.SoundBox35 = "SoundBox35";
        o.DollGrabDelivery = "DollGrabDelivery"
    }(ENpcUiInteractType = exports.ENpcUiInteractType || (exports.ENpcUiInteractType = {})), (ESpecialNpcType = exports.ESpecialNpcType || (exports.ESpecialNpcType = {})).BaseRoleNpc = "BaseRoleNpc",
    function (o)
    {
        o.TrafficLight = "TrafficLight";
        o.IgnoreCameraHideNpc = "IgnoreCameraHideNpc";
        o.TriggerBlueprintFootprintEvent = "TriggerBlueprintFootprintEvent"
    }(ESpecialNpcMarkType = exports.ESpecialNpcMarkType || (exports.ESpecialNpcMarkType = {})),
    function (o)
    {
        o.DefaultLiftBuff = "DefaultLiftBuff";
        o.AllowJumpDash = "AllowJumpDash"
    }(ELiftBuffType = exports.ELiftBuffType || (exports.ELiftBuffType = {})),
    function (o)
    {
        o.DirectionalField = "DirectionalField";
        o.PointField = "PointField"
    }(EConveyorBeltFieldType = exports.EConveyorBeltFieldType || (exports.EConveyorBeltFieldType = {})), (EConveyorBeltMoveType = exports.EConveyorBeltMoveType || (exports.EConveyorBeltMoveType = {})).FixSpeed = "FixSpeed",
    function (o)
    {
        o[o.Distance = 0] = "Distance";
        o[o.Global = 1] = "Global"
    }(ETriggerMode = exports.ETriggerMode || (exports.ETriggerMode = {}));
exports.runtimePlatformCnMap = {
        [1]: "PC",
        2: "移动端"
    },
    function (o)
    {
        o[o.BigWorldDisableResurrectionItem = 12] = "BigWorldDisableResurrectionItem";
        o[o.BigWorldEnableResurrectionItem = 13] = "BigWorldEnableResurrectionItem"
    }(EReviveType = exports.EReviveType || (exports.EReviveType = {})), (EColorChangeStrategyOfSplineEffect = exports.EColorChangeStrategyOfSplineEffect || (exports.EColorChangeStrategyOfSplineEffect = {})).RGB = "RGB",
    function (o)
    {
        o[o.Effect = 0] = "Effect"
    }(EMonsterShowOnDeathType = exports.EMonsterShowOnDeathType || (exports.EMonsterShowOnDeathType = {})),
    function (o)
    {
        o.Linear = "Linear";
        o.Curve = "Curve";
        o.Constant = "Constant";
        o.CurveCustomTangent = "CurveCustomTangent"
    }(ESplineLine = exports.ESplineLine || (exports.ESplineLine = {})),
    function (o)
    {
        o.Common = "Common";
        o.Parkour = "Parkour";
        o.Butterfly = "Butterfly";
        o.Effect = "Effect";
        o.Patrol = "Patrol";
        o.LevelAI = "LevelAI";
        o.AirPassage = "AirPassage";
        o.ContinuesVariableSpeedMovement = "ContinuesVariableSpeedMovement";
        o.TimePatrol = "TimePatrol";
        o.Range = "Range";
        o.Way = "Way";
        o.MotorSlide = "MotorSlide";
        o.SwordRiderRail = "SwordRiderRail"
    }(ESplineType = exports.ESplineType || (exports.ESplineType = {})), (EPointGroupGenerateType = exports.EPointGroupGenerateType || (exports.EPointGroupGenerateType = {})).Layer = "Layer",
    function (o)
    {
        o.WholeLine = "WholeLine";
        o.EquidistantPoint = "EquidistantPoint"
    }(EEffectSplineCreateMode = exports.EEffectSplineCreateMode || (exports.EEffectSplineCreateMode = {})),
    function (o)
    {
        o[o.Walk = 1] = "Walk";
        o[o.Run = 2] = "Run";
        o[o.Sprint = 3] = "Sprint"
    }(EPatrolMoveState = exports.EPatrolMoveState || (exports.EPatrolMoveState = {}));
exports.patrolMoveStateNameByValue = {
        [EPatrolMoveState.Walk]: "走",
        [EPatrolMoveState.Run]: "跑",
        [EPatrolMoveState.Sprint]: "冲刺"
    },
    function (o)
    {
        o.Loop = "Loop";
        o.Once = "Once"
    }(EPatrolCycleMode = exports.EPatrolCycleMode || (exports.EPatrolCycleMode = {})), (ELevelAiCycleMode = exports.ELevelAiCycleMode || (exports.ELevelAiCycleMode = {})).Loop = "Loop",
    function (o)
    {
        o.Left = "Left";
        o.Right = "Right"
    }(EMotorSlideOffDirection = exports.EMotorSlideOffDirection || (exports.EMotorSlideOffDirection = {})),
    function (o)
    {
        o.FreeAngle = "FreeAngle";
        o.FixedAngle = "FixedAngle"
    }(EControllerType = exports.EControllerType || (exports.EControllerType = {})), (EReboundOptionType = exports.EReboundOptionType || (exports.EReboundOptionType = {})).ForwardFront = "ForwardFront",
    function (o)
    {
        o.Fixed = "Fixed";
        o.Direction = "Direction"
    }(EFillType = exports.EFillType || (exports.EFillType = {})),
    function (o)
    {
        o.ActivateAllCorrectPiece = "ActivateAllCorrectPiece";
        o.ActivateSpecifiedPiece = "ActivateSpecifiedPiece";
        o.PutInTheSpecifiedPiece = "PutInTheSpecifiedPiece";
        o.ActivateRenjuPiece = "ActivateRenjuPiece"
    }(EJigsawCompleteCondition = exports.EJigsawCompleteCondition || (exports.EJigsawCompleteCondition = {})),
    function (o)
    {
        o.PullGiant = "PullGiant";
        o.StatueInteractPoint = "StatueInteractPoint";
        o.PullStatue = "PullStatue";
        o.RagDollCrushingRock = "RagDollCrushingRock";
        o.RagDollDestroySolidRock = "RagDollDestroySolidRock";
        o.LonelyDollPollutant = "LonelyDollPollutant";
        o.QuantumDiffusion = "QuantumDiffusion";
        o.Custom = "Custom";
        o.MechascoutDrag = "MechascoutDrag";
        o.ArrowInteractPoint = "ArrowInteractPoint";
        o.FollowShooterInteractPoint = "FollowShooterInteractPoint";
        o.FoxJumpInteractPoint = "FoxJumpInteractPoint";
        o.MonsterSummonInteractPoint = "MonsterSummonInteractPoint";
        o.Eavesdrop = "Eavesdrop";
        o.GraffitiPuzzle = "GraffitiPuzzle"
    }(EExploreSkillInteractType = exports.EExploreSkillInteractType || (exports.EExploreSkillInteractType = {})),
    function (o)
    {
        o.Instant = "Instant";
        o.LongPress = "LongPress"
    }(EMechascoutDragType = exports.EMechascoutDragType || (exports.EMechascoutDragType = {})),
    function (o)
    {
        o.ThisEntity = "ThisEntity";
        o.PathDrivenSpawnedActor = "PathDrivenSpawnedActor"
    }(EFoxJumpInteractPointRelationType = exports.EFoxJumpInteractPointRelationType || (exports.EFoxJumpInteractPointRelationType = {})),
    function (o)
    {
        o.AngleWeight = "AngleWeight";
        o.EnterScreenWeight = "EnterScreenWeight"
    }(EExploreSkillSearchTargetCfg = exports.EExploreSkillSearchTargetCfg || (exports.EExploreSkillSearchTargetCfg = {})),
    function (o)
    {
        o.Hit = "Hit";
        o.FKey = "FKey"
    }(EFanInteractType = exports.EFanInteractType || (exports.EFanInteractType = {})),
    function (o)
    {
        o.ReboundPlateGear = "ReboundPlateGear";
        o.LightDeliver = "LightDeliver "
    }(EFanGearType = exports.EFanGearType || (exports.EFanGearType = {}));
exports.levelPrefabBpPathConfig = {
        Item: "/Game/Aki/Character/Item/BP_BaseItem.BP_BaseItem_C",
        InteractedBox: "/Game/Aki/GamePlay/InteractiveObject/BP_InteractedBox.BP_InteractedBox_C",
        PhysicsItem: "/Game/Aki/GamePlay/InteractiveObject/BP_PhysicsItem.BP_PhysicsItem_C"
    }, (ECollisionChannelPreset = exports.ECollisionChannelPreset || (exports.ECollisionChannelPreset = {})).CanBePassedThrough = "CanBePassedThrough", (EBeamLayoutType = exports.EBeamLayoutType || (exports.EBeamLayoutType = {})).BeamWall = "BeamWall",
    function (o)
    {
        o.RenjuStrategy = "RenjuStrategy";
        o.RaceStrategy = "RaceStrategy"
    }(EAiGearStrategy = exports.EAiGearStrategy || (exports.EAiGearStrategy = {})), (EPickInteraction = exports.EPickInteraction || (exports.EPickInteraction = {})).ChessmanInteract = "ChessmanInteract",
    function (o)
    {
        o.Low = "Low";
        o.Medium = "Medium";
        o.High = "High";
        o.SuperHigh = "SuperHigh"
    }(EDetectionFrequency = exports.EDetectionFrequency || (exports.EDetectionFrequency = {})),
    function (o)
    {
        o[o.Sprint = 0] = "Sprint";
        o[o.Stationary = 1] = "Stationary"
    }(EBatchBulletMovementType = exports.EBatchBulletMovementType || (exports.EBatchBulletMovementType = {})),
    function (o)
    {
        o.Default = "Default";
        o.Patrol = "Patrol";
        o.MonsterEcology = "MonsterEcology"
    }(EGroupAiMode = exports.EGroupAiMode || (exports.EGroupAiMode = {})),
    function (o)
    {
        o.Spline = "Spline";
        o.Default = "Default"
    }(EGroupAiFormationBasis = exports.EGroupAiFormationBasis || (exports.EGroupAiFormationBasis = {})), (EGroupAiEcologyGameplayType = exports.EGroupAiEcologyGameplayType || (exports.EGroupAiEcologyGameplayType = {})).FloatParade = "FloatParade",
    function (o)
    {
        o.Role = "Role";
        o.SceneItem = "SceneItem"
    }(EInhalationPerformanceType = exports.EInhalationPerformanceType || (exports.EInhalationPerformanceType = {})),
    function (o)
    {
        o.DestroySelf = "DestroySelf";
        o.ChangeSelfState = "ChangeSelfState"
    }(EInhaledPerResultType = exports.EInhaledPerResultType || (exports.EInhaledPerResultType = {})),
    function (o)
    {
        o.FlowerBridge = "FlowerBridge";
        o.BookPage = "BookPage";
        o.FogBarrier = "FogBarrier";
        o.QuantumFollowShooter = "QuantumFollowShooter";
        o.BeforeYourEyesSceneReveal = "BeforeYourEyesSceneReveal"
    }(ERenderSpecifiedRangeType = exports.ERenderSpecifiedRangeType || (exports.ERenderSpecifiedRangeType = {})),
    function (o)
    {
        o[o.Directional = 0] = "Directional"
    }(EWindSourceType = exports.EWindSourceType || (exports.EWindSourceType = {})), (EMonsterChooseType = exports.EMonsterChooseType || (exports.EMonsterChooseType = {})).RandomPoolChoose = "RandomPoolChoose", (EPointChooseType = exports.EPointChooseType || (exports.EPointChooseType = {})).SpawnMonsterPoint = "SpawnMonsterPoint", (ERangeConstraint = exports.ERangeConstraint || (exports.ERangeConstraint = {})).SearchSpawnMonsterPoint = "SearchSpawnMonsterPoint",
    function (o)
    {
        o.LookAt = "LookAt";
        o.SearchlightRotate = "SearchlightRotate"
    }(EProceduralVisualType = exports.EProceduralVisualType || (exports.EProceduralVisualType = {})),
    function (o)
    {
        o.Entity = "Entity";
        o.Player = "Player"
    }(ELookAtTargetType = exports.ELookAtTargetType || (exports.ELookAtTargetType = {})),
    function (o)
    {
        o.Reset = "Reset";
        o.DoNothing = "DoNothing"
    }(ELookAtInvalidProcess = exports.ELookAtInvalidProcess || (exports.ELookAtInvalidProcess = {})),
    function (o)
    {
        o.Yaw = "Yaw";
        o.Pitch = "Pitch"
    }(ESearchlightRotateAxis = exports.ESearchlightRotateAxis || (exports.ESearchlightRotateAxis = {})),
    function (o)
    {
        o.OnSkillSelected = "OnSkillSelected";
        o.OnUploadComplete = "OnUploadComplete"
    }(EQuickHackAutoCloseType = exports.EQuickHackAutoCloseType || (exports.EQuickHackAutoCloseType = {})), (EDollGrabShowcaseBelongType = exports.EDollGrabShowcaseBelongType || (exports.EDollGrabShowcaseBelongType = {})).LandOfXuanfang = "LandOfXuanfang";
exports.dollGrabShowcaseBelongTypeCnMapper = {
        [EDollGrabShowcaseBelongType.LandOfXuanfang]: "玄方地界展示柜"
    },
    function (o)
    {
        o.LevelCenter = "LevelCenter";
        o.MovableFloor = "MovableFloor";
        o.PullRod = "PullRod";
        o.PressureTrigger = "PressureTrigger";
        o.Gear = "Gear";
        o.SpikeTrap = "SpikeTrap";
        o.BowTrap = "BowTrap";
        o.SaveGrid = "SaveGrid";
        o.EndGrid = "EndGrid";
        o.StartGrid = "StartGrid"
    }(EWuWaGoEntityType = exports.EWuWaGoEntityType || (exports.EWuWaGoEntityType = {})),
    function (o)
    {
        o.EmptyGrid = "EmptyGrid";
        o.SingleLinkGrid = "SingleLinkGrid";
        o.RightAngleLinkGrid = "RightAngleLinkGrid";
        o.ThreeLinkGrid = "ThreeLinkGrid";
        o.StraightLinkGrid = "StraightLinkGrid";
        o.AllLinkGrid = "AllLinkGrid"
    }(EWuWaGoGridLinkType = exports.EWuWaGoGridLinkType || (exports.EWuWaGoGridLinkType = {})),
    function (o)
    {
        o.Front = "Front";
        o.Right = "Right";
        o.Left = "Left";
        o.Behind = "Behind"
    }(EWuWaGoGridRotationType = exports.EWuWaGoGridRotationType || (exports.EWuWaGoGridRotationType = {})),
    function (o)
    {
        o.Move = "Move";
        o.Interact = "Interact"
    }(EWuWaGoHintStepType = exports.EWuWaGoHintStepType || (exports.EWuWaGoHintStepType = {})),
    function (o)
    {
        o.Horizontal = "Horizontal";
        o.Vertical = "Vertical";
        o.FourWay = "FourWay"
    }(EDragHintType = exports.EDragHintType || (exports.EDragHintType = {})), (EPathDrivenActorMoveType = exports.EPathDrivenActorMoveType || (exports.EPathDrivenActorMoveType = {})).Spline = "Spline", (EPathDrivenActorSpawnType = exports.EPathDrivenActorSpawnType || (exports.EPathDrivenActorSpawnType = {})).IntervalSplineSpawn = "IntervalSplineSpawn", (EPathDrivenActorInitialSpawnHandleType = exports.EPathDrivenActorInitialSpawnHandleType || (exports.EPathDrivenActorInitialSpawnHandleType = {})).WaterBoxStagnation = "WaterBoxStagnation", (EIntervalSplineSpawnAudioConfigType = exports.EIntervalSplineSpawnAudioConfigType || (exports.EIntervalSplineSpawnAudioConfigType = {})).AllActorAddAudio = "AllActorAddAudio", (EGraph3dType = exports.EGraph3dType || (exports.EGraph3dType = {})).Normal = "Normal", (EGraph3dEffectType = exports.EGraph3dEffectType || (exports.EGraph3dEffectType = {})).FireBoxFish = "FireBoxFish",
    function (o)
    {
        o.Red = "Red";
        o.Blue = "Blue";
        o.Green = "Green";
        o.Black = "Black";
        o.Purple = "Purple";
        o.Core = "Core"
    }(ENoiseRemovalColor = exports.ENoiseRemovalColor || (exports.ENoiseRemovalColor = {})),
    function (o)
    {
        o.Box = "Box";
        o.Sphere = "Sphere"
    }(ENoiseRemovalBoarderShape = exports.ENoiseRemovalBoarderShape || (exports.ENoiseRemovalBoarderShape = {}));
//# sourceMappingURL=IComponent.js.map
