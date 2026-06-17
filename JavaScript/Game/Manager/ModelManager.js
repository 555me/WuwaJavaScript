"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ModelManager = void 0;
const ModelManagerBase_1 = require("../../Core/Framework/ModelManagerBase");
class ModelManager extends ModelManagerBase_1.ModelManagerBase {}(exports.ModelManager = ModelManager)
    .CharacterModel = void 0, ModelManager.CreatureModel = void 0, ModelManager.AoiModel = void 0, ModelManager
    .PreloadModel = void 0, ModelManager.PreloadModelNew = void 0, ModelManager.WorldModel = void 0, ModelManager
    .AttachToActorModel = void 0, ModelManager.SubLevelLoadingModel = void 0, ModelManager.WorldDebugModel = void 0,
    ModelManager.BlackboardModel = void 0, ModelManager.GameModeModel = void 0, ModelManager.AreaModel = void 0,
    ModelManager.MailModel = void 0, ModelManager.MailBindModel = void 0, ModelManager.LoginModel = void 0, ModelManager
    .LogReportModel = void 0, ModelManager.ItemModel = void 0, ModelManager.SpecialItemModel = void 0, ModelManager
    .GuideModel = void 0, ModelManager.PlayerInfoModel = void 0, ModelManager.CipherModel = void 0, ModelManager
    .EditBattleTeamModel = void 0, ModelManager.MapModel = void 0, ModelManager.SkillCdModel = void 0, ModelManager
    .BattleInputModel = void 0, ModelManager.BattleUiModel = void 0, ModelManager.BattleScoreModel = void 0,
    ModelManager.BattleLinkModel = void 0, ModelManager.MoraleBattleModel = void 0, ModelManager.InventoryModel =
    void 0, ModelManager.ReConnectModel = void 0, ModelManager.ClientTagModel = void 0, ModelManager.CooperationModel =
    void 0, ModelManager.SceneTeamModel = void 0, ModelManager.ChannelModel = void 0, ModelManager.EditFormationModel =
    void 0, ModelManager.MingSuModel = void 0, ModelManager.ShopModel = void 0, ModelManager.WeaponModel = void 0,
    ModelManager.InstanceDungeonModel = void 0, ModelManager.InstanceDungeonEntranceModel = void 0, ModelManager
    .RoleModel = void 0, ModelManager.QuestNewModel = void 0, ModelManager.RecallQuestModel = void 0, ModelManager
    .QuestResourceModel = void 0, ModelManager.ResourceManagerModel = void 0, ModelManager.ItemHintModel = void 0,
    ModelManager.WorldMapModel = void 0, ModelManager.LoadingModel = void 0, ModelManager.AttributeModel = void 0,
    ModelManager.RewardModel = void 0, ModelManager.FunctionModel = void 0, ModelManager.LevelFuncFlagModel = void 0,
    ModelManager.ExploreSkillFlagModel = void 0, ModelManager.LevelGeneralModel = void 0, ModelManager.PlatformModel =
    void 0, ModelManager.InputModel = void 0, ModelManager.CameraModel = void 0, ModelManager.BulletModel = void 0,
    ModelManager.BuffModel = void 0, ModelManager.PowerModel = void 0, ModelManager.LevelUpModel = void 0, ModelManager
    .InputDistributeModel = void 0, ModelManager.DeadReviveModel = void 0, ModelManager.TimeOfDayModel = void 0,
    ModelManager.WorldLevelModel = void 0, ModelManager.CalabashModel = void 0, ModelManager.AiModel = void 0,
    ModelManager.PlotModel = void 0, ModelManager.JoinTeamModel = void 0, ModelManager.WuYinAreaModel = void 0,
    ModelManager.ControlScreenModel = void 0, ModelManager.AiWeaponModel = void 0, ModelManager.BuffItemModel = void 0,
    ModelManager.MarqueeModel = void 0, ModelManager.ShootTargetModel = void 0, ModelManager.SequenceModel = void 0,
    ModelManager.SplineConstrainedDragModel = void 0, ModelManager.RedDotModel = void 0, ModelManager
    .TriggerVolumeModel = void 0, ModelManager.SceneInteractionModel = void 0, ModelManager.MenuModel = void 0,
    ModelManager.GenericPromptModel = void 0, ModelManager.InteractionModel = void 0, ModelManager.LevelGamePlayModel =
    void 0, ModelManager.TrackModel = void 0, ModelManager.FormationAttributeModel = void 0, ModelManager
    .FormationDataModel = void 0, ModelManager.CombatMessageModel = void 0, ModelManager.RenderModuleModel = void 0,
    ModelManager.FriendModel = void 0, ModelManager.UiNavigationModel = void 0, ModelManager.ChatModel = void 0,
    ModelManager.ParkourModel = void 0, ModelManager.GeneralLogicTreeModel = void 0, ModelManager.LevelPlayModel =
    void 0, ModelManager.PayItemModel = void 0, ModelManager.PhantomBattleModel = void 0, ModelManager.OnlineModel =
    void 0, ModelManager.NpcConfigModel = void 0, ModelManager.PerformModel = void 0, ModelManager.PayShopModel =
    void 0, ModelManager.GachaModel = void 0, ModelManager.GachaAccumulateModel = void 0, ModelManager
    .ItemExchangeModel = void 0, ModelManager.SkillButtonUiModel = void 0, ModelManager.TutorialModel = void 0,
    ModelManager.AdventureGuideModel = void 0, ModelManager.WeatherModel = void 0, ModelManager.InfoDisplayModel =
    void 0, ModelManager.AudioModel = void 0, ModelManager.DailyTaskModel = void 0, ModelManager.InfluenceModel =
    void 0, ModelManager.MonthCardModel = void 0, ModelManager.WeekCardModel = void 0, ModelManager.RangeItemModel =
    void 0, ModelManager.CookModel = void 0, ModelManager.ManipulaterModel = void 0, ModelManager
    .ManipulateInteractModel = void 0, ModelManager.ExploreModel = void 0, ModelManager.SceneItemBuffModel = void 0,
    ModelManager.InfluenceReputationModel = void 0, ModelManager.MainRoleModel = void 0, ModelManager
    .RoleFavorConditionModel = void 0, ModelManager.ExploreResultModel = void 0, ModelManager.TowerDetailModel = void 0,
    ModelManager.BattlePassModel = void 0, ModelManager.ComposeModel = void 0, ModelManager.ForgingModel = void 0,
    ModelManager.ScoreModel = void 0, ModelManager.MotionModel = void 0, ModelManager.AdviceModel = void 0, ModelManager
    .FightPhotoModel = void 0, ModelManager.PhotographModel = void 0, ModelManager.HandBookModel = void 0, ModelManager
    .AntiCheatModel = void 0, ModelManager.TraceElementModel = void 0, ModelManager.BattleUiSetModel = void 0,
    ModelManager.AchievementModel = void 0, ModelManager.SundialControlModel = void 0, ModelManager.SignalDeviceModel =
    void 0, ModelManager.TimeTrackControlModel = void 0, ModelManager.TurntableControlModel = void 0, ModelManager
    .NewFlagModel = void 0, ModelManager.WaitEntityTaskModel = void 0, ModelManager.GameSplineModel = void 0,
    ModelManager.ComboTeachingModel = void 0, ModelManager.PersonalModel = void 0, ModelManager.ActivityModel = void 0,
    ModelManager.ActivityRunModel = void 0, ModelManager.TeleportModel = void 0, ModelManager.StaticSceneModel = void 0,
    ModelManager.RogueBattleModel = void 0, ModelManager.RoguelikeModel = void 0, ModelManager.ItemRewardModel = void 0,
    ModelManager.SeamlessTravelModel = void 0, ModelManager.LoginServerModel = void 0, ModelManager.FilterModel =
    void 0, ModelManager.SortModel = void 0, ModelManager.ExchangeRewardModel = void 0, ModelManager
    .InstanceDungeonGuideModel = void 0, ModelManager.DailyActivityModel = void 0, ModelManager.WeeklyChallengeModel =
    void 0, ModelManager.LevelLoadingModel = void 0, ModelManager.MediumItemGridModel = void 0, ModelManager
    .SmallItemGridModel = void 0, ModelManager.RouletteModel = void 0, ModelManager.MapExploreToolModel = void 0,
    ModelManager.SundryModel = void 0, ModelManager.AutoRunModel = void 0, ModelManager.KuroDemoInteractModel = void 0,
    ModelManager.GamePingModel = void 0, ModelManager.ItemTipsModel = void 0, ModelManager.SkipInterfaceModel = void 0,
    ModelManager.PanelQteModel = void 0, ModelManager.CommonQteModel = void 0, ModelManager.BattleQteModel = void 0,
    ModelManager.QtaModel = void 0, ModelManager.TowerModel = void 0, ModelManager.LordGymModel = void 0, ModelManager
    .ExploreProgressModel = void 0, ModelManager.ExploreLevelModel = void 0, ModelManager.SignalDecodeModel = void 0,
    ModelManager.TrainingDegreeModel = void 0, ModelManager.ItemDeliverModel = void 0, ModelManager.KuroSdkModel =
    void 0, ModelManager.VisionCaptureModel = void 0, ModelManager.RoleSelectModel = void 0, ModelManager
    .GuessJokerGamePlayModel = void 0, ModelManager.AiStateMachineModel = void 0, ModelManager.RechargeModel = void 0,
    ModelManager.PayGiftModel = void 0, ModelManager.FragmentMemoryModel = void 0, ModelManager.PortalModel = void 0,
    ModelManager.BossRushModel = void 0, ModelManager.TowerDefenseModel = void 0, ModelManager.MoonChasingModel =
    void 0, ModelManager.MoonChasingBusinessModel = void 0, ModelManager.MoonChasingBuildingModel = void 0, ModelManager
    .MoonChasingTaskModel = void 0, ModelManager.MoonChasingRewardModel = void 0, ModelManager.MowingRiskModel = void 0,
    ModelManager.VersionPreheatModel = void 0, ModelManager.Spring25Model = void 0, ModelManager.SolarSpeedModel =
    void 0, ModelManager.InviteNewbieModel = void 0, ModelManager.AlertMarkModel = void 0, ModelManager
    .ActivityRegressModel = void 0, ModelManager.ActivityRecommendModel = void 0, ModelManager.AvoidanceModel = void 0,
    ModelManager.ActivityScratchTicketModel = void 0, ModelManager.RacingBetsModel = void 0, ModelManager
    .ConnectGamePlayModel = void 0, ModelManager.DigitalScreenModel = void 0, ModelManager.ScreenEffectModel = void 0,
    ModelManager.PhonographModel = void 0, ModelManager.GameAudioModel = void 0, ModelManager.WeaponSkinModel = void 0,
    ModelManager.FlySkinModel = void 0, ModelManager.RecommendQualityModel = void 0, ModelManager.MowingTowerModel =
    void 0, ModelManager.VehicleModel = void 0, ModelManager.MonsterGroupPatrolModel = void 0, ModelManager
    .MonsterGroupEcologyModel = void 0, ModelManager.AlertAreaModel = void 0, ModelManager.BigStuffedDollModel = void 0,
    ModelManager.FishingQteModel = void 0, ModelManager.DamageModel = void 0, ModelManager.RoleSkinModel = void 0,
    ModelManager.LevelPlayReportModel = void 0, ModelManager.LifePointModel = void 0, ModelManager.FishingModel =
    void 0, ModelManager.DockyardModel = void 0, ModelManager.ActivityDirectTrainModel = void 0, ModelManager
    .DirectTrainModel = void 0, ModelManager.NewbieMainModel = void 0, ModelManager.ShipTogetherModel = void 0,
    ModelManager.WeeklyRogueModel = void 0, ModelManager.TreasureHuntModel = void 0, ModelManager.FishingQuestModel =
    void 0, ModelManager.VisionRecommendModel = void 0, ModelManager.ShipTowerModel = void 0, ModelManager.MoraleModel =
    void 0, ModelManager.TrapDefenseModel = void 0, ModelManager.MapRogueModel = void 0, ModelManager
    .VisionEquipGroupModel = void 0, ModelManager.SoundAreaPlayTipsModel = void 0, ModelManager.SubLevelModel = void 0,
    ModelManager.GravityFlipModel = void 0, ModelManager.BabelTowerModel = void 0, ModelManager.NetworkDetectionModel =
    void 0, ModelManager.PreDownloadModel = void 0, ModelManager.GongduolaSummonModel = void 0, ModelManager
    .ChessModel = void 0, ModelManager.DangoAbyssModel = void 0, ModelManager.FloroRanchModel = void 0, ModelManager
    .FloroRanchGamePlayModel = void 0, ModelManager.AvignonModel = void 0, ModelManager.ActivityPermanentRogueModel =
    void 0, ModelManager.CiacconaGalModel = void 0, ModelManager.SceneBattleInteractModel = void 0, ModelManager
    .InstanceGameplayModeModel = void 0, ModelManager.DangoGlobalModel = void 0, ModelManager.BirthdayModel = void 0,
    ModelManager.ResDownLoadModel = void 0, ModelManager.PhantomArenaBattleModel = void 0, ModelManager
    .PhantomArenaModel = void 0, ModelManager.LifePointDrawModel = void 0, ModelManager.LineCrossModel = void 0,
    ModelManager.ShowerModel = void 0, ModelManager.TuningStandModel = void 0, ModelManager.LevelPrefabConfigModel =
    void 0, ModelManager.QuestReviewModel = void 0, ModelManager.MechanismTimelineModel = void 0, ModelManager
    .BuildingGridModel = void 0, ModelManager.TowerDefenseEventModel = void 0, ModelManager.LevelRangeDebugDrawModel =
    void 0, ModelManager.HoldingHandsModel = void 0, ModelManager.ExpressionModel = void 0, ModelManager
    .ItemInspectModel = void 0, ModelManager.HomeBtnModel = void 0, ModelManager.GreatSwordChallengeModel = void 0,
    ModelManager.HonamiStoryModel = void 0, ModelManager.LevelFlowModel = void 0, ModelManager.ActivityFunPlayModel =
    void 0, ModelManager.SeekTraceModel = void 0, ModelManager.VideoBpModel = void 0, ModelManager.SurvivorsRogueModel =
    void 0, ModelManager.KurotatoModel = void 0, ModelManager.QuestTreeModel = void 0, ModelManager
    .ActivityPreWarmModel = void 0, ModelManager.RoleDevModel = void 0, ModelManager.CalabashSkinModel = void 0,
    ModelManager.SpecialTransitionModel = void 0, ModelManager.InfrastructureModel = void 0, ModelManager
    .VillageInfrModel = void 0, ModelManager.RandomPlotModel = void 0, ModelManager.AdvanceNoticeModel = void 0,
    ModelManager.ComposePopupModel = void 0, ModelManager.SubPackageDownLoadModel = void 0, ModelManager
    .PilotThrowModel = void 0, ModelManager.SunSpiritModel = void 0, ModelManager.VehicleStreamModel = void 0,
    ModelManager.DeadEyeModeModel = void 0, ModelManager.AutoPilotModel = void 0, ModelManager.PanoramicModel = void 0,
    ModelManager.PhoneMsgModel = void 0, ModelManager.MovieModeModel = void 0, ModelManager.MotorcycleDevelopModel =
    void 0, ModelManager.MotorcycleDiyModel = void 0, ModelManager.MotorcycleMusicPlayerModel = void 0, ModelManager
    .RegionalTerminalModel = void 0, ModelManager.FurnitureModel = void 0, ModelManager.WheelTowerModel = void 0,
    ModelManager.MotorParkourMapModel = void 0, ModelManager.PhantomInteractModel = void 0, ModelManager
    .TrialRoleModel = void 0, ModelManager.EffectSaveModel = void 0, ModelManager.ResetPlayerModel = void 0,
    ModelManager.FindSunSpiritModel = void 0, ModelManager.DrinksModel = void 0, ModelManager.ServerStorageModel =
    void 0, ModelManager.CommonH5Model = void 0, ModelManager.SpringManorModel = void 0, ModelManager
    .FlagChallengeModel = void 0, ModelManager.FlagChallengeBattleModel = void 0, ModelManager.FeedbackRewardModel =
    void 0, ModelManager.DropCatchModel = void 0, ModelManager.SlidingBlocksModel = void 0, ModelManager
    .RhythmGameModel = void 0, ModelManager.RoleOrnamentModel = void 0, ModelManager.RhythmShipModel = void 0,
    ModelManager.PinballModel = void 0, ModelManager.BossPilingModel = void 0, ModelManager.ProjectorModel = void 0,
    ModelManager.RoleLangCustomModel = void 0, ModelManager.RoleDevelopModel = void 0, ModelManager.QuickHackModel =
    void 0, ModelManager.MoonTogetherModel = void 0, ModelManager.MultiMotorModel = void 0, ModelManager
    .CapabilityModel = void 0, ModelManager.WuWaGoModel = void 0, ModelManager.QuestMultiLineModel = void 0,
    ModelManager.SheriffModel = void 0, ModelManager.DollGrabModel = void 0;
//# sourceMappingURL=ModelManager.js.map
