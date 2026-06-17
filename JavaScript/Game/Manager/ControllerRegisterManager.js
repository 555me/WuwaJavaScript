"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ControllerRegisterManager = void 0;
const Info_1 = require("../../Core/Common/Info"),
    Log_1 = require("../../Core/Common/Log"),
    GameBudgetInterfaceController_1 = require("../../Core/GameBudgetAllocator/GameBudgetInterfaceController"),
    BaseConfigController_1 = require("../../Launcher/BaseConfig/BaseConfigController"),
    AiModelController_1 = require("../AI/Common/AiModelController"),
    TestModuleBridge_1 = require("../Bridge/TestModuleBridge"),
    CameraController_1 = require("../Camera/CameraController"),
    CameraNearClipController_1 = require("../Camera/CameraNearClipController"),
    CapabilityController_1 = require("../Capability/CapabilityController"),
    InputCSharpProxyController_1 = require("../Controller/InputCSharpProxyController"),
    CrashCollectionController_1 = require("../CrashCollection/CrashCollectionController"),
    EffectAudioController_1 = require("../Effect/EffectSpec/EffectAudioController"),
    GameSettingsController_1 = require("../GameSettings/GameSettingsController"),
    InputController_1 = require("../Input/InputController"),
    InputSettingsController_1 = require("../InputSettings/InputSettingsController"),
    TouchUiEditController_1 = require("../InputSettings/TouchUiEdit/TouchUiEditController"),
    IosAuditController_1 = require("../IosAudit/IosAuditController"),
    KuroPushController_1 = require("../KuroPushSdk/KuroPushController"),
    KuroSdkController_1 = require("../KuroSdk/KuroSdkController"),
    KscController_1 = require("../KuroSimpleCombat/KscController"),
    LevelFlowController_1 = require("../LevelFlow/LevelFlowController"),
    LevelAimLineController_1 = require("../LevelGamePlay/AimLine/LevelAimLineController"),
    BigStuffedDollController_1 = require("../LevelGamePlay/BigStuffedDoll/BigStuffedDollController"),
    CipherController_1 = require("../LevelGamePlay/Cipher/CipherController"),
    DollGrabMachineController_1 = require("../LevelGamePlay/DollGrabMachine/DollGrabMachineController"),
    DollGrabShowcaseController_1 = require("../LevelGamePlay/DollGrabMachine/DollGrabShowcaseController"),
    FollowShooterHackController_1 = require("../LevelGamePlay/FollowShooterHack/FollowShooterHackController"),
    GongduolaSummonController_1 = require("../LevelGamePlay/GongduolaSummon/GongduolaSummonController"),
    GravityFlipController_1 = require("../LevelGamePlay/GravityFlip/GravityFlipController"),
    GuaranteeController_1 = require("../LevelGamePlay/Guarantee/GuaranteeController"),
    ItemInspectController_1 = require("../LevelGamePlay/ItemInspect/ItemInspectController"),
    LevelGamePlayController_1 = require("../LevelGamePlay/LevelGamePlayController"),
    LevelGeneralController_1 = require("../LevelGamePlay/LevelGeneralController"),
    LevelPickInteractController_1 = require("../LevelGamePlay/LevelPickControl/LevelPickInteractController"),
    ResetPlayerController_1 = require("../LevelGamePlay/ResetPlayer/ResetPlayerController"),
    RollBlockController_1 = require("../LevelGamePlay/RollBlock/RollBlockController"),
    SeekTraceController_1 = require("../LevelGamePlay/SeekTrace/SeekTraceController"),
    SplineConstrainedDragController_1 = require(
        "../LevelGamePlay/SplineConstrainedDrag/SplineConstrainedDragController"),
    SplineMoveTaskController_1 = require("../LevelGamePlay/SplineMoveTask/SplineMoveTaskController"),
    SundialControlController_1 = require("../LevelGamePlay/SundialControl/SundialControlController"),
    SunSpiritController_1 = require("../LevelGamePlay/SunSpirit/SunSpiritController"),
    TimeTrackController_1 = require("../LevelGamePlay/TimeTrackControl/TimeTrackController"),
    TurntableControlController_1 = require("../LevelGamePlay/TurntableControl/TurntableControlController"),
    UnopenedAreaController_1 = require("../LevelGamePlay/UnopenedArea/UnopenedAreaController"),
    WriteLetterController_1 = require("../LevelGamePlay/WriteLetter/WriteLetterController"),
    FormationAttributeController_1 = require("../Module/Abilities/FormationAttributeController"),
    FormationDataController_1 = require("../Module/Abilities/FormationDataController"),
    AchievementController_1 = require("../Module/Achievement/AchievementController"),
    ChessController_1 = require("../Module/Activity/ActivityContent/ChessGameplay/ChessController"),
    AdamSmasherController_1 = require("../Module/Activity/ActivityContent/CyberPunk/AdamSmasher/AdamSmasherController"),
    DropCatchGameplayController_1 = require(
        "../Module/Activity/ActivityContent/DropCatch/Gameplay/DropCatchGameplayController"),
    FishingController_1 = require("../Module/Activity/ActivityContent/Fishing/FishingController"),
    MoonChasingController_1 = require("../Module/Activity/ActivityContent/MoonChasing/Main/MoonChasingController"),
    SpringManorController_1 = require("../Module/Activity/ActivityContent/SpringManor/SpringManorController"),
    TetrisController_1 = require("../Module/Activity/ActivityContent/Tetris/TetrisController"),
    ActivityController_1 = require("../Module/Activity/ActivityController"),
    FurnitureController_1 = require("../Module/ActivityGamePlay/Furniture/FurnitureController"),
    GuessJokerController_1 = require("../Module/ActivityGamePlay/GuessJokerCard/GuessJokerController"),
    RhythmGameController_1 = require("../Module/ActivityGamePlay/RhythmGame/RhythmGameController"),
    ActivityRecommendController_1 = require("../Module/ActivityRecommend/ActivityRecommendController"),
    AdventureGuideController_1 = require("../Module/AdventureGuide/AdventureGuideController"),
    AdviceController_1 = require("../Module/Advice/AdviceController"),
    AndroidBackController_1 = require("../Module/AndroidBack/AndroidBackController"),
    AnimController_1 = require("../Module/Anim/AnimController"),
    AntiCheatController_1 = require("../Module/AntiCheat/AntiCheatController"),
    ApplicationController_1 = require("../Module/Application/ApplicationController"),
    AppLinksController_1 = require("../Module/AppLinks/AppLinksController"),
    AreaController_1 = require("../Module/Area/AreaController"),
    GameAudioController_1 = require("../Module/Audio/GameAudioController"),
    WeaponEnvInteractionAudioController_1 = require("../Module/Audio/WeaponEnvInteractionAudioController"),
    AutoPilotController_1 = require("../Module/AutoPilot/AutoPilotController"),
    FlagChallengeBattleController_1 = require("../Module/Battle/FlagChallenge/FlagChallengeBattleController"),
    BattleLinkController_1 = require("../Module/Battle/Link/BattleLinkController"),
    MoraleBattleController_1 = require("../Module/Battle/Morale/MoraleBattleController"),
    BattleScoreController_1 = require("../Module/Battle/Score/BattleScoreController"),
    SkillCdController_1 = require("../Module/Battle/SkillCdController"),
    BattleUiControl_1 = require("../Module/BattleUi/BattleUiControl"),
    BattleUiDataControl_1 = require("../Module/BattleUi/BattleUiDataControl"),
    BattleUiSetController_1 = require("../Module/BattleUiSet/BattleUiSetController"),
    BirthdayController_1 = require("../Module/Birthday/BirthdayController"),
    BlackScreenController_1 = require("../Module/BlackScreen/BlackScreenController"),
    BlackScreenFadeController_1 = require("../Module/BlackScreen/BlackScreenFadeController"),
    BuffItemControl_1 = require("../Module/BuffItem/BuffItemControl"),
    BuildingGridController_1 = require("../Module/BuildingGrid/BuildingGridController"),
    CalabashController_1 = require("../Module/Calabash/CalabashController"),
    CdKeyInputController_1 = require("../Module/CdKey/CdKeyInputController"),
    ChannelController_1 = require("../Module/Channel/ChannelController"),
    ChatController_1 = require("../Module/Chat/ChatController"),
    CiacconaGalController_1 = require("../Module/CiacconaGal/CiacconaGalController"),
    CombatMessageController_1 = require("../Module/CombatMessage/CombatMessageController"),
    RoleSceneInteractController_1 = require("../Module/CombatMessage/RoleSceneInteractController"),
    SkillMessageController_1 = require("../Module/CombatMessage/SkillMessageController"),
    ComboTeachingController_1 = require("../Module/ComboTeach/ComboTeachingController"),
    ComicController_1 = require("../Module/Comic/ComicController"),
    ButtonStateController_1 = require("../Module/Common/Button/ButtonStateController"),
    CommonInputViewController_1 = require("../Module/Common/InputView/Controller/CommonInputViewController"),
    ConfirmBoxController_1 = require("../Module/ConfirmBox/ConfirmBoxController"),
    ControlScreenController_1 = require("../Module/ControlScreen/ControlScreenController"),
    CookController_1 = require("../Module/Cook/CookController"),
    CursorController_1 = require("../Module/Cursor/CursorController"),
    DailyActivityController_1 = require("../Module/DailyActivity/DailyActivityController"),
    DamageUiController_1 = require("../Module/DamageUi/DamageUiController"),
    DangoAbyssController_1 = require("../Module/Dango/DangoAbyss/DangoAbyssController"),
    DangoGlobalController_1 = require("../Module/Dango/DangoGlobal/DangoGlobalController"),
    DeadEyeModeController_1 = require("../Module/DeadEyeMode/DeadEyeModeController"),
    DeadReviveController_1 = require("../Module/DeadRevive/DeadReviveController"),
    DrinksController_1 = require("../Module/Drinks/DrinksController"),
    EditBattleTeamController_1 = require("../Module/EditBattleTeam/EditBattleTeamController"),
    EditFormationController_1 = require("../Module/EditFormation/EditFormationController"),
    FormationDragController_1 = require("../Module/EditFormation/FormationDragController"),
    EffectSaveController_1 = require("../Module/EffectSave/EffectSaveController"),
    ErrorCodeController_1 = require("../Module/ErrorCode/ErrorCodeController"),
    ExploreLevelController_1 = require("../Module/ExploreLevel/ExploreLevelController"),
    ExploreProgressController_1 = require("../Module/ExploreProgress/ExploreProgressController"),
    FastJsObjectController_1 = require("../Module/FastJsObject/FastJsObjectController"),
    FeedbackRewardController_1 = require("../Module/FeedbackReward/FeedbackRewardController"),
    FirstPersonTurretController_1 = require("../Module/FirstPersonTurret/FirstPersonTurretController"),
    FlagChallengeController_1 = require("../Module/FlagChallenge/FlagChallengeController"),
    FragmentMemoryController_1 = require("../Module/FragmentMemory/FragmentMemoryController"),
    FreezeOnSightController_1 = require("../Module/FreezeOnSight/FreezeOnSightController"),
    FriendController_1 = require("../Module/Friend/FriendController"),
    FullScreenEffectController_1 = require("../Module/FullScreenEffect/FullScreenEffectController"),
    FunctionController_1 = require("../Module/Functional/FunctionController"),
    GachaController_1 = require("../Module/Gacha/GachaController"),
    GachaAccumulateController_1 = require("../Module/GachaAccumulate/GachaAccumulateController"),
    GameBudgetController_1 = require("../Module/GameBudget/GameBudgetController"),
    GamepadController_1 = require("../Module/Gamepad/GamepadController"),
    GamePingController_1 = require("../Module/GamePing/GamePingController"),
    GeneralLogicTreeController_1 = require("../Module/GeneralLogicTree/GeneralLogicTreeController"),
    GenericPromptController_1 = require("../Module/GenericPrompt/GenericPromptController"),
    GreatSwordController_1 = require("../Module/GreatSword/GreatSwordController"),
    GuideController_1 = require("../Module/Guide/GuideController"),
    HandBookController_1 = require("../Module/HandBook/HandBookController"),
    HelpController_1 = require("../Module/Help/HelpController"),
    HideActorController_1 = require("../Module/HideActor/HideActorController"),
    HoldingHandsController_1 = require("../Module/HoldHands/HoldingHandsController"),
    HudUnitController_1 = require("../Module/HudUnit/HudUnitController"),
    InfluenceReputationController_1 = require("../Module/Influence/Controller/InfluenceReputationController"),
    InfoDisplayController_1 = require("../Module/InfoDisplay/InfoDisplayController"),
    ExchangeRewardController_1 = require("../Module/InstanceDungeon/ExchangeReward/ExchangeRewardController"),
    InstanceDungeonController_1 = require("../Module/InstanceDungeon/InstanceDungeonController"),
    InstanceDungeonEntranceController_1 = require("../Module/InstanceDungeon/InstanceDungeonEntranceController"),
    InstanceDungeonGuideController_1 = require("../Module/InstanceDungeon/InstanceDungeonGuideController"),
    InstanceGameplayModeController_1 = require("../Module/InstanceGameplayMode/InstanceGameplayModeController"),
    InteractionController_1 = require("../Module/Interaction/InteractionController"),
    InventoryController_1 = require("../Module/Inventory/InventoryController"),
    InventoryGiftController_1 = require("../Module/Inventory/InventoryGiftController"),
    ItemController_1 = require("../Module/Item/ItemController"),
    SpecialItemController_1 = require("../Module/Item/SpecialItem/SpecialItemController"),
    ItemDeliverController_1 = require("../Module/ItemDeliver/ItemDeliverController"),
    ItemExchangeController_1 = require("../Module/ItemExchange/ItemExchangeController"),
    ItemHintController_1 = require("../Module/ItemHint/ItemHintController"),
    ItemRewardController_1 = require("../Module/ItemReward/ItemRewardController"),
    JoinTeamController_1 = require("../Module/JoinTeam/JoinTeamController"),
    KuroAutoCoolController_1 = require("../Module/KuroAutoCool/KuroAutoCoolController"),
    KuroFastCollisionController_1 = require("../Module/KuroFastCollision/KuroFastCollisionController"),
    KuroPerformanceController_1 = require("../Module/KuroPerformance/KuroPerformanceController"),
    KurotatoController_1 = require("../Module/Kurotato/KurotatoController"),
    LanguageController_1 = require("../Module/Language/LanguageController"),
    LevelLoadingController_1 = require("../Module/LevelLoading/LevelLoadingController"),
    LevelPlayController_1 = require("../Module/LevelPlay/LevelPlayController"),
    LevelPlayReportController_1 = require("../Module/LevelPlayReport/LevelPlayReportController"),
    LevelUpController_1 = require("../Module/LevelUp/LevelUpController"),
    LoadingController_1 = require("../Module/Loading/LoadingController"),
    LoginController_1 = require("../Module/Login/LoginController"),
    LoginGatewayController_1 = require("../Module/Login/LoginGatewayController"),
    LoginServerController_1 = require("../Module/Login/LoginServerController"),
    GamepadLogReportController_1 = require("../Module/LogReport/GamepadLogReportController"),
    LogReportController_1 = require("../Module/LogReport/LogReportController"),
    LordGymController_1 = require("../Module/LordGym/LordGymController"),
    MailController_1 = require("../Module/Mail/MailController"),
    MailBindController_1 = require("../Module/MailBind/MailBindController"),
    ComposeController_1 = require("../Module/Manufacture/Compose/ComposeController"),
    ForgingController_1 = require("../Module/Manufacture/Forging/ForgingController"),
    MapController_1 = require("../Module/Map/Controller/MapController"),
    MapExploreToolController_1 = require("../Module/MapExploreTool/MapExploreToolController"),
    MapRogueController_1 = require("../Module/MapRogue/MapRogueController"),
    MarqueeController_1 = require("../Module/Marquee/MarqueeController"),
    MechanismTimelineController_1 = require("../Module/MechanismTimeline/MechanismTimelineController"),
    FilterSettingController_1 = require("../Module/Menu/FilterSettingController"),
    MenuController_1 = require("../Module/Menu/MenuController"),
    EyeProtectController_1 = require("../Module/Menu/SubViews/EyeProtect/EyeProtectController"),
    MeshStreamController_1 = require("../Module/MeshStream/MeshStreamController"),
    MingSuController_1 = require("../Module/MingSu/MingSuController"),
    PreDownloadController_1 = require("../Module/MobilePredownload/PreDownloadController"),
    MoraleController_1 = require("../Module/Morale/MoraleController"),
    MotionController_1 = require("../Module/Motion/MotionController"),
    MotorcycleDevelopController_1 = require("../Module/Motorcycle/Develop/MotorcycleDevelopController"),
    MotorcycleDiyController_1 = require("../Module/Motorcycle/DIY/MotorcycleDiyController"),
    MotorcycleMusicPlayerController_1 = require("../Module/Motorcycle/MusicPlayer/MotorcycleMusicPlayerController"),
    KuroMoveTriggerController_1 = require("../Module/Movement/KuroMoveTriggerController"),
    MovementLockController_1 = require("../Module/MovementLock/MovementLockController"),
    MovieModeController_1 = require("../Module/MovieMode/MovieModeController"),
    OnlineController_1 = require("../Module/Online/OnlineController"),
    PanoramicController_1 = require("../Module/Panoramic/PanoramicController"),
    ParallelPackageController_1 = require("../Module/ParallelPackage/ParallelPackageController"),
    PayItemController_1 = require("../Module/PayItem/PayItemController"),
    BattlePassController_1 = require("../Module/PayShop/BattlePass/BattlePassController"),
    MonthCardController_1 = require("../Module/PayShop/MonthCard/MonthCardController"),
    PayGiftController_1 = require("../Module/PayShop/PayGiftController"),
    PayShopController_1 = require("../Module/PayShop/PayShopController"),
    WeekCardController_1 = require("../Module/PayShop/WeekCard/WeekCardController"),
    PersonalController_1 = require("../Module/Personal/Controller/PersonalController"),
    PersonalOptionController_1 = require("../Module/Personal/Model/PersonalOptionController"),
    PhantomBattleController_1 = require("../Module/Phantom/PhantomBattle/PhantomBattleController"),
    VisionEquipGroupController_1 = require("../Module/Phantom/PhantomBattle/VisionEquipGroupController"),
    VisionRecommendController_1 = require("../Module/Phantom/PhantomBattle/VisionRecommendController"),
    PhantomInteractController_1 = require("../Module/Phantom/PhantomInteract/PhantomInteractController"),
    PhantomArenaBattleController_1 = require("../Module/PhantomArena/Battle/PhantomArenaBattleController"),
    PhoneMsgController_1 = require("../Module/PhoneMessage/PhoneMsgController"),
    PhonographController_1 = require("../Module/Phonograph/PhonographController"),
    PhotographController_1 = require("../Module/Photograph/PhotographController"),
    PhotographQuickController_1 = require("../Module/PhotographQuick/PhotographQuickController"),
    PilotThrowController_1 = require("../Module/PilotThrow/PilotThrowController"),
    PlatformController_1 = require("../Module/Platform/PlatformController"),
    PlayerInfoController_1 = require("../Module/PlayerInfo/PlayerInfoController"),
    FlowController_1 = require("../Module/Plot/Flow/FlowController"),
    PlotBlendController_1 = require("../Module/Plot/PlotBlendController"),
    PlotCaptionImageController_1 = require("../Module/Plot/PlotCaptionImageController"),
    PlotController_1 = require("../Module/Plot/PlotController"),
    SequenceController_1 = require("../Module/Plot/Sequence/SequenceController"),
    PowerController_1 = require("../Module/Power/PowerController"),
    BattleQteController_1 = require("../Module/Qte/BattleQte/BattleQteController"),
    CommonQteController_1 = require("../Module/Qte/CommonQte/CommonQteController"),
    QuestMultiLineController_1 = require("../Module/QuestMultiLine/QuestMultiLineController"),
    QuestController_1 = require("../Module/QuestNew/Controller/QuestController"),
    QuestReviewController_1 = require("../Module/QuestReview/QuestReviewController"),
    QuestTreeController_1 = require("../Module/QuestTree/QuestTreeController"),
    QuickHackController_1 = require("../Module/QuickHack/QuickHackController"),
    QtaController_1 = require("../Module/QuickTimeAction/QtaController"),
    RandomPlotController_1 = require("../Module/RandomPlot/RandomPlotController"),
    RecallQuestController_1 = require("../Module/RecallQuest/RecallQuestController"),
    ReConnectController_1 = require("../Module/ReConnect/ReConnectController"),
    ReportController_1 = require("../Module/Report/ReportController"),
    ResourceManagerController_1 = require("../Module/ResManager/ResourceManagerController"),
    RewardController_1 = require("../Module/Reward/RewardController"),
    RogueBattleController_1 = require("../Module/RogueBattle/RogueBattleController"),
    RoguelikeController_1 = require("../Module/Roguelike/RoguelikeController"),
    RoleMorphController_1 = require("../Module/RoleMorph/RoleMorphController"),
    MainRoleController_1 = require("../Module/RoleUi/MainRoleController"),
    RoleController_1 = require("../Module/RoleUi/RoleController"),
    RouletteController_1 = require("../Module/Roulette/RouletteController"),
    RouletteExploreSkillController_1 = require("../Module/Roulette/RouletteExploreSkillController"),
    ScanController_1 = require("../Module/Scan/ScanController"),
    SceneBattleInteractController_1 = require("../Module/SceneBattleInteract/SceneBattleInteractController"),
    SceneTeamController_1 = require("../Module/SceneTeam/SceneTeamController"),
    ScreenShotController_1 = require("../Module/ScreenShot/ScreenShotController"),
    ScrollingTipsController_1 = require("../Module/ScrollingTips/ScrollingTipsController"),
    SeamlessTravelController_1 = require("../Module/SeamlessTravel/SeamlessTravelController"),
    ShipTowerController_1 = require("../Module/ShipTower/ShipTowerController"),
    ShopController_1 = require("../Module/Shop/ShopController"),
    SignalDecodeController_1 = require("../Module/SignalDecode/SignalDecodeController"),
    SkillButtonUiController_1 = require("../Module/SkillButtonUi/SkillButtonUiController"),
    SkinController_1 = require("../Module/Skin/SkinController"),
    CalabashSkinController_1 = require("../Module/Skin/Tab/Calabash/CalabashSkinController"),
    FlySkinController_1 = require("../Module/Skin/Tab/Fly/FlySkinController"),
    WeaponSkinController_1 = require("../Module/Skin/Tab/Weapon/WeaponSkinController"),
    SkipInterfaceController_1 = require("../Module/SkipInterface/SkipInterfaceController"),
    SlidingBlocksController_1 = require("../Module/SlidingBlocks/SlidingBlocksController"),
    SoundAreaPlayTipsController_1 = require("../Module/SoundArea/SoundAreaPlayTipsController"),
    SpecialTransitionController_1 = require("../Module/SpecialTransition/SpecialTransitionController"),
    SplashScreenController_1 = require("../Module/SplashScreen/SplashScreenController"),
    SubPackageController_1 = require("../Module/SubPackage/SubPackageController"),
    SurvivorsRogueController_1 = require("../Module/SurvivorsRogue/SurvivorsRogueController"),
    TeleportController_1 = require("../Module/Teleport/TeleportController"),
    TermExplanationController_1 = require("../Module/TermExplanation/TermExplanationController"),
    TimeOfDayController_1 = require("../Module/TimeOfDay/TimeOfDayController"),
    TowerDefenseEventController_1 = require("../Module/TowerDefenseEvent/TowerDefenseEventController"),
    TowerDefenseUiController_1 = require("../Module/TowerDefenseUi/TowerDefenseUiController"),
    TowerController_1 = require("../Module/TowerDetailUi/TowerController"),
    TrackController_1 = require("../Module/Track/TrackController"),
    TransportNetworkController_1 = require("../Module/Transport/TransportNetworkController"),
    TrapDefenseController_1 = require("../Module/TrapDefense/TrapDefenseController"),
    TreasureHuntController_1 = require("../Module/TreasureHunt/TreasureHuntController"),
    TutorialController_1 = require("../Module/Tutorial/TutorialController"),
    UiCameraAnimationController_1 = require("../Module/UiCameraAnimation/UiCameraAnimationController"),
    HomeBtnController_1 = require("../Module/UiComponent/UiHomeButton/HomeBtnController"),
    UiModelEffectController_1 = require("../Module/UiModel/Controller/UiModelEffectController"),
    UiNavigationNewController_1 = require("../Module/UiNavigation/New/UiNavigationNewController"),
    VehicleStreamController_1 = require("../Module/VehicleStream/VehicleStreamController"),
    VideoBpController_1 = require("../Module/Video/VideoBpController"),
    WaitEntityTaskController_1 = require("../Module/WaitEntityTask/WaitEntityTaskController"),
    WaterMaskController_1 = require("../Module/WaterMask/WaterMaskController"),
    WeaponController_1 = require("../Module/Weapon/WeaponController"),
    WeatherController_1 = require("../Module/Weather/WeatherController"),
    WeeklyChallengeController_1 = require("../Module/WeeklyChallenge/WeeklyChallengeController"),
    WorldLevelController_1 = require("../Module/WorldLevel/WorldLevelController"),
    RegionalTerminalController_1 = require("../Module/WorldMap/RegionalTerminal/RegionalTerminalController"),
    WorldMapController_1 = require("../Module/WorldMap/WorldMapController"),
    WuWaGoController_1 = require("../Module/WuwaGo/Controller/WuWaGoController"),
    BulletController_1 = require("../NewWorld/Bullet/BulletController"),
    CharacterController_1 = require("../NewWorld/Character/CharacterController"),
    CharacterShadowController_1 = require("../NewWorld/Character/CharacterShadowController"),
    CharacterBuffController_1 = require("../NewWorld/Character/Common/Component/Abilities/CharacterBuffController"),
    PassiveSkillPlayerQueueController_1 = require(
        "../NewWorld/Character/Common/Component/Abilities/PassiveSkillPlayerQueueController"),
    DynamicFlowController_1 = require("../NewWorld/Character/Common/Component/Flow/DynamicFlowController"),
    PerformController_1 = require("../NewWorld/Character/Common/Component/Performance/PerformController"),
    CharacterEmotionBubbleController_1 = require(
        "../NewWorld/Character/Common/Controller/CharacterEmotionBubbleController"),
    MonsterGroupEcologyController_1 = require("../NewWorld/Character/Monster/Controller/MonsterGroupEcologyController"),
    MonsterGroupPatrolController_1 = require("../NewWorld/Character/Monster/Controller/MonsterGroupPatrolController"),
    CrowdAiController_1 = require("../NewWorld/Character/Npc/Controller/CrowdAiController"),
    NpcPerformController_1 = require("../NewWorld/Character/Npc/Controller/NpcPerformController"),
    NpcTimetableController_1 = require("../NewWorld/Character/Npc/Controller/NpcTimetableController"),
    RoleAudioController_1 = require("../NewWorld/Character/Role/RoleAudioController"),
    RoleTriggerController_1 = require("../NewWorld/Character/Role/RoleTriggerController"),
    ChargeSlashGameplayController_1 = require("../NewWorld/SceneItem/Controller/ChargeSlashGameplayController"),
    FlyingFeatherController_1 = require("../NewWorld/SceneItem/Controller/FlyingFeatherController"),
    PortalController_1 = require("../NewWorld/SceneItem/Controller/PortalController"),
    SceneItemBuffController_1 = require("../NewWorld/SceneItem/Controller/SceneItemBuffController"),
    SecenItemMoveController_1 = require("../NewWorld/SceneItem/Controller/SecenItemMoveController"),
    SlashGameplayController_1 = require("../NewWorld/SceneItem/Controller/SlashGameplayController"),
    VehicleController_1 = require("../NewWorld/Vehicle/Controller/VehicleController"),
    VehiclePathMoveController_1 = require("../NewWorld/Vehicle/Controller/VehiclePathMoveController"),
    PerfSightController_1 = require("../PerfSight/PerfSightController"),
    RenderModuleController_1 = require("../Render/Manager/RenderModuleController"),
    ServerStorageController_1 = require("../ServerStorage/ServerStorageController"),
    HudOnlyPopupController_1 = require("../Ui/Common/HudOnlyPopup/HudOnlyPopupController"),
    InputDistributeController_1 = require("../Ui/InputDistribute/InputDistributeController"),
    LguiEventSystemController_1 = require("../Ui/LguiEventSystem/LguiEventSystemController"),
    CombatDebugController_1 = require("../Utils/CombatDebugController"),
    CombatDebugDrawController_1 = require("../Utils/CombatDebugDrawController"),
    LevelRangeDebugDrawController_1 = require("../Utils/LevelRangeDebug/LevelRangeDebugDrawController"),
    ExpressionTreeController_1 = require("../Utils/Trigger/ExpressionTreeController"),
    AceAntiCheatController_1 = require("../World/Controller/AceAntiCheatController"),
    AoiController_1 = require("../World/Controller/AoiController"),
    AttachToActorController_1 = require("../World/Controller/AttachToActorController"),
    BlackboardController_1 = require("../World/Controller/BlackboardController"),
    BpActorController_1 = require("../World/Controller/BpActorController"),
    ComponentForceTickController_1 = require("../World/Controller/ComponentForceTickController"),
    CreatureController_1 = require("../World/Controller/CreatureController"),
    CreatureGroupController_1 = require("../World/Controller/CreatureGroupController"),
    GameModeController_1 = require("../World/Controller/GameModeController"),
    HierarchyLoadingController_1 = require("../World/Controller/HierarchyLoadingController"),
    LoadMapController_1 = require("../World/Controller/LoadMapController"),
    LogController_1 = require("../World/Controller/LogController"),
    LowMemoryScalabilityController_1 = require("../World/Controller/LowMemoryScalabilityController"),
    MultiInteractionActorController_1 = require("../World/Controller/MultiInteractionActorController"),
    PlayerSoarMonitorController_1 = require("../World/Controller/PlayerSoarMonitorController"),
    PlayerVelocityController_1 = require("../World/Controller/PlayerVelocityController"),
    PreloadController_1 = require("../World/Controller/PreloadController"),
    PreloadControllerNew_1 = require("../World/Controller/PreloadControllerNew"),
    ResetTimeController_1 = require("../World/Controller/ResetTimeController"),
    ServerGmController_1 = require("../World/Controller/ServerGmController"),
    SubLevelController_1 = require("../World/Controller/SubLevelController"),
    SyncSplineMoveController_1 = require("../World/Controller/SyncSplineMoveController"),
    TimeController_1 = require("../World/Controller/TimeController"),
    UpdateRateOptimizeController_1 = require("../World/Controller/UpdateRateOptimizeController"),
    WorldController_1 = require("../World/Controller/WorldController"),
    WorldDebugController_1 = require("../World/Controller/WorldDebugController"),
    EnvironmentalPerceptionController_1 = require("../World/Enviroment/EnvironmentalPerceptionController"),
    ControllerHolder_1 = require("./ControllerHolder"),
    ControllerManager_1 = require("./ControllerManager");
