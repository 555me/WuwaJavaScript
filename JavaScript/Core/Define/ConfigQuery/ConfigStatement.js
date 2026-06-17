"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ConfigStatement = void 0;
const CommonParamById_1 = require("../ConfigCommon/CommonParamById"),
    CommonParamLang_1 = require("../ConfigCommon/CommonParamLang"),
    AbnormalDamageConfigByLevel_1 = require("./AbnormalDamageConfigByLevel"),
    AbpExtendConfigCsvByAbp_1 = require("./AbpExtendConfigCsvByAbp"),
    AbpMontageDataById_1 = require("./AbpMontageDataById"),
    AbpStateByAbp_1 = require("./AbpStateByAbp"),
    AbyssActivityAll_1 = require("./AbyssActivityAll"),
    AbyssActivityByActivityId_1 = require("./AbyssActivityByActivityId"),
    AbyssCastDescAll_1 = require("./AbyssCastDescAll"),
    AbyssCastDescById_1 = require("./AbyssCastDescById"),
    AbyssInstAll_1 = require("./AbyssInstAll"),
    AbyssInstByActivityId_1 = require("./AbyssInstByActivityId"),
    AbyssInstById_1 = require("./AbyssInstById"),
    AbyssInstByInstId_1 = require("./AbyssInstByInstId"),
    AbyssItemAll_1 = require("./AbyssItemAll"),
    AbyssItemById_1 = require("./AbyssItemById"),
    AbyssLittleRoleAll_1 = require("./AbyssLittleRoleAll"),
    AbyssLittleRoleById_1 = require("./AbyssLittleRoleById"),
    AbyssPluginPropDescAll_1 = require("./AbyssPluginPropDescAll"),
    AbyssPluginPropDescById_1 = require("./AbyssPluginPropDescById"),
    AbyssQualityAll_1 = require("./AbyssQualityAll"),
    AbyssQualityById_1 = require("./AbyssQualityById"),
    AbyssRewardAll_1 = require("./AbyssRewardAll"),
    AbyssRewardById_1 = require("./AbyssRewardById"),
    AbyssRewardTabAll_1 = require("./AbyssRewardTabAll"),
    AbyssRewardTabById_1 = require("./AbyssRewardTabById"),
    AbyssRewardTypeAll_1 = require("./AbyssRewardTypeAll"),
    AbyssRewardTypeById_1 = require("./AbyssRewardTypeById"),
    AbyssRoleLevelAll_1 = require("./AbyssRoleLevelAll"),
    AbyssRoleLevelByGroupId_1 = require("./AbyssRoleLevelByGroupId"),
    AbyssRoleLevelById_1 = require("./AbyssRoleLevelById"),
    AbyssRoleLevelByLevelAndGroupId_1 = require("./AbyssRoleLevelByLevelAndGroupId"),
    AbyssRoleSlotAll_1 = require("./AbyssRoleSlotAll"),
    AbyssRoleSlotById_1 = require("./AbyssRoleSlotById"),
    AbyssRoomAll_1 = require("./AbyssRoomAll"),
    AbyssRoomById_1 = require("./AbyssRoomById"),
    AbyssRouteAll_1 = require("./AbyssRouteAll"),
    AbyssRouteById_1 = require("./AbyssRouteById"),
    AbyssRouteByRouterAndFloor_1 = require("./AbyssRouteByRouterAndFloor"),
    AbyssSettleAll_1 = require("./AbyssSettleAll"),
    AbyssSettleById_1 = require("./AbyssSettleById"),
    AbyssSynthesisAll_1 = require("./AbyssSynthesisAll"),
    AbyssSynthesisById_1 = require("./AbyssSynthesisById"),
    AccessPathById_1 = require("./AccessPathById"),
    AchievementAll_1 = require("./AchievementAll"),
    AchievementByGroupId_1 = require("./AchievementByGroupId"),
    AchievementById_1 = require("./AchievementById"),
    AchievementCategoryAll_1 = require("./AchievementCategoryAll"),
    AchievementCategoryById_1 = require("./AchievementCategoryById"),
    AchievementGroupByCategory_1 = require("./AchievementGroupByCategory"),
    AchievementGroupById_1 = require("./AchievementGroupById"),
    AchievementStarLevelByLevel_1 = require("./AchievementStarLevelByLevel"),
    ActionMappingAll_1 = require("./ActionMappingAll"),
    ActionMappingByActionName_1 = require("./ActionMappingByActionName"),
    ActionMappingByActionType_1 = require("./ActionMappingByActionType"),
    ActivityById_1 = require("./ActivityById"),
    ActivityFilterAll_1 = require("./ActivityFilterAll"),
    ActivityFilterById_1 = require("./ActivityFilterById"),
    ActivityGamePlayPlotById_1 = require("./ActivityGamePlayPlotById"),
    ActivityLinkageById_1 = require("./ActivityLinkageById"),
    ActivityLinkageInfoByIdAndLanguage_1 = require("./ActivityLinkageInfoByIdAndLanguage"),
    ActivityLinkageUrlByIdAndIsNational_1 = require("./ActivityLinkageUrlByIdAndIsNational"),
    ActivityPermanentFilterAll_1 = require("./ActivityPermanentFilterAll"),
    ActivityPermanentFilterById_1 = require("./ActivityPermanentFilterById"),
    ActivityQuestConfigAll_1 = require("./ActivityQuestConfigAll"),
    ActivityQuestConfigById_1 = require("./ActivityQuestConfigById"),
    ActivityQuestConfigByQuestId_1 = require("./ActivityQuestConfigByQuestId"),
    ActivityRecommendAll_1 = require("./ActivityRecommendAll"),
    ActivityRecommendByActivityGroup_1 = require("./ActivityRecommendByActivityGroup"),
    ActivityRecommendById_1 = require("./ActivityRecommendById"),
    ActivityRecommendByType_1 = require("./ActivityRecommendByType"),
    ActivityRecommendCurrentAll_1 = require("./ActivityRecommendCurrentAll"),
    ActivityRecommendCurrentById_1 = require("./ActivityRecommendCurrentById"),
    ActivitySignById_1 = require("./ActivitySignById"),
    ActivitySignGrandRewardById_1 = require("./ActivitySignGrandRewardById"),
    ActivityTabAll_1 = require("./ActivityTabAll"),
    ActivityTabByType_1 = require("./ActivityTabByType"),
    ActivityTimeShowById_1 = require("./ActivityTimeShowById"),
    ActivityTitleTagsById_1 = require("./ActivityTitleTagsById"),
    ActivityViewNameById_1 = require("./ActivityViewNameById"),
    ActivityViewNameByType_1 = require("./ActivityViewNameByType"),
    AdventureRoleById_1 = require("./AdventureRoleById"),
    AdventureTaskAll_1 = require("./AdventureTaskAll"),
    AdventureTaskById_1 = require("./AdventureTaskById"),
    AdventureTaskChapterAll_1 = require("./AdventureTaskChapterAll"),
    AdventureTaskChapterById_1 = require("./AdventureTaskChapterById"),
    AdventureTaskChapterV2ById_1 = require("./AdventureTaskChapterV2ById"),
    AdventureTaskV2ById_1 = require("./AdventureTaskV2ById"),
    AdvertisingPageInfoAll_1 = require("./AdvertisingPageInfoAll"),
    AdvertisingPageInfoByActivityId_1 = require("./AdvertisingPageInfoByActivityId"),
    AdvertisingPageInfoById_1 = require("./AdvertisingPageInfoById"),
    AdvertisingTabActivityAll_1 = require("./AdvertisingTabActivityAll"),
    AdvertisingTabActivityById_1 = require("./AdvertisingTabActivityById"),
    AdvertisingTabCharacterAll_1 = require("./AdvertisingTabCharacterAll"),
    AdvertisingTabCharacterById_1 = require("./AdvertisingTabCharacterById"),
    AdvertisingTabCostumeAll_1 = require("./AdvertisingTabCostumeAll"),
    AdvertisingTabCostumeById_1 = require("./AdvertisingTabCostumeById"),
    AdvertisingTabEnemyAll_1 = require("./AdvertisingTabEnemyAll"),
    AdvertisingTabEnemyById_1 = require("./AdvertisingTabEnemyById"),
    AdvertisingTabInfoAll_1 = require("./AdvertisingTabInfoAll"),
    AdvertisingTabInfoById_1 = require("./AdvertisingTabInfoById"),
    AdvertisingTabRegionAll_1 = require("./AdvertisingTabRegionAll"),
    AdvertisingTabRegionById_1 = require("./AdvertisingTabRegionById"),
    AdvertisingTabStoryAll_1 = require("./AdvertisingTabStoryAll"),
    AdvertisingTabStoryById_1 = require("./AdvertisingTabStoryById"),
    AdvertisingTabSystemAll_1 = require("./AdvertisingTabSystemAll"),
    AdvertisingTabSystemById_1 = require("./AdvertisingTabSystemById"),
    AdvertisingUrlConfigById_1 = require("./AdvertisingUrlConfigById"),
    AdviceConjunctionAll_1 = require("./AdviceConjunctionAll"),
    AdviceConjunctionById_1 = require("./AdviceConjunctionById"),
    AdviceParamsById_1 = require("./AdviceParamsById"),
    AdviceSentenceAll_1 = require("./AdviceSentenceAll"),
    AdviceSentenceById_1 = require("./AdviceSentenceById"),
    AdviceWordAll_1 = require("./AdviceWordAll"),
    AdviceWordById_1 = require("./AdviceWordById"),
    AdviceWordByType_1 = require("./AdviceWordByType"),
    AdviceWordTypeAll_1 = require("./AdviceWordTypeAll"),
    AdviceWordTypeById_1 = require("./AdviceWordTypeById"),
    AiAlertById_1 = require("./AiAlertById"),
    AiBaseById_1 = require("./AiBaseById"),
    AiBaseSkillById_1 = require("./AiBaseSkillById"),
    AiBattleWanderById_1 = require("./AiBattleWanderById"),
    AiBattleWanderGroupById_1 = require("./AiBattleWanderGroupById"),
    AiBehaviorTreeById_1 = require("./AiBehaviorTreeById"),
    AiFleeById_1 = require("./AiFleeById"),
    AiHateById_1 = require("./AiHateById"),
    AiPatrolById_1 = require("./AiPatrolById"),
    AiSenseById_1 = require("./AiSenseById"),
    AiSenseGroupById_1 = require("./AiSenseGroupById"),
    AiSkillInfosById_1 = require("./AiSkillInfosById"),
    AiSkillPreconditionById_1 = require("./AiSkillPreconditionById"),
    AiStateMachineConfigById_1 = require("./AiStateMachineConfigById"),
    AiTeamAreaNewById_1 = require("./AiTeamAreaNewById"),
    AiTeamAttackById_1 = require("./AiTeamAttackById"),
    AiTeamLevelNewById_1 = require("./AiTeamLevelNewById"),
    AiWanderById_1 = require("./AiWanderById"),
    AiWanderRadiusConfigById_1 = require("./AiWanderRadiusConfigById"),
    AkiMapAll_1 = require("./AkiMapAll"),
    AkiMapByMapId_1 = require("./AkiMapByMapId"),
    AkiMapSourceByMapId_1 = require("./AkiMapSourceByMapId"),
    AlertAreaConfigById_1 = require("./AlertAreaConfigById"),
    AnimalHandBookAll_1 = require("./AnimalHandBookAll"),
    AnimalHandBookById_1 = require("./AnimalHandBookById"),
    AnimalHandBookByMeshId_1 = require("./AnimalHandBookByMeshId"),
    AnimalStandbyMontageByBp_1 = require("./AnimalStandbyMontageByBp"),
    AnniversaryEntranceAll_1 = require("./AnniversaryEntranceAll"),
    AnniversaryEntranceByActivityId_1 = require("./AnniversaryEntranceByActivityId"),
    AnniversaryEntranceById_1 = require("./AnniversaryEntranceById"),
    AnsPerformById_1 = require("./AnsPerformById"),
    AreaAll_1 = require("./AreaAll"),
    AreaByAreaId_1 = require("./AreaByAreaId"),
    AreaByCountryAndLevel_1 = require("./AreaByCountryAndLevel"),
    AreaByDeliveryMarkId_1 = require("./AreaByDeliveryMarkId"),
    AreaByLevel_1 = require("./AreaByLevel"),
    AreaAtmosphereInfoById_1 = require("./AreaAtmosphereInfoById"),
    AreaFunctionById_1 = require("./AreaFunctionById"),
    AreaMapGroupAll_1 = require("./AreaMapGroupAll"),
    AreaMapGroupById_1 = require("./AreaMapGroupById"),
    AreaMpcById_1 = require("./AreaMpcById"),
    AreaQuestTrackingById_1 = require("./AreaQuestTrackingById"),
    AreaReportByAreaId_1 = require("./AreaReportByAreaId"),
    AreaReportByAreaIdAndStage_1 = require("./AreaReportByAreaIdAndStage"),
    AreaTaskExploreByAreaId_1 = require("./AreaTaskExploreByAreaId"),
    AreaTaskExploreById_1 = require("./AreaTaskExploreById"),
    AreaTerminalAll_1 = require("./AreaTerminalAll"),
    AreaTerminalByCountry_1 = require("./AreaTerminalByCountry"),
    AreaTerminalById_1 = require("./AreaTerminalById"),
    AreaTerminalGroupById_1 = require("./AreaTerminalGroupById"),
    ArtemisByActivityId_1 = require("./ArtemisByActivityId"),
    ArtemisByDay_1 = require("./ArtemisByDay"),
    ArtemisChatById_1 = require("./ArtemisChatById"),
    ArtemisQteById_1 = require("./ArtemisQteById"),
    AtmosphereLevelAll_1 = require("./AtmosphereLevelAll"),
    AtmosphereLevelByActivityId_1 = require("./AtmosphereLevelByActivityId"),
    AtmosphereLevelByActivityIdAndLevel_1 = require("./AtmosphereLevelByActivityIdAndLevel"),
    AtmosphereLevelById_1 = require("./AtmosphereLevelById"),
    AudioById_1 = require("./AudioById"),
    AutoPilotCirclesById_1 = require("./AutoPilotCirclesById"),
    AutoRoleByAll_1 = require("./AutoRoleByAll"),
    AutoRoleById_1 = require("./AutoRoleById"),
    AvgTalkerConfigById_1 = require("./AvgTalkerConfigById"),
    AvignonStageAll_1 = require("./AvignonStageAll"),
    AvignonStageById_1 = require("./AvignonStageById"),
    AvignonTaskByStageId_1 = require("./AvignonTaskByStageId"),
    AvignonTaskByTaskId_1 = require("./AvignonTaskByTaskId"),
    AvoidBlockLevelByInstId_1 = require("./AvoidBlockLevelByInstId"),
    AvoidBlockRewardByRewardGroupId_1 = require("./AvoidBlockRewardByRewardGroupId"),
    AvoidBlockRewardByRewardId_1 = require("./AvoidBlockRewardByRewardId"),
    AxisMappingAll_1 = require("./AxisMappingAll"),
    AxisMappingByAxisName_1 = require("./AxisMappingByAxisName"),
    AxisMappingByAxisType_1 = require("./AxisMappingByAxisType"),
    AxisRevertAll_1 = require("./AxisRevertAll"),
    AxisRevertByRevertType_1 = require("./AxisRevertByRevertType"),
    BabelTowerActivityByActivityId_1 = require("./BabelTowerActivityByActivityId"),
    BabelTowerBuffAll_1 = require("./BabelTowerBuffAll"),
    BabelTowerBuffById_1 = require("./BabelTowerBuffById"),
    BabelTowerDailyTaskAll_1 = require("./BabelTowerDailyTaskAll"),
    BabelTowerDailyTaskByTaskId_1 = require("./BabelTowerDailyTaskByTaskId"),
    BabelTowerDeTermAll_1 = require("./BabelTowerDeTermAll"),
    BabelTowerDeTermByGroupId_1 = require("./BabelTowerDeTermByGroupId"),
    BabelTowerDeTermById_1 = require("./BabelTowerDeTermById"),
    BabelTowerDeTermMutexById_1 = require("./BabelTowerDeTermMutexById"),
    BabelTowerDifficultyAll_1 = require("./BabelTowerDifficultyAll"),
    BabelTowerDifficultyByActivityId_1 = require("./BabelTowerDifficultyByActivityId"),
    BabelTowerDifficultyByActivityIdAndDifficultyId_1 = require("./BabelTowerDifficultyByActivityIdAndDifficultyId"),
    BabelTowerDifficultyById_1 = require("./BabelTowerDifficultyById"),
    BabelTowerLevelAll_1 = require("./BabelTowerLevelAll"),
    BabelTowerLevelById_1 = require("./BabelTowerLevelById"),
    BabelTowerQuickAll_1 = require("./BabelTowerQuickAll"),
    BabelTowerQuickById_1 = require("./BabelTowerQuickById"),
    BabelTowerQuickByInstId_1 = require("./BabelTowerQuickByInstId"),
    BabelTowerTaskAll_1 = require("./BabelTowerTaskAll"),
    BabelTowerTaskByTaskId_1 = require("./BabelTowerTaskByTaskId"),
    BackgroundCardAll_1 = require("./BackgroundCardAll"),
    BackgroundCardById_1 = require("./BackgroundCardById"),
    BanInfoById_1 = require("./BanInfoById"),
    BanInfoByTypeAndReason_1 = require("./BanInfoByTypeAndReason"),
    BasePropertyById_1 = require("./BasePropertyById"),
    BattleLinkCharacterAll_1 = require("./BattleLinkCharacterAll"),
    BattleLinkCharacterById_1 = require("./BattleLinkCharacterById"),
    BattlePassById_1 = require("./BattlePassById"),
    BattlePassRewardByBattlePassId_1 = require("./BattlePassRewardByBattlePassId"),
    BattlePassTaskByTaskId_1 = require("./BattlePassTaskByTaskId"),
    BattlePassUnlockPopByBattlePassTypeId_1 = require("./BattlePassUnlockPopByBattlePassTypeId"),
    BattleScoreConfById_1 = require("./BattleScoreConfById"),
    BattleScoreLevelConfByGroupId_1 = require("./BattleScoreLevelConfByGroupId"),
    BattleScoreLevelConfById_1 = require("./BattleScoreLevelConfById"),
    BeginnerGuideById_1 = require("./BeginnerGuideById"),
    BehaviorCommonButtonAll_1 = require("./BehaviorCommonButtonAll"),
    BehaviorCommonButtonById_1 = require("./BehaviorCommonButtonById"),
    BirthDayByItemId_1 = require("./BirthDayByItemId"),
    BirthDayByMsgId_1 = require("./BirthDayByMsgId"),
    BirthDayByYear_1 = require("./BirthDayByYear"),
    BirthDayTextByDateAndType_1 = require("./BirthDayTextByDateAndType"),
    BlackCoastThemeConfigByActivityId_1 = require("./BlackCoastThemeConfigByActivityId"),
    BlackCoastThemeRewardReByActivityId_1 = require("./BlackCoastThemeRewardReByActivityId"),
    BlackCoastThemeRewardReById_1 = require("./BlackCoastThemeRewardReById"),
    BlackCoastThemeStageReByActivityId_1 = require("./BlackCoastThemeStageReByActivityId"),
    BlackCoastThemeStageReById_1 = require("./BlackCoastThemeStageReById"),
    BlackCoastThemeTaskReByStageId_1 = require("./BlackCoastThemeTaskReByStageId"),
    BlackCoastThemeTaskReByTaskId_1 = require("./BlackCoastThemeTaskReByTaskId"),
    BlackSwordChallengeAll_1 = require("./BlackSwordChallengeAll"),
    BlackSwordChallengeById_1 = require("./BlackSwordChallengeById"),
    BlackSwordGameplayAll_1 = require("./BlackSwordGameplayAll"),
    BlackSwordGameplayById_1 = require("./BlackSwordGameplayById"),
    BlackSwordUIAssetAll_1 = require("./BlackSwordUIAssetAll"),
    BlackSwordUIAssetById_1 = require("./BlackSwordUIAssetById"),
    BlackboardWhiteListAll_1 = require("./BlackboardWhiteListAll"),
    BlockSwitchById_1 = require("./BlockSwitchById"),
    BlueprintConfigAll_1 = require("./BlueprintConfigAll"),
    BlueprintConfigByBlueprintType_1 = require("./BlueprintConfigByBlueprintType"),
    BookItemById_1 = require("./BookItemById"),
    BossPilingBuffById_1 = require("./BossPilingBuffById"),
    BossPilingLevelsById_1 = require("./BossPilingLevelsById"),
    BossPilingTaskById_1 = require("./BossPilingTaskById"),
    BossRushActivityAll_1 = require("./BossRushActivityAll"),
    BossRushActivityByActivityIdAndInstanceId_1 = require("./BossRushActivityByActivityIdAndInstanceId"),
    BossRushActivityById_1 = require("./BossRushActivityById"),
    BossRushBuffAll_1 = require("./BossRushBuffAll"),
    BossRushBuffById_1 = require("./BossRushBuffById"),
    BossRushBuffDescAll_1 = require("./BossRushBuffDescAll"),
    BossRushBuffDescById_1 = require("./BossRushBuffDescById"),
    BossRushMapMarkByActivityId_1 = require("./BossRushMapMarkByActivityId"),
    BossRushScoreAll_1 = require("./BossRushScoreAll"),
    BossRushScoreById_1 = require("./BossRushScoreById"),
    BossRushTaskConfigAll_1 = require("./BossRushTaskConfigAll"),
    BossRushTaskConfigByActivityId_1 = require("./BossRushTaskConfigByActivityId"),
    BossRushTaskConfigByTaskId_1 = require("./BossRushTaskConfigByTaskId"),
    BossRushTaskTabAll_1 = require("./BossRushTaskTabAll"),
    BossRushTaskTabByActivityId_1 = require("./BossRushTaskTabByActivityId"),
    BossRushTaskTabByTabId_1 = require("./BossRushTaskTabByTabId"),
    BoxStateById_1 = require("./BoxStateById"),
    BoxTypeById_1 = require("./BoxTypeById"),
    BranchLineAll_1 = require("./BranchLineAll"),
    BranchLineById_1 = require("./BranchLineById"),
    BroadcastImageById_1 = require("./BroadcastImageById"),
    BrochureByActivityIdAndType_1 = require("./BrochureByActivityIdAndType"),
    BrochureById_1 = require("./BrochureById"),
    BrokenRockConfigById_1 = require("./BrokenRockConfigById"),
    BrokenRockRingById_1 = require("./BrokenRockRingById"),
    BubbleDataByActionGuid_1 = require("./BubbleDataByActionGuid"),
    BuffById_1 = require("./BuffById"),
    BuffGetAll_1 = require("./BuffGetAll"),
    BuffEquipItemByItemId_1 = require("./BuffEquipItemByItemId"),
    BuffEquipItemByRoleId_1 = require("./BuffEquipItemByRoleId"),
    BuffGroupById_1 = require("./BuffGroupById"),
    BuffItemById_1 = require("./BuffItemById"),
    BuffItemByPublicCdGroup_1 = require("./BuffItemByPublicCdGroup"),
    BuffItemCdGroupById_1 = require("./BuffItemCdGroupById"),
    BuildingAll_1 = require("./BuildingAll"),
    BuildingById_1 = require("./BuildingById"),
    BuildingUpGradeCurveByGroupId_1 = require("./BuildingUpGradeCurveByGroupId"),
    BuildingUpGradeCurveByGroupIdAndLevel_1 = require("./BuildingUpGradeCurveByGroupIdAndLevel"),
    BulletPreloadByActorBlueprint_1 = require("./BulletPreloadByActorBlueprint"),
    BulletPreloadByActorBlueprintAndBulletId_1 = require("./BulletPreloadByActorBlueprintAndBulletId"),
    BulletPreloadByAll_1 = require("./BulletPreloadByAll"),
    BulletPreloadById_1 = require("./BulletPreloadById"),
    CalabashDevelopConditionById_1 = require("./CalabashDevelopConditionById"),
    CalabashDevelopRewardAll_1 = require("./CalabashDevelopRewardAll"),
    CalabashDevelopRewardByInteractAreaId_1 = require("./CalabashDevelopRewardByInteractAreaId"),
    CalabashDevelopRewardByMonsterId_1 = require("./CalabashDevelopRewardByMonsterId"),
    CalabashLevelAll_1 = require("./CalabashLevelAll"),
    CalabashLevelByLevel_1 = require("./CalabashLevelByLevel"),
    CalabashMeshById_1 = require("./CalabashMeshById"),
    CalabashMeshByMeshId_1 = require("./CalabashMeshByMeshId"),
    CalabashSkinAll_1 = require("./CalabashSkinAll"),
    CalabashSkinById_1 = require("./CalabashSkinById"),
    CalabashTransformById_1 = require("./CalabashTransformById"),
    CatchSignalDifficultyById_1 = require("./CatchSignalDifficultyById"),
    CatchSignalGameplayById_1 = require("./CatchSignalGameplayById"),
    CharacterAll_1 = require("./CharacterAll"),
    CharacterById_1 = require("./CharacterById"),
    CharacterAudioConfigById_1 = require("./CharacterAudioConfigById"),
    CharacterAudioConfigByIdWithDefaultId_1 = require("./CharacterAudioConfigByIdWithDefaultId"),
    CharacterDisplayStyleById_1 = require("./CharacterDisplayStyleById"),
    CharacterPreloadByAll_1 = require("./CharacterPreloadByAll"),
    CharacterPreloadById_1 = require("./CharacterPreloadById"),
    ChatById_1 = require("./ChatById"),
    ChatBgAll_1 = require("./ChatBgAll"),
    ChatBgById_1 = require("./ChatBgById"),
    ChatDialogAll_1 = require("./ChatDialogAll"),
    ChatDialogById_1 = require("./ChatDialogById"),
    ChatExpressionAll_1 = require("./ChatExpressionAll"),
    ChatExpressionByGroupId_1 = require("./ChatExpressionByGroupId"),
    ChatExpressionById_1 = require("./ChatExpressionById"),
    ChatExpressionGroupAll_1 = require("./ChatExpressionGroupAll"),
    ChatExpressionGroupById_1 = require("./ChatExpressionGroupById"),
    ChatFilterTypeAll_1 = require("./ChatFilterTypeAll"),
    ChatFilterTypeById_1 = require("./ChatFilterTypeById"),
    ChatPartnerById_1 = require("./ChatPartnerById"),
    ChatPartnerByPartnerIdAndImageId_1 = require("./ChatPartnerByPartnerIdAndImageId"),
    ChatPartnerFilterAll_1 = require("./ChatPartnerFilterAll"),
    ChatPartnerFilterById_1 = require("./ChatPartnerFilterById"),
    ChildUiCameraMappingAll_1 = require("./ChildUiCameraMappingAll"),
    ChildUiCameraMappingById_1 = require("./ChildUiCameraMappingById"),
    ChildUiCameraMappingByViewName_1 = require("./ChildUiCameraMappingByViewName"),
    ChipHandBookAll_1 = require("./ChipHandBookAll"),
    ChipHandBookById_1 = require("./ChipHandBookById"),
    ChipHandBookByType_1 = require("./ChipHandBookByType"),
    ChipTypeAll_1 = require("./ChipTypeAll"),
    ChipTypeById_1 = require("./ChipTypeById"),
    CiacconaActivityConfigById_1 = require("./CiacconaActivityConfigById"),
    CiacconaActivityRewardAll_1 = require("./CiacconaActivityRewardAll"),
    CiacconaActivityRewardById_1 = require("./CiacconaActivityRewardById"),
    CiacconaChapterSlotById_1 = require("./CiacconaChapterSlotById"),
    CiacconaGalChapterAll_1 = require("./CiacconaGalChapterAll"),
    CiacconaGalChapterById_1 = require("./CiacconaGalChapterById"),
    CiacconaGalChoiceById_1 = require("./CiacconaGalChoiceById"),
    CiacconaGalEndingAll_1 = require("./CiacconaGalEndingAll"),
    CiacconaGalEndingById_1 = require("./CiacconaGalEndingById"),
    CiacconaGalStepById_1 = require("./CiacconaGalStepById"),
    CiacconaGalSubEndingById_1 = require("./CiacconaGalSubEndingById"),
    CiacconaGalTextById_1 = require("./CiacconaGalTextById"),
    CipherGameplayById_1 = require("./CipherGameplayById"),
    CircumBaseByEntryType_1 = require("./CircumBaseByEntryType"),
    CircumEntryByEntryType_1 = require("./CircumEntryByEntryType"),
    CircumFluenceTaskById_1 = require("./CircumFluenceTaskById"),
    CircumFluenceTaskByTaskType_1 = require("./CircumFluenceTaskByTaskType"),
    CircumScoreRewardAll_1 = require("./CircumScoreRewardAll"),
    CircumScoreRewardById_1 = require("./CircumScoreRewardById"),
    ClimbById_1 = require("./ClimbById"),
    ClueContentByGroupId_1 = require("./ClueContentByGroupId"),
    ClueContentById_1 = require("./ClueContentById"),
    ClueEntranceById_1 = require("./ClueEntranceById"),
    CombinationActionAll_1 = require("./CombinationActionAll"),
    CombinationActionByActionName_1 = require("./CombinationActionByActionName"),
    CombinationActionByActionType_1 = require("./CombinationActionByActionType"),
    CombinationActionById_1 = require("./CombinationActionById"),
    CombinationAxisAll_1 = require("./CombinationAxisAll"),
    CombinationAxisByAxisName_1 = require("./CombinationAxisByAxisName"),
    CombinationAxisByAxisType_1 = require("./CombinationAxisByAxisType"),
    CombinationAxisById_1 = require("./CombinationAxisById"),
    ComboTeachingById_1 = require("./ComboTeachingById"),
    ComboTeachingConditionById_1 = require("./ComboTeachingConditionById"),
    ComicDisplayConfigById_1 = require("./ComicDisplayConfigById"),
    ComicPrefabConfigById_1 = require("./ComicPrefabConfigById"),
    CommonRewardViewDisplayById_1 = require("./CommonRewardViewDisplayById"),
    CommonSkillPreloadAll_1 = require("./CommonSkillPreloadAll"),
    CommonSkillPreloadById_1 = require("./CommonSkillPreloadById"),
    CommonTouchUiEditByEditGroup_1 = require("./CommonTouchUiEditByEditGroup"),
    CommonTouchUiEditById_1 = require("./CommonTouchUiEditById"),
    CommonTouchUiEditByPanelResId_1 = require("./CommonTouchUiEditByPanelResId"),
    CommonTouchUiEditGroupById_1 = require("./CommonTouchUiEditGroupById"),
    CommunicateById_1 = require("./CommunicateById"),
    CommunityAll_1 = require("./CommunityAll"),
    CommunityById_1 = require("./CommunityById"),
    CompositeRewardDisplayAll_1 = require("./CompositeRewardDisplayAll"),
    CompositeRewardDisplayById_1 = require("./CompositeRewardDisplayById"),
    CompositeRewardDisplayByIsDragonPool_1 = require("./CompositeRewardDisplayByIsDragonPool"),
    ConditionById_1 = require("./ConditionById"),
    ConditionGroupById_1 = require("./ConditionGroupById"),
    ConfirmBoxById_1 = require("./ConfirmBoxById"),
    ConnectBlockWhiteAll_1 = require("./ConnectBlockWhiteAll"),
    ConsumptiveActivityAll_1 = require("./ConsumptiveActivityAll"),
    ConsumptiveActivityById_1 = require("./ConsumptiveActivityById"),
    ConsumptiveTaskById_1 = require("./ConsumptiveTaskById"),
    ConsumptiveTaskTabById_1 = require("./ConsumptiveTaskTabById"),
    CookFixToolById_1 = require("./CookFixToolById"),
    CookFormulaAll_1 = require("./CookFormulaAll"),
    CookFormulaByFormulaItemId_1 = require("./CookFormulaByFormulaItemId"),
    CookFormulaById_1 = require("./CookFormulaById"),
    CookLevelAll_1 = require("./CookLevelAll"),
    CookLevelById_1 = require("./CookLevelById"),
    CookProcessMsgById_1 = require("./CookProcessMsgById"),
    CookProcessedAll_1 = require("./CookProcessedAll"),
    CookProcessedById_1 = require("./CookProcessedById"),
    CoopRoleByRoleId_1 = require("./CoopRoleByRoleId"),
    CoopRoleLevelAllLevelData_1 = require("./CoopRoleLevelAllLevelData"),
    CoopRoleLevelByID_1 = require("./CoopRoleLevelByID"),
    CoopSpRewardById_1 = require("./CoopSpRewardById"),
    CoopSpRewardListByActivityId_1 = require("./CoopSpRewardListByActivityId"),
    CoopTaskConfigByID_1 = require("./CoopTaskConfigByID"),
    CorniceChallengeById_1 = require("./CorniceChallengeById"),
    CorniceChallengeByMarkId_1 = require("./CorniceChallengeByMarkId"),
    CorniceQuestById_1 = require("./CorniceQuestById"),
    CountryAll_1 = require("./CountryAll"),
    CountryById_1 = require("./CountryById"),
    CouponById_1 = require("./CouponById"),
    CustomMarkAll_1 = require("./CustomMarkAll"),
    CustomMarkByMarkId_1 = require("./CustomMarkByMarkId"),
    CustomSequenceById_1 = require("./CustomSequenceById"),
    CustomSequenceLang_1 = require("./CustomSequenceLang"),
    CustomerServiceAll_1 = require("./CustomerServiceAll"),
    CustomerServiceById_1 = require("./CustomerServiceById"),
    CustomizedThumbnailById_1 = require("./CustomizedThumbnailById"),
    DaemonHackConfigCsvById_1 = require("./DaemonHackConfigCsvById"),
    DailyAdventureActivityByActivityId_1 = require("./DailyAdventureActivityByActivityId"),
    DailyAdventurePointById_1 = require("./DailyAdventurePointById"),
    DailyAdventureTaskByTaskId_1 = require("./DailyAdventureTaskByTaskId"),
    DailyTaskById_1 = require("./DailyTaskById"),
    DailyTaskGroupById_1 = require("./DailyTaskGroupById"),
    DamageByAll_1 = require("./DamageByAll"),
    DamageById_1 = require("./DamageById"),
    DamagePayloadById_1 = require("./DamagePayloadById"),
    DamageTextAll_1 = require("./DamageTextAll"),
    DamageTextAreaAll_1 = require("./DamageTextAreaAll"),
    DamageTextAreaById_1 = require("./DamageTextAreaById"),
    DangoById_1 = require("./DangoById"),
    DangoByType_1 = require("./DangoByType"),
    DangoBroadcastById_1 = require("./DangoBroadcastById"),
    DangoMonopolyByActivityId_1 = require("./DangoMonopolyByActivityId"),
    DangoMonopolyBoardByGroup_1 = require("./DangoMonopolyBoardByGroup"),
    DangoMonopolyBoardById_1 = require("./DangoMonopolyBoardById"),
    DangoMonopolyGridByGroup_1 = require("./DangoMonopolyGridByGroup"),
    DangoMonopolyGridById_1 = require("./DangoMonopolyGridById"),
    DangoMonopolyMapPointByActivityId_1 = require("./DangoMonopolyMapPointByActivityId"),
    DangoMonopolyPropertyById_1 = require("./DangoMonopolyPropertyById"),
    DangoMonopolyPropertyTypeByType_1 = require("./DangoMonopolyPropertyTypeByType"),
    DangoMonopolyTaskByGroup_1 = require("./DangoMonopolyTaskByGroup"),
    DangoMonopolyTaskById_1 = require("./DangoMonopolyTaskById"),
    DangoSkillById_1 = require("./DangoSkillById"),
    DangoSkillEffectById_1 = require("./DangoSkillEffectById"),
    DarkCoastDeliveryAll_1 = require("./DarkCoastDeliveryAll"),
    DarkCoastDeliveryById_1 = require("./DarkCoastDeliveryById"),
    DataLayerConfigById_1 = require("./DataLayerConfigById"),
    DaySelectPresetAll_1 = require("./DaySelectPresetAll"),
    DaySelectPresetById_1 = require("./DaySelectPresetById"),
    DebugCommandConfigById_1 = require("./DebugCommandConfigById"),
    DebugEntranceConfigAll_1 = require("./DebugEntranceConfigAll"),
    DebugEntranceConfigById_1 = require("./DebugEntranceConfigById"),
    DebugEntranceTypeConfigAll_1 = require("./DebugEntranceTypeConfigAll"),
    DebugEntranceTypeConfigById_1 = require("./DebugEntranceTypeConfigById"),
    DetectionDropDownTypeById_1 = require("./DetectionDropDownTypeById"),
    DetectionTabTypeById_1 = require("./DetectionTabTypeById"),
    DetectionTextById_1 = require("./DetectionTextById"),
    DetectionTitlePanelById_1 = require("./DetectionTitlePanelById"),
    DeviceInfoAll_1 = require("./DeviceInfoAll"),
    DevicePlatformById_1 = require("./DevicePlatformById"),
    DevicePlatformByPidAndVid_1 = require("./DevicePlatformByPidAndVid"),
    DeviceRenderFeatureByDeviceId_1 = require("./DeviceRenderFeatureByDeviceId"),
    DiceById_1 = require("./DiceById"),
    DigitalScreenById_1 = require("./DigitalScreenById"),
    DigitalScreenTextById_1 = require("./DigitalScreenTextById"),
    DirectTrainActivityAll_1 = require("./DirectTrainActivityAll"),
    DirectTrainActivityById_1 = require("./DirectTrainActivityById"),
    DirectTrainHighlightAll_1 = require("./DirectTrainHighlightAll"),
    DirectTrainHighlightById_1 = require("./DirectTrainHighlightById"),
    DirectTrainMainAll_1 = require("./DirectTrainMainAll"),
    DirectTrainMainByActivityId_1 = require("./DirectTrainMainByActivityId"),
    DollGrabItemComboCsvAll_1 = require("./DollGrabItemComboCsvAll"),
    DollGrabItemComboCsvById_1 = require("./DollGrabItemComboCsvById"),
    DollGrabItemsCsvById_1 = require("./DollGrabItemsCsvById"),
    DollGrabMachineHelpInfoAll_1 = require("./DollGrabMachineHelpInfoAll"),
    DoubleRewardActivityById_1 = require("./DoubleRewardActivityById"),
    DownLoadSubPackageAll_1 = require("./DownLoadSubPackageAll"),
    DownLoadSubPackageById_1 = require("./DownLoadSubPackageById"),
    DownLoadSubPackageByVersion_1 = require("./DownLoadSubPackageByVersion"),
    DownLoadTabAll_1 = require("./DownLoadTabAll"),
    DownLoadTabById_1 = require("./DownLoadTabById"),
    DownLoadVersionByType_1 = require("./DownLoadVersionByType"),
    DownLoadVersionByVersion_1 = require("./DownLoadVersionByVersion"),
    DragonPoolAll_1 = require("./DragonPoolAll"),
    DragonPoolByCoreId_1 = require("./DragonPoolByCoreId"),
    DragonPoolById_1 = require("./DragonPoolById"),
    DreamLinkRoleDungeonById_1 = require("./DreamLinkRoleDungeonById"),
    DreamLinkWorldRunById_1 = require("./DreamLinkWorldRunById"),
    DreamLinkWorldRunByMarkId_1 = require("./DreamLinkWorldRunByMarkId"),
    DrinksBatchingAll_1 = require("./DrinksBatchingAll"),
    DrinksBatchingById_1 = require("./DrinksBatchingById"),
    DrinksDialogById_1 = require("./DrinksDialogById"),
    DrinksDrinkBaseAll_1 = require("./DrinksDrinkBaseAll"),
    DrinksDrinkBaseById_1 = require("./DrinksDrinkBaseById"),
    DrinksDrinkMixAll_1 = require("./DrinksDrinkMixAll"),
    DrinksDrinkMixById_1 = require("./DrinksDrinkMixById"),
    DrinksFlavorRangeByGroupId_1 = require("./DrinksFlavorRangeByGroupId"),
    DrinksFlavorRangeById_1 = require("./DrinksFlavorRangeById"),
    DrinksFlavorTypeById_1 = require("./DrinksFlavorTypeById"),
    DrinksOrnamentAll_1 = require("./DrinksOrnamentAll"),
    DrinksOrnamentById_1 = require("./DrinksOrnamentById"),
    DrinksParamById_1 = require("./DrinksParamById"),
    DrinksRequireListById_1 = require("./DrinksRequireListById"),
    DrinksRequireListByRoleId_1 = require("./DrinksRequireListByRoleId"),
    DrinksRoleInviteAll_1 = require("./DrinksRoleInviteAll"),
    DrinksRoleInviteById_1 = require("./DrinksRoleInviteById"),
    DrinksRoleLikeDrinkById_1 = require("./DrinksRoleLikeDrinkById"),
    DrinksStepConfigById_1 = require("./DrinksStepConfigById"),
    DropCatchDropItemAll_1 = require("./DropCatchDropItemAll"),
    DropCatchDropItemById_1 = require("./DropCatchDropItemById"),
    DropCatchDropPoolById_1 = require("./DropCatchDropPoolById"),
    DropCatchGameplayByActivityId_1 = require("./DropCatchGameplayByActivityId"),
    DropCatchGameplayById_1 = require("./DropCatchGameplayById"),
    DropCatchRewardById_1 = require("./DropCatchRewardById"),
    DropCatchRoleAll_1 = require("./DropCatchRoleAll"),
    DropCatchRoleById_1 = require("./DropCatchRoleById"),
    DropCatchRoleBookAll_1 = require("./DropCatchRoleBookAll"),
    DropCatchRoleBookById_1 = require("./DropCatchRoleBookById"),
    DropPackageById_1 = require("./DropPackageById"),
    DropShowPlanById_1 = require("./DropShowPlanById"),
    DungeonDetectionAll_1 = require("./DungeonDetectionAll"),
    DungeonDetectionByDungeonId_1 = require("./DungeonDetectionByDungeonId"),
    DungeonDetectionById_1 = require("./DungeonDetectionById"),
    DungeonPackInfoAll_1 = require("./DungeonPackInfoAll"),
    DungeonPackInfoByDungeonId_1 = require("./DungeonPackInfoByDungeonId"),
    DynamicMapMarkAll_1 = require("./DynamicMapMarkAll"),
    DynamicMapMarkByMapId_1 = require("./DynamicMapMarkByMapId"),
    DynamicMapMarkByMarkId_1 = require("./DynamicMapMarkByMarkId"),
    EdgeRunnerById_1 = require("./EdgeRunnerById"),
    EdgeRunnerLordGymByActivityId_1 = require("./EdgeRunnerLordGymByActivityId"),
    EdgeRunnerLordGymById_1 = require("./EdgeRunnerLordGymById"),
    EdgeRunnerRewardAll_1 = require("./EdgeRunnerRewardAll"),
    EdgeRunnerRewardById_1 = require("./EdgeRunnerRewardById"),
    EdgeRunnerScoreRewardById_1 = require("./EdgeRunnerScoreRewardById"),
    EdgeRunnerTagAll_1 = require("./EdgeRunnerTagAll"),
    EdgeRunnerTagById_1 = require("./EdgeRunnerTagById"),
    EdgeRunnerTrialByActivityId_1 = require("./EdgeRunnerTrialByActivityId"),
    EdgeRunnerTrialByCyberPunkActivityId_1 = require("./EdgeRunnerTrialByCyberPunkActivityId"),
    EdgeRunnerTrialById_1 = require("./EdgeRunnerTrialById"),
    EdgeRunnerUnlockAll_1 = require("./EdgeRunnerUnlockAll"),
    EdgeRunnerUnlockById_1 = require("./EdgeRunnerUnlockById"),
    EffectConfigById_1 = require("./EffectConfigById"),
    EffectCsvConfigById_1 = require("./EffectCsvConfigById"),
    EffectSaveByEffectId_1 = require("./EffectSaveByEffectId"),
    EffectSaveByEffectPath_1 = require("./EffectSaveByEffectPath"),
    EffectSpecDataById_1 = require("./EffectSpecDataById"),
    EffectSpecDataGetAll_1 = require("./EffectSpecDataGetAll"),
    ElementIconTagById_1 = require("./ElementIconTagById"),
    ElementInfoAll_1 = require("./ElementInfoAll"),
    ElementInfoById_1 = require("./ElementInfoById"),
    ElementInfoById2_1 = require("./ElementInfoById2"),
    ElementLevelByLevel_1 = require("./ElementLevelByLevel"),
    ElementReactionMatrixAll_1 = require("./ElementReactionMatrixAll"),
    ElementalReactionAll_1 = require("./ElementalReactionAll"),
    ElementalReactionByReactionId_1 = require("./ElementalReactionByReactionId"),
    EmotionBubbleAnimalConfigAll_1 = require("./EmotionBubbleAnimalConfigAll"),
    EmotionBubbleAnimalConfigByBp_1 = require("./EmotionBubbleAnimalConfigByBp"),
    EmotionBubbleConfigAll_1 = require("./EmotionBubbleConfigAll"),
    EmotionBubbleConfigByName_1 = require("./EmotionBubbleConfigByName"),
    EmotionBubbleMonsterConfigAll_1 = require("./EmotionBubbleMonsterConfigAll"),
    EmotionBubbleMonsterConfigByBp_1 = require("./EmotionBubbleMonsterConfigByBp"),
    EncircleChallengeById_1 = require("./EncircleChallengeById"),
    EncircleChallengeGroupByActivityId_1 = require("./EncircleChallengeGroupByActivityId"),
    EncircleChallengeGroupByDay_1 = require("./EncircleChallengeGroupByDay"),
    EncircleChallengeGroupById_1 = require("./EncircleChallengeGroupById"),
    EncircleMapByMapId_1 = require("./EncircleMapByMapId"),
    EncircleMapItemById_1 = require("./EncircleMapItemById"),
    EnrichmentAreaConfigByEnrichmentId_1 = require("./EnrichmentAreaConfigByEnrichmentId"),
    EnrichmentAreaConfigByItemId_1 = require("./EnrichmentAreaConfigByItemId"),
    EntityAudioConfigById_1 = require("./EntityAudioConfigById"),
    EntityAudioConfigByIdWithZero_1 = require("./EntityAudioConfigByIdWithZero"),
    EntityGravityConfigAll_1 = require("./EntityGravityConfigAll"),
    EntityGravityConfigByMapIdAndEntityId_1 = require("./EntityGravityConfigByMapIdAndEntityId"),
    EntityOwnerDataByGuid_1 = require("./EntityOwnerDataByGuid"),
    EntityOwnerDataById_1 = require("./EntityOwnerDataById"),
    EntitySelfEventConfigById_1 = require("./EntitySelfEventConfigById"),
    EntitySelfEventConfigByKey_1 = require("./EntitySelfEventConfigByKey"),
    EntitySkillPreloadByActorBlueprint_1 = require("./EntitySkillPreloadByActorBlueprint"),
    EntitySkillPreloadByActorBlueprintAndSkillId_1 = require("./EntitySkillPreloadByActorBlueprintAndSkillId"),
    EntitySkillPreloadByAll_1 = require("./EntitySkillPreloadByAll"),
    EntitySkillPreloadById_1 = require("./EntitySkillPreloadById"),
    EntityVoxelInfoByMapIdAndEntityId_1 = require("./EntityVoxelInfoByMapIdAndEntityId"),
    EntranceIconTagById_1 = require("./EntranceIconTagById"),
    EntrustFinishDialogByEntrustIdAndLevel_1 = require("./EntrustFinishDialogByEntrustIdAndLevel"),
    EntrustRoleAll_1 = require("./EntrustRoleAll"),
    EntrustRoleById_1 = require("./EntrustRoleById"),
    EntrustTypeById_1 = require("./EntrustTypeById"),
    ErrorCodeById_1 = require("./ErrorCodeById"),
    EvaluateById_1 = require("./EvaluateById"),
    ExchangeRewardById_1 = require("./ExchangeRewardById"),
    ExchangeSharedById_1 = require("./ExchangeSharedById"),
    ExecutionConfById_1 = require("./ExecutionConfById"),
    ExhibitPhantomByBodyType_1 = require("./ExhibitPhantomByBodyType"),
    ExhibitPhantomById_1 = require("./ExhibitPhantomById"),
    ExhibitWeaponTransformById_1 = require("./ExhibitWeaponTransformById"),
    ExploreActivityById_1 = require("./ExploreActivityById"),
    ExploreActivityTaskByActivityId_1 = require("./ExploreActivityTaskByActivityId"),
    ExploreActivityTaskByTaskId_1 = require("./ExploreActivityTaskByTaskId"),
    ExploreProgressAll_1 = require("./ExploreProgressAll"),
    ExploreProgressByArea_1 = require("./ExploreProgressByArea"),
    ExploreProgressById_1 = require("./ExploreProgressById"),
    ExploreProgressRewardAll_1 = require("./ExploreProgressRewardAll"),
    ExploreProgressRewardByArea_1 = require("./ExploreProgressRewardByArea"),
    ExploreRewardByCountry_1 = require("./ExploreRewardByCountry"),
    ExploreRewardById_1 = require("./ExploreRewardById"),
    ExploreRewardDisplayById_1 = require("./ExploreRewardDisplayById"),
    ExploreRouletteAll_1 = require("./ExploreRouletteAll"),
    ExploreRouletteReplaceAll_1 = require("./ExploreRouletteReplaceAll"),
    ExploreRouletteReplaceById_1 = require("./ExploreRouletteReplaceById"),
    ExploreRouletteTypeAll_1 = require("./ExploreRouletteTypeAll"),
    ExploreRouletteTypeById_1 = require("./ExploreRouletteTypeById"),
    ExploreScoreAll_1 = require("./ExploreScoreAll"),
    ExploreScoreByArea_1 = require("./ExploreScoreByArea"),
    ExploreSkillInteractById_1 = require("./ExploreSkillInteractById"),
    ExploreToolsAll_1 = require("./ExploreToolsAll"),
    ExploreToolsByPhantomSkillId_1 = require("./ExploreToolsByPhantomSkillId"),
    ExploreTypeByType_1 = require("./ExploreTypeByType"),
    ExternalSourceSettingById_1 = require("./ExternalSourceSettingById"),
    FaceExpressionDataById_1 = require("./FaceExpressionDataById"),
    FarmGoldActivityAll_1 = require("./FarmGoldActivityAll"),
    FarmGoldActivityByActivityIdAndInstanceId_1 = require("./FarmGoldActivityByActivityIdAndInstanceId"),
    FarmGoldActivityById_1 = require("./FarmGoldActivityById"),
    FarmGoldDifficultyAll_1 = require("./FarmGoldDifficultyAll"),
    FarmGoldDifficultyById_1 = require("./FarmGoldDifficultyById"),
    FarmGoldMapMarkByActivityId_1 = require("./FarmGoldMapMarkByActivityId"),
    FarmGoldScoreAll_1 = require("./FarmGoldScoreAll"),
    FarmGoldScoreByActivityId_1 = require("./FarmGoldScoreByActivityId"),
    FarmGoldScoreById_1 = require("./FarmGoldScoreById"),
    FavorGoodsByRoleId_1 = require("./FavorGoodsByRoleId"),
    FavorLevelByLevel_1 = require("./FavorLevelByLevel"),
    FavorRoleInfoByRoleId_1 = require("./FavorRoleInfoByRoleId"),
    FavorStoryByRoleId_1 = require("./FavorStoryByRoleId"),
    FavorTabCameraById_1 = require("./FavorTabCameraById"),
    FavorWordByRoleIdAndType_1 = require("./FavorWordByRoleIdAndType"),
    FeedingAnimalById_1 = require("./FeedingAnimalById"),
    FeiXuePreheatById_1 = require("./FeiXuePreheatById"),
    FightFormationById_1 = require("./FightFormationById"),
    FightPhotoFrameStyleAll_1 = require("./FightPhotoFrameStyleAll"),
    FightPhotoFrameStyleById_1 = require("./FightPhotoFrameStyleById"),
    FightPhotoOptionAll_1 = require("./FightPhotoOptionAll"),
    FightPhotoOptionById_1 = require("./FightPhotoOptionById"),
    FightPhotoSetupAll_1 = require("./FightPhotoSetupAll"),
    FightPhotoSetupById_1 = require("./FightPhotoSetupById"),
    FightPhotoTabAll_1 = require("./FightPhotoTabAll"),
    FightPhotoTabById_1 = require("./FightPhotoTabById"),
    FilterById_1 = require("./FilterById"),
    FilterRuleById_1 = require("./FilterRuleById"),
    FilterSeniorSettingAll_1 = require("./FilterSeniorSettingAll"),
    FilterSeniorSettingById_1 = require("./FilterSeniorSettingById"),
    FilterSettingAll_1 = require("./FilterSettingAll"),
    FilterSettingById_1 = require("./FilterSettingById"),
    FilterSortConfigById_1 = require("./FilterSortConfigById"),
    FilterSortGroupById_1 = require("./FilterSortGroupById"),
    FindSunSpiritById_1 = require("./FindSunSpiritById"),
    FishingActivityByActivityId_1 = require("./FishingActivityByActivityId"),
    FishingActivityGroupAll_1 = require("./FishingActivityGroupAll"),
    FishingActivityGroupById_1 = require("./FishingActivityGroupById"),
    FishingActivityLimitTaskByTaskId_1 = require("./FishingActivityLimitTaskByTaskId"),
    FishingActivityMilestoneAll_1 = require("./FishingActivityMilestoneAll"),
    FishingActivityMilestoneById_1 = require("./FishingActivityMilestoneById"),
    FishingDeliveryById_1 = require("./FishingDeliveryById"),
    FishingEntrustById_1 = require("./FishingEntrustById"),
    FishingEntrustPoolAll_1 = require("./FishingEntrustPoolAll"),
    FishingEntrustPoolById_1 = require("./FishingEntrustPoolById"),
    FishingEntrustTypeById_1 = require("./FishingEntrustTypeById"),
    FishingGridItemShapeById_1 = require("./FishingGridItemShapeById"),
    FishingIllustratedRewardById_1 = require("./FishingIllustratedRewardById"),
    FishingItemAll_1 = require("./FishingItemAll"),
    FishingItemById_1 = require("./FishingItemById"),
    FishingManualRefreshByEntrustPoolTypeAndStar_1 = require("./FishingManualRefreshByEntrustPoolTypeAndStar"),
    FishingManualRefreshById_1 = require("./FishingManualRefreshById"),
    FishingNoticeById_1 = require("./FishingNoticeById"),
    FishingNpcPerformById_1 = require("./FishingNpcPerformById"),
    FishingPointByEntityConfigId_1 = require("./FishingPointByEntityConfigId"),
    FishingPointById_1 = require("./FishingPointById"),
    FishingPointByShowItem_1 = require("./FishingPointByShowItem"),
    FishingPortById_1 = require("./FishingPortById"),
    FishingPositionById_1 = require("./FishingPositionById"),
    FishingQteConfigById_1 = require("./FishingQteConfigById"),
    FishingQualityById_1 = require("./FishingQualityById"),
    FishingReputationAll_1 = require("./FishingReputationAll"),
    FishingReputationByLevel_1 = require("./FishingReputationByLevel"),
    FishingShipSkinAll_1 = require("./FishingShipSkinAll"),
    FishingShipSkinById_1 = require("./FishingShipSkinById"),
    FishingTagById_1 = require("./FishingTagById"),
    FishingTechAll_1 = require("./FishingTechAll"),
    FishingTechById_1 = require("./FishingTechById"),
    FishingTechEffectById_1 = require("./FishingTechEffectById"),
    FishingTechEffectByType_1 = require("./FishingTechEffectByType"),
    FlagAreaByAreaId_1 = require("./FlagAreaByAreaId"),
    FlagAreaByEntity_1 = require("./FlagAreaByEntity"),
    FlagAreaById_1 = require("./FlagAreaById"),
    FlagChallengeActivityByActivityId_1 = require("./FlagChallengeActivityByActivityId"),
    FlagChallengeAreaAll_1 = require("./FlagChallengeAreaAll"),
    FlagChallengeAreaById_1 = require("./FlagChallengeAreaById"),
    FlagChallengeAreaByLevelId_1 = require("./FlagChallengeAreaByLevelId"),
    FlagChallengeLevelById_1 = require("./FlagChallengeLevelById"),
    FlagChallengeLevelDiffShowAll_1 = require("./FlagChallengeLevelDiffShowAll"),
    FlagChallengeMonLevelById_1 = require("./FlagChallengeMonLevelById"),
    FlagChallengeRoleBuffByActivityId_1 = require("./FlagChallengeRoleBuffByActivityId"),
    FlagChallengeRoleBuffById_1 = require("./FlagChallengeRoleBuffById"),
    FlagChallengeRoleGrowthByActivityId_1 = require("./FlagChallengeRoleGrowthByActivityId"),
    FlagChallengeRoleGrowthByActivityIdAndLevel_1 = require("./FlagChallengeRoleGrowthByActivityIdAndLevel"),
    FlagChallengeRoleGrowthById_1 = require("./FlagChallengeRoleGrowthById"),
    FlagChallengeRoleLevelByActivityId_1 = require("./FlagChallengeRoleLevelByActivityId"),
    FlagChallengeRoleLevelByActivityIdAndLevel_1 = require("./FlagChallengeRoleLevelByActivityIdAndLevel"),
    FlagChallengeRoleLevelById_1 = require("./FlagChallengeRoleLevelById"),
    FlagChallengeTaskById_1 = require("./FlagChallengeTaskById"),
    FlagStrongholdById_1 = require("./FlagStrongholdById"),
    FloroRanchActionById_1 = require("./FloroRanchActionById"),
    FloroRanchActivityById_1 = require("./FloroRanchActivityById"),
    FloroRanchAudioAll_1 = require("./FloroRanchAudioAll"),
    FloroRanchAudioByCharacterType_1 = require("./FloroRanchAudioByCharacterType"),
    FloroRanchAudioById_1 = require("./FloroRanchAudioById"),
    FloroRanchBuffAll_1 = require("./FloroRanchBuffAll"),
    FloroRanchBuffById_1 = require("./FloroRanchBuffById"),
    FloroRanchCardAll_1 = require("./FloroRanchCardAll"),
    FloroRanchCardById_1 = require("./FloroRanchCardById"),
    FloroRanchCardGroupAll_1 = require("./FloroRanchCardGroupAll"),
    FloroRanchCardGroupById_1 = require("./FloroRanchCardGroupById"),
    FloroRanchCurrencyAll_1 = require("./FloroRanchCurrencyAll"),
    FloroRanchCurrencyById_1 = require("./FloroRanchCurrencyById"),
    FloroRanchEventAll_1 = require("./FloroRanchEventAll"),
    FloroRanchEventById_1 = require("./FloroRanchEventById"),
    FloroRanchEventGroupById_1 = require("./FloroRanchEventGroupById"),
    FloroRanchFilterTypeAll_1 = require("./FloroRanchFilterTypeAll"),
    FloroRanchFilterTypeById_1 = require("./FloroRanchFilterTypeById"),
    FloroRanchInsByActivityId_1 = require("./FloroRanchInsByActivityId"),
    FloroRanchInsById_1 = require("./FloroRanchInsById"),
    FloroRanchRaceAll_1 = require("./FloroRanchRaceAll"),
    FloroRanchRaceById_1 = require("./FloroRanchRaceById"),
    FloroRanchRarityAll_1 = require("./FloroRanchRarityAll"),
    FloroRanchRarityById_1 = require("./FloroRanchRarityById"),
    FloroRanchRewardByActivityId_1 = require("./FloroRanchRewardByActivityId"),
    FloroRanchRewardById_1 = require("./FloroRanchRewardById"),
    FloroRanchSkillAll_1 = require("./FloroRanchSkillAll"),
    FloroRanchSkillById_1 = require("./FloroRanchSkillById"),
    FloroRanchSubInsById_1 = require("./FloroRanchSubInsById"),
    FloroRanchTagAll_1 = require("./FloroRanchTagAll"),
    FloroRanchTagById_1 = require("./FloroRanchTagById"),
    FloroRanchTaskByActivityId_1 = require("./FloroRanchTaskByActivityId"),
    FloroRanchTaskById_1 = require("./FloroRanchTaskById"),
    FloroRanchTaskTabAll_1 = require("./FloroRanchTaskTabAll"),
    FloroRanchTaskTabById_1 = require("./FloroRanchTaskTabById"),
    FloroRanchTechByActivityId_1 = require("./FloroRanchTechByActivityId"),
    FloroRanchTechById_1 = require("./FloroRanchTechById"),
    FloroRanchTerrainAll_1 = require("./FloroRanchTerrainAll"),
    FloroRanchTerrainById_1 = require("./FloroRanchTerrainById"),
    FloroRanchToyAll_1 = require("./FloroRanchToyAll"),
    FloroRanchToyById_1 = require("./FloroRanchToyById"),
    FloroRanchWeeklyChoiceAll_1 = require("./FloroRanchWeeklyChoiceAll"),
    FloroRanchWeeklyChoiceById_1 = require("./FloroRanchWeeklyChoiceById"),
    FloroRanchWeeklyEventAll_1 = require("./FloroRanchWeeklyEventAll"),
    FloroRanchWeeklyEventById_1 = require("./FloroRanchWeeklyEventById"),
    FlowById_1 = require("./FlowById"),
    FlowStateByStateKey_1 = require("./FlowStateByStateKey"),
    FlowTemplateDataById_1 = require("./FlowTemplateDataById"),
    FlowTextByIdAndFlowListId_1 = require("./FlowTextByIdAndFlowListId"),
    FlowTextLang_1 = require("./FlowTextLang"),
    FlySkinConfigById_1 = require("./FlySkinConfigById"),
    FlySkinConfigByType_1 = require("./FlySkinConfigByType"),
    FogBlockAll_1 = require("./FogBlockAll"),
    FogBlockByBlock_1 = require("./FogBlockByBlock"),
    FogBlockByBlockAndMapId_1 = require("./FogBlockByBlockAndMapId"),
    FogTextureConfigAll_1 = require("./FogTextureConfigAll"),
    FogTextureConfigByBlock_1 = require("./FogTextureConfigByBlock"),
    FogTextureConfigByBlockAndMapId_1 = require("./FogTextureConfigByBlockAndMapId"),
    FogTextureConfigByBlockAndMapIdAndGravity_1 = require("./FogTextureConfigByBlockAndMapIdAndGravity"),
    FogTextureConfigByMapId_1 = require("./FogTextureConfigByMapId"),
    FoleySynthBoneConfigById_1 = require("./FoleySynthBoneConfigById"),
    FoleySynthConfigById_1 = require("./FoleySynthConfigById"),
    FoleySynthConfigByIdWithDefaultId_1 = require("./FoleySynthConfigByIdWithDefaultId"),
    ForgeFormulaAll_1 = require("./ForgeFormulaAll"),
    ForgeFormulaByFormulaItemId_1 = require("./ForgeFormulaByFormulaItemId"),
    ForgeFormulaById_1 = require("./ForgeFormulaById"),
    ForgeFormulaByTypeId_1 = require("./ForgeFormulaByTypeId"),
    FormationPropertyAll_1 = require("./FormationPropertyAll"),
    FormationPropertyById_1 = require("./FormationPropertyById"),
    FriendFilterAll_1 = require("./FriendFilterAll"),
    FunPlayActivityChallengeById_1 = require("./FunPlayActivityChallengeById"),
    FunPlaySharpCommentById_1 = require("./FunPlaySharpCommentById"),
    FuncMenuReplaceAll_1 = require("./FuncMenuReplaceAll"),
    FuncMenuReplaceId_1 = require("./FuncMenuReplaceId"),
    FuncMenuReplaceInstSubType_1 = require("./FuncMenuReplaceInstSubType"),
    FuncMenuWheelAll_1 = require("./FuncMenuWheelAll"),
    FuncMenuWheelByFuncId_1 = require("./FuncMenuWheelByFuncId"),
    FunctionConditionByFunctionId_1 = require("./FunctionConditionByFunctionId"),
    FunctionMenuAll_1 = require("./FunctionMenuAll"),
    FunctionMenuByFunctionId_1 = require("./FunctionMenuByFunctionId"),
    FunctionOpenViewLimitAll_1 = require("./FunctionOpenViewLimitAll"),
    FurnitureAll_1 = require("./FurnitureAll"),
    FurnitureByActivityId_1 = require("./FurnitureByActivityId"),
    FurnitureById_1 = require("./FurnitureById"),
    FurnitureBySourceTypeAndGetWayId_1 = require("./FurnitureBySourceTypeAndGetWayId"),
    FurnitureByTagId_1 = require("./FurnitureByTagId"),
    FurnitureDiyTagAll_1 = require("./FurnitureDiyTagAll"),
    FurnitureDiyTagById_1 = require("./FurnitureDiyTagById"),
    FurnitureFilterConfigAll_1 = require("./FurnitureFilterConfigAll"),
    FurnitureFilterConfigById_1 = require("./FurnitureFilterConfigById"),
    FurniturePresetConfigByAreaId_1 = require("./FurniturePresetConfigByAreaId"),
    FurnitureQualityConfigById_1 = require("./FurnitureQualityConfigById"),
    GPUMonsterById_1 = require("./GPUMonsterById"),
    GPURoleById_1 = require("./GPURoleById"),
    GaChaShareById_1 = require("./GaChaShareById"),
    GachaAll_1 = require("./GachaAll"),
    GachaById_1 = require("./GachaById"),
    GachaAccumulateById_1 = require("./GachaAccumulateById"),
    GachaEffectConfigByTimesAndQuality_1 = require("./GachaEffectConfigByTimesAndQuality"),
    GachaPoolById_1 = require("./GachaPoolById"),
    GachaRoleDevelopInsByDungeonDetection_1 = require("./GachaRoleDevelopInsByDungeonDetection"),
    GachaRoleDevelopInsById_1 = require("./GachaRoleDevelopInsById"),
    GachaRoleDevelopInsByRoleId_1 = require("./GachaRoleDevelopInsByRoleId"),
    GachaSequenceConfigById_1 = require("./GachaSequenceConfigById"),
    GachaTextureInfoById_1 = require("./GachaTextureInfoById"),
    GachaViewInfoById_1 = require("./GachaViewInfoById"),
    GachaViewTypeInfoByType_1 = require("./GachaViewTypeInfoByType"),
    GachaWeaponSeqConfigById_1 = require("./GachaWeaponSeqConfigById"),
    GachaWeaponTransformById_1 = require("./GachaWeaponTransformById"),
    GamePlayInformationGroupById_1 = require("./GamePlayInformationGroupById"),
    GamePlayInformationInfoById_1 = require("./GamePlayInformationInfoById"),
    GamePlayScanByUid_1 = require("./GamePlayScanByUid"),
    GamePlayScanCompositeByUid_1 = require("./GamePlayScanCompositeByUid"),
    GamepadKeyById_1 = require("./GamepadKeyById"),
    GamepadKeyByKeyName_1 = require("./GamepadKeyByKeyName"),
    GameplayCueById_1 = require("./GameplayCueById"),
    GatherActivityAll_1 = require("./GatherActivityAll"),
    GatherActivityById_1 = require("./GatherActivityById"),
    GenderTextByMaleText_1 = require("./GenderTextByMaleText"),
    GenericPromptByTipsId_1 = require("./GenericPromptByTipsId"),
    GenericPromptTypesByTypeId_1 = require("./GenericPromptTypesByTypeId"),
    GeographyHandBookAll_1 = require("./GeographyHandBookAll"),
    GeographyHandBookById_1 = require("./GeographyHandBookById"),
    GeographyHandBookByTabType_1 = require("./GeographyHandBookByTabType"),
    GeographyHandBookByTabTypeAndType_1 = require("./GeographyHandBookByTabTypeAndType"),
    GeographyHandBookByType_1 = require("./GeographyHandBookByType"),
    GeographyTabTypeAll_1 = require("./GeographyTabTypeAll"),
    GeographyTabTypeById_1 = require("./GeographyTabTypeById"),
    GeographyTypeAll_1 = require("./GeographyTypeAll"),
    GeographyTypeById_1 = require("./GeographyTypeById"),
    GiftPackageAll_1 = require("./GiftPackageAll"),
    GiftPackageById_1 = require("./GiftPackageById"),
    GivebackScoreRewardAll_1 = require("./GivebackScoreRewardAll"),
    GivebackScoreRewardById_1 = require("./GivebackScoreRewardById"),
    GivebackTaskAll_1 = require("./GivebackTaskAll"),
    GivebackTaskByTaskId_1 = require("./GivebackTaskByTaskId"),
    GlobalConfigFromCsvByName_1 = require("./GlobalConfigFromCsvByName"),
    GmAccountAll_1 = require("./GmAccountAll"),
    GmAccountById_1 = require("./GmAccountById"),
    GmOrderConfigAll_1 = require("./GmOrderConfigAll"),
    GmOrderConfigById_1 = require("./GmOrderConfigById"),
    GmOrderListAll_1 = require("./GmOrderListAll"),
    GmOrderListById_1 = require("./GmOrderListById"),
    GmTypeInfoAll_1 = require("./GmTypeInfoAll"),
    GmTypeInfoById_1 = require("./GmTypeInfoById"),
    GolemCrackById_1 = require("./GolemCrackById"),
    GongduolaPassengerVoiceConfigById_1 = require("./GongduolaPassengerVoiceConfigById"),
    GongduolaPassengerVoiceConfigByRoleIdAndTriggerType_1 = require(
        "./GongduolaPassengerVoiceConfigByRoleIdAndTriggerType"),
    GongduolaPassengerVoiceConfigByRoleIdAndVehicleTriggerType_1 = require(
        "./GongduolaPassengerVoiceConfigByRoleIdAndVehicleTriggerType"),
    GuessJokerAIPlotConfigAll_1 = require("./GuessJokerAIPlotConfigAll"),
    GuessJokerAIPlotConfigById_1 = require("./GuessJokerAIPlotConfigById"),
    GuessJokerAiConfigAll_1 = require("./GuessJokerAiConfigAll"),
    GuessJokerAiConfigById_1 = require("./GuessJokerAiConfigById"),
    GuessJokerAiConfigByNpcId_1 = require("./GuessJokerAiConfigByNpcId"),
    GuessJokerLevelAll_1 = require("./GuessJokerLevelAll"),
    GuessJokerLevelById_1 = require("./GuessJokerLevelById"),
    GuessJokerParamByKey_1 = require("./GuessJokerParamByKey"),
    GuessJokerPlotConfigById_1 = require("./GuessJokerPlotConfigById"),
    GuideDataById_1 = require("./GuideDataById"),
    GuideDownLoadQuestAll_1 = require("./GuideDownLoadQuestAll"),
    GuideDownLoadQuestById_1 = require("./GuideDownLoadQuestById"),
    GuideDungeonSetDefineByStrId_1 = require("./GuideDungeonSetDefineByStrId"),
    GuideDungeonTypeSetById_1 = require("./GuideDungeonTypeSetById"),
    GuideFocusNewByGuideId_1 = require("./GuideFocusNewByGuideId"),
    GuideFromMontageByEventGroupId_1 = require("./GuideFromMontageByEventGroupId"),
    GuideGroupAll_1 = require("./GuideGroupAll"),
    GuideGroupById_1 = require("./GuideGroupById"),
    GuideStepAll_1 = require("./GuideStepAll"),
    GuideStepById_1 = require("./GuideStepById"),
    GuideTipsByGuideId_1 = require("./GuideTipsByGuideId"),
    GuideTutorialAll_1 = require("./GuideTutorialAll"),
    GuideTutorialById_1 = require("./GuideTutorialById"),
    GuideTutorialPageById_1 = require("./GuideTutorialPageById"),
    H5CircumUrlById_1 = require("./H5CircumUrlById"),
    H5JumpActivityById_1 = require("./H5JumpActivityById"),
    HandBookEntranceAll_1 = require("./HandBookEntranceAll"),
    HandBookEntranceById_1 = require("./HandBookEntranceById"),
    HandBookQuestTabAll_1 = require("./HandBookQuestTabAll"),
    HandBookQuestTabById_1 = require("./HandBookQuestTabById"),
    HardnessModeById_1 = require("./HardnessModeById"),
    HeadIconById_1 = require("./HeadIconById"),
    HeadIconEnergyBarAll_1 = require("./HeadIconEnergyBarAll"),
    HeadIconEnergyBarById_1 = require("./HeadIconEnergyBarById"),
    HelpTextByGroupId_1 = require("./HelpTextByGroupId"),
    HelpTextById_1 = require("./HelpTextById"),
    HiddenBossWindowById_1 = require("./HiddenBossWindowById"),
    HiddenQuestWhiteByQuestId_1 = require("./HiddenQuestWhiteByQuestId"),
    HomeBtnStyleById_1 = require("./HomeBtnStyleById"),
    HonamiSteadyConsumeByCostGroup_1 = require("./HonamiSteadyConsumeByCostGroup"),
    HonamiStoryActivityAll_1 = require("./HonamiStoryActivityAll"),
    HonamiStoryActivityByActivityId_1 = require("./HonamiStoryActivityByActivityId"),
    HonamiStoryAreaByActivityId_1 = require("./HonamiStoryAreaByActivityId"),
    HonamiStoryAreaById_1 = require("./HonamiStoryAreaById"),
    HonamiStoryAreaTaskByActivityId_1 = require("./HonamiStoryAreaTaskByActivityId"),
    HonamiStoryAreaTaskById_1 = require("./HonamiStoryAreaTaskById"),
    HonamiStoryBackPackById_1 = require("./HonamiStoryBackPackById"),
    HonamiStoryBuffTempById_1 = require("./HonamiStoryBuffTempById"),
    HonamiStoryBuffTempLibraryById_1 = require("./HonamiStoryBuffTempLibraryById"),
    HonamiStoryDangerLevelById_1 = require("./HonamiStoryDangerLevelById"),
    HonamiStoryEffectById_1 = require("./HonamiStoryEffectById"),
    HonamiStoryEquipById_1 = require("./HonamiStoryEquipById"),
    HonamiStoryItemById_1 = require("./HonamiStoryItemById"),
    HonamiStoryItemCollectionByActivityId_1 = require("./HonamiStoryItemCollectionByActivityId"),
    HonamiStoryItemCollectionByItemId_1 = require("./HonamiStoryItemCollectionByItemId"),
    HonamiStoryItemQualityAll_1 = require("./HonamiStoryItemQualityAll"),
    HonamiStoryItemQualityById_1 = require("./HonamiStoryItemQualityById"),
    HonamiStoryLifeSupportByActivityId_1 = require("./HonamiStoryLifeSupportByActivityId"),
    HonamiStoryLifeSupportById_1 = require("./HonamiStoryLifeSupportById"),
    HonamiStoryLimitTaskByActivityId_1 = require("./HonamiStoryLimitTaskByActivityId"),
    HonamiStoryLimitTaskById_1 = require("./HonamiStoryLimitTaskById"),
    HonamiStoryLoadingPerformByBTId_1 = require("./HonamiStoryLoadingPerformByBTId"),
    HonamiStoryLoadingPerformByBTIdAndTiming_1 = require("./HonamiStoryLoadingPerformByBTIdAndTiming"),
    HonamiStoryLoadingPerformById_1 = require("./HonamiStoryLoadingPerformById"),
    HonamiStoryLoadingPerformByTiming_1 = require("./HonamiStoryLoadingPerformByTiming"),
    HonamiStoryMapMarkAll_1 = require("./HonamiStoryMapMarkAll"),
    HonamiStoryMapMarkById_1 = require("./HonamiStoryMapMarkById"),
    HonamiStoryMarkWhiteListAll_1 = require("./HonamiStoryMarkWhiteListAll"),
    HonamiStoryMarkWhiteListById_1 = require("./HonamiStoryMarkWhiteListById"),
    HonamiStoryMascotByActivityId_1 = require("./HonamiStoryMascotByActivityId"),
    HonamiStoryMascotById_1 = require("./HonamiStoryMascotById"),
    HonamiStoryOutDialogByActivityId_1 = require("./HonamiStoryOutDialogByActivityId"),
    HonamiStoryOutDialogByActivityIdAndType_1 = require("./HonamiStoryOutDialogByActivityIdAndType"),
    HonamiStoryOutDialogById_1 = require("./HonamiStoryOutDialogById"),
    HonamiStoryPluginBoxItemByActivityId_1 = require("./HonamiStoryPluginBoxItemByActivityId"),
    HonamiStoryPluginBoxItemById_1 = require("./HonamiStoryPluginBoxItemById"),
    HonamiStoryPluginSlotById_1 = require("./HonamiStoryPluginSlotById"),
    HonamiStoryPluginSubTypeById_1 = require("./HonamiStoryPluginSubTypeById"),
    HonamiStoryPluginTagById_1 = require("./HonamiStoryPluginTagById"),
    HonamiStoryPollutionByActivityId_1 = require("./HonamiStoryPollutionByActivityId"),
    HonamiStoryPollutionStageById_1 = require("./HonamiStoryPollutionStageById"),
    HonamiStoryPropById_1 = require("./HonamiStoryPropById"),
    HonamiStoryPropLibraryById_1 = require("./HonamiStoryPropLibraryById"),
    HonamiStoryResidentTaskByActivityId_1 = require("./HonamiStoryResidentTaskByActivityId"),
    HonamiStoryResidentTaskById_1 = require("./HonamiStoryResidentTaskById"),
    HonamiStoryScanMachineAll_1 = require("./HonamiStoryScanMachineAll"),
    HonamiStoryScanMachineById_1 = require("./HonamiStoryScanMachineById"),
    HonamiStoryScoreRewardByActivityId_1 = require("./HonamiStoryScoreRewardByActivityId"),
    HonamiStoryScoreRewardById_1 = require("./HonamiStoryScoreRewardById"),
    HonamiStoryTalentByActivityId_1 = require("./HonamiStoryTalentByActivityId"),
    HonamiStoryTalentById_1 = require("./HonamiStoryTalentById"),
    HonamiStoryWeaponByActivityId_1 = require("./HonamiStoryWeaponByActivityId"),
    HonamiStoryWeaponById_1 = require("./HonamiStoryWeaponById"),
    HonamiStoryWeaponSuitById_1 = require("./HonamiStoryWeaponSuitById"),
    HonamiStoryWeaponSuitByWeaponPluginType_1 = require("./HonamiStoryWeaponSuitByWeaponPluginType"),
    HotKeyIconByKeyName_1 = require("./HotKeyIconByKeyName"),
    HotKeyMapById_1 = require("./HotKeyMapById"),
    HotKeyTextByTextId_1 = require("./HotKeyTextByTextId"),
    HotKeyTypeById_1 = require("./HotKeyTypeById"),
    HotKeyViewById_1 = require("./HotKeyViewById"),
    HotPatchTextLang_1 = require("./HotPatchTextLang"),
    I18nResourcesAll_1 = require("./I18nResourcesAll"),
    I18nResourcesById_1 = require("./I18nResourcesById"),
    I18nTexturesAll_1 = require("./I18nTexturesAll"),
    I18nTexturesById_1 = require("./I18nTexturesById"),
    ImmersiveMouseAll_1 = require("./ImmersiveMouseAll"),
    ImmersiveMouseByViewName_1 = require("./ImmersiveMouseByViewName"),
    InfluenceAll_1 = require("./InfluenceAll"),
    InfluenceById_1 = require("./InfluenceById"),
    InfoDisplayById_1 = require("./InfoDisplayById"),
    InfrActivityTaskAll_1 = require("./InfrActivityTaskAll"),
    InfrActivityTaskByTaskId_1 = require("./InfrActivityTaskByTaskId"),
    InfrArchiveItemAll_1 = require("./InfrArchiveItemAll"),
    InfrArchiveItemById_1 = require("./InfrArchiveItemById"),
    InfrArchiveItemQualityById_1 = require("./InfrArchiveItemQualityById"),
    InfrArchiveTaskAll_1 = require("./InfrArchiveTaskAll"),
    InfrArchiveTaskByTaskId_1 = require("./InfrArchiveTaskByTaskId"),
    InfrAutoPilotCircleAll_1 = require("./InfrAutoPilotCircleAll"),
    InfrAutoPilotCircleByAutoPilotCirclePathId_1 = require("./InfrAutoPilotCircleByAutoPilotCirclePathId"),
    InfrAutoPilotCircleByMapId_1 = require("./InfrAutoPilotCircleByMapId"),
    InfrItemQualityById_1 = require("./InfrItemQualityById"),
    InfrLevelAll_1 = require("./InfrLevelAll"),
    InfrLevelByLevel_1 = require("./InfrLevelByLevel"),
    InfrPasserAll_1 = require("./InfrPasserAll"),
    InfrPasserById_1 = require("./InfrPasserById"),
    InfrPhoneMessageAll_1 = require("./InfrPhoneMessageAll"),
    InfrPhoneMessageById_1 = require("./InfrPhoneMessageById"),
    InfrPhoneTaskAll_1 = require("./InfrPhoneTaskAll"),
    InfrPhoneTaskByTaskId_1 = require("./InfrPhoneTaskByTaskId"),
    InfrRoadBuildAll_1 = require("./InfrRoadBuildAll"),
    InfrRoadBuildById_1 = require("./InfrRoadBuildById"),
    InfrRoadBuildByMarkId_1 = require("./InfrRoadBuildByMarkId"),
    InfrV2LevelAll_1 = require("./InfrV2LevelAll"),
    InfrV2LevelByLevel_1 = require("./InfrV2LevelByLevel"),
    InfrV2PopupMsgAll_1 = require("./InfrV2PopupMsgAll"),
    InfrV2PopupMsgById_1 = require("./InfrV2PopupMsgById"),
    InfrV2RewardAll_1 = require("./InfrV2RewardAll"),
    InfrV2RewardById_1 = require("./InfrV2RewardById"),
    InfrV2ScoreRewardAll_1 = require("./InfrV2ScoreRewardAll"),
    InfrV2ScoreRewardById_1 = require("./InfrV2ScoreRewardById"),
    InfrV2TreeBuildAll_1 = require("./InfrV2TreeBuildAll"),
    InfrV2TreeBuildByAreaId_1 = require("./InfrV2TreeBuildByAreaId"),
    InfrV2TreeBuildById_1 = require("./InfrV2TreeBuildById"),
    InfrV2TreeBuildByMarkId_1 = require("./InfrV2TreeBuildByMarkId"),
    InstEntityTeleporterAll_1 = require("./InstEntityTeleporterAll"),
    InstEntityTeleporterById_1 = require("./InstEntityTeleporterById"),
    InstanceDungeonAll_1 = require("./InstanceDungeonAll"),
    InstanceDungeonById_1 = require("./InstanceDungeonById"),
    InstanceDungeonEntranceAll_1 = require("./InstanceDungeonEntranceAll"),
    InstanceDungeonEntranceById_1 = require("./InstanceDungeonEntranceById"),
    InstanceDungeonEntranceByMarkId_1 = require("./InstanceDungeonEntranceByMarkId"),
    InstanceDungeonTitleById_1 = require("./InstanceDungeonTitleById"),
    InstanceEnterControlById_1 = require("./InstanceEnterControlById"),
    InstanceGameplayModeById_1 = require("./InstanceGameplayModeById"),
    InstanceRandomPlotAll_1 = require("./InstanceRandomPlotAll"),
    InstanceTrialRoleConfigById_1 = require("./InstanceTrialRoleConfigById"),
    InteractAudioMaterialByCollisionMaterial_1 = require("./InteractAudioMaterialByCollisionMaterial"),
    InteractBackGroundById_1 = require("./InteractBackGroundById"),
    InteractBackGroundByViewName_1 = require("./InteractBackGroundByViewName"),
    InteractDataByGuid_1 = require("./InteractDataByGuid"),
    InterjectionByTimberIdAndUniversalToneId_1 = require("./InterjectionByTimberIdAndUniversalToneId"),
    ItemAccessedPathById_1 = require("./ItemAccessedPathById"),
    ItemExchangeContentAll_1 = require("./ItemExchangeContentAll"),
    ItemExchangeContentByItemId_1 = require("./ItemExchangeContentByItemId"),
    ItemExchangeLimitByItemId_1 = require("./ItemExchangeLimitByItemId"),
    ItemHandBookAll_1 = require("./ItemHandBookAll"),
    ItemHandBookById_1 = require("./ItemHandBookById"),
    ItemHandBookByType_1 = require("./ItemHandBookByType"),
    ItemHandBookTypeAll_1 = require("./ItemHandBookTypeAll"),
    ItemHandBookTypeById_1 = require("./ItemHandBookTypeById"),
    ItemIconTagById_1 = require("./ItemIconTagById"),
    ItemInfoAll_1 = require("./ItemInfoAll"),
    ItemInfoById_1 = require("./ItemInfoById"),
    ItemInfoByItemType_1 = require("./ItemInfoByItemType"),
    ItemMainTypeAll_1 = require("./ItemMainTypeAll"),
    ItemMainTypeById_1 = require("./ItemMainTypeById"),
    ItemMotorPreviewByItemId_1 = require("./ItemMotorPreviewByItemId"),
    ItemShowTypeById_1 = require("./ItemShowTypeById"),
    JokerDeckAll_1 = require("./JokerDeckAll"),
    JokerDeckById_1 = require("./JokerDeckById"),
    JokerSkillById_1 = require("./JokerSkillById"),
    KSCBasePropertyAll_1 = require("./KSCBasePropertyAll"),
    KSCBasePropertyById_1 = require("./KSCBasePropertyById"),
    KSCBasePropertyByKscGameplayType_1 = require("./KSCBasePropertyByKscGameplayType"),
    KSCBuffAll_1 = require("./KSCBuffAll"),
    KSCBuffById_1 = require("./KSCBuffById"),
    KSCDamageAll_1 = require("./KSCDamageAll"),
    KSCDamageById_1 = require("./KSCDamageById"),
    KSCDamageByKscGameplayType_1 = require("./KSCDamageByKscGameplayType"),
    KeyExclusiveTypeById_1 = require("./KeyExclusiveTypeById"),
    KeyPoolAll_1 = require("./KeyPoolAll"),
    KeyPoolById_1 = require("./KeyPoolById"),
    KeySettingAll_1 = require("./KeySettingAll"),
    KeySettingById_1 = require("./KeySettingById"),
    KeySettingByTypeId_1 = require("./KeySettingByTypeId"),
    KeySettingByTypeIdAndInputControllerType_1 = require("./KeySettingByTypeIdAndInputControllerType"),
    KeySettingByTypeIdAndInputControllerTypeExclusive_1 = require(
    "./KeySettingByTypeIdAndInputControllerTypeExclusive"),
    KeyTypeAll_1 = require("./KeyTypeAll"),
    KeyTypeByTypeId_1 = require("./KeyTypeByTypeId"),
    KillMonstersScoresByInstanceID_1 = require("./KillMonstersScoresByInstanceID"),
    KingShipAttributeById_1 = require("./KingShipAttributeById"),
    KingShipBuffById_1 = require("./KingShipBuffById"),
    KujiActivityByActivityId_1 = require("./KujiActivityByActivityId"),
    KujiAwardsGroupAll_1 = require("./KujiAwardsGroupAll"),
    KujiAwardsGroupById_1 = require("./KujiAwardsGroupById"),
    KujiAwardsGroupByKujiId_1 = require("./KujiAwardsGroupByKujiId"),
    KujiQuestAll_1 = require("./KujiQuestAll"),
    KujiQuestById_1 = require("./KujiQuestById"),
    KujiQuestByKujiId_1 = require("./KujiQuestByKujiId"),
    KurotatoActivityConfigByActivityId_1 = require("./KurotatoActivityConfigByActivityId"),
    KurotatoActivityConfigById_1 = require("./KurotatoActivityConfigById"),
    KurotatoBuildAll_1 = require("./KurotatoBuildAll"),
    KurotatoBuildById_1 = require("./KurotatoBuildById"),
    KurotatoCharacterAll_1 = require("./KurotatoCharacterAll"),
    KurotatoCharacterByActivityId_1 = require("./KurotatoCharacterByActivityId"),
    KurotatoCharacterById_1 = require("./KurotatoCharacterById"),
    KurotatoCharacterUpgradeAll_1 = require("./KurotatoCharacterUpgradeAll"),
    KurotatoCharacterUpgradeById_1 = require("./KurotatoCharacterUpgradeById"),
    KurotatoDeathrattleById_1 = require("./KurotatoDeathrattleById"),
    KurotatoDropById_1 = require("./KurotatoDropById"),
    KurotatoEffectById_1 = require("./KurotatoEffectById"),
    KurotatoExpAll_1 = require("./KurotatoExpAll"),
    KurotatoExpById_1 = require("./KurotatoExpById"),
    KurotatoExpByLevelAndActivityId_1 = require("./KurotatoExpByLevelAndActivityId"),
    KurotatoFormulaAll_1 = require("./KurotatoFormulaAll"),
    KurotatoFormulaById_1 = require("./KurotatoFormulaById"),
    KurotatoHandbookAll_1 = require("./KurotatoHandbookAll"),
    KurotatoHandbookByActivityIdAndType_1 = require("./KurotatoHandbookByActivityIdAndType"),
    KurotatoHandbookById_1 = require("./KurotatoHandbookById"),
    KurotatoItemAll_1 = require("./KurotatoItemAll"),
    KurotatoItemById_1 = require("./KurotatoItemById"),
    KurotatoLevelAll_1 = require("./KurotatoLevelAll"),
    KurotatoLevelByDifficulty_1 = require("./KurotatoLevelByDifficulty"),
    KurotatoLevelById_1 = require("./KurotatoLevelById"),
    KurotatoLevelBySecondGroup_1 = require("./KurotatoLevelBySecondGroup"),
    KurotatoLevelCharacterByCharacterIdAndLevelId_1 = require("./KurotatoLevelCharacterByCharacterIdAndLevelId"),
    KurotatoLevelGroupAll_1 = require("./KurotatoLevelGroupAll"),
    KurotatoLevelGroupByGroupId_1 = require("./KurotatoLevelGroupByGroupId"),
    KurotatoLevelSecondGroupById_1 = require("./KurotatoLevelSecondGroupById"),
    KurotatoLimitAwardAll_1 = require("./KurotatoLimitAwardAll"),
    KurotatoLimitAwardById_1 = require("./KurotatoLimitAwardById"),
    KurotatoMonsterById_1 = require("./KurotatoMonsterById"),
    KurotatoMonsterAttributeById_1 = require("./KurotatoMonsterAttributeById"),
    KurotatoMonsterBodyById_1 = require("./KurotatoMonsterBodyById"),
    KurotatoMonsterRiskById_1 = require("./KurotatoMonsterRiskById"),
    KurotatoMonsterTagAll_1 = require("./KurotatoMonsterTagAll"),
    KurotatoMonsterTagById_1 = require("./KurotatoMonsterTagById"),
    KurotatoMonsterTypeById_1 = require("./KurotatoMonsterTypeById"),
    KurotatoPropertyAll_1 = require("./KurotatoPropertyAll"),
    KurotatoPropertyById_1 = require("./KurotatoPropertyById"),
    KurotatoPropertyByName_1 = require("./KurotatoPropertyByName"),
    KurotatoPropertyByPropertyVarName_1 = require("./KurotatoPropertyByPropertyVarName"),
    KurotatoQualityAll_1 = require("./KurotatoQualityAll"),
    KurotatoQualityById_1 = require("./KurotatoQualityById"),
    KurotatoResAwardAll_1 = require("./KurotatoResAwardAll"),
    KurotatoResAwardById_1 = require("./KurotatoResAwardById"),
    KurotatoRewardTabAll_1 = require("./KurotatoRewardTabAll"),
    KurotatoRewardTabById_1 = require("./KurotatoRewardTabById"),
    KurotatoScoreAwardAll_1 = require("./KurotatoScoreAwardAll"),
    KurotatoScoreAwardById_1 = require("./KurotatoScoreAwardById"),
    KurotatoSpawnById_1 = require("./KurotatoSpawnById"),
    KurotatoStructureById_1 = require("./KurotatoStructureById"),
    KurotatoTagAll_1 = require("./KurotatoTagAll"),
    KurotatoTagById_1 = require("./KurotatoTagById"),
    KurotatoWaveAll_1 = require("./KurotatoWaveAll"),
    KurotatoWaveById_1 = require("./KurotatoWaveById"),
    KurotatoWaveLevelAll_1 = require("./KurotatoWaveLevelAll"),
    KurotatoWaveLevelById_1 = require("./KurotatoWaveLevelById"),
    KurotatoWaypointsById_1 = require("./KurotatoWaypointsById"),
    KurotatoWeaponAll_1 = require("./KurotatoWeaponAll"),
    KurotatoWeaponByGroupId_1 = require("./KurotatoWeaponByGroupId"),
    KurotatoWeaponById_1 = require("./KurotatoWeaponById"),
    KurotatoWeaponBuildAll_1 = require("./KurotatoWeaponBuildAll"),
    KurotatoWeaponBuildById_1 = require("./KurotatoWeaponBuildById"),
    KurotatoWeaponGroupAll_1 = require("./KurotatoWeaponGroupAll"),
    KurotatoWeaponGroupById_1 = require("./KurotatoWeaponGroupById"),
    LangImageResourceById_1 = require("./LangImageResourceById"),
    LangOfLogoByName_1 = require("./LangOfLogoByName"),
    LanguageDefineByLanguageCode_1 = require("./LanguageDefineByLanguageCode"),
    LanguageDefineByLanguageType_1 = require("./LanguageDefineByLanguageType"),
    LevelCustomPrimitiveDataAll_1 = require("./LevelCustomPrimitiveDataAll"),
    LevelEntityConfigByBlueprintType_1 = require("./LevelEntityConfigByBlueprintType"),
    LevelEntityConfigByMapId_1 = require("./LevelEntityConfigByMapId"),
    LevelEntityConfigByMapIdAndEntityId_1 = require("./LevelEntityConfigByMapIdAndEntityId"),
    LevelPlayDataById_1 = require("./LevelPlayDataById"),
    LevelPlayInfoMappingConfigAll_1 = require("./LevelPlayInfoMappingConfigAll"),
    LevelPlayInfoMappingConfigById_1 = require("./LevelPlayInfoMappingConfigById"),
    LevelPlayNodeDataByKey_1 = require("./LevelPlayNodeDataByKey"),
    LifeMaxCustomizationById_1 = require("./LifeMaxCustomizationById"),
    LifePointActivityByActivityId_1 = require("./LifePointActivityByActivityId"),
    LifePointChallengeById_1 = require("./LifePointChallengeById"),
    LifePointEntranceById_1 = require("./LifePointEntranceById"),
    LifePointGroupByGroupId_1 = require("./LifePointGroupByGroupId"),
    LineCrossActivityByActivityId_1 = require("./LineCrossActivityByActivityId"),
    LineCrossChallengeById_1 = require("./LineCrossChallengeById"),
    LineCrossEntranceById_1 = require("./LineCrossEntranceById"),
    LineCrossGroupByGroupId_1 = require("./LineCrossGroupByGroupId"),
    LinkCharacterById_1 = require("./LinkCharacterById"),
    LinkDataById_1 = require("./LinkDataById"),
    LinkParamById_1 = require("./LinkParamById"),
    LinkPreloadById_1 = require("./LinkPreloadById"),
    LinkageRewardByActivityId_1 = require("./LinkageRewardByActivityId"),
    LinkageRewardById_1 = require("./LinkageRewardById"),
    LivenessAll_1 = require("./LivenessAll"),
    LivenessById_1 = require("./LivenessById"),
    LivenessTaskByTaskId_1 = require("./LivenessTaskByTaskId"),
    LoadingLevelAreaAll_1 = require("./LoadingLevelAreaAll"),
    LoadingLevelAreaById_1 = require("./LoadingLevelAreaById"),
    LoadingTipsTextAll_1 = require("./LoadingTipsTextAll"),
    LoadingTipsTextById_1 = require("./LoadingTipsTextById"),
    LoadingTipsTextByLevelAreaId_1 = require("./LoadingTipsTextByLevelAreaId"),
    LockOnConfigById_1 = require("./LockOnConfigById"),
    LongPressConfigById_1 = require("./LongPressConfigById"),
    LongShanActivityConfigByActivityId_1 = require("./LongShanActivityConfigByActivityId"),
    LongShanScoreRewardByActivityId_1 = require("./LongShanScoreRewardByActivityId"),
    LongShanScoreRewardById_1 = require("./LongShanScoreRewardById"),
    LongShanStageAll_1 = require("./LongShanStageAll"),
    LongShanStageById_1 = require("./LongShanStageById"),
    LongShanTaskById_1 = require("./LongShanTaskById"),
    LongShanUiConfigById_1 = require("./LongShanUiConfigById"),
    LordGymAll_1 = require("./LordGymAll"),
    LordGymByDifficulty_1 = require("./LordGymByDifficulty"),
    LordGymById_1 = require("./LordGymById"),
    LordGymEntranceAll_1 = require("./LordGymEntranceAll"),
    LordGymEntranceById_1 = require("./LordGymEntranceById"),
    LordGymEntranceByMarkId_1 = require("./LordGymEntranceByMarkId"),
    LordGymEntranceGroupByMarkId_1 = require("./LordGymEntranceGroupByMarkId"),
    LordGymEntranceSetAll_1 = require("./LordGymEntranceSetAll"),
    LordGymEntranceSetById_1 = require("./LordGymEntranceSetById"),
    LordGymEntranceSetByMarkId_1 = require("./LordGymEntranceSetByMarkId"),
    LordGymFilterTypeAll_1 = require("./LordGymFilterTypeAll"),
    LordGymFilterTypeById_1 = require("./LordGymFilterTypeById"),
    MailFilterAll_1 = require("./MailFilterAll"),
    MailFilterById_1 = require("./MailFilterById"),
    MainLineAll_1 = require("./MainLineAll"),
    MainLineById_1 = require("./MainLineById"),
    MainRoleConfigAll_1 = require("./MainRoleConfigAll"),
    MainRoleConfigByGender_1 = require("./MainRoleConfigByGender"),
    MainRoleConfigById_1 = require("./MainRoleConfigById"),
    MainTypeAll_1 = require("./MainTypeAll"),
    MainTypeById_1 = require("./MainTypeById"),
    MapAudioById_1 = require("./MapAudioById"),
    MapBlockInfoAll_1 = require("./MapBlockInfoAll"),
    MapBlockInfoById_1 = require("./MapBlockInfoById"),
    MapBlockInfoByMapId_1 = require("./MapBlockInfoByMapId"),
    MapBorderAll_1 = require("./MapBorderAll"),
    MapBorderByBorderId_1 = require("./MapBorderByBorderId"),
    MapBorderByBorderIdAndMapId_1 = require("./MapBorderByBorderIdAndMapId"),
    MapFogByAreaId_1 = require("./MapFogByAreaId"),
    MapFogByFog_1 = require("./MapFogByFog"),
    MapLevelExpByActivityId_1 = require("./MapLevelExpByActivityId"),
    MapLevelExpById_1 = require("./MapLevelExpById"),
    MapMarkAll_1 = require("./MapMarkAll"),
    MapMarkByEntityConfigId_1 = require("./MapMarkByEntityConfigId"),
    MapMarkByInstanceDungeonId_1 = require("./MapMarkByInstanceDungeonId"),
    MapMarkByMapId_1 = require("./MapMarkByMapId"),
    MapMarkByMarkId_1 = require("./MapMarkByMarkId"),
    MapMarkByRelativeId_1 = require("./MapMarkByRelativeId"),
    MapMarkByRelativeMainSubType_1 = require("./MapMarkByRelativeMainSubType"),
    MapMarkHasEntityConfigId_1 = require("./MapMarkHasEntityConfigId"),
    MapMarkPhantomGroupByMarkId_1 = require("./MapMarkPhantomGroupByMarkId"),
    MapMarkRelativeSubTypeAll_1 = require("./MapMarkRelativeSubTypeAll"),
    MapMarkRelativeSubTypeByFunctionId_1 = require("./MapMarkRelativeSubTypeByFunctionId"),
    MapMarkRelativeSubTypeById_1 = require("./MapMarkRelativeSubTypeById"),
    MapNoteById_1 = require("./MapNoteById"),
    MapPeriodicActivityAll_1 = require("./MapPeriodicActivityAll"),
    MapPeriodicActivityById_1 = require("./MapPeriodicActivityById"),
    MapRangeAll_1 = require("./MapRangeAll"),
    MapRangeByMapId_1 = require("./MapRangeByMapId"),
    MapRoadWaysByMapId_1 = require("./MapRoadWaysByMapId"),
    MapTravelConfigByActivityId_1 = require("./MapTravelConfigByActivityId"),
    MappingBySheetNameAndFieldName_1 = require("./MappingBySheetNameAndFieldName"),
    MappingBySheetNameFieldNameAndValue_1 = require("./MappingBySheetNameFieldNameAndValue"),
    MarkEffectByMarkId_1 = require("./MarkEffectByMarkId"),
    MaterialReplaceAll_1 = require("./MaterialReplaceAll"),
    MaterialReplaceByGroupId_1 = require("./MaterialReplaceByGroupId"),
    MaterialReplaceByItemId_1 = require("./MaterialReplaceByItemId"),
    MenuConfigAll_1 = require("./MenuConfigAll"),
    MenuConfigByFunctionId_1 = require("./MenuConfigByFunctionId"),
    MenuDetailPopById_1 = require("./MenuDetailPopById"),
    MenuDetailPopItemById_1 = require("./MenuDetailPopItemById"),
    MingSuPlotById_1 = require("./MingSuPlotById"),
    MobileBattleUiSetAll_1 = require("./MobileBattleUiSetAll"),
    MobileBattleUiSetByPanelIndex_1 = require("./MobileBattleUiSetByPanelIndex"),
    ModelConfigPreloadByAll_1 = require("./ModelConfigPreloadByAll"),
    ModelConfigPreloadById_1 = require("./ModelConfigPreloadById"),
    MonsterBattleConfById_1 = require("./MonsterBattleConfById"),
    MonsterBattleConfByRoleId_1 = require("./MonsterBattleConfByRoleId"),
    MonsterBodyTypeConfigById_1 = require("./MonsterBodyTypeConfigById"),
    MonsterDetectionAll_1 = require("./MonsterDetectionAll"),
    MonsterDetectionById_1 = require("./MonsterDetectionById"),
    MonsterDetectionByMarkId_1 = require("./MonsterDetectionByMarkId"),
    MonsterDetectionFilterAll_1 = require("./MonsterDetectionFilterAll"),
    MonsterDisplayById_1 = require("./MonsterDisplayById"),
    MonsterDisplayLang_1 = require("./MonsterDisplayLang"),
    MonsterEcologyStateMachineMappingCsvAll_1 = require("./MonsterEcologyStateMachineMappingCsvAll"),
    MonsterHandBookAll_1 = require("./MonsterHandBookAll"),
    MonsterHandBookById_1 = require("./MonsterHandBookById"),
    MonsterHandBookByMonsterId_1 = require("./MonsterHandBookByMonsterId"),
    MonsterHandBookByType_1 = require("./MonsterHandBookByType"),
    MonsterHandBookTypeAll_1 = require("./MonsterHandBookTypeAll"),
    MonsterHandBookTypeById_1 = require("./MonsterHandBookTypeById"),
    MonsterIconTagById_1 = require("./MonsterIconTagById"),
    MonsterInfoById_1 = require("./MonsterInfoById"),
    MonsterPerchById_1 = require("./MonsterPerchById"),
    MonsterPerformanceConfById_1 = require("./MonsterPerformanceConfById"),
    MonsterPropertyGrowthById_1 = require("./MonsterPropertyGrowthById"),
    MonsterRarityById_1 = require("./MonsterRarityById"),
    MonsterSizeIdById_1 = require("./MonsterSizeIdById"),
    MontageDataById_1 = require("./MontageDataById"),
    MonthCardContentById_1 = require("./MonthCardContentById"),
    MoonLabelById_1 = require("./MoonLabelById"),
    MoonPhaseRewardByActivityId_1 = require("./MoonPhaseRewardByActivityId"),
    MoonPhaseRewardById_1 = require("./MoonPhaseRewardById"),
    MoraleAreaAll_1 = require("./MoraleAreaAll"),
    MoraleAreaById_1 = require("./MoraleAreaById"),
    MoraleFlagTypeById_1 = require("./MoraleFlagTypeById"),
    MoraleFlagTypeByType_1 = require("./MoraleFlagTypeByType"),
    MoraleKeepLevelAll_1 = require("./MoraleKeepLevelAll"),
    MoraleKeepLevelById_1 = require("./MoraleKeepLevelById"),
    MoraleLevelDiffById_1 = require("./MoraleLevelDiffById"),
    MoraleLevelDiffShowAll_1 = require("./MoraleLevelDiffShowAll"),
    MoraleLevelDiffShowById_1 = require("./MoraleLevelDiffShowById"),
    MoraleLvPowerAll_1 = require("./MoraleLvPowerAll"),
    MoraleLvPowerById_1 = require("./MoraleLvPowerById"),
    MoralePlayById_1 = require("./MoralePlayById"),
    MoraleRoleGrowthByLevel_1 = require("./MoraleRoleGrowthByLevel"),
    MotionById_1 = require("./MotionById"),
    MotionByRoleId_1 = require("./MotionByRoleId"),
    MotionByRoleIdAndType_1 = require("./MotionByRoleIdAndType"),
    MotionBySkinId_1 = require("./MotionBySkinId"),
    MotionBySkinIdAndType_1 = require("./MotionBySkinIdAndType"),
    MotorAttrAll_1 = require("./MotorAttrAll"),
    MotorAttrById_1 = require("./MotorAttrById"),
    MotorComponentGroupById_1 = require("./MotorComponentGroupById"),
    MotorDecalIpByActivityId_1 = require("./MotorDecalIpByActivityId"),
    MotorDecalIpById_1 = require("./MotorDecalIpById"),
    MotorDecalPreviewByStickerId_1 = require("./MotorDecalPreviewByStickerId"),
    MotorDecalQuestByIp_1 = require("./MotorDecalQuestByIp"),
    MotorDecalQuestByTaskId_1 = require("./MotorDecalQuestByTaskId"),
    MotorDecorationsById_1 = require("./MotorDecorationsById"),
    MotorDecorationsPartById_1 = require("./MotorDecorationsPartById"),
    MotorDevelopActivityByActivityId_1 = require("./MotorDevelopActivityByActivityId"),
    MotorDevelopTaskByTaskId_1 = require("./MotorDevelopTaskByTaskId"),
    MotorEffectById_1 = require("./MotorEffectById"),
    MotorFightActivityByActivityId_1 = require("./MotorFightActivityByActivityId"),
    MotorFightActivityById_1 = require("./MotorFightActivityById"),
    MotorFightAttrAll_1 = require("./MotorFightAttrAll"),
    MotorFightAttrShowAll_1 = require("./MotorFightAttrShowAll"),
    MotorFightAttrShowById_1 = require("./MotorFightAttrShowById"),
    MotorFightBossRefreshById_1 = require("./MotorFightBossRefreshById"),
    MotorFightBuffEffectById_1 = require("./MotorFightBuffEffectById"),
    MotorFightBuffGateById_1 = require("./MotorFightBuffGateById"),
    MotorFightBuffGateRefreshById_1 = require("./MotorFightBuffGateRefreshById"),
    MotorFightItemByActivityId_1 = require("./MotorFightItemByActivityId"),
    MotorFightItemById_1 = require("./MotorFightItemById"),
    MotorFightItemTypeAll_1 = require("./MotorFightItemTypeAll"),
    MotorFightItemTypeById_1 = require("./MotorFightItemTypeById"),
    MotorFightLevelByActivityId_1 = require("./MotorFightLevelByActivityId"),
    MotorFightLevelById_1 = require("./MotorFightLevelById"),
    MotorFightLevelTypeById_1 = require("./MotorFightLevelTypeById"),
    MotorFightMainLevelByInstId_1 = require("./MotorFightMainLevelByInstId"),
    MotorFightMainLevelByLevelId_1 = require("./MotorFightMainLevelByLevelId"),
    MotorFightMonsterRefreshById_1 = require("./MotorFightMonsterRefreshById"),
    MotorFightQualityById_1 = require("./MotorFightQualityById"),
    MotorFightRankAll_1 = require("./MotorFightRankAll"),
    MotorFightRankById_1 = require("./MotorFightRankById"),
    MotorFightRoleByActivityId_1 = require("./MotorFightRoleByActivityId"),
    MotorFightRoleById_1 = require("./MotorFightRoleById"),
    MotorFightSubLevelBySubLevelId_1 = require("./MotorFightSubLevelBySubLevelId"),
    MotorFightTalentByActivityId_1 = require("./MotorFightTalentByActivityId"),
    MotorFightTalentById_1 = require("./MotorFightTalentById"),
    MotorFightTaskByActivityId_1 = require("./MotorFightTaskByActivityId"),
    MotorFightTaskById_1 = require("./MotorFightTaskById"),
    MotorFightTaskTabByActivityId_1 = require("./MotorFightTaskTabByActivityId"),
    MotorFightTaskTabById_1 = require("./MotorFightTaskTabById"),
    MotorFightWaveByWaveId_1 = require("./MotorFightWaveByWaveId"),
    MotorFightWaveGroupById_1 = require("./MotorFightWaveGroupById"),
    MotorFrameById_1 = require("./MotorFrameById"),
    MotorFramePartById_1 = require("./MotorFramePartById"),
    MotorGeneralPreviewById_1 = require("./MotorGeneralPreviewById"),
    MotorGiftQualityByQualityId_1 = require("./MotorGiftQualityByQualityId"),
    MotorLevelHintAll_1 = require("./MotorLevelHintAll"),
    MotorLevelHintById_1 = require("./MotorLevelHintById"),
    MotorLinkageIpAll_1 = require("./MotorLinkageIpAll"),
    MotorLinkageIpById_1 = require("./MotorLinkageIpById"),
    MotorLinkageQuestAll_1 = require("./MotorLinkageQuestAll"),
    MotorLinkageQuestByIp_1 = require("./MotorLinkageQuestByIp"),
    MotorLinkageQuestByQuestId_1 = require("./MotorLinkageQuestByQuestId"),
    MotorLoadProjectAll_1 = require("./MotorLoadProjectAll"),
    MotorLoadProjectById_1 = require("./MotorLoadProjectById"),
    MotorLvlAll_1 = require("./MotorLvlAll"),
    MotorLvlByLevel_1 = require("./MotorLvlByLevel"),
    MotorMonsterById_1 = require("./MotorMonsterById"),
    MotorOnlineBuffById_1 = require("./MotorOnlineBuffById"),
    MotorOnlineRoleSkinByRoleSkinId_1 = require("./MotorOnlineRoleSkinByRoleSkinId"),
    MotorParkourAll_1 = require("./MotorParkourAll"),
    MotorParkourByActivityId_1 = require("./MotorParkourByActivityId"),
    MotorParkourById_1 = require("./MotorParkourById"),
    MotorParkourByInstId_1 = require("./MotorParkourByInstId"),
    MotorParkourNPCById_1 = require("./MotorParkourNPCById"),
    MotorParkourRankById_1 = require("./MotorParkourRankById"),
    MotorParkourRecordAll_1 = require("./MotorParkourRecordAll"),
    MotorParkourRecordById_1 = require("./MotorParkourRecordById"),
    MotorParkourRewardById_1 = require("./MotorParkourRewardById"),
    MotorQualityByQualityId_1 = require("./MotorQualityByQualityId"),
    MotorRoleCategoryAll_1 = require("./MotorRoleCategoryAll"),
    MotorRoleCategoryById_1 = require("./MotorRoleCategoryById"),
    MotorSkinAll_1 = require("./MotorSkinAll"),
    MotorSkinById_1 = require("./MotorSkinById"),
    MotorSkinShowById_1 = require("./MotorSkinShowById"),
    MotorStickerById_1 = require("./MotorStickerById"),
    MotorStickerPartById_1 = require("./MotorStickerPartById"),
    MotorTaskById_1 = require("./MotorTaskById"),
    MotorTaskByTreeType_1 = require("./MotorTaskByTreeType"),
    MotorTechById_1 = require("./MotorTechById"),
    MotorTechByTreeType_1 = require("./MotorTechByTreeType"),
    MotorTechLvById_1 = require("./MotorTechLvById"),
    MotorTechTagById_1 = require("./MotorTechTagById"),
    MotorTechTreeAll_1 = require("./MotorTechTreeAll"),
    MotorTechTreeById_1 = require("./MotorTechTreeById"),
    MotorcycleChallengeAll_1 = require("./MotorcycleChallengeAll"),
    MotorcycleChallengeById_1 = require("./MotorcycleChallengeById"),
    MowTowerBuffReAll_1 = require("./MowTowerBuffReAll"),
    MowTowerBuffReById_1 = require("./MowTowerBuffReById"),
    MowTowerLevelsReAll_1 = require("./MowTowerLevelsReAll"),
    MowTowerLevelsReById_1 = require("./MowTowerLevelsReById"),
    MowTowerRewardReAll_1 = require("./MowTowerRewardReAll"),
    MowTowerRewardReById_1 = require("./MowTowerRewardReById"),
    MultiMapAll_1 = require("./MultiMapAll"),
    MultiMapByGroupId_1 = require("./MultiMapByGroupId"),
    MultiMapById_1 = require("./MultiMapById"),
    MultiMapAreaConfigAll_1 = require("./MultiMapAreaConfigAll"),
    MultiPlatformGuideStepById_1 = require("./MultiPlatformGuideStepById"),
    MultiTextLang_1 = require("./MultiTextLang"),
    MusicBeatTypeByBeatType_1 = require("./MusicBeatTypeByBeatType"),
    MusicGameDataById_1 = require("./MusicGameDataById"),
    MusicSubTitleBySubtitleGroupTag_1 = require("./MusicSubTitleBySubtitleGroupTag"),
    NewOccupationConfigAll_1 = require("./NewOccupationConfigAll"),
    NewOccupationConfigById_1 = require("./NewOccupationConfigById"),
    NewPlayerSupV2TrialByActivityId_1 = require("./NewPlayerSupV2TrialByActivityId"),
    NewPlayerSupV2TrialById_1 = require("./NewPlayerSupV2TrialById"),
    NewPlayerSupV2TrialByTrialRoleGroupId_1 = require("./NewPlayerSupV2TrialByTrialRoleGroupId"),
    NewPlayerSupportActivityV2All_1 = require("./NewPlayerSupportActivityV2All"),
    NewPlayerSupportActivityV2ById_1 = require("./NewPlayerSupportActivityV2ById"),
    NewPlayerSupportTaskAll_1 = require("./NewPlayerSupportTaskAll"),
    NewPlayerSupportTaskById_1 = require("./NewPlayerSupportTaskById"),
    NewTowerBossBuffById_1 = require("./NewTowerBossBuffById"),
    NewTowerBuffById_1 = require("./NewTowerBuffById"),
    NewTowerLevelByCycleId_1 = require("./NewTowerLevelByCycleId"),
    NewTowerLevelById_1 = require("./NewTowerLevelById"),
    NewTowerMedalByGroupId_1 = require("./NewTowerMedalByGroupId"),
    NewTowerMedalById_1 = require("./NewTowerMedalById"),
    NewTowerMedalBySeasonId_1 = require("./NewTowerMedalBySeasonId"),
    NewTowerParamByCycleId_1 = require("./NewTowerParamByCycleId"),
    NewTowerRoleAll_1 = require("./NewTowerRoleAll"),
    NewTowerRoleById_1 = require("./NewTowerRoleById"),
    NewTowerScoreLevelById_1 = require("./NewTowerScoreLevelById"),
    NewTowerScoreLevelByLevel_1 = require("./NewTowerScoreLevelByLevel"),
    NewTowerScoreRewardById_1 = require("./NewTowerScoreRewardById"),
    NewTowerScoreRewardByLevelId_1 = require("./NewTowerScoreRewardByLevelId"),
    NewTowerSeasonAll_1 = require("./NewTowerSeasonAll"),
    NewTowerSeasonById_1 = require("./NewTowerSeasonById"),
    NewTowerSeasonAwardById_1 = require("./NewTowerSeasonAwardById"),
    NewTowerSeasonAwardBySeasonId_1 = require("./NewTowerSeasonAwardBySeasonId"),
    NewTowerSeasonSAwardById_1 = require("./NewTowerSeasonSAwardById"),
    NewTowerSeasonSAwardBySeasonId_1 = require("./NewTowerSeasonSAwardBySeasonId"),
    NewTowerTagById_1 = require("./NewTowerTagById"),
    NewTowerTeamFeatureById_1 = require("./NewTowerTeamFeatureById"),
    NewTowerWaveById_1 = require("./NewTowerWaveById"),
    NewTowerWaveByLevel_1 = require("./NewTowerWaveByLevel"),
    NewbieCarnivalParamByActivityId_1 = require("./NewbieCarnivalParamByActivityId"),
    NewbieCarnivalRoleByRoleId_1 = require("./NewbieCarnivalRoleByRoleId"),
    NewbieCarnivalTaskByTaskId_1 = require("./NewbieCarnivalTaskByTaskId"),
    NewbieCarnivalTaskByTaskType_1 = require("./NewbieCarnivalTaskByTaskType"),
    NewbieCarnivalTaskTypeById_1 = require("./NewbieCarnivalTaskTypeById"),
    NewbieCourseAll_1 = require("./NewbieCourseAll"),
    NewbieCourseById_1 = require("./NewbieCourseById"),
    NewbieCourseV2All_1 = require("./NewbieCourseV2All"),
    NewbieCourseV2ById_1 = require("./NewbieCourseV2ById"),
    NewbieMainActRewardByActivityId_1 = require("./NewbieMainActRewardByActivityId"),
    NewbieMainActRewardById_1 = require("./NewbieMainActRewardById"),
    NewbieMainActTabByActivityId_1 = require("./NewbieMainActTabByActivityId"),
    NewbieMainActTabById_1 = require("./NewbieMainActTabById"),
    NewbieMainActTaskAll_1 = require("./NewbieMainActTaskAll"),
    NewbieMainActTaskById_1 = require("./NewbieMainActTaskById"),
    NewbieMainActTaskByTabId_1 = require("./NewbieMainActTaskByTabId"),
    NodeUnlockDefaultById_1 = require("./NodeUnlockDefaultById"),
    NounHandBookAll_1 = require("./NounHandBookAll"),
    NounHandBookById_1 = require("./NounHandBookById"),
    NounHandBookByType_1 = require("./NounHandBookByType"),
    NounTypeAll_1 = require("./NounTypeAll"),
    NounTypeById_1 = require("./NounTypeById"),
    NpcGroupPerformConfigById_1 = require("./NpcGroupPerformConfigById"),
    NpcGroupPerformConfigByRoleIdAndNpcPerformMark_1 = require("./NpcGroupPerformConfigByRoleIdAndNpcPerformMark"),
    NpcGroupPerformConfigByRoleIdAndNpcPerformType_1 = require("./NpcGroupPerformConfigByRoleIdAndNpcPerformType"),
    NpcHeadInfoById_1 = require("./NpcHeadInfoById"),
    NpcSystemBackgroundById_1 = require("./NpcSystemBackgroundById"),
    NpcSystemBackgroundByViewName_1 = require("./NpcSystemBackgroundByViewName"),
    ObservatoryAll_1 = require("./ObservatoryAll"),
    ObservatoryByAreaId_1 = require("./ObservatoryByAreaId"),
    ObservatoryById_1 = require("./ObservatoryById"),
    OccupationConfigById_1 = require("./OccupationConfigById"),
    OccupationConfigLang_1 = require("./OccupationConfigLang"),
    OccupyScoreAll_1 = require("./OccupyScoreAll"),
    OccupyScoreById_1 = require("./OccupyScoreById"),
    OnlineMotorBroadcastByBroadcastGroup_1 = require("./OnlineMotorBroadcastByBroadcastGroup"),
    OnlineMotorBroadcastById_1 = require("./OnlineMotorBroadcastById"),
    OnlineMotorGlobalTaskById_1 = require("./OnlineMotorGlobalTaskById"),
    OnlineMotorLevelAll_1 = require("./OnlineMotorLevelAll"),
    OnlineMotorLevelById_1 = require("./OnlineMotorLevelById"),
    OnlineMotorLevelByInstId_1 = require("./OnlineMotorLevelByInstId"),
    OnlineMotorLevelTaskById_1 = require("./OnlineMotorLevelTaskById"),
    OpenAndCloseViewHotKeyAll_1 = require("./OpenAndCloseViewHotKeyAll"),
    OpenAndCloseViewHotKeyByActionName_1 = require("./OpenAndCloseViewHotKeyByActionName"),
    OpenAndCloseViewHotKeyByInputControllerType_1 = require("./OpenAndCloseViewHotKeyByInputControllerType"),
    OrnamentAll_1 = require("./OrnamentAll"),
    OrnamentById_1 = require("./OrnamentById"),
    OverlayAbpMontageDataById_1 = require("./OverlayAbpMontageDataById"),
    PackageCapacityAll_1 = require("./PackageCapacityAll"),
    PackageCapacityByPackageId_1 = require("./PackageCapacityByPackageId"),
    ParkourChallengeById_1 = require("./ParkourChallengeById"),
    ParkourChallengeByMarkId_1 = require("./ParkourChallengeByMarkId"),
    PassiveSkillById_1 = require("./PassiveSkillById"),
    PayById_1 = require("./PayById"),
    PayByPayIdAndRegion_1 = require("./PayByPayIdAndRegion"),
    PayByRegion_1 = require("./PayByRegion"),
    PayGiftAll_1 = require("./PayGiftAll"),
    PayGiftById_1 = require("./PayGiftById"),
    PayItemAll_1 = require("./PayItemAll"),
    PayItemById_1 = require("./PayItemById"),
    PayShopAll_1 = require("./PayShopAll"),
    PayShopById_1 = require("./PayShopById"),
    PayShopConditionById_1 = require("./PayShopConditionById"),
    PayShopDirectGoodsByGoodsId_1 = require("./PayShopDirectGoodsByGoodsId"),
    PayShopRecommendAll_1 = require("./PayShopRecommendAll"),
    PayShopRecommendById_1 = require("./PayShopRecommendById"),
    PayShopTabByShopId_1 = require("./PayShopTabByShopId"),
    PayShopTabByShopIdAndTabId_1 = require("./PayShopTabByShopIdAndTabId"),
    PbDataPreloadAll_1 = require("./PbDataPreloadAll"),
    PbDataPreloadByMapIdAndPbId_1 = require("./PbDataPreloadByMapIdAndPbId"),
    PcKeyAll_1 = require("./PcKeyAll"),
    PcKeyById_1 = require("./PcKeyById"),
    PcKeyByKeyName_1 = require("./PcKeyByKeyName"),
    PerformanceConditionById_1 = require("./PerformanceConditionById"),
    PerformanceConditionByIdWithZero_1 = require("./PerformanceConditionByIdWithZero"),
    PerformanceLimitByViewName_1 = require("./PerformanceLimitByViewName"),
    PersonProgressCurveAll_1 = require("./PersonProgressCurveAll"),
    PersonProgressCurveById_1 = require("./PersonProgressCurveById"),
    PersonalTipsByFunctionId_1 = require("./PersonalTipsByFunctionId"),
    PersonalTipsById_1 = require("./PersonalTipsById"),
    PhantomBattleActivityByActivityId_1 = require("./PhantomBattleActivityByActivityId"),
    PhantomBattleBadgeAll_1 = require("./PhantomBattleBadgeAll"),
    PhantomBattleBadgeByActivityGroupId_1 = require("./PhantomBattleBadgeByActivityGroupId"),
    PhantomBattleBadgeByGroupId_1 = require("./PhantomBattleBadgeByGroupId"),
    PhantomBattleBadgeById_1 = require("./PhantomBattleBadgeById"),
    PhantomBattleBadgeGroupAll_1 = require("./PhantomBattleBadgeGroupAll"),
    PhantomBattleBadgeGroupByGroupId_1 = require("./PhantomBattleBadgeGroupByGroupId"),
    PhantomBattleBadgeRewardByActivityId_1 = require("./PhantomBattleBadgeRewardByActivityId"),
    PhantomBattleBadgeRewardById_1 = require("./PhantomBattleBadgeRewardById"),
    PhantomBattleBuffById_1 = require("./PhantomBattleBuffById"),
    PhantomBattleCardAll_1 = require("./PhantomBattleCardAll"),
    PhantomBattleCardByActivityId_1 = require("./PhantomBattleCardByActivityId"),
    PhantomBattleCardById_1 = require("./PhantomBattleCardById"),
    PhantomBattleCardEffectById_1 = require("./PhantomBattleCardEffectById"),
    PhantomBattleCardElementById_1 = require("./PhantomBattleCardElementById"),
    PhantomBattleCardFilterAll_1 = require("./PhantomBattleCardFilterAll"),
    PhantomBattleCardFilterById_1 = require("./PhantomBattleCardFilterById"),
    PhantomBattleCardGroupByGroupId_1 = require("./PhantomBattleCardGroupByGroupId"),
    PhantomBattleCardGroupInfoById_1 = require("./PhantomBattleCardGroupInfoById"),
    PhantomBattleCardRewardByActivityId_1 = require("./PhantomBattleCardRewardByActivityId"),
    PhantomBattleCardRewardById_1 = require("./PhantomBattleCardRewardById"),
    PhantomBattleCardRoleAll_1 = require("./PhantomBattleCardRoleAll"),
    PhantomBattleCardRoleByActivityId_1 = require("./PhantomBattleCardRoleByActivityId"),
    PhantomBattleCardRoleById_1 = require("./PhantomBattleCardRoleById"),
    PhantomBattleCardSlotSortAll_1 = require("./PhantomBattleCardSlotSortAll"),
    PhantomBattleCardSlotSortById_1 = require("./PhantomBattleCardSlotSortById"),
    PhantomBattleChallengeByActivityGymId_1 = require("./PhantomBattleChallengeByActivityGymId"),
    PhantomBattleChallengeByActivityId_1 = require("./PhantomBattleChallengeByActivityId"),
    PhantomBattleChallengeByGymId_1 = require("./PhantomBattleChallengeByGymId"),
    PhantomBattleChallengeById_1 = require("./PhantomBattleChallengeById"),
    PhantomBattleChallengeByMapId_1 = require("./PhantomBattleChallengeByMapId"),
    PhantomBattleChallengeByMarkId_1 = require("./PhantomBattleChallengeByMarkId"),
    PhantomBattleDialogById_1 = require("./PhantomBattleDialogById"),
    PhantomBattleEntryById_1 = require("./PhantomBattleEntryById"),
    PhantomBattleFactorAll_1 = require("./PhantomBattleFactorAll"),
    PhantomBattleFactorById_1 = require("./PhantomBattleFactorById"),
    PhantomBattleFourCTaskByCardId_1 = require("./PhantomBattleFourCTaskByCardId"),
    PhantomBattleGymByActivityId_1 = require("./PhantomBattleGymByActivityId"),
    PhantomBattleMapParamAll_1 = require("./PhantomBattleMapParamAll"),
    PhantomBattleMapParamById_1 = require("./PhantomBattleMapParamById"),
    PhantomBattleMapParamByMapId_1 = require("./PhantomBattleMapParamByMapId"),
    PhantomBattleMapParamByMapIdNew_1 = require("./PhantomBattleMapParamByMapIdNew"),
    PhantomBattleMasterLevelAll_1 = require("./PhantomBattleMasterLevelAll"),
    PhantomBattleMasterLevelById_1 = require("./PhantomBattleMasterLevelById"),
    PhantomBattleMasterTitleAll_1 = require("./PhantomBattleMasterTitleAll"),
    PhantomBattleMasterTitleById_1 = require("./PhantomBattleMasterTitleById"),
    PhantomBattleNPCByGroupId_1 = require("./PhantomBattleNPCByGroupId"),
    PhantomBattleNPCById_1 = require("./PhantomBattleNPCById"),
    PhantomBattleSkillById_1 = require("./PhantomBattleSkillById"),
    PhantomBattleTaskByActivityId_1 = require("./PhantomBattleTaskByActivityId"),
    PhantomBattleTaskByTaskId_1 = require("./PhantomBattleTaskByTaskId"),
    PhantomBattleTaskTabById_1 = require("./PhantomBattleTaskTabById"),
    PhantomBattleWeekExpAll_1 = require("./PhantomBattleWeekExpAll"),
    PhantomBattleWeekExpById_1 = require("./PhantomBattleWeekExpById"),
    PhantomBattleWinSeqById_1 = require("./PhantomBattleWinSeqById"),
    PhantomCollectActivityById_1 = require("./PhantomCollectActivityById"),
    PhantomCollectTaskDescById_1 = require("./PhantomCollectTaskDescById"),
    PhantomCustomizeItemByItemId_1 = require("./PhantomCustomizeItemByItemId"),
    PhantomDirectRefiningAll_1 = require("./PhantomDirectRefiningAll"),
    PhantomDirectRefiningById_1 = require("./PhantomDirectRefiningById"),
    PhantomExpItemAll_1 = require("./PhantomExpItemAll"),
    PhantomExpItemByItemId_1 = require("./PhantomExpItemByItemId"),
    PhantomFetterAll_1 = require("./PhantomFetterAll"),
    PhantomFetterById_1 = require("./PhantomFetterById"),
    PhantomFetterGroupAll_1 = require("./PhantomFetterGroupAll"),
    PhantomFetterGroupById_1 = require("./PhantomFetterGroupById"),
    PhantomFetterHandBookAll_1 = require("./PhantomFetterHandBookAll"),
    PhantomFormationById_1 = require("./PhantomFormationById"),
    PhantomGainByActivityId_1 = require("./PhantomGainByActivityId"),
    PhantomGainById_1 = require("./PhantomGainById"),
    PhantomGrowthByGrowthIdAndLevel_1 = require("./PhantomGrowthByGrowthIdAndLevel"),
    PhantomHandBookAll_1 = require("./PhantomHandBookAll"),
    PhantomHandBookById_1 = require("./PhantomHandBookById"),
    PhantomHandBookPageAll_1 = require("./PhantomHandBookPageAll"),
    PhantomItemAll_1 = require("./PhantomItemAll"),
    PhantomItemByItemId_1 = require("./PhantomItemByItemId"),
    PhantomItemByMonsterId_1 = require("./PhantomItemByMonsterId"),
    PhantomItemByParentMonsterId_1 = require("./PhantomItemByParentMonsterId"),
    PhantomLevelByGroupId_1 = require("./PhantomLevelByGroupId"),
    PhantomLevelByGroupIdAndLevel_1 = require("./PhantomLevelByGroupIdAndLevel"),
    PhantomMainPropItemById_1 = require("./PhantomMainPropItemById"),
    PhantomMainPropertyById_1 = require("./PhantomMainPropertyById"),
    PhantomMainPropertyByRandGroupId_1 = require("./PhantomMainPropertyByRandGroupId"),
    PhantomManagePlanConfigAll_1 = require("./PhantomManagePlanConfigAll"),
    PhantomManagePlanConfigById_1 = require("./PhantomManagePlanConfigById"),
    PhantomManagePlanConfigByType_1 = require("./PhantomManagePlanConfigByType"),
    PhantomManagePlanV2All_1 = require("./PhantomManagePlanV2All"),
    PhantomManagePlanV2ByFetterId_1 = require("./PhantomManagePlanV2ByFetterId"),
    PhantomOneKeyEquipAll_1 = require("./PhantomOneKeyEquipAll"),
    PhantomOneKeyEquipById_1 = require("./PhantomOneKeyEquipById"),
    PhantomQualityByQuality_1 = require("./PhantomQualityByQuality"),
    PhantomRarityAll_1 = require("./PhantomRarityAll"),
    PhantomRarityByRare_1 = require("./PhantomRarityByRare"),
    PhantomSkillById_1 = require("./PhantomSkillById"),
    PhantomSkillByPhantomSkillId_1 = require("./PhantomSkillByPhantomSkillId"),
    PhantomSubPropertyById_1 = require("./PhantomSubPropertyById"),
    PhantomSubPropertyByPropId_1 = require("./PhantomSubPropertyByPropId"),
    PhantomVicePolishConfigAll_1 = require("./PhantomVicePolishConfigAll"),
    PhantomVicePolishConfigByPropCount_1 = require("./PhantomVicePolishConfigByPropCount"),
    PhantomWildItemAll_1 = require("./PhantomWildItemAll"),
    PhantomWildItemByItemId_1 = require("./PhantomWildItemByItemId"),
    PhaseOfMoonAll_1 = require("./PhaseOfMoonAll"),
    PhaseOfMoonById_1 = require("./PhaseOfMoonById"),
    PhoneInputTimeAll_1 = require("./PhoneInputTimeAll"),
    PhoneInputTimeById_1 = require("./PhoneInputTimeById"),
    PhoneMessageAttachmentById_1 = require("./PhoneMessageAttachmentById"),
    PhoneTipShowListAll_1 = require("./PhoneTipShowListAll"),
    PhoneTipShowListByDungeonSubType_1 = require("./PhoneTipShowListByDungeonSubType"),
    PhonographAlbumAll_1 = require("./PhonographAlbumAll"),
    PhonographAlbumById_1 = require("./PhonographAlbumById"),
    PhonographMusicAll_1 = require("./PhonographMusicAll"),
    PhonographMusicById_1 = require("./PhonographMusicById"),
    PhotoCollectionAll_1 = require("./PhotoCollectionAll"),
    PhotoCollectionById_1 = require("./PhotoCollectionById"),
    PhotoDropDownById_1 = require("./PhotoDropDownById"),
    PhotoDropDownBySetupType_1 = require("./PhotoDropDownBySetupType"),
    PhotoFightActivityAll_1 = require("./PhotoFightActivityAll"),
    PhotoFightActivityById_1 = require("./PhotoFightActivityById"),
    PhotoFightActivityByInstId_1 = require("./PhotoFightActivityByInstId"),
    PhotoFightActivityGroupAll_1 = require("./PhotoFightActivityGroupAll"),
    PhotoFightActivityGroupByActivityId_1 = require("./PhotoFightActivityGroupByActivityId"),
    PhotoFightRewardAll_1 = require("./PhotoFightRewardAll"),
    PhotoFightRewardByActivityId_1 = require("./PhotoFightRewardByActivityId"),
    PhotoFightRewardTabAll_1 = require("./PhotoFightRewardTabAll"),
    PhotoFightRewardTabByActivityId_1 = require("./PhotoFightRewardTabByActivityId"),
    PhotoFilterAll_1 = require("./PhotoFilterAll"),
    PhotoFilterById_1 = require("./PhotoFilterById"),
    PhotoMemoryActivityById_1 = require("./PhotoMemoryActivityById"),
    PhotoMemoryCollectById_1 = require("./PhotoMemoryCollectById"),
    PhotoMemoryCollectByTopicID_1 = require("./PhotoMemoryCollectByTopicID"),
    PhotoMemoryTopicAll_1 = require("./PhotoMemoryTopicAll"),
    PhotoMemoryTopicById_1 = require("./PhotoMemoryTopicById"),
    PhotoMontageById_1 = require("./PhotoMontageById"),
    PhotoMontageByRoleId_1 = require("./PhotoMontageByRoleId"),
    PhotoMontageByRoleIdAndMainAnimInstanceType_1 = require("./PhotoMontageByRoleIdAndMainAnimInstanceType"),
    PhotoMontageByRoleIdAndSort_1 = require("./PhotoMontageByRoleIdAndSort"),
    PhotoMontageBySkinIdAndMainAnimInstanceType_1 = require("./PhotoMontageBySkinIdAndMainAnimInstanceType"),
    PhotoSetupAll_1 = require("./PhotoSetupAll"),
    PhotoSetupByValueType_1 = require("./PhotoSetupByValueType"),
    PhotographHandBookAll_1 = require("./PhotographHandBookAll"),
    PhotographHandBookById_1 = require("./PhotographHandBookById"),
    PhotographHandBookByType_1 = require("./PhotographHandBookByType"),
    PhysicsAssetConfigById_1 = require("./PhysicsAssetConfigById"),
    PhysicsAssetConfigByIdWithDefaultId_1 = require("./PhysicsAssetConfigByIdWithDefaultId"),
    PinballActivityByActivityId_1 = require("./PinballActivityByActivityId"),
    PinballAttrAll_1 = require("./PinballAttrAll"),
    PinballAttrById_1 = require("./PinballAttrById"),
    PinballAvgStyleConfigById_1 = require("./PinballAvgStyleConfigById"),
    PinballBdConfigById_1 = require("./PinballBdConfigById"),
    PinballBuffConfigAll_1 = require("./PinballBuffConfigAll"),
    PinballBuffConfigById_1 = require("./PinballBuffConfigById"),
    PinballChapterConfigById_1 = require("./PinballChapterConfigById"),
    PinballClassConfigById_1 = require("./PinballClassConfigById"),
    PinballCommonItemById_1 = require("./PinballCommonItemById"),
    PinballCreatureAll_1 = require("./PinballCreatureAll"),
    PinballCreatureById_1 = require("./PinballCreatureById"),
    PinballDailyConfigAll_1 = require("./PinballDailyConfigAll"),
    PinballDailyConfigById_1 = require("./PinballDailyConfigById"),
    PinballDamageAll_1 = require("./PinballDamageAll"),
    PinballDamageById_1 = require("./PinballDamageById"),
    PinballDeathrattleById_1 = require("./PinballDeathrattleById"),
    PinballEffectById_1 = require("./PinballEffectById"),
    PinballEntityTestById_1 = require("./PinballEntityTestById"),
    PinballEntityTestByMapId_1 = require("./PinballEntityTestByMapId"),
    PinballLevelConfigById_1 = require("./PinballLevelConfigById"),
    PinballLevelConfigByShowRoleId_1 = require("./PinballLevelConfigByShowRoleId"),
    PinballLevelTargetById_1 = require("./PinballLevelTargetById"),
    PinballMonsterById_1 = require("./PinballMonsterById"),
    PinballMonsterBySubTypeId_1 = require("./PinballMonsterBySubTypeId"),
    PinballMonsterAttrAll_1 = require("./PinballMonsterAttrAll"),
    PinballMonsterAttrById_1 = require("./PinballMonsterAttrById"),
    PinballMonsterRiskTypeById_1 = require("./PinballMonsterRiskTypeById"),
    PinballMonsterSkillDisplayById_1 = require("./PinballMonsterSkillDisplayById"),
    PinballMonsterTypeById_1 = require("./PinballMonsterTypeById"),
    PinballPropertyIndexById_1 = require("./PinballPropertyIndexById"),
    PinballRankAll_1 = require("./PinballRankAll"),
    PinballRankById_1 = require("./PinballRankById"),
    PinballRankByTower_1 = require("./PinballRankByTower"),
    PinballRoleConfigAll_1 = require("./PinballRoleConfigAll"),
    PinballRoleConfigByActivityId_1 = require("./PinballRoleConfigByActivityId"),
    PinballRoleConfigById_1 = require("./PinballRoleConfigById"),
    PinballRoleLevelConfigByGroupId_1 = require("./PinballRoleLevelConfigByGroupId"),
    PinballRoleLevelConfigByGroupIdAndLevel_1 = require("./PinballRoleLevelConfigByGroupIdAndLevel"),
    PinballRoleLevelConfigById_1 = require("./PinballRoleLevelConfigById"),
    PinballSkillDisplayConfigById_1 = require("./PinballSkillDisplayConfigById"),
    PinballSpawnConfigById_1 = require("./PinballSpawnConfigById"),
    PinballTaskAll_1 = require("./PinballTaskAll"),
    PinballTaskById_1 = require("./PinballTaskById"),
    PinballWaveConfigById_1 = require("./PinballWaveConfigById"),
    PinballWaveConfigByLevel_1 = require("./PinballWaveConfigByLevel"),
    PinballWeaponAttrById_1 = require("./PinballWeaponAttrById"),
    PinballWeaponConfigById_1 = require("./PinballWeaponConfigById"),
    PinballWeaponMainEntryById_1 = require("./PinballWeaponMainEntryById"),
    PinballWeaponQualityById_1 = require("./PinballWeaponQualityById"),
    PinballWeaponSubEntryById_1 = require("./PinballWeaponSubEntryById"),
    PinballWeaponTypeById_1 = require("./PinballWeaponTypeById"),
    PinballWorldConfigById_1 = require("./PinballWorldConfigById"),
    PinballWorldConfigByMapId_1 = require("./PinballWorldConfigByMapId"),
    PlatformIconById_1 = require("./PlatformIconById"),
    PlayStationActivityConfigAll_1 = require("./PlayStationActivityConfigAll"),
    PlayStationStaticActivityAll_1 = require("./PlayStationStaticActivityAll"),
    PlayerExpAll_1 = require("./PlayerExpAll"),
    PlayerExpByPlayerLevel_1 = require("./PlayerExpByPlayerLevel"),
    PlayerExpByPlayerLevelArea_1 = require("./PlayerExpByPlayerLevelArea"),
    PlayerHeadReAll_1 = require("./PlayerHeadReAll"),
    PlayerHeadReById_1 = require("./PlayerHeadReById"),
    PlayerStateRestrictionById_1 = require("./PlayerStateRestrictionById"),
    PlayerTitleAll_1 = require("./PlayerTitleAll"),
    PlayerTitleById_1 = require("./PlayerTitleById"),
    PlotAudioById_1 = require("./PlotAudioById"),
    PlotGuestByGuestID_1 = require("./PlotGuestByGuestID"),
    PlotHandBookConfigAll_1 = require("./PlotHandBookConfigAll"),
    PlotHandBookConfigByQuestId_1 = require("./PlotHandBookConfigByQuestId"),
    PlotReferenceById_1 = require("./PlotReferenceById"),
    PlotTypeAll_1 = require("./PlotTypeAll"),
    PlotTypeById_1 = require("./PlotTypeById"),
    PopularityAll_1 = require("./PopularityAll"),
    PreHeatTaskActivityById_1 = require("./PreHeatTaskActivityById"),
    PreOpenDetectionAll_1 = require("./PreOpenDetectionAll"),
    PreOpenDetectionById_1 = require("./PreOpenDetectionById"),
    PrefabConfigById_1 = require("./PrefabConfigById"),
    PrefabRichTextDataById_1 = require("./PrefabRichTextDataById"),
    PrefabTextItemAll_1 = require("./PrefabTextItemAll"),
    PrefabTextItemByItemId_1 = require("./PrefabTextItemByItemId"),
    PrefabTextItemByPrefabPathHash_1 = require("./PrefabTextItemByPrefabPathHash"),
    PreheatBonusAll_1 = require("./PreheatBonusAll"),
    PreheatBonusById_1 = require("./PreheatBonusById"),
    PreheatQuestTextAll_1 = require("./PreheatQuestTextAll"),
    PreheatQuestTextById_1 = require("./PreheatQuestTextById"),
    PreheatSignReAll_1 = require("./PreheatSignReAll"),
    PreheatSignReById_1 = require("./PreheatSignReById"),
    PreheatVoteAll_1 = require("./PreheatVoteAll"),
    PreheatVoteById_1 = require("./PreheatVoteById"),
    PreviewItemAll_1 = require("./PreviewItemAll"),
    PreviewItemById_1 = require("./PreviewItemById"),
    ProjectorPatternById_1 = require("./ProjectorPatternById"),
    PropRewardConfById_1 = require("./PropRewardConfById"),
    PropertyIndexAll_1 = require("./PropertyIndexAll"),
    PropertyIndexById_1 = require("./PropertyIndexById"),
    PsFeedbackAll_1 = require("./PsFeedbackAll"),
    PsFeedbackById_1 = require("./PsFeedbackById"),
    PunishReportById_1 = require("./PunishReportById"),
    QteInputActionMappingAll_1 = require("./QteInputActionMappingAll"),
    QteInputActionMappingByQteInputActionId_1 = require("./QteInputActionMappingByQteInputActionId"),
    QteInputActionMappingByQteInputActionName_1 = require("./QteInputActionMappingByQteInputActionName"),
    QualityIconTagById_1 = require("./QualityIconTagById"),
    QualityInfoAll_1 = require("./QualityInfoAll"),
    QualityInfoById_1 = require("./QualityInfoById"),
    QuestById_1 = require("./QuestById"),
    QuestBranchComponentGroupById_1 = require("./QuestBranchComponentGroupById"),
    QuestBranchConfigById_1 = require("./QuestBranchConfigById"),
    QuestBranchPageConfigById_1 = require("./QuestBranchPageConfigById"),
    QuestChapterById_1 = require("./QuestChapterById"),
    QuestComponentStatusTypeById_1 = require("./QuestComponentStatusTypeById"),
    QuestDataById_1 = require("./QuestDataById"),
    QuestMainTypeById_1 = require("./QuestMainTypeById"),
    QuestNodeDataByKey_1 = require("./QuestNodeDataByKey"),
    QuestRefMapBlockConfigAll_1 = require("./QuestRefMapBlockConfigAll"),
    QuestRefMapBlockConfigByQuestId_1 = require("./QuestRefMapBlockConfigByQuestId"),
    QuestRefVideoConfigAll_1 = require("./QuestRefVideoConfigAll"),
    QuestResourceWhiteAll_1 = require("./QuestResourceWhiteAll"),
    QuestReviewEntryAll_1 = require("./QuestReviewEntryAll"),
    QuestReviewEntryById_1 = require("./QuestReviewEntryById"),
    QuestReviewLineById_1 = require("./QuestReviewLineById"),
    QuestReviewNodeById_1 = require("./QuestReviewNodeById"),
    QuestReviewNodeByQuestLine_1 = require("./QuestReviewNodeByQuestLine"),
    QuestReviewTabById_1 = require("./QuestReviewTabById"),
    QuestReviewTreeById_1 = require("./QuestReviewTreeById"),
    QuestTagById_1 = require("./QuestTagById"),
    QuestTimeComponentConfigById_1 = require("./QuestTimeComponentConfigById"),
    QuestTimePointConfigAll_1 = require("./QuestTimePointConfigAll"),
    QuestTimePointConfigById_1 = require("./QuestTimePointConfigById"),
    QuestTrackingConfigAll_1 = require("./QuestTrackingConfigAll"),
    QuestTrackingConfigById_1 = require("./QuestTrackingConfigById"),
    QuestTreeChapterAll_1 = require("./QuestTreeChapterAll"),
    QuestTreeChapterById_1 = require("./QuestTreeChapterById"),
    QuestTreeCustomJumpConfigAll_1 = require("./QuestTreeCustomJumpConfigAll"),
    QuestTreeCustomJumpConfigByQuestIdAndType_1 = require("./QuestTreeCustomJumpConfigByQuestIdAndType"),
    QuestTreeNodeByChapterId_1 = require("./QuestTreeNodeByChapterId"),
    QuestTreeNodeById_1 = require("./QuestTreeNodeById"),
    QuestTreeNodeUnlockById_1 = require("./QuestTreeNodeUnlockById"),
    QuestTypeAll_1 = require("./QuestTypeAll"),
    QuestTypeById_1 = require("./QuestTypeById"),
    QuestTypeByMainId_1 = require("./QuestTypeByMainId"),
    QuickChatAll_1 = require("./QuickChatAll"),
    QuickHackDeviceById_1 = require("./QuickHackDeviceById"),
    QuickHackSkillById_1 = require("./QuickHackSkillById"),
    RacingBetConversionRateById_1 = require("./RacingBetConversionRateById"),
    RacingBetConversionRateBySeasonId_1 = require("./RacingBetConversionRateBySeasonId"),
    RacingBetMapPointById_1 = require("./RacingBetMapPointById"),
    RacingBetMapPointBySeasonId_1 = require("./RacingBetMapPointBySeasonId"),
    RacingBetRankOpenTimeById_1 = require("./RacingBetRankOpenTimeById"),
    RacingBetsBulletScreenById_1 = require("./RacingBetsBulletScreenById"),
    RacingBetsBulletScreenBySeasonId_1 = require("./RacingBetsBulletScreenBySeasonId"),
    RacingBetsGroupMatchById_1 = require("./RacingBetsGroupMatchById"),
    RacingBetsGroupMatchBySeasonId_1 = require("./RacingBetsGroupMatchBySeasonId"),
    RacingBetsLegMatchesById_1 = require("./RacingBetsLegMatchesById"),
    RacingBetsLegMatchesByMatchId_1 = require("./RacingBetsLegMatchesByMatchId"),
    RacingBetsMatchById_1 = require("./RacingBetsMatchById"),
    RacingBetsMatchBySeasonId_1 = require("./RacingBetsMatchBySeasonId"),
    RacingBetsOrganById_1 = require("./RacingBetsOrganById"),
    RacingBetsRewardById_1 = require("./RacingBetsRewardById"),
    RacingBetsRewardBySeasonId_1 = require("./RacingBetsRewardBySeasonId"),
    RacingBetsRuleTextPoolById_1 = require("./RacingBetsRuleTextPoolById"),
    RacingBetsRuleTextPoolBySeasonId_1 = require("./RacingBetsRuleTextPoolBySeasonId"),
    RacingBetsSeasonById_1 = require("./RacingBetsSeasonById"),
    RacingBettingGearById_1 = require("./RacingBettingGearById"),
    RacingBettingGearBySeasonId_1 = require("./RacingBettingGearBySeasonId"),
    RandomPlotById_1 = require("./RandomPlotById"),
    RandomPlotTriggerByTriggerGroupId_1 = require("./RandomPlotTriggerByTriggerGroupId"),
    RealmBetweenAreaByActivityId_1 = require("./RealmBetweenAreaByActivityId"),
    RealmBetweenAreaById_1 = require("./RealmBetweenAreaById"),
    RealmBetweenChallengeAll_1 = require("./RealmBetweenChallengeAll"),
    RealmBetweenChallengeById_1 = require("./RealmBetweenChallengeById"),
    RealmBetweenConfigByActivityId_1 = require("./RealmBetweenConfigByActivityId"),
    RealmBetweenLevelExpByActivityId_1 = require("./RealmBetweenLevelExpByActivityId"),
    RealmBetweenLevelExpById_1 = require("./RealmBetweenLevelExpById"),
    RealmBetweenPhantomGainByActivityId_1 = require("./RealmBetweenPhantomGainByActivityId"),
    RealmBetweenPhantomGainById_1 = require("./RealmBetweenPhantomGainById"),
    RealmBetweenTaskByActivityId_1 = require("./RealmBetweenTaskByActivityId"),
    RealmBetweenTaskByTaskId_1 = require("./RealmBetweenTaskByTaskId"),
    RecallConfigByRecallId_1 = require("./RecallConfigByRecallId"),
    RecommendPackAll_1 = require("./RecommendPackAll"),
    RecordConfigById_1 = require("./RecordConfigById"),
    RedDotByRelativeName_1 = require("./RedDotByRelativeName"),
    RefResourceQuestListAll_1 = require("./RefResourceQuestListAll"),
    RefResourceQuestListByBitId_1 = require("./RefResourceQuestListByBitId"),
    RefineRecommendAll_1 = require("./RefineRecommendAll"),
    RefineRecommendByCost_1 = require("./RefineRecommendByCost"),
    RegressBaseAll_1 = require("./RegressBaseAll"),
    RegressBaseByEntryType_1 = require("./RegressBaseByEntryType"),
    RegressBonusRewardAll_1 = require("./RegressBonusRewardAll"),
    RegressBonusRewardByGrade_1 = require("./RegressBonusRewardByGrade"),
    RegressBonusRewardByIdAndGrade_1 = require("./RegressBonusRewardByIdAndGrade"),
    RegressDisposableRewardById_1 = require("./RegressDisposableRewardById"),
    RegressDoubleDropAll_1 = require("./RegressDoubleDropAll"),
    RegressDoubleDropByGrade_1 = require("./RegressDoubleDropByGrade"),
    RegressDoubleDropById_1 = require("./RegressDoubleDropById"),
    RegressEntryAll_1 = require("./RegressEntryAll"),
    RegressEntryByEntryType_1 = require("./RegressEntryByEntryType"),
    RegressInvestigationAll_1 = require("./RegressInvestigationAll"),
    RegressInvestigationByInvestigationTypeAndIfGlobal_1 = require(
        "./RegressInvestigationByInvestigationTypeAndIfGlobal"),
    RegressQuestAll_1 = require("./RegressQuestAll"),
    RegressQuestById_1 = require("./RegressQuestById"),
    RegressRecommendAll_1 = require("./RegressRecommendAll"),
    RegressRecommendByActivityGroup_1 = require("./RegressRecommendByActivityGroup"),
    RegressRecommendById_1 = require("./RegressRecommendById"),
    RegressRecommendByType_1 = require("./RegressRecommendByType"),
    RegressRewardsById_1 = require("./RegressRewardsById"),
    RegressSignRewardAll_1 = require("./RegressSignRewardAll"),
    RegressSignRewardByGradeAndActivityId_1 = require("./RegressSignRewardByGradeAndActivityId"),
    RegressTrialRoleAll_1 = require("./RegressTrialRoleAll"),
    RegressTrialRoleByActivityId_1 = require("./RegressTrialRoleByActivityId"),
    RegressTrialRoleById_1 = require("./RegressTrialRoleById"),
    ReignsById_1 = require("./ReignsById"),
    ReignsCardById_1 = require("./ReignsCardById"),
    ReportPlayerInfoAll_1 = require("./ReportPlayerInfoAll"),
    ResElementLevelGainByTargetType_1 = require("./ResElementLevelGainByTargetType"),
    ResonantChainByGroupId_1 = require("./ResonantChainByGroupId"),
    ResonantChainByGroupIdAndGroupIndex_1 = require("./ResonantChainByGroupIdAndGroupIndex"),
    ResonantChainByGroupIdAndNodeType_1 = require("./ResonantChainByGroupIdAndNodeType"),
    ResonantChainById_1 = require("./ResonantChainById"),
    ReviveById_1 = require("./ReviveById"),
    RewardConfigById_1 = require("./RewardConfigById"),
    RewardViewFromSourceAll_1 = require("./RewardViewFromSourceAll"),
    RewardViewFromSourceBySourceId_1 = require("./RewardViewFromSourceBySourceId"),
    RhythmActivityByActivityId_1 = require("./RhythmActivityByActivityId"),
    RhythmActivityById_1 = require("./RhythmActivityById"),
    RhythmBgById_1 = require("./RhythmBgById"),
    RhythmEffectById_1 = require("./RhythmEffectById"),
    RhythmRoleAll_1 = require("./RhythmRoleAll"),
    RhythmRoleById_1 = require("./RhythmRoleById"),
    RhythmShipActionAll_1 = require("./RhythmShipActionAll"),
    RhythmShipActionById_1 = require("./RhythmShipActionById"),
    RhythmShipLevelAll_1 = require("./RhythmShipLevelAll"),
    RhythmShipLevelById_1 = require("./RhythmShipLevelById"),
    RhythmShipLevelByPlanet_1 = require("./RhythmShipLevelByPlanet"),
    RhythmShipPlanetAll_1 = require("./RhythmShipPlanetAll"),
    RhythmShipPlanetById_1 = require("./RhythmShipPlanetById"),
    RhythmShipPlanetByType_1 = require("./RhythmShipPlanetByType"),
    RhythmSubLevelById_1 = require("./RhythmSubLevelById"),
    RhythmSubLevelByLevelId_1 = require("./RhythmSubLevelByLevelId"),
    RhythmTaskByActivityIdAndTaskTab_1 = require("./RhythmTaskByActivityIdAndTaskTab"),
    RhythmTaskByActivityIdAndTaskType_1 = require("./RhythmTaskByActivityIdAndTaskType"),
    RhythmTaskById_1 = require("./RhythmTaskById"),
    RhythmTaskTabById_1 = require("./RhythmTaskTabById"),
    RiskHarvestActivityInfoByActivityId_1 = require("./RiskHarvestActivityInfoByActivityId"),
    RiskHarvestArtifactAll_1 = require("./RiskHarvestArtifactAll"),
    RiskHarvestArtifactById_1 = require("./RiskHarvestArtifactById"),
    RiskHarvestBuffGroupAll_1 = require("./RiskHarvestBuffGroupAll"),
    RiskHarvestBuffGroupByActivityId_1 = require("./RiskHarvestBuffGroupByActivityId"),
    RiskHarvestBuffGroupById_1 = require("./RiskHarvestBuffGroupById"),
    RiskHarvestBuffRewardAll_1 = require("./RiskHarvestBuffRewardAll"),
    RiskHarvestBuffRewardById_1 = require("./RiskHarvestBuffRewardById"),
    RiskHarvestDifficultyById_1 = require("./RiskHarvestDifficultyById"),
    RiskHarvestInstAll_1 = require("./RiskHarvestInstAll"),
    RiskHarvestInstByActivityId_1 = require("./RiskHarvestInstByActivityId"),
    RiskHarvestInstById_1 = require("./RiskHarvestInstById"),
    RiskHarvestInstByInstanceID_1 = require("./RiskHarvestInstByInstanceID"),
    RiskHarvestScoreRewardAll_1 = require("./RiskHarvestScoreRewardAll"),
    RiskHarvestScoreRewardByActivityId_1 = require("./RiskHarvestScoreRewardByActivityId"),
    RiskHarvestScoreRewardById_1 = require("./RiskHarvestScoreRewardById"),
    RoadBookAreaByActivityId_1 = require("./RoadBookAreaByActivityId"),
    RoadBookAreaById_1 = require("./RoadBookAreaById"),
    RoadBookConfigByActivityId_1 = require("./RoadBookConfigByActivityId"),
    RoadBookLevelExpByActivityId_1 = require("./RoadBookLevelExpByActivityId"),
    RoadBookLevelExpById_1 = require("./RoadBookLevelExpById"),
    RoadBookPhantomGainByActivityId_1 = require("./RoadBookPhantomGainByActivityId"),
    RoadBookPhantomGainById_1 = require("./RoadBookPhantomGainById"),
    RoadBookTaskByActivityId_1 = require("./RoadBookTaskByActivityId"),
    RoadBookTaskByTaskId_1 = require("./RoadBookTaskByTaskId"),
    RoadZoneConfigAll_1 = require("./RoadZoneConfigAll"),
    RoadZoneConfigByMapId_1 = require("./RoadZoneConfigByMapId"),
    RogueActivityById_1 = require("./RogueActivityById"),
    RogueAffixById_1 = require("./RogueAffixById"),
    RogueBossInstanceById_1 = require("./RogueBossInstanceById"),
    RogueBuffPoolById_1 = require("./RogueBuffPoolById"),
    RogueCharacterById_1 = require("./RogueCharacterById"),
    RogueCharacterBuffById_1 = require("./RogueCharacterBuffById"),
    RogueCurrencyById_1 = require("./RogueCurrencyById"),
    RogueEffectById_1 = require("./RogueEffectById"),
    RogueEventById_1 = require("./RogueEventById"),
    RogueHotEntryById_1 = require("./RogueHotEntryById"),
    RogueHotEntryGroupByGroupId_1 = require("./RogueHotEntryGroupByGroupId"),
    RogueHotEntryOverviewById_1 = require("./RogueHotEntryOverviewById"),
    RogueHotEntryTypeById_1 = require("./RogueHotEntryTypeById"),
    RogueInstByInstId_1 = require("./RogueInstByInstId"),
    RogueLimitTimeRewardById_1 = require("./RogueLimitTimeRewardById"),
    RogueParamById_1 = require("./RogueParamById"),
    RoguePokemonById_1 = require("./RoguePokemonById"),
    RoguePopularEntrieArgAll_1 = require("./RoguePopularEntrieArgAll"),
    RoguePopularEntrieArgById_1 = require("./RoguePopularEntrieArgById"),
    RoguePopularEntrieArgBySeasonIdAndInstId_1 = require("./RoguePopularEntrieArgBySeasonIdAndInstId"),
    RogueQualityConfigById_1 = require("./RogueQualityConfigById"),
    RogueResAffixById_1 = require("./RogueResAffixById"),
    RogueResBondAll_1 = require("./RogueResBondAll"),
    RogueResBondById_1 = require("./RogueResBondById"),
    RogueResBondLvByLv_1 = require("./RogueResBondLvByLv"),
    RogueResBondRoleAll_1 = require("./RogueResBondRoleAll"),
    RogueResBondRoleByRoleId_1 = require("./RogueResBondRoleByRoleId"),
    RogueResBuffPoolById_1 = require("./RogueResBuffPoolById"),
    RogueResCharacterById_1 = require("./RogueResCharacterById"),
    RogueResCharacterBuffById_1 = require("./RogueResCharacterBuffById"),
    RogueResCollectionAll_1 = require("./RogueResCollectionAll"),
    RogueResCollectionById_1 = require("./RogueResCollectionById"),
    RogueResCollectionByIdKey_1 = require("./RogueResCollectionByIdKey"),
    RogueResCollectionByIndex_1 = require("./RogueResCollectionByIndex"),
    RogueResCollectionRuleById_1 = require("./RogueResCollectionRuleById"),
    RogueResCurrencyById_1 = require("./RogueResCurrencyById"),
    RogueResDungeonConfigById_1 = require("./RogueResDungeonConfigById"),
    RogueResEffectById_1 = require("./RogueResEffectById"),
    RogueResEffectTagById_1 = require("./RogueResEffectTagById"),
    RogueResEndAll_1 = require("./RogueResEndAll"),
    RogueResEndById_1 = require("./RogueResEndById"),
    RogueResEndAwardById_1 = require("./RogueResEndAwardById"),
    RogueResEventById_1 = require("./RogueResEventById"),
    RogueResEventBgById_1 = require("./RogueResEventBgById"),
    RogueResEventBgmById_1 = require("./RogueResEventBgmById"),
    RogueResEventCueByType_1 = require("./RogueResEventCueByType"),
    RogueResEventPlotByPlotId_1 = require("./RogueResEventPlotByPlotId"),
    RogueResEventStepById_1 = require("./RogueResEventStepById"),
    RogueResGlobalParamAll_1 = require("./RogueResGlobalParamAll"),
    RogueResGridEventById_1 = require("./RogueResGridEventById"),
    RogueResGridExploreByInstId_1 = require("./RogueResGridExploreByInstId"),
    RogueResGridMapTypeById_1 = require("./RogueResGridMapTypeById"),
    RogueResInstGridById_1 = require("./RogueResInstGridById"),
    RogueResMoodRuleById_1 = require("./RogueResMoodRuleById"),
    RogueResPokemonById_1 = require("./RogueResPokemonById"),
    RogueResQualityConfigById_1 = require("./RogueResQualityConfigById"),
    RogueResRoomPoolById_1 = require("./RogueResRoomPoolById"),
    RogueResRoomTypeById_1 = require("./RogueResRoomTypeById"),
    RogueResSkillLvRuleAll_1 = require("./RogueResSkillLvRuleAll"),
    RogueResSortById_1 = require("./RogueResSortById"),
    RogueResSynergyTypeAll_1 = require("./RogueResSynergyTypeAll"),
    RogueResSynergyTypeById_1 = require("./RogueResSynergyTypeById"),
    RogueResTalentTreeAll_1 = require("./RogueResTalentTreeAll"),
    RogueResTalentTreeById_1 = require("./RogueResTalentTreeById"),
    RogueResTalentTreeDescById_1 = require("./RogueResTalentTreeDescById"),
    RogueResTaskById_1 = require("./RogueResTaskById"),
    RogueResTaskThemeById_1 = require("./RogueResTaskThemeById"),
    RogueResTeamLvRuleAll_1 = require("./RogueResTeamLvRuleAll"),
    RogueResThemeAll_1 = require("./RogueResThemeAll"),
    RogueResThemeById_1 = require("./RogueResThemeById"),
    RogueRoomPoolById_1 = require("./RogueRoomPoolById"),
    RogueRoomShowConfigById_1 = require("./RogueRoomShowConfigById"),
    RogueRoomTypeById_1 = require("./RogueRoomTypeById"),
    RogueSeasonAll_1 = require("./RogueSeasonAll"),
    RogueSeasonById_1 = require("./RogueSeasonById"),
    RogueSeasonRewardBySeasonId_1 = require("./RogueSeasonRewardBySeasonId"),
    RogueSkillById_1 = require("./RogueSkillById"),
    RogueTalentTreeAll_1 = require("./RogueTalentTreeAll"),
    RogueTalentTreeById_1 = require("./RogueTalentTreeById"),
    RogueTalentTreeDescById_1 = require("./RogueTalentTreeDescById"),
    RogueTokenBySeasonId_1 = require("./RogueTokenBySeasonId"),
    RogueTowerById_1 = require("./RogueTowerById"),
    RogueTowerBuffById_1 = require("./RogueTowerBuffById"),
    RogueWeekQualityConfigAll_1 = require("./RogueWeekQualityConfigAll"),
    RogueWeekQualityConfigById_1 = require("./RogueWeekQualityConfigById"),
    RogueWeekTagById_1 = require("./RogueWeekTagById"),
    RogueWeeklyBFAll_1 = require("./RogueWeeklyBFAll"),
    RogueWeeklyBFById_1 = require("./RogueWeeklyBFById"),
    RogueWeeklyBuffPoolAll_1 = require("./RogueWeeklyBuffPoolAll"),
    RogueWeeklyBuffPoolById_1 = require("./RogueWeeklyBuffPoolById"),
    RogueWeeklyBuffPoolByRelatedArtifactId_1 = require("./RogueWeeklyBuffPoolByRelatedArtifactId"),
    RogueWeeklyCycleById_1 = require("./RogueWeeklyCycleById"),
    RogueWeeklyParamAll_1 = require("./RogueWeeklyParamAll"),
    RogueWeeklyParamById_1 = require("./RogueWeeklyParamById"),
    RogueWeeklyRewardByCycleId_1 = require("./RogueWeeklyRewardByCycleId"),
    RogueWeeklyRewardById_1 = require("./RogueWeeklyRewardById"),
    RogueWeeklyRoomPoolAll_1 = require("./RogueWeeklyRoomPoolAll"),
    RogueWeeklyRoomPoolById_1 = require("./RogueWeeklyRoomPoolById"),
    RogueWeeklyRoomTypeAll_1 = require("./RogueWeeklyRoomTypeAll"),
    RogueWeeklyRoomTypeById_1 = require("./RogueWeeklyRoomTypeById"),
    RogueWhiteCatById_1 = require("./RogueWhiteCatById"),
    RogueWhiteCatBossRewardById_1 = require("./RogueWhiteCatBossRewardById"),
    RogueWhiteCatInstById_1 = require("./RogueWhiteCatInstById"),
    RogueWhiteCatRewardById_1 = require("./RogueWhiteCatRewardById"),
    RoleAnimAudioByRoleId_1 = require("./RoleAnimAudioByRoleId"),
    RoleAudioRulesById_1 = require("./RoleAudioRulesById"),
    RoleBattleViewInfoAll_1 = require("./RoleBattleViewInfoAll"),
    RoleBattleViewInfoById_1 = require("./RoleBattleViewInfoById"),
    RoleBeHitMapAll_1 = require("./RoleBeHitMapAll"),
    RoleBeHitMapById_1 = require("./RoleBeHitMapById"),
    RoleBirthdayAll_1 = require("./RoleBirthdayAll"),
    RoleBirthdayById_1 = require("./RoleBirthdayById"),
    RoleBodyById_1 = require("./RoleBodyById"),
    RoleBreachByBreachGroupId_1 = require("./RoleBreachByBreachGroupId"),
    RoleBreachByBreachGroupIdAndBreachLevel_1 = require("./RoleBreachByBreachGroupIdAndBreachLevel"),
    RoleDescriptionById_1 = require("./RoleDescriptionById"),
    RoleDevCulProjectConfigAll_1 = require("./RoleDevCulProjectConfigAll"),
    RoleDevCulProjectConfigById_1 = require("./RoleDevCulProjectConfigById"),
    RoleDevCultivateProjectAll_1 = require("./RoleDevCultivateProjectAll"),
    RoleDevCultivateProjectByProjectProjectId_1 = require("./RoleDevCultivateProjectByProjectProjectId"),
    RoleDevItemJumpGroupAll_1 = require("./RoleDevItemJumpGroupAll"),
    RoleDevItemJumpGroupByItemId_1 = require("./RoleDevItemJumpGroupByItemId"),
    RoleDevLevelLimitAll_1 = require("./RoleDevLevelLimitAll"),
    RoleDevLevelLimitByProjectNum_1 = require("./RoleDevLevelLimitByProjectNum"),
    RoleDevPhantomJumpGroupAll_1 = require("./RoleDevPhantomJumpGroupAll"),
    RoleDevPhantomJumpGroupByPhantomId_1 = require("./RoleDevPhantomJumpGroupByPhantomId"),
    RoleDevProjectAll_1 = require("./RoleDevProjectAll"),
    RoleDevProjectByRoleId_1 = require("./RoleDevProjectByRoleId"),
    RoleDevProsRoleItemAll_1 = require("./RoleDevProsRoleItemAll"),
    RoleDevProsRoleItemByItemGroupId_1 = require("./RoleDevProsRoleItemByItemGroupId"),
    RoleDevTypeManageAll_1 = require("./RoleDevTypeManageAll"),
    RoleDevTypeManageByItemType_1 = require("./RoleDevTypeManageByItemType"),
    RoleDevWeaponItemAll_1 = require("./RoleDevWeaponItemAll"),
    RoleDevWeaponItemByWeaponType_1 = require("./RoleDevWeaponItemByWeaponType"),
    RoleDevWeaponJumpGroupAll_1 = require("./RoleDevWeaponJumpGroupAll"),
    RoleDevWeaponJumpGroupByWeaponId_1 = require("./RoleDevWeaponJumpGroupByWeaponId"),
    RoleDevelopCurveByGroupId_1 = require("./RoleDevelopCurveByGroupId"),
    RoleDevelopTypeById_1 = require("./RoleDevelopTypeById"),
    RoleExpItemAll_1 = require("./RoleExpItemAll"),
    RoleExpItemById_1 = require("./RoleExpItemById"),
    RoleGiftConfigByActivityId_1 = require("./RoleGiftConfigByActivityId"),
    RoleGiftConfigById_1 = require("./RoleGiftConfigById"),
    RoleGuideActivityById_1 = require("./RoleGuideActivityById"),
    RoleIconTagById_1 = require("./RoleIconTagById"),
    RoleInfluenceAll_1 = require("./RoleInfluenceAll"),
    RoleInfluenceById_1 = require("./RoleInfluenceById"),
    RoleInfoAll_1 = require("./RoleInfoAll"),
    RoleInfoById_1 = require("./RoleInfoById"),
    RoleInfoByRoleType_1 = require("./RoleInfoByRoleType"),
    RoleInfoAudioAll_1 = require("./RoleInfoAudioAll"),
    RoleInfoAudioByRoleId_1 = require("./RoleInfoAudioByRoleId"),
    RoleInfoLangAll_1 = require("./RoleInfoLangAll"),
    RoleInfoLangByRoleId_1 = require("./RoleInfoLangByRoleId"),
    RoleLevelConsumeByConsumeGroupIdAndLevel_1 = require("./RoleLevelConsumeByConsumeGroupIdAndLevel"),
    RoleMorphAll_1 = require("./RoleMorphAll"),
    RoleMorphById_1 = require("./RoleMorphById"),
    RoleMorphByRoleId_1 = require("./RoleMorphByRoleId"),
    RoleMorphAudioRulesAll_1 = require("./RoleMorphAudioRulesAll"),
    RoleMorphAudioRulesByModelId_1 = require("./RoleMorphAudioRulesByModelId"),
    RolePropertyGrowthByLevelAndBreachLevel_1 = require("./RolePropertyGrowthByLevelAndBreachLevel"),
    RoleQualityInfoById_1 = require("./RoleQualityInfoById"),
    RoleQuestById_1 = require("./RoleQuestById"),
    RoleQuestByRoleId_1 = require("./RoleQuestByRoleId"),
    RoleQuestByRoleIdAll_1 = require("./RoleQuestByRoleIdAll"),
    RoleSkillFightTrickById_1 = require("./RoleSkillFightTrickById"),
    RoleSkillFightTrickByRoleId_1 = require("./RoleSkillFightTrickByRoleId"),
    RoleSkillInputById_1 = require("./RoleSkillInputById"),
    RoleSkinAll_1 = require("./RoleSkinAll"),
    RoleSkinByGroupId_1 = require("./RoleSkinByGroupId"),
    RoleSkinById_1 = require("./RoleSkinById"),
    RoleSkinByRoleId_1 = require("./RoleSkinByRoleId"),
    RoleSkinByRoleIdAndGroupId_1 = require("./RoleSkinByRoleIdAndGroupId"),
    RoleSkinAudioById_1 = require("./RoleSkinAudioById"),
    RoleSkinBirthdayById_1 = require("./RoleSkinBirthdayById"),
    RoleSkinTrialActivityById_1 = require("./RoleSkinTrialActivityById"),
    RoleSkinTrialInfoById_1 = require("./RoleSkinTrialInfoById"),
    RoleSkinTrialInfoByRoleId_1 = require("./RoleSkinTrialInfoByRoleId"),
    RoleSkinTrialUiConfigById_1 = require("./RoleSkinTrialUiConfigById"),
    RoleTagAll_1 = require("./RoleTagAll"),
    RoleTagById_1 = require("./RoleTagById"),
    RoleTrainingDegreeByDifficultyLevel_1 = require("./RoleTrainingDegreeByDifficultyLevel"),
    RoleTrialActivityById_1 = require("./RoleTrialActivityById"),
    RoleTrialInfoById_1 = require("./RoleTrialInfoById"),
    RoleTrialRoleConfigByRoleId_1 = require("./RoleTrialRoleConfigByRoleId"),
    RoleTrialUiConfigById_1 = require("./RoleTrialUiConfigById"),
    RoleVoiceLanguageAll_1 = require("./RoleVoiceLanguageAll"),
    RoleVoiceLanguageByLanguageId_1 = require("./RoleVoiceLanguageByLanguageId"),
    RougeMiraclecreationById_1 = require("./RougeMiraclecreationById"),
    RougeMiraclecreationColorById_1 = require("./RougeMiraclecreationColorById"),
    RougePopularEntrieAll_1 = require("./RougePopularEntrieAll"),
    RougePopularEntrieById_1 = require("./RougePopularEntrieById"),
    RougeResMiraclecreationById_1 = require("./RougeResMiraclecreationById"),
    ScoreRewardById_1 = require("./ScoreRewardById"),
    ScratchCardActivityReById_1 = require("./ScratchCardActivityReById"),
    ScratchCardRewardReById_1 = require("./ScratchCardRewardReById"),
    ScratchCardRewardReByType_1 = require("./ScratchCardRewardReByType"),
    ScratchCardRoundReByRoundId_1 = require("./ScratchCardRoundReByRoundId"),
    ScratchCardTimesReByTaskId_1 = require("./ScratchCardTimesReByTaskId"),
    SecondaryGuideDataById_1 = require("./SecondaryGuideDataById"),
    SelectRoleItemPerformanceById_1 = require("./SelectRoleItemPerformanceById"),
    SelectRolePerformanceById_1 = require("./SelectRolePerformanceById"),
    ServerLimitAll_1 = require("./ServerLimitAll"),
    ServerLimitById_1 = require("./ServerLimitById"),
    SetAccountAll_1 = require("./SetAccountAll"),
    SetAccountById_1 = require("./SetAccountById"),
    SettleFlagAll_1 = require("./SettleFlagAll"),
    SettleFlagById_1 = require("./SettleFlagById"),
    SettleRewardAll_1 = require("./SettleRewardAll"),
    SettleRewardByActivityId_1 = require("./SettleRewardByActivityId"),
    SharePlatformAll_1 = require("./SharePlatformAll"),
    SharePlatformById_1 = require("./SharePlatformById"),
    ShareRewardById_1 = require("./ShareRewardById"),
    SheriffAnomalyByCriminalId_1 = require("./SheriffAnomalyByCriminalId"),
    SheriffAnomalyById_1 = require("./SheriffAnomalyById"),
    SheriffAnomalyByMarkId_1 = require("./SheriffAnomalyByMarkId"),
    SheriffAnomalyByQuestionId_1 = require("./SheriffAnomalyByQuestionId"),
    SheriffClueAll_1 = require("./SheriffClueAll"),
    SheriffClueById_1 = require("./SheriffClueById"),
    SheriffCriminalById_1 = require("./SheriffCriminalById"),
    SheriffCriminalByIdentityId_1 = require("./SheriffCriminalByIdentityId"),
    SheriffEndingById_1 = require("./SheriffEndingById"),
    SheriffIdentityById_1 = require("./SheriffIdentityById"),
    SheriffMapAll_1 = require("./SheriffMapAll"),
    SheriffMapById_1 = require("./SheriffMapById"),
    SheriffProgressById_1 = require("./SheriffProgressById"),
    SheriffProgressBySheriffAnomalyId_1 = require("./SheriffProgressBySheriffAnomalyId"),
    SheriffQuestByMarkId_1 = require("./SheriffQuestByMarkId"),
    SheriffQuestByQuestId_1 = require("./SheriffQuestByQuestId"),
    SheriffQuestByZoneId_1 = require("./SheriffQuestByZoneId"),
    SheriffQuestionCsvById_1 = require("./SheriffQuestionCsvById"),
    SheriffQuestionMainCsvById_1 = require("./SheriffQuestionMainCsvById"),
    SheriffZoneAll_1 = require("./SheriffZoneAll"),
    SheriffZoneById_1 = require("./SheriffZoneById"),
    ShieldById_1 = require("./ShieldById"),
    ShopFixedByShopId_1 = require("./ShopFixedByShopId"),
    ShopFixedByShopIdAndId_1 = require("./ShopFixedByShopIdAndId"),
    ShopInfoById_1 = require("./ShopInfoById"),
    ShortMessageByAll_1 = require("./ShortMessageByAll"),
    ShortMessageById_1 = require("./ShortMessageById"),
    SignRewardByActivityId_1 = require("./SignRewardByActivityId"),
    SignalDecodeGamePlayById_1 = require("./SignalDecodeGamePlayById"),
    SignalDecodeTabColorById_1 = require("./SignalDecodeTabColorById"),
    SignalDecodeWaveformById_1 = require("./SignalDecodeWaveformById"),
    SilentAreaDetectionAll_1 = require("./SilentAreaDetectionAll"),
    SilentAreaDetectionById_1 = require("./SilentAreaDetectionById"),
    SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1 = require(
        "./SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId"),
    SkillById_1 = require("./SkillById"),
    SkillBySkillGroupId_1 = require("./SkillBySkillGroupId"),
    SkillAudioEventAll_1 = require("./SkillAudioEventAll"),
    SkillAudioEventById_1 = require("./SkillAudioEventById"),
    SkillBranchAll_1 = require("./SkillBranchAll"),
    SkillBranchById_1 = require("./SkillBranchById"),
    SkillButtonByRoleId_1 = require("./SkillButtonByRoleId"),
    SkillButtonCustomById_1 = require("./SkillButtonCustomById"),
    SkillButtonEffectById_1 = require("./SkillButtonEffectById"),
    SkillButtonIndexById_1 = require("./SkillButtonIndexById"),
    SkillButtonTextAll_1 = require("./SkillButtonTextAll"),
    SkillButtonTextById_1 = require("./SkillButtonTextById"),
    SkillCommonButtonAll_1 = require("./SkillCommonButtonAll"),
    SkillConditionById_1 = require("./SkillConditionById"),
    SkillDescriptionById_1 = require("./SkillDescriptionById"),
    SkillDescriptionBySkillLevelGroupId_1 = require("./SkillDescriptionBySkillLevelGroupId"),
    SkillFollowerButtonByPbDataId_1 = require("./SkillFollowerButtonByPbDataId"),
    SkillGameplayButtonByGameplayType_1 = require("./SkillGameplayButtonByGameplayType"),
    SkillIconByTag_1 = require("./SkillIconByTag"),
    SkillInputById_1 = require("./SkillInputById"),
    SkillLevelBySkillLevelGroupId_1 = require("./SkillLevelBySkillLevelGroupId"),
    SkillLevelBySkillLevelGroupIdAndSkillId_1 = require("./SkillLevelBySkillLevelGroupIdAndSkillId"),
    SkillPriorityButtonAll_1 = require("./SkillPriorityButtonAll"),
    SkillTreeById_1 = require("./SkillTreeById"),
    SkillTreeByNodeGroup_1 = require("./SkillTreeByNodeGroup"),
    SkillTreeByNodeGroupAndNodeIndex_1 = require("./SkillTreeByNodeGroupAndNodeIndex"),
    SkillTreeByNodeIndex_1 = require("./SkillTreeByNodeIndex"),
    SkillTypeById_1 = require("./SkillTypeById"),
    SkillVehicleButtonByTemplateId_1 = require("./SkillVehicleButtonByTemplateId"),
    SkinRewardActivityRewardByActivityId_1 = require("./SkinRewardActivityRewardByActivityId"),
    SkyboxById_1 = require("./SkyboxById"),
    SlashAndTowerCfgById_1 = require("./SlashAndTowerCfgById"),
    SlashAndTowerCfgBySeason_1 = require("./SlashAndTowerCfgBySeason"),
    SlashAndTowerRewardByBelongToSeason_1 = require("./SlashAndTowerRewardByBelongToSeason"),
    SlashAndTowerSeasonById_1 = require("./SlashAndTowerSeasonById"),
    SlashBuffToItemAll_1 = require("./SlashBuffToItemAll"),
    SlashBuffToItemById_1 = require("./SlashBuffToItemById"),
    SlashBuffToItemByItemId_1 = require("./SlashBuffToItemByItemId"),
    SlashBuffToItemByItemIdAndSeason_1 = require("./SlashBuffToItemByItemIdAndSeason"),
    SlashBuffToItemByItemIdList_1 = require("./SlashBuffToItemByItemIdList"),
    SlashBuffToItemBySeason_1 = require("./SlashBuffToItemBySeason"),
    SlashTowerShowStageAll_1 = require("./SlashTowerShowStageAll"),
    SlashTowerStageInfoByInstId_1 = require("./SlashTowerStageInfoByInstId"),
    SlashTowerTagInfoById_1 = require("./SlashTowerTagInfoById"),
    SlideById_1 = require("./SlideById"),
    SoarById_1 = require("./SoarById"),
    SoarChallengeAll_1 = require("./SoarChallengeAll"),
    SoarChallengeById_1 = require("./SoarChallengeById"),
    SortById_1 = require("./SortById"),
    SortRuleByIdAndDataId_1 = require("./SortRuleByIdAndDataId"),
    SoundAreaPlayInfoAll_1 = require("./SoundAreaPlayInfoAll"),
    SoundAreaPlayInfoById_1 = require("./SoundAreaPlayInfoById"),
    SoundBoxMarkByMarkId_1 = require("./SoundBoxMarkByMarkId"),
    SpeakerById_1 = require("./SpeakerById"),
    SpeakerLang_1 = require("./SpeakerLang"),
    SpeakerAfterChangeAll_1 = require("./SpeakerAfterChangeAll"),
    SpeakerAfterChangeById_1 = require("./SpeakerAfterChangeById"),
    SpeakerChangeAll_1 = require("./SpeakerChangeAll"),
    SpeakerChangeById_1 = require("./SpeakerChangeById"),
    SpecialHateAndSenseById_1 = require("./SpecialHateAndSenseById"),
    SpecialItemById_1 = require("./SpecialItemById"),
    SpineBackgroundById_1 = require("./SpineBackgroundById"),
    SplashScreenAll_1 = require("./SplashScreenAll"),
    SplashScreenById_1 = require("./SplashScreenById"),
    SpringChatById_1 = require("./SpringChatById"),
    SpringFestivalAll_1 = require("./SpringFestivalAll"),
    SpringFestivalByActivityId_1 = require("./SpringFestivalByActivityId"),
    SpringFestivalAreaByActivityId_1 = require("./SpringFestivalAreaByActivityId"),
    SpringFestivalAreaByAll_1 = require("./SpringFestivalAreaByAll"),
    SpringFestivalAreaByFloor_1 = require("./SpringFestivalAreaByFloor"),
    SpringFestivalAreaById_1 = require("./SpringFestivalAreaById"),
    SpringFestivalAreaCameraById_1 = require("./SpringFestivalAreaCameraById"),
    SpringFestivalMainTaskAll_1 = require("./SpringFestivalMainTaskAll"),
    SpringFestivalMainTaskById_1 = require("./SpringFestivalMainTaskById"),
    SpringFestivalMainTaskByQuestId_1 = require("./SpringFestivalMainTaskByQuestId"),
    SpringFestivalRewardByActivityId_1 = require("./SpringFestivalRewardByActivityId"),
    SpringFestivalRewardById_1 = require("./SpringFestivalRewardById"),
    SpringFestivalRewardTabByActivityId_1 = require("./SpringFestivalRewardTabByActivityId"),
    SpringFestivalRewardTabById_1 = require("./SpringFestivalRewardTabById"),
    SpringFestivalScoreRewardByActivityId_1 = require("./SpringFestivalScoreRewardByActivityId"),
    SpringFestivalScoreRewardById_1 = require("./SpringFestivalScoreRewardById"),
    SpringFestivalSkipEntryByActivityId_1 = require("./SpringFestivalSkipEntryByActivityId"),
    SpringFestivalSkipEntryById_1 = require("./SpringFestivalSkipEntryById"),
    SpringFestivalSubTaskAll_1 = require("./SpringFestivalSubTaskAll"),
    SpringFestivalSubTaskById_1 = require("./SpringFestivalSubTaskById"),
    SpringFestivalSubTaskByQuestId_1 = require("./SpringFestivalSubTaskByQuestId"),
    SpringFestivalUnlockById_1 = require("./SpringFestivalUnlockById"),
    SpringResourceAll_1 = require("./SpringResourceAll"),
    SpringResourceById_1 = require("./SpringResourceById"),
    SpringResourceByRoleType_1 = require("./SpringResourceByRoleType"),
    SpringRewardAll_1 = require("./SpringRewardAll"),
    SpringSignAll_1 = require("./SpringSignAll"),
    SpringSignById_1 = require("./SpringSignById"),
    StateByStateId_1 = require("./StateByStateId"),
    StateMachinePreloadByAll_1 = require("./StateMachinePreloadByAll"),
    StateMachinePreloadByFsmKey_1 = require("./StateMachinePreloadByFsmKey"),
    StateMachinePreloadById_1 = require("./StateMachinePreloadById"),
    SubtitleTextByRowNameAndDatatableName_1 = require("./SubtitleTextByRowNameAndDatatableName"),
    SubtitleTextLang_1 = require("./SubtitleTextLang"),
    SummonCfgById_1 = require("./SummonCfgById"),
    SurvivorsActivityConfigByActivityId_1 = require("./SurvivorsActivityConfigByActivityId"),
    SurvivorsActivityConfigById_1 = require("./SurvivorsActivityConfigById"),
    SurvivorsComboById_1 = require("./SurvivorsComboById"),
    SurvivorsDeathrattleById_1 = require("./SurvivorsDeathrattleById"),
    SurvivorsItemByActivityId_1 = require("./SurvivorsItemByActivityId"),
    SurvivorsItemById_1 = require("./SurvivorsItemById"),
    SurvivorsLevelByActivityId_1 = require("./SurvivorsLevelByActivityId"),
    SurvivorsLevelById_1 = require("./SurvivorsLevelById"),
    SurvivorsMonsterTypeById_1 = require("./SurvivorsMonsterTypeById"),
    SurvivorsMonsterTypeByTemplateId_1 = require("./SurvivorsMonsterTypeByTemplateId"),
    SurvivorsPropertyById_1 = require("./SurvivorsPropertyById"),
    SurvivorsQualityById_1 = require("./SurvivorsQualityById"),
    SurvivorsRoleByActivityId_1 = require("./SurvivorsRoleByActivityId"),
    SurvivorsRoleById_1 = require("./SurvivorsRoleById"),
    SurvivorsRoleEvolveById_1 = require("./SurvivorsRoleEvolveById"),
    SurvivorsRoleLvById_1 = require("./SurvivorsRoleLvById"),
    SurvivorsRoleLvByRoleId_1 = require("./SurvivorsRoleLvByRoleId"),
    SurvivorsScoreRewardByActivity_1 = require("./SurvivorsScoreRewardByActivity"),
    SurvivorsScoreRewardById_1 = require("./SurvivorsScoreRewardById"),
    SurvivorsTalentEffectById_1 = require("./SurvivorsTalentEffectById"),
    SurvivorsTalentTreeByActivityId_1 = require("./SurvivorsTalentTreeByActivityId"),
    SurvivorsTalentTreeById_1 = require("./SurvivorsTalentTreeById"),
    SurvivorsTaskByActivityId_1 = require("./SurvivorsTaskByActivityId"),
    SurvivorsTaskById_1 = require("./SurvivorsTaskById"),
    SurvivorsTemplateAll_1 = require("./SurvivorsTemplateAll"),
    SurvivorsTemplateById_1 = require("./SurvivorsTemplateById"),
    SurvivorsWaveById_1 = require("./SurvivorsWaveById"),
    SurvivorsWaveByLevel_1 = require("./SurvivorsWaveByLevel"),
    SurvivorsWeaponByActivityId_1 = require("./SurvivorsWeaponByActivityId"),
    SurvivorsWeaponById_1 = require("./SurvivorsWeaponById"),
    SurvivorsWeaponEvolveById_1 = require("./SurvivorsWeaponEvolveById"),
    SurvivorsWeaponLvById_1 = require("./SurvivorsWeaponLvById"),
    SurvivorsWeaponLvByWeaponId_1 = require("./SurvivorsWeaponLvByWeaponId"),
    SwimById_1 = require("./SwimById"),
    SwimBuffById_1 = require("./SwimBuffById"),
    SynthesisFormulaByFormulaItemId_1 = require("./SynthesisFormulaByFormulaItemId"),
    SynthesisFormulaByFormulaType_1 = require("./SynthesisFormulaByFormulaType"),
    SynthesisFormulaById_1 = require("./SynthesisFormulaById"),
    SynthesisFormulaByItemId_1 = require("./SynthesisFormulaByItemId"),
    SynthesisLevelAll_1 = require("./SynthesisLevelAll"),
    TakeWeedsDifficultyById_1 = require("./TakeWeedsDifficultyById"),
    TalkOptionIconById_1 = require("./TalkOptionIconById"),
    TaskMarkAll_1 = require("./TaskMarkAll"),
    TaskMarkByMarkId_1 = require("./TaskMarkByMarkId"),
    TeamConfigById_1 = require("./TeamConfigById"),
    TeamParKOurCfgAll_1 = require("./TeamParKOurCfgAll"),
    TeamParKOurCfgById_1 = require("./TeamParKOurCfgById"),
    TeamParKOurRewardAll_1 = require("./TeamParKOurRewardAll"),
    TeamParKOurRewardById_1 = require("./TeamParKOurRewardById"),
    TeleportInterceptByEntityConfigId_1 = require("./TeleportInterceptByEntityConfigId"),
    TeleporterById_1 = require("./TeleporterById"),
    TemplateConfigAll_1 = require("./TemplateConfigAll"),
    TemplateConfigByBlueprintType_1 = require("./TemplateConfigByBlueprintType"),
    TemplateConfigById_1 = require("./TemplateConfigById"),
    TemplateDataPreloadByAll_1 = require("./TemplateDataPreloadByAll"),
    TemplateDataPreloadById_1 = require("./TemplateDataPreloadById"),
    TemporaryTeleportMarkByMarkId_1 = require("./TemporaryTeleportMarkByMarkId"),
    TermConfigById_1 = require("./TermConfigById"),
    TermConfigByKey_1 = require("./TermConfigByKey"),
    TermExplanationViewStyleById_1 = require("./TermExplanationViewStyleById"),
    TetrisByActivityId_1 = require("./TetrisByActivityId"),
    TetrisByActivityIdAndGroupId_1 = require("./TetrisByActivityIdAndGroupId"),
    TetrisById_1 = require("./TetrisById"),
    TetrisGemById_1 = require("./TetrisGemById"),
    TetrisMapByMapId_1 = require("./TetrisMapByMapId"),
    TetrisPresetByLevelIdAndRound_1 = require("./TetrisPresetByLevelIdAndRound"),
    TetrisSettingByKey_1 = require("./TetrisSettingByKey"),
    TetrisShapeAll_1 = require("./TetrisShapeAll"),
    TetrisShapeById_1 = require("./TetrisShapeById"),
    TetrisShapeConfigById_1 = require("./TetrisShapeConfigById"),
    TetrisShapeConfigByName_1 = require("./TetrisShapeConfigByName"),
    TetrisStyleConfigAll_1 = require("./TetrisStyleConfigAll"),
    TetrisStyleConfigById_1 = require("./TetrisStyleConfigById"),
    TetrisStyleConfigByName_1 = require("./TetrisStyleConfigByName"),
    TextById_1 = require("./TextById"),
    TimeOfDayById_1 = require("./TimeOfDayById"),
    TimePointRewardActivityByActivityId_1 = require("./TimePointRewardActivityByActivityId"),
    TimePointRewardActivityById_1 = require("./TimePointRewardActivityById"),
    TimePointRewardConfigByActivityId_1 = require("./TimePointRewardConfigByActivityId"),
    TimeScheduleById_1 = require("./TimeScheduleById"),
    TotalTopUpRewardAll_1 = require("./TotalTopUpRewardAll"),
    TotalTopUpRewardById_1 = require("./TotalTopUpRewardById"),
    TotalTopUpRoleViewConfigByItemId_1 = require("./TotalTopUpRoleViewConfigByItemId"),
    TotalTopUpViewConfigByActivityId_1 = require("./TotalTopUpViewConfigByActivityId"),
    ToughCalcRatioById_1 = require("./ToughCalcRatioById"),
    TowerBuffById_1 = require("./TowerBuffById"),
    TowerConfigAll_1 = require("./TowerConfigAll"),
    TowerConfigById_1 = require("./TowerConfigById"),
    TowerConfigBySeason_1 = require("./TowerConfigBySeason"),
    TowerDefenceInstanceAll_1 = require("./TowerDefenceInstanceAll"),
    TowerDefenceInstanceById_1 = require("./TowerDefenceInstanceById"),
    TowerDefenceInstanceByInstanceId_1 = require("./TowerDefenceInstanceByInstanceId"),
    TowerDefenceMapMarkAll_1 = require("./TowerDefenceMapMarkAll"),
    TowerDefenceMapMarkByActivityId_1 = require("./TowerDefenceMapMarkByActivityId"),
    TowerDefencePhantomAll_1 = require("./TowerDefencePhantomAll"),
    TowerDefencePhantomById_1 = require("./TowerDefencePhantomById"),
    TowerDefencePhantomLevelAll_1 = require("./TowerDefencePhantomLevelAll"),
    TowerDefencePhantomLevelByGroupId_1 = require("./TowerDefencePhantomLevelByGroupId"),
    TowerDefencePhantomLevelById_1 = require("./TowerDefencePhantomLevelById"),
    TowerDefenceRewardAll_1 = require("./TowerDefenceRewardAll"),
    TowerDefenceRewardById_1 = require("./TowerDefenceRewardById"),
    TowerDefenseConfigById_1 = require("./TowerDefenseConfigById"),
    TowerDefenseSettleById_1 = require("./TowerDefenseSettleById"),
    TowerDifficultyByDifficulty_1 = require("./TowerDifficultyByDifficulty"),
    TowerGuideById_1 = require("./TowerGuideById"),
    TowerQuickPassById_1 = require("./TowerQuickPassById"),
    TowerQuickPassByNum_1 = require("./TowerQuickPassByNum"),
    TowerSeasonById_1 = require("./TowerSeasonById"),
    TowerSeasonRewardByDifficulty_1 = require("./TowerSeasonRewardByDifficulty"),
    TowerTargetById_1 = require("./TowerTargetById"),
    TrackMoonActivityById_1 = require("./TrackMoonActivityById"),
    TrackMoonActivityRewardAll_1 = require("./TrackMoonActivityRewardAll"),
    TrackMoonActivityRewardById_1 = require("./TrackMoonActivityRewardById"),
    TrackMoonEntrustById_1 = require("./TrackMoonEntrustById"),
    TrackMoonHandbookRewardAll_1 = require("./TrackMoonHandbookRewardAll"),
    TrackMoonHandbookRewardById_1 = require("./TrackMoonHandbookRewardById"),
    TrackMoonMemoryAll_1 = require("./TrackMoonMemoryAll"),
    TrackMoonMemoryByClassify_1 = require("./TrackMoonMemoryByClassify"),
    TrackMoonMemoryById_1 = require("./TrackMoonMemoryById"),
    TrackMoonPhaseActivityById_1 = require("./TrackMoonPhaseActivityById"),
    TrackMoonTargetById_1 = require("./TrackMoonTargetById"),
    TrackMoonTargetTypeAll_1 = require("./TrackMoonTargetTypeAll"),
    TrailPhantomPropById_1 = require("./TrailPhantomPropById"),
    TrainRoleDialogByRoleIdAndTrainType_1 = require("./TrainRoleDialogByRoleIdAndTrainType"),
    TransitionPopupById_1 = require("./TransitionPopupById"),
    TrapDefenseActivityByActivityId_1 = require("./TrapDefenseActivityByActivityId"),
    TrapDefenseActivityByInstId_1 = require("./TrapDefenseActivityByInstId"),
    TrapDefenseAttributeShowById_1 = require("./TrapDefenseAttributeShowById"),
    TrapDefenseAuxiliaryById_1 = require("./TrapDefenseAuxiliaryById"),
    TrapDefenseAuxiliaryTypeAll_1 = require("./TrapDefenseAuxiliaryTypeAll"),
    TrapDefenseAuxiliaryTypeById_1 = require("./TrapDefenseAuxiliaryTypeById"),
    TrapDefenseBaseConfigByActivityId_1 = require("./TrapDefenseBaseConfigByActivityId"),
    TrapDefenseBatchConfigById_1 = require("./TrapDefenseBatchConfigById"),
    TrapDefenseBdAll_1 = require("./TrapDefenseBdAll"),
    TrapDefenseBdById_1 = require("./TrapDefenseBdById"),
    TrapDefenseBdBuffByGroup_1 = require("./TrapDefenseBdBuffByGroup"),
    TrapDefenseBdBuffById_1 = require("./TrapDefenseBdBuffById"),
    TrapDefenseBdBuffByLevelAndGroup_1 = require("./TrapDefenseBdBuffByLevelAndGroup"),
    TrapDefenseBdGroupAll_1 = require("./TrapDefenseBdGroupAll"),
    TrapDefenseBdGroupByBd_1 = require("./TrapDefenseBdGroupByBd"),
    TrapDefenseBdGroupById_1 = require("./TrapDefenseBdGroupById"),
    TrapDefenseBuildingById_1 = require("./TrapDefenseBuildingById"),
    TrapDefenseBuildingTabTypeById_1 = require("./TrapDefenseBuildingTabTypeById"),
    TrapDefenseBuildingTypeAll_1 = require("./TrapDefenseBuildingTypeAll"),
    TrapDefenseBuildingTypeById_1 = require("./TrapDefenseBuildingTypeById"),
    TrapDefenseCsvConfigById_1 = require("./TrapDefenseCsvConfigById"),
    TrapDefenseDeathrattleById_1 = require("./TrapDefenseDeathrattleById"),
    TrapDefenseGainingById_1 = require("./TrapDefenseGainingById"),
    TrapDefenseItemAll_1 = require("./TrapDefenseItemAll"),
    TrapDefenseItemByExploreToolId_1 = require("./TrapDefenseItemByExploreToolId"),
    TrapDefenseItemById_1 = require("./TrapDefenseItemById"),
    TrapDefenseMapAll_1 = require("./TrapDefenseMapAll"),
    TrapDefenseMapByMapId_1 = require("./TrapDefenseMapByMapId"),
    TrapDefenseMonsterAll_1 = require("./TrapDefenseMonsterAll"),
    TrapDefenseMonsterById_1 = require("./TrapDefenseMonsterById"),
    TrapDefenseMonsterBodyAll_1 = require("./TrapDefenseMonsterBodyAll"),
    TrapDefenseMonsterBodyById_1 = require("./TrapDefenseMonsterBodyById"),
    TrapDefenseMonsterGroupConfigById_1 = require("./TrapDefenseMonsterGroupConfigById"),
    TrapDefenseMonsterRiskAll_1 = require("./TrapDefenseMonsterRiskAll"),
    TrapDefenseMonsterRiskById_1 = require("./TrapDefenseMonsterRiskById"),
    TrapDefenseMonsterTagAll_1 = require("./TrapDefenseMonsterTagAll"),
    TrapDefenseMonsterTagById_1 = require("./TrapDefenseMonsterTagById"),
    TrapDefenseMonsterTypeById_1 = require("./TrapDefenseMonsterTypeById"),
    TrapDefenseRewardByActivityId_1 = require("./TrapDefenseRewardByActivityId"),
    TrapDefenseRewardById_1 = require("./TrapDefenseRewardById"),
    TrapDefenseRewardByType_1 = require("./TrapDefenseRewardByType"),
    TrapDefenseSpecialCellById_1 = require("./TrapDefenseSpecialCellById"),
    TrapDefenseSpecialCellTypeById_1 = require("./TrapDefenseSpecialCellTypeById"),
    TrapDefenseSpecialRewardByActivityId_1 = require("./TrapDefenseSpecialRewardByActivityId"),
    TrapDefenseSpecialRewardById_1 = require("./TrapDefenseSpecialRewardById"),
    TrapDefenseTechByActivityId_1 = require("./TrapDefenseTechByActivityId"),
    TrapDefenseTechById_1 = require("./TrapDefenseTechById"),
    TrapDefenseWaveByLevelAndWave_1 = require("./TrapDefenseWaveByLevelAndWave"),
    TrapDefenseWaveByTrapDefenseLevelId_1 = require("./TrapDefenseWaveByTrapDefenseLevelId"),
    TravelPhantomQuestByActivityId_1 = require("./TravelPhantomQuestByActivityId"),
    TravelPhantomQuestById_1 = require("./TravelPhantomQuestById"),
    TravelPhantomQuestByMapMarkId_1 = require("./TravelPhantomQuestByMapMarkId"),
    TravelTaskByActivityId_1 = require("./TravelTaskByActivityId"),
    TravelTaskByTaskId_1 = require("./TravelTaskByTaskId"),
    TravelTaskAreaByActivityId_1 = require("./TravelTaskAreaByActivityId"),
    TravelTaskAreaById_1 = require("./TravelTaskAreaById"),
    TreasureBoxDetectorMarkByMarkId_1 = require("./TreasureBoxDetectorMarkByMarkId"),
    TreasureBoxMarkByMarkId_1 = require("./TreasureBoxMarkByMarkId"),
    TrialMotorById_1 = require("./TrialMotorById"),
    TrialPhantomPropItemById_1 = require("./TrialPhantomPropItemById"),
    TrialRoleInfoAll_1 = require("./TrialRoleInfoAll"),
    TrialRoleInfoByGroupId_1 = require("./TrialRoleInfoByGroupId"),
    TrialRoleInfoById_1 = require("./TrialRoleInfoById"),
    TrialRoleInfoByType_1 = require("./TrialRoleInfoByType"),
    TrialWeaponInfoById_1 = require("./TrialWeaponInfoById"),
    TuningNodeByAll_1 = require("./TuningNodeByAll"),
    TuningNodeById_1 = require("./TuningNodeById"),
    TurntableActivityByActivityId_1 = require("./TurntableActivityByActivityId"),
    TurntableAwardsByActivityId_1 = require("./TurntableAwardsByActivityId"),
    TurntableAwardsById_1 = require("./TurntableAwardsById"),
    TurntableInfoById_1 = require("./TurntableInfoById"),
    TurntableTaskByTaskId_1 = require("./TurntableTaskByTaskId"),
    TypeInfoById_1 = require("./TypeInfoById"),
    UiCameraMappingAll_1 = require("./UiCameraMappingAll"),
    UiCameraMappingById_1 = require("./UiCameraMappingById"),
    UiCameraMappingByViewName_1 = require("./UiCameraMappingByViewName"),
    UiDynamicTabByChildViewName_1 = require("./UiDynamicTabByChildViewName"),
    UiDynamicTabById_1 = require("./UiDynamicTabById"),
    UiDynamicTabByParentViewName_1 = require("./UiDynamicTabByParentViewName"),
    UiFloatConfigByViewName_1 = require("./UiFloatConfigByViewName"),
    UiFloatConfigByViewNameIfNull_1 = require("./UiFloatConfigByViewNameIfNull"),
    UiNormalConfigByViewName_1 = require("./UiNormalConfigByViewName"),
    UiNormalConfigByViewNameIfNull_1 = require("./UiNormalConfigByViewNameIfNull"),
    UiPlayItemById_1 = require("./UiPlayItemById"),
    UiResourceById_1 = require("./UiResourceById"),
    UiShowByViewName_1 = require("./UiShowByViewName"),
    UiWeaponVisibleConfigById_1 = require("./UiWeaponVisibleConfigById"),
    UniversalActivityById_1 = require("./UniversalActivityById"),
    VehicleRidingRolesById_1 = require("./VehicleRidingRolesById"),
    VehicleTeamById_1 = require("./VehicleTeamById"),
    VideoCaptionByCgName_1 = require("./VideoCaptionByCgName"),
    VideoDataByBelongBranch_1 = require("./VideoDataByBelongBranch"),
    VideoDataByCgNameAndGirlOrBoy_1 = require("./VideoDataByCgNameAndGirlOrBoy"),
    VideoQteByCgName_1 = require("./VideoQteByCgName"),
    VideoSoundByCgNameAndGirlOrBoy_1 = require("./VideoSoundByCgNameAndGirlOrBoy"),
    WeaponBreachByBreachId_1 = require("./WeaponBreachByBreachId"),
    WeaponBreachByBreachIdAndLevel_1 = require("./WeaponBreachByBreachIdAndLevel"),
    WeaponConfByIsShow_1 = require("./WeaponConfByIsShow"),
    WeaponConfByItemId_1 = require("./WeaponConfByItemId"),
    WeaponExpItemAll_1 = require("./WeaponExpItemAll"),
    WeaponExpItemById_1 = require("./WeaponExpItemById"),
    WeaponHandBookAll_1 = require("./WeaponHandBookAll"),
    WeaponHandBookById_1 = require("./WeaponHandBookById"),
    WeaponHideConfigById_1 = require("./WeaponHideConfigById"),
    WeaponHideConfigByIdWithZero_1 = require("./WeaponHideConfigByIdWithZero"),
    WeaponLevelByLevelId_1 = require("./WeaponLevelByLevelId"),
    WeaponLevelByLevelIdAndLevel_1 = require("./WeaponLevelByLevelIdAndLevel"),
    WeaponModelTransformById_1 = require("./WeaponModelTransformById"),
    WeaponPropertyGrowthByCurveIdLevelAndBreachLevel_1 = require("./WeaponPropertyGrowthByCurveIdLevelAndBreachLevel"),
    WeaponQualityInfoById_1 = require("./WeaponQualityInfoById"),
    WeaponResonByResonIdAndLevel_1 = require("./WeaponResonByResonIdAndLevel"),
    WeaponSceneInteractById_1 = require("./WeaponSceneInteractById"),
    WeaponSkinById_1 = require("./WeaponSkinById"),
    WeaponSkinByIsShow_1 = require("./WeaponSkinByIsShow"),
    WeaponSkinByType_1 = require("./WeaponSkinByType"),
    WeaponVisibleConfigById_1 = require("./WeaponVisibleConfigById"),
    WeaponVisibleConfigByIdWithZero_1 = require("./WeaponVisibleConfigByIdWithZero"),
    WeatherById_1 = require("./WeatherById"),
    WeatherSwitchAll_1 = require("./WeatherSwitchAll"),
    WeatherSwitchById_1 = require("./WeatherSwitchById"),
    WeekCardAll_1 = require("./WeekCardAll"),
    WeekCardById_1 = require("./WeekCardById"),
    WeekCardByPayGiftId_1 = require("./WeekCardByPayGiftId"),
    WeeklyFrameAwardAll_1 = require("./WeeklyFrameAwardAll"),
    WeeklyFrameAwardById_1 = require("./WeeklyFrameAwardById"),
    WeeklyFrameHelpAll_1 = require("./WeeklyFrameHelpAll"),
    WeeklyFrameHelpById_1 = require("./WeeklyFrameHelpById"),
    WorldLevelById_1 = require("./WorldLevelById"),
    WorldNewJourneyAll_1 = require("./WorldNewJourneyAll"),
    WorldNewJourneyById_1 = require("./WorldNewJourneyById"),
    WorldProgressCurveAll_1 = require("./WorldProgressCurveAll"),
    WorldProgressCurveById_1 = require("./WorldProgressCurveById"),
    WriteLetterById_1 = require("./WriteLetterById"),
    WuWaGoLevelCsvByKey_1 = require("./WuWaGoLevelCsvByKey"),
    WuWuLogisticsDescByGroupId_1 = require("./WuWuLogisticsDescByGroupId"),
    WuWuLogisticsDescById_1 = require("./WuWuLogisticsDescById"),
    WuWuTaskPackageAll_1 = require("./WuWuTaskPackageAll"),
    WuWuTaskPackageById_1 = require("./WuWuTaskPackageById"),
    WuWuWeekTaskById_1 = require("./WuWuWeekTaskById"),
    WuWuWeekTaskByWrapId_1 = require("./WuWuWeekTaskByWrapId");
class ConfigStatement {
    static Init() {
        CommonParamById_1.configCommonParamById.Init(), CommonParamLang_1.configCommonParamLang.Init(),
            AbnormalDamageConfigByLevel_1.configAbnormalDamageConfigByLevel.Init(), AbpExtendConfigCsvByAbp_1
            .configAbpExtendConfigCsvByAbp.Init(), AbpMontageDataById_1.configAbpMontageDataById.Init(),
            AbpStateByAbp_1.configAbpStateByAbp.Init(), AbyssActivityAll_1.configAbyssActivityAll.Init(),
            AbyssActivityByActivityId_1.configAbyssActivityByActivityId.Init(), AbyssCastDescAll_1
            .configAbyssCastDescAll.Init(), AbyssCastDescById_1.configAbyssCastDescById.Init(), AbyssInstAll_1
            .configAbyssInstAll.Init(), AbyssInstByActivityId_1.configAbyssInstByActivityId.Init(), AbyssInstById_1
            .configAbyssInstById.Init(), AbyssInstByInstId_1.configAbyssInstByInstId.Init(), AbyssItemAll_1
            .configAbyssItemAll.Init(), AbyssItemById_1.configAbyssItemById.Init(), AbyssLittleRoleAll_1
            .configAbyssLittleRoleAll.Init(), AbyssLittleRoleById_1.configAbyssLittleRoleById.Init(),
            AbyssPluginPropDescAll_1.configAbyssPluginPropDescAll.Init(), AbyssPluginPropDescById_1
            .configAbyssPluginPropDescById.Init(), AbyssQualityAll_1.configAbyssQualityAll.Init(),
            AbyssQualityById_1.configAbyssQualityById.Init(), AbyssRewardAll_1.configAbyssRewardAll.Init(),
            AbyssRewardById_1.configAbyssRewardById.Init(), AbyssRewardTabAll_1.configAbyssRewardTabAll.Init(),
            AbyssRewardTabById_1.configAbyssRewardTabById.Init(), AbyssRewardTypeAll_1.configAbyssRewardTypeAll
            .Init(), AbyssRewardTypeById_1.configAbyssRewardTypeById.Init(), AbyssRoleLevelAll_1
            .configAbyssRoleLevelAll.Init(), AbyssRoleLevelByGroupId_1.configAbyssRoleLevelByGroupId.Init(),
            AbyssRoleLevelById_1.configAbyssRoleLevelById.Init(), AbyssRoleLevelByLevelAndGroupId_1
            .configAbyssRoleLevelByLevelAndGroupId.Init(), AbyssRoleSlotAll_1.configAbyssRoleSlotAll.Init(),
            AbyssRoleSlotById_1.configAbyssRoleSlotById.Init(), AbyssRoomAll_1.configAbyssRoomAll.Init(),
            AbyssRoomById_1.configAbyssRoomById.Init(), AbyssRouteAll_1.configAbyssRouteAll.Init(), AbyssRouteById_1
            .configAbyssRouteById.Init(), AbyssRouteByRouterAndFloor_1.configAbyssRouteByRouterAndFloor.Init(),
            AbyssSettleAll_1.configAbyssSettleAll.Init(), AbyssSettleById_1.configAbyssSettleById.Init(),
            AbyssSynthesisAll_1.configAbyssSynthesisAll.Init(), AbyssSynthesisById_1.configAbyssSynthesisById
        .Init(), AccessPathById_1.configAccessPathById.Init(), AchievementAll_1.configAchievementAll.Init(),
            AchievementByGroupId_1.configAchievementByGroupId.Init(), AchievementById_1.configAchievementById
        .Init(), AchievementCategoryAll_1.configAchievementCategoryAll.Init(), AchievementCategoryById_1
            .configAchievementCategoryById.Init(), AchievementGroupByCategory_1.configAchievementGroupByCategory
            .Init(), AchievementGroupById_1.configAchievementGroupById.Init(), AchievementStarLevelByLevel_1
            .configAchievementStarLevelByLevel.Init(), ActionMappingAll_1.configActionMappingAll.Init(),
            ActionMappingByActionName_1.configActionMappingByActionName.Init(), ActionMappingByActionType_1
            .configActionMappingByActionType.Init(), ActivityById_1.configActivityById.Init(), ActivityFilterAll_1
            .configActivityFilterAll.Init(), ActivityFilterById_1.configActivityFilterById.Init(),
            ActivityGamePlayPlotById_1.configActivityGamePlayPlotById.Init(), ActivityLinkageById_1
            .configActivityLinkageById.Init(), ActivityLinkageInfoByIdAndLanguage_1
            .configActivityLinkageInfoByIdAndLanguage.Init(), ActivityLinkageUrlByIdAndIsNational_1
            .configActivityLinkageUrlByIdAndIsNational.Init(), ActivityPermanentFilterAll_1
            .configActivityPermanentFilterAll.Init(), ActivityPermanentFilterById_1
            .configActivityPermanentFilterById.Init(), ActivityQuestConfigAll_1.configActivityQuestConfigAll.Init(),
            ActivityQuestConfigById_1.configActivityQuestConfigById.Init(), ActivityQuestConfigByQuestId_1
            .configActivityQuestConfigByQuestId.Init(), ActivityRecommendAll_1.configActivityRecommendAll.Init(),
            ActivityRecommendByActivityGroup_1.configActivityRecommendByActivityGroup.Init(),
            ActivityRecommendById_1.configActivityRecommendById.Init(), ActivityRecommendByType_1
            .configActivityRecommendByType.Init(), ActivityRecommendCurrentAll_1.configActivityRecommendCurrentAll
            .Init(), ActivityRecommendCurrentById_1.configActivityRecommendCurrentById.Init(), ActivitySignById_1
            .configActivitySignById.Init(), ActivitySignGrandRewardById_1.configActivitySignGrandRewardById.Init(),
            ActivityTabAll_1.configActivityTabAll.Init(), ActivityTabByType_1.configActivityTabByType.Init(),
            ActivityTimeShowById_1.configActivityTimeShowById.Init(), ActivityTitleTagsById_1
            .configActivityTitleTagsById.Init(), ActivityViewNameById_1.configActivityViewNameById.Init(),
            ActivityViewNameByType_1.configActivityViewNameByType.Init(), AdventureRoleById_1
            .configAdventureRoleById.Init(), AdventureTaskAll_1.configAdventureTaskAll.Init(), AdventureTaskById_1
            .configAdventureTaskById.Init(), AdventureTaskChapterAll_1.configAdventureTaskChapterAll.Init(),
            AdventureTaskChapterById_1.configAdventureTaskChapterById.Init(), AdventureTaskChapterV2ById_1
            .configAdventureTaskChapterV2ById.Init(), AdventureTaskV2ById_1.configAdventureTaskV2ById.Init(),
            AdvertisingPageInfoAll_1.configAdvertisingPageInfoAll.Init(), AdvertisingPageInfoByActivityId_1
            .configAdvertisingPageInfoByActivityId.Init(), AdvertisingPageInfoById_1.configAdvertisingPageInfoById
            .Init(), AdvertisingTabActivityAll_1.configAdvertisingTabActivityAll.Init(),
            AdvertisingTabActivityById_1.configAdvertisingTabActivityById.Init(), AdvertisingTabCharacterAll_1
            .configAdvertisingTabCharacterAll.Init(), AdvertisingTabCharacterById_1
            .configAdvertisingTabCharacterById.Init(), AdvertisingTabCostumeAll_1.configAdvertisingTabCostumeAll
            .Init(), AdvertisingTabCostumeById_1.configAdvertisingTabCostumeById.Init(), AdvertisingTabEnemyAll_1
            .configAdvertisingTabEnemyAll.Init(), AdvertisingTabEnemyById_1.configAdvertisingTabEnemyById.Init(),
            AdvertisingTabInfoAll_1.configAdvertisingTabInfoAll.Init(), AdvertisingTabInfoById_1
            .configAdvertisingTabInfoById.Init(), AdvertisingTabRegionAll_1.configAdvertisingTabRegionAll.Init(),
            AdvertisingTabRegionById_1.configAdvertisingTabRegionById.Init(), AdvertisingTabStoryAll_1
            .configAdvertisingTabStoryAll.Init(), AdvertisingTabStoryById_1.configAdvertisingTabStoryById.Init(),
            AdvertisingTabSystemAll_1.configAdvertisingTabSystemAll.Init(), AdvertisingTabSystemById_1
            .configAdvertisingTabSystemById.Init(), AdvertisingUrlConfigById_1.configAdvertisingUrlConfigById
        .Init(), AdviceConjunctionAll_1.configAdviceConjunctionAll.Init(), AdviceConjunctionById_1
            .configAdviceConjunctionById.Init(), AdviceParamsById_1.configAdviceParamsById.Init(),
            AdviceSentenceAll_1.configAdviceSentenceAll.Init(), AdviceSentenceById_1.configAdviceSentenceById
        .Init(), AdviceWordAll_1.configAdviceWordAll.Init(), AdviceWordById_1.configAdviceWordById.Init(),
            AdviceWordByType_1.configAdviceWordByType.Init(), AdviceWordTypeAll_1.configAdviceWordTypeAll.Init(),
            AdviceWordTypeById_1.configAdviceWordTypeById.Init(), AiAlertById_1.configAiAlertById.Init(),
            AiBaseById_1.configAiBaseById.Init(), AiBaseSkillById_1.configAiBaseSkillById.Init(),
            AiBattleWanderById_1.configAiBattleWanderById.Init(), AiBattleWanderGroupById_1
            .configAiBattleWanderGroupById.Init(), AiBehaviorTreeById_1.configAiBehaviorTreeById.Init(),
            AiFleeById_1.configAiFleeById.Init(), AiHateById_1.configAiHateById.Init(), AiPatrolById_1
            .configAiPatrolById.Init(), AiSenseById_1.configAiSenseById.Init(), AiSenseGroupById_1
            .configAiSenseGroupById.Init(), AiSkillInfosById_1.configAiSkillInfosById.Init(),
            AiSkillPreconditionById_1.configAiSkillPreconditionById.Init(), AiStateMachineConfigById_1
            .configAiStateMachineConfigById.Init(), AiTeamAreaNewById_1.configAiTeamAreaNewById.Init(),
            AiTeamAttackById_1.configAiTeamAttackById.Init(), AiTeamLevelNewById_1.configAiTeamLevelNewById.Init(),
            AiWanderById_1.configAiWanderById.Init(), AiWanderRadiusConfigById_1.configAiWanderRadiusConfigById
            .Init(), AkiMapAll_1.configAkiMapAll.Init(), AkiMapByMapId_1.configAkiMapByMapId.Init(),
            AkiMapSourceByMapId_1.configAkiMapSourceByMapId.Init(), AlertAreaConfigById_1.configAlertAreaConfigById
            .Init(), AnimalHandBookAll_1.configAnimalHandBookAll.Init(), AnimalHandBookById_1
            .configAnimalHandBookById.Init(), AnimalHandBookByMeshId_1.configAnimalHandBookByMeshId.Init(),
            AnimalStandbyMontageByBp_1.configAnimalStandbyMontageByBp.Init(), AnniversaryEntranceAll_1
            .configAnniversaryEntranceAll.Init(), AnniversaryEntranceByActivityId_1
            .configAnniversaryEntranceByActivityId.Init(), AnniversaryEntranceById_1.configAnniversaryEntranceById
            .Init(), AnsPerformById_1.configAnsPerformById.Init(), AreaAll_1.configAreaAll.Init(), AreaByAreaId_1
            .configAreaByAreaId.Init(), AreaByCountryAndLevel_1.configAreaByCountryAndLevel.Init(),
            AreaByDeliveryMarkId_1.configAreaByDeliveryMarkId.Init(), AreaByLevel_1.configAreaByLevel.Init(),
            AreaAtmosphereInfoById_1.configAreaAtmosphereInfoById.Init(), AreaFunctionById_1.configAreaFunctionById
            .Init(), AreaMapGroupAll_1.configAreaMapGroupAll.Init(), AreaMapGroupById_1.configAreaMapGroupById
            .Init(), AreaMpcById_1.configAreaMpcById.Init(), AreaQuestTrackingById_1.configAreaQuestTrackingById
            .Init(), AreaReportByAreaId_1.configAreaReportByAreaId.Init(), AreaReportByAreaIdAndStage_1
            .configAreaReportByAreaIdAndStage.Init(), AreaTaskExploreByAreaId_1.configAreaTaskExploreByAreaId
        .Init(), AreaTaskExploreById_1.configAreaTaskExploreById.Init(), AreaTerminalAll_1.configAreaTerminalAll
            .Init(), AreaTerminalByCountry_1.configAreaTerminalByCountry.Init(), AreaTerminalById_1
            .configAreaTerminalById.Init(), AreaTerminalGroupById_1.configAreaTerminalGroupById.Init(),
            ArtemisByActivityId_1.configArtemisByActivityId.Init(), ArtemisByDay_1.configArtemisByDay.Init(),
            ArtemisChatById_1.configArtemisChatById.Init(), ArtemisQteById_1.configArtemisQteById.Init(),
            AtmosphereLevelAll_1.configAtmosphereLevelAll.Init(), AtmosphereLevelByActivityId_1
            .configAtmosphereLevelByActivityId.Init(), AtmosphereLevelByActivityIdAndLevel_1
            .configAtmosphereLevelByActivityIdAndLevel.Init(), AtmosphereLevelById_1.configAtmosphereLevelById
            .Init(), AudioById_1.configAudioById.Init(), AutoPilotCirclesById_1.configAutoPilotCirclesById.Init(),
            AutoRoleByAll_1.configAutoRoleByAll.Init(), AutoRoleById_1.configAutoRoleById.Init(),
            AvgTalkerConfigById_1.configAvgTalkerConfigById.Init(), AvignonStageAll_1.configAvignonStageAll.Init(),
            AvignonStageById_1.configAvignonStageById.Init(), AvignonTaskByStageId_1.configAvignonTaskByStageId
            .Init(), AvignonTaskByTaskId_1.configAvignonTaskByTaskId.Init(), AvoidBlockLevelByInstId_1
            .configAvoidBlockLevelByInstId.Init(), AvoidBlockRewardByRewardGroupId_1
            .configAvoidBlockRewardByRewardGroupId.Init(), AvoidBlockRewardByRewardId_1
            .configAvoidBlockRewardByRewardId.Init(), AxisMappingAll_1.configAxisMappingAll.Init(),
            AxisMappingByAxisName_1.configAxisMappingByAxisName.Init(), AxisMappingByAxisType_1
            .configAxisMappingByAxisType.Init(), AxisRevertAll_1.configAxisRevertAll.Init(),
            AxisRevertByRevertType_1.configAxisRevertByRevertType.Init(), BabelTowerActivityByActivityId_1
            .configBabelTowerActivityByActivityId.Init(), BabelTowerBuffAll_1.configBabelTowerBuffAll.Init(),
            BabelTowerBuffById_1.configBabelTowerBuffById.Init(), BabelTowerDailyTaskAll_1
            .configBabelTowerDailyTaskAll.Init(), BabelTowerDailyTaskByTaskId_1.configBabelTowerDailyTaskByTaskId
            .Init(), BabelTowerDeTermAll_1.configBabelTowerDeTermAll.Init(), BabelTowerDeTermByGroupId_1
            .configBabelTowerDeTermByGroupId.Init(), BabelTowerDeTermById_1.configBabelTowerDeTermById.Init(),
            BabelTowerDeTermMutexById_1.configBabelTowerDeTermMutexById.Init(), BabelTowerDifficultyAll_1
            .configBabelTowerDifficultyAll.Init(), BabelTowerDifficultyByActivityId_1
            .configBabelTowerDifficultyByActivityId.Init(), BabelTowerDifficultyByActivityIdAndDifficultyId_1
            .configBabelTowerDifficultyByActivityIdAndDifficultyId.Init(), BabelTowerDifficultyById_1
            .configBabelTowerDifficultyById.Init(), BabelTowerLevelAll_1.configBabelTowerLevelAll.Init(),
            BabelTowerLevelById_1.configBabelTowerLevelById.Init(), BabelTowerQuickAll_1.configBabelTowerQuickAll
            .Init(), BabelTowerQuickById_1.configBabelTowerQuickById.Init(), BabelTowerQuickByInstId_1
            .configBabelTowerQuickByInstId.Init(), BabelTowerTaskAll_1.configBabelTowerTaskAll.Init(),
            BabelTowerTaskByTaskId_1.configBabelTowerTaskByTaskId.Init(), BackgroundCardAll_1
            .configBackgroundCardAll.Init(), BackgroundCardById_1.configBackgroundCardById.Init(), BanInfoById_1
            .configBanInfoById.Init(), BanInfoByTypeAndReason_1.configBanInfoByTypeAndReason.Init(),
            BasePropertyById_1.configBasePropertyById.Init(), BattleLinkCharacterAll_1.configBattleLinkCharacterAll
            .Init(), BattleLinkCharacterById_1.configBattleLinkCharacterById.Init(), BattlePassById_1
            .configBattlePassById.Init(), BattlePassRewardByBattlePassId_1.configBattlePassRewardByBattlePassId
            .Init(), BattlePassTaskByTaskId_1.configBattlePassTaskByTaskId.Init(),
            BattlePassUnlockPopByBattlePassTypeId_1.configBattlePassUnlockPopByBattlePassTypeId.Init(),
            BattleScoreConfById_1.configBattleScoreConfById.Init(), BattleScoreLevelConfByGroupId_1
            .configBattleScoreLevelConfByGroupId.Init(), BattleScoreLevelConfById_1.configBattleScoreLevelConfById
            .Init(), BeginnerGuideById_1.configBeginnerGuideById.Init(), BehaviorCommonButtonAll_1
            .configBehaviorCommonButtonAll.Init(), BehaviorCommonButtonById_1.configBehaviorCommonButtonById.Init(),
            BirthDayByItemId_1.configBirthDayByItemId.Init(), BirthDayByMsgId_1.configBirthDayByMsgId.Init(),
            BirthDayByYear_1.configBirthDayByYear.Init(), BirthDayTextByDateAndType_1
            .configBirthDayTextByDateAndType.Init(), BlackCoastThemeConfigByActivityId_1
            .configBlackCoastThemeConfigByActivityId.Init(), BlackCoastThemeRewardReByActivityId_1
            .configBlackCoastThemeRewardReByActivityId.Init(), BlackCoastThemeRewardReById_1
            .configBlackCoastThemeRewardReById.Init(), BlackCoastThemeStageReByActivityId_1
            .configBlackCoastThemeStageReByActivityId.Init(), BlackCoastThemeStageReById_1
            .configBlackCoastThemeStageReById.Init(), BlackCoastThemeTaskReByStageId_1
            .configBlackCoastThemeTaskReByStageId.Init(), BlackCoastThemeTaskReByTaskId_1
            .configBlackCoastThemeTaskReByTaskId.Init(), BlackSwordChallengeAll_1.configBlackSwordChallengeAll
            .Init(), BlackSwordChallengeById_1.configBlackSwordChallengeById.Init(), BlackSwordGameplayAll_1
            .configBlackSwordGameplayAll.Init(), BlackSwordGameplayById_1.configBlackSwordGameplayById.Init(),
            BlackSwordUIAssetAll_1.configBlackSwordUIAssetAll.Init(), BlackSwordUIAssetById_1
            .configBlackSwordUIAssetById.Init(), BlackboardWhiteListAll_1.configBlackboardWhiteListAll.Init(),
            BlockSwitchById_1.configBlockSwitchById.Init(), BlueprintConfigAll_1.configBlueprintConfigAll.Init(),
            BlueprintConfigByBlueprintType_1.configBlueprintConfigByBlueprintType.Init(), BookItemById_1
            .configBookItemById.Init(), BossPilingBuffById_1.configBossPilingBuffById.Init(), BossPilingLevelsById_1
            .configBossPilingLevelsById.Init(), BossPilingTaskById_1.configBossPilingTaskById.Init(),
            BossRushActivityAll_1.configBossRushActivityAll.Init(), BossRushActivityByActivityIdAndInstanceId_1
            .configBossRushActivityByActivityIdAndInstanceId.Init(), BossRushActivityById_1
            .configBossRushActivityById.Init(), BossRushBuffAll_1.configBossRushBuffAll.Init(), BossRushBuffById_1
            .configBossRushBuffById.Init(), BossRushBuffDescAll_1.configBossRushBuffDescAll.Init(),
            BossRushBuffDescById_1.configBossRushBuffDescById.Init(), BossRushMapMarkByActivityId_1
            .configBossRushMapMarkByActivityId.Init(), BossRushScoreAll_1.configBossRushScoreAll.Init(),
            BossRushScoreById_1.configBossRushScoreById.Init(), BossRushTaskConfigAll_1.configBossRushTaskConfigAll
            .Init(), BossRushTaskConfigByActivityId_1.configBossRushTaskConfigByActivityId.Init(),
            BossRushTaskConfigByTaskId_1.configBossRushTaskConfigByTaskId.Init(), BossRushTaskTabAll_1
            .configBossRushTaskTabAll.Init(), BossRushTaskTabByActivityId_1.configBossRushTaskTabByActivityId
        .Init(), BossRushTaskTabByTabId_1.configBossRushTaskTabByTabId.Init(), BoxStateById_1.configBoxStateById
            .Init(), BoxTypeById_1.configBoxTypeById.Init(), BranchLineAll_1.configBranchLineAll.Init(),
            BranchLineById_1.configBranchLineById.Init(), BroadcastImageById_1.configBroadcastImageById.Init(),
            BrochureByActivityIdAndType_1.configBrochureByActivityIdAndType.Init(), BrochureById_1
            .configBrochureById.Init(), BrokenRockConfigById_1.configBrokenRockConfigById.Init(),
            BrokenRockRingById_1.configBrokenRockRingById.Init(), BubbleDataByActionGuid_1
            .configBubbleDataByActionGuid.Init(), BuffById_1.configBuffById.Init(), BuffGetAll_1.configBuffGetAll
            .Init(), BuffEquipItemByItemId_1.configBuffEquipItemByItemId.Init(), BuffEquipItemByRoleId_1
            .configBuffEquipItemByRoleId.Init(), BuffGroupById_1.configBuffGroupById.Init(), BuffItemById_1
            .configBuffItemById.Init(), BuffItemByPublicCdGroup_1.configBuffItemByPublicCdGroup.Init(),
            BuffItemCdGroupById_1.configBuffItemCdGroupById.Init(), BuildingAll_1.configBuildingAll.Init(),
            BuildingById_1.configBuildingById.Init(), BuildingUpGradeCurveByGroupId_1
            .configBuildingUpGradeCurveByGroupId.Init(), BuildingUpGradeCurveByGroupIdAndLevel_1
            .configBuildingUpGradeCurveByGroupIdAndLevel.Init(), BulletPreloadByActorBlueprint_1
            .configBulletPreloadByActorBlueprint.Init(), BulletPreloadByActorBlueprintAndBulletId_1
            .configBulletPreloadByActorBlueprintAndBulletId.Init(), BulletPreloadByAll_1.configBulletPreloadByAll
            .Init(), BulletPreloadById_1.configBulletPreloadById.Init(), CalabashDevelopConditionById_1
            .configCalabashDevelopConditionById.Init(), CalabashDevelopRewardAll_1.configCalabashDevelopRewardAll
            .Init(), CalabashDevelopRewardByInteractAreaId_1.configCalabashDevelopRewardByInteractAreaId.Init(),
            CalabashDevelopRewardByMonsterId_1.configCalabashDevelopRewardByMonsterId.Init(), CalabashLevelAll_1
            .configCalabashLevelAll.Init(), CalabashLevelByLevel_1.configCalabashLevelByLevel.Init(),
            CalabashMeshById_1.configCalabashMeshById.Init(), CalabashMeshByMeshId_1.configCalabashMeshByMeshId
            .Init(), CalabashSkinAll_1.configCalabashSkinAll.Init(), CalabashSkinById_1.configCalabashSkinById
            .Init(), CalabashTransformById_1.configCalabashTransformById.Init(), CatchSignalDifficultyById_1
            .configCatchSignalDifficultyById.Init(), CatchSignalGameplayById_1.configCatchSignalGameplayById.Init(),
            CharacterAll_1.configCharacterAll.Init(), CharacterById_1.configCharacterById.Init(),
            CharacterAudioConfigById_1.configCharacterAudioConfigById.Init(),
            CharacterAudioConfigByIdWithDefaultId_1.configCharacterAudioConfigByIdWithDefaultId.Init(),
            CharacterDisplayStyleById_1.configCharacterDisplayStyleById.Init(), CharacterPreloadByAll_1
            .configCharacterPreloadByAll.Init(), CharacterPreloadById_1.configCharacterPreloadById.Init(),
            ChatById_1.configChatById.Init(), ChatBgAll_1.configChatBgAll.Init(), ChatBgById_1.configChatBgById
            .Init(), ChatDialogAll_1.configChatDialogAll.Init(), ChatDialogById_1.configChatDialogById.Init(),
            ChatExpressionAll_1.configChatExpressionAll.Init(), ChatExpressionByGroupId_1
            .configChatExpressionByGroupId.Init(), ChatExpressionById_1.configChatExpressionById.Init(),
            ChatExpressionGroupAll_1.configChatExpressionGroupAll.Init(), ChatExpressionGroupById_1
            .configChatExpressionGroupById.Init(), ChatFilterTypeAll_1.configChatFilterTypeAll.Init(),
            ChatFilterTypeById_1.configChatFilterTypeById.Init(), ChatPartnerById_1.configChatPartnerById.Init(),
            ChatPartnerByPartnerIdAndImageId_1.configChatPartnerByPartnerIdAndImageId.Init(), ChatPartnerFilterAll_1
            .configChatPartnerFilterAll.Init(), ChatPartnerFilterById_1.configChatPartnerFilterById.Init(),
            ChildUiCameraMappingAll_1.configChildUiCameraMappingAll.Init(), ChildUiCameraMappingById_1
            .configChildUiCameraMappingById.Init(), ChildUiCameraMappingByViewName_1
            .configChildUiCameraMappingByViewName.Init(), ChipHandBookAll_1.configChipHandBookAll.Init(),
            ChipHandBookById_1.configChipHandBookById.Init(), ChipHandBookByType_1.configChipHandBookByType.Init(),
            ChipTypeAll_1.configChipTypeAll.Init(), ChipTypeById_1.configChipTypeById.Init(),
            CiacconaActivityConfigById_1.configCiacconaActivityConfigById.Init(), CiacconaActivityRewardAll_1
            .configCiacconaActivityRewardAll.Init(), CiacconaActivityRewardById_1.configCiacconaActivityRewardById
            .Init(), CiacconaChapterSlotById_1.configCiacconaChapterSlotById.Init(), CiacconaGalChapterAll_1
            .configCiacconaGalChapterAll.Init(), CiacconaGalChapterById_1.configCiacconaGalChapterById.Init(),
            CiacconaGalChoiceById_1.configCiacconaGalChoiceById.Init(), CiacconaGalEndingAll_1
            .configCiacconaGalEndingAll.Init(), CiacconaGalEndingById_1.configCiacconaGalEndingById.Init(),
            CiacconaGalStepById_1.configCiacconaGalStepById.Init(), CiacconaGalSubEndingById_1
            .configCiacconaGalSubEndingById.Init(), CiacconaGalTextById_1.configCiacconaGalTextById.Init(),
            CipherGameplayById_1.configCipherGameplayById.Init(), CircumBaseByEntryType_1
            .configCircumBaseByEntryType.Init(), CircumEntryByEntryType_1.configCircumEntryByEntryType.Init(),
            CircumFluenceTaskById_1.configCircumFluenceTaskById.Init(), CircumFluenceTaskByTaskType_1
            .configCircumFluenceTaskByTaskType.Init(), CircumScoreRewardAll_1.configCircumScoreRewardAll.Init(),
            CircumScoreRewardById_1.configCircumScoreRewardById.Init(), ClimbById_1.configClimbById.Init(),
            ClueContentByGroupId_1.configClueContentByGroupId.Init(), ClueContentById_1.configClueContentById
        .Init(), ClueEntranceById_1.configClueEntranceById.Init(), CombinationActionAll_1.configCombinationActionAll
            .Init(), CombinationActionByActionName_1.configCombinationActionByActionName.Init(),
            CombinationActionByActionType_1.configCombinationActionByActionType.Init(), CombinationActionById_1
            .configCombinationActionById.Init(), CombinationAxisAll_1.configCombinationAxisAll.Init(),
            CombinationAxisByAxisName_1.configCombinationAxisByAxisName.Init(), CombinationAxisByAxisType_1
            .configCombinationAxisByAxisType.Init(), CombinationAxisById_1.configCombinationAxisById.Init(),
            ComboTeachingById_1.configComboTeachingById.Init(), ComboTeachingConditionById_1
            .configComboTeachingConditionById.Init(), ComicDisplayConfigById_1.configComicDisplayConfigById.Init(),
            ComicPrefabConfigById_1.configComicPrefabConfigById.Init(), CommonRewardViewDisplayById_1
            .configCommonRewardViewDisplayById.Init(), CommonSkillPreloadAll_1.configCommonSkillPreloadAll.Init(),
            CommonSkillPreloadById_1.configCommonSkillPreloadById.Init(), CommonTouchUiEditByEditGroup_1
            .configCommonTouchUiEditByEditGroup.Init(), CommonTouchUiEditById_1.configCommonTouchUiEditById.Init(),
            CommonTouchUiEditByPanelResId_1.configCommonTouchUiEditByPanelResId.Init(), CommonTouchUiEditGroupById_1
            .configCommonTouchUiEditGroupById.Init(), CommunicateById_1.configCommunicateById.Init(), CommunityAll_1
            .configCommunityAll.Init(), CommunityById_1.configCommunityById.Init(), CompositeRewardDisplayAll_1
            .configCompositeRewardDisplayAll.Init(), CompositeRewardDisplayById_1.configCompositeRewardDisplayById
            .Init(), CompositeRewardDisplayByIsDragonPool_1.configCompositeRewardDisplayByIsDragonPool.Init(),
            ConditionById_1.configConditionById.Init(), ConditionGroupById_1.configConditionGroupById.Init(),
            ConfirmBoxById_1.configConfirmBoxById.Init(), ConnectBlockWhiteAll_1.configConnectBlockWhiteAll.Init(),
            ConsumptiveActivityAll_1.configConsumptiveActivityAll.Init(), ConsumptiveActivityById_1
            .configConsumptiveActivityById.Init(), ConsumptiveTaskById_1.configConsumptiveTaskById.Init(),
            ConsumptiveTaskTabById_1.configConsumptiveTaskTabById.Init(), CookFixToolById_1.configCookFixToolById
            .Init(), CookFormulaAll_1.configCookFormulaAll.Init(), CookFormulaByFormulaItemId_1
            .configCookFormulaByFormulaItemId.Init(), CookFormulaById_1.configCookFormulaById.Init(), CookLevelAll_1
            .configCookLevelAll.Init(), CookLevelById_1.configCookLevelById.Init(), CookProcessMsgById_1
            .configCookProcessMsgById.Init(), CookProcessedAll_1.configCookProcessedAll.Init(), CookProcessedById_1
            .configCookProcessedById.Init(), CoopRoleByRoleId_1.configCoopRoleByRoleId.Init(),
            CoopRoleLevelAllLevelData_1.configCoopRoleLevelAllLevelData.Init(), CoopRoleLevelByID_1
            .configCoopRoleLevelByID.Init(), CoopSpRewardById_1.configCoopSpRewardById.Init(),
            CoopSpRewardListByActivityId_1.configCoopSpRewardListByActivityId.Init(), CoopTaskConfigByID_1
            .configCoopTaskConfigByID.Init(), CorniceChallengeById_1.configCorniceChallengeById.Init(),
            CorniceChallengeByMarkId_1.configCorniceChallengeByMarkId.Init(), CorniceQuestById_1
            .configCorniceQuestById.Init(), CountryAll_1.configCountryAll.Init(), CountryById_1.configCountryById
            .Init(), CouponById_1.configCouponById.Init(), CustomMarkAll_1.configCustomMarkAll.Init(),
            CustomMarkByMarkId_1.configCustomMarkByMarkId.Init(), CustomSequenceById_1.configCustomSequenceById
            .Init(), CustomSequenceLang_1.configCustomSequenceLang.Init(), CustomerServiceAll_1
            .configCustomerServiceAll.Init(), CustomerServiceById_1.configCustomerServiceById.Init(),
            CustomizedThumbnailById_1.configCustomizedThumbnailById.Init(), DaemonHackConfigCsvById_1
            .configDaemonHackConfigCsvById.Init(), DailyAdventureActivityByActivityId_1
            .configDailyAdventureActivityByActivityId.Init(), DailyAdventurePointById_1
            .configDailyAdventurePointById.Init(), DailyAdventureTaskByTaskId_1.configDailyAdventureTaskByTaskId
            .Init(), DailyTaskById_1.configDailyTaskById.Init(), DailyTaskGroupById_1.configDailyTaskGroupById
            .Init(), DamageByAll_1.configDamageByAll.Init(), DamageById_1.configDamageById.Init(),
            DamagePayloadById_1.configDamagePayloadById.Init(), DamageTextAll_1.configDamageTextAll.Init(),
            DamageTextAreaAll_1.configDamageTextAreaAll.Init(), DamageTextAreaById_1.configDamageTextAreaById
        .Init(), DangoById_1.configDangoById.Init(), DangoByType_1.configDangoByType.Init(), DangoBroadcastById_1
            .configDangoBroadcastById.Init(), DangoMonopolyByActivityId_1.configDangoMonopolyByActivityId.Init(),
            DangoMonopolyBoardByGroup_1.configDangoMonopolyBoardByGroup.Init(), DangoMonopolyBoardById_1
            .configDangoMonopolyBoardById.Init(), DangoMonopolyGridByGroup_1.configDangoMonopolyGridByGroup.Init(),
            DangoMonopolyGridById_1.configDangoMonopolyGridById.Init(), DangoMonopolyMapPointByActivityId_1
            .configDangoMonopolyMapPointByActivityId.Init(), DangoMonopolyPropertyById_1
            .configDangoMonopolyPropertyById.Init(), DangoMonopolyPropertyTypeByType_1
            .configDangoMonopolyPropertyTypeByType.Init(), DangoMonopolyTaskByGroup_1.configDangoMonopolyTaskByGroup
            .Init(), DangoMonopolyTaskById_1.configDangoMonopolyTaskById.Init(), DangoSkillById_1
            .configDangoSkillById.Init(), DangoSkillEffectById_1.configDangoSkillEffectById.Init(),
            DarkCoastDeliveryAll_1.configDarkCoastDeliveryAll.Init(), DarkCoastDeliveryById_1
            .configDarkCoastDeliveryById.Init(), DataLayerConfigById_1.configDataLayerConfigById.Init(),
            DaySelectPresetAll_1.configDaySelectPresetAll.Init(), DaySelectPresetById_1.configDaySelectPresetById
            .Init(), DebugCommandConfigById_1.configDebugCommandConfigById.Init(), DebugEntranceConfigAll_1
            .configDebugEntranceConfigAll.Init(), DebugEntranceConfigById_1.configDebugEntranceConfigById.Init(),
            DebugEntranceTypeConfigAll_1.configDebugEntranceTypeConfigAll.Init(), DebugEntranceTypeConfigById_1
            .configDebugEntranceTypeConfigById.Init(), DetectionDropDownTypeById_1.configDetectionDropDownTypeById
            .Init(), DetectionTabTypeById_1.configDetectionTabTypeById.Init(), DetectionTextById_1
            .configDetectionTextById.Init(), DetectionTitlePanelById_1.configDetectionTitlePanelById.Init(),
            DeviceInfoAll_1.configDeviceInfoAll.Init(), DevicePlatformById_1.configDevicePlatformById.Init(),
            DevicePlatformByPidAndVid_1.configDevicePlatformByPidAndVid.Init(), DeviceRenderFeatureByDeviceId_1
            .configDeviceRenderFeatureByDeviceId.Init(), DiceById_1.configDiceById.Init(), DigitalScreenById_1
            .configDigitalScreenById.Init(), DigitalScreenTextById_1.configDigitalScreenTextById.Init(),
            DirectTrainActivityAll_1.configDirectTrainActivityAll.Init(), DirectTrainActivityById_1
            .configDirectTrainActivityById.Init(), DirectTrainHighlightAll_1.configDirectTrainHighlightAll.Init(),
            DirectTrainHighlightById_1.configDirectTrainHighlightById.Init(), DirectTrainMainAll_1
            .configDirectTrainMainAll.Init(), DirectTrainMainByActivityId_1.configDirectTrainMainByActivityId
        .Init(), DollGrabItemComboCsvAll_1.configDollGrabItemComboCsvAll.Init(), DollGrabItemComboCsvById_1
            .configDollGrabItemComboCsvById.Init(), DollGrabItemsCsvById_1.configDollGrabItemsCsvById.Init(),
            DollGrabMachineHelpInfoAll_1.configDollGrabMachineHelpInfoAll.Init(), DoubleRewardActivityById_1
            .configDoubleRewardActivityById.Init(), DownLoadSubPackageAll_1.configDownLoadSubPackageAll.Init(),
            DownLoadSubPackageById_1.configDownLoadSubPackageById.Init(), DownLoadSubPackageByVersion_1
            .configDownLoadSubPackageByVersion.Init(), DownLoadTabAll_1.configDownLoadTabAll.Init(),
            DownLoadTabById_1.configDownLoadTabById.Init(), DownLoadVersionByType_1.configDownLoadVersionByType
            .Init(), DownLoadVersionByVersion_1.configDownLoadVersionByVersion.Init(), DragonPoolAll_1
            .configDragonPoolAll.Init(), DragonPoolByCoreId_1.configDragonPoolByCoreId.Init(), DragonPoolById_1
            .configDragonPoolById.Init(), DreamLinkRoleDungeonById_1.configDreamLinkRoleDungeonById.Init(),
            DreamLinkWorldRunById_1.configDreamLinkWorldRunById.Init(), DreamLinkWorldRunByMarkId_1
            .configDreamLinkWorldRunByMarkId.Init(), DrinksBatchingAll_1.configDrinksBatchingAll.Init(),
            DrinksBatchingById_1.configDrinksBatchingById.Init(), DrinksDialogById_1.configDrinksDialogById.Init(),
            DrinksDrinkBaseAll_1.configDrinksDrinkBaseAll.Init(), DrinksDrinkBaseById_1.configDrinksDrinkBaseById
            .Init(), DrinksDrinkMixAll_1.configDrinksDrinkMixAll.Init(), DrinksDrinkMixById_1
            .configDrinksDrinkMixById.Init(), DrinksFlavorRangeByGroupId_1.configDrinksFlavorRangeByGroupId.Init(),
            DrinksFlavorRangeById_1.configDrinksFlavorRangeById.Init(), DrinksFlavorTypeById_1
            .configDrinksFlavorTypeById.Init(), DrinksOrnamentAll_1.configDrinksOrnamentAll.Init(),
            DrinksOrnamentById_1.configDrinksOrnamentById.Init(), DrinksParamById_1.configDrinksParamById.Init(),
            DrinksRequireListById_1.configDrinksRequireListById.Init(), DrinksRequireListByRoleId_1
            .configDrinksRequireListByRoleId.Init(), DrinksRoleInviteAll_1.configDrinksRoleInviteAll.Init(),
            DrinksRoleInviteById_1.configDrinksRoleInviteById.Init(), DrinksRoleLikeDrinkById_1
            .configDrinksRoleLikeDrinkById.Init(), DrinksStepConfigById_1.configDrinksStepConfigById.Init(),
            DropCatchDropItemAll_1.configDropCatchDropItemAll.Init(), DropCatchDropItemById_1
            .configDropCatchDropItemById.Init(), DropCatchDropPoolById_1.configDropCatchDropPoolById.Init(),
            DropCatchGameplayByActivityId_1.configDropCatchGameplayByActivityId.Init(), DropCatchGameplayById_1
            .configDropCatchGameplayById.Init(), DropCatchRewardById_1.configDropCatchRewardById.Init(),
            DropCatchRoleAll_1.configDropCatchRoleAll.Init(), DropCatchRoleById_1.configDropCatchRoleById.Init(),
            DropCatchRoleBookAll_1.configDropCatchRoleBookAll.Init(), DropCatchRoleBookById_1
            .configDropCatchRoleBookById.Init(), DropPackageById_1.configDropPackageById.Init(), DropShowPlanById_1
            .configDropShowPlanById.Init(), DungeonDetectionAll_1.configDungeonDetectionAll.Init(),
            DungeonDetectionByDungeonId_1.configDungeonDetectionByDungeonId.Init(), DungeonDetectionById_1
            .configDungeonDetectionById.Init(), DungeonPackInfoAll_1.configDungeonPackInfoAll.Init(),
            DungeonPackInfoByDungeonId_1.configDungeonPackInfoByDungeonId.Init(), DynamicMapMarkAll_1
            .configDynamicMapMarkAll.Init(), DynamicMapMarkByMapId_1.configDynamicMapMarkByMapId.Init(),
            DynamicMapMarkByMarkId_1.configDynamicMapMarkByMarkId.Init(), EdgeRunnerById_1.configEdgeRunnerById
            .Init(), EdgeRunnerLordGymByActivityId_1.configEdgeRunnerLordGymByActivityId.Init(),
            EdgeRunnerLordGymById_1.configEdgeRunnerLordGymById.Init(), EdgeRunnerRewardAll_1
            .configEdgeRunnerRewardAll.Init(), EdgeRunnerRewardById_1.configEdgeRunnerRewardById.Init(),
            EdgeRunnerScoreRewardById_1.configEdgeRunnerScoreRewardById.Init(), EdgeRunnerTagAll_1
            .configEdgeRunnerTagAll.Init(), EdgeRunnerTagById_1.configEdgeRunnerTagById.Init(),
            EdgeRunnerTrialByActivityId_1.configEdgeRunnerTrialByActivityId.Init(),
            EdgeRunnerTrialByCyberPunkActivityId_1.configEdgeRunnerTrialByCyberPunkActivityId.Init(),
            EdgeRunnerTrialById_1.configEdgeRunnerTrialById.Init(), EdgeRunnerUnlockAll_1.configEdgeRunnerUnlockAll
            .Init(), EdgeRunnerUnlockById_1.configEdgeRunnerUnlockById.Init(), EffectConfigById_1
            .configEffectConfigById.Init(), EffectCsvConfigById_1.configEffectCsvConfigById.Init(),
            EffectSaveByEffectId_1.configEffectSaveByEffectId.Init(), EffectSaveByEffectPath_1
            .configEffectSaveByEffectPath.Init(), EffectSpecDataById_1.configEffectSpecDataById.Init(),
            EffectSpecDataGetAll_1.configEffectSpecDataGetAll.Init(), ElementIconTagById_1.configElementIconTagById
            .Init(), ElementInfoAll_1.configElementInfoAll.Init(), ElementInfoById_1.configElementInfoById.Init(),
            ElementInfoById2_1.configElementInfoById2.Init(), ElementLevelByLevel_1.configElementLevelByLevel
        .Init(), ElementReactionMatrixAll_1.configElementReactionMatrixAll.Init(), ElementalReactionAll_1
            .configElementalReactionAll.Init(), ElementalReactionByReactionId_1.configElementalReactionByReactionId
            .Init(), EmotionBubbleAnimalConfigAll_1.configEmotionBubbleAnimalConfigAll.Init(),
            EmotionBubbleAnimalConfigByBp_1.configEmotionBubbleAnimalConfigByBp.Init(), EmotionBubbleConfigAll_1
            .configEmotionBubbleConfigAll.Init(), EmotionBubbleConfigByName_1.configEmotionBubbleConfigByName
        .Init(), EmotionBubbleMonsterConfigAll_1.configEmotionBubbleMonsterConfigAll.Init(),
            EmotionBubbleMonsterConfigByBp_1.configEmotionBubbleMonsterConfigByBp.Init(), EncircleChallengeById_1
            .configEncircleChallengeById.Init(), EncircleChallengeGroupByActivityId_1
            .configEncircleChallengeGroupByActivityId.Init(), EncircleChallengeGroupByDay_1
            .configEncircleChallengeGroupByDay.Init(), EncircleChallengeGroupById_1.configEncircleChallengeGroupById
            .Init(), EncircleMapByMapId_1.configEncircleMapByMapId.Init(), EncircleMapItemById_1
            .configEncircleMapItemById.Init(), EnrichmentAreaConfigByEnrichmentId_1
            .configEnrichmentAreaConfigByEnrichmentId.Init(), EnrichmentAreaConfigByItemId_1
            .configEnrichmentAreaConfigByItemId.Init(), EntityAudioConfigById_1.configEntityAudioConfigById.Init(),
            EntityAudioConfigByIdWithZero_1.configEntityAudioConfigByIdWithZero.Init(), EntityGravityConfigAll_1
            .configEntityGravityConfigAll.Init(), EntityGravityConfigByMapIdAndEntityId_1
            .configEntityGravityConfigByMapIdAndEntityId.Init(), EntityOwnerDataByGuid_1.configEntityOwnerDataByGuid
            .Init(), EntityOwnerDataById_1.configEntityOwnerDataById.Init(), EntitySelfEventConfigById_1
            .configEntitySelfEventConfigById.Init(), EntitySelfEventConfigByKey_1.configEntitySelfEventConfigByKey
            .Init(), EntitySkillPreloadByActorBlueprint_1.configEntitySkillPreloadByActorBlueprint.Init(),
            EntitySkillPreloadByActorBlueprintAndSkillId_1.configEntitySkillPreloadByActorBlueprintAndSkillId
        .Init(), EntitySkillPreloadByAll_1.configEntitySkillPreloadByAll.Init(), EntitySkillPreloadById_1
            .configEntitySkillPreloadById.Init(), EntityVoxelInfoByMapIdAndEntityId_1
            .configEntityVoxelInfoByMapIdAndEntityId.Init(), EntranceIconTagById_1.configEntranceIconTagById.Init(),
            EntrustFinishDialogByEntrustIdAndLevel_1.configEntrustFinishDialogByEntrustIdAndLevel.Init(),
            EntrustRoleAll_1.configEntrustRoleAll.Init(), EntrustRoleById_1.configEntrustRoleById.Init(),
            EntrustTypeById_1.configEntrustTypeById.Init(), ErrorCodeById_1.configErrorCodeById.Init(),
            EvaluateById_1.configEvaluateById.Init(), ExchangeRewardById_1.configExchangeRewardById.Init(),
            ExchangeSharedById_1.configExchangeSharedById.Init(), ExecutionConfById_1.configExecutionConfById
        .Init(), ExhibitPhantomByBodyType_1.configExhibitPhantomByBodyType.Init(), ExhibitPhantomById_1
            .configExhibitPhantomById.Init(), ExhibitWeaponTransformById_1.configExhibitWeaponTransformById.Init(),
            ExploreActivityById_1.configExploreActivityById.Init(), ExploreActivityTaskByActivityId_1
            .configExploreActivityTaskByActivityId.Init(), ExploreActivityTaskByTaskId_1
            .configExploreActivityTaskByTaskId.Init(), ExploreProgressAll_1.configExploreProgressAll.Init(),
            ExploreProgressByArea_1.configExploreProgressByArea.Init(), ExploreProgressById_1
            .configExploreProgressById.Init(), ExploreProgressRewardAll_1.configExploreProgressRewardAll.Init(),
            ExploreProgressRewardByArea_1.configExploreProgressRewardByArea.Init(), ExploreRewardByCountry_1
            .configExploreRewardByCountry.Init(), ExploreRewardById_1.configExploreRewardById.Init(),
            ExploreRewardDisplayById_1.configExploreRewardDisplayById.Init(), ExploreRouletteAll_1
            .configExploreRouletteAll.Init(), ExploreRouletteReplaceAll_1.configExploreRouletteReplaceAll.Init(),
            ExploreRouletteReplaceById_1.configExploreRouletteReplaceById.Init(), ExploreRouletteTypeAll_1
            .configExploreRouletteTypeAll.Init(), ExploreRouletteTypeById_1.configExploreRouletteTypeById.Init(),
            ExploreScoreAll_1.configExploreScoreAll.Init(), ExploreScoreByArea_1.configExploreScoreByArea.Init(),
            ExploreSkillInteractById_1.configExploreSkillInteractById.Init(), ExploreToolsAll_1
            .configExploreToolsAll.Init(), ExploreToolsByPhantomSkillId_1.configExploreToolsByPhantomSkillId.Init(),
            ExploreTypeByType_1.configExploreTypeByType.Init(), ExternalSourceSettingById_1
            .configExternalSourceSettingById.Init(), FaceExpressionDataById_1.configFaceExpressionDataById.Init(),
            FarmGoldActivityAll_1.configFarmGoldActivityAll.Init(), FarmGoldActivityByActivityIdAndInstanceId_1
            .configFarmGoldActivityByActivityIdAndInstanceId.Init(), FarmGoldActivityById_1
            .configFarmGoldActivityById.Init(), FarmGoldDifficultyAll_1.configFarmGoldDifficultyAll.Init(),
            FarmGoldDifficultyById_1.configFarmGoldDifficultyById.Init(), FarmGoldMapMarkByActivityId_1
            .configFarmGoldMapMarkByActivityId.Init(), FarmGoldScoreAll_1.configFarmGoldScoreAll.Init(),
            FarmGoldScoreByActivityId_1.configFarmGoldScoreByActivityId.Init(), FarmGoldScoreById_1
            .configFarmGoldScoreById.Init(), FavorGoodsByRoleId_1.configFavorGoodsByRoleId.Init(),
            FavorLevelByLevel_1.configFavorLevelByLevel.Init(), FavorRoleInfoByRoleId_1.configFavorRoleInfoByRoleId
            .Init(), FavorStoryByRoleId_1.configFavorStoryByRoleId.Init(), FavorTabCameraById_1
            .configFavorTabCameraById.Init(), FavorWordByRoleIdAndType_1.configFavorWordByRoleIdAndType.Init(),
            FeedingAnimalById_1.configFeedingAnimalById.Init(), FeiXuePreheatById_1.configFeiXuePreheatById.Init(),
            FightFormationById_1.configFightFormationById.Init(), FightPhotoFrameStyleAll_1
            .configFightPhotoFrameStyleAll.Init(), FightPhotoFrameStyleById_1.configFightPhotoFrameStyleById.Init(),
            FightPhotoOptionAll_1.configFightPhotoOptionAll.Init(), FightPhotoOptionById_1
            .configFightPhotoOptionById.Init(), FightPhotoSetupAll_1.configFightPhotoSetupAll.Init(),
            FightPhotoSetupById_1.configFightPhotoSetupById.Init(), FightPhotoTabAll_1.configFightPhotoTabAll
        .Init(), FightPhotoTabById_1.configFightPhotoTabById.Init(), FilterById_1.configFilterById.Init(),
            FilterRuleById_1.configFilterRuleById.Init(), FilterSeniorSettingAll_1.configFilterSeniorSettingAll
            .Init(), FilterSeniorSettingById_1.configFilterSeniorSettingById.Init(), FilterSettingAll_1
            .configFilterSettingAll.Init(), FilterSettingById_1.configFilterSettingById.Init(),
            FilterSortConfigById_1.configFilterSortConfigById.Init(), FilterSortGroupById_1
            .configFilterSortGroupById.Init(), FindSunSpiritById_1.configFindSunSpiritById.Init(),
            FishingActivityByActivityId_1.configFishingActivityByActivityId.Init(), FishingActivityGroupAll_1
            .configFishingActivityGroupAll.Init(), FishingActivityGroupById_1.configFishingActivityGroupById.Init(),
            FishingActivityLimitTaskByTaskId_1.configFishingActivityLimitTaskByTaskId.Init(),
            FishingActivityMilestoneAll_1.configFishingActivityMilestoneAll.Init(), FishingActivityMilestoneById_1
            .configFishingActivityMilestoneById.Init(), FishingDeliveryById_1.configFishingDeliveryById.Init(),
            FishingEntrustById_1.configFishingEntrustById.Init(), FishingEntrustPoolAll_1
            .configFishingEntrustPoolAll.Init(), FishingEntrustPoolById_1.configFishingEntrustPoolById.Init(),
            FishingEntrustTypeById_1.configFishingEntrustTypeById.Init(), FishingGridItemShapeById_1
            .configFishingGridItemShapeById.Init(), FishingIllustratedRewardById_1
            .configFishingIllustratedRewardById.Init(), FishingItemAll_1.configFishingItemAll.Init(),
            FishingItemById_1.configFishingItemById.Init(), FishingManualRefreshByEntrustPoolTypeAndStar_1
            .configFishingManualRefreshByEntrustPoolTypeAndStar.Init(), FishingManualRefreshById_1
            .configFishingManualRefreshById.Init(), FishingNoticeById_1.configFishingNoticeById.Init(),
            FishingNpcPerformById_1.configFishingNpcPerformById.Init(), FishingPointByEntityConfigId_1
            .configFishingPointByEntityConfigId.Init(), FishingPointById_1.configFishingPointById.Init(),
            FishingPointByShowItem_1.configFishingPointByShowItem.Init(), FishingPortById_1.configFishingPortById
            .Init(), FishingPositionById_1.configFishingPositionById.Init(), FishingQteConfigById_1
            .configFishingQteConfigById.Init(), FishingQualityById_1.configFishingQualityById.Init(),
            FishingReputationAll_1.configFishingReputationAll.Init(), FishingReputationByLevel_1
            .configFishingReputationByLevel.Init(), FishingShipSkinAll_1.configFishingShipSkinAll.Init(),
            FishingShipSkinById_1.configFishingShipSkinById.Init(), FishingTagById_1.configFishingTagById.Init(),
            FishingTechAll_1.configFishingTechAll.Init(), FishingTechById_1.configFishingTechById.Init(),
            FishingTechEffectById_1.configFishingTechEffectById.Init(), FishingTechEffectByType_1
            .configFishingTechEffectByType.Init(), FlagAreaByAreaId_1.configFlagAreaByAreaId.Init(),
            FlagAreaByEntity_1.configFlagAreaByEntity.Init(), FlagAreaById_1.configFlagAreaById.Init(),
            FlagChallengeActivityByActivityId_1.configFlagChallengeActivityByActivityId.Init(),
            FlagChallengeAreaAll_1.configFlagChallengeAreaAll.Init(), FlagChallengeAreaById_1
            .configFlagChallengeAreaById.Init(), FlagChallengeAreaByLevelId_1.configFlagChallengeAreaByLevelId
            .Init(), FlagChallengeLevelById_1.configFlagChallengeLevelById.Init(), FlagChallengeLevelDiffShowAll_1
            .configFlagChallengeLevelDiffShowAll.Init(), FlagChallengeMonLevelById_1.configFlagChallengeMonLevelById
            .Init(), FlagChallengeRoleBuffByActivityId_1.configFlagChallengeRoleBuffByActivityId.Init(),
            FlagChallengeRoleBuffById_1.configFlagChallengeRoleBuffById.Init(),
            FlagChallengeRoleGrowthByActivityId_1.configFlagChallengeRoleGrowthByActivityId.Init(),
            FlagChallengeRoleGrowthByActivityIdAndLevel_1.configFlagChallengeRoleGrowthByActivityIdAndLevel.Init(),
            FlagChallengeRoleGrowthById_1.configFlagChallengeRoleGrowthById.Init(),
            FlagChallengeRoleLevelByActivityId_1.configFlagChallengeRoleLevelByActivityId.Init(),
            FlagChallengeRoleLevelByActivityIdAndLevel_1.configFlagChallengeRoleLevelByActivityIdAndLevel.Init(),
            FlagChallengeRoleLevelById_1.configFlagChallengeRoleLevelById.Init(), FlagChallengeTaskById_1
            .configFlagChallengeTaskById.Init(), FlagStrongholdById_1.configFlagStrongholdById.Init(),
            FloroRanchActionById_1.configFloroRanchActionById.Init(), FloroRanchActivityById_1
            .configFloroRanchActivityById.Init(), FloroRanchAudioAll_1.configFloroRanchAudioAll.Init(),
            FloroRanchAudioByCharacterType_1.configFloroRanchAudioByCharacterType.Init(), FloroRanchAudioById_1
            .configFloroRanchAudioById.Init(), FloroRanchBuffAll_1.configFloroRanchBuffAll.Init(),
            FloroRanchBuffById_1.configFloroRanchBuffById.Init(), FloroRanchCardAll_1.configFloroRanchCardAll
        .Init(), FloroRanchCardById_1.configFloroRanchCardById.Init(), FloroRanchCardGroupAll_1
            .configFloroRanchCardGroupAll.Init(), FloroRanchCardGroupById_1.configFloroRanchCardGroupById.Init(),
            FloroRanchCurrencyAll_1.configFloroRanchCurrencyAll.Init(), FloroRanchCurrencyById_1
            .configFloroRanchCurrencyById.Init(), FloroRanchEventAll_1.configFloroRanchEventAll.Init(),
            FloroRanchEventById_1.configFloroRanchEventById.Init(), FloroRanchEventGroupById_1
            .configFloroRanchEventGroupById.Init(), FloroRanchFilterTypeAll_1.configFloroRanchFilterTypeAll.Init(),
            FloroRanchFilterTypeById_1.configFloroRanchFilterTypeById.Init(), FloroRanchInsByActivityId_1
            .configFloroRanchInsByActivityId.Init(), FloroRanchInsById_1.configFloroRanchInsById.Init(),
            FloroRanchRaceAll_1.configFloroRanchRaceAll.Init(), FloroRanchRaceById_1.configFloroRanchRaceById
        .Init(), FloroRanchRarityAll_1.configFloroRanchRarityAll.Init(), FloroRanchRarityById_1
            .configFloroRanchRarityById.Init(), FloroRanchRewardByActivityId_1.configFloroRanchRewardByActivityId
            .Init(), FloroRanchRewardById_1.configFloroRanchRewardById.Init(), FloroRanchSkillAll_1
            .configFloroRanchSkillAll.Init(), FloroRanchSkillById_1.configFloroRanchSkillById.Init(),
            FloroRanchSubInsById_1.configFloroRanchSubInsById.Init(), FloroRanchTagAll_1.configFloroRanchTagAll
            .Init(), FloroRanchTagById_1.configFloroRanchTagById.Init(), FloroRanchTaskByActivityId_1
            .configFloroRanchTaskByActivityId.Init(), FloroRanchTaskById_1.configFloroRanchTaskById.Init(),
            FloroRanchTaskTabAll_1.configFloroRanchTaskTabAll.Init(), FloroRanchTaskTabById_1
            .configFloroRanchTaskTabById.Init(), FloroRanchTechByActivityId_1.configFloroRanchTechByActivityId
            .Init(), FloroRanchTechById_1.configFloroRanchTechById.Init(), FloroRanchTerrainAll_1
            .configFloroRanchTerrainAll.Init(), FloroRanchTerrainById_1.configFloroRanchTerrainById.Init(),
            FloroRanchToyAll_1.configFloroRanchToyAll.Init(), FloroRanchToyById_1.configFloroRanchToyById.Init(),
            FloroRanchWeeklyChoiceAll_1.configFloroRanchWeeklyChoiceAll.Init(), FloroRanchWeeklyChoiceById_1
            .configFloroRanchWeeklyChoiceById.Init(), FloroRanchWeeklyEventAll_1.configFloroRanchWeeklyEventAll
            .Init(), FloroRanchWeeklyEventById_1.configFloroRanchWeeklyEventById.Init(), FlowById_1.configFlowById
            .Init(), FlowStateByStateKey_1.configFlowStateByStateKey.Init(), FlowTemplateDataById_1
            .configFlowTemplateDataById.Init(), FlowTextByIdAndFlowListId_1.configFlowTextByIdAndFlowListId.Init(),
            FlowTextLang_1.configFlowTextLang.Init(), FlySkinConfigById_1.configFlySkinConfigById.Init(),
            FlySkinConfigByType_1.configFlySkinConfigByType.Init(), FogBlockAll_1.configFogBlockAll.Init(),
            FogBlockByBlock_1.configFogBlockByBlock.Init(), FogBlockByBlockAndMapId_1.configFogBlockByBlockAndMapId
            .Init(), FogTextureConfigAll_1.configFogTextureConfigAll.Init(), FogTextureConfigByBlock_1
            .configFogTextureConfigByBlock.Init(), FogTextureConfigByBlockAndMapId_1
            .configFogTextureConfigByBlockAndMapId.Init(), FogTextureConfigByBlockAndMapIdAndGravity_1
            .configFogTextureConfigByBlockAndMapIdAndGravity.Init(), FogTextureConfigByMapId_1
            .configFogTextureConfigByMapId.Init(), FoleySynthBoneConfigById_1.configFoleySynthBoneConfigById.Init(),
            FoleySynthConfigById_1.configFoleySynthConfigById.Init(), FoleySynthConfigByIdWithDefaultId_1
            .configFoleySynthConfigByIdWithDefaultId.Init(), ForgeFormulaAll_1.configForgeFormulaAll.Init(),
            ForgeFormulaByFormulaItemId_1.configForgeFormulaByFormulaItemId.Init(), ForgeFormulaById_1
            .configForgeFormulaById.Init(), ForgeFormulaByTypeId_1.configForgeFormulaByTypeId.Init(),
            FormationPropertyAll_1.configFormationPropertyAll.Init(), FormationPropertyById_1
            .configFormationPropertyById.Init(), FriendFilterAll_1.configFriendFilterAll.Init(),
            FunPlayActivityChallengeById_1.configFunPlayActivityChallengeById.Init(), FunPlaySharpCommentById_1
            .configFunPlaySharpCommentById.Init(), FuncMenuReplaceAll_1.configFuncMenuReplaceAll.Init(),
            FuncMenuReplaceId_1.configFuncMenuReplaceId.Init(), FuncMenuReplaceInstSubType_1
            .configFuncMenuReplaceInstSubType.Init(), FuncMenuWheelAll_1.configFuncMenuWheelAll.Init(),
            FuncMenuWheelByFuncId_1.configFuncMenuWheelByFuncId.Init(), FunctionConditionByFunctionId_1
            .configFunctionConditionByFunctionId.Init(), FunctionMenuAll_1.configFunctionMenuAll.Init(),
            FunctionMenuByFunctionId_1.configFunctionMenuByFunctionId.Init(), FunctionOpenViewLimitAll_1
            .configFunctionOpenViewLimitAll.Init(), FurnitureAll_1.configFurnitureAll.Init(),
            FurnitureByActivityId_1.configFurnitureByActivityId.Init();
        FurnitureById_1.configFurnitureById.Init(), FurnitureBySourceTypeAndGetWayId_1
            .configFurnitureBySourceTypeAndGetWayId.Init(), FurnitureByTagId_1.configFurnitureByTagId.Init(),
            FurnitureDiyTagAll_1.configFurnitureDiyTagAll.Init(), FurnitureDiyTagById_1.configFurnitureDiyTagById
            .Init(), FurnitureFilterConfigAll_1.configFurnitureFilterConfigAll.Init(), FurnitureFilterConfigById_1
            .configFurnitureFilterConfigById.Init(), FurniturePresetConfigByAreaId_1
            .configFurniturePresetConfigByAreaId.Init(), FurnitureQualityConfigById_1
            .configFurnitureQualityConfigById.Init(), GPUMonsterById_1.configGPUMonsterById.Init(), GPURoleById_1
            .configGPURoleById.Init(), GaChaShareById_1.configGaChaShareById.Init(), GachaAll_1.configGachaAll
            .Init(), GachaById_1.configGachaById.Init(), GachaAccumulateById_1.configGachaAccumulateById.Init(),
            GachaEffectConfigByTimesAndQuality_1.configGachaEffectConfigByTimesAndQuality.Init(), GachaPoolById_1
            .configGachaPoolById.Init(), GachaRoleDevelopInsByDungeonDetection_1
            .configGachaRoleDevelopInsByDungeonDetection.Init(), GachaRoleDevelopInsById_1
            .configGachaRoleDevelopInsById.Init(), GachaRoleDevelopInsByRoleId_1.configGachaRoleDevelopInsByRoleId
            .Init(), GachaSequenceConfigById_1.configGachaSequenceConfigById.Init(), GachaTextureInfoById_1
            .configGachaTextureInfoById.Init(), GachaViewInfoById_1.configGachaViewInfoById.Init(),
            GachaViewTypeInfoByType_1.configGachaViewTypeInfoByType.Init(), GachaWeaponSeqConfigById_1
            .configGachaWeaponSeqConfigById.Init(), GachaWeaponTransformById_1.configGachaWeaponTransformById
        .Init(), GamePlayInformationGroupById_1.configGamePlayInformationGroupById.Init(),
            GamePlayInformationInfoById_1.configGamePlayInformationInfoById.Init(), GamePlayScanByUid_1
            .configGamePlayScanByUid.Init(), GamePlayScanCompositeByUid_1.configGamePlayScanCompositeByUid.Init(),
            GamepadKeyById_1.configGamepadKeyById.Init(), GamepadKeyByKeyName_1.configGamepadKeyByKeyName.Init(),
            GameplayCueById_1.configGameplayCueById.Init(), GatherActivityAll_1.configGatherActivityAll.Init(),
            GatherActivityById_1.configGatherActivityById.Init(), GenderTextByMaleText_1.configGenderTextByMaleText
            .Init(), GenericPromptByTipsId_1.configGenericPromptByTipsId.Init(), GenericPromptTypesByTypeId_1
            .configGenericPromptTypesByTypeId.Init(), GeographyHandBookAll_1.configGeographyHandBookAll.Init(),
            GeographyHandBookById_1.configGeographyHandBookById.Init(), GeographyHandBookByTabType_1
            .configGeographyHandBookByTabType.Init(), GeographyHandBookByTabTypeAndType_1
            .configGeographyHandBookByTabTypeAndType.Init(), GeographyHandBookByType_1.configGeographyHandBookByType
            .Init(), GeographyTabTypeAll_1.configGeographyTabTypeAll.Init(), GeographyTabTypeById_1
            .configGeographyTabTypeById.Init(), GeographyTypeAll_1.configGeographyTypeAll.Init(),
            GeographyTypeById_1.configGeographyTypeById.Init(), GiftPackageAll_1.configGiftPackageAll.Init(),
            GiftPackageById_1.configGiftPackageById.Init(), GivebackScoreRewardAll_1.configGivebackScoreRewardAll
            .Init(), GivebackScoreRewardById_1.configGivebackScoreRewardById.Init(), GivebackTaskAll_1
            .configGivebackTaskAll.Init(), GivebackTaskByTaskId_1.configGivebackTaskByTaskId.Init(),
            GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.Init(), GmAccountAll_1.configGmAccountAll
            .Init(), GmAccountById_1.configGmAccountById.Init(), GmOrderConfigAll_1.configGmOrderConfigAll.Init(),
            GmOrderConfigById_1.configGmOrderConfigById.Init(), GmOrderListAll_1.configGmOrderListAll.Init(),
            GmOrderListById_1.configGmOrderListById.Init(), GmTypeInfoAll_1.configGmTypeInfoAll.Init(),
            GmTypeInfoById_1.configGmTypeInfoById.Init(), GolemCrackById_1.configGolemCrackById.Init(),
            GongduolaPassengerVoiceConfigById_1.configGongduolaPassengerVoiceConfigById.Init(),
            GongduolaPassengerVoiceConfigByRoleIdAndTriggerType_1
            .configGongduolaPassengerVoiceConfigByRoleIdAndTriggerType.Init(),
            GongduolaPassengerVoiceConfigByRoleIdAndVehicleTriggerType_1
            .configGongduolaPassengerVoiceConfigByRoleIdAndVehicleTriggerType.Init(), GuessJokerAIPlotConfigAll_1
            .configGuessJokerAIPlotConfigAll.Init(), GuessJokerAIPlotConfigById_1.configGuessJokerAIPlotConfigById
            .Init(), GuessJokerAiConfigAll_1.configGuessJokerAiConfigAll.Init(), GuessJokerAiConfigById_1
            .configGuessJokerAiConfigById.Init(), GuessJokerAiConfigByNpcId_1.configGuessJokerAiConfigByNpcId
        .Init(), GuessJokerLevelAll_1.configGuessJokerLevelAll.Init(), GuessJokerLevelById_1
            .configGuessJokerLevelById.Init(), GuessJokerParamByKey_1.configGuessJokerParamByKey.Init(),
            GuessJokerPlotConfigById_1.configGuessJokerPlotConfigById.Init(), GuideDataById_1.configGuideDataById
            .Init(), GuideDownLoadQuestAll_1.configGuideDownLoadQuestAll.Init(), GuideDownLoadQuestById_1
            .configGuideDownLoadQuestById.Init(), GuideDungeonSetDefineByStrId_1.configGuideDungeonSetDefineByStrId
            .Init(), GuideDungeonTypeSetById_1.configGuideDungeonTypeSetById.Init(), GuideFocusNewByGuideId_1
            .configGuideFocusNewByGuideId.Init(), GuideFromMontageByEventGroupId_1
            .configGuideFromMontageByEventGroupId.Init(), GuideGroupAll_1.configGuideGroupAll.Init(),
            GuideGroupById_1.configGuideGroupById.Init(), GuideStepAll_1.configGuideStepAll.Init(), GuideStepById_1
            .configGuideStepById.Init(), GuideTipsByGuideId_1.configGuideTipsByGuideId.Init(), GuideTutorialAll_1
            .configGuideTutorialAll.Init(), GuideTutorialById_1.configGuideTutorialById.Init(),
            GuideTutorialPageById_1.configGuideTutorialPageById.Init(), H5CircumUrlById_1.configH5CircumUrlById
            .Init(), H5JumpActivityById_1.configH5JumpActivityById.Init(), HandBookEntranceAll_1
            .configHandBookEntranceAll.Init(), HandBookEntranceById_1.configHandBookEntranceById.Init(),
            HandBookQuestTabAll_1.configHandBookQuestTabAll.Init(), HandBookQuestTabById_1
            .configHandBookQuestTabById.Init(), HardnessModeById_1.configHardnessModeById.Init(), HeadIconById_1
            .configHeadIconById.Init(), HeadIconEnergyBarAll_1.configHeadIconEnergyBarAll.Init(),
            HeadIconEnergyBarById_1.configHeadIconEnergyBarById.Init(), HelpTextByGroupId_1.configHelpTextByGroupId
            .Init(), HelpTextById_1.configHelpTextById.Init(), HiddenBossWindowById_1.configHiddenBossWindowById
            .Init(), HiddenQuestWhiteByQuestId_1.configHiddenQuestWhiteByQuestId.Init(), HomeBtnStyleById_1
            .configHomeBtnStyleById.Init(), HonamiSteadyConsumeByCostGroup_1.configHonamiSteadyConsumeByCostGroup
            .Init(), HonamiStoryActivityAll_1.configHonamiStoryActivityAll.Init(), HonamiStoryActivityByActivityId_1
            .configHonamiStoryActivityByActivityId.Init(), HonamiStoryAreaByActivityId_1
            .configHonamiStoryAreaByActivityId.Init(), HonamiStoryAreaById_1.configHonamiStoryAreaById.Init(),
            HonamiStoryAreaTaskByActivityId_1.configHonamiStoryAreaTaskByActivityId.Init(),
            HonamiStoryAreaTaskById_1.configHonamiStoryAreaTaskById.Init(), HonamiStoryBackPackById_1
            .configHonamiStoryBackPackById.Init(), HonamiStoryBuffTempById_1.configHonamiStoryBuffTempById.Init(),
            HonamiStoryBuffTempLibraryById_1.configHonamiStoryBuffTempLibraryById.Init(),
            HonamiStoryDangerLevelById_1.configHonamiStoryDangerLevelById.Init(), HonamiStoryEffectById_1
            .configHonamiStoryEffectById.Init(), HonamiStoryEquipById_1.configHonamiStoryEquipById.Init(),
            HonamiStoryItemById_1.configHonamiStoryItemById.Init(), HonamiStoryItemCollectionByActivityId_1
            .configHonamiStoryItemCollectionByActivityId.Init(), HonamiStoryItemCollectionByItemId_1
            .configHonamiStoryItemCollectionByItemId.Init(), HonamiStoryItemQualityAll_1
            .configHonamiStoryItemQualityAll.Init(), HonamiStoryItemQualityById_1.configHonamiStoryItemQualityById
            .Init(), HonamiStoryLifeSupportByActivityId_1.configHonamiStoryLifeSupportByActivityId.Init(),
            HonamiStoryLifeSupportById_1.configHonamiStoryLifeSupportById.Init(), HonamiStoryLimitTaskByActivityId_1
            .configHonamiStoryLimitTaskByActivityId.Init(), HonamiStoryLimitTaskById_1
            .configHonamiStoryLimitTaskById.Init(), HonamiStoryLoadingPerformByBTId_1
            .configHonamiStoryLoadingPerformByBTId.Init(), HonamiStoryLoadingPerformByBTIdAndTiming_1
            .configHonamiStoryLoadingPerformByBTIdAndTiming.Init(), HonamiStoryLoadingPerformById_1
            .configHonamiStoryLoadingPerformById.Init(), HonamiStoryLoadingPerformByTiming_1
            .configHonamiStoryLoadingPerformByTiming.Init(), HonamiStoryMapMarkAll_1.configHonamiStoryMapMarkAll
            .Init(), HonamiStoryMapMarkById_1.configHonamiStoryMapMarkById.Init(), HonamiStoryMarkWhiteListAll_1
            .configHonamiStoryMarkWhiteListAll.Init(), HonamiStoryMarkWhiteListById_1
            .configHonamiStoryMarkWhiteListById.Init(), HonamiStoryMascotByActivityId_1
            .configHonamiStoryMascotByActivityId.Init(), HonamiStoryMascotById_1.configHonamiStoryMascotById.Init(),
            HonamiStoryOutDialogByActivityId_1.configHonamiStoryOutDialogByActivityId.Init(),
            HonamiStoryOutDialogByActivityIdAndType_1.configHonamiStoryOutDialogByActivityIdAndType.Init(),
            HonamiStoryOutDialogById_1.configHonamiStoryOutDialogById.Init(), HonamiStoryPluginBoxItemByActivityId_1
            .configHonamiStoryPluginBoxItemByActivityId.Init(), HonamiStoryPluginBoxItemById_1
            .configHonamiStoryPluginBoxItemById.Init(), HonamiStoryPluginSlotById_1.configHonamiStoryPluginSlotById
            .Init(), HonamiStoryPluginSubTypeById_1.configHonamiStoryPluginSubTypeById.Init(),
            HonamiStoryPluginTagById_1.configHonamiStoryPluginTagById.Init(), HonamiStoryPollutionByActivityId_1
            .configHonamiStoryPollutionByActivityId.Init(), HonamiStoryPollutionStageById_1
            .configHonamiStoryPollutionStageById.Init(), HonamiStoryPropById_1.configHonamiStoryPropById.Init(),
            HonamiStoryPropLibraryById_1.configHonamiStoryPropLibraryById.Init(),
            HonamiStoryResidentTaskByActivityId_1.configHonamiStoryResidentTaskByActivityId.Init(),
            HonamiStoryResidentTaskById_1.configHonamiStoryResidentTaskById.Init(), HonamiStoryScanMachineAll_1
            .configHonamiStoryScanMachineAll.Init(), HonamiStoryScanMachineById_1.configHonamiStoryScanMachineById
            .Init(), HonamiStoryScoreRewardByActivityId_1.configHonamiStoryScoreRewardByActivityId.Init(),
            HonamiStoryScoreRewardById_1.configHonamiStoryScoreRewardById.Init(), HonamiStoryTalentByActivityId_1
            .configHonamiStoryTalentByActivityId.Init(), HonamiStoryTalentById_1.configHonamiStoryTalentById.Init(),
            HonamiStoryWeaponByActivityId_1.configHonamiStoryWeaponByActivityId.Init(), HonamiStoryWeaponById_1
            .configHonamiStoryWeaponById.Init(), HonamiStoryWeaponSuitById_1.configHonamiStoryWeaponSuitById.Init(),
            HonamiStoryWeaponSuitByWeaponPluginType_1.configHonamiStoryWeaponSuitByWeaponPluginType.Init(),
            HotKeyIconByKeyName_1.configHotKeyIconByKeyName.Init(), HotKeyMapById_1.configHotKeyMapById.Init(),
            HotKeyTextByTextId_1.configHotKeyTextByTextId.Init(), HotKeyTypeById_1.configHotKeyTypeById.Init(),
            HotKeyViewById_1.configHotKeyViewById.Init(), HotPatchTextLang_1.configHotPatchTextLang.Init(),
            I18nResourcesAll_1.configI18nResourcesAll.Init(), I18nResourcesById_1.configI18nResourcesById.Init(),
            I18nTexturesAll_1.configI18nTexturesAll.Init(), I18nTexturesById_1.configI18nTexturesById.Init(),
            ImmersiveMouseAll_1.configImmersiveMouseAll.Init(), ImmersiveMouseByViewName_1
            .configImmersiveMouseByViewName.Init(), InfluenceAll_1.configInfluenceAll.Init(), InfluenceById_1
            .configInfluenceById.Init(), InfoDisplayById_1.configInfoDisplayById.Init(), InfrActivityTaskAll_1
            .configInfrActivityTaskAll.Init(), InfrActivityTaskByTaskId_1.configInfrActivityTaskByTaskId.Init(),
            InfrArchiveItemAll_1.configInfrArchiveItemAll.Init(), InfrArchiveItemById_1.configInfrArchiveItemById
            .Init(), InfrArchiveItemQualityById_1.configInfrArchiveItemQualityById.Init(), InfrArchiveTaskAll_1
            .configInfrArchiveTaskAll.Init(), InfrArchiveTaskByTaskId_1.configInfrArchiveTaskByTaskId.Init(),
            InfrAutoPilotCircleAll_1.configInfrAutoPilotCircleAll.Init(),
            InfrAutoPilotCircleByAutoPilotCirclePathId_1.configInfrAutoPilotCircleByAutoPilotCirclePathId.Init(),
            InfrAutoPilotCircleByMapId_1.configInfrAutoPilotCircleByMapId.Init(), InfrItemQualityById_1
            .configInfrItemQualityById.Init(), InfrLevelAll_1.configInfrLevelAll.Init(), InfrLevelByLevel_1
            .configInfrLevelByLevel.Init(), InfrPasserAll_1.configInfrPasserAll.Init(), InfrPasserById_1
            .configInfrPasserById.Init(), InfrPhoneMessageAll_1.configInfrPhoneMessageAll.Init(),
            InfrPhoneMessageById_1.configInfrPhoneMessageById.Init(), InfrPhoneTaskAll_1.configInfrPhoneTaskAll
            .Init(), InfrPhoneTaskByTaskId_1.configInfrPhoneTaskByTaskId.Init(), InfrRoadBuildAll_1
            .configInfrRoadBuildAll.Init(), InfrRoadBuildById_1.configInfrRoadBuildById.Init(),
            InfrRoadBuildByMarkId_1.configInfrRoadBuildByMarkId.Init(), InfrV2LevelAll_1.configInfrV2LevelAll
        .Init(), InfrV2LevelByLevel_1.configInfrV2LevelByLevel.Init(), InfrV2PopupMsgAll_1.configInfrV2PopupMsgAll
            .Init(), InfrV2PopupMsgById_1.configInfrV2PopupMsgById.Init(), InfrV2RewardAll_1.configInfrV2RewardAll
            .Init(), InfrV2RewardById_1.configInfrV2RewardById.Init(), InfrV2ScoreRewardAll_1
            .configInfrV2ScoreRewardAll.Init(), InfrV2ScoreRewardById_1.configInfrV2ScoreRewardById.Init(),
            InfrV2TreeBuildAll_1.configInfrV2TreeBuildAll.Init(), InfrV2TreeBuildByAreaId_1
            .configInfrV2TreeBuildByAreaId.Init(), InfrV2TreeBuildById_1.configInfrV2TreeBuildById.Init(),
            InfrV2TreeBuildByMarkId_1.configInfrV2TreeBuildByMarkId.Init(), InstEntityTeleporterAll_1
            .configInstEntityTeleporterAll.Init(), InstEntityTeleporterById_1.configInstEntityTeleporterById.Init(),
            InstanceDungeonAll_1.configInstanceDungeonAll.Init(), InstanceDungeonById_1.configInstanceDungeonById
            .Init(), InstanceDungeonEntranceAll_1.configInstanceDungeonEntranceAll.Init(),
            InstanceDungeonEntranceById_1.configInstanceDungeonEntranceById.Init(),
            InstanceDungeonEntranceByMarkId_1.configInstanceDungeonEntranceByMarkId.Init(),
            InstanceDungeonTitleById_1.configInstanceDungeonTitleById.Init(), InstanceEnterControlById_1
            .configInstanceEnterControlById.Init(), InstanceGameplayModeById_1.configInstanceGameplayModeById
        .Init(), InstanceRandomPlotAll_1.configInstanceRandomPlotAll.Init(), InstanceTrialRoleConfigById_1
            .configInstanceTrialRoleConfigById.Init(), InteractAudioMaterialByCollisionMaterial_1
            .configInteractAudioMaterialByCollisionMaterial.Init(), InteractBackGroundById_1
            .configInteractBackGroundById.Init(), InteractBackGroundByViewName_1.configInteractBackGroundByViewName
            .Init(), InteractDataByGuid_1.configInteractDataByGuid.Init(),
            InterjectionByTimberIdAndUniversalToneId_1.configInterjectionByTimberIdAndUniversalToneId.Init(),
            ItemAccessedPathById_1.configItemAccessedPathById.Init(), ItemExchangeContentAll_1
            .configItemExchangeContentAll.Init(), ItemExchangeContentByItemId_1.configItemExchangeContentByItemId
            .Init(), ItemExchangeLimitByItemId_1.configItemExchangeLimitByItemId.Init(), ItemHandBookAll_1
            .configItemHandBookAll.Init(), ItemHandBookById_1.configItemHandBookById.Init(), ItemHandBookByType_1
            .configItemHandBookByType.Init(), ItemHandBookTypeAll_1.configItemHandBookTypeAll.Init(),
            ItemHandBookTypeById_1.configItemHandBookTypeById.Init(), ItemIconTagById_1.configItemIconTagById
        .Init(), ItemInfoAll_1.configItemInfoAll.Init(), ItemInfoById_1.configItemInfoById.Init(),
            ItemInfoByItemType_1.configItemInfoByItemType.Init(), ItemMainTypeAll_1.configItemMainTypeAll.Init(),
            ItemMainTypeById_1.configItemMainTypeById.Init(), ItemMotorPreviewByItemId_1
            .configItemMotorPreviewByItemId.Init(), ItemShowTypeById_1.configItemShowTypeById.Init(), JokerDeckAll_1
            .configJokerDeckAll.Init(), JokerDeckById_1.configJokerDeckById.Init(), JokerSkillById_1
            .configJokerSkillById.Init(), KSCBasePropertyAll_1.configKSCBasePropertyAll.Init(),
            KSCBasePropertyById_1.configKSCBasePropertyById.Init(), KSCBasePropertyByKscGameplayType_1
            .configKSCBasePropertyByKscGameplayType.Init(), KSCBuffAll_1.configKSCBuffAll.Init(), KSCBuffById_1
            .configKSCBuffById.Init(), KSCDamageAll_1.configKSCDamageAll.Init(), KSCDamageById_1.configKSCDamageById
            .Init(), KSCDamageByKscGameplayType_1.configKSCDamageByKscGameplayType.Init(), KeyExclusiveTypeById_1
            .configKeyExclusiveTypeById.Init(), KeyPoolAll_1.configKeyPoolAll.Init(), KeyPoolById_1
            .configKeyPoolById.Init(), KeySettingAll_1.configKeySettingAll.Init(), KeySettingById_1
            .configKeySettingById.Init(), KeySettingByTypeId_1.configKeySettingByTypeId.Init(),
            KeySettingByTypeIdAndInputControllerType_1.configKeySettingByTypeIdAndInputControllerType.Init(),
            KeySettingByTypeIdAndInputControllerTypeExclusive_1
            .configKeySettingByTypeIdAndInputControllerTypeExclusive.Init(), KeyTypeAll_1.configKeyTypeAll.Init(),
            KeyTypeByTypeId_1.configKeyTypeByTypeId.Init(), KillMonstersScoresByInstanceID_1
            .configKillMonstersScoresByInstanceID.Init(), KingShipAttributeById_1.configKingShipAttributeById
        .Init(), KingShipBuffById_1.configKingShipBuffById.Init(), KujiActivityByActivityId_1
            .configKujiActivityByActivityId.Init(), KujiAwardsGroupAll_1.configKujiAwardsGroupAll.Init(),
            KujiAwardsGroupById_1.configKujiAwardsGroupById.Init(), KujiAwardsGroupByKujiId_1
            .configKujiAwardsGroupByKujiId.Init(), KujiQuestAll_1.configKujiQuestAll.Init(), KujiQuestById_1
            .configKujiQuestById.Init(), KujiQuestByKujiId_1.configKujiQuestByKujiId.Init(),
            KurotatoActivityConfigByActivityId_1.configKurotatoActivityConfigByActivityId.Init(),
            KurotatoActivityConfigById_1.configKurotatoActivityConfigById.Init(), KurotatoBuildAll_1
            .configKurotatoBuildAll.Init(), KurotatoBuildById_1.configKurotatoBuildById.Init(),
            KurotatoCharacterAll_1.configKurotatoCharacterAll.Init(), KurotatoCharacterByActivityId_1
            .configKurotatoCharacterByActivityId.Init(), KurotatoCharacterById_1.configKurotatoCharacterById.Init(),
            KurotatoCharacterUpgradeAll_1.configKurotatoCharacterUpgradeAll.Init(), KurotatoCharacterUpgradeById_1
            .configKurotatoCharacterUpgradeById.Init(), KurotatoDeathrattleById_1.configKurotatoDeathrattleById
            .Init(), KurotatoDropById_1.configKurotatoDropById.Init(), KurotatoEffectById_1.configKurotatoEffectById
            .Init(), KurotatoExpAll_1.configKurotatoExpAll.Init(), KurotatoExpById_1.configKurotatoExpById.Init(),
            KurotatoExpByLevelAndActivityId_1.configKurotatoExpByLevelAndActivityId.Init(), KurotatoFormulaAll_1
            .configKurotatoFormulaAll.Init(), KurotatoFormulaById_1.configKurotatoFormulaById.Init(),
            KurotatoHandbookAll_1.configKurotatoHandbookAll.Init(), KurotatoHandbookByActivityIdAndType_1
            .configKurotatoHandbookByActivityIdAndType.Init(), KurotatoHandbookById_1.configKurotatoHandbookById
            .Init(), KurotatoItemAll_1.configKurotatoItemAll.Init(), KurotatoItemById_1.configKurotatoItemById
            .Init(), KurotatoLevelAll_1.configKurotatoLevelAll.Init(), KurotatoLevelByDifficulty_1
            .configKurotatoLevelByDifficulty.Init(), KurotatoLevelById_1.configKurotatoLevelById.Init(),
            KurotatoLevelBySecondGroup_1.configKurotatoLevelBySecondGroup.Init(),
            KurotatoLevelCharacterByCharacterIdAndLevelId_1.configKurotatoLevelCharacterByCharacterIdAndLevelId
            .Init(), KurotatoLevelGroupAll_1.configKurotatoLevelGroupAll.Init(), KurotatoLevelGroupByGroupId_1
            .configKurotatoLevelGroupByGroupId.Init(), KurotatoLevelSecondGroupById_1
            .configKurotatoLevelSecondGroupById.Init(), KurotatoLimitAwardAll_1.configKurotatoLimitAwardAll.Init(),
            KurotatoLimitAwardById_1.configKurotatoLimitAwardById.Init(), KurotatoMonsterById_1
            .configKurotatoMonsterById.Init(), KurotatoMonsterAttributeById_1.configKurotatoMonsterAttributeById
            .Init(), KurotatoMonsterBodyById_1.configKurotatoMonsterBodyById.Init(), KurotatoMonsterRiskById_1
            .configKurotatoMonsterRiskById.Init(), KurotatoMonsterTagAll_1.configKurotatoMonsterTagAll.Init(),
            KurotatoMonsterTagById_1.configKurotatoMonsterTagById.Init(), KurotatoMonsterTypeById_1
            .configKurotatoMonsterTypeById.Init(), KurotatoPropertyAll_1.configKurotatoPropertyAll.Init(),
            KurotatoPropertyById_1.configKurotatoPropertyById.Init(), KurotatoPropertyByName_1
            .configKurotatoPropertyByName.Init(), KurotatoPropertyByPropertyVarName_1
            .configKurotatoPropertyByPropertyVarName.Init(), KurotatoQualityAll_1.configKurotatoQualityAll.Init(),
            KurotatoQualityById_1.configKurotatoQualityById.Init(), KurotatoResAwardAll_1.configKurotatoResAwardAll
            .Init(), KurotatoResAwardById_1.configKurotatoResAwardById.Init(), KurotatoRewardTabAll_1
            .configKurotatoRewardTabAll.Init(), KurotatoRewardTabById_1.configKurotatoRewardTabById.Init(),
            KurotatoScoreAwardAll_1.configKurotatoScoreAwardAll.Init(), KurotatoScoreAwardById_1
            .configKurotatoScoreAwardById.Init(), KurotatoSpawnById_1.configKurotatoSpawnById.Init(),
            KurotatoStructureById_1.configKurotatoStructureById.Init(), KurotatoTagAll_1.configKurotatoTagAll
        .Init(), KurotatoTagById_1.configKurotatoTagById.Init(), KurotatoWaveAll_1.configKurotatoWaveAll.Init(),
            KurotatoWaveById_1.configKurotatoWaveById.Init(), KurotatoWaveLevelAll_1.configKurotatoWaveLevelAll
            .Init(), KurotatoWaveLevelById_1.configKurotatoWaveLevelById.Init(), KurotatoWaypointsById_1
            .configKurotatoWaypointsById.Init(), KurotatoWeaponAll_1.configKurotatoWeaponAll.Init(),
            KurotatoWeaponByGroupId_1.configKurotatoWeaponByGroupId.Init(), KurotatoWeaponById_1
            .configKurotatoWeaponById.Init(), KurotatoWeaponBuildAll_1.configKurotatoWeaponBuildAll.Init(),
            KurotatoWeaponBuildById_1.configKurotatoWeaponBuildById.Init(), KurotatoWeaponGroupAll_1
            .configKurotatoWeaponGroupAll.Init(), KurotatoWeaponGroupById_1.configKurotatoWeaponGroupById.Init(),
            LangImageResourceById_1.configLangImageResourceById.Init(), LangOfLogoByName_1.configLangOfLogoByName
            .Init(), LanguageDefineByLanguageCode_1.configLanguageDefineByLanguageCode.Init(),
            LanguageDefineByLanguageType_1.configLanguageDefineByLanguageType.Init(), LevelCustomPrimitiveDataAll_1
            .configLevelCustomPrimitiveDataAll.Init(), LevelEntityConfigByBlueprintType_1
            .configLevelEntityConfigByBlueprintType.Init(), LevelEntityConfigByMapId_1
            .configLevelEntityConfigByMapId.Init(), LevelEntityConfigByMapIdAndEntityId_1
            .configLevelEntityConfigByMapIdAndEntityId.Init(), LevelPlayDataById_1.configLevelPlayDataById.Init(),
            LevelPlayInfoMappingConfigAll_1.configLevelPlayInfoMappingConfigAll.Init(),
            LevelPlayInfoMappingConfigById_1.configLevelPlayInfoMappingConfigById.Init(), LevelPlayNodeDataByKey_1
            .configLevelPlayNodeDataByKey.Init(), LifeMaxCustomizationById_1.configLifeMaxCustomizationById.Init(),
            LifePointActivityByActivityId_1.configLifePointActivityByActivityId.Init(), LifePointChallengeById_1
            .configLifePointChallengeById.Init(), LifePointEntranceById_1.configLifePointEntranceById.Init(),
            LifePointGroupByGroupId_1.configLifePointGroupByGroupId.Init(), LineCrossActivityByActivityId_1
            .configLineCrossActivityByActivityId.Init(), LineCrossChallengeById_1.configLineCrossChallengeById
            .Init(), LineCrossEntranceById_1.configLineCrossEntranceById.Init(), LineCrossGroupByGroupId_1
            .configLineCrossGroupByGroupId.Init(), LinkCharacterById_1.configLinkCharacterById.Init(),
            LinkDataById_1.configLinkDataById.Init(), LinkParamById_1.configLinkParamById.Init(), LinkPreloadById_1
            .configLinkPreloadById.Init(), LinkageRewardByActivityId_1.configLinkageRewardByActivityId.Init(),
            LinkageRewardById_1.configLinkageRewardById.Init(), LivenessAll_1.configLivenessAll.Init(),
            LivenessById_1.configLivenessById.Init(), LivenessTaskByTaskId_1.configLivenessTaskByTaskId.Init(),
            LoadingLevelAreaAll_1.configLoadingLevelAreaAll.Init(), LoadingLevelAreaById_1
            .configLoadingLevelAreaById.Init(), LoadingTipsTextAll_1.configLoadingTipsTextAll.Init(),
            LoadingTipsTextById_1.configLoadingTipsTextById.Init(), LoadingTipsTextByLevelAreaId_1
            .configLoadingTipsTextByLevelAreaId.Init(), LockOnConfigById_1.configLockOnConfigById.Init(),
            LongPressConfigById_1.configLongPressConfigById.Init(), LongShanActivityConfigByActivityId_1
            .configLongShanActivityConfigByActivityId.Init(), LongShanScoreRewardByActivityId_1
            .configLongShanScoreRewardByActivityId.Init(), LongShanScoreRewardById_1.configLongShanScoreRewardById
            .Init(), LongShanStageAll_1.configLongShanStageAll.Init(), LongShanStageById_1.configLongShanStageById
            .Init(), LongShanTaskById_1.configLongShanTaskById.Init(), LongShanUiConfigById_1
            .configLongShanUiConfigById.Init(), LordGymAll_1.configLordGymAll.Init(), LordGymByDifficulty_1
            .configLordGymByDifficulty.Init(), LordGymById_1.configLordGymById.Init(), LordGymEntranceAll_1
            .configLordGymEntranceAll.Init(), LordGymEntranceById_1.configLordGymEntranceById.Init(),
            LordGymEntranceByMarkId_1.configLordGymEntranceByMarkId.Init(), LordGymEntranceGroupByMarkId_1
            .configLordGymEntranceGroupByMarkId.Init(), LordGymEntranceSetAll_1.configLordGymEntranceSetAll.Init(),
            LordGymEntranceSetById_1.configLordGymEntranceSetById.Init(), LordGymEntranceSetByMarkId_1
            .configLordGymEntranceSetByMarkId.Init(), LordGymFilterTypeAll_1.configLordGymFilterTypeAll.Init(),
            LordGymFilterTypeById_1.configLordGymFilterTypeById.Init(), MailFilterAll_1.configMailFilterAll.Init(),
            MailFilterById_1.configMailFilterById.Init(), MainLineAll_1.configMainLineAll.Init(), MainLineById_1
            .configMainLineById.Init(), MainRoleConfigAll_1.configMainRoleConfigAll.Init(), MainRoleConfigByGender_1
            .configMainRoleConfigByGender.Init(), MainRoleConfigById_1.configMainRoleConfigById.Init(),
            MainTypeAll_1.configMainTypeAll.Init(), MainTypeById_1.configMainTypeById.Init(), MapAudioById_1
            .configMapAudioById.Init(), MapBlockInfoAll_1.configMapBlockInfoAll.Init(), MapBlockInfoById_1
            .configMapBlockInfoById.Init(), MapBlockInfoByMapId_1.configMapBlockInfoByMapId.Init(), MapBorderAll_1
            .configMapBorderAll.Init(), MapBorderByBorderId_1.configMapBorderByBorderId.Init(),
            MapBorderByBorderIdAndMapId_1.configMapBorderByBorderIdAndMapId.Init(), MapFogByAreaId_1
            .configMapFogByAreaId.Init(), MapFogByFog_1.configMapFogByFog.Init(), MapLevelExpByActivityId_1
            .configMapLevelExpByActivityId.Init(), MapLevelExpById_1.configMapLevelExpById.Init(), MapMarkAll_1
            .configMapMarkAll.Init(), MapMarkByEntityConfigId_1.configMapMarkByEntityConfigId.Init(),
            MapMarkByInstanceDungeonId_1.configMapMarkByInstanceDungeonId.Init(), MapMarkByMapId_1
            .configMapMarkByMapId.Init(), MapMarkByMarkId_1.configMapMarkByMarkId.Init(), MapMarkByRelativeId_1
            .configMapMarkByRelativeId.Init(), MapMarkByRelativeMainSubType_1.configMapMarkByRelativeMainSubType
            .Init(), MapMarkHasEntityConfigId_1.configMapMarkHasEntityConfigId.Init(), MapMarkPhantomGroupByMarkId_1
            .configMapMarkPhantomGroupByMarkId.Init(), MapMarkRelativeSubTypeAll_1.configMapMarkRelativeSubTypeAll
            .Init(), MapMarkRelativeSubTypeByFunctionId_1.configMapMarkRelativeSubTypeByFunctionId.Init(),
            MapMarkRelativeSubTypeById_1.configMapMarkRelativeSubTypeById.Init(), MapNoteById_1.configMapNoteById
            .Init(), MapPeriodicActivityAll_1.configMapPeriodicActivityAll.Init(), MapPeriodicActivityById_1
            .configMapPeriodicActivityById.Init(), MapRangeAll_1.configMapRangeAll.Init(), MapRangeByMapId_1
            .configMapRangeByMapId.Init(), MapRoadWaysByMapId_1.configMapRoadWaysByMapId.Init(),
            MapTravelConfigByActivityId_1.configMapTravelConfigByActivityId.Init(), MappingBySheetNameAndFieldName_1
            .configMappingBySheetNameAndFieldName.Init(), MappingBySheetNameFieldNameAndValue_1
            .configMappingBySheetNameFieldNameAndValue.Init(), MarkEffectByMarkId_1.configMarkEffectByMarkId.Init(),
            MaterialReplaceAll_1.configMaterialReplaceAll.Init(), MaterialReplaceByGroupId_1
            .configMaterialReplaceByGroupId.Init(), MaterialReplaceByItemId_1.configMaterialReplaceByItemId.Init(),
            MenuConfigAll_1.configMenuConfigAll.Init(), MenuConfigByFunctionId_1.configMenuConfigByFunctionId
        .Init(), MenuDetailPopById_1.configMenuDetailPopById.Init(), MenuDetailPopItemById_1
            .configMenuDetailPopItemById.Init(), MingSuPlotById_1.configMingSuPlotById.Init(),
            MobileBattleUiSetAll_1.configMobileBattleUiSetAll.Init(), MobileBattleUiSetByPanelIndex_1
            .configMobileBattleUiSetByPanelIndex.Init(), ModelConfigPreloadByAll_1.configModelConfigPreloadByAll
            .Init(), ModelConfigPreloadById_1.configModelConfigPreloadById.Init(), MonsterBattleConfById_1
            .configMonsterBattleConfById.Init(), MonsterBattleConfByRoleId_1.configMonsterBattleConfByRoleId.Init(),
            MonsterBodyTypeConfigById_1.configMonsterBodyTypeConfigById.Init(), MonsterDetectionAll_1
            .configMonsterDetectionAll.Init(), MonsterDetectionById_1.configMonsterDetectionById.Init(),
            MonsterDetectionByMarkId_1.configMonsterDetectionByMarkId.Init(), MonsterDetectionFilterAll_1
            .configMonsterDetectionFilterAll.Init(), MonsterDisplayById_1.configMonsterDisplayById.Init(),
            MonsterDisplayLang_1.configMonsterDisplayLang.Init(), MonsterEcologyStateMachineMappingCsvAll_1
            .configMonsterEcologyStateMachineMappingCsvAll.Init(), MonsterHandBookAll_1.configMonsterHandBookAll
            .Init(), MonsterHandBookById_1.configMonsterHandBookById.Init(), MonsterHandBookByMonsterId_1
            .configMonsterHandBookByMonsterId.Init(), MonsterHandBookByType_1.configMonsterHandBookByType.Init(),
            MonsterHandBookTypeAll_1.configMonsterHandBookTypeAll.Init(), MonsterHandBookTypeById_1
            .configMonsterHandBookTypeById.Init(), MonsterIconTagById_1.configMonsterIconTagById.Init(),
            MonsterInfoById_1.configMonsterInfoById.Init(), MonsterPerchById_1.configMonsterPerchById.Init(),
            MonsterPerformanceConfById_1.configMonsterPerformanceConfById.Init(), MonsterPropertyGrowthById_1
            .configMonsterPropertyGrowthById.Init(), MonsterRarityById_1.configMonsterRarityById.Init(),
            MonsterSizeIdById_1.configMonsterSizeIdById.Init(), MontageDataById_1.configMontageDataById.Init(),
            MonthCardContentById_1.configMonthCardContentById.Init(), MoonLabelById_1.configMoonLabelById.Init(),
            MoonPhaseRewardByActivityId_1.configMoonPhaseRewardByActivityId.Init(), MoonPhaseRewardById_1
            .configMoonPhaseRewardById.Init(), MoraleAreaAll_1.configMoraleAreaAll.Init(), MoraleAreaById_1
            .configMoraleAreaById.Init(), MoraleFlagTypeById_1.configMoraleFlagTypeById.Init(),
            MoraleFlagTypeByType_1.configMoraleFlagTypeByType.Init(), MoraleKeepLevelAll_1.configMoraleKeepLevelAll
            .Init(), MoraleKeepLevelById_1.configMoraleKeepLevelById.Init(), MoraleLevelDiffById_1
            .configMoraleLevelDiffById.Init(), MoraleLevelDiffShowAll_1.configMoraleLevelDiffShowAll.Init(),
            MoraleLevelDiffShowById_1.configMoraleLevelDiffShowById.Init(), MoraleLvPowerAll_1
            .configMoraleLvPowerAll.Init(), MoraleLvPowerById_1.configMoraleLvPowerById.Init(), MoralePlayById_1
            .configMoralePlayById.Init(), MoraleRoleGrowthByLevel_1.configMoraleRoleGrowthByLevel.Init(),
            MotionById_1.configMotionById.Init(), MotionByRoleId_1.configMotionByRoleId.Init(),
            MotionByRoleIdAndType_1.configMotionByRoleIdAndType.Init(), MotionBySkinId_1.configMotionBySkinId
        .Init(), MotionBySkinIdAndType_1.configMotionBySkinIdAndType.Init(), MotorAttrAll_1.configMotorAttrAll
            .Init(), MotorAttrById_1.configMotorAttrById.Init(), MotorComponentGroupById_1
            .configMotorComponentGroupById.Init(), MotorDecalIpByActivityId_1.configMotorDecalIpByActivityId.Init(),
            MotorDecalIpById_1.configMotorDecalIpById.Init(), MotorDecalPreviewByStickerId_1
            .configMotorDecalPreviewByStickerId.Init(), MotorDecalQuestByIp_1.configMotorDecalQuestByIp.Init(),
            MotorDecalQuestByTaskId_1.configMotorDecalQuestByTaskId.Init(), MotorDecorationsById_1
            .configMotorDecorationsById.Init(), MotorDecorationsPartById_1.configMotorDecorationsPartById.Init(),
            MotorDevelopActivityByActivityId_1.configMotorDevelopActivityByActivityId.Init(),
            MotorDevelopTaskByTaskId_1.configMotorDevelopTaskByTaskId.Init(), MotorEffectById_1
            .configMotorEffectById.Init(), MotorFightActivityByActivityId_1.configMotorFightActivityByActivityId
            .Init(), MotorFightActivityById_1.configMotorFightActivityById.Init(), MotorFightAttrAll_1
            .configMotorFightAttrAll.Init(), MotorFightAttrShowAll_1.configMotorFightAttrShowAll.Init(),
            MotorFightAttrShowById_1.configMotorFightAttrShowById.Init(), MotorFightBossRefreshById_1
            .configMotorFightBossRefreshById.Init(), MotorFightBuffEffectById_1.configMotorFightBuffEffectById
            .Init(), MotorFightBuffGateById_1.configMotorFightBuffGateById.Init(), MotorFightBuffGateRefreshById_1
            .configMotorFightBuffGateRefreshById.Init(), MotorFightItemByActivityId_1
            .configMotorFightItemByActivityId.Init(), MotorFightItemById_1.configMotorFightItemById.Init(),
            MotorFightItemTypeAll_1.configMotorFightItemTypeAll.Init(), MotorFightItemTypeById_1
            .configMotorFightItemTypeById.Init(), MotorFightLevelByActivityId_1.configMotorFightLevelByActivityId
            .Init(), MotorFightLevelById_1.configMotorFightLevelById.Init(), MotorFightLevelTypeById_1
            .configMotorFightLevelTypeById.Init(), MotorFightMainLevelByInstId_1.configMotorFightMainLevelByInstId
            .Init(), MotorFightMainLevelByLevelId_1.configMotorFightMainLevelByLevelId.Init(),
            MotorFightMonsterRefreshById_1.configMotorFightMonsterRefreshById.Init(), MotorFightQualityById_1
            .configMotorFightQualityById.Init(), MotorFightRankAll_1.configMotorFightRankAll.Init(),
            MotorFightRankById_1.configMotorFightRankById.Init(), MotorFightRoleByActivityId_1
            .configMotorFightRoleByActivityId.Init(), MotorFightRoleById_1.configMotorFightRoleById.Init(),
            MotorFightSubLevelBySubLevelId_1.configMotorFightSubLevelBySubLevelId.Init(),
            MotorFightTalentByActivityId_1.configMotorFightTalentByActivityId.Init(), MotorFightTalentById_1
            .configMotorFightTalentById.Init(), MotorFightTaskByActivityId_1.configMotorFightTaskByActivityId
        .Init(), MotorFightTaskById_1.configMotorFightTaskById.Init(), MotorFightTaskTabByActivityId_1
            .configMotorFightTaskTabByActivityId.Init(), MotorFightTaskTabById_1.configMotorFightTaskTabById.Init(),
            MotorFightWaveByWaveId_1.configMotorFightWaveByWaveId.Init(), MotorFightWaveGroupById_1
            .configMotorFightWaveGroupById.Init(), MotorFrameById_1.configMotorFrameById.Init(),
            MotorFramePartById_1.configMotorFramePartById.Init(), MotorGeneralPreviewById_1
            .configMotorGeneralPreviewById.Init(), MotorGiftQualityByQualityId_1.configMotorGiftQualityByQualityId
            .Init(), MotorLevelHintAll_1.configMotorLevelHintAll.Init(), MotorLevelHintById_1
            .configMotorLevelHintById.Init(), MotorLinkageIpAll_1.configMotorLinkageIpAll.Init(),
            MotorLinkageIpById_1.configMotorLinkageIpById.Init(), MotorLinkageQuestAll_1.configMotorLinkageQuestAll
            .Init(), MotorLinkageQuestByIp_1.configMotorLinkageQuestByIp.Init(), MotorLinkageQuestByQuestId_1
            .configMotorLinkageQuestByQuestId.Init(), MotorLoadProjectAll_1.configMotorLoadProjectAll.Init(),
            MotorLoadProjectById_1.configMotorLoadProjectById.Init(), MotorLvlAll_1.configMotorLvlAll.Init(),
            MotorLvlByLevel_1.configMotorLvlByLevel.Init(), MotorMonsterById_1.configMotorMonsterById.Init(),
            MotorOnlineBuffById_1.configMotorOnlineBuffById.Init(), MotorOnlineRoleSkinByRoleSkinId_1
            .configMotorOnlineRoleSkinByRoleSkinId.Init(), MotorParkourAll_1.configMotorParkourAll.Init(),
            MotorParkourByActivityId_1.configMotorParkourByActivityId.Init(), MotorParkourById_1
            .configMotorParkourById.Init(), MotorParkourByInstId_1.configMotorParkourByInstId.Init(),
            MotorParkourNPCById_1.configMotorParkourNPCById.Init(), MotorParkourRankById_1
            .configMotorParkourRankById.Init(), MotorParkourRecordAll_1.configMotorParkourRecordAll.Init(),
            MotorParkourRecordById_1.configMotorParkourRecordById.Init(), MotorParkourRewardById_1
            .configMotorParkourRewardById.Init(), MotorQualityByQualityId_1.configMotorQualityByQualityId.Init(),
            MotorRoleCategoryAll_1.configMotorRoleCategoryAll.Init(), MotorRoleCategoryById_1
            .configMotorRoleCategoryById.Init(), MotorSkinAll_1.configMotorSkinAll.Init(), MotorSkinById_1
            .configMotorSkinById.Init(), MotorSkinShowById_1.configMotorSkinShowById.Init(), MotorStickerById_1
            .configMotorStickerById.Init(), MotorStickerPartById_1.configMotorStickerPartById.Init(),
            MotorTaskById_1.configMotorTaskById.Init(), MotorTaskByTreeType_1.configMotorTaskByTreeType.Init(),
            MotorTechById_1.configMotorTechById.Init(), MotorTechByTreeType_1.configMotorTechByTreeType.Init(),
            MotorTechLvById_1.configMotorTechLvById.Init(), MotorTechTagById_1.configMotorTechTagById.Init(),
            MotorTechTreeAll_1.configMotorTechTreeAll.Init(), MotorTechTreeById_1.configMotorTechTreeById.Init(),
            MotorcycleChallengeAll_1.configMotorcycleChallengeAll.Init(), MotorcycleChallengeById_1
            .configMotorcycleChallengeById.Init(), MowTowerBuffReAll_1.configMowTowerBuffReAll.Init(),
            MowTowerBuffReById_1.configMowTowerBuffReById.Init(), MowTowerLevelsReAll_1.configMowTowerLevelsReAll
            .Init(), MowTowerLevelsReById_1.configMowTowerLevelsReById.Init(), MowTowerRewardReAll_1
            .configMowTowerRewardReAll.Init(), MowTowerRewardReById_1.configMowTowerRewardReById.Init(),
            MultiMapAll_1.configMultiMapAll.Init(), MultiMapByGroupId_1.configMultiMapByGroupId.Init(),
            MultiMapById_1.configMultiMapById.Init(), MultiMapAreaConfigAll_1.configMultiMapAreaConfigAll.Init(),
            MultiPlatformGuideStepById_1.configMultiPlatformGuideStepById.Init(), MultiTextLang_1
            .configMultiTextLang.Init(), MusicBeatTypeByBeatType_1.configMusicBeatTypeByBeatType.Init(),
            MusicGameDataById_1.configMusicGameDataById.Init(), MusicSubTitleBySubtitleGroupTag_1
            .configMusicSubTitleBySubtitleGroupTag.Init(), NewOccupationConfigAll_1.configNewOccupationConfigAll
            .Init(), NewOccupationConfigById_1.configNewOccupationConfigById.Init(),
            NewPlayerSupV2TrialByActivityId_1.configNewPlayerSupV2TrialByActivityId.Init(),
            NewPlayerSupV2TrialById_1.configNewPlayerSupV2TrialById.Init(), NewPlayerSupV2TrialByTrialRoleGroupId_1
            .configNewPlayerSupV2TrialByTrialRoleGroupId.Init(), NewPlayerSupportActivityV2All_1
            .configNewPlayerSupportActivityV2All.Init(), NewPlayerSupportActivityV2ById_1
            .configNewPlayerSupportActivityV2ById.Init(), NewPlayerSupportTaskAll_1.configNewPlayerSupportTaskAll
            .Init(), NewPlayerSupportTaskById_1.configNewPlayerSupportTaskById.Init(), NewTowerBossBuffById_1
            .configNewTowerBossBuffById.Init(), NewTowerBuffById_1.configNewTowerBuffById.Init(),
            NewTowerLevelByCycleId_1.configNewTowerLevelByCycleId.Init(), NewTowerLevelById_1
            .configNewTowerLevelById.Init(), NewTowerMedalByGroupId_1.configNewTowerMedalByGroupId.Init(),
            NewTowerMedalById_1.configNewTowerMedalById.Init(), NewTowerMedalBySeasonId_1
            .configNewTowerMedalBySeasonId.Init(), NewTowerParamByCycleId_1.configNewTowerParamByCycleId.Init(),
            NewTowerRoleAll_1.configNewTowerRoleAll.Init(), NewTowerRoleById_1.configNewTowerRoleById.Init(),
            NewTowerScoreLevelById_1.configNewTowerScoreLevelById.Init(), NewTowerScoreLevelByLevel_1
            .configNewTowerScoreLevelByLevel.Init(), NewTowerScoreRewardById_1.configNewTowerScoreRewardById.Init(),
            NewTowerScoreRewardByLevelId_1.configNewTowerScoreRewardByLevelId.Init(), NewTowerSeasonAll_1
            .configNewTowerSeasonAll.Init(), NewTowerSeasonById_1.configNewTowerSeasonById.Init(),
            NewTowerSeasonAwardById_1.configNewTowerSeasonAwardById.Init(), NewTowerSeasonAwardBySeasonId_1
            .configNewTowerSeasonAwardBySeasonId.Init(), NewTowerSeasonSAwardById_1.configNewTowerSeasonSAwardById
            .Init(), NewTowerSeasonSAwardBySeasonId_1.configNewTowerSeasonSAwardBySeasonId.Init(), NewTowerTagById_1
            .configNewTowerTagById.Init(), NewTowerTeamFeatureById_1.configNewTowerTeamFeatureById.Init(),
            NewTowerWaveById_1.configNewTowerWaveById.Init(), NewTowerWaveByLevel_1.configNewTowerWaveByLevel
        .Init(), NewbieCarnivalParamByActivityId_1.configNewbieCarnivalParamByActivityId.Init(),
            NewbieCarnivalRoleByRoleId_1.configNewbieCarnivalRoleByRoleId.Init(), NewbieCarnivalTaskByTaskId_1
            .configNewbieCarnivalTaskByTaskId.Init(), NewbieCarnivalTaskByTaskType_1
            .configNewbieCarnivalTaskByTaskType.Init(), NewbieCarnivalTaskTypeById_1
            .configNewbieCarnivalTaskTypeById.Init(), NewbieCourseAll_1.configNewbieCourseAll.Init(),
            NewbieCourseById_1.configNewbieCourseById.Init(), NewbieCourseV2All_1.configNewbieCourseV2All.Init(),
            NewbieCourseV2ById_1.configNewbieCourseV2ById.Init(), NewbieMainActRewardByActivityId_1
            .configNewbieMainActRewardByActivityId.Init(), NewbieMainActRewardById_1.configNewbieMainActRewardById
            .Init(), NewbieMainActTabByActivityId_1.configNewbieMainActTabByActivityId.Init(),
            NewbieMainActTabById_1.configNewbieMainActTabById.Init(), NewbieMainActTaskAll_1
            .configNewbieMainActTaskAll.Init(), NewbieMainActTaskById_1.configNewbieMainActTaskById.Init(),
            NewbieMainActTaskByTabId_1.configNewbieMainActTaskByTabId.Init(), NodeUnlockDefaultById_1
            .configNodeUnlockDefaultById.Init(), NounHandBookAll_1.configNounHandBookAll.Init(), NounHandBookById_1
            .configNounHandBookById.Init(), NounHandBookByType_1.configNounHandBookByType.Init(), NounTypeAll_1
            .configNounTypeAll.Init(), NounTypeById_1.configNounTypeById.Init(), NpcGroupPerformConfigById_1
            .configNpcGroupPerformConfigById.Init(), NpcGroupPerformConfigByRoleIdAndNpcPerformMark_1
            .configNpcGroupPerformConfigByRoleIdAndNpcPerformMark.Init(),
            NpcGroupPerformConfigByRoleIdAndNpcPerformType_1.configNpcGroupPerformConfigByRoleIdAndNpcPerformType
            .Init(), NpcHeadInfoById_1.configNpcHeadInfoById.Init(), NpcSystemBackgroundById_1
            .configNpcSystemBackgroundById.Init(), NpcSystemBackgroundByViewName_1
            .configNpcSystemBackgroundByViewName.Init(), ObservatoryAll_1.configObservatoryAll.Init(),
            ObservatoryByAreaId_1.configObservatoryByAreaId.Init(), ObservatoryById_1.configObservatoryById.Init(),
            OccupationConfigById_1.configOccupationConfigById.Init(), OccupationConfigLang_1
            .configOccupationConfigLang.Init(), OccupyScoreAll_1.configOccupyScoreAll.Init(), OccupyScoreById_1
            .configOccupyScoreById.Init(), OnlineMotorBroadcastByBroadcastGroup_1
            .configOnlineMotorBroadcastByBroadcastGroup.Init(), OnlineMotorBroadcastById_1
            .configOnlineMotorBroadcastById.Init(), OnlineMotorGlobalTaskById_1.configOnlineMotorGlobalTaskById
            .Init(), OnlineMotorLevelAll_1.configOnlineMotorLevelAll.Init(), OnlineMotorLevelById_1
            .configOnlineMotorLevelById.Init(), OnlineMotorLevelByInstId_1.configOnlineMotorLevelByInstId.Init(),
            OnlineMotorLevelTaskById_1.configOnlineMotorLevelTaskById.Init(), OpenAndCloseViewHotKeyAll_1
            .configOpenAndCloseViewHotKeyAll.Init(), OpenAndCloseViewHotKeyByActionName_1
            .configOpenAndCloseViewHotKeyByActionName.Init(), OpenAndCloseViewHotKeyByInputControllerType_1
            .configOpenAndCloseViewHotKeyByInputControllerType.Init(), OrnamentAll_1.configOrnamentAll.Init(),
            OrnamentById_1.configOrnamentById.Init(), OverlayAbpMontageDataById_1.configOverlayAbpMontageDataById
            .Init(), PackageCapacityAll_1.configPackageCapacityAll.Init(), PackageCapacityByPackageId_1
            .configPackageCapacityByPackageId.Init(), ParkourChallengeById_1.configParkourChallengeById.Init(),
            ParkourChallengeByMarkId_1.configParkourChallengeByMarkId.Init(), PassiveSkillById_1
            .configPassiveSkillById.Init(), PayById_1.configPayById.Init(), PayByPayIdAndRegion_1
            .configPayByPayIdAndRegion.Init(), PayByRegion_1.configPayByRegion.Init(), PayGiftAll_1.configPayGiftAll
            .Init(), PayGiftById_1.configPayGiftById.Init(), PayItemAll_1.configPayItemAll.Init(), PayItemById_1
            .configPayItemById.Init(), PayShopAll_1.configPayShopAll.Init(), PayShopById_1.configPayShopById.Init(),
            PayShopConditionById_1.configPayShopConditionById.Init(), PayShopDirectGoodsByGoodsId_1
            .configPayShopDirectGoodsByGoodsId.Init(), PayShopRecommendAll_1.configPayShopRecommendAll.Init(),
            PayShopRecommendById_1.configPayShopRecommendById.Init(), PayShopTabByShopId_1.configPayShopTabByShopId
            .Init(), PayShopTabByShopIdAndTabId_1.configPayShopTabByShopIdAndTabId.Init(), PbDataPreloadAll_1
            .configPbDataPreloadAll.Init(), PbDataPreloadByMapIdAndPbId_1.configPbDataPreloadByMapIdAndPbId.Init(),
            PcKeyAll_1.configPcKeyAll.Init(), PcKeyById_1.configPcKeyById.Init(), PcKeyByKeyName_1
            .configPcKeyByKeyName.Init(), PerformanceConditionById_1.configPerformanceConditionById.Init(),
            PerformanceConditionByIdWithZero_1.configPerformanceConditionByIdWithZero.Init(),
            PerformanceLimitByViewName_1.configPerformanceLimitByViewName.Init(), PersonProgressCurveAll_1
            .configPersonProgressCurveAll.Init(), PersonProgressCurveById_1.configPersonProgressCurveById.Init(),
            PersonalTipsByFunctionId_1.configPersonalTipsByFunctionId.Init(), PersonalTipsById_1
            .configPersonalTipsById.Init(), PhantomBattleActivityByActivityId_1
            .configPhantomBattleActivityByActivityId.Init(), PhantomBattleBadgeAll_1.configPhantomBattleBadgeAll
            .Init(), PhantomBattleBadgeByActivityGroupId_1.configPhantomBattleBadgeByActivityGroupId.Init(),
            PhantomBattleBadgeByGroupId_1.configPhantomBattleBadgeByGroupId.Init(), PhantomBattleBadgeById_1
            .configPhantomBattleBadgeById.Init(), PhantomBattleBadgeGroupAll_1.configPhantomBattleBadgeGroupAll
            .Init(), PhantomBattleBadgeGroupByGroupId_1.configPhantomBattleBadgeGroupByGroupId.Init(),
            PhantomBattleBadgeRewardByActivityId_1.configPhantomBattleBadgeRewardByActivityId.Init(),
            PhantomBattleBadgeRewardById_1.configPhantomBattleBadgeRewardById.Init(), PhantomBattleBuffById_1
            .configPhantomBattleBuffById.Init(), PhantomBattleCardAll_1.configPhantomBattleCardAll.Init(),
            PhantomBattleCardByActivityId_1.configPhantomBattleCardByActivityId.Init(), PhantomBattleCardById_1
            .configPhantomBattleCardById.Init(), PhantomBattleCardEffectById_1.configPhantomBattleCardEffectById
            .Init(), PhantomBattleCardElementById_1.configPhantomBattleCardElementById.Init(),
            PhantomBattleCardFilterAll_1.configPhantomBattleCardFilterAll.Init(), PhantomBattleCardFilterById_1
            .configPhantomBattleCardFilterById.Init(), PhantomBattleCardGroupByGroupId_1
            .configPhantomBattleCardGroupByGroupId.Init(), PhantomBattleCardGroupInfoById_1
            .configPhantomBattleCardGroupInfoById.Init(), PhantomBattleCardRewardByActivityId_1
            .configPhantomBattleCardRewardByActivityId.Init(), PhantomBattleCardRewardById_1
            .configPhantomBattleCardRewardById.Init(), PhantomBattleCardRoleAll_1.configPhantomBattleCardRoleAll
            .Init(), PhantomBattleCardRoleByActivityId_1.configPhantomBattleCardRoleByActivityId.Init(),
            PhantomBattleCardRoleById_1.configPhantomBattleCardRoleById.Init(), PhantomBattleCardSlotSortAll_1
            .configPhantomBattleCardSlotSortAll.Init(), PhantomBattleCardSlotSortById_1
            .configPhantomBattleCardSlotSortById.Init(), PhantomBattleChallengeByActivityGymId_1
            .configPhantomBattleChallengeByActivityGymId.Init(), PhantomBattleChallengeByActivityId_1
            .configPhantomBattleChallengeByActivityId.Init(), PhantomBattleChallengeByGymId_1
            .configPhantomBattleChallengeByGymId.Init(), PhantomBattleChallengeById_1
            .configPhantomBattleChallengeById.Init(), PhantomBattleChallengeByMapId_1
            .configPhantomBattleChallengeByMapId.Init(), PhantomBattleChallengeByMarkId_1
            .configPhantomBattleChallengeByMarkId.Init(), PhantomBattleDialogById_1.configPhantomBattleDialogById
            .Init(), PhantomBattleEntryById_1.configPhantomBattleEntryById.Init(), PhantomBattleFactorAll_1
            .configPhantomBattleFactorAll.Init(), PhantomBattleFactorById_1.configPhantomBattleFactorById.Init(),
            PhantomBattleFourCTaskByCardId_1.configPhantomBattleFourCTaskByCardId.Init(),
            PhantomBattleGymByActivityId_1.configPhantomBattleGymByActivityId.Init(), PhantomBattleMapParamAll_1
            .configPhantomBattleMapParamAll.Init(), PhantomBattleMapParamById_1.configPhantomBattleMapParamById
            .Init(), PhantomBattleMapParamByMapId_1.configPhantomBattleMapParamByMapId.Init(),
            PhantomBattleMapParamByMapIdNew_1.configPhantomBattleMapParamByMapIdNew.Init(),
            PhantomBattleMasterLevelAll_1.configPhantomBattleMasterLevelAll.Init(), PhantomBattleMasterLevelById_1
            .configPhantomBattleMasterLevelById.Init(), PhantomBattleMasterTitleAll_1
            .configPhantomBattleMasterTitleAll.Init(), PhantomBattleMasterTitleById_1
            .configPhantomBattleMasterTitleById.Init(), PhantomBattleNPCByGroupId_1.configPhantomBattleNPCByGroupId
            .Init(), PhantomBattleNPCById_1.configPhantomBattleNPCById.Init(), PhantomBattleSkillById_1
            .configPhantomBattleSkillById.Init(), PhantomBattleTaskByActivityId_1
            .configPhantomBattleTaskByActivityId.Init(), PhantomBattleTaskByTaskId_1.configPhantomBattleTaskByTaskId
            .Init(), PhantomBattleTaskTabById_1.configPhantomBattleTaskTabById.Init(), PhantomBattleWeekExpAll_1
            .configPhantomBattleWeekExpAll.Init(), PhantomBattleWeekExpById_1.configPhantomBattleWeekExpById.Init(),
            PhantomBattleWinSeqById_1.configPhantomBattleWinSeqById.Init(), PhantomCollectActivityById_1
            .configPhantomCollectActivityById.Init(), PhantomCollectTaskDescById_1.configPhantomCollectTaskDescById
            .Init(), PhantomCustomizeItemByItemId_1.configPhantomCustomizeItemByItemId.Init(),
            PhantomDirectRefiningAll_1.configPhantomDirectRefiningAll.Init(), PhantomDirectRefiningById_1
            .configPhantomDirectRefiningById.Init(), PhantomExpItemAll_1.configPhantomExpItemAll.Init(),
            PhantomExpItemByItemId_1.configPhantomExpItemByItemId.Init(), PhantomFetterAll_1.configPhantomFetterAll
            .Init(), PhantomFetterById_1.configPhantomFetterById.Init(), PhantomFetterGroupAll_1
            .configPhantomFetterGroupAll.Init(), PhantomFetterGroupById_1.configPhantomFetterGroupById.Init(),
            PhantomFetterHandBookAll_1.configPhantomFetterHandBookAll.Init(), PhantomFormationById_1
            .configPhantomFormationById.Init(), PhantomGainByActivityId_1.configPhantomGainByActivityId.Init(),
            PhantomGainById_1.configPhantomGainById.Init(), PhantomGrowthByGrowthIdAndLevel_1
            .configPhantomGrowthByGrowthIdAndLevel.Init(), PhantomHandBookAll_1.configPhantomHandBookAll.Init(),
            PhantomHandBookById_1.configPhantomHandBookById.Init(), PhantomHandBookPageAll_1
            .configPhantomHandBookPageAll.Init(), PhantomItemAll_1.configPhantomItemAll.Init(),
            PhantomItemByItemId_1.configPhantomItemByItemId.Init(), PhantomItemByMonsterId_1
            .configPhantomItemByMonsterId.Init(), PhantomItemByParentMonsterId_1.configPhantomItemByParentMonsterId
            .Init(), PhantomLevelByGroupId_1.configPhantomLevelByGroupId.Init(), PhantomLevelByGroupIdAndLevel_1
            .configPhantomLevelByGroupIdAndLevel.Init(), PhantomMainPropItemById_1.configPhantomMainPropItemById
            .Init(), PhantomMainPropertyById_1.configPhantomMainPropertyById.Init(),
            PhantomMainPropertyByRandGroupId_1.configPhantomMainPropertyByRandGroupId.Init();
        PhantomManagePlanConfigAll_1.configPhantomManagePlanConfigAll.Init(), PhantomManagePlanConfigById_1
            .configPhantomManagePlanConfigById.Init(), PhantomManagePlanConfigByType_1
            .configPhantomManagePlanConfigByType.Init(), PhantomManagePlanV2All_1.configPhantomManagePlanV2All
            .Init(), PhantomManagePlanV2ByFetterId_1.configPhantomManagePlanV2ByFetterId.Init(),
            PhantomOneKeyEquipAll_1.configPhantomOneKeyEquipAll.Init(), PhantomOneKeyEquipById_1
            .configPhantomOneKeyEquipById.Init(), PhantomQualityByQuality_1.configPhantomQualityByQuality.Init(),
            PhantomRarityAll_1.configPhantomRarityAll.Init(), PhantomRarityByRare_1.configPhantomRarityByRare
        .Init(), PhantomSkillById_1.configPhantomSkillById.Init(), PhantomSkillByPhantomSkillId_1
            .configPhantomSkillByPhantomSkillId.Init(), PhantomSubPropertyById_1.configPhantomSubPropertyById
        .Init(), PhantomSubPropertyByPropId_1.configPhantomSubPropertyByPropId.Init(), PhantomVicePolishConfigAll_1
            .configPhantomVicePolishConfigAll.Init(), PhantomVicePolishConfigByPropCount_1
            .configPhantomVicePolishConfigByPropCount.Init(), PhantomWildItemAll_1.configPhantomWildItemAll.Init(),
            PhantomWildItemByItemId_1.configPhantomWildItemByItemId.Init(), PhaseOfMoonAll_1.configPhaseOfMoonAll
            .Init(), PhaseOfMoonById_1.configPhaseOfMoonById.Init(), PhoneInputTimeAll_1.configPhoneInputTimeAll
            .Init(), PhoneInputTimeById_1.configPhoneInputTimeById.Init(), PhoneMessageAttachmentById_1
            .configPhoneMessageAttachmentById.Init(), PhoneTipShowListAll_1.configPhoneTipShowListAll.Init(),
            PhoneTipShowListByDungeonSubType_1.configPhoneTipShowListByDungeonSubType.Init(), PhonographAlbumAll_1
            .configPhonographAlbumAll.Init(), PhonographAlbumById_1.configPhonographAlbumById.Init(),
            PhonographMusicAll_1.configPhonographMusicAll.Init(), PhonographMusicById_1.configPhonographMusicById
            .Init(), PhotoCollectionAll_1.configPhotoCollectionAll.Init(), PhotoCollectionById_1
            .configPhotoCollectionById.Init(), PhotoDropDownById_1.configPhotoDropDownById.Init(),
            PhotoDropDownBySetupType_1.configPhotoDropDownBySetupType.Init(), PhotoFightActivityAll_1
            .configPhotoFightActivityAll.Init(), PhotoFightActivityById_1.configPhotoFightActivityById.Init(),
            PhotoFightActivityByInstId_1.configPhotoFightActivityByInstId.Init(), PhotoFightActivityGroupAll_1
            .configPhotoFightActivityGroupAll.Init(), PhotoFightActivityGroupByActivityId_1
            .configPhotoFightActivityGroupByActivityId.Init(), PhotoFightRewardAll_1.configPhotoFightRewardAll
            .Init(), PhotoFightRewardByActivityId_1.configPhotoFightRewardByActivityId.Init(),
            PhotoFightRewardTabAll_1.configPhotoFightRewardTabAll.Init(), PhotoFightRewardTabByActivityId_1
            .configPhotoFightRewardTabByActivityId.Init(), PhotoFilterAll_1.configPhotoFilterAll.Init(),
            PhotoFilterById_1.configPhotoFilterById.Init(), PhotoMemoryActivityById_1.configPhotoMemoryActivityById
            .Init(), PhotoMemoryCollectById_1.configPhotoMemoryCollectById.Init(), PhotoMemoryCollectByTopicID_1
            .configPhotoMemoryCollectByTopicID.Init(), PhotoMemoryTopicAll_1.configPhotoMemoryTopicAll.Init(),
            PhotoMemoryTopicById_1.configPhotoMemoryTopicById.Init(), PhotoMontageById_1.configPhotoMontageById
            .Init(), PhotoMontageByRoleId_1.configPhotoMontageByRoleId.Init(),
            PhotoMontageByRoleIdAndMainAnimInstanceType_1.configPhotoMontageByRoleIdAndMainAnimInstanceType.Init(),
            PhotoMontageByRoleIdAndSort_1.configPhotoMontageByRoleIdAndSort.Init(),
            PhotoMontageBySkinIdAndMainAnimInstanceType_1.configPhotoMontageBySkinIdAndMainAnimInstanceType.Init(),
            PhotoSetupAll_1.configPhotoSetupAll.Init(), PhotoSetupByValueType_1.configPhotoSetupByValueType.Init(),
            PhotographHandBookAll_1.configPhotographHandBookAll.Init(), PhotographHandBookById_1
            .configPhotographHandBookById.Init(), PhotographHandBookByType_1.configPhotographHandBookByType.Init(),
            PhysicsAssetConfigById_1.configPhysicsAssetConfigById.Init(), PhysicsAssetConfigByIdWithDefaultId_1
            .configPhysicsAssetConfigByIdWithDefaultId.Init(), PinballActivityByActivityId_1
            .configPinballActivityByActivityId.Init(), PinballAttrAll_1.configPinballAttrAll.Init(),
            PinballAttrById_1.configPinballAttrById.Init(), PinballAvgStyleConfigById_1
            .configPinballAvgStyleConfigById.Init(), PinballBdConfigById_1.configPinballBdConfigById.Init(),
            PinballBuffConfigAll_1.configPinballBuffConfigAll.Init(), PinballBuffConfigById_1
            .configPinballBuffConfigById.Init(), PinballChapterConfigById_1.configPinballChapterConfigById.Init(),
            PinballClassConfigById_1.configPinballClassConfigById.Init(), PinballCommonItemById_1
            .configPinballCommonItemById.Init(), PinballCreatureAll_1.configPinballCreatureAll.Init(),
            PinballCreatureById_1.configPinballCreatureById.Init(), PinballDailyConfigAll_1
            .configPinballDailyConfigAll.Init(), PinballDailyConfigById_1.configPinballDailyConfigById.Init(),
            PinballDamageAll_1.configPinballDamageAll.Init(), PinballDamageById_1.configPinballDamageById.Init(),
            PinballDeathrattleById_1.configPinballDeathrattleById.Init(), PinballEffectById_1
            .configPinballEffectById.Init(), PinballEntityTestById_1.configPinballEntityTestById.Init(),
            PinballEntityTestByMapId_1.configPinballEntityTestByMapId.Init(), PinballLevelConfigById_1
            .configPinballLevelConfigById.Init(), PinballLevelConfigByShowRoleId_1
            .configPinballLevelConfigByShowRoleId.Init(), PinballLevelTargetById_1.configPinballLevelTargetById
            .Init(), PinballMonsterById_1.configPinballMonsterById.Init(), PinballMonsterBySubTypeId_1
            .configPinballMonsterBySubTypeId.Init(), PinballMonsterAttrAll_1.configPinballMonsterAttrAll.Init(),
            PinballMonsterAttrById_1.configPinballMonsterAttrById.Init(), PinballMonsterRiskTypeById_1
            .configPinballMonsterRiskTypeById.Init(), PinballMonsterSkillDisplayById_1
            .configPinballMonsterSkillDisplayById.Init(), PinballMonsterTypeById_1.configPinballMonsterTypeById
            .Init(), PinballPropertyIndexById_1.configPinballPropertyIndexById.Init(), PinballRankAll_1
            .configPinballRankAll.Init(), PinballRankById_1.configPinballRankById.Init(), PinballRankByTower_1
            .configPinballRankByTower.Init(), PinballRoleConfigAll_1.configPinballRoleConfigAll.Init(),
            PinballRoleConfigByActivityId_1.configPinballRoleConfigByActivityId.Init(), PinballRoleConfigById_1
            .configPinballRoleConfigById.Init(), PinballRoleLevelConfigByGroupId_1
            .configPinballRoleLevelConfigByGroupId.Init(), PinballRoleLevelConfigByGroupIdAndLevel_1
            .configPinballRoleLevelConfigByGroupIdAndLevel.Init(), PinballRoleLevelConfigById_1
            .configPinballRoleLevelConfigById.Init(), PinballSkillDisplayConfigById_1
            .configPinballSkillDisplayConfigById.Init(), PinballSpawnConfigById_1.configPinballSpawnConfigById
            .Init(), PinballTaskAll_1.configPinballTaskAll.Init(), PinballTaskById_1.configPinballTaskById.Init(),
            PinballWaveConfigById_1.configPinballWaveConfigById.Init(), PinballWaveConfigByLevel_1
            .configPinballWaveConfigByLevel.Init(), PinballWeaponAttrById_1.configPinballWeaponAttrById.Init(),
            PinballWeaponConfigById_1.configPinballWeaponConfigById.Init(), PinballWeaponMainEntryById_1
            .configPinballWeaponMainEntryById.Init(), PinballWeaponQualityById_1.configPinballWeaponQualityById
            .Init(), PinballWeaponSubEntryById_1.configPinballWeaponSubEntryById.Init(), PinballWeaponTypeById_1
            .configPinballWeaponTypeById.Init(), PinballWorldConfigById_1.configPinballWorldConfigById.Init(),
            PinballWorldConfigByMapId_1.configPinballWorldConfigByMapId.Init(), PlatformIconById_1
            .configPlatformIconById.Init(), PlayStationActivityConfigAll_1.configPlayStationActivityConfigAll
        .Init(), PlayStationStaticActivityAll_1.configPlayStationStaticActivityAll.Init(), PlayerExpAll_1
            .configPlayerExpAll.Init(), PlayerExpByPlayerLevel_1.configPlayerExpByPlayerLevel.Init(),
            PlayerExpByPlayerLevelArea_1.configPlayerExpByPlayerLevelArea.Init(), PlayerHeadReAll_1
            .configPlayerHeadReAll.Init(), PlayerHeadReById_1.configPlayerHeadReById.Init(),
            PlayerStateRestrictionById_1.configPlayerStateRestrictionById.Init(), PlayerTitleAll_1
            .configPlayerTitleAll.Init(), PlayerTitleById_1.configPlayerTitleById.Init(), PlotAudioById_1
            .configPlotAudioById.Init(), PlotGuestByGuestID_1.configPlotGuestByGuestID.Init(),
            PlotHandBookConfigAll_1.configPlotHandBookConfigAll.Init(), PlotHandBookConfigByQuestId_1
            .configPlotHandBookConfigByQuestId.Init(), PlotReferenceById_1.configPlotReferenceById.Init(),
            PlotTypeAll_1.configPlotTypeAll.Init(), PlotTypeById_1.configPlotTypeById.Init(), PopularityAll_1
            .configPopularityAll.Init(), PreHeatTaskActivityById_1.configPreHeatTaskActivityById.Init(),
            PreOpenDetectionAll_1.configPreOpenDetectionAll.Init(), PreOpenDetectionById_1
            .configPreOpenDetectionById.Init(), PrefabConfigById_1.configPrefabConfigById.Init(),
            PrefabRichTextDataById_1.configPrefabRichTextDataById.Init(), PrefabTextItemAll_1
            .configPrefabTextItemAll.Init(), PrefabTextItemByItemId_1.configPrefabTextItemByItemId.Init(),
            PrefabTextItemByPrefabPathHash_1.configPrefabTextItemByPrefabPathHash.Init(), PreheatBonusAll_1
            .configPreheatBonusAll.Init(), PreheatBonusById_1.configPreheatBonusById.Init(), PreheatQuestTextAll_1
            .configPreheatQuestTextAll.Init(), PreheatQuestTextById_1.configPreheatQuestTextById.Init(),
            PreheatSignReAll_1.configPreheatSignReAll.Init(), PreheatSignReById_1.configPreheatSignReById.Init(),
            PreheatVoteAll_1.configPreheatVoteAll.Init(), PreheatVoteById_1.configPreheatVoteById.Init(),
            PreviewItemAll_1.configPreviewItemAll.Init(), PreviewItemById_1.configPreviewItemById.Init(),
            ProjectorPatternById_1.configProjectorPatternById.Init(), PropRewardConfById_1.configPropRewardConfById
            .Init(), PropertyIndexAll_1.configPropertyIndexAll.Init(), PropertyIndexById_1.configPropertyIndexById
            .Init(), PsFeedbackAll_1.configPsFeedbackAll.Init(), PsFeedbackById_1.configPsFeedbackById.Init(),
            PunishReportById_1.configPunishReportById.Init(), QteInputActionMappingAll_1
            .configQteInputActionMappingAll.Init(), QteInputActionMappingByQteInputActionId_1
            .configQteInputActionMappingByQteInputActionId.Init(), QteInputActionMappingByQteInputActionName_1
            .configQteInputActionMappingByQteInputActionName.Init(), QualityIconTagById_1.configQualityIconTagById
            .Init(), QualityInfoAll_1.configQualityInfoAll.Init(), QualityInfoById_1.configQualityInfoById.Init(),
            QuestById_1.configQuestById.Init(), QuestBranchComponentGroupById_1.configQuestBranchComponentGroupById
            .Init(), QuestBranchConfigById_1.configQuestBranchConfigById.Init(), QuestBranchPageConfigById_1
            .configQuestBranchPageConfigById.Init(), QuestChapterById_1.configQuestChapterById.Init(),
            QuestComponentStatusTypeById_1.configQuestComponentStatusTypeById.Init(), QuestDataById_1
            .configQuestDataById.Init(), QuestMainTypeById_1.configQuestMainTypeById.Init(), QuestNodeDataByKey_1
            .configQuestNodeDataByKey.Init(), QuestRefMapBlockConfigAll_1.configQuestRefMapBlockConfigAll.Init(),
            QuestRefMapBlockConfigByQuestId_1.configQuestRefMapBlockConfigByQuestId.Init(), QuestRefVideoConfigAll_1
            .configQuestRefVideoConfigAll.Init(), QuestResourceWhiteAll_1.configQuestResourceWhiteAll.Init(),
            QuestReviewEntryAll_1.configQuestReviewEntryAll.Init(), QuestReviewEntryById_1
            .configQuestReviewEntryById.Init(), QuestReviewLineById_1.configQuestReviewLineById.Init(),
            QuestReviewNodeById_1.configQuestReviewNodeById.Init(), QuestReviewNodeByQuestLine_1
            .configQuestReviewNodeByQuestLine.Init(), QuestReviewTabById_1.configQuestReviewTabById.Init(),
            QuestReviewTreeById_1.configQuestReviewTreeById.Init(), QuestTagById_1.configQuestTagById.Init(),
            QuestTimeComponentConfigById_1.configQuestTimeComponentConfigById.Init(), QuestTimePointConfigAll_1
            .configQuestTimePointConfigAll.Init(), QuestTimePointConfigById_1.configQuestTimePointConfigById.Init(),
            QuestTrackingConfigAll_1.configQuestTrackingConfigAll.Init(), QuestTrackingConfigById_1
            .configQuestTrackingConfigById.Init(), QuestTreeChapterAll_1.configQuestTreeChapterAll.Init(),
            QuestTreeChapterById_1.configQuestTreeChapterById.Init(), QuestTreeCustomJumpConfigAll_1
            .configQuestTreeCustomJumpConfigAll.Init(), QuestTreeCustomJumpConfigByQuestIdAndType_1
            .configQuestTreeCustomJumpConfigByQuestIdAndType.Init(), QuestTreeNodeByChapterId_1
            .configQuestTreeNodeByChapterId.Init(), QuestTreeNodeById_1.configQuestTreeNodeById.Init(),
            QuestTreeNodeUnlockById_1.configQuestTreeNodeUnlockById.Init(), QuestTypeAll_1.configQuestTypeAll
        .Init(), QuestTypeById_1.configQuestTypeById.Init(), QuestTypeByMainId_1.configQuestTypeByMainId.Init(),
            QuickChatAll_1.configQuickChatAll.Init(), QuickHackDeviceById_1.configQuickHackDeviceById.Init(),
            QuickHackSkillById_1.configQuickHackSkillById.Init(), RacingBetConversionRateById_1
            .configRacingBetConversionRateById.Init(), RacingBetConversionRateBySeasonId_1
            .configRacingBetConversionRateBySeasonId.Init(), RacingBetMapPointById_1.configRacingBetMapPointById
            .Init(), RacingBetMapPointBySeasonId_1.configRacingBetMapPointBySeasonId.Init(),
            RacingBetRankOpenTimeById_1.configRacingBetRankOpenTimeById.Init(), RacingBetsBulletScreenById_1
            .configRacingBetsBulletScreenById.Init(), RacingBetsBulletScreenBySeasonId_1
            .configRacingBetsBulletScreenBySeasonId.Init(), RacingBetsGroupMatchById_1
            .configRacingBetsGroupMatchById.Init(), RacingBetsGroupMatchBySeasonId_1
            .configRacingBetsGroupMatchBySeasonId.Init(), RacingBetsLegMatchesById_1.configRacingBetsLegMatchesById
            .Init(), RacingBetsLegMatchesByMatchId_1.configRacingBetsLegMatchesByMatchId.Init(),
            RacingBetsMatchById_1.configRacingBetsMatchById.Init(), RacingBetsMatchBySeasonId_1
            .configRacingBetsMatchBySeasonId.Init(), RacingBetsOrganById_1.configRacingBetsOrganById.Init(),
            RacingBetsRewardById_1.configRacingBetsRewardById.Init(), RacingBetsRewardBySeasonId_1
            .configRacingBetsRewardBySeasonId.Init(), RacingBetsRuleTextPoolById_1.configRacingBetsRuleTextPoolById
            .Init(), RacingBetsRuleTextPoolBySeasonId_1.configRacingBetsRuleTextPoolBySeasonId.Init(),
            RacingBetsSeasonById_1.configRacingBetsSeasonById.Init(), RacingBettingGearById_1
            .configRacingBettingGearById.Init(), RacingBettingGearBySeasonId_1.configRacingBettingGearBySeasonId
            .Init(), RandomPlotById_1.configRandomPlotById.Init(), RandomPlotTriggerByTriggerGroupId_1
            .configRandomPlotTriggerByTriggerGroupId.Init(), RealmBetweenAreaByActivityId_1
            .configRealmBetweenAreaByActivityId.Init(), RealmBetweenAreaById_1.configRealmBetweenAreaById.Init(),
            RealmBetweenChallengeAll_1.configRealmBetweenChallengeAll.Init(), RealmBetweenChallengeById_1
            .configRealmBetweenChallengeById.Init(), RealmBetweenConfigByActivityId_1
            .configRealmBetweenConfigByActivityId.Init(), RealmBetweenLevelExpByActivityId_1
            .configRealmBetweenLevelExpByActivityId.Init(), RealmBetweenLevelExpById_1
            .configRealmBetweenLevelExpById.Init(), RealmBetweenPhantomGainByActivityId_1
            .configRealmBetweenPhantomGainByActivityId.Init(), RealmBetweenPhantomGainById_1
            .configRealmBetweenPhantomGainById.Init(), RealmBetweenTaskByActivityId_1
            .configRealmBetweenTaskByActivityId.Init(), RealmBetweenTaskByTaskId_1.configRealmBetweenTaskByTaskId
            .Init(), RecallConfigByRecallId_1.configRecallConfigByRecallId.Init(), RecommendPackAll_1
            .configRecommendPackAll.Init(), RecordConfigById_1.configRecordConfigById.Init(), RedDotByRelativeName_1
            .configRedDotByRelativeName.Init(), RefResourceQuestListAll_1.configRefResourceQuestListAll.Init(),
            RefResourceQuestListByBitId_1.configRefResourceQuestListByBitId.Init(), RefineRecommendAll_1
            .configRefineRecommendAll.Init(), RefineRecommendByCost_1.configRefineRecommendByCost.Init(),
            RegressBaseAll_1.configRegressBaseAll.Init(), RegressBaseByEntryType_1.configRegressBaseByEntryType
            .Init(), RegressBonusRewardAll_1.configRegressBonusRewardAll.Init(), RegressBonusRewardByGrade_1
            .configRegressBonusRewardByGrade.Init(), RegressBonusRewardByIdAndGrade_1
            .configRegressBonusRewardByIdAndGrade.Init(), RegressDisposableRewardById_1
            .configRegressDisposableRewardById.Init(), RegressDoubleDropAll_1.configRegressDoubleDropAll.Init(),
            RegressDoubleDropByGrade_1.configRegressDoubleDropByGrade.Init(), RegressDoubleDropById_1
            .configRegressDoubleDropById.Init(), RegressEntryAll_1.configRegressEntryAll.Init(),
            RegressEntryByEntryType_1.configRegressEntryByEntryType.Init(), RegressInvestigationAll_1
            .configRegressInvestigationAll.Init(), RegressInvestigationByInvestigationTypeAndIfGlobal_1
            .configRegressInvestigationByInvestigationTypeAndIfGlobal.Init(), RegressQuestAll_1
            .configRegressQuestAll.Init(), RegressQuestById_1.configRegressQuestById.Init(), RegressRecommendAll_1
            .configRegressRecommendAll.Init(), RegressRecommendByActivityGroup_1
            .configRegressRecommendByActivityGroup.Init(), RegressRecommendById_1.configRegressRecommendById.Init(),
            RegressRecommendByType_1.configRegressRecommendByType.Init(), RegressRewardsById_1
            .configRegressRewardsById.Init(), RegressSignRewardAll_1.configRegressSignRewardAll.Init(),
            RegressSignRewardByGradeAndActivityId_1.configRegressSignRewardByGradeAndActivityId.Init(),
            RegressTrialRoleAll_1.configRegressTrialRoleAll.Init(), RegressTrialRoleByActivityId_1
            .configRegressTrialRoleByActivityId.Init(), RegressTrialRoleById_1.configRegressTrialRoleById.Init(),
            ReignsById_1.configReignsById.Init(), ReignsCardById_1.configReignsCardById.Init(),
            ReportPlayerInfoAll_1.configReportPlayerInfoAll.Init(), ResElementLevelGainByTargetType_1
            .configResElementLevelGainByTargetType.Init(), ResonantChainByGroupId_1.configResonantChainByGroupId
            .Init(), ResonantChainByGroupIdAndGroupIndex_1.configResonantChainByGroupIdAndGroupIndex.Init(),
            ResonantChainByGroupIdAndNodeType_1.configResonantChainByGroupIdAndNodeType.Init(), ResonantChainById_1
            .configResonantChainById.Init(), ReviveById_1.configReviveById.Init(), RewardConfigById_1
            .configRewardConfigById.Init(), RewardViewFromSourceAll_1.configRewardViewFromSourceAll.Init(),
            RewardViewFromSourceBySourceId_1.configRewardViewFromSourceBySourceId.Init(),
            RhythmActivityByActivityId_1.configRhythmActivityByActivityId.Init(), RhythmActivityById_1
            .configRhythmActivityById.Init(), RhythmBgById_1.configRhythmBgById.Init(), RhythmEffectById_1
            .configRhythmEffectById.Init(), RhythmRoleAll_1.configRhythmRoleAll.Init(), RhythmRoleById_1
            .configRhythmRoleById.Init(), RhythmShipActionAll_1.configRhythmShipActionAll.Init(),
            RhythmShipActionById_1.configRhythmShipActionById.Init(), RhythmShipLevelAll_1.configRhythmShipLevelAll
            .Init(), RhythmShipLevelById_1.configRhythmShipLevelById.Init(), RhythmShipLevelByPlanet_1
            .configRhythmShipLevelByPlanet.Init(), RhythmShipPlanetAll_1.configRhythmShipPlanetAll.Init(),
            RhythmShipPlanetById_1.configRhythmShipPlanetById.Init(), RhythmShipPlanetByType_1
            .configRhythmShipPlanetByType.Init(), RhythmSubLevelById_1.configRhythmSubLevelById.Init(),
            RhythmSubLevelByLevelId_1.configRhythmSubLevelByLevelId.Init(), RhythmTaskByActivityIdAndTaskTab_1
            .configRhythmTaskByActivityIdAndTaskTab.Init(), RhythmTaskByActivityIdAndTaskType_1
            .configRhythmTaskByActivityIdAndTaskType.Init(), RhythmTaskById_1.configRhythmTaskById.Init(),
            RhythmTaskTabById_1.configRhythmTaskTabById.Init(), RiskHarvestActivityInfoByActivityId_1
            .configRiskHarvestActivityInfoByActivityId.Init(), RiskHarvestArtifactAll_1.configRiskHarvestArtifactAll
            .Init(), RiskHarvestArtifactById_1.configRiskHarvestArtifactById.Init(), RiskHarvestBuffGroupAll_1
            .configRiskHarvestBuffGroupAll.Init(), RiskHarvestBuffGroupByActivityId_1
            .configRiskHarvestBuffGroupByActivityId.Init(), RiskHarvestBuffGroupById_1
            .configRiskHarvestBuffGroupById.Init(), RiskHarvestBuffRewardAll_1.configRiskHarvestBuffRewardAll
        .Init(), RiskHarvestBuffRewardById_1.configRiskHarvestBuffRewardById.Init(), RiskHarvestDifficultyById_1
            .configRiskHarvestDifficultyById.Init(), RiskHarvestInstAll_1.configRiskHarvestInstAll.Init(),
            RiskHarvestInstByActivityId_1.configRiskHarvestInstByActivityId.Init(), RiskHarvestInstById_1
            .configRiskHarvestInstById.Init(), RiskHarvestInstByInstanceID_1.configRiskHarvestInstByInstanceID
            .Init(), RiskHarvestScoreRewardAll_1.configRiskHarvestScoreRewardAll.Init(),
            RiskHarvestScoreRewardByActivityId_1.configRiskHarvestScoreRewardByActivityId.Init(),
            RiskHarvestScoreRewardById_1.configRiskHarvestScoreRewardById.Init(), RoadBookAreaByActivityId_1
            .configRoadBookAreaByActivityId.Init(), RoadBookAreaById_1.configRoadBookAreaById.Init(),
            RoadBookConfigByActivityId_1.configRoadBookConfigByActivityId.Init(), RoadBookLevelExpByActivityId_1
            .configRoadBookLevelExpByActivityId.Init(), RoadBookLevelExpById_1.configRoadBookLevelExpById.Init(),
            RoadBookPhantomGainByActivityId_1.configRoadBookPhantomGainByActivityId.Init(),
            RoadBookPhantomGainById_1.configRoadBookPhantomGainById.Init(), RoadBookTaskByActivityId_1
            .configRoadBookTaskByActivityId.Init(), RoadBookTaskByTaskId_1.configRoadBookTaskByTaskId.Init(),
            RoadZoneConfigAll_1.configRoadZoneConfigAll.Init(), RoadZoneConfigByMapId_1.configRoadZoneConfigByMapId
            .Init(), RogueActivityById_1.configRogueActivityById.Init(), RogueAffixById_1.configRogueAffixById
            .Init(), RogueBossInstanceById_1.configRogueBossInstanceById.Init(), RogueBuffPoolById_1
            .configRogueBuffPoolById.Init(), RogueCharacterById_1.configRogueCharacterById.Init(),
            RogueCharacterBuffById_1.configRogueCharacterBuffById.Init(), RogueCurrencyById_1
            .configRogueCurrencyById.Init(), RogueEffectById_1.configRogueEffectById.Init(), RogueEventById_1
            .configRogueEventById.Init(), RogueHotEntryById_1.configRogueHotEntryById.Init(),
            RogueHotEntryGroupByGroupId_1.configRogueHotEntryGroupByGroupId.Init(), RogueHotEntryOverviewById_1
            .configRogueHotEntryOverviewById.Init(), RogueHotEntryTypeById_1.configRogueHotEntryTypeById.Init(),
            RogueInstByInstId_1.configRogueInstByInstId.Init(), RogueLimitTimeRewardById_1
            .configRogueLimitTimeRewardById.Init(), RogueParamById_1.configRogueParamById.Init(), RoguePokemonById_1
            .configRoguePokemonById.Init(), RoguePopularEntrieArgAll_1.configRoguePopularEntrieArgAll.Init(),
            RoguePopularEntrieArgById_1.configRoguePopularEntrieArgById.Init(),
            RoguePopularEntrieArgBySeasonIdAndInstId_1.configRoguePopularEntrieArgBySeasonIdAndInstId.Init(),
            RogueQualityConfigById_1.configRogueQualityConfigById.Init(), RogueResAffixById_1
            .configRogueResAffixById.Init(), RogueResBondAll_1.configRogueResBondAll.Init(), RogueResBondById_1
            .configRogueResBondById.Init(), RogueResBondLvByLv_1.configRogueResBondLvByLv.Init(),
            RogueResBondRoleAll_1.configRogueResBondRoleAll.Init(), RogueResBondRoleByRoleId_1
            .configRogueResBondRoleByRoleId.Init(), RogueResBuffPoolById_1.configRogueResBuffPoolById.Init(),
            RogueResCharacterById_1.configRogueResCharacterById.Init(), RogueResCharacterBuffById_1
            .configRogueResCharacterBuffById.Init(), RogueResCollectionAll_1.configRogueResCollectionAll.Init(),
            RogueResCollectionById_1.configRogueResCollectionById.Init(), RogueResCollectionByIdKey_1
            .configRogueResCollectionByIdKey.Init(), RogueResCollectionByIndex_1.configRogueResCollectionByIndex
            .Init(), RogueResCollectionRuleById_1.configRogueResCollectionRuleById.Init(), RogueResCurrencyById_1
            .configRogueResCurrencyById.Init(), RogueResDungeonConfigById_1.configRogueResDungeonConfigById.Init(),
            RogueResEffectById_1.configRogueResEffectById.Init(), RogueResEffectTagById_1
            .configRogueResEffectTagById.Init(), RogueResEndAll_1.configRogueResEndAll.Init(), RogueResEndById_1
            .configRogueResEndById.Init(), RogueResEndAwardById_1.configRogueResEndAwardById.Init(),
            RogueResEventById_1.configRogueResEventById.Init(), RogueResEventBgById_1.configRogueResEventBgById
            .Init(), RogueResEventBgmById_1.configRogueResEventBgmById.Init(), RogueResEventCueByType_1
            .configRogueResEventCueByType.Init(), RogueResEventPlotByPlotId_1.configRogueResEventPlotByPlotId
        .Init(), RogueResEventStepById_1.configRogueResEventStepById.Init(), RogueResGlobalParamAll_1
            .configRogueResGlobalParamAll.Init(), RogueResGridEventById_1.configRogueResGridEventById.Init(),
            RogueResGridExploreByInstId_1.configRogueResGridExploreByInstId.Init(), RogueResGridMapTypeById_1
            .configRogueResGridMapTypeById.Init(), RogueResInstGridById_1.configRogueResInstGridById.Init(),
            RogueResMoodRuleById_1.configRogueResMoodRuleById.Init(), RogueResPokemonById_1
            .configRogueResPokemonById.Init(), RogueResQualityConfigById_1.configRogueResQualityConfigById.Init(),
            RogueResRoomPoolById_1.configRogueResRoomPoolById.Init(), RogueResRoomTypeById_1
            .configRogueResRoomTypeById.Init(), RogueResSkillLvRuleAll_1.configRogueResSkillLvRuleAll.Init(),
            RogueResSortById_1.configRogueResSortById.Init(), RogueResSynergyTypeAll_1.configRogueResSynergyTypeAll
            .Init(), RogueResSynergyTypeById_1.configRogueResSynergyTypeById.Init(), RogueResTalentTreeAll_1
            .configRogueResTalentTreeAll.Init(), RogueResTalentTreeById_1.configRogueResTalentTreeById.Init(),
            RogueResTalentTreeDescById_1.configRogueResTalentTreeDescById.Init(), RogueResTaskById_1
            .configRogueResTaskById.Init(), RogueResTaskThemeById_1.configRogueResTaskThemeById.Init(),
            RogueResTeamLvRuleAll_1.configRogueResTeamLvRuleAll.Init(), RogueResThemeAll_1.configRogueResThemeAll
            .Init(), RogueResThemeById_1.configRogueResThemeById.Init(), RogueRoomPoolById_1.configRogueRoomPoolById
            .Init(), RogueRoomShowConfigById_1.configRogueRoomShowConfigById.Init(), RogueRoomTypeById_1
            .configRogueRoomTypeById.Init(), RogueSeasonAll_1.configRogueSeasonAll.Init(), RogueSeasonById_1
            .configRogueSeasonById.Init(), RogueSeasonRewardBySeasonId_1.configRogueSeasonRewardBySeasonId.Init(),
            RogueSkillById_1.configRogueSkillById.Init(), RogueTalentTreeAll_1.configRogueTalentTreeAll.Init(),
            RogueTalentTreeById_1.configRogueTalentTreeById.Init(), RogueTalentTreeDescById_1
            .configRogueTalentTreeDescById.Init(), RogueTokenBySeasonId_1.configRogueTokenBySeasonId.Init(),
            RogueTowerById_1.configRogueTowerById.Init(), RogueTowerBuffById_1.configRogueTowerBuffById.Init(),
            RogueWeekQualityConfigAll_1.configRogueWeekQualityConfigAll.Init(), RogueWeekQualityConfigById_1
            .configRogueWeekQualityConfigById.Init(), RogueWeekTagById_1.configRogueWeekTagById.Init(),
            RogueWeeklyBFAll_1.configRogueWeeklyBFAll.Init(), RogueWeeklyBFById_1.configRogueWeeklyBFById.Init(),
            RogueWeeklyBuffPoolAll_1.configRogueWeeklyBuffPoolAll.Init(), RogueWeeklyBuffPoolById_1
            .configRogueWeeklyBuffPoolById.Init(), RogueWeeklyBuffPoolByRelatedArtifactId_1
            .configRogueWeeklyBuffPoolByRelatedArtifactId.Init(), RogueWeeklyCycleById_1.configRogueWeeklyCycleById
            .Init(), RogueWeeklyParamAll_1.configRogueWeeklyParamAll.Init(), RogueWeeklyParamById_1
            .configRogueWeeklyParamById.Init(), RogueWeeklyRewardByCycleId_1.configRogueWeeklyRewardByCycleId
        .Init(), RogueWeeklyRewardById_1.configRogueWeeklyRewardById.Init(), RogueWeeklyRoomPoolAll_1
            .configRogueWeeklyRoomPoolAll.Init(), RogueWeeklyRoomPoolById_1.configRogueWeeklyRoomPoolById.Init(),
            RogueWeeklyRoomTypeAll_1.configRogueWeeklyRoomTypeAll.Init(), RogueWeeklyRoomTypeById_1
            .configRogueWeeklyRoomTypeById.Init(), RogueWhiteCatById_1.configRogueWhiteCatById.Init(),
            RogueWhiteCatBossRewardById_1.configRogueWhiteCatBossRewardById.Init(), RogueWhiteCatInstById_1
            .configRogueWhiteCatInstById.Init(), RogueWhiteCatRewardById_1.configRogueWhiteCatRewardById.Init(),
            RoleAnimAudioByRoleId_1.configRoleAnimAudioByRoleId.Init(), RoleAudioRulesById_1
            .configRoleAudioRulesById.Init(), RoleBattleViewInfoAll_1.configRoleBattleViewInfoAll.Init(),
            RoleBattleViewInfoById_1.configRoleBattleViewInfoById.Init(), RoleBeHitMapAll_1.configRoleBeHitMapAll
            .Init(), RoleBeHitMapById_1.configRoleBeHitMapById.Init(), RoleBirthdayAll_1.configRoleBirthdayAll
            .Init(), RoleBirthdayById_1.configRoleBirthdayById.Init(), RoleBodyById_1.configRoleBodyById.Init(),
            RoleBreachByBreachGroupId_1.configRoleBreachByBreachGroupId.Init(),
            RoleBreachByBreachGroupIdAndBreachLevel_1.configRoleBreachByBreachGroupIdAndBreachLevel.Init(),
            RoleDescriptionById_1.configRoleDescriptionById.Init(), RoleDevCulProjectConfigAll_1
            .configRoleDevCulProjectConfigAll.Init(), RoleDevCulProjectConfigById_1
            .configRoleDevCulProjectConfigById.Init(), RoleDevCultivateProjectAll_1.configRoleDevCultivateProjectAll
            .Init(), RoleDevCultivateProjectByProjectProjectId_1.configRoleDevCultivateProjectByProjectProjectId
            .Init(), RoleDevItemJumpGroupAll_1.configRoleDevItemJumpGroupAll.Init(), RoleDevItemJumpGroupByItemId_1
            .configRoleDevItemJumpGroupByItemId.Init(), RoleDevLevelLimitAll_1.configRoleDevLevelLimitAll.Init(),
            RoleDevLevelLimitByProjectNum_1.configRoleDevLevelLimitByProjectNum.Init(), RoleDevPhantomJumpGroupAll_1
            .configRoleDevPhantomJumpGroupAll.Init(), RoleDevPhantomJumpGroupByPhantomId_1
            .configRoleDevPhantomJumpGroupByPhantomId.Init(), RoleDevProjectAll_1.configRoleDevProjectAll.Init(),
            RoleDevProjectByRoleId_1.configRoleDevProjectByRoleId.Init(), RoleDevProsRoleItemAll_1
            .configRoleDevProsRoleItemAll.Init(), RoleDevProsRoleItemByItemGroupId_1
            .configRoleDevProsRoleItemByItemGroupId.Init(), RoleDevTypeManageAll_1.configRoleDevTypeManageAll
        .Init(), RoleDevTypeManageByItemType_1.configRoleDevTypeManageByItemType.Init(), RoleDevWeaponItemAll_1
            .configRoleDevWeaponItemAll.Init(), RoleDevWeaponItemByWeaponType_1.configRoleDevWeaponItemByWeaponType
            .Init(), RoleDevWeaponJumpGroupAll_1.configRoleDevWeaponJumpGroupAll.Init(),
            RoleDevWeaponJumpGroupByWeaponId_1.configRoleDevWeaponJumpGroupByWeaponId.Init(),
            RoleDevelopCurveByGroupId_1.configRoleDevelopCurveByGroupId.Init(), RoleDevelopTypeById_1
            .configRoleDevelopTypeById.Init(), RoleExpItemAll_1.configRoleExpItemAll.Init(), RoleExpItemById_1
            .configRoleExpItemById.Init(), RoleGiftConfigByActivityId_1.configRoleGiftConfigByActivityId.Init(),
            RoleGiftConfigById_1.configRoleGiftConfigById.Init(), RoleGuideActivityById_1
            .configRoleGuideActivityById.Init(), RoleIconTagById_1.configRoleIconTagById.Init(), RoleInfluenceAll_1
            .configRoleInfluenceAll.Init(), RoleInfluenceById_1.configRoleInfluenceById.Init(), RoleInfoAll_1
            .configRoleInfoAll.Init(), RoleInfoById_1.configRoleInfoById.Init(), RoleInfoByRoleType_1
            .configRoleInfoByRoleType.Init(), RoleInfoAudioAll_1.configRoleInfoAudioAll.Init(),
            RoleInfoAudioByRoleId_1.configRoleInfoAudioByRoleId.Init(), RoleInfoLangAll_1.configRoleInfoLangAll
            .Init(), RoleInfoLangByRoleId_1.configRoleInfoLangByRoleId.Init(),
            RoleLevelConsumeByConsumeGroupIdAndLevel_1.configRoleLevelConsumeByConsumeGroupIdAndLevel.Init(),
            RoleMorphAll_1.configRoleMorphAll.Init(), RoleMorphById_1.configRoleMorphById.Init(),
            RoleMorphByRoleId_1.configRoleMorphByRoleId.Init(), RoleMorphAudioRulesAll_1
            .configRoleMorphAudioRulesAll.Init(), RoleMorphAudioRulesByModelId_1.configRoleMorphAudioRulesByModelId
            .Init(), RolePropertyGrowthByLevelAndBreachLevel_1.configRolePropertyGrowthByLevelAndBreachLevel.Init(),
            RoleQualityInfoById_1.configRoleQualityInfoById.Init(), RoleQuestById_1.configRoleQuestById.Init(),
            RoleQuestByRoleId_1.configRoleQuestByRoleId.Init(), RoleQuestByRoleIdAll_1.configRoleQuestByRoleIdAll
            .Init(), RoleSkillFightTrickById_1.configRoleSkillFightTrickById.Init(), RoleSkillFightTrickByRoleId_1
            .configRoleSkillFightTrickByRoleId.Init(), RoleSkillInputById_1.configRoleSkillInputById.Init(),
            RoleSkinAll_1.configRoleSkinAll.Init(), RoleSkinByGroupId_1.configRoleSkinByGroupId.Init(),
            RoleSkinById_1.configRoleSkinById.Init(), RoleSkinByRoleId_1.configRoleSkinByRoleId.Init(),
            RoleSkinByRoleIdAndGroupId_1.configRoleSkinByRoleIdAndGroupId.Init(), RoleSkinAudioById_1
            .configRoleSkinAudioById.Init(), RoleSkinBirthdayById_1.configRoleSkinBirthdayById.Init(),
            RoleSkinTrialActivityById_1.configRoleSkinTrialActivityById.Init(), RoleSkinTrialInfoById_1
            .configRoleSkinTrialInfoById.Init(), RoleSkinTrialInfoByRoleId_1.configRoleSkinTrialInfoByRoleId.Init(),
            RoleSkinTrialUiConfigById_1.configRoleSkinTrialUiConfigById.Init(), RoleTagAll_1.configRoleTagAll
        .Init(), RoleTagById_1.configRoleTagById.Init(), RoleTrainingDegreeByDifficultyLevel_1
            .configRoleTrainingDegreeByDifficultyLevel.Init(), RoleTrialActivityById_1.configRoleTrialActivityById
            .Init(), RoleTrialInfoById_1.configRoleTrialInfoById.Init(), RoleTrialRoleConfigByRoleId_1
            .configRoleTrialRoleConfigByRoleId.Init(), RoleTrialUiConfigById_1.configRoleTrialUiConfigById.Init(),
            RoleVoiceLanguageAll_1.configRoleVoiceLanguageAll.Init(), RoleVoiceLanguageByLanguageId_1
            .configRoleVoiceLanguageByLanguageId.Init(), RougeMiraclecreationById_1.configRougeMiraclecreationById
            .Init(), RougeMiraclecreationColorById_1.configRougeMiraclecreationColorById.Init(),
            RougePopularEntrieAll_1.configRougePopularEntrieAll.Init(), RougePopularEntrieById_1
            .configRougePopularEntrieById.Init(), RougeResMiraclecreationById_1.configRougeResMiraclecreationById
            .Init(), ScoreRewardById_1.configScoreRewardById.Init(), ScratchCardActivityReById_1
            .configScratchCardActivityReById.Init(), ScratchCardRewardReById_1.configScratchCardRewardReById.Init(),
            ScratchCardRewardReByType_1.configScratchCardRewardReByType.Init(), ScratchCardRoundReByRoundId_1
            .configScratchCardRoundReByRoundId.Init(), ScratchCardTimesReByTaskId_1.configScratchCardTimesReByTaskId
            .Init(), SecondaryGuideDataById_1.configSecondaryGuideDataById.Init(), SelectRoleItemPerformanceById_1
            .configSelectRoleItemPerformanceById.Init(), SelectRolePerformanceById_1.configSelectRolePerformanceById
            .Init(), ServerLimitAll_1.configServerLimitAll.Init(), ServerLimitById_1.configServerLimitById.Init(),
            SetAccountAll_1.configSetAccountAll.Init(), SetAccountById_1.configSetAccountById.Init(),
            SettleFlagAll_1.configSettleFlagAll.Init(), SettleFlagById_1.configSettleFlagById.Init(),
            SettleRewardAll_1.configSettleRewardAll.Init(), SettleRewardByActivityId_1
            .configSettleRewardByActivityId.Init(), SharePlatformAll_1.configSharePlatformAll.Init(),
            SharePlatformById_1.configSharePlatformById.Init(), ShareRewardById_1.configShareRewardById.Init(),
            SheriffAnomalyByCriminalId_1.configSheriffAnomalyByCriminalId.Init(), SheriffAnomalyById_1
            .configSheriffAnomalyById.Init(), SheriffAnomalyByMarkId_1.configSheriffAnomalyByMarkId.Init(),
            SheriffAnomalyByQuestionId_1.configSheriffAnomalyByQuestionId.Init(), SheriffClueAll_1
            .configSheriffClueAll.Init(), SheriffClueById_1.configSheriffClueById.Init(), SheriffCriminalById_1
            .configSheriffCriminalById.Init(), SheriffCriminalByIdentityId_1.configSheriffCriminalByIdentityId
            .Init(), SheriffEndingById_1.configSheriffEndingById.Init(), SheriffIdentityById_1
            .configSheriffIdentityById.Init(), SheriffMapAll_1.configSheriffMapAll.Init(), SheriffMapById_1
            .configSheriffMapById.Init(), SheriffProgressById_1.configSheriffProgressById.Init(),
            SheriffProgressBySheriffAnomalyId_1.configSheriffProgressBySheriffAnomalyId.Init(),
            SheriffQuestByMarkId_1.configSheriffQuestByMarkId.Init(), SheriffQuestByQuestId_1
            .configSheriffQuestByQuestId.Init(), SheriffQuestByZoneId_1.configSheriffQuestByZoneId.Init(),
            SheriffQuestionCsvById_1.configSheriffQuestionCsvById.Init(), SheriffQuestionMainCsvById_1
            .configSheriffQuestionMainCsvById.Init(), SheriffZoneAll_1.configSheriffZoneAll.Init(),
            SheriffZoneById_1.configSheriffZoneById.Init(), ShieldById_1.configShieldById.Init(),
            ShopFixedByShopId_1.configShopFixedByShopId.Init(), ShopFixedByShopIdAndId_1
            .configShopFixedByShopIdAndId.Init(), ShopInfoById_1.configShopInfoById.Init(), ShortMessageByAll_1
            .configShortMessageByAll.Init(), ShortMessageById_1.configShortMessageById.Init(),
            SignRewardByActivityId_1.configSignRewardByActivityId.Init(), SignalDecodeGamePlayById_1
            .configSignalDecodeGamePlayById.Init(), SignalDecodeTabColorById_1.configSignalDecodeTabColorById
        .Init(), SignalDecodeWaveformById_1.configSignalDecodeWaveformById.Init(), SilentAreaDetectionAll_1
            .configSilentAreaDetectionAll.Init(), SilentAreaDetectionById_1.configSilentAreaDetectionById.Init(),
            SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId_1
            .configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.Init(), SkillById_1.configSkillById.Init(),
            SkillBySkillGroupId_1.configSkillBySkillGroupId.Init(), SkillAudioEventAll_1.configSkillAudioEventAll
            .Init(), SkillAudioEventById_1.configSkillAudioEventById.Init(), SkillBranchAll_1.configSkillBranchAll
            .Init(), SkillBranchById_1.configSkillBranchById.Init(), SkillButtonByRoleId_1.configSkillButtonByRoleId
            .Init(), SkillButtonCustomById_1.configSkillButtonCustomById.Init(), SkillButtonEffectById_1
            .configSkillButtonEffectById.Init(), SkillButtonIndexById_1.configSkillButtonIndexById.Init(),
            SkillButtonTextAll_1.configSkillButtonTextAll.Init(), SkillButtonTextById_1.configSkillButtonTextById
            .Init(), SkillCommonButtonAll_1.configSkillCommonButtonAll.Init(), SkillConditionById_1
            .configSkillConditionById.Init(), SkillDescriptionById_1.configSkillDescriptionById.Init(),
            SkillDescriptionBySkillLevelGroupId_1.configSkillDescriptionBySkillLevelGroupId.Init(),
            SkillFollowerButtonByPbDataId_1.configSkillFollowerButtonByPbDataId.Init(),
            SkillGameplayButtonByGameplayType_1.configSkillGameplayButtonByGameplayType.Init(), SkillIconByTag_1
            .configSkillIconByTag.Init(), SkillInputById_1.configSkillInputById.Init(),
            SkillLevelBySkillLevelGroupId_1.configSkillLevelBySkillLevelGroupId.Init(),
            SkillLevelBySkillLevelGroupIdAndSkillId_1.configSkillLevelBySkillLevelGroupIdAndSkillId.Init(),
            SkillPriorityButtonAll_1.configSkillPriorityButtonAll.Init(), SkillTreeById_1.configSkillTreeById
        .Init(), SkillTreeByNodeGroup_1.configSkillTreeByNodeGroup.Init(), SkillTreeByNodeGroupAndNodeIndex_1
            .configSkillTreeByNodeGroupAndNodeIndex.Init(), SkillTreeByNodeIndex_1.configSkillTreeByNodeIndex
        .Init(), SkillTypeById_1.configSkillTypeById.Init(), SkillVehicleButtonByTemplateId_1
            .configSkillVehicleButtonByTemplateId.Init(), SkinRewardActivityRewardByActivityId_1
            .configSkinRewardActivityRewardByActivityId.Init(), SkyboxById_1.configSkyboxById.Init(),
            SlashAndTowerCfgById_1.configSlashAndTowerCfgById.Init(), SlashAndTowerCfgBySeason_1
            .configSlashAndTowerCfgBySeason.Init(), SlashAndTowerRewardByBelongToSeason_1
            .configSlashAndTowerRewardByBelongToSeason.Init(), SlashAndTowerSeasonById_1
            .configSlashAndTowerSeasonById.Init(), SlashBuffToItemAll_1.configSlashBuffToItemAll.Init(),
            SlashBuffToItemById_1.configSlashBuffToItemById.Init(), SlashBuffToItemByItemId_1
            .configSlashBuffToItemByItemId.Init(), SlashBuffToItemByItemIdAndSeason_1
            .configSlashBuffToItemByItemIdAndSeason.Init(), SlashBuffToItemByItemIdList_1
            .configSlashBuffToItemByItemIdList.Init(), SlashBuffToItemBySeason_1.configSlashBuffToItemBySeason
            .Init(), SlashTowerShowStageAll_1.configSlashTowerShowStageAll.Init(), SlashTowerStageInfoByInstId_1
            .configSlashTowerStageInfoByInstId.Init(), SlashTowerTagInfoById_1.configSlashTowerTagInfoById.Init(),
            SlideById_1.configSlideById.Init(), SoarById_1.configSoarById.Init(), SoarChallengeAll_1
            .configSoarChallengeAll.Init(), SoarChallengeById_1.configSoarChallengeById.Init(), SortById_1
            .configSortById.Init(), SortRuleByIdAndDataId_1.configSortRuleByIdAndDataId.Init(),
            SoundAreaPlayInfoAll_1.configSoundAreaPlayInfoAll.Init(), SoundAreaPlayInfoById_1
            .configSoundAreaPlayInfoById.Init(), SoundBoxMarkByMarkId_1.configSoundBoxMarkByMarkId.Init(),
            SpeakerById_1.configSpeakerById.Init(), SpeakerLang_1.configSpeakerLang.Init(), SpeakerAfterChangeAll_1
            .configSpeakerAfterChangeAll.Init(), SpeakerAfterChangeById_1.configSpeakerAfterChangeById.Init(),
            SpeakerChangeAll_1.configSpeakerChangeAll.Init(), SpeakerChangeById_1.configSpeakerChangeById.Init(),
            SpecialHateAndSenseById_1.configSpecialHateAndSenseById.Init(), SpecialItemById_1.configSpecialItemById
            .Init(), SpineBackgroundById_1.configSpineBackgroundById.Init(), SplashScreenAll_1.configSplashScreenAll
            .Init(), SplashScreenById_1.configSplashScreenById.Init(), SpringChatById_1.configSpringChatById.Init(),
            SpringFestivalAll_1.configSpringFestivalAll.Init(), SpringFestivalByActivityId_1
            .configSpringFestivalByActivityId.Init(), SpringFestivalAreaByActivityId_1
            .configSpringFestivalAreaByActivityId.Init(), SpringFestivalAreaByAll_1.configSpringFestivalAreaByAll
            .Init(), SpringFestivalAreaByFloor_1.configSpringFestivalAreaByFloor.Init(), SpringFestivalAreaById_1
            .configSpringFestivalAreaById.Init(), SpringFestivalAreaCameraById_1.configSpringFestivalAreaCameraById
            .Init(), SpringFestivalMainTaskAll_1.configSpringFestivalMainTaskAll.Init(),
            SpringFestivalMainTaskById_1.configSpringFestivalMainTaskById.Init(), SpringFestivalMainTaskByQuestId_1
            .configSpringFestivalMainTaskByQuestId.Init(), SpringFestivalRewardByActivityId_1
            .configSpringFestivalRewardByActivityId.Init(), SpringFestivalRewardById_1
            .configSpringFestivalRewardById.Init(), SpringFestivalRewardTabByActivityId_1
            .configSpringFestivalRewardTabByActivityId.Init(), SpringFestivalRewardTabById_1
            .configSpringFestivalRewardTabById.Init(), SpringFestivalScoreRewardByActivityId_1
            .configSpringFestivalScoreRewardByActivityId.Init(), SpringFestivalScoreRewardById_1
            .configSpringFestivalScoreRewardById.Init(), SpringFestivalSkipEntryByActivityId_1
            .configSpringFestivalSkipEntryByActivityId.Init(), SpringFestivalSkipEntryById_1
            .configSpringFestivalSkipEntryById.Init(), SpringFestivalSubTaskAll_1.configSpringFestivalSubTaskAll
            .Init(), SpringFestivalSubTaskById_1.configSpringFestivalSubTaskById.Init(),
            SpringFestivalSubTaskByQuestId_1.configSpringFestivalSubTaskByQuestId.Init(), SpringFestivalUnlockById_1
            .configSpringFestivalUnlockById.Init(), SpringResourceAll_1.configSpringResourceAll.Init(),
            SpringResourceById_1.configSpringResourceById.Init(), SpringResourceByRoleType_1
            .configSpringResourceByRoleType.Init(), SpringRewardAll_1.configSpringRewardAll.Init(), SpringSignAll_1
            .configSpringSignAll.Init(), SpringSignById_1.configSpringSignById.Init(), StateByStateId_1
            .configStateByStateId.Init(), StateMachinePreloadByAll_1.configStateMachinePreloadByAll.Init(),
            StateMachinePreloadByFsmKey_1.configStateMachinePreloadByFsmKey.Init(), StateMachinePreloadById_1
            .configStateMachinePreloadById.Init(), SubtitleTextByRowNameAndDatatableName_1
            .configSubtitleTextByRowNameAndDatatableName.Init(), SubtitleTextLang_1.configSubtitleTextLang.Init(),
            SummonCfgById_1.configSummonCfgById.Init(), SurvivorsActivityConfigByActivityId_1
            .configSurvivorsActivityConfigByActivityId.Init(), SurvivorsActivityConfigById_1
            .configSurvivorsActivityConfigById.Init(), SurvivorsComboById_1.configSurvivorsComboById.Init(),
            SurvivorsDeathrattleById_1.configSurvivorsDeathrattleById.Init(), SurvivorsItemByActivityId_1
            .configSurvivorsItemByActivityId.Init(), SurvivorsItemById_1.configSurvivorsItemById.Init(),
            SurvivorsLevelByActivityId_1.configSurvivorsLevelByActivityId.Init(), SurvivorsLevelById_1
            .configSurvivorsLevelById.Init(), SurvivorsMonsterTypeById_1.configSurvivorsMonsterTypeById.Init(),
            SurvivorsMonsterTypeByTemplateId_1.configSurvivorsMonsterTypeByTemplateId.Init(),
            SurvivorsPropertyById_1.configSurvivorsPropertyById.Init(), SurvivorsQualityById_1
            .configSurvivorsQualityById.Init(), SurvivorsRoleByActivityId_1.configSurvivorsRoleByActivityId.Init(),
            SurvivorsRoleById_1.configSurvivorsRoleById.Init(), SurvivorsRoleEvolveById_1
            .configSurvivorsRoleEvolveById.Init(), SurvivorsRoleLvById_1.configSurvivorsRoleLvById.Init(),
            SurvivorsRoleLvByRoleId_1.configSurvivorsRoleLvByRoleId.Init(), SurvivorsScoreRewardByActivity_1
            .configSurvivorsScoreRewardByActivity.Init(), SurvivorsScoreRewardById_1.configSurvivorsScoreRewardById
            .Init(), SurvivorsTalentEffectById_1.configSurvivorsTalentEffectById.Init(),
            SurvivorsTalentTreeByActivityId_1.configSurvivorsTalentTreeByActivityId.Init(),
            SurvivorsTalentTreeById_1.configSurvivorsTalentTreeById.Init(), SurvivorsTaskByActivityId_1
            .configSurvivorsTaskByActivityId.Init(), SurvivorsTaskById_1.configSurvivorsTaskById.Init(),
            SurvivorsTemplateAll_1.configSurvivorsTemplateAll.Init(), SurvivorsTemplateById_1
            .configSurvivorsTemplateById.Init(), SurvivorsWaveById_1.configSurvivorsWaveById.Init(),
            SurvivorsWaveByLevel_1.configSurvivorsWaveByLevel.Init(), SurvivorsWeaponByActivityId_1
            .configSurvivorsWeaponByActivityId.Init(), SurvivorsWeaponById_1.configSurvivorsWeaponById.Init(),
            SurvivorsWeaponEvolveById_1.configSurvivorsWeaponEvolveById.Init(), SurvivorsWeaponLvById_1
            .configSurvivorsWeaponLvById.Init(), SurvivorsWeaponLvByWeaponId_1.configSurvivorsWeaponLvByWeaponId
            .Init(), SwimById_1.configSwimById.Init(), SwimBuffById_1.configSwimBuffById.Init(),
            SynthesisFormulaByFormulaItemId_1.configSynthesisFormulaByFormulaItemId.Init(),
            SynthesisFormulaByFormulaType_1.configSynthesisFormulaByFormulaType.Init(), SynthesisFormulaById_1
            .configSynthesisFormulaById.Init(), SynthesisFormulaByItemId_1.configSynthesisFormulaByItemId.Init(),
            SynthesisLevelAll_1.configSynthesisLevelAll.Init(), TakeWeedsDifficultyById_1
            .configTakeWeedsDifficultyById.Init(), TalkOptionIconById_1.configTalkOptionIconById.Init(),
            TaskMarkAll_1.configTaskMarkAll.Init(), TaskMarkByMarkId_1.configTaskMarkByMarkId.Init(),
            TeamConfigById_1.configTeamConfigById.Init(), TeamParKOurCfgAll_1.configTeamParKOurCfgAll.Init(),
            TeamParKOurCfgById_1.configTeamParKOurCfgById.Init(), TeamParKOurRewardAll_1.configTeamParKOurRewardAll
            .Init(), TeamParKOurRewardById_1.configTeamParKOurRewardById.Init(), TeleportInterceptByEntityConfigId_1
            .configTeleportInterceptByEntityConfigId.Init(), TeleporterById_1.configTeleporterById.Init(),
            TemplateConfigAll_1.configTemplateConfigAll.Init(), TemplateConfigByBlueprintType_1
            .configTemplateConfigByBlueprintType.Init(), TemplateConfigById_1.configTemplateConfigById.Init(),
            TemplateDataPreloadByAll_1.configTemplateDataPreloadByAll.Init(), TemplateDataPreloadById_1
            .configTemplateDataPreloadById.Init(), TemporaryTeleportMarkByMarkId_1
            .configTemporaryTeleportMarkByMarkId.Init(), TermConfigById_1.configTermConfigById.Init(),
            TermConfigByKey_1.configTermConfigByKey.Init(), TermExplanationViewStyleById_1
            .configTermExplanationViewStyleById.Init(), TetrisByActivityId_1.configTetrisByActivityId.Init(),
            TetrisByActivityIdAndGroupId_1.configTetrisByActivityIdAndGroupId.Init(), TetrisById_1.configTetrisById
            .Init(), TetrisGemById_1.configTetrisGemById.Init(), TetrisMapByMapId_1.configTetrisMapByMapId.Init(),
            TetrisPresetByLevelIdAndRound_1.configTetrisPresetByLevelIdAndRound.Init(), TetrisSettingByKey_1
            .configTetrisSettingByKey.Init(), TetrisShapeAll_1.configTetrisShapeAll.Init(), TetrisShapeById_1
            .configTetrisShapeById.Init(), TetrisShapeConfigById_1.configTetrisShapeConfigById.Init(),
            TetrisShapeConfigByName_1.configTetrisShapeConfigByName.Init(), TetrisStyleConfigAll_1
            .configTetrisStyleConfigAll.Init(), TetrisStyleConfigById_1.configTetrisStyleConfigById.Init(),
            TetrisStyleConfigByName_1.configTetrisStyleConfigByName.Init(), TextById_1.configTextById.Init(),
            TimeOfDayById_1.configTimeOfDayById.Init(), TimePointRewardActivityByActivityId_1
            .configTimePointRewardActivityByActivityId.Init(), TimePointRewardActivityById_1
            .configTimePointRewardActivityById.Init(), TimePointRewardConfigByActivityId_1
            .configTimePointRewardConfigByActivityId.Init(), TimeScheduleById_1.configTimeScheduleById.Init(),
            TotalTopUpRewardAll_1.configTotalTopUpRewardAll.Init(), TotalTopUpRewardById_1
            .configTotalTopUpRewardById.Init(), TotalTopUpRoleViewConfigByItemId_1
            .configTotalTopUpRoleViewConfigByItemId.Init(), TotalTopUpViewConfigByActivityId_1
            .configTotalTopUpViewConfigByActivityId.Init(), ToughCalcRatioById_1.configToughCalcRatioById.Init(),
            TowerBuffById_1.configTowerBuffById.Init(), TowerConfigAll_1.configTowerConfigAll.Init(),
            TowerConfigById_1.configTowerConfigById.Init(), TowerConfigBySeason_1.configTowerConfigBySeason.Init(),
            TowerDefenceInstanceAll_1.configTowerDefenceInstanceAll.Init(), TowerDefenceInstanceById_1
            .configTowerDefenceInstanceById.Init(), TowerDefenceInstanceByInstanceId_1
            .configTowerDefenceInstanceByInstanceId.Init(), TowerDefenceMapMarkAll_1.configTowerDefenceMapMarkAll
            .Init(), TowerDefenceMapMarkByActivityId_1.configTowerDefenceMapMarkByActivityId.Init(),
            TowerDefencePhantomAll_1.configTowerDefencePhantomAll.Init(), TowerDefencePhantomById_1
            .configTowerDefencePhantomById.Init(), TowerDefencePhantomLevelAll_1.configTowerDefencePhantomLevelAll
            .Init(), TowerDefencePhantomLevelByGroupId_1.configTowerDefencePhantomLevelByGroupId.Init(),
            TowerDefencePhantomLevelById_1.configTowerDefencePhantomLevelById.Init(), TowerDefenceRewardAll_1
            .configTowerDefenceRewardAll.Init(), TowerDefenceRewardById_1.configTowerDefenceRewardById.Init(),
            TowerDefenseConfigById_1.configTowerDefenseConfigById.Init(), TowerDefenseSettleById_1
            .configTowerDefenseSettleById.Init(), TowerDifficultyByDifficulty_1.configTowerDifficultyByDifficulty
            .Init(), TowerGuideById_1.configTowerGuideById.Init(), TowerQuickPassById_1.configTowerQuickPassById
            .Init(), TowerQuickPassByNum_1.configTowerQuickPassByNum.Init(), TowerSeasonById_1.configTowerSeasonById
            .Init(), TowerSeasonRewardByDifficulty_1.configTowerSeasonRewardByDifficulty.Init(), TowerTargetById_1
            .configTowerTargetById.Init(), TrackMoonActivityById_1.configTrackMoonActivityById.Init(),
            TrackMoonActivityRewardAll_1.configTrackMoonActivityRewardAll.Init(), TrackMoonActivityRewardById_1
            .configTrackMoonActivityRewardById.Init(), TrackMoonEntrustById_1.configTrackMoonEntrustById.Init(),
            TrackMoonHandbookRewardAll_1.configTrackMoonHandbookRewardAll.Init(), TrackMoonHandbookRewardById_1
            .configTrackMoonHandbookRewardById.Init(), TrackMoonMemoryAll_1.configTrackMoonMemoryAll.Init(),
            TrackMoonMemoryByClassify_1.configTrackMoonMemoryByClassify.Init(), TrackMoonMemoryById_1
            .configTrackMoonMemoryById.Init(), TrackMoonPhaseActivityById_1.configTrackMoonPhaseActivityById.Init(),
            TrackMoonTargetById_1.configTrackMoonTargetById.Init(), TrackMoonTargetTypeAll_1
            .configTrackMoonTargetTypeAll.Init(), TrailPhantomPropById_1.configTrailPhantomPropById.Init(),
            TrainRoleDialogByRoleIdAndTrainType_1.configTrainRoleDialogByRoleIdAndTrainType.Init();
        TransitionPopupById_1.configTransitionPopupById.Init(), TrapDefenseActivityByActivityId_1
            .configTrapDefenseActivityByActivityId.Init(), TrapDefenseActivityByInstId_1
            .configTrapDefenseActivityByInstId.Init(), TrapDefenseAttributeShowById_1
            .configTrapDefenseAttributeShowById.Init(), TrapDefenseAuxiliaryById_1.configTrapDefenseAuxiliaryById
            .Init(), TrapDefenseAuxiliaryTypeAll_1.configTrapDefenseAuxiliaryTypeAll.Init(),
            TrapDefenseAuxiliaryTypeById_1.configTrapDefenseAuxiliaryTypeById.Init(),
            TrapDefenseBaseConfigByActivityId_1.configTrapDefenseBaseConfigByActivityId.Init(),
            TrapDefenseBatchConfigById_1.configTrapDefenseBatchConfigById.Init(), TrapDefenseBdAll_1
            .configTrapDefenseBdAll.Init(), TrapDefenseBdById_1.configTrapDefenseBdById.Init(),
            TrapDefenseBdBuffByGroup_1.configTrapDefenseBdBuffByGroup.Init(), TrapDefenseBdBuffById_1
            .configTrapDefenseBdBuffById.Init(), TrapDefenseBdBuffByLevelAndGroup_1
            .configTrapDefenseBdBuffByLevelAndGroup.Init(), TrapDefenseBdGroupAll_1.configTrapDefenseBdGroupAll
            .Init(), TrapDefenseBdGroupByBd_1.configTrapDefenseBdGroupByBd.Init(), TrapDefenseBdGroupById_1
            .configTrapDefenseBdGroupById.Init(), TrapDefenseBuildingById_1.configTrapDefenseBuildingById.Init(),
            TrapDefenseBuildingTabTypeById_1.configTrapDefenseBuildingTabTypeById.Init(),
            TrapDefenseBuildingTypeAll_1.configTrapDefenseBuildingTypeAll.Init(), TrapDefenseBuildingTypeById_1
            .configTrapDefenseBuildingTypeById.Init(), TrapDefenseCsvConfigById_1.configTrapDefenseCsvConfigById
            .Init(), TrapDefenseDeathrattleById_1.configTrapDefenseDeathrattleById.Init(), TrapDefenseGainingById_1
            .configTrapDefenseGainingById.Init(), TrapDefenseItemAll_1.configTrapDefenseItemAll.Init(),
            TrapDefenseItemByExploreToolId_1.configTrapDefenseItemByExploreToolId.Init(), TrapDefenseItemById_1
            .configTrapDefenseItemById.Init(), TrapDefenseMapAll_1.configTrapDefenseMapAll.Init(),
            TrapDefenseMapByMapId_1.configTrapDefenseMapByMapId.Init(), TrapDefenseMonsterAll_1
            .configTrapDefenseMonsterAll.Init(), TrapDefenseMonsterById_1.configTrapDefenseMonsterById.Init(),
            TrapDefenseMonsterBodyAll_1.configTrapDefenseMonsterBodyAll.Init(), TrapDefenseMonsterBodyById_1
            .configTrapDefenseMonsterBodyById.Init(), TrapDefenseMonsterGroupConfigById_1
            .configTrapDefenseMonsterGroupConfigById.Init(), TrapDefenseMonsterRiskAll_1
            .configTrapDefenseMonsterRiskAll.Init(), TrapDefenseMonsterRiskById_1.configTrapDefenseMonsterRiskById
            .Init(), TrapDefenseMonsterTagAll_1.configTrapDefenseMonsterTagAll.Init(), TrapDefenseMonsterTagById_1
            .configTrapDefenseMonsterTagById.Init(), TrapDefenseMonsterTypeById_1.configTrapDefenseMonsterTypeById
            .Init(), TrapDefenseRewardByActivityId_1.configTrapDefenseRewardByActivityId.Init(),
            TrapDefenseRewardById_1.configTrapDefenseRewardById.Init(), TrapDefenseRewardByType_1
            .configTrapDefenseRewardByType.Init(), TrapDefenseSpecialCellById_1.configTrapDefenseSpecialCellById
            .Init(), TrapDefenseSpecialCellTypeById_1.configTrapDefenseSpecialCellTypeById.Init(),
            TrapDefenseSpecialRewardByActivityId_1.configTrapDefenseSpecialRewardByActivityId.Init(),
            TrapDefenseSpecialRewardById_1.configTrapDefenseSpecialRewardById.Init(), TrapDefenseTechByActivityId_1
            .configTrapDefenseTechByActivityId.Init(), TrapDefenseTechById_1.configTrapDefenseTechById.Init(),
            TrapDefenseWaveByLevelAndWave_1.configTrapDefenseWaveByLevelAndWave.Init(),
            TrapDefenseWaveByTrapDefenseLevelId_1.configTrapDefenseWaveByTrapDefenseLevelId.Init(),
            TravelPhantomQuestByActivityId_1.configTravelPhantomQuestByActivityId.Init(), TravelPhantomQuestById_1
            .configTravelPhantomQuestById.Init(), TravelPhantomQuestByMapMarkId_1
            .configTravelPhantomQuestByMapMarkId.Init(), TravelTaskByActivityId_1.configTravelTaskByActivityId
            .Init(), TravelTaskByTaskId_1.configTravelTaskByTaskId.Init(), TravelTaskAreaByActivityId_1
            .configTravelTaskAreaByActivityId.Init(), TravelTaskAreaById_1.configTravelTaskAreaById.Init(),
            TreasureBoxDetectorMarkByMarkId_1.configTreasureBoxDetectorMarkByMarkId.Init(),
            TreasureBoxMarkByMarkId_1.configTreasureBoxMarkByMarkId.Init(), TrialMotorById_1.configTrialMotorById
            .Init(), TrialPhantomPropItemById_1.configTrialPhantomPropItemById.Init(), TrialRoleInfoAll_1
            .configTrialRoleInfoAll.Init(), TrialRoleInfoByGroupId_1.configTrialRoleInfoByGroupId.Init(),
            TrialRoleInfoById_1.configTrialRoleInfoById.Init(), TrialRoleInfoByType_1.configTrialRoleInfoByType
            .Init(), TrialWeaponInfoById_1.configTrialWeaponInfoById.Init(), TuningNodeByAll_1.configTuningNodeByAll
            .Init(), TuningNodeById_1.configTuningNodeById.Init(), TurntableActivityByActivityId_1
            .configTurntableActivityByActivityId.Init(), TurntableAwardsByActivityId_1
            .configTurntableAwardsByActivityId.Init(), TurntableAwardsById_1.configTurntableAwardsById.Init(),
            TurntableInfoById_1.configTurntableInfoById.Init(), TurntableTaskByTaskId_1.configTurntableTaskByTaskId
            .Init(), TypeInfoById_1.configTypeInfoById.Init(), UiCameraMappingAll_1.configUiCameraMappingAll.Init(),
            UiCameraMappingById_1.configUiCameraMappingById.Init(), UiCameraMappingByViewName_1
            .configUiCameraMappingByViewName.Init(), UiDynamicTabByChildViewName_1.configUiDynamicTabByChildViewName
            .Init(), UiDynamicTabById_1.configUiDynamicTabById.Init(), UiDynamicTabByParentViewName_1
            .configUiDynamicTabByParentViewName.Init(), UiFloatConfigByViewName_1.configUiFloatConfigByViewName
            .Init(), UiFloatConfigByViewNameIfNull_1.configUiFloatConfigByViewNameIfNull.Init(),
            UiNormalConfigByViewName_1.configUiNormalConfigByViewName.Init(), UiNormalConfigByViewNameIfNull_1
            .configUiNormalConfigByViewNameIfNull.Init(), UiPlayItemById_1.configUiPlayItemById.Init(),
            UiResourceById_1.configUiResourceById.Init(), UiShowByViewName_1.configUiShowByViewName.Init(),
            UiWeaponVisibleConfigById_1.configUiWeaponVisibleConfigById.Init(), UniversalActivityById_1
            .configUniversalActivityById.Init(), VehicleRidingRolesById_1.configVehicleRidingRolesById.Init(),
            VehicleTeamById_1.configVehicleTeamById.Init(), VideoCaptionByCgName_1.configVideoCaptionByCgName
        .Init(), VideoDataByBelongBranch_1.configVideoDataByBelongBranch.Init(), VideoDataByCgNameAndGirlOrBoy_1
            .configVideoDataByCgNameAndGirlOrBoy.Init(), VideoQteByCgName_1.configVideoQteByCgName.Init(),
            VideoSoundByCgNameAndGirlOrBoy_1.configVideoSoundByCgNameAndGirlOrBoy.Init(), WeaponBreachByBreachId_1
            .configWeaponBreachByBreachId.Init(), WeaponBreachByBreachIdAndLevel_1
            .configWeaponBreachByBreachIdAndLevel.Init(), WeaponConfByIsShow_1.configWeaponConfByIsShow.Init(),
            WeaponConfByItemId_1.configWeaponConfByItemId.Init(), WeaponExpItemAll_1.configWeaponExpItemAll.Init(),
            WeaponExpItemById_1.configWeaponExpItemById.Init(), WeaponHandBookAll_1.configWeaponHandBookAll.Init(),
            WeaponHandBookById_1.configWeaponHandBookById.Init(), WeaponHideConfigById_1.configWeaponHideConfigById
            .Init(), WeaponHideConfigByIdWithZero_1.configWeaponHideConfigByIdWithZero.Init(),
            WeaponLevelByLevelId_1.configWeaponLevelByLevelId.Init(), WeaponLevelByLevelIdAndLevel_1
            .configWeaponLevelByLevelIdAndLevel.Init(), WeaponModelTransformById_1.configWeaponModelTransformById
            .Init(), WeaponPropertyGrowthByCurveIdLevelAndBreachLevel_1
            .configWeaponPropertyGrowthByCurveIdLevelAndBreachLevel.Init(), WeaponQualityInfoById_1
            .configWeaponQualityInfoById.Init(), WeaponResonByResonIdAndLevel_1.configWeaponResonByResonIdAndLevel
            .Init(), WeaponSceneInteractById_1.configWeaponSceneInteractById.Init(), WeaponSkinById_1
            .configWeaponSkinById.Init(), WeaponSkinByIsShow_1.configWeaponSkinByIsShow.Init(), WeaponSkinByType_1
            .configWeaponSkinByType.Init(), WeaponVisibleConfigById_1.configWeaponVisibleConfigById.Init(),
            WeaponVisibleConfigByIdWithZero_1.configWeaponVisibleConfigByIdWithZero.Init(), WeatherById_1
            .configWeatherById.Init(), WeatherSwitchAll_1.configWeatherSwitchAll.Init(), WeatherSwitchById_1
            .configWeatherSwitchById.Init(), WeekCardAll_1.configWeekCardAll.Init(), WeekCardById_1
            .configWeekCardById.Init(), WeekCardByPayGiftId_1.configWeekCardByPayGiftId.Init(),
            WeeklyFrameAwardAll_1.configWeeklyFrameAwardAll.Init(), WeeklyFrameAwardById_1
            .configWeeklyFrameAwardById.Init(), WeeklyFrameHelpAll_1.configWeeklyFrameHelpAll.Init(),
            WeeklyFrameHelpById_1.configWeeklyFrameHelpById.Init(), WorldLevelById_1.configWorldLevelById.Init(),
            WorldNewJourneyAll_1.configWorldNewJourneyAll.Init(), WorldNewJourneyById_1.configWorldNewJourneyById
            .Init(), WorldProgressCurveAll_1.configWorldProgressCurveAll.Init(), WorldProgressCurveById_1
            .configWorldProgressCurveById.Init(), WriteLetterById_1.configWriteLetterById.Init(),
            WuWaGoLevelCsvByKey_1.configWuWaGoLevelCsvByKey.Init(), WuWuLogisticsDescByGroupId_1
            .configWuWuLogisticsDescByGroupId.Init(), WuWuLogisticsDescById_1.configWuWuLogisticsDescById.Init(),
            WuWuTaskPackageAll_1.configWuWuTaskPackageAll.Init(), WuWuTaskPackageById_1.configWuWuTaskPackageById
            .Init(), WuWuWeekTaskById_1.configWuWuWeekTaskById.Init(), WuWuWeekTaskByWrapId_1
            .configWuWuWeekTaskByWrapId.Init()
    }
}
exports.ConfigStatement = ConfigStatement;
//# sourceMappingURL=ConfigStatement.js.map
