"use strict";
var ELocalStorageGlobalKey, ELocalStoragePlayerKey, ELocalStorageDeviceKey;
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.ELocalStorageDeviceKey = exports.ELocalStoragePlayerKey = exports.ELocalStorageGlobalKey = void 0,
    function (e) {
        e[e.GameQualitySetting = 0] = "GameQualitySetting", e[e.LoginFailCount = 1] = "LoginFailCount", e[e
                .NextLoginTime = 2] = "NextLoginTime", e[e.ResetLoginFailCountTime = 3] = "ResetLoginFailCountTime", e[e
                .SingleMapId = 4] = "SingleMapId", e[e.MultiMapId = 5] = "MultiMapId", e[e.LoginSex = 6] = "LoginSex",
            e[e.SelectBoxActive = 7] = "SelectBoxActive", e[e.SkipPlot = 8] = "SkipPlot", e[e.FirstOpenShop = 9] =
            "FirstOpenShop", e[e.LoginDebugServerIp = 10] = "LoginDebugServerIp", e[e.PlayMenuInfo = 11] =
            "PlayMenuInfo", e[e.MenuData = 12] = "MenuData", e[e.Account = 13] = "Account", e[e.GmHistory = 14] =
            "GmHistory", e[e.LocalGameTimeData = 15] = "LocalGameTimeData", e[e.PackageAudio = 16] = "PackageAudio", e[e
                .RecentlyAccountList = 17] = "RecentlyAccountList", e[e.RecentlyLoginUID = 18] = "RecentlyLoginUID", e[e
                .SubDownLoadClearLastWorldDoneUid = 19] = "SubDownLoadClearLastWorldDoneUid", e[e.LastTimeUploadStamp =
                20] = "LastTimeUploadStamp", e[e.SdkLastTimeLoginData = 21] = "SdkLastTimeLoginData", e[e.SdkLevelData =
                22] = "SdkLevelData", e[e.RequestPhotoPermissionMinTime = 23] = "RequestPhotoPermissionMinTime", e[e
                .PhotoAndShareShowPlayerName = 24] = "PhotoAndShareShowPlayerName", e[e.CombineAction = 25] =
            "CombineAction", e[e.GameQualityLevel = 26] = "GameQualityLevel", e[e.CustomFrameRate = 27] =
            "CustomFrameRate", e[e.ShadowQuality = 28] = "ShadowQuality", e[e.NiagaraQuality = 29] = "NiagaraQuality",
            e[e.ImageDetail = 30] = "ImageDetail", e[e.Brightness = 31] = "Brightness", e[e.AntiAliasing = 32] =
            "AntiAliasing", e[e.SceneAo = 33] = "SceneAo", e[e.VolumeFog = 34] = "VolumeFog", e[e.VolumeLight = 35] =
            "VolumeLight", e[e.MotionBlur = 36] = "MotionBlur", e[e.StreamLevel = 37] = "StreamLevel", e[e.PcVsync =
            38] = "PcVsync", e[e.MobileResolution = 39] = "MobileResolution", e[e.SuperResolution = 40] =
            "SuperResolution", e[e.PcResolutionWidth = 41] = "PcResolutionWidth", e[e.PcResolutionHeight = 42] =
            "PcResolutionHeight", e[e.PcWindowMode = 43] = "PcWindowMode", e[e.NvidiaSuperSamplingEnable = 44] =
            "NvidiaSuperSamplingEnable", e[e.NvidiaSuperSamplingFrameGenerate = 45] =
            "NvidiaSuperSamplingFrameGenerate", e[e.NvidiaSuperSamplingMode = 46] = "NvidiaSuperSamplingMode", e[e
                .NvidiaSuperSamplingQuality = 47] = "NvidiaSuperSamplingQuality", e[e.NvidiaSuperSamplingSharpness =
            48] = "NvidiaSuperSamplingSharpness", e[e.NvidiaReflex = 49] = "NvidiaReflex", e[e.Hdr = 50] = "Hdr", e[e
                .FsrEnable = 51] = "FsrEnable", e[e.HorizontalViewSensitivity = 52] = "HorizontalViewSensitivity", e[e
                .VerticalViewSensitivity = 53] = "VerticalViewSensitivity", e[e.AimHorizontalViewSensitivity = 54] =
            "AimHorizontalViewSensitivity", e[e.AimVerticalViewSensitivity = 55] = "AimVerticalViewSensitivity", e[e
                .CameraShakeStrength = 56] = "CameraShakeStrength", e[e.MobileHorizontalViewSensitivity = 57] =
            "MobileHorizontalViewSensitivity", e[e.MobileVerticalViewSensitivity = 58] =
            "MobileVerticalViewSensitivity", e[e.MobileAimHorizontalViewSensitivity = 59] =
            "MobileAimHorizontalViewSensitivity", e[e.MobileAimVerticalViewSensitivity = 60] =
            "MobileAimVerticalViewSensitivity", e[e.MobileCameraShakeStrength = 61] = "MobileCameraShakeStrength", e[e
                .CommonSpringArmLength = 62] = "CommonSpringArmLength", e[e.FightSpringArmLength = 63] =
            "FightSpringArmLength", e[e.IsResetFocusEnable = 64] = "IsResetFocusEnable", e[e.IsSidestepCameraEnable =
                65] = "IsSidestepCameraEnable", e[e.IsSoftLockCameraEnable = 66] = "IsSoftLockCameraEnable", e[e
                .JoystickShakeStrength = 67] = "JoystickShakeStrength", e[e.JoystickShakeType = 68] =
            "JoystickShakeType", e[e.WalkOrRunRate = 69] = "WalkOrRunRate", e[e.JoystickMode = 70] = "JoystickMode", e[e
                .IsAutoSwitchSkillButtonMode = 71] = "IsAutoSwitchSkillButtonMode", e[e.AimAssistEnable = 72] =
            "AimAssistEnable", e[e.XessEnable = 73] = "XessEnable", e[e.XessQuality = 74] = "XessQuality", e[e
                .Xess2Enable = 75] = "Xess2Enable", e[e.Xess2Fg = 76] = "Xess2Fg", e[e.Xess2Quality = 77] =
            "Xess2Quality", e[e.Fsr3Enable = 78] = "Fsr3Enable", e[e.Fsr3Fg = 79] = "Fsr3Fg", e[e.Fsr3Quality = 80] =
            "Fsr3Quality", e[e.MetalFxEnable = 81] = "MetalFxEnable", e[e.IrxEnable = 82] = "IrxEnable", e[e
                .BloomEnable = 83] = "BloomEnable", e[e.NpcDensity = 84] = "NpcDensity", e[e.KeyboardLockEnemyMode =
            85] = "KeyboardLockEnemyMode", e[e.HorizontalViewRevert = 86] = "HorizontalViewRevert", e[e
                .VerticalViewRevert = 87] = "VerticalViewRevert", e[e.SkillLockEnemyMode = 88] = "SkillLockEnemyMode",
            e[e.GamepadLockEnemyMode = 89] = "GamepadLockEnemyMode", e[e.EnemyHitDisplayMode = 90] =
            "EnemyHitDisplayMode", e[e.RepairEnemyHitDisplayMode = 91] = "RepairEnemyHitDisplayMode", e[e
                .GamepadRouletteSelectConfig = 92] = "GamepadRouletteSelectConfig", e[e.IsConvertViewSensitivity = 93] =
            "IsConvertViewSensitivity", e[e.IsConvertAllViewSensitivity = 94] = "IsConvertAllViewSensitivity", e[e
                .MasterVolume = 95] = "MasterVolume", e[e.VoiceVolume = 96] = "VoiceVolume", e[e.MusicVolume = 97] =
            "MusicVolume", e[e.SFXVolume = 98] = "SFXVolume", e[e.AMBVolume = 99] = "AMBVolume", e[e.UIVolume = 100] =
            "UIVolume", e[e.PcResolutionIndex = 101] = "PcResolutionIndex", e[e.TextLanguage = 102] = "TextLanguage", e[
                e.VoiceLanguage = 103] = "VoiceLanguage", e[e.AdviceSetting = 104] = "AdviceSetting", e[e
                .GenderSetting = 105] = "GenderSetting", e[e.ImageQuality = 106] = "ImageQuality", e[e
                .HasLocalGameSettings = 107] = "HasLocalGameSettings", e[e.IsConvertOldMenuData = 108] =
            "IsConvertOldMenuData", e[e.LastReviewTime = 109] = "LastReviewTime", e[e.IsConvertInputActionSort = 110] =
            "IsConvertInputActionSort", e[e.OpenReviewTimeList = 111] = "OpenReviewTimeList", e[e
                .AutoAdjustImageQuality = 112] = "AutoAdjustImageQuality", e[e.IsConvertInput = 113] = "IsConvertInput",
            e[e.IsSavedKeyMappings = 114] = "IsSavedKeyMappings", e[e.GamepadOperationPreferences = 115] =
            "GamepadOperationPreferences", e[e.ShowDamage = 116] = "ShowDamage", e[e.DynamicBones = 117] =
            "DynamicBones", e[e.IsCustomImageQuality = 118] = "IsCustomImageQuality", e[e.DolbyAtmos = 119] =
            "DolbyAtmos", e[e.IsFinishRecommendQuality = 120] = "IsFinishRecommendQuality", e[e.FlowAdaptation = 121] =
            "FlowAdaptation", e[e.FlyControlMode = 122] = "FlyControlMode", e[e.IsShowFinishedPlayPointMark = 123] =
            "IsShowFinishedPlayPointMark", e[e.IsShowCustomMark = 124] = "IsShowCustomMark", e[e
                .JoystickClickMultiplier = 125] = "JoystickClickMultiplier", e[e.AreaStoryProgress = 126] =
            "AreaStoryProgress", e[e.RayTracing = 127] = "RayTracing", e[e.RayTracedReflection = 128] =
            "RayTracedReflection", e[e.RayTracedGI = 129] = "RayTracedGI", e[e.RayTracedShadow = 130] =
            "RayTracedShadow", e[e.TeammateFx = 131] = "TeammateFx", e[e.Saturation = 132] = "Saturation", e[e
                .Contrast = 133] = "Contrast", e[e.SaturationNew = 134] = "SaturationNew", e[e.ContrastNew = 135] =
            "ContrastNew", e[e.IconPercentAreaStory = 136] = "IconPercentAreaStory", e[e.IconPercentAreaShow = 137] =
            "IconPercentAreaShow", e[e.AreaExplorePlayState = 138] = "AreaExplorePlayState", e[e.ShowNoteIdMap = 139] =
            "ShowNoteIdMap", e[e.SkinDamageMode = 140] = "SkinDamageMode", e[e.HasRefreshNvidiaDlssQuality = 141] =
            "HasRefreshNvidiaDlssQuality", e[e.HasRefreshNvidiaDlssFrameGenerate = 142] =
            "HasRefreshNvidiaDlssFrameGenerate", e[e.AfmeSince2Dot3 = 143] = "AfmeSince2Dot3", e[e.AutoRun = 144] =
            "AutoRun", e[e.AutoSprint = 145] = "AutoSprint", e[e.Vulkan = 146] = "Vulkan", e[e.VulkanChangeFlag = 147] =
            "VulkanChangeFlag", e[e.PreDownloadVersionRecord = 148] = "PreDownloadVersionRecord", e[e
                .IsLastGamePadPlayStation = 149] = "IsLastGamePadPlayStation", e[e.LastGamepadEnum = 150] =
            "LastGamepadEnum", e[e.HasResetBrightness = 151] = "HasResetBrightness", e[e.ShowOtherName = 152] =
            "ShowOtherName", e[e.SubTitleOption = 153] = "SubTitleOption", e[e.ShowPlotDebugInfo = 154] =
            "ShowPlotDebugInfo", e[e.WaterInteract = 155] = "WaterInteract", e[e.ImageDisplayMode = 156] =
            "ImageDisplayMode", e[e.EyeProtection = 157] = "EyeProtection", e[e.EyeProtectionMode = 158] =
            "EyeProtectionMode", e[e.EyeProtectionTemp = 159] = "EyeProtectionTemp", e[e.EyeProtectionStrength = 160] =
            "EyeProtectionStrength", e[e.EyeProtectionBrightness = 161] = "EyeProtectionBrightness", e[e
                .EyeProtectionTexture = 162] = "EyeProtectionTexture", e[e.FilterSettingId = 163] = "FilterSettingId",
            e[e.FilterSettingValues = 164] = "FilterSettingValues", e[e.VegetationDensity = 165] = "VegetationDensity",
            e[e.VegetationDither = 166] = "VegetationDither", e[e.AutoExposure = 167] = "AutoExposure", e[e
                .ParallelPackageVersion = 168] = "ParallelPackageVersion", e[e.AdjustiveGamePadTrigger = 169] =
            "AdjustiveGamePadTrigger", e[e.BackendVolume = 170] = "BackendVolume", e[e.NewPlayerSupportForbidStartView =
                171] = "NewPlayerSupportForbidStartView", e[e.MotorAutoAcceleratorSettingEnable = 172] =
            "MotorAutoAcceleratorSettingEnable", e[e.MotorAutoLongPressSpeedUp = 173] = "MotorAutoLongPressSpeedUp", e[e
                .MotorIsDynamicJoystick = 174] = "MotorIsDynamicJoystick", e[e.MotorMobileButtonLayout = 175] =
            "MotorMobileButtonLayout", e[e.MotorDriftAcceleratorSettingEnable = 176] =
            "MotorDriftAcceleratorSettingEnable", e[e.MotorHudVisible = 177] = "MotorHudVisible", e[e.UiBrightness =
                178] = "UiBrightness", e[e.PeakBrightness = 179] = "PeakBrightness", e[e.LoadingRangeScaleLevel = 180] =
            "LoadingRangeScaleLevel", e[e.HasResetMobileShadowQuality = 181] = "HasResetMobileShadowQuality", e[e
                .MotorFlyControlMode = 182] = "MotorFlyControlMode", e[e.IsUsingQualityPreset = 183] =
            "IsUsingQualityPreset", e[e.AnisoLevel = 184] = "AnisoLevel", e[e.PhotographSetupOption = 185] =
            "PhotographSetupOption", e[e.FightPhotographSetupOption = 186] = "FightPhotographSetupOption", e[e
                .GamepadLeftStickDeadZone = 187] = "GamepadLeftStickDeadZone", e[e.GamepadRightStickDeadZone = 188] =
            "GamepadRightStickDeadZone", e[e.GamepadLeftTriggerDeadZone = 189] = "GamepadLeftTriggerDeadZone", e[e
                .GamepadRightTriggerDeadZone = 190] = "GamepadRightTriggerDeadZone"
    }(ELocalStorageGlobalKey = exports.ELocalStorageGlobalKey || (exports.ELocalStorageGlobalKey = {})),
    function (e) {
        e[e.FirstOpenShop = 0] = "FirstOpenShop", e[e.CookerLevelKey = 1] = "CookerLevelKey", e[e.EditBattleTeam = 2] =
            "EditBattleTeam", e[e.GachaPoolOpenRecord = 3] = "GachaPoolOpenRecord", e[e.InventoryCommonItem = 4] =
            "InventoryCommonItem", e[e.InventoryAttributeItem = 5] = "InventoryAttributeItem", e[e
                .InventoryCommonItemRedDot = 6] = "InventoryCommonItemRedDot", e[e.InventoryAttributeItemRedDot = 7] =
            "InventoryAttributeItemRedDot", e[e.RouletteAssemblyItemRedDot = 8] = "RouletteAssemblyItemRedDot", e[e
                .GetItemConfigListSaveKey = 9] = "GetItemConfigListSaveKey", e[e.ComposeLevelKey = 10] =
            "ComposeLevelKey", e[e.ForgingLevelKey = 11] = "ForgingLevelKey", e[e.Chat = 12] = "Chat", e[e
                .BattlePassPayButton = 13] = "BattlePassPayButton", e[e.MonthCardNextShowRedDotTime = 14] =
            "MonthCardNextShowRedDotTime", e[e.IsErrorChatReplace = 15] = "IsErrorChatReplace", e[e
                .LocalFriendApplication = 16] = "LocalFriendApplication", e[e.MarqueeScrollingMap = 17] =
            "MarqueeScrollingMap", e[e.LoginTime = 18] = "LoginTime", e[e.LastTimeUploadStamp = 19] =
            "LastTimeUploadStamp", e[e.Activity = 20] = "Activity", e[e.IsTriggerMobileGuide = 21] =
            "IsTriggerMobileGuide", e[e.IsTriggerDesktopGuide = 22] = "IsTriggerDesktopGuide", e[e
                .AutoInteractionGuideAppearCount = 23] = "AutoInteractionGuideAppearCount", e[e.IsSimpleDetail = 24] =
            "IsSimpleDetail", e[e.VisionSpecialSkillShowMap = 25] = "VisionSpecialSkillShowMap", e[e.ItemGridDropDown =
                26] = "ItemGridDropDown", e[e.HasShowNewMailTipsMap = 27] = "HasShowNewMailTipsMap", e[e
                .RoguelikeDescModel = 28] = "RoguelikeDescModel", e[e.RoleDataItem = 29] = "RoleDataItem", e[e
                .PersonalDataItem = 30] = "PersonalDataItem", e[e.CalabashCollect = 31] = "CalabashCollect", e[e
                .CalabashCollectIsSimpleDetail = 32] = "CalabashCollectIsSimpleDetail", e[e.RoguelikeShopRecord = 33] =
            "RoguelikeShopRecord", e[e.RoguelikeShopNextTimeStamp = 34] = "RoguelikeShopNextTimeStamp", e[e.VisionSkin =
                35] = "VisionSkin", e[e.SilentTips = 36] = "SilentTips", e[e.GachaRoleRecord = 37] = "GachaRoleRecord",
            e[e.GachaWeaponRecord = 38] = "GachaWeaponRecord", e[e.RouletteAction01OpenConfig = 39] =
            "RouletteAction01OpenConfig", e[e.RouletteAction02OpenConfig = 40] = "RouletteAction02OpenConfig", e[e
                .MoonChasingShopItemUnlock = 41] = "MoonChasingShopItemUnlock", e[e.MoonChasingShopItemChecked = 42] =
            "MoonChasingShopItemChecked", e[e.MoonChasingRoleUnlock = 43] = "MoonChasingRoleUnlock", e[e
                .MoonChasingQuestUnlock = 44] = "MoonChasingQuestUnlock", e[e.MoonChasingMemoryChecked = 45] =
            "MoonChasingMemoryChecked", e[e.LoopTowerIsClickSeason = 46] = "LoopTowerIsClickSeason", e[e
                .LoopTowerIsClickShop = 47] = "LoopTowerIsClickShop", e[e.TowerOverLockArea = 48] = "TowerOverLockArea",
            e[e.ActivityRecallWatchFirstShow = 49] = "ActivityRecallWatchFirstShow", e[e
                .ActivityRecallSplashFirstShowTime = 50] = "ActivityRecallSplashFirstShowTime", e[e
                .ActivityRecallWatchFirstShowTime = 51] = "ActivityRecallWatchFirstShowTime", e[e
                .ActivityRegressSignLastDailyFirstShowTimeStamp = 52] =
            "ActivityRegressSignLastDailyFirstShowTimeStamp", e[e.ActivityRegressShopRedDotCheckedInPeriod = 53] =
            "ActivityRegressShopRedDotCheckedInPeriod", e[e.ActivityRegressQuestionnaireRedDotCheckedInPeriod = 54] =
            "ActivityRegressQuestionnaireRedDotCheckedInPeriod", e[e
                .ActivityRegressSecondQuestionnaireRedDotCheckedInPeriod = 55] =
            "ActivityRegressSecondQuestionnaireRedDotCheckedInPeriod", e[e
                .ActivityRegressDoubleDropReminderLastShowTime = 56] = "ActivityRegressDoubleDropReminderLastShowTime",
            e[e.ActivityRegressDoubleDropFirstRedDotCheckedInPeriod = 57] =
            "ActivityRegressDoubleDropFirstRedDotCheckedInPeriod", e[e.ActivityRegressBpPayButtonRedDotCheckedInPeriod =
                58] = "ActivityRegressBpPayButtonRedDotCheckedInPeriod", e[e
                .ActivityRegressTrialRoleRedDotCheckedInPeriod = 59] = "ActivityRegressTrialRoleRedDotCheckedInPeriod",
            e[e.ActivityRegressDoubleDropRedDotCheckedInPeriod = 60] = "ActivityRegressDoubleDropRedDotCheckedInPeriod",
            e[e.ActivityRegressRecommendRedDotCheckedInPeriod = 61] = "ActivityRegressRecommendRedDotCheckedInPeriod",
            e[e.ActivityRegressAdventureRedDotCheckedInPeriod = 62] = "ActivityRegressAdventureRedDotCheckedInPeriod",
            e[e.TowerDefenseEntered = 63] = "TowerDefenseEntered", e[e.VersionPreheatToQuestClicked = 64] =
            "VersionPreheatToQuestClicked", e[e.VersionPreheatBonusClicked = 65] = "VersionPreheatBonusClicked", e[e
                .VersionPreheatToQuestPlayed = 66] = "VersionPreheatToQuestPlayed", e[e.VersionPreheatBonusPlayed =
            67] = "VersionPreheatBonusPlayed", e[e.Spring25FirstTimeTaskAllDone = 68] = "Spring25FirstTimeTaskAllDone",
            e[e.Spring25FirstDoneTaskIndex = 69] = "Spring25FirstDoneTaskIndex", e[e.Spring25FirstLetterClick = 70] =
            "Spring25FirstLetterClick", e[e.Spring25FirstEnter = 71] = "Spring25FirstEnter", e[e.MoonChasingDelegation =
                72] = "MoonChasingDelegation", e[e.ShowPersonalTip = 73] = "ShowPersonalTip", e[e
                .HasCleanInvalidCustomMark = 74] = "HasCleanInvalidCustomMark", e[e.SortConfig = 75] = "SortConfig", e[e
                .FilterConfig = 76] = "FilterConfig", e[e.FragmentMemoryOpened = 77] = "FragmentMemoryOpened", e[e
                .VisionRecoveryBatchTip = 78] = "VisionRecoveryBatchTip", e[e.VisionRecoveryBatchAimTip = 79] =
            "VisionRecoveryBatchAimTip", e[e.VisionRefineTip = 80] = "VisionRefineTip", e[e.AuToTrackQuestTime = 81] =
            "AuToTrackQuestTime", e[e.GoodsRemindMap = 82] = "GoodsRemindMap", e[e.WeaponSkinRedDot = 83] =
            "WeaponSkinRedDot", e[e.FlySkinRedDot = 84] = "FlySkinRedDot", e[e.CalabashSkinRedDot = 85] =
            "CalabashSkinRedDot", e[e.MowingRiskIsInstanceNew = 86] = "MowingRiskIsInstanceNew", e[e
                .TowerDefenseNewLevel = 87] = "TowerDefenseNewLevel", e[e.MailBindNextShowRedDotTime = 88] =
            "MailBindNextShowRedDotTime", e[e.ShowSkillResume = 89] = "ShowSkillResume", e[e.ShowSkillShowTag = 90] =
            "ShowSkillShowTag", e[e.EnterGamepadCount = 91] = "EnterGamepadCount", e[e.CumulativeGamepadTime = 92] =
            "CumulativeGamepadTime", e[e.RedDotAdventureNewSoundAreaTabLastUpdateTime = 93] =
            "RedDotAdventureNewSoundAreaTabLastUpdateTime", e[e.VisionLevelUpMaterialPutInMode = 94] =
            "VisionLevelUpMaterialPutInMode", e[e.VisionLevelUpMaterialUseType = 95] = "VisionLevelUpMaterialUseType",
            e[e.VisionLevelUpSettingRedDot = 96] = "VisionLevelUpSettingRedDot", e[e.VisionLevelUpIdentifyRedDot = 97] =
            "VisionLevelUpIdentifyRedDot", e[e.DirectTrainGotoRedDotHaveDisplayed = 98] =
            "DirectTrainGotoRedDotHaveDisplayed", e[e.DirectTrainGotoRedDotHaveDisplayedByActId = 99] =
            "DirectTrainGotoRedDotHaveDisplayedByActId", e[e.DirectTrainMakeRoleChange = 100] =
            "DirectTrainMakeRoleChange", e[e.DetectionRedDotRecord = 101] = "DetectionRedDotRecord", e[e
                .SuitWeaponFirstWearRecord = 102] = "SuitWeaponFirstWearRecord", e[e.RoleSkinRedDot = 103] =
            "RoleSkinRedDot", e[e.NewLordGymEntranceIdRecord = 104] = "NewLordGymEntranceIdRecord", e[e.SailingIsFix =
                105] = "SailingIsFix", e[e.VisionTopTipsState = 106] = "VisionTopTipsState", e[e.FirstOpenVisionGroup =
                107] = "FirstOpenVisionGroup", e[e.ShipTowerSeason = 108] = "ShipTowerSeason", e[e
                .AdventrueShipTowerSeason = 109] = "AdventrueShipTowerSeason", e[e.AdventrueWeeklyRogue = 110] =
            "AdventrueWeeklyRogue", e[e.AdventrueTower = 111] = "AdventrueTower", e[e.DockyardListItemRead = 112] =
            "DockyardListItemRead", e[e.FilterRedPoint = 113] = "FilterRedPoint", e[e.SolarSpeedInstanceClicked = 114] =
            "SolarSpeedInstanceClicked", e[e.PayShopTabItemChecked = 115] = "PayShopTabItemChecked", e[e
                .FishingHandBookItemRecord = 116] = "FishingHandBookItemRecord", e[e.FishingShipSkinRecord = 117] =
            "FishingShipSkinRecord", e[e.ShipTowerGetBuffSet = 118] = "ShipTowerGetBuffSet", e[e
                .ShipTowerExchangeInstId = 119] = "ShipTowerExchangeInstId", e[e.ExploreActivityFirstUnlock = 120] =
            "ExploreActivityFirstUnlock", e[e.PlayerTitleRecord = 121] = "PlayerTitleRecord", e[e
                .PlayerTitleUnlockRedDot = 122] = "PlayerTitleUnlockRedDot", e[e.VersionRedDotMap = 123] =
            "VersionRedDotMap", e[e.BabelTowerNewLevel = 124] = "BabelTowerNewLevel", e[e.BabelTowerNewLevelHasClick =
                125] = "BabelTowerNewLevelHasClick", e[e.InviteNewbieEntered = 126] = "InviteNewbieEntered", e[e
                .AbyssDangoFormationSelect = 127] = "AbyssDangoFormationSelect", e[e.RogueResDungeonNewest = 128] =
            "RogueResDungeonNewest", e[e.RogueResSkillTreeOpen = 129] = "RogueResSkillTreeOpen", e[e
                .RogueResEndingOpen = 130] = "RogueResEndingOpen", e[e.RogueResShopRefresh = 131] =
            "RogueResShopRefresh", e[e.RogueResShopNewGoods = 132] = "RogueResShopNewGoods", e[e.RogueResTaskOpen =
            133] = "RogueResTaskOpen", e[e.RogueResTrialOpen = 134] = "RogueResTrialOpen", e[e.RogueResNewRoleFlag =
                135] = "RogueResNewRoleFlag", e[e.RogueResMapScale = 136] = "RogueResMapScale", e[e
                .DangoMonopolyActivityId = 137] = "DangoMonopolyActivityId", e[e.DangoMonopolySpeed = 138] =
            "DangoMonopolySpeed", e[e.DangoMonopolyLastEnterBoard = 139] = "DangoMonopolyLastEnterBoard", e[e
                .DangoMonopolyNewTask = 140] = "DangoMonopolyNewTask", e[e.RacingBetsMatchViewRecord = 141] =
            "RacingBetsMatchViewRecord", e[e.RacingBetsRankViewRecord = 142] = "RacingBetsRankViewRecord", e[e
                .RacingBetsReplayGameRecord = 143] = "RacingBetsReplayGameRecord", e[e.RacingBetsWatchGameRecord =
            144] = "RacingBetsWatchGameRecord", e[e.RacingBetsSettlementMainViewRecord = 145] =
            "RacingBetsSettlementMainViewRecord", e[e.RacingBetsBettingMainViewRecord = 146] =
            "RacingBetsBettingMainViewRecord", e[e.RacingBetsBulletScreenAlphaRecord = 147] =
            "RacingBetsBulletScreenAlphaRecord", e[e.RacingBetsBulletScreenShowTypeRecord = 148] =
            "RacingBetsBulletScreenShowTypeRecord", e[e.SdkReportStateMap = 149] = "SdkReportStateMap", e[e
                .PayShopRechargeRedDot = 150] = "PayShopRechargeRedDot", e[e.ShowNoteIdMap = 151] = "ShowNoteIdMap", e[e
                .AbyssSelectRole = 152] = "AbyssSelectRole", e[e.AbyssDangoLevelCheck = 153] = "AbyssDangoLevelCheck",
            e[e.AbyssDangoRoleNew = 154] = "AbyssDangoRoleNew", e[e.AbyssDangoEnterNew = 155] = "AbyssDangoEnterNew", e[
                e.AbyssDangoFormationNew = 156] = "AbyssDangoFormationNew", e[e.RogueResDungeonSelected = 157] =
            "RogueResDungeonSelected", e[e.IsDirectTrainProOpened = 158] = "IsDirectTrainProOpened", e[e
                .PhantomArenaEntranceShopRefresh = 159] = "PhantomArenaEntranceShopRefresh", e[e
                .PhantomArenaEntranceGymCheck = 160] = "PhantomArenaEntranceGymCheck", e[e.PhantomArenaRepeatLastIndex =
                161] = "PhantomArenaRepeatLastIndex", e[e.PhantomArenaEntranceGymRedDotCheck = 162] =
            "PhantomArenaEntranceGymRedDotCheck", e[e.QuestReviewNodeRedDot = 163] = "QuestReviewNodeRedDot", e[e
                .QuestReviewNodeUnlockAnim = 164] = "QuestReviewNodeUnlockAnim", e[e.QuestReviewLineUnlockAnim = 165] =
            "QuestReviewLineUnlockAnim", e[e.QuestReviewLineDestroyAnim = 166] = "QuestReviewLineDestroyAnim", e[e
                .QuestReviewTabUnlockAnim = 167] = "QuestReviewTabUnlockAnim", e[e.QuestReviewMainViewEntryAnim = 168] =
            "QuestReviewMainViewEntryAnim", e[e.QuestReviewHasFused = 169] = "QuestReviewHasFused", e[e
                .QuestReviewNewLineHasFused = 170] = "QuestReviewNewLineHasFused", e[e.BeginnerCarnivalShop = 171] =
            "BeginnerCarnivalShop", e[e.BeginnerCarnivalGacha = 172] = "BeginnerCarnivalGacha", e[e
                .BeginnerCarnivalChoseRoleView = 173] = "BeginnerCarnivalChoseRoleView", e[e.FloroRanchSpeed = 174] =
            "FloroRanchSpeed", e[e.MoraleAreaUnlockFlagSet = 175] = "MoraleAreaUnlockFlagSet", e[e.MoraleTipsAreaBuff =
                176] = "MoraleTipsAreaBuff", e[e.MoraleActiveAreaBuff = 177] = "MoraleActiveAreaBuff", e[e
                .RoleTutorialNew = 178] = "RoleTutorialNew", e[e.VisionSuitFilter = 179] = "VisionSuitFilter", e[e
                .FloroRanchSkillId = 180] = "FloroRanchSkillId", e[e.FloroRanchSkillIdWeekly = 181] =
            "FloroRanchSkillIdWeekly", e[e.CustomizedThumbnailShow = 182] = "CustomizedThumbnailShow", e[e
                .VisionLevelUpIdentify = 183] = "VisionLevelUpIdentify", e[e.FloroRanchSelectedRaceIds = 184] =
            "FloroRanchSelectedRaceIds", e[e.FloroRanchSkillRedDot = 185] = "FloroRanchSkillRedDot", e[e
                .FloroRanchCardRedDot = 186] = "FloroRanchCardRedDot", e[e.FloroRanchCardInGameRedDot = 187] =
            "FloroRanchCardInGameRedDot", e[e.FloroRanchToyRedDot = 188] = "FloroRanchToyRedDot", e[e
                .FloroRanchRaceRedDot = 189] = "FloroRanchRaceRedDot", e[e.WeeklyRogueExtraEnterTips = 190] =
            "WeeklyRogueExtraEnterTips", e[e.LoopTowerSeason = 191] = "LoopTowerSeason", e[e.IntroductionVersion =
            192] = "IntroductionVersion", e[e.TrapDefenseBuildingClicked = 193] = "TrapDefenseBuildingClicked", e[e
                .TrapDefenseAuxiliaryClicked = 194] = "TrapDefenseAuxiliaryClicked", e[e.TrapDefenseBdBuffUnlock =
            195] = "TrapDefenseBdBuffUnlock", e[e.TrapDefenseLevelReachOpenTime = 196] =
            "TrapDefenseLevelReachOpenTime", e[e.TrapDefenseRougeModeOpen = 197] = "TrapDefenseRougeModeOpen", e[e
                .TrapDefenseRougeModeOpenSub = 198] = "TrapDefenseRougeModeOpenSub", e[e.SurvivorsHandbookClicked =
            199] = "SurvivorsHandbookClicked", e[e.FightPhotoLevelRedDot = 200] = "FightPhotoLevelRedDot", e[e
                .QuestTreeNodeNewTag = 201] = "QuestTreeNodeNewTag", e[e.SubDownLoadAgreeUseCellData = 202] =
            "SubDownLoadAgreeUseCellData", e[e.SubDownLoadLastDownLoadList = 203] = "SubDownLoadLastDownLoadList", e[e
                .HonamiStoryMascotUnlockSet = 204] = "HonamiStoryMascotUnlockSet", e[e.HonamiStoryWeaponUnlockSet =
            205] = "HonamiStoryWeaponUnlockSet", e[e.HonamiStoryMainButtonUnlockSet = 206] =
            "HonamiStoryMainButtonUnlockSet", e[e.HonamiStorySelectLvAreaUnLockTips = 207] =
            "HonamiStorySelectLvAreaUnLockTips", e[e.HonamiStorySelectLvUnLockTips = 208] =
            "HonamiStorySelectLvUnLockTips", e[e.HonamiStorySelectLvTowerUnLockTips = 209] =
            "HonamiStorySelectLvTowerUnLockTips", e[e.HonamiStorySelectLvTowerUnLockTogRedDot = 210] =
            "HonamiStorySelectLvTowerUnLockTogRedDot", e[e.HonamiStorySelectLvTowerUnLockBtnGoRedDot = 211] =
            "HonamiStorySelectLvTowerUnLockBtnGoRedDot", e[e.HonamiStorySkillDescMode = 212] =
            "HonamiStorySkillDescMode", e[e.FirstOpenCommonWeaponSelect = 213] = "FirstOpenCommonWeaponSelect", e[e
                .SubDownLoadClearOnLogin = 214] = "SubDownLoadClearOnLogin", e[e.MotorcycleMusicRedDot = 215] =
            "MotorcycleMusicRedDot", e[e.MotorcycleCurPlayAlbumId = 216] = "MotorcycleCurPlayAlbumId", e[e
                .MotorcycleCurPlayMusicId = 217] = "MotorcycleCurPlayMusicId", e[e.MotorcyclePlayMode = 218] =
            "MotorcyclePlayMode", e[e.FirstUnlockArtemisDayMap = 219] = "FirstUnlockArtemisDayMap", e[e
                .FirstPlayArtemisPlaneAnimMap = 220] = "FirstPlayArtemisPlaneAnimMap", e[e.RemindCanUpgradedLaHaiLuo =
                221] = "RemindCanUpgradedLaHaiLuo", e[e.RemindCanUpgradedRiLing = 222] = "RemindCanUpgradedRiLing", e[e
                .InfrRecordObservatoryLevel = 223] = "InfrRecordObservatoryLevel", e[e.InfrRoadMarkUnlockRecord = 224] =
            "InfrRoadMarkUnlockRecord", e[e.InfrObservatoryLevelUpSeq = 225] = "InfrObservatoryLevelUpSeq", e[e
                .MapNPCMarkShowSeq = 226] = "MapNPCMarkShowSeq", e[e.RegionalTerminalBarFoldState = 227] =
            "RegionalTerminalBarFoldState", e[e.PhantomArenaChallengeUnlockRedDotCheck = 228] =
            "PhantomArenaChallengeUnlockRedDotCheck", e[e.PhantomArenaMapUnlockRedDotCheck = 229] =
            "PhantomArenaMapUnlockRedDotCheck", e[e.MotorParkourLevelClicked = 230] = "MotorParkourLevelClicked", e[e
                .CyberPunkBossEntranceFirstClicked = 231] = "CyberPunkBossEntranceFirstClicked", e[e
                .WeatherCentralClicked = 232] = "WeatherCentralClicked", e[e.PhantomInteractNewUnlock = 233] =
            "PhantomInteractNewUnlock", e[e.NewPlayerSupportTrialRoleEntranceRedDot = 234] =
            "NewPlayerSupportTrialRoleEntranceRedDot", e[e.TrialRoleGroupUnlock = 235] = "TrialRoleGroupUnlock", e[e
                .ActivityNewPlayerSupportFirstShow = 236] = "ActivityNewPlayerSupportFirstShow", e[e
                .MotorDevelopIsFirstDailyExpLimit = 237] = "MotorDevelopIsFirstDailyExpLimit", e[e
                .MotorDevelopNewUnlockTree = 238] = "MotorDevelopNewUnlockTree", e[e.MotorDiyNewUnlockId = 239] =
            "MotorDiyNewUnlockId", e[e.MotorFightLevelClicked = 240] = "MotorFightLevelClicked", e[e
                .MotorFightItemClicked = 241] = "MotorFightItemClicked", e[e.MotorFightRoleClicked = 242] =
            "MotorFightRoleClicked", e[e.DrinksUnlockLevelClicked = 243] = "DrinksUnlockLevelClicked", e[e
                .GuessJokerUnlockLevelClicked = 244] = "GuessJokerUnlockLevelClicked", e[e.GuessJokerFirstFinishAnim =
                245] = "GuessJokerFirstFinishAnim", e[e.FlagChallengeFormationRoleIds = 246] =
            "FlagChallengeFormationRoleIds", e[e.FeedbackRewardHaveShowRewardId = 247] =
            "FeedbackRewardHaveShowRewardId", e[e.SpringManorBrochureUnlockSequencePlayed = 248] =
            "SpringManorBrochureUnlockSequencePlayed", e[e.CoopLevelFirstRedDotClicked = 249] =
            "CoopLevelFirstRedDotClicked", e[e.CoopPhotoRedDotClicked = 250] = "CoopPhotoRedDotClicked", e[e
                .PhantomDiscardPlanRecycleSet = 251] = "PhantomDiscardPlanRecycleSet", e[e
                .RhythmShipLocalCalibrationValue = 252] = "RhythmShipLocalCalibrationValue", e[e
                .RhythmShipHavePlayAniLevelId = 253] = "RhythmShipHavePlayAniLevelId", e[e.BossPilingQuestClicked =
            254] = "BossPilingQuestClicked", e[e.BossPilingLevelNew = 255] = "BossPilingLevelNew", e[e
                .RoguelikeInstanceSelectGroupIndex = 256] = "RoguelikeInstanceSelectGroupIndex", e[e
                .RoguelikeFormationIdList = 257] = "RoguelikeFormationIdList", e[e.RoguelikeSelectPhantomId = 258] =
            "RoguelikeSelectPhantomId", e[e.RoleVoiceMap = 259] = "RoleVoiceMap", e[e.RoleTrialRemindMap = 260] =
            "RoleTrialRemindMap", e[e.GolemHackingBonusLevelGroupPlayed = 261] = "GolemHackingBonusLevelGroupPlayed", e[
                e.GolemHackingActivityLevelTime = 262] = "GolemHackingActivityLevelTime", e[e
                .ShouldSaveCaptureCollectFlag = 263] = "ShouldSaveCaptureCollectFlag", e[e
                .FirstOpenDailyActivityDailyTab = 264] = "FirstOpenDailyActivityDailyTab", e[e
                .FirstOpenDailyActivityWeeklyTab = 265] = "FirstOpenDailyActivityWeeklyTab", e[e
                .SheriffHideCompletedMarkItem = 266] = "SheriffHideCompletedMarkItem", e[e
                .SubPackageRecommendConfirmShown = 267] = "SubPackageRecommendConfirmShown", e[e.NewcomerSplashView =
                268] = "NewcomerSplashView"
    }(ELocalStoragePlayerKey = exports.ELocalStoragePlayerKey || (exports.ELocalStoragePlayerKey = {})),
    function (e) {
        e[e.CacheP4Version = 0] = "CacheP4Version", e[e.PatchVersion = 1] = "PatchVersion", e[e.LauncherPatchVersion =
            2] = "LauncherPatchVersion"
    }(ELocalStorageDeviceKey = exports.ELocalStorageDeviceKey || (exports.ELocalStorageDeviceKey = {}));
//# sourceMappingURL=LocalStorageDefine.js.map