class ControllerRegisterManager {
    static Init() {
        return this.OnInit() ? !!this.RegisterTick() || (Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 17,
            "控制器系统注册Tick失败，请往上查看具体出错模块日志解决问题"), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 17,
            "控制器系统初始化失败，请往上查看具体出错模块日志解决问题"), !1)
    }
    static OnInit() {
        return ControllerHolder_1.ControllerHolder.ApplicationController = ApplicationController_1
            .ApplicationController, this.qp(ApplicationController_1.ApplicationController), ControllerHolder_1
            .ControllerHolder.AreaController = AreaController_1.AreaController, this.qp(AreaController_1
                .AreaController), ControllerHolder_1.ControllerHolder.RoleController = RoleController_1
            .RoleController, this.qp(RoleController_1.RoleController), ControllerHolder_1.ControllerHolder
            .MapController = MapController_1.MapController, this.qp(MapController_1.MapController),
            ControllerHolder_1.ControllerHolder.WorldMapController = WorldMapController_1.WorldMapController, this
            .qp(WorldMapController_1.WorldMapController), ControllerHolder_1.ControllerHolder.WorldDebugController =
            WorldDebugController_1.WorldDebugController, this.qp(WorldDebugController_1.WorldDebugController),
            ControllerHolder_1.ControllerHolder.MailController = MailController_1.MailController, this.qp(
                MailController_1.MailController), ControllerHolder_1.ControllerHolder.LoginController =
            LoginController_1.LoginController, this.qp(LoginController_1.LoginController), ControllerHolder_1
            .ControllerHolder.TimeOfDayController = TimeOfDayController_1.TimeOfDayController, this.qp(
                TimeOfDayController_1.TimeOfDayController), ControllerHolder_1.ControllerHolder.SkillCdController =
            SkillCdController_1.SkillCdController, this.qp(SkillCdController_1.SkillCdController),
            ControllerHolder_1.ControllerHolder.BattleUiControl = BattleUiControl_1.BattleUiControl, this.qp(
                BattleUiControl_1.BattleUiControl), ControllerHolder_1.ControllerHolder.BattleUiDataControl =
            BattleUiDataControl_1.BattleUiDataControl, this.qp(BattleUiDataControl_1.BattleUiDataControl),
            ControllerHolder_1.ControllerHolder.BattleScoreController = BattleScoreController_1
            .BattleScoreController, this.qp(BattleScoreController_1.BattleScoreController), ControllerHolder_1
            .ControllerHolder.ShopController = ShopController_1.ShopController, this.qp(ShopController_1
                .ShopController), ControllerHolder_1.ControllerHolder.FunctionController = FunctionController_1
            .FunctionController, this.qp(FunctionController_1.FunctionController), ControllerHolder_1
            .ControllerHolder.ChannelController = ChannelController_1.ChannelController, this.qp(ChannelController_1
                .ChannelController), ControllerHolder_1.ControllerHolder.LoadingController = LoadingController_1
            .LoadingController, this.qp(LoadingController_1.LoadingController), ControllerHolder_1.ControllerHolder
            .ItemController = ItemController_1.ItemController, this.qp(ItemController_1.ItemController),
            ControllerHolder_1.ControllerHolder.SceneTeamController = SceneTeamController_1.SceneTeamController,
            this.qp(SceneTeamController_1.SceneTeamController), ControllerHolder_1.ControllerHolder
            .EditFormationController = EditFormationController_1.EditFormationController, this.qp(
                EditFormationController_1.EditFormationController), ControllerHolder_1.ControllerHolder
            .ItemHintController = ItemHintController_1.ItemHintController, this.qp(ItemHintController_1
                .ItemHintController), ControllerHolder_1.ControllerHolder.InventoryController =
            InventoryController_1.InventoryController, this.qp(InventoryController_1.InventoryController),
            ControllerHolder_1.ControllerHolder.SpecialItemController = SpecialItemController_1
            .SpecialItemController, this.qp(SpecialItemController_1.SpecialItemController), ControllerHolder_1
            .ControllerHolder.HelpController = HelpController_1.HelpController, this.qp(HelpController_1
                .HelpController), ControllerHolder_1.ControllerHolder.RewardController = RewardController_1
            .RewardController, this.qp(RewardController_1.RewardController), ControllerHolder_1.ControllerHolder
            .GuideController = GuideController_1.GuideController, this.qp(GuideController_1.GuideController),
            ControllerHolder_1.ControllerHolder.ScrollingTipsController = ScrollingTipsController_1
            .ScrollingTipsController, this.qp(ScrollingTipsController_1.ScrollingTipsController), ControllerHolder_1
            .ControllerHolder.PlayerInfoController = PlayerInfoController_1.PlayerInfoController, this.qp(
                PlayerInfoController_1.PlayerInfoController), ControllerHolder_1.ControllerHolder.CipherController =
            CipherController_1.CipherController, this.qp(CipherController_1.CipherController), ControllerHolder_1
            .ControllerHolder.TurntableControlController = TurntableControlController_1.TurntableControlController,
            this.qp(TurntableControlController_1.TurntableControlController), ControllerHolder_1.ControllerHolder
            .TimeTrackController = TimeTrackController_1.TimeTrackController, this.qp(TimeTrackController_1
                .TimeTrackController), ControllerHolder_1.ControllerHolder.LevelPickInteractController =
            LevelPickInteractController_1.LevelPickInteractController, this.qp(LevelPickInteractController_1
                .LevelPickInteractController), ControllerHolder_1.ControllerHolder.SundialControlController =
            SundialControlController_1.SundialControlController, this.qp(SundialControlController_1
                .SundialControlController), ControllerHolder_1.ControllerHolder.EditBattleTeamController =
            EditBattleTeamController_1.EditBattleTeamController, this.qp(EditBattleTeamController_1
                .EditBattleTeamController), ControllerHolder_1.ControllerHolder.ErrorCodeController =
            ErrorCodeController_1.ErrorCodeController, this.qp(ErrorCodeController_1.ErrorCodeController),
            ControllerHolder_1.ControllerHolder.ReConnectController = ReConnectController_1.ReConnectController,
            this.qp(ReConnectController_1.ReConnectController), ControllerHolder_1.ControllerHolder
            .LevelGamePlayController = LevelGamePlayController_1.LevelGamePlayController, this.qp(
                LevelGamePlayController_1.LevelGamePlayController), ControllerHolder_1.ControllerHolder
            .MingSuController = MingSuController_1.MingSuController, this.qp(MingSuController_1.MingSuController),
            ControllerHolder_1.ControllerHolder.WeaponController = WeaponController_1.WeaponController, this.qp(
                WeaponController_1.WeaponController), ControllerHolder_1.ControllerHolder
            .InstanceDungeonController = InstanceDungeonController_1.InstanceDungeonController, this.qp(
                InstanceDungeonController_1.InstanceDungeonController), ControllerHolder_1.ControllerHolder
            .FullScreenEffectController = FullScreenEffectController_1.FullScreenEffectController, this.qp(
                FullScreenEffectController_1.FullScreenEffectController), ControllerHolder_1.ControllerHolder
            .PlatformController = PlatformController_1.PlatformController, this.qp(PlatformController_1
                .PlatformController), ControllerHolder_1.ControllerHolder.LevelGeneralController =
            LevelGeneralController_1.LevelGeneralController, this.qp(LevelGeneralController_1
                .LevelGeneralController), ControllerHolder_1.ControllerHolder.GuaranteeController =
            GuaranteeController_1.GuaranteeController, this.qp(GuaranteeController_1.GuaranteeController),
            ControllerHolder_1.ControllerHolder.CharacterController = CharacterController_1.CharacterController,
            this.qp(CharacterController_1.CharacterController), ControllerHolder_1.ControllerHolder
            .InputController = InputController_1.InputController, this.qp(InputController_1.InputController),
            ControllerHolder_1.ControllerHolder.CameraController = CameraController_1.CameraController, this.qp(
                CameraController_1.CameraController), ControllerHolder_1.ControllerHolder.CreatureController =
            CreatureController_1.CreatureController, this.qp(CreatureController_1.CreatureController),
            ControllerHolder_1.ControllerHolder.CreatureGroupController = CreatureGroupController_1
            .CreatureGroupController, this.qp(CreatureGroupController_1.CreatureGroupController), ControllerHolder_1
            .ControllerHolder.AoiController = AoiController_1.AoiController, this.qp(AoiController_1.AoiController),
            ControllerHolder_1.ControllerHolder.AceAntiCheatController = AceAntiCheatController_1
            .AceAntiCheatController, this.qp(AceAntiCheatController_1.AceAntiCheatController), ControllerHolder_1
            .ControllerHolder.PreloadController = PreloadController_1.PreloadController, this.qp(PreloadController_1
                .PreloadController), ControllerHolder_1.ControllerHolder.PreloadControllerNew =
            PreloadControllerNew_1.PreloadControllerNew, this.qp(PreloadControllerNew_1.PreloadControllerNew),
            ControllerHolder_1.ControllerHolder.WorldController = WorldController_1.WorldController, this.qp(
                WorldController_1.WorldController), ControllerHolder_1.ControllerHolder.BpActorController =
            BpActorController_1.BpActorController, this.qp(BpActorController_1.BpActorController),
            ControllerHolder_1.ControllerHolder.AttachToActorController = AttachToActorController_1
            .AttachToActorController, this.qp(AttachToActorController_1.AttachToActorController), ControllerHolder_1
            .ControllerHolder.BlackboardController = BlackboardController_1.BlackboardController, this.qp(
                BlackboardController_1.BlackboardController), ControllerHolder_1.ControllerHolder
            .GameModeController = GameModeController_1.GameModeController, this.qp(LoadMapController_1
                .LoadMapController), ControllerHolder_1.ControllerHolder.IosAuditController = IosAuditController_1
            .IosAuditController, this.qp(IosAuditController_1.IosAuditController), ControllerHolder_1
            .ControllerHolder.LoadMapController = LoadMapController_1.LoadMapController, this.qp(
                GameModeController_1.GameModeController), ControllerHolder_1.ControllerHolder.BulletController =
            BulletController_1.BulletController, this.qp(BulletController_1.BulletController), ControllerHolder_1
            .ControllerHolder.LevelUpController = LevelUpController_1.LevelUpController, this.qp(LevelUpController_1
                .LevelUpController), ControllerHolder_1.ControllerHolder.PowerController = PowerController_1
            .PowerController, this.qp(PowerController_1.PowerController), ControllerHolder_1.ControllerHolder
            .InputDistributeController = InputDistributeController_1.InputDistributeController, this.qp(
                InputDistributeController_1.InputDistributeController), ControllerHolder_1.ControllerHolder
            .DeadReviveController = DeadReviveController_1.DeadReviveController, this.qp(DeadReviveController_1
                .DeadReviveController), ControllerHolder_1.ControllerHolder.WorldLevelController =
            WorldLevelController_1.WorldLevelController, this.qp(WorldLevelController_1.WorldLevelController),
            ControllerHolder_1.ControllerHolder.CalabashController = CalabashController_1.CalabashController, this
            .qp(CalabashController_1.CalabashController), ControllerHolder_1.ControllerHolder.DamageUiController =
            DamageUiController_1.DamageUiController, this.qp(DamageUiController_1.DamageUiController),
            ControllerHolder_1.ControllerHolder.PlotController = PlotController_1.PlotController, this.qp(
                PlotController_1.PlotController), ControllerHolder_1.ControllerHolder.PlotCaptionImageController =
            PlotCaptionImageController_1.PlotCaptionImageController, this.qp(PlotCaptionImageController_1
                .PlotCaptionImageController), ControllerHolder_1.ControllerHolder.SequenceController =
            SequenceController_1.SequenceController, this.qp(SequenceController_1.SequenceController),
            ControllerHolder_1.ControllerHolder.FlowController = FlowController_1.FlowController, this.qp(
                FlowController_1.FlowController), ControllerHolder_1.ControllerHolder.PlotBlendController =
            PlotBlendController_1.PlotBlendController, this.qp(PlotBlendController_1.PlotBlendController),
            ControllerHolder_1.ControllerHolder.ControlScreenController = ControlScreenController_1
            .ControlScreenController, this.qp(ControlScreenController_1.ControlScreenController), ControllerHolder_1
            .ControllerHolder.JoinTeamController = JoinTeamController_1.JoinTeamController, this.qp(
                JoinTeamController_1.JoinTeamController), ControllerHolder_1.ControllerHolder
            .InstanceDungeonEntranceController = InstanceDungeonEntranceController_1
            .InstanceDungeonEntranceController, this.qp(InstanceDungeonEntranceController_1
                .InstanceDungeonEntranceController), ControllerHolder_1.ControllerHolder
            .UiCameraAnimationController = UiCameraAnimationController_1.UiCameraAnimationController, this.qp(
                UiCameraAnimationController_1.UiCameraAnimationController), ControllerHolder_1.ControllerHolder
            .CursorController = CursorController_1.CursorController, this.qp(CursorController_1.CursorController),
            ControllerHolder_1.ControllerHolder.BuffItemControl = BuffItemControl_1.BuffItemControl, this.qp(
                BuffItemControl_1.BuffItemControl), ControllerHolder_1.ControllerHolder.MarqueeController =
            MarqueeController_1.MarqueeController, this.qp(MarqueeController_1.MarqueeController),
            ControllerHolder_1.ControllerHolder.TrackController = TrackController_1.TrackController, this.qp(
                TrackController_1.TrackController), ControllerHolder_1.ControllerHolder.MenuController =
            MenuController_1.MenuController, this.qp(MenuController_1.MenuController), ControllerHolder_1
            .ControllerHolder.FilterSettingController = FilterSettingController_1.FilterSettingController, this.qp(
                FilterSettingController_1.FilterSettingController), ControllerHolder_1.ControllerHolder
            .RenderModuleController = RenderModuleController_1.RenderModuleController, this.qp(
                RenderModuleController_1.RenderModuleController), ControllerHolder_1.ControllerHolder
            .LogReportController = LogReportController_1.LogReportController, this.qp(LogReportController_1
                .LogReportController), ControllerHolder_1.ControllerHolder.GenericPromptController =
            GenericPromptController_1.GenericPromptController, this.qp(GenericPromptController_1
                .GenericPromptController), ControllerHolder_1.ControllerHolder.CombatMessageController =
            CombatMessageController_1.CombatMessageController, this.qp(CombatMessageController_1
                .CombatMessageController), ControllerHolder_1.ControllerHolder.FormationDataController =
            FormationDataController_1.FormationDataController, this.qp(FormationDataController_1
                .FormationDataController), ControllerHolder_1.ControllerHolder.TimeController = TimeController_1
            .TimeController, this.qp(TimeController_1.TimeController), ControllerHolder_1.ControllerHolder
            .FormationAttributeController = FormationAttributeController_1.FormationAttributeController, this.qp(
                FormationAttributeController_1.FormationAttributeController), ControllerHolder_1.ControllerHolder
            .QuestNewController = QuestController_1.QuestNewController, this.qp(QuestController_1
                .QuestNewController), ControllerHolder_1.ControllerHolder.LguiEventSystemController =
            LguiEventSystemController_1.LguiEventSystemController, this.qp(LguiEventSystemController_1
                .LguiEventSystemController), ControllerHolder_1.ControllerHolder.SkillMessageController =
            SkillMessageController_1.SkillMessageController, this.qp(SkillMessageController_1
                .SkillMessageController), ControllerHolder_1.ControllerHolder.FriendController = FriendController_1
            .FriendController, this.qp(FriendController_1.FriendController), ControllerHolder_1.ControllerHolder
            .EnvironmentalPerceptionController = EnvironmentalPerceptionController_1
            .EnvironmentalPerceptionController, this.qp(EnvironmentalPerceptionController_1
                .EnvironmentalPerceptionController), ControllerHolder_1.ControllerHolder.ChatController =
            ChatController_1.ChatController, this.qp(ChatController_1.ChatController), ControllerHolder_1
            .ControllerHolder.GeneralLogicTreeController = GeneralLogicTreeController_1.GeneralLogicTreeController,
            this.qp(GeneralLogicTreeController_1.GeneralLogicTreeController), ControllerHolder_1.ControllerHolder
            .LevelPlayController = LevelPlayController_1.LevelPlayController, this.qp(LevelPlayController_1
                .LevelPlayController), ControllerHolder_1.ControllerHolder.PayItemController = PayItemController_1
            .PayItemController, this.qp(PayItemController_1.PayItemController), ControllerHolder_1.ControllerHolder
            .OnlineController = OnlineController_1.OnlineController, this.qp(OnlineController_1.OnlineController),
            ControllerHolder_1.ControllerHolder.ConfirmBoxController = ConfirmBoxController_1.ConfirmBoxController,
            this.qp(ConfirmBoxController_1.ConfirmBoxController), ControllerHolder_1.ControllerHolder
            .PayShopController = PayShopController_1.PayShopController, this.qp(PayShopController_1
                .PayShopController), ControllerHolder_1.ControllerHolder.GachaController = GachaController_1
            .GachaController, this.qp(GachaController_1.GachaController), ControllerHolder_1.ControllerHolder
            .GachaAccumulateController = GachaAccumulateController_1.GachaAccumulateController, this.qp(
                GachaAccumulateController_1.GachaAccumulateController), ControllerHolder_1.ControllerHolder
            .ItemExchangeController = ItemExchangeController_1.ItemExchangeController, this.qp(
                ItemExchangeController_1.ItemExchangeController), ControllerHolder_1.ControllerHolder
            .AdventureGuideController = AdventureGuideController_1.AdventureGuideController, this.qp(
                AdventureGuideController_1.AdventureGuideController), ControllerHolder_1.ControllerHolder
            .PhantomBattleController = PhantomBattleController_1.PhantomBattleController, this.qp(
                PhantomBattleController_1.PhantomBattleController), ControllerHolder_1.ControllerHolder
            .SkillButtonUiController = SkillButtonUiController_1.SkillButtonUiController, this.qp(
                SkillButtonUiController_1.SkillButtonUiController), ControllerHolder_1.ControllerHolder
            .TutorialController = TutorialController_1.TutorialController, this.qp(TutorialController_1
                .TutorialController), ControllerHolder_1.ControllerHolder.WeatherController = WeatherController_1
            .WeatherController, this.qp(WeatherController_1.WeatherController), ControllerHolder_1.ControllerHolder
            .InfoDisplayController = InfoDisplayController_1.InfoDisplayController, this.qp(InfoDisplayController_1
                .InfoDisplayController), ControllerHolder_1.ControllerHolder.MonthCardController =
            MonthCardController_1.MonthCardController, this.qp(MonthCardController_1.MonthCardController),
            ControllerHolder_1.ControllerHolder.WeekCardController = WeekCardController_1.WeekCardController, this
            .qp(WeekCardController_1.WeekCardController), ControllerHolder_1.ControllerHolder.ReportController =
            ReportController_1.ReportController, this.qp(ReportController_1.ReportController), ControllerHolder_1
            .ControllerHolder.CookController = CookController_1.CookController, this.qp(CookController_1
                .CookController), ControllerHolder_1.ControllerHolder.InventoryGiftController =
            InventoryGiftController_1.InventoryGiftController, this.qp(InventoryGiftController_1
                .InventoryGiftController), ControllerHolder_1.ControllerHolder.InfluenceReputationController =
            InfluenceReputationController_1.InfluenceReputationController, this.qp(InfluenceReputationController_1
                .InfluenceReputationController), ControllerHolder_1.ControllerHolder.HudUnitController =
            HudUnitController_1.HudUnitController, this.qp(HudUnitController_1.HudUnitController),
            ControllerHolder_1.ControllerHolder.SceneItemBuffController = SceneItemBuffController_1
            .SceneItemBuffController, this.qp(SceneItemBuffController_1.SceneItemBuffController), ControllerHolder_1
            .ControllerHolder.GameAudioController = GameAudioController_1.GameAudioController, this.qp(
                GameAudioController_1.GameAudioController), ControllerHolder_1.ControllerHolder
            .RoleAudioController = RoleAudioController_1.RoleAudioController, this.qp(RoleAudioController_1
                .RoleAudioController), ControllerHolder_1.ControllerHolder.RoleTriggerController =
            RoleTriggerController_1.RoleTriggerController, this.qp(RoleTriggerController_1.RoleTriggerController),
            ControllerHolder_1.ControllerHolder.CharacterShadowController = CharacterShadowController_1
            .CharacterShadowController, this.qp(CharacterShadowController_1.CharacterShadowController),
            ControllerHolder_1.ControllerHolder.BattlePassController = BattlePassController_1.BattlePassController,
            this.qp(BattlePassController_1.BattlePassController), ControllerHolder_1.ControllerHolder
            .ComposeController = ComposeController_1.ComposeController, this.qp(ComposeController_1
                .ComposeController), ControllerHolder_1.ControllerHolder.ForgingController = ForgingController_1
            .ForgingController, this.qp(ForgingController_1.ForgingController), ControllerHolder_1.ControllerHolder
            .MoveTriggerController = KuroMoveTriggerController_1.MoveTriggerController, this.qp(
                KuroMoveTriggerController_1.MoveTriggerController), ControllerHolder_1.ControllerHolder
            .CombatDebugController = CombatDebugController_1.CombatDebugController, this.qp(CombatDebugController_1
                .CombatDebugController), ControllerHolder_1.ControllerHolder.CombatDebugDrawController =
            CombatDebugDrawController_1.CombatDebugDrawController, this.qp(CombatDebugDrawController_1
                .CombatDebugDrawController), ControllerHolder_1.ControllerHolder.AdviceController =
            AdviceController_1.AdviceController, this.qp(AdviceController_1.AdviceController), ControllerHolder_1
            .ControllerHolder.MotionController = MotionController_1.MotionController, this.qp(MotionController_1
                .MotionController), ControllerHolder_1.ControllerHolder.PhotographController =
            PhotographController_1.PhotographController, this.qp(PhotographController_1.PhotographController),
            ControllerHolder_1.ControllerHolder.PhotographQuickController = PhotographQuickController_1
            .PhotographQuickController, this.qp(PhotographQuickController_1.PhotographQuickController),
            ControllerHolder_1.ControllerHolder.HandBookController = HandBookController_1.HandBookController, this
            .qp(HandBookController_1.HandBookController), ControllerHolder_1.ControllerHolder
            .SkipInterfaceController = SkipInterfaceController_1.SkipInterfaceController, this.qp(
                SkipInterfaceController_1.SkipInterfaceController), ControllerHolder_1.ControllerHolder
            .AntiCheatController = AntiCheatController_1.AntiCheatController, this.qp(AntiCheatController_1
                .AntiCheatController), ControllerHolder_1.ControllerHolder.AppLinksController = AppLinksController_1
            .AppLinksController, this.qp(AppLinksController_1.AppLinksController), ControllerHolder_1
            .ControllerHolder.ScreenShotController = ScreenShotController_1.ScreenShotController, this.qp(
                ScreenShotController_1.ScreenShotController), ControllerHolder_1.ControllerHolder
            .BattleUiSetController = BattleUiSetController_1.BattleUiSetController, this.qp(BattleUiSetController_1
                .BattleUiSetController), ControllerHolder_1.ControllerHolder.WaitEntityTaskController =
            WaitEntityTaskController_1.WaitEntityTaskController, this.qp(WaitEntityTaskController_1
                .WaitEntityTaskController), ControllerHolder_1.ControllerHolder.AchievementController =
            AchievementController_1.AchievementController, this.qp(AchievementController_1.AchievementController),
            ControllerHolder_1.ControllerHolder.ActivityRecommendController = ActivityRecommendController_1
            .ActivityRecommendController, this.qp(ActivityRecommendController_1.ActivityRecommendController),
            ControllerHolder_1.ControllerHolder.LanguageController = LanguageController_1.LanguageController, this
            .qp(LanguageController_1.LanguageController), ControllerHolder_1.ControllerHolder.MainRoleController =
            MainRoleController_1.MainRoleController, this.qp(MainRoleController_1.MainRoleController),
            ControllerHolder_1.ControllerHolder.ComboTeachingController = ComboTeachingController_1
            .ComboTeachingController, this.qp(ComboTeachingController_1.ComboTeachingController), ControllerHolder_1
            .ControllerHolder.UnopenedAreaController = UnopenedAreaController_1.UnopenedAreaController, this.qp(
                UnopenedAreaController_1.UnopenedAreaController), ControllerHolder_1.ControllerHolder
            .UiNavigationNewController = UiNavigationNewController_1.UiNavigationNewController, this.qp(
                UiNavigationNewController_1.UiNavigationNewController), ControllerHolder_1.ControllerHolder
            .PersonalController = PersonalController_1.PersonalController, this.qp(PersonalController_1
                .PersonalController), ControllerHolder_1.ControllerHolder.PersonalOptionController =
            PersonalOptionController_1.PersonalOptionController, this.qp(PersonalOptionController_1
                .PersonalOptionController), ControllerHolder_1.ControllerHolder.InputSettingsController =
            InputSettingsController_1.InputSettingsController, this.qp(InputSettingsController_1
                .InputSettingsController), ControllerHolder_1.ControllerHolder.ActivityController =
            ActivityController_1.ActivityController, this.qp(ActivityController_1.ActivityController),
            ControllerHolder_1.ControllerHolder.TeleportController = TeleportController_1.TeleportController, this
            .qp(TeleportController_1.TeleportController), ControllerHolder_1.ControllerHolder.TeleportController =
            TeleportController_1.TeleportController, this.qp(TeleportController_1.TeleportController),
            ControllerHolder_1.ControllerHolder.InteractionController = InteractionController_1
            .InteractionController, this.qp(InteractionController_1.InteractionController), ControllerHolder_1
            .ControllerHolder.GameBudgetInterfaceController = GameBudgetInterfaceController_1
            .GameBudgetInterfaceController, this.qp(GameBudgetInterfaceController_1.GameBudgetInterfaceController),
            ControllerHolder_1.ControllerHolder.ItemRewardController = ItemRewardController_1.ItemRewardController,
            this.qp(ItemRewardController_1.ItemRewardController), ControllerHolder_1.ControllerHolder
            .LevelAimLineController = LevelAimLineController_1.LevelAimLineController, this.qp(
                LevelAimLineController_1.LevelAimLineController), ControllerHolder_1.ControllerHolder
            .SeamlessTravelController = SeamlessTravelController_1.SeamlessTravelController, this.qp(
                SeamlessTravelController_1.SeamlessTravelController), ControllerHolder_1.ControllerHolder
            .LoginServerController = LoginServerController_1.LoginServerController, this.qp(LoginServerController_1
                .LoginServerController), ControllerHolder_1.ControllerHolder.RoleSceneInteractController =
            RoleSceneInteractController_1.RoleSceneInteractController, this.qp(RoleSceneInteractController_1
                .RoleSceneInteractController), ControllerHolder_1.ControllerHolder.ExchangeRewardController =
            ExchangeRewardController_1.ExchangeRewardController, this.qp(ExchangeRewardController_1
                .ExchangeRewardController), ControllerHolder_1.ControllerHolder.InstanceDungeonGuideController =
            InstanceDungeonGuideController_1.InstanceDungeonGuideController, this.qp(
                InstanceDungeonGuideController_1.InstanceDungeonGuideController), ControllerHolder_1
            .ControllerHolder.DailyActivityController = DailyActivityController_1.DailyActivityController, this.qp(
                DailyActivityController_1.DailyActivityController), ControllerHolder_1.ControllerHolder
            .WeeklyChallengeController = WeeklyChallengeController_1.WeeklyChallengeController, this.qp(
                WeeklyChallengeController_1.WeeklyChallengeController), ControllerHolder_1.ControllerHolder
            .BlackScreenController = BlackScreenController_1.BlackScreenController, this.qp(BlackScreenController_1
                .BlackScreenController), ControllerHolder_1.ControllerHolder.BlackScreenFadeController =
            BlackScreenFadeController_1.BlackScreenFadeController, this.qp(BlackScreenFadeController_1
                .BlackScreenFadeController), ControllerHolder_1.ControllerHolder.LevelLoadingController =
            LevelLoadingController_1.LevelLoadingController, this.qp(LevelLoadingController_1
                .LevelLoadingController), ControllerHolder_1.ControllerHolder.GamePingController =
            GamePingController_1.GamePingController, this.qp(GamePingController_1.GamePingController),
            ControllerHolder_1.ControllerHolder.RoguelikeController = RoguelikeController_1.RoguelikeController,
            this.qp(RoguelikeController_1.RoguelikeController), ControllerHolder_1.ControllerHolder
            .RoleMorphController = RoleMorphController_1.RoleMorphController, this.qp(RoleMorphController_1
                .RoleMorphController), ControllerHolder_1.ControllerHolder.TowerController = TowerController_1
            .TowerController, this.qp(TowerController_1.TowerController), ControllerHolder_1.ControllerHolder
            .PhonographController = PhonographController_1.PhonographController, this.qp(PhonographController_1
                .PhonographController), ControllerHolder_1.ControllerHolder.ComponentForceTickController =
            ComponentForceTickController_1.ComponentForceTickController, this.qp(ComponentForceTickController_1
                .ComponentForceTickController), ControllerHolder_1.ControllerHolder.RouletteController =
            RouletteController_1.RouletteController, ControllerHolder_1.ControllerHolder.RogueBattleController =
            RogueBattleController_1.RogueBattleController, this.qp(RogueBattleController_1.RogueBattleController),
            this.qp(RouletteController_1.RouletteController), ControllerHolder_1.ControllerHolder
            .MapExploreToolController = MapExploreToolController_1.MapExploreToolController, this.qp(
                MapExploreToolController_1.MapExploreToolController), ControllerHolder_1.ControllerHolder
            .LordGymController = LordGymController_1.LordGymController, this.qp(LordGymController_1
                .LordGymController), ControllerHolder_1.ControllerHolder.ExploreProgressController =
            ExploreProgressController_1.ExploreProgressController, this.qp(ExploreProgressController_1
                .ExploreProgressController), ControllerHolder_1.ControllerHolder.ExploreLevelController =
            ExploreLevelController_1.ExploreLevelController, this.qp(ExploreLevelController_1
                .ExploreLevelController), ControllerHolder_1.ControllerHolder.SignalDecodeController =
            SignalDecodeController_1.SignalDecodeController, this.qp(SignalDecodeController_1
                .SignalDecodeController), ControllerHolder_1.ControllerHolder.AnimController = AnimController_1
            .AnimController, this.qp(AnimController_1.AnimController), ControllerHolder_1.ControllerHolder
            .AndroidBackController = AndroidBackController_1.AndroidBackController, this.qp(AndroidBackController_1
                .AndroidBackController), ControllerHolder_1.ControllerHolder.HideActorController =
            HideActorController_1.HideActorController, this.qp(HideActorController_1.HideActorController),
            ControllerHolder_1.ControllerHolder.CdKeyInputController = CdKeyInputController_1.CdKeyInputController,
            this.qp(CdKeyInputController_1.CdKeyInputController), ControllerHolder_1.ControllerHolder
            .ItemDeliverController = ItemDeliverController_1.ItemDeliverController, this.qp(ItemDeliverController_1
                .ItemDeliverController), ControllerHolder_1.ControllerHolder.CrashCollectionController =
            CrashCollectionController_1.CrashCollectionController, this.qp(CrashCollectionController_1
                .CrashCollectionController), ControllerHolder_1.ControllerHolder.PerfSightController =
            PerfSightController_1.PerfSightController, this.qp(PerfSightController_1.PerfSightController),
            ControllerHolder_1.ControllerHolder.DynamicFlowController = DynamicFlowController_1
            .DynamicFlowController, this.qp(DynamicFlowController_1.DynamicFlowController), ControllerHolder_1
            .ControllerHolder.NpcPerformController = NpcPerformController_1.NpcPerformController, this.qp(
                NpcPerformController_1.NpcPerformController), ControllerHolder_1.ControllerHolder
            .PerformController = PerformController_1.PerformController, this.qp(PerformController_1
                .PerformController), ControllerHolder_1.ControllerHolder.CharacterEmotionBubbleController =
            CharacterEmotionBubbleController_1.CharacterEmotionBubbleController, this.qp(
                CharacterEmotionBubbleController_1.CharacterEmotionBubbleController), ControllerHolder_1
            .ControllerHolder.GamepadController = GamepadController_1.GamepadController, this.qp(GamepadController_1
                .GamepadController), ControllerHolder_1.ControllerHolder.FastJsObjectController =
            FastJsObjectController_1.FastJsObjectController, this.qp(FastJsObjectController_1
                .FastJsObjectController), ControllerHolder_1.ControllerHolder.SoundAreaPlayTipsController =
            SoundAreaPlayTipsController_1.SoundAreaPlayTipsController, this.qp(SoundAreaPlayTipsController_1
                .SoundAreaPlayTipsController), ControllerHolder_1.ControllerHolder.KuroSdkController =
            KuroSdkController_1.KuroSdkController, this.qp(KuroSdkController_1.KuroSdkController),
            ControllerHolder_1.ControllerHolder.KuroPushController = KuroPushController_1.KuroPushController, this
            .qp(KuroPushController_1.KuroPushController), ControllerHolder_1.ControllerHolder.PayGiftController =
            PayGiftController_1.PayGiftController, this.qp(PayGiftController_1.PayGiftController),
            ControllerHolder_1.ControllerHolder.MultiInteractionActorController = MultiInteractionActorController_1
            .MultiInteractionActorController, this.qp(MultiInteractionActorController_1
                .MultiInteractionActorController), ControllerHolder_1.ControllerHolder.KuroPerformanceController =
            KuroPerformanceController_1.KuroPerformanceController, this.qp(KuroPerformanceController_1
                .KuroPerformanceController), ControllerHolder_1.ControllerHolder.KuroAutoCoolController =
            KuroAutoCoolController_1.KuroAutoCoolController, this.qp(KuroAutoCoolController_1
                .KuroAutoCoolController), ControllerHolder_1.ControllerHolder.KuroFastCollisionController =
            KuroFastCollisionController_1.KuroFastCollisionController, this.qp(KuroFastCollisionController_1
                .KuroFastCollisionController), ControllerHolder_1.ControllerHolder.LogController = LogController_1
            .LogController, this.qp(LogController_1.LogController), ControllerHolder_1.ControllerHolder
            .FragmentMemoryController = FragmentMemoryController_1.FragmentMemoryController, this.qp(
                FragmentMemoryController_1.FragmentMemoryController), ControllerHolder_1.ControllerHolder
            .MoonChasingController = MoonChasingController_1.MoonChasingController, this.qp(MoonChasingController_1
                .MoonChasingController), ControllerHolder_1.ControllerHolder.PlayerVelocityController =
            PlayerVelocityController_1.PlayerVelocityController, this.qp(PlayerVelocityController_1
                .PlayerVelocityController), ControllerHolder_1.ControllerHolder.PlayerSoarMonitorController =
            PlayerSoarMonitorController_1.PlayerSoarMonitorController, this.qp(PlayerSoarMonitorController_1
                .PlayerSoarMonitorController), ControllerHolder_1.ControllerHolder.ResourceManagerController =
            ResourceManagerController_1.ResourceManagerController, this.qp(ResourceManagerController_1
                .ResourceManagerController), ControllerHolder_1.ControllerHolder.SceneItemMoveController =
            SecenItemMoveController_1.SceneItemMoveController, this.qp(SecenItemMoveController_1
                .SceneItemMoveController), this.qp(ServerGmController_1.ServerGmController), ControllerHolder_1
            .ControllerHolder.PortalController = PortalController_1.PortalController, this.qp(PortalController_1
                .PortalController), ControllerHolder_1.ControllerHolder.WeaponSkinController =
            WeaponSkinController_1.WeaponSkinController, this.qp(WeaponSkinController_1.WeaponSkinController),
            ControllerHolder_1.ControllerHolder.FlySkinController = FlySkinController_1.FlySkinController, this.qp(
                FlySkinController_1.FlySkinController), ControllerHolder_1.ControllerHolder.SkinController =
            SkinController_1.SkinController, this.qp(SkinController_1.SkinController), ControllerHolder_1
            .ControllerHolder.GamepadLogReportController = GamepadLogReportController_1.GamepadLogReportController,
            this.qp(GamepadLogReportController_1.GamepadLogReportController), ControllerHolder_1.ControllerHolder
            .VehiclePathMoveController = VehiclePathMoveController_1.VehiclePathMoveController, this.qp(
                VehiclePathMoveController_1.VehiclePathMoveController), ControllerHolder_1.ControllerHolder
            .GameSettingsController = GameSettingsController_1.GameSettingsController, this.qp(
                GameSettingsController_1.GameSettingsController), ControllerHolder_1.ControllerHolder
            .BattleLinkController = BattleLinkController_1.BattleLinkController, this.qp(BattleLinkController_1
                .BattleLinkController), ControllerHolder_1.ControllerHolder.MoraleBattleController =
            MoraleBattleController_1.MoraleBattleController, this.qp(MoraleBattleController_1
                .MoraleBattleController), ControllerHolder_1.ControllerHolder.ResetTimeController =
            ResetTimeController_1.ResetTimeController, this.qp(ResetTimeController_1.ResetTimeController),
            ControllerHolder_1.ControllerHolder.MailBindController = MailBindController_1.MailBindController, this
            .qp(MailBindController_1.MailBindController), ControllerHolder_1.ControllerHolder.VehicleController =
            VehicleController_1.VehicleController, this.qp(VehicleController_1.VehicleController),
            ControllerHolder_1.ControllerHolder.BigStuffedDollController = BigStuffedDollController_1
            .BigStuffedDollController, this.qp(BigStuffedDollController_1.BigStuffedDollController),
            ControllerHolder_1.ControllerHolder.MonsterGroupPatrolController = MonsterGroupPatrolController_1
            .MonsterGroupPatrolController, this.qp(MonsterGroupPatrolController_1.MonsterGroupPatrolController),
            ControllerHolder_1.ControllerHolder.MonsterGroupEcologyController = MonsterGroupEcologyController_1
            .MonsterGroupEcologyController, this.qp(MonsterGroupEcologyController_1.MonsterGroupEcologyController),
            ControllerHolder_1.ControllerHolder.LevelPlayReportController = LevelPlayReportController_1
            .LevelPlayReportController, this.qp(LevelPlayReportController_1.LevelPlayReportController),
            ControllerHolder_1.ControllerHolder.FishingController = FishingController_1.FishingController, this.qp(
                FishingController_1.FishingController), ControllerHolder_1.ControllerHolder.CommonQteController =
            CommonQteController_1.CommonQteController, this.qp(CommonQteController_1.CommonQteController),
            ControllerHolder_1.ControllerHolder.BattleQteController = BattleQteController_1.BattleQteController,
            this.qp(BattleQteController_1.BattleQteController), ControllerHolder_1.ControllerHolder.QtaController =
            QtaController_1.QtaController, this.qp(QtaController_1.QtaController), ControllerHolder_1
            .ControllerHolder.TreasureHuntController = TreasureHuntController_1.TreasureHuntController, this.qp(
                TreasureHuntController_1.TreasureHuntController), ControllerHolder_1.ControllerHolder
            .VisionRecommendController = VisionRecommendController_1.VisionRecommendController, this.qp(
                VisionRecommendController_1.VisionRecommendController), ControllerHolder_1.ControllerHolder
            .ShipTowerController = ShipTowerController_1.ShipTowerController, this.qp(ShipTowerController_1
                .ShipTowerController), ControllerHolder_1.ControllerHolder.MoraleController = MoraleController_1
            .MoraleController, this.qp(MoraleController_1.MoraleController), ControllerHolder_1.ControllerHolder
            .TrapDefenseController = TrapDefenseController_1.TrapDefenseController, this.qp(TrapDefenseController_1
                .TrapDefenseController), ControllerHolder_1.ControllerHolder.MapRogueController =
            MapRogueController_1.MapRogueController, this.qp(MapRogueController_1.MapRogueController),
            ControllerHolder_1.ControllerHolder.VisionEquipGroupController = VisionEquipGroupController_1
            .VisionEquipGroupController, this.qp(VisionEquipGroupController_1.VisionEquipGroupController),
            ControllerHolder_1.ControllerHolder.FollowShooterHackController = FollowShooterHackController_1
            .FollowShooterHackController, this.qp(FollowShooterHackController_1.FollowShooterHackController),
            ControllerHolder_1.ControllerHolder.DangoAbyssController = DangoAbyssController_1.DangoAbyssController,
            this.qp(DangoAbyssController_1.DangoAbyssController), ControllerHolder_1.ControllerHolder
            .GravityFlipController = GravityFlipController_1.GravityFlipController, this.qp(GravityFlipController_1
                .GravityFlipController), ControllerHolder_1.ControllerHolder.GongduolaSummonController =
            GongduolaSummonController_1.GongduolaSummonController, this.qp(GongduolaSummonController_1
                .GongduolaSummonController), ControllerHolder_1.ControllerHolder.SyncSplineMoveController =
            SyncSplineMoveController_1.SyncSplineMoveController, this.qp(SyncSplineMoveController_1
                .SyncSplineMoveController), ControllerHolder_1.ControllerHolder.SplineMoveTaskController =
            SplineMoveTaskController_1.SplineMoveTaskController, this.qp(SplineMoveTaskController_1
                .SplineMoveTaskController), ControllerHolder_1.ControllerHolder.EffectAudioController =
            EffectAudioController_1.EffectAudioController, this.qp(EffectAudioController_1.EffectAudioController),
            ControllerHolder_1.ControllerHolder.ChessController = ChessController_1.ChessController, this.qp(
                ChessController_1.ChessController), ControllerHolder_1.ControllerHolder.CiacconaGalController =
            CiacconaGalController_1.CiacconaGalController, this.qp(CiacconaGalController_1.CiacconaGalController),
            ControllerHolder_1.ControllerHolder.EyeProtectController = EyeProtectController_1.EyeProtectController,
            this.qp(EyeProtectController_1.EyeProtectController), ControllerHolder_1.ControllerHolder
            .TransportController = TransportNetworkController_1.TransportNetworkController, this.qp(
                TransportNetworkController_1.TransportNetworkController), ControllerHolder_1.ControllerHolder
            .MovementLockController = MovementLockController_1.MovementLockController, this.qp(
                MovementLockController_1.MovementLockController), ControllerHolder_1.ControllerHolder
            .GameBudgetController = GameBudgetController_1.GameBudgetController, this.qp(GameBudgetController_1
                .GameBudgetController), ControllerHolder_1.ControllerHolder.InstanceGameplayModeController =
            InstanceGameplayModeController_1.InstanceGameplayModeController, this.qp(
                InstanceGameplayModeController_1.InstanceGameplayModeController), ControllerHolder_1
            .ControllerHolder.DangoGlobalController = DangoGlobalController_1.DangoGlobalController, this.qp(
                DangoGlobalController_1.DangoGlobalController), ControllerHolder_1.ControllerHolder
            .UpdateRateOptimizeController = UpdateRateOptimizeController_1.UpdateRateOptimizeController, this.qp(
                UpdateRateOptimizeController_1.UpdateRateOptimizeController), "true" === BaseConfigController_1
            .BaseConfigController.GetPackageConfigOrDefault("WaterMask", "false") && this.qp(WaterMaskController_1
                .WaterMaskView), Info_1.Info.IsBuildShipping || TestModuleBridge_1.TestModuleBridge
            .TryGetTestModuleExports()
            .then(r => {
                r && r.GmController && (this.qp(r.GmController), this.PBe(r.GmController), r.GmController
                .Init())
            }), Info_1.Info.IsPlayInEditor && TestModuleBridge_1.TestModuleBridge.TryGetTestModuleExports()
            .then(r => {
                r && r.KuroDemoInteractController && (this.qp(r.KuroDemoInteractController), r
                    .KuroDemoInteractController.Init())
            }), ControllerHolder_1.ControllerHolder.ButtonStateController = ButtonStateController_1
            .ButtonStateController, this.qp(ButtonStateController_1.ButtonStateController), this.qp(
                CommonInputViewController_1.CommonInputViewController), ControllerHolder_1.ControllerHolder
            .BuffController = CharacterBuffController_1.default, this.qp(CharacterBuffController_1.default),
            ControllerHolder_1.ControllerHolder.SubLevelController = SubLevelController_1.SubLevelController, this
            .qp(SubLevelController_1.SubLevelController), ControllerHolder_1.ControllerHolder
            .PreDownloadController = PreDownloadController_1.PreDownloadController, this.qp(PreDownloadController_1
                .PreDownloadController), ControllerHolder_1.ControllerHolder.SceneBattleInteractController =
            SceneBattleInteractController_1.SceneBattleInteractController, this.qp(SceneBattleInteractController_1
                .SceneBattleInteractController), ControllerHolder_1.ControllerHolder.TermExplanationController =
            TermExplanationController_1.TermExplanationController, this.qp(TermExplanationController_1
                .TermExplanationController), ControllerHolder_1.ControllerHolder.SplashScreenController =
            SplashScreenController_1.SplashScreenController, this.qp(SplashScreenController_1
                .SplashScreenController), ControllerHolder_1.ControllerHolder.BirthdayController =
            BirthdayController_1.BirthdayController, this.qp(BirthdayController_1.BirthdayController),
            ControllerHolder_1.ControllerHolder.PhantomArenaBattleController = PhantomArenaBattleController_1
            .PhantomArenaBattleController, this.qp(PhantomArenaBattleController_1.PhantomArenaBattleController),
            ControllerHolder_1.ControllerHolder.SlashGameplayController = SlashGameplayController_1
            .SlashGameplayController, this.qp(SlashGameplayController_1.SlashGameplayController), ControllerHolder_1
            .ControllerHolder.ChargeSlashGameplayController = ChargeSlashGameplayController_1
            .ChargeSlashGameplayController, this.qp(ChargeSlashGameplayController_1.ChargeSlashGameplayController),
            ControllerHolder_1.ControllerHolder.RecallQuestController = RecallQuestController_1
            .RecallQuestController, this.qp(RecallQuestController_1.RecallQuestController), ControllerHolder_1
            .ControllerHolder.QuestReviewController = QuestReviewController_1.QuestReviewController, this.qp(
                QuestReviewController_1.QuestReviewController), ControllerHolder_1.ControllerHolder
            .MechanismTimelineController = MechanismTimelineController_1.MechanismTimelineController, this.qp(
                MechanismTimelineController_1.MechanismTimelineController), ControllerHolder_1.ControllerHolder
            .TowerDefenseEventController = TowerDefenseEventController_1.TowerDefenseEventController, this.qp(
                TowerDefenseEventController_1.TowerDefenseEventController), ControllerHolder_1.ControllerHolder
            .BuildingGridController = BuildingGridController_1.BuildingGridController, this.qp(
                BuildingGridController_1.BuildingGridController), ControllerHolder_1.ControllerHolder
            .KuroSimpleCombatController = KscController_1.KuroSimpleCombatController, this.qp(KscController_1
                .KuroSimpleCombatController), ControllerHolder_1.ControllerHolder.TowerDefenseUiController =
            TowerDefenseUiController_1.TowerDefenseUiController, this.qp(TowerDefenseUiController_1
                .TowerDefenseUiController), ControllerHolder_1.ControllerHolder.ExpressionTreeController =
            ExpressionTreeController_1.ExpressionTreeController, this.qp(ExpressionTreeController_1
                .ExpressionTreeController), ControllerHolder_1.ControllerHolder.LevelRangeDebugDrawController =
            LevelRangeDebugDrawController_1.LevelRangeDebugDrawController, this.qp(LevelRangeDebugDrawController_1
                .LevelRangeDebugDrawController), ControllerHolder_1.ControllerHolder.HoldingHandsController =
            HoldingHandsController_1.HoldingHandsController, this.qp(HoldingHandsController_1
                .HoldingHandsController), ControllerHolder_1.ControllerHolder.TouchUiEditController =
            TouchUiEditController_1.TouchUiEditController, this.qp(TouchUiEditController_1.TouchUiEditController),
            ControllerHolder_1.ControllerHolder.ItemInspectController = ItemInspectController_1
            .ItemInspectController, this.qp(ItemInspectController_1.ItemInspectController), ControllerHolder_1
            .ControllerHolder.GreatSwordController = GreatSwordController_1.GreatSwordController, this.qp(
                GreatSwordController_1.GreatSwordController), ControllerHolder_1.ControllerHolder
            .SeekTraceController = SeekTraceController_1.SeekTraceController, this.qp(SeekTraceController_1
                .SeekTraceController), ControllerHolder_1.ControllerHolder.VideoBpController = VideoBpController_1
            .VideoBpController, this.qp(VideoBpController_1.VideoBpController), ControllerHolder_1.ControllerHolder
            .LevelFlowController = LevelFlowController_1.LevelFlowController, this.qp(LevelFlowController_1
                .LevelFlowController), ControllerHolder_1.ControllerHolder.SurvivorsRogueController =
            SurvivorsRogueController_1.SurvivorsRogueController, this.qp(SurvivorsRogueController_1
                .SurvivorsRogueController), ControllerHolder_1.ControllerHolder.KurotatoController =
            KurotatoController_1.KurotatoController, this.qp(KurotatoController_1.KurotatoController),
            ControllerHolder_1.ControllerHolder.MeshStreamController = MeshStreamController_1.MeshStreamController,
            this.qp(MeshStreamController_1.MeshStreamController), ControllerHolder_1.ControllerHolder
            .CalabashSkinController = CalabashSkinController_1.CalabashSkinController, this.qp(
                CalabashSkinController_1.CalabashSkinController), ControllerHolder_1.ControllerHolder
            .CrowdAiController = CrowdAiController_1.CrowdAiController, this.qp(CrowdAiController_1
                .CrowdAiController), ControllerHolder_1.ControllerHolder.QuestTreeController = QuestTreeController_1
            .QuestTreeController, this.qp(QuestTreeController_1.QuestTreeController), ControllerHolder_1
            .ControllerHolder.UiModelEffectController = UiModelEffectController_1.UiModelEffectController, this.qp(
                UiModelEffectController_1.UiModelEffectController), ControllerHolder_1.ControllerHolder
            .ParallelPackageController = ParallelPackageController_1.ParallelPackageController, this.qp(
                ParallelPackageController_1.ParallelPackageController), ControllerHolder_1.ControllerHolder
            .SpecialTransitionController = SpecialTransitionController_1.SpecialTransitionController, this.qp(
                SpecialTransitionController_1.SpecialTransitionController), ControllerHolder_1.ControllerHolder
            .HomeBtnController = HomeBtnController_1.HomeBtnController, this.qp(HomeBtnController_1
                .HomeBtnController), ControllerHolder_1.ControllerHolder.FlyingFeatherController =
            FlyingFeatherController_1.FlyingFeatherController, this.qp(FlyingFeatherController_1
                .FlyingFeatherController), ControllerHolder_1.ControllerHolder.RandomPlotController =
            RandomPlotController_1.RandomPlotController, this.qp(RandomPlotController_1.RandomPlotController),
            ControllerHolder_1.ControllerHolder.RollBlockController = RollBlockController_1.RollBlockController,
            this.qp(RollBlockController_1.RollBlockController), ControllerHolder_1.ControllerHolder
            .PilotThrowController = PilotThrowController_1.PilotThrowController, this.qp(PilotThrowController_1
                .PilotThrowController), ControllerHolder_1.ControllerHolder.SunSpiritController =
            SunSpiritController_1.SunSpiritController, this.qp(SunSpiritController_1.SunSpiritController),
            ControllerHolder_1.ControllerHolder.InputCSharpProxyController = InputCSharpProxyController_1
            .InputCSharpProxyController, this.qp(InputCSharpProxyController_1.InputCSharpProxyController),
            ControllerHolder_1.ControllerHolder.SubPackageController = SubPackageController_1.SubPackageController,
            this.qp(SubPackageController_1.SubPackageController), ControllerHolder_1.ControllerHolder
            .VehicleStreamController = VehicleStreamController_1.VehicleStreamController, this.qp(
                VehicleStreamController_1.VehicleStreamController), ControllerHolder_1.ControllerHolder
            .DeadEyeModeController = DeadEyeModeController_1.DeadEyeModeController, this.qp(DeadEyeModeController_1
                .DeadEyeModeController), ControllerHolder_1.ControllerHolder.AutoPilotController =
            AutoPilotController_1.AutoPilotController, this.qp(AutoPilotController_1.AutoPilotController),
            ControllerHolder_1.ControllerHolder.PanoramicController = PanoramicController_1.PanoramicController,
            this.qp(PanoramicController_1.PanoramicController), ControllerHolder_1.ControllerHolder
            .MotorcycleDevelopController = MotorcycleDevelopController_1.MotorcycleDevelopController, this.qp(
                MotorcycleDevelopController_1.MotorcycleDevelopController), ControllerHolder_1.ControllerHolder
            .MotorcycleDiyController = MotorcycleDiyController_1.MotorcycleDiyController, this.qp(
                MotorcycleDiyController_1.MotorcycleDiyController), ControllerHolder_1.ControllerHolder
            .MotorcycleMusicPlayerController = MotorcycleMusicPlayerController_1.MotorcycleMusicPlayerController,
            this.qp(MotorcycleMusicPlayerController_1.MotorcycleMusicPlayerController), ControllerHolder_1
            .ControllerHolder.RouletteExploreSkillController = RouletteExploreSkillController_1
            .RouletteExploreSkillController, this.qp(RouletteExploreSkillController_1
                .RouletteExploreSkillController), ControllerHolder_1.ControllerHolder.GuessJokerController =
            GuessJokerController_1.GuessJokerController, this.qp(GuessJokerController_1.GuessJokerController),
            ControllerHolder_1.ControllerHolder.RegionalTerminalController = RegionalTerminalController_1
            .RegionalTerminalController, this.qp(RegionalTerminalController_1.RegionalTerminalController),
            ControllerHolder_1.ControllerHolder.FurnitureController = FurnitureController_1.FurnitureController,
            this.qp(FurnitureController_1.FurnitureController), ControllerHolder_1.ControllerHolder
            .PhoneMsgController = PhoneMsgController_1.PhoneMsgController, this.qp(PhoneMsgController_1
                .PhoneMsgController), ControllerHolder_1.ControllerHolder.MovieModeController =
            MovieModeController_1.MovieModeController, this.qp(MovieModeController_1.MovieModeController),
            ControllerHolder_1.ControllerHolder.PassiveSkillPlayerQueueController =
            PassiveSkillPlayerQueueController_1.PassiveSkillPlayerQueueController, this.qp(
                PassiveSkillPlayerQueueController_1.PassiveSkillPlayerQueueController), ControllerHolder_1
            .ControllerHolder.PhantomInteractController = PhantomInteractController_1.PhantomInteractController,
            this.qp(PhantomInteractController_1.PhantomInteractController), ControllerHolder_1.ControllerHolder
            .DrinksController = DrinksController_1.DrinksController, this.qp(DrinksController_1.DrinksController),
            ControllerHolder_1.ControllerHolder.ServerStorageController = ServerStorageController_1
            .ServerStorageController, this.qp(ServerStorageController_1.ServerStorageController), ControllerHolder_1
            .ControllerHolder.EffectSaveController = EffectSaveController_1.EffectSaveController, this.qp(
                EffectSaveController_1.EffectSaveController), ControllerHolder_1.ControllerHolder
            .LowMemoryScalabilityController = LowMemoryScalabilityController_1.LowMemoryScalabilityController, this
            .qp(LowMemoryScalabilityController_1.LowMemoryScalabilityController), ControllerHolder_1
            .ControllerHolder.ResetPlayerController = ResetPlayerController_1.ResetPlayerController, this.qp(
                ResetPlayerController_1.ResetPlayerController), ControllerHolder_1.ControllerHolder
            .AdamSmasherController = AdamSmasherController_1.AdamSmasherController, this.qp(AdamSmasherController_1
                .AdamSmasherController), ControllerHolder_1.ControllerHolder.FeedbackRewardController =
            FeedbackRewardController_1.FeedbackRewardController, this.qp(FeedbackRewardController_1
                .FeedbackRewardController), ControllerHolder_1.ControllerHolder.FlagChallengeController =
            FlagChallengeController_1.FlagChallengeController, this.qp(FlagChallengeController_1
                .FlagChallengeController), ControllerHolder_1.ControllerHolder.FlagChallengeBattleController =
            FlagChallengeBattleController_1.FlagChallengeBattleController, this.qp(FlagChallengeBattleController_1
                .FlagChallengeBattleController), ControllerHolder_1.ControllerHolder.FormationDragController =
            FormationDragController_1.FormationDragController, this.qp(FormationDragController_1
                .FormationDragController), ControllerHolder_1.ControllerHolder.SpringManorController =
            SpringManorController_1.SpringManorController, ControllerHolder_1.ControllerHolder.ScanController =
            ScanController_1.ScanController, this.qp(ScanController_1.ScanController), ControllerHolder_1
            .ControllerHolder.SlidingBlocksController = SlidingBlocksController_1.SlidingBlocksController, this.qp(
                SlidingBlocksController_1.SlidingBlocksController), ControllerHolder_1.ControllerHolder
            .RhythmGameController = RhythmGameController_1.RhythmGameController, this.qp(RhythmGameController_1
                .RhythmGameController), ControllerHolder_1.ControllerHolder.FreezeOnSightController =
            FreezeOnSightController_1.FreezeOnSightController, this.qp(FreezeOnSightController_1
                .FreezeOnSightController), ControllerHolder_1.ControllerHolder.NpcTimetableController =
            NpcTimetableController_1.NpcTimetableController, this.qp(NpcTimetableController_1
                .NpcTimetableController), ControllerHolder_1.ControllerHolder.DropCatchGameplayController =
            DropCatchGameplayController_1.DropCatchGameplayController, this.qp(DropCatchGameplayController_1
                .DropCatchGameplayController), ControllerHolder_1.ControllerHolder
            .WeaponEnvInteractionAudioController = WeaponEnvInteractionAudioController_1
            .WeaponEnvInteractionAudioController, this.qp(WeaponEnvInteractionAudioController_1
                .WeaponEnvInteractionAudioController), ControllerHolder_1.ControllerHolder
            .CameraNearClipController = CameraNearClipController_1.CameraNearClipController, this.qp(
                CameraNearClipController_1.CameraNearClipController), ControllerHolder_1.ControllerHolder
            .ComicController = ComicController_1.ComicController, this.qp(ComicController_1.ComicController),
            ControllerHolder_1.ControllerHolder.HierarchyLoadingController = HierarchyLoadingController_1
            .HierarchyLoadingController, this.qp(HierarchyLoadingController_1.HierarchyLoadingController),
            ControllerHolder_1.ControllerHolder.LoginGatewayController = LoginGatewayController_1
            .LoginGatewayController, this.qp(LoginGatewayController_1.LoginGatewayController), ControllerHolder_1
            .ControllerHolder.TetrisController = TetrisController_1.TetrisController, this.qp(TetrisController_1
                .TetrisController), ControllerHolder_1.ControllerHolder.QuickHackController = QuickHackController_1
            .QuickHackController, this.qp(QuickHackController_1.QuickHackController), ControllerHolder_1
            .ControllerHolder.SplineConstrainedDragController = SplineConstrainedDragController_1
            .SplineConstrainedDragController, this.qp(SplineConstrainedDragController_1
                .SplineConstrainedDragController), ControllerHolder_1.ControllerHolder.CapabilityController =
            CapabilityController_1.CapabilityController, this.qp(CapabilityController_1.CapabilityController),
            ControllerHolder_1.ControllerHolder.DollGrabMachineController = DollGrabMachineController_1
            .DollGrabMachineController, this.qp(DollGrabMachineController_1.DollGrabMachineController),
            ControllerHolder_1.ControllerHolder.WuWaGoController = WuWaGoController_1.WuWaGoController, this.qp(
                WuWaGoController_1.WuWaGoController), ControllerHolder_1.ControllerHolder.QuestMultiLineController =
            QuestMultiLineController_1.QuestMultiLineController, this.qp(QuestMultiLineController_1
                .QuestMultiLineController), ControllerHolder_1.ControllerHolder.DollGrabShowcaseController =
            DollGrabShowcaseController_1.DollGrabShowcaseController, this.qp(DollGrabShowcaseController_1
                .DollGrabShowcaseController), ControllerHolder_1.ControllerHolder.WriteLetterController =
            WriteLetterController_1.WriteLetterController, this.qp(WriteLetterController_1.WriteLetterController),
            ControllerHolder_1.ControllerHolder.FirstPersonTurretController = FirstPersonTurretController_1
            .FirstPersonTurretController, this.qp(FirstPersonTurretController_1.FirstPersonTurretController),
            ControllerHolder_1.ControllerHolder.HudOnlyPopupController = HudOnlyPopupController_1
            .HudOnlyPopupController, this.qp(HudOnlyPopupController_1.HudOnlyPopupController), !0
    }
    static RegisterTick() {
        return this.PBe(CombatMessageController_1.CombatMessageController), this.PBe(GameModeController_1
                .GameModeController), this.PBe(CharacterController_1.CharacterController), this.PBe(
                CharacterBuffController_1.default), this.PBe(CameraController_1.CameraController), this.PBe(
                LevelGeneralController_1.LevelGeneralController), this.PBe(TimeOfDayController_1
                .TimeOfDayController), this.PBe(SpecialItemController_1.SpecialItemController), this.PBe(
                EnvironmentalPerceptionController_1.EnvironmentalPerceptionController), this.PBe(QuestController_1
                .QuestNewController), this.PBe(ItemHintController_1.ItemHintController), this.PBe(
                HudUnitController_1.HudUnitController), this.PBe(RoleTriggerController_1.RoleTriggerController),
            this.PBe(CharacterShadowController_1.CharacterShadowController), this.PBe(AiModelController_1
                .AiModelController), this.PBe(AreaController_1.AreaController), this.PBe(DamageUiController_1
                .DamageUiController), Info_1.Info.IsBuildShipping || (this.PBe(CombatDebugDrawController_1
                    .CombatDebugDrawController), this.PBe(CrashCollectionController_1.CrashCollectionController),
                this.PBe(LevelRangeDebugDrawController_1.LevelRangeDebugDrawController)), this.PBe(PlotController_1
                .PlotController), this.PBe(PhotographController_1.PhotographController), this.PBe(
                PhotographQuickController_1.PhotographQuickController), this.PBe(LevelPlayController_1
                .LevelPlayController), this.PBe(BulletController_1.BulletController), this.PBe(
                AceAntiCheatController_1.AceAntiCheatController), this.PBe(UnopenedAreaController_1
                .UnopenedAreaController), this.PBe(UiNavigationNewController_1.UiNavigationNewController), this.PBe(
                OnlineController_1.OnlineController), this.PBe(SkillCdController_1.SkillCdController), this.PBe(
                FormationDataController_1.FormationDataController), this.PBe(FormationAttributeController_1
                .FormationAttributeController), this.PBe(TimeController_1.TimeController), this.PBe(
                ComponentForceTickController_1.ComponentForceTickController), this.PBe(PerfSightController_1
                .PerfSightController), this.PBe(FlowController_1.FlowController), this.PBe(SequenceController_1
                .SequenceController), this.PBe(LevelLoadingController_1.LevelLoadingController), this.PBe(
                TeleportController_1.TeleportController), this.PBe(SeamlessTravelController_1
                .SeamlessTravelController), this.PBe(KuroPerformanceController_1.KuroPerformanceController), this
            .PBe(KuroAutoCoolController_1.KuroAutoCoolController), this.PBe(MultiInteractionActorController_1
                .MultiInteractionActorController), this.PBe(BpActorController_1.BpActorController), this.PBe(
                RoleAudioController_1.RoleAudioController), this.PBe(GameAudioController_1.GameAudioController),
            this.PBe(PlayerVelocityController_1.PlayerVelocityController), this.PBe(PlayerSoarMonitorController_1
                .PlayerSoarMonitorController), this.PBe(ResourceManagerController_1.ResourceManagerController), this
            .PBe(LevelPickInteractController_1.LevelPickInteractController), this.PBe(MonsterGroupPatrolController_1
                .MonsterGroupPatrolController), this.PBe(MonsterGroupEcologyController_1
                .MonsterGroupEcologyController), this.PBe(VehicleController_1.VehicleController), this.PBe(
                EffectAudioController_1.EffectAudioController), this.PBe(CiacconaGalController_1
                .CiacconaGalController), this.PBe(TermExplanationController_1.TermExplanationController), this.PBe(
                SceneBattleInteractController_1.SceneBattleInteractController), this.PBe(SplineMoveTaskController_1
                .SplineMoveTaskController), this.PBe(UpdateRateOptimizeController_1.UpdateRateOptimizeController),
            this.PBe(ChargeSlashGameplayController_1.ChargeSlashGameplayController), this.PBe(KscController_1
                .KuroSimpleCombatController), this.PBe(TowerDefenseEventController_1.TowerDefenseEventController),
            this.PBe(TowerDefenseUiController_1.TowerDefenseUiController), this.PBe(LevelFlowController_1
                .LevelFlowController), this.PBe(LevelGamePlayController_1.LevelGamePlayController), this.PBe(
                MeshStreamController_1.MeshStreamController), this.PBe(FlyingFeatherController_1
                .FlyingFeatherController), this.PBe(CrowdAiController_1.CrowdAiController), this.PBe(
                RollBlockController_1.RollBlockController), this.PBe(VehicleStreamController_1
                .VehicleStreamController), this.PBe(SunSpiritController_1.SunSpiritController), this.PBe(
                AutoPilotController_1.AutoPilotController), this.PBe(PanoramicController_1.PanoramicController),
            this.PBe(PilotThrowController_1.PilotThrowController), this.PBe(MovieModeController_1
                .MovieModeController), this.PBe(HideActorController_1.HideActorController), this.PBe(
                SlidingBlocksController_1.SlidingBlocksController), this.PBe(FreezeOnSightController_1
                .FreezeOnSightController), this.PBe(ScanController_1.ScanController), this.PBe(AnimController_1
                .AnimController), this.PBe(SplineConstrainedDragController_1.SplineConstrainedDragController), this
            .PBe(CapabilityController_1.CapabilityController), this.PBe(WuWaGoController_1.WuWaGoController), this
            .PBe(DollGrabMachineController_1.DollGrabMachineController), !0
    }
    static qp(r) {
        ControllerManager_1.ControllerManager.Add(r)
    }
    static PBe(r) {
        ControllerManager_1.ControllerManager.AddTickController(r)
    }
}
exports.ControllerRegisterManager = ControllerRegisterManager;
//# sourceMappingURL=ControllerRegisterManager.js.map
