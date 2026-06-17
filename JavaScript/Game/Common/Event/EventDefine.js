"use strict";
var EEventName;
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.EEventName = void 0,
    function (e) {
        e[e.SetEntityCreatureDataRelation = 0] = "SetEntityCreatureDataRelation", e[e.KeyClick = 1] = "KeyClick", e[e
                .UiSceneLoaded = 2] = "UiSceneLoaded", e[e.UiSceneStartLoad = 3] = "UiSceneStartLoad", e[e
                .UiSceneLastStepInLoadScene = 4] = "UiSceneLastStepInLoadScene", e[e.UiSceneLastStepInExitScene = 5] =
            "UiSceneLastStepInExitScene", e[e.OpenView = 6] = "OpenView", e[e.StackPreOpenView = 7] =
            "StackPreOpenView", e[e.StackOpenView = 8] = "StackOpenView", e[e.StackCloseView = 9] = "StackCloseView", e[
                e.OnNormalTopViewChange = 10] = "OnNormalTopViewChange", e[e.FloatQueueCloseView = 11] =
            "FloatQueueCloseView", e[e.OpenViewBegined = 12] = "OpenViewBegined", e[e.OpenViewFail = 13] =
            "OpenViewFail", e[e.CreateViewInstance = 14] = "CreateViewInstance", e[e.OnViewLoadCompleted = 15] =
            "OnViewLoadCompleted", e[e.OnViewDone = 16] = "OnViewDone", e[e.OnViewHidden = 17] = "OnViewHidden", e[e
                .CloseView = 18] = "CloseView", e[e.CloseCompositeRewardView = 19] = "CloseCompositeRewardView", e[e
                .OpenTabView = 20] = "OpenTabView", e[e.TriggerUiTimeDilation = 21] = "TriggerUiTimeDilation", e[e
                .CloseTabView = 22] = "CloseTabView", e[e.ChangeChildView = 23] = "ChangeChildView", e[e
                .SwitchAdventureGuideViewTab = 24] = "SwitchAdventureGuideViewTab", e[e.UiManagerInit = 25] =
            "UiManagerInit", e[e.UiManagerDestroy = 26] = "UiManagerDestroy", e[e.HotKeyInput = 27] = "HotKeyInput", e[e
                .ViewHotKeyInputPress = 28] = "ViewHotKeyInputPress", e[e.ViewHotKeyInputRelease = 29] =
            "ViewHotKeyInputRelease", e[e.ResetNormalAction = 30] = "ResetNormalAction", e[e.UnBlockCharacterAction =
                31] = "UnBlockCharacterAction", e[e.ResetSystemAction = 32] = "ResetSystemAction", e[e
                .OnReduceDamageViewDepth = 33] = "OnReduceDamageViewDepth", e[e.LevelSequencePlayerBandStateChange =
            34] = "LevelSequencePlayerBandStateChange", e[e.UIViewPortSizeChanged = 35] = "UIViewPortSizeChanged", e[e
                .OnDynamicScrollViewClearItem = 36] = "OnDynamicScrollViewClearItem", e[e.LoginSuccess = 37] =
            "LoginSuccess", e[e.EnterGameSuccess = 38] = "EnterGameSuccess", e[e.LoginStatusChange = 39] =
            "LoginStatusChange", e[e.LoginRequestResult = 40] = "LoginRequestResult", e[e.SdkLoginResult = 41] =
            "SdkLoginResult", e[e.OnGetLoginPlayerInfo = 42] = "OnGetLoginPlayerInfo", e[e.OnSelectServerItem = 43] =
            "OnSelectServerItem", e[e.OnConfirmServerItem = 44] = "OnConfirmServerItem", e[e
                .OnNetworkDetectionSelectServerItem = 45] = "OnNetworkDetectionSelectServerItem", e[e
                .OnConfirmNetworkDetectionItem = 46] = "OnConfirmNetworkDetectionItem", e[e.SendHeartbeat = 47] =
            "SendHeartbeat", e[e.SdkInitDone = 48] = "SdkInitDone", e[e.SdkPayEnd = 49] = "SdkPayEnd", e[e
                .PlayStationJoinSessionEvent = 50] = "PlayStationJoinSessionEvent", e[e.SdkRefreshAccessToken = 51] =
            "SdkRefreshAccessToken", e[e.SdkRefreshNoticeRedDot = 52] = "SdkRefreshNoticeRedDot", e[e.CharQteActive =
                53] = "CharQteActive", e[e.CharQteConsume = 54] = "CharQteConsume", e[e.CharInQteChanged = 55] =
            "CharInQteChanged", e[e.CharExecuteQte = 56] = "CharExecuteQte", e[e.CharExecuteMultiQte = 57] =
            "CharExecuteMultiQte", e[e.CharQteTagRowNameChanged = 58] = "CharQteTagRowNameChanged", e[e.CharHitLocal =
                59] = "CharHitLocal", e[e.CharHitRemote = 60] = "CharHitRemote", e[e.CharBeHitLocal = 61] =
            "CharBeHitLocal", e[e.CharHitIncludingVision = 62] = "CharHitIncludingVision", e[e.CharBeHitRemote = 63] =
            "CharBeHitRemote", e[e.CharLimitDodge = 64] = "CharLimitDodge", e[e.CharBeHitAnim = 65] = "CharBeHitAnim",
            e[e.CharBeHitTimeScale = 66] = "CharBeHitTimeScale", e[e.CharShieldChange = 67] = "CharShieldChange", e[e
                .CharAnimBreakPoint = 68] = "CharAnimBreakPoint", e[e.CharBeforeSkillWithTarget = 69] =
            "CharBeforeSkillWithTarget", e[e.CharBeforeSkill = 70] = "CharBeforeSkill", e[e.ConditionDrivenSMTickLock =
                71] = "ConditionDrivenSMTickLock", e[e.CharBeforeInterruptWithTarget = 72] =
            "CharBeforeInterruptWithTarget", e[e.CharGameplayCueChanged = 73] = "CharGameplayCueChanged", e[e
                .CharUseSkill = 74] = "CharUseSkill", e[e.CharUseSkillRemote = 75] = "CharUseSkillRemote", e[e
                .OnSkillEnd = 76] = "OnSkillEnd", e[e.CharStopAllSkills = 77] = "CharStopAllSkills", e[e
                .CharStopGroup1Skill = 78] = "CharStopGroup1Skill", e[e.CharSetShowTarget = 79] = "CharSetShowTarget",
            e[e.CharEndShowTarget = 80] = "CharEndShowTarget", e[e.OnSkillSimulateMontage = 81] =
            "OnSkillSimulateMontage", e[e.OnBeforeSkillSimulateMontage = 82] = "OnBeforeSkillSimulateMontage", e[e
                .OnMultiSkillIdChanged = 83] = "OnMultiSkillIdChanged", e[e.OnMultiSkillEnable = 84] =
            "OnMultiSkillEnable", e[e.CharSwitchControl = 85] = "CharSwitchControl", e[e.CharSkillTargetChanged = 86] =
            "CharSkillTargetChanged", e[e.CharDeleteSkill = 87] = "CharDeleteSkill", e[e.CharResetSkill = 88] =
            "CharResetSkill", e[e.CharInterruptSkill = 89] = "CharInterruptSkill", e[e.CharSkillCountChanged = 90] =
            "CharSkillCountChanged", e[e.CharSkillRemainCdChanged = 91] = "CharSkillRemainCdChanged", e[e
                .CharSkillCdPauseStateChanged = 92] = "CharSkillCdPauseStateChanged", e[e.CharClearSkill = 93] =
            "CharClearSkill", e[e.SpecialSkillLuPaSwitchLockTarget = 94] = "SpecialSkillLuPaSwitchLockTarget", e[e
                .SpecialSkillRebeccaSwitchLockTarget = 95] = "SpecialSkillRebeccaSwitchLockTarget", e[e
                .FuLuoLuoAddDuplicatedEnergy = 96] = "FuLuoLuoAddDuplicatedEnergy", e[e.CharDamage = 97] = "CharDamage",
            e[e.CharKillTarget = 98] = "CharKillTarget", e[e.CharBeKilled = 99] = "CharBeKilled", e[e.CharBeDamage =
                100] = "CharBeDamage", e[e.GlobalCharDamage = 101] = "GlobalCharDamage", e[e
                .FormationPanelUIShowRoleHeal = 102] = "FormationPanelUIShowRoleHeal", e[e.CharPartDamage = 103] =
            "CharPartDamage", e[e.FollowShooterForwardEvent = 104] = "FollowShooterForwardEvent", e[e
                .OnBuffTriggerEvent = 105] = "OnBuffTriggerEvent", e[e.CharAfterFrozenChange = 106] =
            "CharAfterFrozenChange", e[e.CharClimbStartExit = 107] = "CharClimbStartExit", e[e.CharActivateClimbInput =
                108] = "CharActivateClimbInput", e[e.CharClimbJumpCheck = 109] = "CharClimbJumpCheck", e[e
                .CustomMoveSwim = 110] = "CustomMoveSwim", e[e.CustomMoveSlide = 111] = "CustomMoveSlide", e[e
                .CustomMoveSki = 112] = "CustomMoveSki", e[e.CustomMoveRailSlide = 113] = "CustomMoveRailSlide", e[e
                .CustomMoveRide = 114] = "CustomMoveRide", e[e.CustomMoveWalkOnWater = 115] = "CustomMoveWalkOnWater",
            e[e.CustomMoveClimb = 116] = "CustomMoveClimb", e[e.CustomMoveGlide = 117] = "CustomMoveGlide", e[e
                .CustomMovePendulum = 118] = "CustomMovePendulum", e[e.CustomMoveCatapult = 119] = "CustomMoveCatapult",
            e[e.CustomMoveSoar = 120] = "CustomMoveSoar", e[e.CustomMoveRoll = 121] = "CustomMoveRoll", e[e
                .CustomMoveSplineClimb = 122] = "CustomMoveSplineClimb", e[e.CustomMoveFloating = 123] =
            "CustomMoveFloating", e[e.CharTurnBegin = 124] = "CharTurnBegin", e[e.CharTurnEnd = 125] = "CharTurnEnd", e[
                e.PerformMontageStop = 126] = "PerformMontageStop", e[e.CharMovementModeChanged = 127] =
            "CharMovementModeChanged", e[e.CharActivate = 128] = "CharActivate", e[e.CharOnAttrChanged = 129] =
            "CharOnAttrChanged", e[e.CharGravityDirectChanged = 130] = "CharGravityDirectChanged", e[e
                .AnyCharGravityDirectChanged = 131] = "AnyCharGravityDirectChanged", e[e.CharOnRoleDrown = 132] =
            "CharOnRoleDrown", e[e.CharOnRoleDrownInjure = 133] = "CharOnRoleDrownInjure", e[e.CharOnEnergyChanged =
                134] = "CharOnEnergyChanged", e[e.CharOnHealthChanged = 135] = "CharOnHealthChanged", e[e
                .CharOnHealthMaxChanged = 136] = "CharOnHealthMaxChanged", e[e.CharOnElementEnergyChanged = 137] =
            "CharOnElementEnergyChanged", e[e.MonsterBeginBroken = 138] = "MonsterBeginBroken", e[e
                .CharOnUnifiedMoveStateChanged = 139] = "CharOnUnifiedMoveStateChanged", e[e
                .CharOnPositionStateChanged = 140] = "CharOnPositionStateChanged", e[e.CharOnDirectionStateChanged =
                141] = "CharOnDirectionStateChanged", e[e.CharOnPositionSubStateChanged = 142] =
            "CharOnPositionSubStateChanged", e[e.CharSwimStrengthChanged = 143] = "CharSwimStrengthChanged", e[e
                .RoleOnStateInherit = 144] = "RoleOnStateInherit", e[e.CharOnEndPlay = 145] = "CharOnEndPlay", e[e
                .CharOnBuffAddUITexture = 146] = "CharOnBuffAddUITexture", e[e.CharOnBuffAddUIPrefab = 147] =
            "CharOnBuffAddUIPrefab", e[e.CharOnBuffAddUIDamage = 148] = "CharOnBuffAddUIDamage", e[e
                .CharOnBuffAddRoleSideEnergyBar = 149] = "CharOnBuffAddRoleSideEnergyBar", e[e
                .CharOnBuffAddShowMoraleBuffTips = 150] = "CharOnBuffAddShowMoraleBuffTips", e[e
                .SeamlessTravelUIRefresh = 151] = "SeamlessTravelUIRefresh", e[e.CharOnAnimNotifyStateDurationChange =
                152] = "CharOnAnimNotifyStateDurationChange", e[e.CharOnLand = 153] = "CharOnLand", e[e.CharPossessed =
                154] = "CharPossessed", e[e.CharUnpossessed = 155] = "CharUnpossessed", e[e.CharChangeMeshAnim = 156] =
            "CharChangeMeshAnim", e[e.CharRecordOperate = 157] = "CharRecordOperate", e[e.CharInputAction = 158] =
            "CharInputAction", e[e.CharBasePlatformChanged = 159] = "CharBasePlatformChanged", e[e
                .CharHoldingHandsChanged = 160] = "CharHoldingHandsChanged", e[e.CharOnRoleDeadBefore = 161] =
            "CharOnRoleDeadBefore", e[e.CharOnRoleDead = 162] = "CharOnRoleDead", e[e.CharOnRoleDeadTargetSelf = 163] =
            "CharOnRoleDeadTargetSelf", e[e.CharOnRoleDeadEnd = 164] = "CharOnRoleDeadEnd", e[e.OnRevive = 165] =
            "OnRevive", e[e.CharOnRevive = 166] = "CharOnRevive", e[e.OnTeamLivingStateChange = 167] =
            "OnTeamLivingStateChange", e[e.OnShareReviveTimesChange = 168] = "OnShareReviveTimesChange", e[e
                .OnRoleReviveCooldownChange = 169] = "OnRoleReviveCooldownChange", e[e.CharOnSetNewBeHit = 170] =
            "CharOnSetNewBeHit", e[e.OnBattleStateChanged = 171] = "OnBattleStateChanged", e[e.OnChangeWalkOrRun =
            172] = "OnChangeWalkOrRun", e[e.CharOnFallInjure = 173] = "CharOnFallInjure", e[e.ChangeAiTeamLevel = 174] =
            "ChangeAiTeamLevel", e[e.AiHateAddOrRemove = 175] = "AiHateAddOrRemove", e[e.AiInFight = 176] = "AiInFight",
            e[e.AiHateTargetChanged = 177] = "AiHateTargetChanged", e[e.AiTauntAddOrRemove = 178] =
            "AiTauntAddOrRemove", e[e.AiTaskWanderForResetEnd = 179] = "AiTaskWanderForResetEnd", e[e
                .OnRunBehaviorTree = 180] = "OnRunBehaviorTree", e[e.OnAiEnable = 181] = "OnAiEnable", e[e.OnAiDisable =
                182] = "OnAiDisable", e[e.OnBeforeAiDisable = 183] = "OnBeforeAiDisable", e[e.OnPatrolStart = 184] =
            "OnPatrolStart", e[e.OnPatrolPause = 185] = "OnPatrolPause", e[e.OnPatrolResume = 186] = "OnPatrolResume",
            e[e.OnPatrolStop = 187] = "OnPatrolStop", e[e.CloseItemTips = 188] = "CloseItemTips", e[e
                .CreateRoleForwardAnimEnd = 189] = "CreateRoleForwardAnimEnd", e[e.CreateRoleShowInputName = 190] =
            "CreateRoleShowInputName", e[e.GuideFinish = 191] = "GuideFinish", e[e.GuideGroupOpening = 192] =
            "GuideGroupOpening", e[e.GuideGroupFinished = 193] = "GuideGroupFinished", e[e.GuideGroupBreak = 194] =
            "GuideGroupBreak", e[e.GuideGroupRest = 195] = "GuideGroupRest", e[e.GuideFocusNeedUiTabView = 196] =
            "GuideFocusNeedUiTabView", e[e.FinishGuideStepByEvent = 197] = "FinishGuideStepByEvent", e[e
                .GuideTouchIdInject = 198] = "GuideTouchIdInject", e[e.OnRefreshRoleHp = 199] = "OnRefreshRoleHp", e[e
                .BeforeLoadMap = 200] = "BeforeLoadMap", e[e.BeforeTravelMap = 201] = "BeforeTravelMap", e[e
                .EndTravelMap = 202] = "EndTravelMap", e[e.OnEnterTransitionMap = 203] = "OnEnterTransitionMap", e[e
                .SeamlessTravelFinishBeforeShowUI = 204] = "SeamlessTravelFinishBeforeShowUI", e[e.AfterLoadMap = 205] =
            "AfterLoadMap", e[e.ClearWorld = 206] = "ClearWorld", e[e.OnUiManagerClearAsync = 207] =
            "OnUiManagerClearAsync", e[e.WorldDone = 208] = "WorldDone", e[e.WorldDoneAndCloseLoading = 209] =
            "WorldDoneAndCloseLoading", e[e.ChangeMode = 210] = "ChangeMode", e[e.ChangeModeFinish = 211] =
            "ChangeModeFinish", e[e.ChangePerformanceLimitMode = 212] = "ChangePerformanceLimitMode", e[e.PauseGame =
                213] = "PauseGame", e[e.OnInitRole = 214] = "OnInitRole", e[e.OnChangeRole = 215] = "OnChangeRole", e[e
                .OnOtherChangeRole = 216] = "OnOtherChangeRole", e[e.OnChangeRoleCoolDownChanged = 217] =
            "OnChangeRoleCoolDownChanged", e[e.OnBeforeChangeRole = 218] = "OnBeforeChangeRole", e[e.OnRoleGoDown =
            219] = "OnRoleGoDown", e[e.OnRoleGoDownFinish = 220] = "OnRoleGoDownFinish", e[e.OnOtherRoleGoDownFinish =
                221] = "OnOtherRoleGoDownFinish", e[e.OnRoleGoUpEnable = 222] = "OnRoleGoUpEnable", e[e.OnRoleGoUp =
                223] = "OnRoleGoUp", e[e.OnClearFollowData = 224] = "OnClearFollowData", e[e
                .OnRoleGameplayAnimInstChanged = 225] = "OnRoleGameplayAnimInstChanged", e[e.InitArea = 226] =
            "InitArea", e[e.InitStaticEntity = 227] = "InitStaticEntity", e[e.OnManuallyClearStreamingPool = 228] =
            "OnManuallyClearStreamingPool", e[e.OnManuallyResetStreamingPool = 229] = "OnManuallyResetStreamingPool", e[
                e.OnDeadEyeModeTrigger = 230] = "OnDeadEyeModeTrigger", e[e.OnDeadEyeModeShowShooter = 231] =
            "OnDeadEyeModeShowShooter", e[e.OnDeadEyeModeStageChange = 232] = "OnDeadEyeModeStageChange", e[e
                .OnDeadEyeModeFinish = 233] = "OnDeadEyeModeFinish", e[e.DeadEyeModeTargetPointCanLockStateChange =
            234] = "DeadEyeModeTargetPointCanLockStateChange", e[e.DeadEyeModeTargetPointLocked = 235] =
            "DeadEyeModeTargetPointLocked", e[e.DeadEyeModeShootingPerformance = 236] =
            "DeadEyeModeShootingPerformance", e[e.TransportFindPath = 237] = "TransportFindPath", e[e
                .TransportSystemInitDone = 238] = "TransportSystemInitDone", e[e.VehicleMemberBlockByTraceTarget =
            239] = "VehicleMemberBlockByTraceTarget", e[e.ChangeArea = 240] = "ChangeArea", e[e.UpdateAreaView = 241] =
            "UpdateAreaView", e[e.CreateEntity = 242] = "CreateEntity", e[e.CreateEntityFail = 243] =
            "CreateEntityFail", e[e.AddEntity = 244] = "AddEntity", e[e.FixBornLocation = 245] = "FixBornLocation", e[e
                .CharBornFinished = 246] = "CharBornFinished", e[e.PreloadEntityFinished = 247] =
            "PreloadEntityFinished", e[e.RemoveEntity = 248] = "RemoveEntity", e[e.RemoveEntityFromBindGroup = 249] =
            "RemoveEntityFromBindGroup", e[e.EntityOnLandedPush = 250] = "EntityOnLandedPush", e[e.EntityVarUpdate =
                251] = "EntityVarUpdate", e[e.SpawnPlayer = 252] = "SpawnPlayer", e[e.OnUpdateTeamGroupType = 253] =
            "OnUpdateTeamGroupType", e[e.OnBeforeUpdateSceneTeam = 254] = "OnBeforeUpdateSceneTeam", e[e
                .OnUpdateSceneTeam = 255] = "OnUpdateSceneTeam", e[e.OnItemDecompose = 256] = "OnItemDecompose", e[e
                .OnItemLock = 257] = "OnItemLock", e[e.OnItemFuncValueChange = 258] = "OnItemFuncValueChange", e[e
                .OnItemFuncValueBatchChange = 259] = "OnItemFuncValueBatchChange", e[e.OnGetReward = 260] =
            "OnGetReward", e[e.OnReceivePlayerVar = 261] = "OnReceivePlayerVar", e[e.OpenItemInfo = 262] =
            "OpenItemInfo", e[e.CloseItemInfo = 263] = "CloseItemInfo", e[e.BoughtItem = 264] = "BoughtItem", e[e
                .ShopUpdate = 265] = "ShopUpdate", e[e.OnShopInfoResponded = 266] = "OnShopInfoResponded", e[e
                .OnGoodUnlock = 267] = "OnGoodUnlock", e[e.SelectedMail = 268] = "SelectedMail", e[e.PickingAttachment =
                269] = "PickingAttachment", e[e.DeletingMail = 270] = "DeletingMail", e[e.DeletingMailPassively = 271] =
            "DeletingMailPassively", e[e.AddingNewMail = 272] = "AddingNewMail", e[e.SwitchUnfinishedFlag = 273] =
            "SwitchUnfinishedFlag", e[e.CloseMailView = 274] = "CloseMailView", e[e.OnlyCloseMailContentView = 275] =
            "OnlyCloseMailContentView", e[e.SceneBulletOwnerCreated = 276] = "SceneBulletOwnerCreated", e[e
                .BulletCreate = 277] = "BulletCreate", e[e.BulletDestroy = 278] = "BulletDestroy", e[e.BulletHit =
            279] = "BulletHit", e[e.PreBulletCreateFromAnimNotify = 280] = "PreBulletCreateFromAnimNotify", e[e
                .PostBulletCreateFromAnimNotify = 281] = "PostBulletCreateFromAnimNotify", e[e.BulletRebound = 282] =
            "BulletRebound", e[e.BulletHitSpecialCharacter = 283] = "BulletHitSpecialCharacter", e[e.BulletHitAirWall =
                284] = "BulletHitAirWall", e[e.BulletPatternEnvironmentChanged = 285] =
            "BulletPatternEnvironmentChanged", e[e.ScenePlayerChanged = 286] = "ScenePlayerChanged", e[e
                .ScenePlayerLocationChanged = 287] = "ScenePlayerLocationChanged", e[e.ScenePlayerLeaveScene = 288] =
            "ScenePlayerLeaveScene", e[e.ScenePlayerMarkItemStateChange = 289] = "ScenePlayerMarkItemStateChange", e[e
                .MatchTeamFlagChange = 290] = "MatchTeamFlagChange", e[e.LoadingViewProgressSequenceEnd = 291] =
            "LoadingViewProgressSequenceEnd", e[e.LoadingViewOnAfterShow = 292] = "LoadingViewOnAfterShow", e[e
                .DestroyAllUiCameraAnimationHandles = 293] = "DestroyAllUiCameraAnimationHandles", e[e
                .RoleSelectionListUpdate = 294] = "RoleSelectionListUpdate", e[e.SelectRole = 295] = "SelectRole", e[e
                .SelectSkill = 296] = "SelectSkill", e[e.SelectLevelUpItem = 297] = "SelectLevelUpItem", e[e
                .RoleInfoUpdate = 298] = "RoleInfoUpdate", e[e.RoleRefreshAttribute = 299] = "RoleRefreshAttribute", e[e
                .RoleSkillLevelUp = 300] = "RoleSkillLevelUp", e[e.RoleLevelUp = 301] = "RoleLevelUp", e[e
                .RoleLevelUpReceiveItem = 302] = "RoleLevelUpReceiveItem", e[e.RoleBreakUp = 303] = "RoleBreakUp", e[e
                .ActiveRole = 304] = "ActiveRole", e[e.RoleSkinRedDotRefresh = 305] = "RoleSkinRedDotRefresh", e[e
                .HuluSkinRedDotRefresh = 306] = "HuluSkinRedDotRefresh", e[e.RoleOrnamentRedDotRefresh = 307] =
            "RoleOrnamentRedDotRefresh", e[e.MainViewRoleButtonRefreshByRoleOrnament = 308] =
            "MainViewRoleButtonRefreshByRoleOrnament", e[e.MainViewRoleButtonRefreshByRoleSkin = 309] =
            "MainViewRoleButtonRefreshByRoleSkin", e[e.RoleResonUplevel = 310] = "RoleResonUplevel", e[e
                .RoleResonActive = 311] = "RoleResonActive", e[e.RoleResonAnimationSuccess = 312] =
            "RoleResonAnimationSuccess", e[e.RoleResonPlayAnimation = 313] = "RoleResonPlayAnimation", e[e
                .RoleLangCustomRefresh = 314] = "RoleLangCustomRefresh", e[e.CloseRoleView = 315] = "CloseRoleView", e[e
                .SelectedResonanceTab = 316] = "SelectedResonanceTab", e[e.UnSelectedResonanceTab = 317] =
            "UnSelectedResonanceTab", e[e.SwitchRootTabState = 318] = "SwitchRootTabState", e[e.RoleRefreshName = 319] =
            "RoleRefreshName", e[e.RoleSystemChangeRole = 320] = "RoleSystemChangeRole", e[e.RoleSystemDeleteRole =
            321] = "RoleSystemDeleteRole", e[e.OnSelectedRoleChanged = 322] = "OnSelectedRoleChanged", e[e
                .OnRoleMorphTypeChanged = 323] = "OnRoleMorphTypeChanged", e[e.HideVisionTabRole = 324] =
            "HideVisionTabRole", e[e.ChangeResonance = 325] = "ChangeResonance", e[e.OnRoleInternalViewEnter = 326] =
            "OnRoleInternalViewEnter", e[e.OnRoleInternalViewQuit = 327] = "OnRoleInternalViewQuit", e[e
                .AttributeComponentEvent = 328] = "AttributeComponentEvent", e[e.UpdateRoleLevelUpViewData = 329] =
            "UpdateRoleLevelUpViewData", e[e.UpdateRoleResonanceDetailView = 330] = "UpdateRoleResonanceDetailView", e[e
                .UpdateRoleSkillLevelUpView = 331] = "UpdateRoleSkillLevelUpView", e[e.RefreshSkillTreeInfoTabView =
                332] = "RefreshSkillTreeInfoTabView", e[e.SkillTreeRefresh = 333] = "SkillTreeRefresh", e[e
                .RefreshSkillTreeLeftSkillPoint = 334] = "RefreshSkillTreeLeftSkillPoint", e[e.SkillTreeReset = 335] =
            "SkillTreeReset", e[e.SkillTreeClickEmpty = 336] = "SkillTreeClickEmpty", e[e.SkillTreeNodeActive = 337] =
            "SkillTreeNodeActive", e[e.SkillTreeNodeLevelUp = 338] = "SkillTreeNodeLevelUp", e[e
                .OnSkillTreeNodeToggleClick = 339] = "OnSkillTreeNodeToggleClick", e[e.UpdateRoleFavorData = 340] =
            "UpdateRoleFavorData", e[e.UnLockRoleFavorItem = 341] = "UnLockRoleFavorItem", e[e.RoleFavorExpChange =
            342] = "RoleFavorExpChange", e[e.UpdateRoleFavorHintView = 343] = "UpdateRoleFavorHintView", e[e
                .RefreshFunctionOpenView = 344] = "RefreshFunctionOpenView", e[e.ExploreComponentTargetChanged = 345] =
            "ExploreComponentTargetChanged", e[e.UpdateRoleBreachView = 346] = "UpdateRoleBreachView", e[e
                .OnClickSkillLevelUp = 347] = "OnClickSkillLevelUp", e[e.OnClickSkillActive = 348] =
            "OnClickSkillActive", e[e.OnEnterOrExitUltraSkill = 349] = "OnEnterOrExitUltraSkill", e[e.OnRoleSkinChange =
                350] = "OnRoleSkinChange", e[e.OnRoleSkinSubViewShow = 351] = "OnRoleSkinSubViewShow", e[e
                .OnInteractionWaterTypeChange = 352] = "OnInteractionWaterTypeChange", e[e
                .OnRoleBackgroundMusicEnabledChanged = 353] = "OnRoleBackgroundMusicEnabledChanged", e[e
                .OnCurTrialRoleGroupChanged = 354] = "OnCurTrialRoleGroupChanged", e[e.OnGroupTrialRoleChanged = 355] =
            "OnGroupTrialRoleChanged", e[e.OnRoleSkillBranchChanged = 356] = "OnRoleSkillBranchChanged", e[e
                .OnSkillShowTagToggleChanged = 357] = "OnSkillShowTagToggleChanged", e[e.WeaponLevelUp = 358] =
            "WeaponLevelUp", e[e.WeaponLevelUpReceiveItem = 359] = "WeaponLevelUpReceiveItem", e[e.WeaponCanGoBreach =
                360] = "WeaponCanGoBreach", e[e.WeaponBreakUp = 361] = "WeaponBreakUp", e[e.WeaponRoleEquipChanged =
                362] = "WeaponRoleEquipChanged", e[e.WeaponRoleLevelUp = 363] = "WeaponRoleLevelUp", e[e
                .WeaponRoleBreakUp = 364] = "WeaponRoleBreakUp", e[e.WeaponItemClick = 365] = "WeaponItemClick", e[e
                .WeaponEmptyClick = 366] = "WeaponEmptyClick", e[e.WeaponSortClick = 367] = "WeaponSortClick", e[e
                .WeaponMaterialPropClick = 368] = "WeaponMaterialPropClick", e[e.EquipWeapon = 369] = "EquipWeapon", e[e
                .ContrastWeapon = 370] = "ContrastWeapon", e[e.WeaponResonanceSuccess = 371] = "WeaponResonanceSuccess",
            e[e.ReConnectBegin = 372] = "ReConnectBegin", e[e.ReConnectFail = 373] = "ReConnectFail", e[e
                .CanNotReConnect = 374] = "CanNotReConnect", e[e.ReConnectSuccess = 375] = "ReConnectSuccess", e[e
                .BackLoginView = 376] = "BackLoginView", e[e.LogOut = 377] = "LogOut", e[e.ExitGamePush = 378] =
            "ExitGamePush", e[e.NetWorkMaskRpcAdd = 379] = "NetWorkMaskRpcAdd", e[e.NetWorkMaskRpcRemove = 380] =
            "NetWorkMaskRpcRemove", e[e.OnAimStateChanged = 381] = "OnAimStateChanged", e[e.OnPhantomInputDataUpdate =
                382] = "OnPhantomInputDataUpdate", e[e.OpenDragonPoolView = 383] = "OpenDragonPoolView", e[e
                .UpdateDragonPoolView = 384] = "UpdateDragonPoolView", e[e.LoadMapTileFinish = 385] =
            "LoadMapTileFinish", e[e.MapOpenFogChange = 386] = "MapOpenFogChange", e[e.MapOpenFogFullUpdate = 387] =
            "MapOpenFogFullUpdate", e[e.MapAreaDarkShow = 388] = "MapAreaDarkShow", e[e.WorldMapSecondaryUiClosed =
            389] = "WorldMapSecondaryUiClosed", e[e.WorldMapSecondaryUiOpened = 390] = "WorldMapSecondaryUiOpened", e[e
                .BlackScreenFadeOnPlotToWorldMap = 391] = "BlackScreenFadeOnPlotToWorldMap", e[e.MarkMenuClickItem =
                392] = "MarkMenuClickItem", e[e.TrackMenuClickItem = 393] = "TrackMenuClickItem", e[e
                .RefreshMenuSetting = 394] = "RefreshMenuSetting", e[e.OnGameplaySettingsSet = 395] =
            "OnGameplaySettingsSet", e[e.ModelReady = 396] = "ModelReady", e[e.MapReplaceMarkResponse = 397] =
            "MapReplaceMarkResponse", e[e.CreateMapMark = 398] = "CreateMapMark", e[e.CreateTempMapMark = 399] =
            "CreateTempMapMark", e[e.AddMapMark = 400] = "AddMapMark", e[e.RemoveMapMark = 401] = "RemoveMapMark", e[e
                .TrackMapMark = 402] = "TrackMapMark", e[e.MarkHideState = 403] = "MarkHideState", e[e
                .OnMapMarkTaskComplete = 404] = "OnMapMarkTaskComplete", e[e.UnlockTeleport = 405] = "UnlockTeleport",
            e[e.TrackMark = 406] = "TrackMark", e[e.UnTrackMark = 407] = "UnTrackMark", e[e.OnMarkItemTrackStateChange =
                408] = "OnMarkItemTrackStateChange", e[e.ClearTrackMark = 409] = "ClearTrackMark", e[e
                .MarkForceVisibleChanged = 410] = "MarkForceVisibleChanged", e[e.UpdateTrackTarget = 411] =
            "UpdateTrackTarget", e[e.SetTrackMarkOccupied = 412] = "SetTrackMarkOccupied", e[e.TeleportComplete = 413] =
            "TeleportComplete", e[e.TeleportChangeLocation = 414] = "TeleportChangeLocation", e[e.TeleportStart = 415] =
            "TeleportStart", e[e.TeleportStartEntity = 416] = "TeleportStartEntity", e[e.TeleportOpenLoadingEnd = 417] =
            "TeleportOpenLoadingEnd", e[e.SetFightDtTypeForDebug = 418] = "SetFightDtTypeForDebug", e[e
                .OnEnterDailyQuestNotifyRange = 419] = "OnEnterDailyQuestNotifyRange", e[e.OnEnterNearbyTrackRange =
                420] = "OnEnterNearbyTrackRange", e[e.OnLeaveNearbyTrackRange = 421] = "OnLeaveNearbyTrackRange", e[e
                .RemoveNearbyTrack = 422] = "RemoveNearbyTrack", e[e.UpdateNearbyTrackTag = 423] =
            "UpdateNearbyTrackTag", e[e.OnUpdateNearbyEnable = 424] = "OnUpdateNearbyEnable", e[e
                .OnUpdateCompassActive = 425] = "OnUpdateCompassActive", e[e.WorldMapViewOpened = 426] =
            "WorldMapViewOpened", e[e.WorldMapPointerDown = 427] = "WorldMapPointerDown", e[e.WorldMapPointerDrag =
            428] = "WorldMapPointerDrag", e[e.WorldMapJoystickMoveForward = 429] = "WorldMapJoystickMoveForward", e[e
                .WorldMapJoystickMoveRight = 430] = "WorldMapJoystickMoveRight", e[e.WorldMapFocusPlayer = 431] =
            "WorldMapFocusPlayer", e[e.WorldMapShowTrackList = 432] = "WorldMapShowTrackList", e[e.WorldMapDragInertia =
                433] = "WorldMapDragInertia", e[e.WorldMapPointerUp = 434] = "WorldMapPointerUp", e[e
                .WorldMapFingerExpandClose = 435] = "WorldMapFingerExpandClose", e[e.WorldMapWheelAxisInput = 436] =
            "WorldMapWheelAxisInput", e[e.WorldMapHandleTriggerAxisInput = 437] = "WorldMapHandleTriggerAxisInput", e[e
                .WorldMapZoomBtnInput = 438] = "WorldMapZoomBtnInput", e[e.WorldMapPositionChanged = 439] =
            "WorldMapPositionChanged", e[e.WorldMapUpdateMultiMap = 440] = "WorldMapUpdateMultiMap", e[e
                .MoveWorldMapToPosition = 441] = "MoveWorldMapToPosition", e[e.TaskRangeTrackStateChange = 442] =
            "TaskRangeTrackStateChange", e[e.RangeTrackStateChanged = 443] = "RangeTrackStateChanged", e[e
                .GetAreaProgress = 444] = "GetAreaProgress", e[e.PlaySoundTrackEffect = 445] = "PlaySoundTrackEffect",
            e[e.WorldMapNavigate = 446] = "WorldMapNavigate", e[e.WorldMapFirstNavigateSelect = 447] =
            "WorldMapFirstNavigateSelect", e[e.WorldMapSecondNavigateSelect = 448] = "WorldMapSecondNavigateSelect", e[e
                .WorldMapFocalMarkItem = 449] = "WorldMapFocalMarkItem", e[e.ChangeWorldMap = 450] = "ChangeWorldMap",
            e[e.WorldMapBeforeChangeMap = 451] = "WorldMapBeforeChangeMap", e[e.WorldMapAfterChangeMap = 452] =
            "WorldMapAfterChangeMap", e[e.WorldMapOpenedForQuestMapFocus = 453] = "WorldMapOpenedForQuestMapFocus", e[e
                .EnterAreaNotify = 454] = "EnterAreaNotify", e[e.MiniMapForceUpdate = 455] = "MiniMapForceUpdate", e[e
                .MultiMapUnlockChanged = 456] = "MultiMapUnlockChanged", e[e.MapAreaShowClickArea = 457] =
            "MapAreaShowClickArea", e[e.MapExploreDetailItemClick = 458] = "MapExploreDetailItemClick", e[e
                .OnUpdateExploreProgressBar = 459] = "OnUpdateExploreProgressBar", e[e.OnUpdateGravityBtn = 460] =
            "OnUpdateGravityBtn", e[e.OnMarkTopRightIconUpdate = 461] = "OnMarkTopRightIconUpdate", e[e
                .WorldMapActivityListDataUpdate = 462] = "WorldMapActivityListDataUpdate", e[e
                .WorldMapExtraMarkTypeVisibleChange = 463] = "WorldMapExtraMarkTypeVisibleChange", e[e
                .OpenExtraUiFromMap = 464] = "OpenExtraUiFromMap", e[e.WorldMapPanelHudVisibleChanged = 465] =
            "WorldMapPanelHudVisibleChanged", e[e.OnWorldMapClose = 466] = "OnWorldMapClose", e[e
                .SetWorldMapCursorButtonVisible = 467] = "SetWorldMapCursorButtonVisible", e[e.UpdatePlotSubtitle =
            468] = "UpdatePlotSubtitle", e[e.ShowPlotSubtitleOptions = 469] = "ShowPlotSubtitleOptions", e[e
                .UpdatePlotCenterText = 470] = "UpdatePlotCenterText", e[e.UpdatePortraitVisible = 471] =
            "UpdatePortraitVisible", e[e.OnStartFlow = 472] = "OnStartFlow", e[e.PlotNetworkStart = 473] =
            "PlotNetworkStart", e[e.PlotNetworkEnd = 474] = "PlotNetworkEnd", e[e.OnExecuteAfterSetPlotMode = 475] =
            "OnExecuteAfterSetPlotMode", e[e.PlotConfigChanged = 476] = "PlotConfigChanged", e[e.PlotDoingTextShow =
                477] = "PlotDoingTextShow", e[e.ClearPlotSubtitle = 478] = "ClearPlotSubtitle", e[e.HidePlotUi = 479] =
            "HidePlotUi", e[e.PlotInteractViewOpen = 480] = "PlotInteractViewOpen", e[e.TriggerPlotInteraction = 481] =
            "TriggerPlotInteraction", e[e.TriggerBlackSequence = 482] = "TriggerBlackSequence", e[e
                .OnBlackFadeScreenStart = 483] = "OnBlackFadeScreenStart", e[e.OnBlackFadeScreenFinish = 484] =
            "OnBlackFadeScreenFinish", e[e.EnableInteractPlot = 485] = "EnableInteractPlot", e[e.EnableSkipPlot = 486] =
            "EnableSkipPlot", e[e.PlotSequencePlay = 487] = "PlotSequencePlay", e[e.PlotSequenceStarted = 488] =
            "PlotSequenceStarted", e[e.PlotSequenceEnd = 489] = "PlotSequenceEnd", e[e.HangPlotViewHud = 490] =
            "HangPlotViewHud", e[e.UpdatePlotUiParam = 491] = "UpdatePlotUiParam", e[e.PlotViewChange = 492] =
            "PlotViewChange", e[e.PlotViewBgFadePhoto = 493] = "PlotViewBgFadePhoto", e[e.PlotViewBgFadeBlackScreen =
                494] = "PlotViewBgFadeBlackScreen", e[e.PlotStartShowTalk = 495] = "PlotStartShowTalk", e[e
                .PlotEndShowTalk = 496] = "PlotEndShowTalk", e[e.PlotShowTalk = 497] = "PlotShowTalk", e[e
                .PlotEnableControlView = 498] = "PlotEnableControlView", e[e.PlayPlotSpine = 499] = "PlayPlotSpine", e[e
                .FiniteSpineEnd = 500] = "FiniteSpineEnd", e[e.PrewarFormationChanged = 501] = "PrewarFormationChanged",
            e[e.PrewarReadyChanged = 502] = "PrewarReadyChanged", e[e.DissolvePrewar = 503] = "DissolvePrewar", e[e
                .SceneStepGroupChanged = 504] = "SceneStepGroupChanged", e[e.InstanceStepChanged = 505] =
            "InstanceStepChanged", e[e.InstanceEnterCountChanged = 506] = "InstanceEnterCountChanged", e[e
                .InstanceEntranceUnlock = 507] = "InstanceEntranceUnlock", e[e.EnterInstanceDungeon = 508] =
            "EnterInstanceDungeon", e[e.EnterInstanceDungeonFail = 509] = "EnterInstanceDungeonFail", e[e
                .LeaveInstanceDungeon = 510] = "LeaveInstanceDungeon", e[e.DungeonGuideChange = 511] =
            "DungeonGuideChange", e[e.LeaveInstanceDungeonConfirm = 512] = "LeaveInstanceDungeonConfirm", e[e
                .LeaveInstanceExternalConfirm = 513] = "LeaveInstanceExternalConfirm", e[e.LeaveInstanceExternalCancel =
                514] = "LeaveInstanceExternalCancel", e[e.OnRefreshInstancedRecommendLevel = 515] =
            "OnRefreshInstancedRecommendLevel", e[e.OnDungeonFinish = 516] = "OnDungeonFinish", e[e.OnSelectInstance =
                517] = "OnSelectInstance", e[e.OnSelectInstanceIdChallenge = 518] = "OnSelectInstanceIdChallenge", e[e
                .OnChallengeInstanceRedDot = 519] = "OnChallengeInstanceRedDot", e[e.CloseInstanceEntrancePositively =
                520] = "CloseInstanceEntrancePositively", e[e.OnRefreshEditBattleRoleSlotData = 521] =
            "OnRefreshEditBattleRoleSlotData", e[e.OnRefreshEditBattleRoleReady = 522] = "OnRefreshEditBattleRoleReady",
            e[e.EntityVisionSkillChanged = 523] = "EntityVisionSkillChanged", e[e.EntityVisionPosChanged = 524] =
            "EntityVisionPosChanged", e[e.GetAllVisionSkill = 525] = "GetAllVisionSkill", e[e.ActivateAbilityVision =
                526] = "ActivateAbilityVision", e[e.EndVisionSkill = 527] = "EndVisionSkill", e[e.ExploreVisionSkill =
                528] = "ExploreVisionSkill", e[e.VisionMorphBegin = 529] = "VisionMorphBegin", e[e.VisionMorphEnd =
            530] = "VisionMorphEnd", e[e.VisionMorphInterrupt = 531] = "VisionMorphInterrupt", e[e
                .AddExploreVisionSkill = 532] = "AddExploreVisionSkill", e[e.ChangeVisionSkillByTab = 533] =
            "ChangeVisionSkillByTab", e[e.ChangeVisionSimplyState = 534] = "ChangeVisionSimplyState", e[e
                .VisionSkinViewClose = 535] = "VisionSkinViewClose", e[e.ChangeCalabashCollectSimplyState = 536] =
            "ChangeCalabashCollectSimplyState", e[e.SelectedPhantom = 537] = "SelectedPhantom", e[e.CheckNewUnlock =
                538] = "CheckNewUnlock", e[e.PhantomEquip = 539] = "PhantomEquip", e[e.PhantomEquipError = 540] =
            "PhantomEquipError", e[e.VisionFilterMonster = 541] = "VisionFilterMonster", e[e.OnRolePropUpdate = 542] =
            "OnRolePropUpdate", e[e.RefreshVisionIntensifyViewBackBtnState = 543] =
            "RefreshVisionIntensifyViewBackBtnState", e[e.OnClickVisionIntensifyItemJump = 544] =
            "OnClickVisionIntensifyItemJump", e[e.VisionIntensifyTabOpen = 545] = "VisionIntensifyTabOpen", e[e
                .OnVisionLevelUpMaterialPutInModeChange = 546] = "OnVisionLevelUpMaterialPutInModeChange", e[e
                .OnVisionLevelUpIdentifyChange = 547] = "OnVisionLevelUpIdentifyChange", e[e
                .PhantomPersonalSkillActive = 548] = "PhantomPersonalSkillActive", e[e
                .PhantomEquipWithSourceAndTargetPos = 549] = "PhantomEquipWithSourceAndTargetPos", e[e
                .PhantomCostInsufficient = 550] = "PhantomCostInsufficient", e[e.PhantomExpPreviewChange = 551] =
            "PhantomExpPreviewChange", e[e.PhantomLevelUp = 552] = "PhantomLevelUp", e[e.PhantomLevelUpWithId = 553] =
            "PhantomLevelUpWithId", e[e.PhantomLevelUpReceiveItem = 554] = "PhantomLevelUpReceiveItem", e[e
                .CloseSubPhantomView = 555] = "CloseSubPhantomView", e[e.PhantomBreach = 556] = "PhantomBreach", e[e
                .PhantomBreachPreview = 557] = "PhantomBreachPreview", e[e.PhantomDecomposePreview = 558] =
            "PhantomDecomposePreview", e[e.PhantomDecompose = 559] = "PhantomDecompose", e[e.PhantomMaxLevelSkip =
            560] = "PhantomMaxLevelSkip", e[e.HideDelFettersText = 561] = "HideDelFettersText", e[e
                .PhantomRecommendResponse = 562] = "PhantomRecommendResponse", e[e.ClosePhantomSkillTips = 563] =
            "ClosePhantomSkillTips", e[e.OnPhantomItemUpdate = 564] = "OnPhantomItemUpdate", e[e.OnPhantomSlotUpdate =
                565] = "OnPhantomSlotUpdate", e[e.OnPhantomEnableStateChange = 566] = "OnPhantomEnableStateChange", e[e
                .OnVisionIdentify = 567] = "OnVisionIdentify", e[e.OnVisionIdentifyWithId = 568] =
            "OnVisionIdentifyWithId", e[e.OnVisionIdentifyDoAnimation = 569] = "OnVisionIdentifyDoAnimation", e[e
                .RefreshVisionIdentifyRedPoint = 570] = "RefreshVisionIdentifyRedPoint", e[e
                .RefreshVisionLevelUpSettingRedPoint = 571] = "RefreshVisionLevelUpSettingRedPoint", e[e
                .RefreshVisionEquipRedPoint = 572] = "RefreshVisionEquipRedPoint", e[e.JumpToCalabashCollect = 573] =
            "JumpToCalabashCollect", e[e.JumpToPhantomBattleFettersTabView = 574] = "JumpToPhantomBattleFettersTabView",
            e[e.OnVisionSkinEquip = 575] = "OnVisionSkinEquip", e[e.RedDotRefreshCalabash = 576] =
            "RedDotRefreshCalabash", e[e.HasCalabashExp = 577] = "HasCalabashExp", e[e.CloseUpgradeCalabashView = 578] =
            "CloseUpgradeCalabashView", e[e.CloseCalabashExpAddView = 579] = "CloseCalabashExpAddView", e[e
                .ShowCalabashControllerView = 580] = "ShowCalabashControllerView", e[e.GetCalabashRewardSuccess = 581] =
            "GetCalabashRewardSuccess", e[e.ShowCalabashUnlockItemTips = 582] = "ShowCalabashUnlockItemTips", e[e
                .GetCalabashReward = 583] = "GetCalabashReward", e[e.SelectDirectionalFusionTarget = 584] =
            "SelectDirectionalFusionTarget", e[e.PhantomDirectRefiningWeeklyReset = 585] =
            "PhantomDirectRefiningWeeklyReset", e[e.CalabashLevelUpdate = 586] = "CalabashLevelUpdate", e[e
                .CalabashEnterInternalView = 587] = "CalabashEnterInternalView", e[e.CalabashQuitInternalView = 588] =
            "CalabashQuitInternalView", e[e.OnVisionRecoveryResult = 589] = "OnVisionRecoveryResult", e[e
                .OnVisionRecoveryBatchResult = 590] = "OnVisionRecoveryBatchResult", e[e.OnVisionRecoveryStorage =
            591] = "OnVisionRecoveryStorage", e[e.OnVisionRefineStorage = 592] = "OnVisionRefineStorage", e[e
                .OnVisionRefineResult = 593] = "OnVisionRefineResult", e[e.OnVisionRefineBatchMainResult = 594] =
            "OnVisionRefineBatchMainResult", e[e.OnVisionRefineSubPreviewResult = 595] =
            "OnVisionRefineSubPreviewResult", e[e.OnVisionRefineSubResult = 596] = "OnVisionRefineSubResult", e[e
                .OnVisionRefineSubNeedAck = 597] = "OnVisionRefineSubNeedAck", e[e.OnVisionGroupDataUpdate = 598] =
            "OnVisionGroupDataUpdate", e[e.OnVisionGroupDataAdd = 599] = "OnVisionGroupDataAdd", e[e
                .OnVisionGroupDataToTop = 600] = "OnVisionGroupDataToTop", e[e.OnVisionGroupDataDelete = 601] =
            "OnVisionGroupDataDelete", e[e.OnVisionGroupDataChangeName = 602] = "OnVisionGroupDataChangeName", e[e
                .OnRefreshCalabashTabShowState = 603] = "OnRefreshCalabashTabShowState", e[e.OnSetPartStateVisible =
                604] = "OnSetPartStateVisible", e[e.ShowHUD = 605] = "ShowHUD", e[e.HideHUD = 606] = "HideHUD", e[e
                .OnGetPlayerBasicInfo = 607] = "OnGetPlayerBasicInfo", e[e.OnLoadedNewFlagConfig = 608] =
            "OnLoadedNewFlagConfig", e[e.OnPlayerLevelChanged = 609] = "OnPlayerLevelChanged", e[e.OnPlayerExpChanged =
                610] = "OnPlayerExpChanged", e[e.OnLevelUpLevelRefresh = 611] = "OnLevelUpLevelRefresh", e[e
                .OnLevelUpExpRefresh = 612] = "OnLevelUpExpRefresh", e[e.OnLevelUpShowLevelOnly = 613] =
            "OnLevelUpShowLevelOnly", e[e.SelectFilterMultiple = 614] = "SelectFilterMultiple", e[e.SelectFilterSingle =
                615] = "SelectFilterSingle", e[e.SelectSort = 616] = "SelectSort", e[e.OnLevelPlayStateNotify = 617] =
            "OnLevelPlayStateNotify", e[e.OnEnterLevelPlayNotify = 618] = "OnEnterLevelPlayNotify", e[e
                .OnLeaveLevelPlayNotify = 619] = "OnLeaveLevelPlayNotify", e[e.OnSceneItemHit = 620] = "OnSceneItemHit",
            e[e.OnSceneItemHitByHitData = 621] = "OnSceneItemHitByHitData", e[e.OnSceneItemEntityHit = 622] =
            "OnSceneItemEntityHit", e[e.OnSceneItemEntityHitByHitActorData = 623] =
            "OnSceneItemEntityHitByHitActorData", e[e.OnSceneItemEntityHitAlways = 624] = "OnSceneItemEntityHitAlways",
            e[e.OnAnySceneItemEntityHit = 625] = "OnAnySceneItemEntityHit", e[e.OnAnySceneItemDurabilityChange = 626] =
            "OnAnySceneItemDurabilityChange", e[e.OnSceneItemDurabilityChange = 627] = "OnSceneItemDurabilityChange", e[
                e.OnEnableSceneItemDurabilityUI = 628] = "OnEnableSceneItemDurabilityUI", e[e
                .OnSceneItemSwitchMoveControl = 629] = "OnSceneItemSwitchMoveControl", e[e.UpdateSceneItemState = 630] =
            "UpdateSceneItemState", e[e.OnSceneItemDurabilityEmpty = 631] = "OnSceneItemDurabilityEmpty", e[e
                .OnSceneItemStateChange = 632] = "OnSceneItemStateChange", e[e.OnSceneItemStatePreChange = 633] =
            "OnSceneItemStatePreChange", e[e.OnSceneItemStatePreChangeInSequence = 634] =
            "OnSceneItemStatePreChangeInSequence", e[e.OnSceneItemCameraAlertStateChange = 635] =
            "OnSceneItemCameraAlertStateChange", e[e.OnEntityConcealedChange = 636] = "OnEntityConcealedChange", e[e
                .OnEntityNameChanged = 637] = "OnEntityNameChanged", e[e.OnTimeTrackControlUpdate = 638] =
            "OnTimeTrackControlUpdate", e[e.OnSceneInteractionLoadCompleted = 639] = "OnSceneInteractionLoadCompleted",
            e[e.OnSceneInteractionLoadCompletedNew = 640] = "OnSceneInteractionLoadCompletedNew", e[e
                .OnSceneInteractionShowCompleted = 641] = "OnSceneInteractionShowCompleted", e[e
                .OnSceneInteractionHideCompleted = 642] = "OnSceneInteractionHideCompleted", e[e
                .OnSceneInteractionAllEffectPlaying = 643] = "OnSceneInteractionAllEffectPlaying", e[e
                .OnSceneInteractionSequencePlay = 644] = "OnSceneInteractionSequencePlay", e[e
                .OnSceneInteractionSequenceOver = 645] = "OnSceneInteractionSequenceOver", e[e
                .OnSceneItemVisionCaptureAdd = 646] = "OnSceneItemVisionCaptureAdd", e[e
                .OnSceneItemVisionCaptureRemove = 647] = "OnSceneItemVisionCaptureRemove", e[e
                .OnSceneItemVisionCaptureAddFinish = 648] = "OnSceneItemVisionCaptureAddFinish", e[e.ShowItemTips =
            649] = "ShowItemTips", e[e.OnInputDistributeTagChanged = 650] = "OnInputDistributeTagChanged", e[e
                .OnDeviceLangChange = 651] = "OnDeviceLangChange", e[e.ForceReleaseInput = 652] = "ForceReleaseInput",
            e[e.GuideLimitActionInput = 653] = "GuideLimitActionInput", e[e.OnFormationPlayLevelUp = 654] =
            "OnFormationPlayLevelUp", e[e.OnFormationPlayRevive = 655] = "OnFormationPlayRevive", e[e.OnItemUse = 656] =
            "OnItemUse", e[e.OnSpecialItemUse = 657] = "OnSpecialItemUse", e[e.OnLevelTagChanged = 658] =
            "OnLevelTagChanged", e[e.OnGlobalGameplayTagChanged = 659] = "OnGlobalGameplayTagChanged", e[e
                .LevelEventTriggerExit = 660] = "LevelEventTriggerExit", e[e.OnLevelPlayStateChange = 661] =
            "OnLevelPlayStateChange", e[e.OnLevelPlayCompleteNumberChange = 662] = "OnLevelPlayCompleteNumberChange", e[
                e.TodTimeChange = 663] = "TodTimeChange", e[e.DayStateChange = 664] = "DayStateChange", e[e.CrossDay =
                665] = "CrossDay", e[e.CrossDayZone = 666] = "CrossDayZone", e[e.CrossHour = 667] = "CrossHour", e[e
                .ClickTimeItem = 668] = "ClickTimeItem", e[e.OnSelectTimeItem = 669] = "OnSelectTimeItem", e[e
                .AdjustTime = 670] = "AdjustTime", e[e.AdjustTimeInAnim = 671] = "AdjustTimeInAnim", e[e
                .PowerShopReady = 672] = "PowerShopReady", e[e.OnPowerChanged = 673] = "OnPowerChanged", e[e
                .OnPowerChangedWithId = 674] = "OnPowerChangedWithId", e[e.OnHonamiStoryBackpackUpdate = 675] =
            "OnHonamiStoryBackpackUpdate", e[e.OnHonamiStoryLifeSupportLevelUp = 676] =
            "OnHonamiStoryLifeSupportLevelUp", e[e.OnHonamiStoryLeaveButtonUpdate = 677] =
            "OnHonamiStoryLeaveButtonUpdate", e[e.OnHonamiStoryPowerLevelUpdate = 678] =
            "OnHonamiStoryPowerLevelUpdate", e[e.OnHonamiStoryTechNodeLevelUpdate = 679] =
            "OnHonamiStoryTechNodeLevelUpdate", e[e.OnHonamiStoryItemCollectGetReward = 680] =
            "OnHonamiStoryItemCollectGetReward", e[e.OnHonamiStoryMascotRewardReceive = 681] =
            "OnHonamiStoryMascotRewardReceive", e[e.OnHonamiStoryAreaSecretRewardReceive = 682] =
            "OnHonamiStoryAreaSecretRewardReceive", e[e.OnHonamiStoryInstInfoUpdate = 683] =
            "OnHonamiStoryInstInfoUpdate", e[e.OnHonamiStoryPollutionUpdate = 684] = "OnHonamiStoryPollutionUpdate", e[e
                .OnHonamiScanMarkInfoUpdate = 685] = "OnHonamiScanMarkInfoUpdate", e[e.OnHonamiStoryPickUpAutoEquip =
                686] = "OnHonamiStoryPickUpAutoEquip", e[e.OnHonamiStorySortSuccess = 687] = "OnHonamiStorySortSuccess",
            e[e.OnHonamiStorySkillDescModeChange = 688] = "OnHonamiStorySkillDescModeChange", e[e
                .OnHonamiStoryBackpackClickWeapon = 689] = "OnHonamiStoryBackpackClickWeapon", e[e
                .OnHonamiStorySetVisible = 690] = "OnHonamiStorySetVisible", e[e.OnGamePlayCdChanged = 691] =
            "OnGamePlayCdChanged", e[e.InsertFloatTips = 692] = "InsertFloatTips", e[e.RemoveFloatTips = 693] =
            "RemoveFloatTips", e[e.OriginWorldLevelUp = 694] = "OriginWorldLevelUp", e[e.CurWorldLevelChange = 695] =
            "CurWorldLevelChange", e[e.WorldLevelUpViewRefresh = 696] = "WorldLevelUpViewRefresh", e[e
                .OnShowMouseCursor = 697] = "OnShowMouseCursor", e[e.RefreshCursor = 698] = "RefreshCursor", e[e
                .MoveCursorToRightDown = 699] = "MoveCursorToRightDown", e[e.InputDistribute = 700] = "InputDistribute",
            e[e.OnRefreshJoinTeamRole = 701] = "OnRefreshJoinTeamRole", e[e.LoadLguiEventSystemActor = 702] =
            "LoadLguiEventSystemActor", e[e.InitializeLguiEventSystemActor = 703] = "InitializeLguiEventSystemActor", e[
                e.DestroyLguiEventSystemActor = 704] = "DestroyLguiEventSystemActor", e[e.OnUseBuffItem = 705] =
            "OnUseBuffItem", e[e.OnEquipBuffItemUpdate = 706] = "OnEquipBuffItemUpdate", e[e.UpdateQuestDetails = 707] =
            "UpdateQuestDetails", e[e.UpdateQuestListAndDetails = 708] = "UpdateQuestListAndDetails", e[e
                .UpdateRoleQuestDetails = 709] = "UpdateRoleQuestDetails", e[e.QuestUpdateInfoAdd = 710] =
            "QuestUpdateInfoAdd", e[e.AddInteractOptionByAction = 711] = "AddInteractOptionByAction", e[e
                .RemoveInteractOptionByAction = 712] = "RemoveInteractOptionByAction", e[e.OnQuestStateChange = 713] =
            "OnQuestStateChange", e[e.OnQuestFinishListNotify = 714] = "OnQuestFinishListNotify", e[e
                .OnQuestRedDotStateChange = 715] = "OnQuestRedDotStateChange", e[e.OnQuestFinishProtocolEnd = 716] =
            "OnQuestFinishProtocolEnd", e[e.OnRoleQuestAccept = 717] = "OnRoleQuestAccept", e[e.OnRoleQuestPointChange =
                718] = "OnRoleQuestPointChange", e[e.OnRoleQuestNewUnlock = 719] = "OnRoleQuestNewUnlock", e[e
                .OnAddNewQuest = 720] = "OnAddNewQuest", e[e.OnNavigationQuest = 721] = "OnNavigationQuest", e[e
                .ActivityQuestCountdownEnd = 722] = "ActivityQuestCountdownEnd", e[e.OnQuestStageNameChange = 723] =
            "OnQuestStageNameChange", e[e.FocusQuestChange = 724] = "FocusQuestChange", e[e
                .LevelGamePlayPrepareCountDownEnd = 725] = "LevelGamePlayPrepareCountDownEnd", e[e
                .GeneralLogicTreeWakeUp = 726] = "GeneralLogicTreeWakeUp", e[e.OnLogicTreeNodeStatusChange = 727] =
            "OnLogicTreeNodeStatusChange", e[e.OnLogicTreeChildQuestNodeStatusChange = 728] =
            "OnLogicTreeChildQuestNodeStatusChange", e[e.AfterLogicTreeChildQuestNodeStatusChange = 729] =
            "AfterLogicTreeChildQuestNodeStatusChange", e[e.OnLogicTreeNodeProgressChange = 730] =
            "OnLogicTreeNodeProgressChange", e[e.GeneralLogicTreeTimerInfoChanged = 731] =
            "GeneralLogicTreeTimerInfoChanged", e[e.OnLogicTreeTrackUpdate = 732] = "OnLogicTreeTrackUpdate", e[e
                .CurTrackQuestUnTrackedCheck = 733] = "CurTrackQuestUnTrackedCheck", e[e.OnLogicTreeTimerTick = 734] =
            "OnLogicTreeTimerTick", e[e.GeneralLogicTreeStartShowTrackText = 735] =
            "GeneralLogicTreeStartShowTrackText", e[e.GeneralLogicTreeUpdateShowTrackText = 736] =
            "GeneralLogicTreeUpdateShowTrackText", e[e.GeneralLogicTreeEndShowTrackText = 737] =
            "GeneralLogicTreeEndShowTrackText", e[e.TearDownGeneralLogicTree = 738] = "TearDownGeneralLogicTree", e[e
                .GeneralLogicTreeSuspend = 739] = "GeneralLogicTreeSuspend", e[e.GeneralLogicTreeCancelSuspend = 740] =
            "GeneralLogicTreeCancelSuspend", e[e.GeneralLogicTreePrepareRollback = 741] =
            "GeneralLogicTreePrepareRollback", e[e.GeneralLogicTreePrepareRollbackFinish = 742] =
            "GeneralLogicTreePrepareRollbackFinish", e[e.GeneralLogicTreeRemovePrepareRollbackNode = 743] =
            "GeneralLogicTreeRemovePrepareRollbackNode", e[e.GeneralLogicTreeRollbackWaitingUpdate = 744] =
            "GeneralLogicTreeRollbackWaitingUpdate", e[e.GeneralLogicTreeEntityInteractFinished = 745] =
            "GeneralLogicTreeEntityInteractFinished", e[e.GeneralLogicTreeEntityKilled = 746] =
            "GeneralLogicTreeEntityKilled", e[e.GeneralLogicTreeAddTag = 747] = "GeneralLogicTreeAddTag", e[e
                .GeneralLogicTreeRemoveTag = 748] = "GeneralLogicTreeRemoveTag", e[e.GeneralLogicTreeViewForceRefresh =
                749] = "GeneralLogicTreeViewForceRefresh", e[e.GeneralLogicTreeApplyExpressionOccupation = 750] =
            "GeneralLogicTreeApplyExpressionOccupation", e[e.GeneralLogicTreeReleaseExpressionOccupation = 751] =
            "GeneralLogicTreeReleaseExpressionOccupation", e[e.QuestUpdateTipsClickTrack = 752] =
            "QuestUpdateTipsClickTrack", e[e.QuestUpdateTipsEndSequenceStart = 753] = "QuestUpdateTipsEndSequenceStart",
            e[e.MissionTrackRuleChange = 754] = "MissionTrackRuleChange", e[e.MissionPanelOut = 755] =
            "MissionPanelOut", e[e.MissionUpdate = 756] = "MissionUpdate", e[e.MissionPanelStepTitleAnimStart = 757] =
            "MissionPanelStepTitleAnimStart", e[e.MissionPanelStepTitleAnimEnd = 758] = "MissionPanelStepTitleAnimEnd",
            e[e.MissionPanelStepConditionIndexChange = 759] = "MissionPanelStepConditionIndexChange", e[e
                .FailRangeTimerStartShow = 760] = "FailRangeTimerStartShow", e[e.FailRangeTimerEndShow = 761] =
            "FailRangeTimerEndShow", e[e.OnCreateBehaviorTree = 762] = "OnCreateBehaviorTree", e[e
                .OnGeneralLogicTreeRemove = 763] = "OnGeneralLogicTreeRemove", e[e.ParkourFinished = 764] =
            "ParkourFinished", e[e.OnOpenDebugCommand = 765] = "OnOpenDebugCommand", e[e.OnResetToBattleView = 766] =
            "OnResetToBattleView", e[e.ResetModuleByResetToBattleView = 767] = "ResetModuleByResetToBattleView", e[e
                .ResetModuleAfterResetToBattleView = 768] = "ResetModuleAfterResetToBattleView", e[e
                .ExitNormalQueueState = 769] = "ExitNormalQueueState", e[e.OnStartLoadingState = 770] =
            "OnStartLoadingState", e[e.OnFinishLoadingState = 771] = "OnFinishLoadingState", e[e.OnOpenLoadingView =
                772] = "OnOpenLoadingView", e[e.OnCloseLoadingView = 773] = "OnCloseLoadingView", e[e
                .OnLoadingNetDataDone = 774] = "OnLoadingNetDataDone", e[e.PlayUiComponentCloseTween = 775] =
            "PlayUiComponentCloseTween", e[e.ChangeUiComponentMarkId = 776] = "ChangeUiComponentMarkId", e[e
                .OnMenuDataEnableChanged = 777] = "OnMenuDataEnableChanged", e[e.OnSelectMenuMainType = 778] =
            "OnSelectMenuMainType", e[e.ChangeConfigValue = 779] = "ChangeConfigValue", e[e.RestartFlag = 780] =
            "RestartFlag", e[e.SettingFrameRateChanged = 781] = "SettingFrameRateChanged", e[e.TextLanguageChange =
            782] = "TextLanguageChange", e[e.UiPureModeChangedForSettingSystem = 783] =
            "UiPureModeChangedForSettingSystem", e[e.ConfigLoadChange = 784] = "ConfigLoadChange", e[e
                .AutoMovingSettingChanged = 785] = "AutoMovingSettingChanged", e[e.AutoSprintSettingChanged = 786] =
            "AutoSprintSettingChanged", e[e.MotorcycleWaterAreaChange = 787] = "MotorcycleWaterAreaChange", e[e
                .MotorcycleWaterDetectedStart2 = 788] = "MotorcycleWaterDetectedStart2", e[e
                .MotorcycleWaterDetectedEnd2 = 789] = "MotorcycleWaterDetectedEnd2", e[e.MotorcycleWaterDetectedTick2 =
                790] = "MotorcycleWaterDetectedTick2", e[e.MotorcycleBaseMovementChanged = 791] =
            "MotorcycleBaseMovementChanged", e[e.MotorcycleAutoAcceleratorSettingChanged = 792] =
            "MotorcycleAutoAcceleratorSettingChanged", e[e.MotorcycleAutoNitrogenSettingChanged = 793] =
            "MotorcycleAutoNitrogenSettingChanged", e[e.MotorcycleDriftAcceleratorSettingChanged = 794] =
            "MotorcycleDriftAcceleratorSettingChanged", e[e.SneakResult = 795] = "SneakResult", e[e.SneakMonsterStart =
                796] = "SneakMonsterStart", e[e.SneakMonsterStop = 797] = "SneakMonsterStop", e[e.ChannelReset = 798] =
            "ChannelReset", e[e.OnShareResult = 799] = "OnShareResult";
        e[e.OnFirstShare = 800] = "OnFirstShare", e[e.ShowVideo = 801] = "ShowVideo", e[e.VideoStart = 802] =
            "VideoStart", e[e.PlayVideo = 803] = "PlayVideo", e[e.VideoTriggerBlendOut = 804] = "VideoTriggerBlendOut",
            e[e.VideoViewShow = 805] = "VideoViewShow", e[e.VideoViewHide = 806] = "VideoViewHide", e[e
                .ScanTrackedStart = 807] = "ScanTrackedStart", e[e.ScanTrackedEnd = 808] = "ScanTrackedEnd", e[e
                .OnScanStart = 809] = "OnScanStart", e[e.RedDotStart = 810] = "RedDotStart", e[e.RedDotRefreshItemData =
                811] = "RedDotRefreshItemData", e[e.RedDotRoleConfigList = 812] = "RedDotRoleConfigList", e[e
                .RedDotRefreshPhantomEquip = 813] = "RedDotRefreshPhantomEquip", e[e.RedDotRoleChange = 814] =
            "RedDotRoleChange", e[e.RedDotUnLockPhantom = 815] = "RedDotUnLockPhantom", e[e.RedDotNewTutorial = 816] =
            "RedDotNewTutorial", e[e.RedDotNewTutorialType = 817] = "RedDotNewTutorialType", e[e
                .RedDotAdventureManualUpdate = 818] = "RedDotAdventureManualUpdate", e[e.RedDotSilentFirstAward = 819] =
            "RedDotSilentFirstAward", e[e.RedDotSilentFirstAwardCategory = 820] = "RedDotSilentFirstAwardCategory", e[e
                .RedDotSilentFirstAwardResult = 821] = "RedDotSilentFirstAwardResult", e[e.RedDotCreateRole = 822] =
            "RedDotCreateRole", e[e.RouletteRefreshNew = 823] = "RouletteRefreshNew", e[e.RedDotFilter = 824] =
            "RedDotFilter", e[e.RedDotPhotoSetup = 825] = "RedDotPhotoSetup", e[e.OnServerStorageInfoInited = 826] =
            "OnServerStorageInfoInited", e[e.SilentTipsRefresh = 827] = "SilentTipsRefresh", e[e
                .OnRefreshElementBallData = 828] = "OnRefreshElementBallData", e[e.ShootTargetStateChanged = 829] =
            "ShootTargetStateChanged", e[e.InteractNavigation = 830] = "InteractNavigation", e[e.InteractionViewUpdate =
                831] = "InteractionViewUpdate", e[e.HideInteractView = 832] = "HideInteractView", e[e
                .OnInteractViewVisibleChanged = 833] = "OnInteractViewVisibleChanged", e[e.SceneItemInteractionEvent =
                834] = "SceneItemInteractionEvent", e[e.OnFunctionOpenSet = 835] = "OnFunctionOpenSet", e[e
                .OnFunctionOpenUpdate = 836] = "OnFunctionOpenUpdate", e[e.OnFunctionOpenUpdateNotify = 837] =
            "OnFunctionOpenUpdateNotify", e[e.OnConcertoResponseOpen = 838] = "OnConcertoResponseOpen", e[e
                .OnFirstOpenShopChanged = 839] = "OnFirstOpenShopChanged", e[e.OnSetHeadStateVisible = 840] =
            "OnSetHeadStateVisible", e[e.OnSetBossStateVisible = 841] = "OnSetBossStateVisible", e[e.SdkKick = 842] =
            "SdkKick", e[e.SdkPostWebViewRedPointRefresh = 843] = "SdkPostWebViewRedPointRefresh", e[e
                .SdkCustomerRedPointRefresh = 844] = "SdkCustomerRedPointRefresh", e[e.SdkIntroductionRedPointRefresh =
                845] = "SdkIntroductionRedPointRefresh", e[e.UpdateFriendViewShow = 846] = "UpdateFriendViewShow", e[e
                .UpdateRecentlyTeamDataEvent = 847] = "UpdateRecentlyTeamDataEvent", e[e.OnRemoveFriend = 848] =
            "OnRemoveFriend", e[e.FriendApplicationListUpdate = 849] = "FriendApplicationListUpdate", e[e
                .UpdateBlackListShow = 850] = "UpdateBlackListShow", e[e.SearchPlayerInfo = 851] = "SearchPlayerInfo",
            e[e.FriendRemarkLengthLimit = 852] = "FriendRemarkLengthLimit", e[e.FriendRemarkContainsDirtyWord = 853] =
            "FriendRemarkContainsDirtyWord", e[e.RefreshFriendApplicationRedDot = 854] =
            "RefreshFriendApplicationRedDot", e[e.FriendApplyReceived = 855] = "FriendApplyReceived", e[e.FriendAdded =
                856] = "FriendAdded", e[e.LoadTestFriendsByGm = 857] = "LoadTestFriendsByGm", e[e.ApplicationHandled =
                858] = "ApplicationHandled", e[e.ApplicationSent = 859] = "ApplicationSent", e[e.OnGetFriendInitData =
                860] = "OnGetFriendInitData", e[e.FriendOnMultiItemAction = 861] = "FriendOnMultiItemAction", e[e
                .UpdateNavigationListener = 862] = "UpdateNavigationListener", e[e.OnVisionAssembleNavigationRefresh =
                863] = "OnVisionAssembleNavigationRefresh", e[e.InputControllerChange = 864] = "InputControllerChange",
            e[e.InputControllerMainTypeChange = 865] = "InputControllerMainTypeChange", e[e.ShowTypeChange = 866] =
            "ShowTypeChange", e[e.PointerInputTypeChange = 867] = "PointerInputTypeChange", e[e
                .ControllerConnectChange = 868] = "ControllerConnectChange", e[e.ChangeScrollBarPosition = 869] =
            "ChangeScrollBarPosition", e[e.RefreshGuest = 870] = "RefreshGuest", e[e.ShowGuestEffect = 871] =
            "ShowGuestEffect", e[e.OnSelectChatFriend = 872] = "OnSelectChatFriend", e[e.OnCreatePrivateChatRoom =
            873] = "OnCreatePrivateChatRoom", e[e.OnJoinChatRoom = 874] = "OnJoinChatRoom", e[e.OnAddChatContent =
            875] = "OnAddChatContent", e[e.OnRefreshChatRedDot = 876] = "OnRefreshChatRedDot", e[e
                .OnRefreshChatRoomRedDot = 877] = "OnRefreshChatRoomRedDot", e[e.OnAddHistoryChatContentCompleted =
            878] = "OnAddHistoryChatContentCompleted", e[e.OnPushChatRowData = 879] = "OnPushChatRowData", e[e
                .OnPopChatRowData = 880] = "OnPopChatRowData", e[e.OnRefreshChatRowData = 881] = "OnRefreshChatRowData",
            e[e.OnAddMutePlayer = 882] = "OnAddMutePlayer", e[e.OnRemoveMutePlayer = 883] = "OnRemoveMutePlayer", e[e
                .OnRemovePrivateChatRoom = 884] = "OnRemovePrivateChatRoom", e[e.OnClosePrivateChatRoom = 885] =
            "OnClosePrivateChatRoom", e[e.OnOpenChatRoom = 886] = "OnOpenChatRoom", e[e.OnSelectExpression = 887] =
            "OnSelectExpression", e[e.OnServerAttributeChange = 888] = "OnServerAttributeChange", e[e.OnPayItemSuccess =
                889] = "OnPayItemSuccess", e[e.RefreshPayItemList = 890] = "RefreshPayItemList", e[e
                .RefreshPayGiftList = 891] = "RefreshPayGiftList", e[e.OnPlayerCurrencyChange = 892] =
            "OnPlayerCurrencyChange", e[e.OnRefreshPermissionsSetting = 893] = "OnRefreshPermissionsSetting", e[e
                .OnRefreshApply = 894] = "OnRefreshApply", e[e.OnSearchWorld = 895] = "OnSearchWorld", e[e
                .OnRefreshWorldList = 896] = "OnRefreshWorldList", e[e.OnRefreshOnlineTeamList = 897] =
            "OnRefreshOnlineTeamList", e[e.OnWorldTeamPlayerInfoChanged = 898] = "OnWorldTeamPlayerInfoChanged", e[e
                .OnRefreshPlayerPing = 899] = "OnRefreshPlayerPing", e[e.OnRefreshPlayerUiState = 900] =
            "OnRefreshPlayerUiState", e[e.OnRefreshOnlineChallengePlayer = 901] = "OnRefreshOnlineChallengePlayer", e[e
                .OnRefreshSuggestChallengePlayerInfo = 902] = "OnRefreshSuggestChallengePlayerInfo", e[e
                .SwitchPayShopTabItem = 903] = "SwitchPayShopTabItem", e[e.PayShopGoodsBuy = 904] = "PayShopGoodsBuy",
            e[e.GoodsRefreshDiscountTime = 905] = "GoodsRefreshDiscountTime", e[e.SwitchPayShopView = 906] =
            "SwitchPayShopView", e[e.RefreshPayShop = 907] = "RefreshPayShop", e[e.RefreshAllPayShop = 908] =
            "RefreshAllPayShop", e[e.RefreshGoods = 909] = "RefreshGoods", e[e.RefreshShopAccumulateCurrency = 910] =
            "RefreshShopAccumulateCurrency", e[e.ShopVersionCodeChange = 911] = "ShopVersionCodeChange", e[e
                .GoodsSoldOut = 912] = "GoodsSoldOut", e[e.RefreshGoodsList = 913] = "RefreshGoodsList", e[e
                .UnLockGoods = 914] = "UnLockGoods", e[e.RefreshPayShopEntranceRedDot = 915] =
            "RefreshPayShopEntranceRedDot", e[e.RefreshPayShopInstanceRedDot = 916] = "RefreshPayShopInstanceRedDot", e[
                e.RefreshPayShopTabRedDot = 917] = "RefreshPayShopTabRedDot", e[e.DiscountShopTimerRefresh = 918] =
            "DiscountShopTimerRefresh", e[e.TryRefreshRootShopMoney = 919] = "TryRefreshRootShopMoney", e[e
                .OnOpenGachaChanged = 920] = "OnOpenGachaChanged", e[e.OnOpenCommonWeaponSelect = 921] =
            "OnOpenCommonWeaponSelect", e[e.RefreshGachaMainView = 922] = "RefreshGachaMainView", e[e
                .GachaPoolSelectResponse = 923] = "GachaPoolSelectResponse", e[e.GachaResponse = 924] = "GachaResponse",
            e[e.GachaHistoryResponse = 925] = "GachaHistoryResponse", e[e.CloseGachaSceneView = 926] =
            "CloseGachaSceneView", e[e.GachaNewNotify = 927] = "GachaNewNotify", e[e.EndGachaScene = 928] =
            "EndGachaScene", e[e.GachaClick = 929] = "GachaClick", e[e.GachaSelectionViewRefresh = 930] =
            "GachaSelectionViewRefresh", e[e.AfterCloseGachaScene = 931] = "AfterCloseGachaScene", e[e
                .PlaySequenceEventByStringParam = 932] = "PlaySequenceEventByStringParam", e[e.GachaInteractFinish =
                933] = "GachaInteractFinish", e[e.ItemExChangeResponse = 934] = "ItemExChangeResponse", e[e
                .GachaAccumulateDataUpdate = 935] = "GachaAccumulateDataUpdate", e[e.GachaAccumulateRewardClaimed =
            936] = "GachaAccumulateRewardClaimed", e[e.GachaAccumulateRedDot = 937] = "GachaAccumulateRedDot", e[e
                .ItemHintVisibilityChange = 938] = "ItemHintVisibilityChange", e[e.ShowAnimalsHeadInfo = 939] =
            "ShowAnimalsHeadInfo", e[e.OnAnimalDying = 940] = "OnAnimalDying", e[e.OnSkillButtonDataRefresh = 941] =
            "OnSkillButtonDataRefresh", e[e.OnSkillButtonDataClear = 942] = "OnSkillButtonDataClear", e[e
                .OnSkillButtonIndexRefresh = 943] = "OnSkillButtonIndexRefresh", e[e.OnSkillButtonEnableRefresh = 944] =
            "OnSkillButtonEnableRefresh", e[e.OnSkillButtonVisibleRefresh = 945] = "OnSkillButtonVisibleRefresh", e[e
                .OnSkillButtonSkillIdRefresh = 946] = "OnSkillButtonSkillIdRefresh", e[e
                .OnSkillButtonDynamicEffectRefresh = 947] = "OnSkillButtonDynamicEffectRefresh", e[e
                .OnSkillButtonCustomRefresh = 948] = "OnSkillButtonCustomRefresh", e[e.OnSkillButtonCdRefresh = 949] =
            "OnSkillButtonCdRefresh", e[e.OnSkillButtonAttributeRefresh = 950] = "OnSkillButtonAttributeRefresh", e[e
                .OnSkillButtonIconPathRefresh = 951] = "OnSkillButtonIconPathRefresh", e[e
                .OnSkillButtonLongPressRefresh = 952] = "OnSkillButtonLongPressRefresh", e[e
                .OnSkillButtonExtraEffectRefresh = 953] = "OnSkillButtonExtraEffectRefresh", e[e
                .OnSkillButtonSlideControlRefresh = 954] = "OnSkillButtonSlideControlRefresh", e[e
                .OnBehaviorButtonEnableRefresh = 955] = "OnBehaviorButtonEnableRefresh", e[e
                .OnBehaviorButtonVisibleRefresh = 956] = "OnBehaviorButtonVisibleRefresh", e[e
                .OnBehaviorButtonSkillIdRefresh = 957] = "OnBehaviorButtonSkillIdRefresh", e[e
                .OnBehaviorButtonIconPathRefresh = 958] = "OnBehaviorButtonIconPathRefresh", e[e
                .OnBehaviorButtonDynamicEffectRefresh = 959] = "OnBehaviorButtonDynamicEffectRefresh", e[e
                .OnAttributeLockUpperBoundChange = 960] = "OnAttributeLockUpperBoundChange", e[e
                .OnMotorPadSkillButtonIndexRefresh = 961] = "OnMotorPadSkillButtonIndexRefresh", e[e
                .OnInputChangeForCond = 962] = "OnInputChangeForCond", e[e.OnInputMoveChanged = 963] =
            "OnInputMoveChanged", e[e.OnFloatingMoveInputChanged = 964] = "OnFloatingMoveInputChanged", e[e
                .OnGetNewItem = 965] = "OnGetNewItem", e[e.OnElementFusion = 966] = "OnElementFusion", e[e
                .OnChangeSelectedExploreId = 967] = "OnChangeSelectedExploreId", e[e.OnRouletteViewVisibleChanged =
            968] = "OnRouletteViewVisibleChanged", e[e.OnRouletteItemSelect = 969] = "OnRouletteItemSelect", e[e
                .OnRouletteItemUnlock = 970] = "OnRouletteItemUnlock", e[e.OnRouletteSaveDataChange = 971] =
            "OnRouletteSaveDataChange", e[e.OpenRouletteSetView = 972] = "OpenRouletteSetView", e[e
                .RouletteSwitchToggleComponentEmit = 973] = "RouletteSwitchToggleComponentEmit", e[e
                .RouletteNavigationComponentEmit = 974] = "RouletteNavigationComponentEmit", e[e.OnAggroAdd = 975] =
            "OnAggroAdd", e[e.OnAggroRemoved = 976] = "OnAggroRemoved", e[e.OnBossFight = 977] = "OnBossFight", e[e
                .OnEntityFightByBpType = 978] = "OnEntityFightByBpType", e[e.OnSkillTagChanged = 979] =
            "OnSkillTagChanged", e[e.OnMatchingChange = 980] = "OnMatchingChange", e[e.OnMatchingBegin = 981] =
            "OnMatchingBegin", e[e.OnEnterTeam = 982] = "OnEnterTeam", e[e.OnLeaveTeam = 983] = "OnLeaveTeam", e[e
                .OnEnterOnlineWorld = 984] = "OnEnterOnlineWorld", e[e.OnLeaveOnlineWorld = 985] = "OnLeaveOnlineWorld",
            e[e.OnlineDisableStateChange = 986] = "OnlineDisableStateChange", e[e.PlayerChallengeStateChange = 987] =
            "PlayerChallengeStateChange", e[e.OnTriggerVolumeExit = 988] = "OnTriggerVolumeExit", e[e
                .RefreshAcquireView = 989] = "RefreshAcquireView", e[e.OnResonanceMaterialChange = 990] =
            "OnResonanceMaterialChange", e[e.OnAddMaterialController = 991] = "OnAddMaterialController", e[e
                .OnRemoveMaterialController = 992] = "OnRemoveMaterialController", e[e.OnAddMaterialControllerGroup =
                993] = "OnAddMaterialControllerGroup", e[e.OnRemoveMaterialControllerGroup = 994] =
            "OnRemoveMaterialControllerGroup", e[e.WeatherChange = 995] = "WeatherChange", e[e
                .OnManipulateSwitchToNewTarget = 996] = "OnManipulateSwitchToNewTarget", e[e.OnManipulateStartChanting =
                997] = "OnManipulateStartChanting", e[e.OnManipulateCancelChanting = 998] =
            "OnManipulateCancelChanting", e[e.OnManipulateCompleteChanting = 999] = "OnManipulateCompleteChanting", e[e
                .HiddenManipulateUI = 1e3] = "HiddenManipulateUI", e[e.ManipulateStartLockCastTarget = 1001] =
            "ManipulateStartLockCastTarget", e[e.ManipulateEndLockCastTarget = 1002] = "ManipulateEndLockCastTarget", e[
                e.OnManipulatableSceneItemPosInFoundation = 1003] = "OnManipulatableSceneItemPosInFoundation", e[e
                .AddSubCameraTag = 1004] = "AddSubCameraTag", e[e.RemoveSubCameraTag = 1005] = "RemoveSubCameraTag", e[e
                .AddExtraHoldingTags = 1006] = "AddExtraHoldingTags", e[e.RemoveExtraHoldingTags = 1007] =
            "RemoveExtraHoldingTags", e[e.HideJigsawBaseHint = 1008] = "HideJigsawBaseHint", e[e
                .OnModifyJigsawItemPutIndex = 1009] = "OnModifyJigsawItemPutIndex", e[e
                .OnManipulatableItemStateModified = 1010] = "OnManipulatableItemStateModified", e[e
                .OnManipulatedItemPosReset = 1011] = "OnManipulatedItemPosReset", e[e.SetCameraAimVisible = 1012] =
            "SetCameraAimVisible", e[e.SetFollowShootAimVisible = 1013] = "SetFollowShootAimVisible", e[e
                .SetFollowShootAutoAimVisible = 1014] = "SetFollowShootAutoAimVisible", e[e.SetTDFollowShootAimVisible =
                1015] = "SetTDFollowShootAimVisible", e[e.ClickDisplayItem = 1016] = "ClickDisplayItem", e[e
                .OnSelectItemAdd = 1017] = "OnSelectItemAdd", e[e.DetectSuccess = 1018] = "DetectSuccess", e[e
                .AdventureTaskStateChange = 1019] = "AdventureTaskStateChange", e[e.ChapterRewardReceived = 1020] =
            "ChapterRewardReceived", e[e.SilentRewardReceived = 1021] = "SilentRewardReceived", e[e.AdventureHelpBtn =
                1022] = "AdventureHelpBtn", e[e.NewSoundAreaRefreshReward = 1023] = "NewSoundAreaRefreshReward", e[e
                .RedDotNewSoundAreaTabUpdate = 1024] = "RedDotNewSoundAreaTabUpdate", e[e
                .RedDotAdventureChallengeTabUpdate = 1025] = "RedDotAdventureChallengeTabUpdate", e[e
                .RedDotAdventureSecondaryUpdate = 1026] = "RedDotAdventureSecondaryUpdate", e[e
                .RedDotAdventurePeriodicityTabUpdate = 1027] = "RedDotAdventurePeriodicityTabUpdate", e[e
                .DailyActivityTaskUpdate = 1028] = "DailyActivityTaskUpdate", e[e.DailyActivityRefresh = 1029] =
            "DailyActivityRefresh", e[e.DailyActivityValueChange = 1030] = "DailyActivityValueChange", e[e
                .DailyActivityRewardTake = 1031] = "DailyActivityRewardTake", e[e.RefreshActivityRewardPopUp = 1032] =
            "RefreshActivityRewardPopUp", e[e.DailyActivityCountDownUpdate = 1033] = "DailyActivityCountDownUpdate", e[e
                .DailyUpdateNotify = 1034] = "DailyUpdateNotify", e[e.DailyActivityStateNotify = 1035] =
            "DailyActivityStateNotify", e[e.DailyActivityMainTabOpened = 1036] = "DailyActivityMainTabOpened", e[e
                .DailyTaskAreaItemClick = 1037] = "DailyTaskAreaItemClick", e[e.DailyTaskInfluenceItemClick = 1038] =
            "DailyTaskInfluenceItemClick", e[e.DailyTaskUnlockAreaChange = 1039] = "DailyTaskUnlockAreaChange", e[e
                .DailyTaskStateChange = 1040] = "DailyTaskStateChange", e[e.DailyTaskChange = 1041] = "DailyTaskChange",
            e[e.DailyTaskTendencyChange = 1042] = "DailyTaskTendencyChange", e[e.OnAddCommonItem = 1043] =
            "OnAddCommonItem", e[e.OnAddCommonItemList = 1044] = "OnAddCommonItemList", e[e.OnAddCommonItemNotify =
                1045] = "OnAddCommonItemNotify", e[e.OnResponseCommonItem = 1046] = "OnResponseCommonItem", e[e
                .OnResponseCommonItemFinished = 1047] = "OnResponseCommonItemFinished", e[e.OnRemoveCommonItem = 1048] =
            "OnRemoveCommonItem", e[e.OnCommonItemCountRefresh = 1049] = "OnCommonItemCountRefresh", e[e
                .OnCommonItemCountAnyChange = 1050] = "OnCommonItemCountAnyChange", e[e.OnAddWeaponItem = 1051] =
            "OnAddWeaponItem", e[e.OnAddWeaponItemList = 1052] = "OnAddWeaponItemList", e[e.OnResponseWeaponItem =
            1053] = "OnResponseWeaponItem", e[e.OnResponseWeaponAll = 1054] = "OnResponseWeaponAll", e[e
                .OnRemoveWeaponItem = 1055] = "OnRemoveWeaponItem", e[e.OnWeaponFunctionValueRefresh = 1056] =
            "OnWeaponFunctionValueRefresh", e[e.OnAddPhantomItem = 1057] = "OnAddPhantomItem", e[e
                .OnAddPhantomItemList = 1058] = "OnAddPhantomItemList", e[e.OnResponsePhantomItem = 1059] =
            "OnResponsePhantomItem", e[e.OnEquipPhantomItem = 1060] = "OnEquipPhantomItem", e[e.OnRemovePhantomItem =
                1061] = "OnRemovePhantomItem", e[e.OnPhantomFunctionValueRefresh = 1062] =
            "OnPhantomFunctionValueRefresh", e[e.OnAddFavorItem = 1063] = "OnAddFavorItem", e[e.OnAddOrnamentItemList =
                1064] = "OnAddOrnamentItemList", e[e.NotifyInvalidItem = 1065] = "NotifyInvalidItem", e[e
                .NotifyExpireConvertItem = 1066] = "NotifyExpireConvertItem", e[e.EnterLogicRange = 1067] =
            "EnterLogicRange", e[e.LeaveLogicRange = 1068] = "LeaveLogicRange", e[e.PlayerSenseTargetEnter = 1069] =
            "PlayerSenseTargetEnter", e[e.PlayerSenseTargetLeave = 1070] = "PlayerSenseTargetLeave", e[e
                .OnAiSenseEntityEnter = 1071] = "OnAiSenseEntityEnter", e[e.OnAiSenseEntityLeave = 1072] =
            "OnAiSenseEntityLeave", e[e.OnInteractStateChange = 1073] = "OnInteractStateChange", e[e.OnGuideRangeEnter =
                1074] = "OnGuideRangeEnter", e[e.SwitchCookType = 1075] = "SwitchCookType", e[e.UpdateFormula = 1076] =
            "UpdateFormula", e[e.UpdateCookerInfo = 1077] = "UpdateCookerInfo", e[e.UpgradeCookerLevel = 1078] =
            "UpgradeCookerLevel", e[e.GetCookData = 1079] = "GetCookData", e[e.OpenProcessedStudy = 1080] =
            "OpenProcessedStudy", e[e.CloseProcessedStudy = 1081] = "CloseProcessedStudy", e[e.OpenCook = 1082] =
            "OpenCook", e[e.OpenCookLevel = 1083] = "OpenCookLevel", e[e.OpenCookRole = 1084] = "OpenCookRole", e[e
                .CloseCookRole = 1085] = "CloseCookRole", e[e.CookSuccess = 1086] = "CookSuccess", e[e.CookFail =
            1087] = "CookFail", e[e.MachiningSuccess = 1088] = "MachiningSuccess", e[e.MachiningStudyFail = 1089] =
            "MachiningStudyFail", e[e.FixSuccess = 1090] = "FixSuccess", e[e.OpenSelected = 1091] = "OpenSelected", e[e
                .CloseSelected = 1092] = "CloseSelected", e[e.OnAddCommonEffect = 1093] = "OnAddCommonEffect", e[e
                .RefreshRewardPopUp = 1094] = "RefreshRewardPopUp", e[e.ReceiveMonthCardDataEvent = 1095] =
            "ReceiveMonthCardDataEvent", e[e.ReceiveWeekCardDataEvent = 1096] = "ReceiveWeekCardDataEvent", e[e
                .OnClickSingleTimeTowerStageBtn = 1097] = "OnClickSingleTimeTowerStageBtn", e[e
                .OnClickSingleTimeTowerTeamBtn = 1098] = "OnClickSingleTimeTowerTeamBtn", e[e
                .OnClickSingleTimeTowerTeamRoleBtn = 1099] = "OnClickSingleTimeTowerTeamRoleBtn", e[e
                .OnClickSingleTimeTowerStageDetailBtn = 1100] = "OnClickSingleTimeTowerStageDetailBtn", e[e
                .OnClickSingleTimeTowerMonsterBtn = 1101] = "OnClickSingleTimeTowerMonsterBtn", e[e
                .OnClickSingleTimeTowerDetailSwitchBtn = 1102] = "OnClickSingleTimeTowerDetailSwitchBtn", e[e
                .OnInstResultNotify = 1103] = "OnInstResultNotify", e[e.OnTowerChallengeChangeTeamNotify = 1104] =
            "OnTowerChallengeChangeTeamNotify", e[e.OnTowerRewardReceived = 1105] = "OnTowerRewardReceived", e[e
                .RedDotTowerReward = 1106] = "RedDotTowerReward", e[e.RedDotTowerRewardByDifficulties = 1107] =
            "RedDotTowerRewardByDifficulties", e[e.OnTowerRefresh = 1108] = "OnTowerRefresh", e[e.OnTowerRecordUpdate =
                1109] = "OnTowerRecordUpdate", e[e.OnShowTowerGuideButton = 1110] = "OnShowTowerGuideButton", e[e
                .OnTowerReviewGoToReward = 1111] = "OnTowerReviewGoToReward", e[e.OnClickCycleTowerAreaBtn = 1112] =
            "OnClickCycleTowerAreaBtn", e[e.OnResetCycleTowerArea = 1113] = "OnResetCycleTowerArea", e[e
                .OnClickCycleTowerRoleBtn = 1114] = "OnClickCycleTowerRoleBtn", e[e.OnClickCycleTowerDetailSwitchBtn =
                1115] = "OnClickCycleTowerDetailSwitchBtn", e[e.OnCycleTowerUpdateSeason = 1116] =
            "OnCycleTowerUpdateSeason", e[e.OnCycleTowerUpdateSeasonNotify = 1117] = "OnCycleTowerUpdateSeasonNotify",
            e[e.OnCycleTowerScoreChange = 1118] = "OnCycleTowerScoreChange", e[e.OnTowerGuideClose = 1119] =
            "OnTowerGuideClose", e[e.OnTowerRefreshStars = 1120] = "OnTowerRefreshStars", e[e.OnReceiveAdviceData =
                1121] = "OnReceiveAdviceData", e[e.OnCreateAdviceSuccess = 1122] = "OnCreateAdviceSuccess", e[e
                .OnModifyAdviceSuccess = 1123] = "OnModifyAdviceSuccess", e[e.OnDeleteAdviceSuccess = 1124] =
            "OnDeleteAdviceSuccess", e[e.OnClickAdviceExpression = 1125] = "OnClickAdviceExpression", e[e
                .OnClickAdviceWord = 1126] = "OnClickAdviceWord", e[e.OnChangeAdviceWord = 1127] = "OnChangeAdviceWord",
            e[e.OnClickAdviceSort = 1128] = "OnClickAdviceSort", e[e.OnClickAdviceSortWord = 1129] =
            "OnClickAdviceSortWord", e[e.OnClickAdviceMotion = 1130] = "OnClickAdviceMotion", e[e.OnChangeAdviceRole =
                1131] = "OnChangeAdviceRole", e[e.OnClickAdviceSelectItem = 1132] = "OnClickAdviceSelectItem", e[e
                .OnSelectAdviceWord = 1133] = "OnSelectAdviceWord", e[e.OnSelectAdviceExpression = 1134] =
            "OnSelectAdviceExpression", e[e.OnAdviceEntityNotify = 1135] = "OnAdviceEntityNotify", e[e
                .OnAdviceVoteNotify = 1136] = "OnAdviceVoteNotify", e[e.RefreshAdviceInfoView = 1137] =
            "RefreshAdviceInfoView", e[e.SneakStart = 1138] = "SneakStart", e[e.SneakEnd = 1139] = "SneakEnd", e[e
                .AddAlterMark = 1140] = "AddAlterMark", e[e.RemoveAlterMark = 1141] = "RemoveAlterMark", e[e
                .OnSneakFoundChange = 1142] = "OnSneakFoundChange", e[e.OnChildQuestNodeFinish = 1143] =
            "OnChildQuestNodeFinish", e[e.AddStalkAlertMark = 1144] = "AddStalkAlertMark", e[e.RemoveStalkAlertMark =
                1145] = "RemoveStalkAlertMark", e[e.OnStalkAlert = 1146] = "OnStalkAlert", e[e.OnStalkAlertLifted =
                1147] = "OnStalkAlertLifted", e[e.OnStalkFound = 1148] = "OnStalkFound", e[e.OnStalkFailed = 1149] =
            "OnStalkFailed", e[e.AddEavesdropMark = 1150] = "AddEavesdropMark", e[e.RemoveEavesdropMark = 1151] =
            "RemoveEavesdropMark", e[e.OnEavesdropFound = 1152] = "OnEavesdropFound", e[e.OnAddFullScreenEffect =
            1153] = "OnAddFullScreenEffect", e[e.OnRemoveFullScreenEffect = 1154] = "OnRemoveFullScreenEffect", e[e
                .OnClearFullScreenEffect = 1155] = "OnClearFullScreenEffect", e[e
                .OnChangeFullScreenNiagaraFloatParameter = 1156] = "OnChangeFullScreenNiagaraFloatParameter", e[e
                .OnSceneItemBuffConsumed = 1157] = "OnSceneItemBuffConsumed", e[e.OnSceneItemBuffRemoved = 1158] =
            "OnSceneItemBuffRemoved", e[e.OnSceneItemBuffTimeout = 1159] = "OnSceneItemBuffTimeout", e[e
                .OnSceneItemBuffTargetRemoved = 1160] = "OnSceneItemBuffTargetRemoved", e[e
                .OnSceneItemBuffConsumerPerformanceComplete = 1161] = "OnSceneItemBuffConsumerPerformanceComplete", e[e
                .OnExecuteServerGm = 1162] = "OnExecuteServerGm", e[e.ActiveBattleView = 1163] = "ActiveBattleView", e[e
                .DisActiveBattleView = 1164] = "DisActiveBattleView", e[e.DragActorPlayActivationChanged = 1165] =
            "DragActorPlayActivationChanged", e[e.DragActorPlayConditionRecheck = 1166] =
            "DragActorPlayConditionRecheck", e[e.BattleUiCurRoleDataChanged = 1167] = "BattleUiCurRoleDataChanged", e[e
                .BattleUiCurRoleDataChangedNextTick = 1168] = "BattleUiCurRoleDataChangedNextTick", e[e
                .BattleUiEnergyBarVisible = 1169] = "BattleUiEnergyBarVisible", e[e.BattleUiAllRoleDataChanged = 1170] =
            "BattleUiAllRoleDataChanged", e[e.BattleUiRemoveRoleData = 1171] = "BattleUiRemoveRoleData", e[e
                .BattleUiElementEnergyChanged = 1172] = "BattleUiElementEnergyChanged", e[e.BattleUiEnergyChanged =
                1173] = "BattleUiEnergyChanged", e[e.BattleUiElementHideTagChanged = 1174] =
            "BattleUiElementHideTagChanged", e[e.BattleUiConcertoExtraEffectRefresh = 1175] =
            "BattleUiConcertoExtraEffectRefresh", e[e.BattleUiDeadTagChanged = 1176] = "BattleUiDeadTagChanged", e[e
                .BattleUiQteEnableTagChanged = 1177] = "BattleUiQteEnableTagChanged", e[e.BattleUiQteCdTagChanged =
                1178] = "BattleUiQteCdTagChanged", e[e.BattleUiUseQteTagChanged = 1179] = "BattleUiUseQteTagChanged", e[
                e.BattleUiConcertoEnableTagChanged = 1180] = "BattleUiConcertoEnableTagChanged", e[e
                .BattleUiPoisonChanged = 1181] = "BattleUiPoisonChanged", e[e.BattleUiHealthChanged = 1182] =
            "BattleUiHealthChanged", e[e.BattleUiShieldChanged = 1183] = "BattleUiShieldChanged", e[e
                .BattleUiLevelChanged = 1184] = "BattleUiLevelChanged", e[e.BattleUiFloatTipUpdate = 1185] =
            "BattleUiFloatTipUpdate", e[e.BattleUiPlayAudio = 1186] = "BattleUiPlayAudio", e[e
                .BattleUiExploreModeChanged = 1187] = "BattleUiExploreModeChanged", e[e
                .BattleUiMergeHeadStateVisibleChanged = 1188] = "BattleUiMergeHeadStateVisibleChanged", e[e
                .BattleUiMergeHeadStateHealthChanged = 1189] = "BattleUiMergeHeadStateHealthChanged", e[e
                .BattleUiTowerMergeHeadStateVisibleChanged = 1190] = "BattleUiTowerMergeHeadStateVisibleChanged", e[e
                .BattleUiTowerMergeHeadStateMonsterHpChanged = 1191] = "BattleUiTowerMergeHeadStateMonsterHpChanged", e[
                e.BattleUiEnvironmentKeyChanged = 1192] = "BattleUiEnvironmentKeyChanged", e[e
                .BattleUiPressCombineButtonChanged = 1193] = "BattleUiPressCombineButtonChanged", e[e
                .BattleUiPressMotorcycleCombineButtonChanged = 1194] = "BattleUiPressMotorcycleCombineButtonChanged", e[
                e.BattleUiToggleSilentAreaInfoView = 1195] = "BattleUiToggleSilentAreaInfoView", e[e
                .BattleInputEnableChanged = 1196] = "BattleInputEnableChanged", e[e.BattleInputVisibleChanged = 1197] =
            "BattleInputVisibleChanged", e[e.BattleUiFollowerAimStateChanged = 1198] =
            "BattleUiFollowerAimStateChanged", e[e.BattleUiChatScrollViewVisibleChanged = 1199] =
            "BattleUiChatScrollViewVisibleChanged", e[e.BattleUiRouletteKeyChanged = 1200] =
            "BattleUiRouletteKeyChanged", e[e.BattleUiSwitchInteractOpenChanged = 1201] =
            "BattleUiSwitchInteractOpenChanged", e[e.BattleUiSwitchInteractStateChanged = 1202] =
            "BattleUiSwitchInteractStateChanged", e[e.BattleUiToggleTowerDefenseInfoView = 1203] =
            "BattleUiToggleTowerDefenseInfoView", e[e.BattleUiAlphaChanged = 1204] = "BattleUiAlphaChanged", e[e
                .BattleUiPureModeChanged = 1205] = "BattleUiPureModeChanged", e[e.BattleUiSpecialSkillEnableChanged =
                1206] = "BattleUiSpecialSkillEnableChanged", e[e.BattleUiRoleSpecialStateChanged = 1207] =
            "BattleUiRoleSpecialStateChanged", e[e.BattleUiSlowTimeVisibleChanged = 1208] =
            "BattleUiSlowTimeVisibleChanged", e[e.BattleUiTimeDilationStateChanged = 1209] =
            "BattleUiTimeDilationStateChanged", e[e.BattleUiShowWeaknessBreakEffect = 1210] =
            "BattleUiShowWeaknessBreakEffect", e[e.BattleUiMotorcycleStateChanged = 1211] =
            "BattleUiMotorcycleStateChanged", e[e.BattleUiMotorcycleBulletJumpChanged = 1212] =
            "BattleUiMotorcycleBulletJumpChanged", e[e.BattleUiMotorcycleHudVisibleChanged = 1213] =
            "BattleUiMotorcycleHudVisibleChanged", e[e.BattleUiMotorcycleHudColorStateChanged = 1214] =
            "BattleUiMotorcycleHudColorStateChanged", e[e.BattleUiMotorcycleFlyTagChanged = 1215] =
            "BattleUiMotorcycleFlyTagChanged", e[e.BattleUiMotorcycleCannonTagChanged = 1216] =
            "BattleUiMotorcycleCannonTagChanged", e[e.BattleUiBossStateAreaChanged = 1217] =
            "BattleUiBossStateAreaChanged", e[e.BattleUiGamepadDataChanged = 1218] = "BattleUiGamepadDataChanged", e[e
                .BattleUiSlideControlVisibleChanged = 1219] = "BattleUiSlideControlVisibleChanged", e[e
                .OnSkillButtonPanelVisibleChange = 1220] = "OnSkillButtonPanelVisibleChange", e[e
                .BattleSettlementStateChanged = 1221] = "BattleSettlementStateChanged", e[e.BattleScoreChanged = 1222] =
            "BattleScoreChanged", e[e.BattleScoreEnableChanged = 1223] = "BattleScoreEnableChanged", e[e
                .OnRefreshFormationCooldownExternalInBattleView = 1224] =
            "OnRefreshFormationCooldownExternalInBattleView", e[e.OnCharacterCapsuleChanged = 1225] =
            "OnCharacterCapsuleChanged", e[e.OnKscPlayerHpChanged = 1226] = "OnKscPlayerHpChanged", e[e
                .OnKscPlayerCreate = 1227] = "OnKscPlayerCreate", e[e.RefreshInfluencePanel = 1228] =
            "RefreshInfluencePanel", e[e.ReceiveReputationReward = 1229] = "ReceiveReputationReward", e[e
                .SearchInfluence = 1230] = "SearchInfluence", e[e.RedDotInfluence = 1231] = "RedDotInfluence", e[e
                .BehaviorTreeStartActionSession = 1232] = "BehaviorTreeStartActionSession", e[e.UiPlayCloseAudio =
            1233] = "UiPlayCloseAudio", e[e.OnSceneItemLockPropChange = 1234] = "OnSceneItemLockPropChange", e[e
                .OnSpecialItemUpdate = 1235] = "OnSpecialItemUpdate", e[e.EquipAndSwitchSpecialItem = 1236] =
            "EquipAndSwitchSpecialItem", e[e.UnEquipSpecialItem = 1237] = "UnEquipSpecialItem", e[e.ShowPlayerPosition =
                1238] = "ShowPlayerPosition", e[e.BattlePassHadEnterUpdate = 1239] = "BattlePassHadEnterUpdate", e[e
                .GetBattlePassRewardEvent = 1240] = "GetBattlePassRewardEvent", e[e.ReceiveBattlePassDataEvent = 1241] =
            "ReceiveBattlePassDataEvent", e[e.NotifyBattlePassToBuyEvent = 1242] = "NotifyBattlePassToBuyEvent", e[e
                .BattlePassFirstUnlockAnime = 1243] = "BattlePassFirstUnlockAnime", e[e.OnReceiveBattlePassPaid =
            1244] = "OnReceiveBattlePassPaid", e[e.ReceiveBattlePassTaskEvent = 1245] = "ReceiveBattlePassTaskEvent", e[
                e.OnChoseLevelItemEvent = 1246] = "OnChoseLevelItemEvent", e[e.OnClickLevelItemEvent = 1247] =
            "OnClickLevelItemEvent", e[e.UpdateBattlePassTaskEvent = 1248] = "UpdateBattlePassTaskEvent", e[e
                .OnBattlePassLevelUpEvent = 1249] = "OnBattlePassLevelUpEvent", e[e.OnBattlePassSkip = 1250] =
            "OnBattlePassSkip", e[e.OnBattlePassExpireEvent = 1251] = "OnBattlePassExpireEvent", e[e
                .BattlePassMainViewHide = 1252] = "BattlePassMainViewHide", e[e.OnResetSkinDamageMode = 1253] =
            "OnResetSkinDamageMode", e[e.OnExitNpcInteract = 1254] = "OnExitNpcInteract", e[e.SwitchViewType = 1255] =
            "SwitchViewType", e[e.SwitchComposeType = 1256] = "SwitchComposeType", e[e.GetComposeData = 1257] =
            "GetComposeData", e[e.UpgradeComposeLevel = 1258] = "UpgradeComposeLevel", e[e.OpenComposeLevel = 1259] =
            "OpenComposeLevel", e[e.OpenCompose = 1260] = "OpenCompose", e[e.ComposeSuccess = 1261] = "ComposeSuccess",
            e[e.ComposeFail = 1262] = "ComposeFail", e[e.ComposeSwitchType = 1263] = "ComposeSwitchType", e[e
                .OpenHelpRole = 1264] = "OpenHelpRole", e[e.CloseHelpRole = 1265] = "CloseHelpRole", e[e
                .UpdateComposeFormula = 1266] = "UpdateComposeFormula", e[e.UpdateComposeInfo = 1267] =
            "UpdateComposeInfo", e[e.UpdateForgingFormula = 1268] = "UpdateForgingFormula", e[e.OpenForging = 1269] =
            "OpenForging", e[e.GetForgingData = 1270] = "GetForgingData", e[e.ForgingSuccess = 1271] = "ForgingSuccess",
            e[e.ForgingFail = 1272] = "ForgingFail", e[e.ChangePlayerInfoId = 1273] = "ChangePlayerInfoId", e[e
                .OnShowGridAnimation = 1274] = "OnShowGridAnimation", e[e.OnActivateUiCameraAnimationHandle = 1275] =
            "OnActivateUiCameraAnimationHandle", e[e.OnActivateUiCameraAnimationHandleFail = 1276] =
            "OnActivateUiCameraAnimationHandleFail", e[e.OnUiBlendInTimeCameraFinished = 1277] =
            "OnUiBlendInTimeCameraFinished", e[e.OnUiBlendInCameraSequenceFinished = 1278] =
            "OnUiBlendInCameraSequenceFinished", e[e.RoleHandBookActive = 1279] = "RoleHandBookActive", e[e
                .OnSequenceCameraStatus = 1280] = "OnSequenceCameraStatus", e[e.LocalStorageInitPlayerId = 1281] =
            "LocalStorageInitPlayerId", e[e.DynamicInteractServerResponse = 1282] = "DynamicInteractServerResponse", e[e
                .UpdateCameraInfo = 1283] = "UpdateCameraInfo", e[e.PlayCameraLevelSequence = 1284] =
            "PlayCameraLevelSequence", e[e.CameraModeChanged = 1285] = "CameraModeChanged", e[e
                .CameraViewTargetChanged = 1286] = "CameraViewTargetChanged", e[e.FixedCameraRestored = 1287] =
            "FixedCameraRestored", e[e.CameraCharacterChanged = 1288] = "CameraCharacterChanged", e[e.AdjustCameraSync =
                1289] = "AdjustCameraSync", e[e.OpenTreasureBox = 1290] = "OpenTreasureBox", e[e.OnHandBookDataInit =
                1291] = "OnHandBookDataInit", e[e.OnHandBookDataUpdate = 1292] = "OnHandBookDataUpdate", e[e
                .OnHandBookRedDotUpdate = 1293] = "OnHandBookRedDotUpdate", e[e.OnHandBookRead = 1294] =
            "OnHandBookRead", e[e.OnPhantomReadRedDotUpdate = 1295] = "OnPhantomReadRedDotUpdate", e[e
                .OnItemReadRedDotUpdate = 1296] = "OnItemReadRedDotUpdate", e[e.OnPhotoSelect = 1297] = "OnPhotoSelect",
            e[e.OnGeographyPhotoSelect = 1298] = "OnGeographyPhotoSelect", e[e.OnHandBookPlotNodeRefresh = 1299] =
            "OnHandBookPlotNodeRefresh", e[e.RemoveCreatureDataComponentCache = 1300] =
            "RemoveCreatureDataComponentCache", e[e.TravelClearView = 1301] = "TravelClearView", e[e
                .OnPressOrReleaseBehaviorButton = 1302] = "OnPressOrReleaseBehaviorButton", e[e.SetImageQuality =
            1303] = "SetImageQuality", e[e.SetImageQualityWithValue = 1304] = "SetImageQualityWithValue", e[e
                .SetRayTracingWithValue = 1305] = "SetRayTracingWithValue", e[e.SetDLSSFGWithValue = 1306] =
            "SetDLSSFGWithValue", e[e.SetDisplayMode = 1307] = "SetDisplayMode", e[e.SetResolution = 1308] =
            "SetResolution", e[e.SetNiagaraQuality = 1309] = "SetNiagaraQuality", e[e.SetEnvironmentInteraction =
            1310] = "SetEnvironmentInteraction", e[e.AfterGameQualitySettingsManagerInitialize = 1311] =
            "AfterGameQualitySettingsManagerInitialize", e[e.AfterGameSettingsAppliedOnOpenLoading = 1312] =
            "AfterGameSettingsAppliedOnOpenLoading", e[e.LoadingRangeScaleChanged = 1313] = "LoadingRangeScaleChanged",
            e[e.SetGmIsOpen = 1314] = "SetGmIsOpen", e[e.AddToTickList = 1315] = "AddToTickList", e[e.HandleNextAction =
                1316] = "HandleNextAction", e[e.HandleActionFailure = 1317] = "HandleActionFailure", e[e
                .AddGuaranteeAction = 1318] = "AddGuaranteeAction", e[e.RemGuaranteeAction = 1319] =
            "RemGuaranteeAction", e[e.ShareGroupCd = 1320] = "ShareGroupCd", e[e.AddShareGroupLimitCount = 1321] =
            "AddShareGroupLimitCount", e[e.OnInteractPlotStart = 1322] = "OnInteractPlotStart", e[e.OnInteractPlotEnd =
                1323] = "OnInteractPlotEnd", e[e.OnAchievementDataNotify = 1324] = "OnAchievementDataNotify", e[e
                .OnAchievementDataWithIdNotify = 1325] = "OnAchievementDataWithIdNotify", e[e
                .OnAchievementGroupDataNotify = 1326] = "OnAchievementGroupDataNotify", e[e.OnGetAchievementBaseData =
                1327] = "OnGetAchievementBaseData", e[e.OnGetAchievementSearchTextChange = 1328] =
            "OnGetAchievementSearchTextChange", e[e.OnAchievementGroupChange = 1329] = "OnAchievementGroupChange", e[e
                .RefreshAchievementRedPoint = 1330] = "RefreshAchievementRedPoint", e[e.OnActivityUpdate = 1331] =
            "OnActivityUpdate", e[e.OnSelectActivity = 1332] = "OnSelectActivity", e[e.OnSelectActivityAndSubViewReady =
                1333] = "OnSelectActivityAndSubViewReady", e[e.RefreshActivityTab = 1334] = "RefreshActivityTab", e[e
                .OnReceiveActivityData = 1335] = "OnReceiveActivityData", e[e.SetActivityViewState = 1336] =
            "SetActivityViewState", e[e.SetActivityViewCurrency = 1337] = "SetActivityViewCurrency", e[e
                .ChangeActivityViewNeedBlurState = 1338] = "ChangeActivityViewNeedBlurState", e[e
                .OnClickActivityRunChallenge = 1339] = "OnClickActivityRunChallenge", e[e
                .OnSelectActivityRunChallengeItem = 1340] = "OnSelectActivityRunChallengeItem", e[e
                .RefreshCommonActivityRedDot = 1341] = "RefreshCommonActivityRedDot", e[e.OnNewbieMainTaskUpdate =
            1342] = "OnNewbieMainTaskUpdate", e[e.RefreshRunActivityRedDot = 1343] = "RefreshRunActivityRedDot", e[e
                .OnGetRunActivityReward = 1344] = "OnGetRunActivityReward", e[e.ActivityCrossDayRefresh = 1345] =
            "ActivityCrossDayRefresh", e[e.OnActivityClose = 1346] = "OnActivityClose", e[e.OnActivityOpen = 1347] =
            "OnActivityOpen", e[e.OnActivityPreOpen = 1348] = "OnActivityPreOpen", e[e.OnActivitySequenceEmitEvent =
                1349] = "OnActivitySequenceEmitEvent", e[e.RefreshCommonActivityRewardPopUpView = 1350] =
            "RefreshCommonActivityRewardPopUpView", e[e.ActivityViewChange = 1351] = "ActivityViewChange", e[e
                .ActivityViewRefreshCurrent = 1352] = "ActivityViewRefreshCurrent", e[e.LongShanUpdate = 1353] =
            "LongShanUpdate", e[e.OnPhantomCollectUpdate = 1354] = "OnPhantomCollectUpdate", e[e.TurntableStartRun =
                1355] = "TurntableStartRun", e[e.TrackMoonHandbookUpdate = 1356] = "TrackMoonHandbookUpdate", e[e
                .MoonChasingRefreshBuildingRedDot = 1357] = "MoonChasingRefreshBuildingRedDot", e[e
                .MoonChasingRefreshRewardRedDot = 1358] = "MoonChasingRefreshRewardRedDot", e[e
                .MoonChasingRefreshDelegationRedDot = 1359] = "MoonChasingRefreshDelegationRedDot", e[e
                .MoonChasingRefreshRoleRedDot = 1360] = "MoonChasingRefreshRoleRedDot", e[e
                .MoonChasingRefreshQuestRedDot = 1361] = "MoonChasingRefreshQuestRedDot", e[e
                .MoonChasingOnOpenInteractive = 1362] = "MoonChasingOnOpenInteractive", e[e.DreamLinkRewardRefresh =
                1363] = "DreamLinkRewardRefresh", e[e.DreamLinkLimitRewardRefresh = 1364] =
            "DreamLinkLimitRewardRefresh", e[e.MapTravelTaskRefresh = 1365] = "MapTravelTaskRefresh", e[e
                .MapTravelSoarRefresh = 1366] = "MapTravelSoarRefresh", e[e.MapTravelTaskNavigationNext = 1367] =
            "MapTravelTaskNavigationNext", e[e.OnCyberPunkUpdate = 1368] = "OnCyberPunkUpdate", e[e
                .OnCyberPunkTaskRefresh = 1369] = "OnCyberPunkTaskRefresh", e[e.OnCyberPunkItemUnLock = 1370] =
            "OnCyberPunkItemUnLock", e[e.GmAutoModeChange = 1371] = "GmAutoModeChange", e[e
                .OnAddNotAllowFightInputViewName = 1372] = "OnAddNotAllowFightInputViewName", e[e
                .OnRemoveNotAllowFightInputViewName = 1373] = "OnRemoveNotAllowFightInputViewName", e[e
                .OnClearNotAllowFightInputViewName = 1374] = "OnClearNotAllowFightInputViewName", e[e
                .OnSelectedEditPanelItem = 1375] = "OnSelectedEditPanelItem", e[e.UiRoleSequenceEndKeyFrame = 1376] =
            "UiRoleSequenceEndKeyFrame", e[e.DropItemStarted = 1377] = "DropItemStarted", e[e.OnRoleChangeEnd = 1378] =
            "OnRoleChangeEnd", e[e.ComboTeachingPress = 1379] = "ComboTeachingPress", e[e.ComboTeachingRelease = 1380] =
            "ComboTeachingRelease", e[e.ComboTeachingHold = 1381] = "ComboTeachingHold", e[e.ComboTeachingNodeEnd =
                1382] = "ComboTeachingNodeEnd", e[e.ComboTeachingIndexUpdate = 1383] = "ComboTeachingIndexUpdate", e[e
                .ComboTeachingViewOpen = 1384] = "ComboTeachingViewOpen", e[e.SkillAcceptChanged = 1385] =
            "SkillAcceptChanged", e[e.ComboTeachingFinish = 1386] = "ComboTeachingFinish", e[e.ComboTeachingCloseGuide =
                1387] = "ComboTeachingCloseGuide", e[e.RoleIntroductionViewHide = 1388] = "RoleIntroductionViewHide", e[
                e.RequestClearMeshRotationBuffer = 1389] = "RequestClearMeshRotationBuffer", e[e.NavigationViewCreate =
                1390] = "NavigationViewCreate", e[e.NavigationViewDestroy = 1391] = "NavigationViewDestroy", e[e
                .ResetNavigationListener = 1392] = "ResetNavigationListener", e[e.NavigationTriggerMapForward = 1393] =
            "NavigationTriggerMapForward", e[e.NavigationTriggerMapRight = 1394] = "NavigationTriggerMapRight", e[e
                .NavigationTriggerMapZoom = 1395] = "NavigationTriggerMapZoom", e[e.NavigationTriggerRoleLookUp =
            1396] = "NavigationTriggerRoleLookUp", e[e.NavigationTriggerRoleTurn = 1397] = "NavigationTriggerRoleTurn",
            e[e.NavigationTriggerRoleZoom = 1398] = "NavigationTriggerRoleZoom", e[e.NavigationTriggerRoleReset =
            1399] = "NavigationTriggerRoleReset", e[e.GamepadMoveOverScreen = 1400] = "GamepadMoveOverScreen", e[e
                .NavigationTriggerPlotForward = 1401] = "NavigationTriggerPlotForward", e[e.NavigationTriggerPlotRight =
                1402] = "NavigationTriggerPlotRight", e[e.NavigationTriggerPlotZoom = 1403] =
            "NavigationTriggerPlotZoom", e[e.NavigationRefreshPlotNextPage = 1404] = "NavigationRefreshPlotNextPage", e[
                e.FunctionGridSelected = 1405] = "FunctionGridSelected", e[e.OnPersonalCardRead = 1406] =
            "OnPersonalCardRead", e[e.OnPersonalCardRefreshRedDot = 1407] = "OnPersonalCardRefreshRedDot", e[e
                .OnHeadIconChange = 1408] = "OnHeadIconChange", e[e.OnSignChange = 1409] = "OnSignChange", e[e
                .OnNameChange = 1410] = "OnNameChange", e[e.OnModifyNameStateChange = 1411] = "OnModifyNameStateChange",
            e[e.OnBirthChange = 1412] = "OnBirthChange", e[e.OnBirthDisplayChange = 1413] = "OnBirthDisplayChange", e[e
                .OnBirthRoleChange = 1414] = "OnBirthRoleChange", e[e.OnCardChange = 1415] = "OnCardChange", e[e
                .ResetRoleFlag = 1416] = "ResetRoleFlag", e[e.OnRoleShowListChange = 1417] = "OnRoleShowListChange", e[e
                .OnRoleElementChange = 1418] = "OnRoleElementChange", e[e.ShowRoleElementChangePreviewEffect = 1419] =
            "ShowRoleElementChangePreviewEffect", e[e.OnChangedActionKeys = 1420] = "OnChangedActionKeys", e[e
                .OnChangedAxisKeys = 1421] = "OnChangedAxisKeys", e[e.SelectRoleTab = 1422] = "SelectRoleTab", e[e
                .SelectRoleTabOutside = 1423] = "SelectRoleTabOutside", e[e.OnFunctionViewShow = 1424] =
            "OnFunctionViewShow", e[e.OnPlayerTitleChange = 1425] = "OnPlayerTitleChange", e[e
                .OnPlayerTitleRefreshRedDot = 1426] = "OnPlayerTitleRefreshRedDot", e[e.OnPlayerTitleUnlock = 1427] =
            "OnPlayerTitleUnlock", e[e.OnPersonalTipStateSet = 1428] = "OnPersonalTipStateSet", e[e
                .LevelFlowSequenceTriggerEvent = 1429] = "LevelFlowSequenceTriggerEvent", e[e.OnLevelFlowFinished =
                1430] = "OnLevelFlowFinished", e[e.UpdatePanelQteWorldTimeDilation = 1431] =
            "UpdatePanelQteWorldTimeDilation", e[e.PanelQteStart = 1432] = "PanelQteStart", e[e.PanelQteEnd = 1433] =
            "PanelQteEnd", e[e.FreeRunningQteStart = 1434] = "FreeRunningQteStart", e[e.CommonQteStart = 1435] =
            "CommonQteStart", e[e.CommonQteEnd = 1436] = "CommonQteEnd", e[e.QtaStart = 1437] = "QtaStart", e[e.QtaEnd =
                1438] = "QtaEnd", e[e.StartHeartBeat = 1439] = "StartHeartBeat", e[e.StopHeartBeat = 1440] =
            "StopHeartBeat", e[e.CreateEffectHandle = 1441] = "CreateEffectHandle", e[e.RemoveEffectHandle = 1442] =
            "RemoveEffectHandle", e[e.LoadEffect = 1443] = "LoadEffect", e[e.BeforePlayEffect = 1444] =
            "BeforePlayEffect", e[e.AfterPlayEffect = 1445] = "AfterPlayEffect", e[e.FinishEffect = 1446] =
            "FinishEffect", e[e.TestQuestAutoPilotFinish = 1447] = "TestQuestAutoPilotFinish", e[e
                .TestQuestFunctionFinish = 1448] = "TestQuestFunctionFinish", e[e.OnRefreshRewardViewItemList = 1449] =
            "OnRefreshRewardViewItemList", e[e.OnRefreshRewardProgressBar = 1450] = "OnRefreshRewardProgressBar", e[e
                .OnRefreshRewardButton = 1451] = "OnRefreshRewardButton", e[e.OnItemRewardNotify = 1452] =
            "OnItemRewardNotify", e[e.OnExploreRewardShowEnd = 1453] = "OnExploreRewardShowEnd", e[e.OnShowRewardView =
                1454] = "OnShowRewardView", e[e.OnCloseRewardView = 1455] = "OnCloseRewardView", e[e
                .OnPlotWaitViewDone = 1456] = "OnPlotWaitViewDone", e[e.OnPlayCameraAnimationStart = 1457] =
            "OnPlayCameraAnimationStart", e[e.OnPlayCameraAnimationFinish = 1458] = "OnPlayCameraAnimationFinish", e[e
                .CommunicateFinished = 1459] = "CommunicateFinished", e[e.CommunicateAgain = 1460] = "CommunicateAgain",
            e[e.ChallengeAgain = 1461] = "ChallengeAgain", e[e.OnPhotographSetUpViewVisibleChanged = 1462] =
            "OnPhotographSetUpViewVisibleChanged", e[e.OnEntityCameraOneSituationChanged = 1463] =
            "OnEntityCameraOneSituationChanged", e[e.OnEntityCameraMissTarget = 1464] = "OnEntityCameraMissTarget", e[e
                .OnEntityCameraOptionalSituationChanged = 1465] = "OnEntityCameraOptionalSituationChanged", e[e
                .OnEntityCameraSearchGreat = 1466] = "OnEntityCameraSearchGreat", e[e.OnEntityCameraFinished = 1467] =
            "OnEntityCameraFinished", e[e.OnScreenShotDone = 1468] = "OnScreenShotDone", e[e.OnPhotographSetVisible =
                1469] = "OnPhotographSetVisible", e[e.OnChangeFovByOption = 1470] = "OnChangeFovByOption", e[e
                .NotifyBtFightPhotoTaskFinish = 1471] = "NotifyBtFightPhotoTaskFinish", e[e.OnChangeFightPhotoOption =
                1472] = "OnChangeFightPhotoOption", e[e.OnNeedShowFightPhotoFocus = 1473] = "OnNeedShowFightPhotoFocus",
            e[e.OnRefreshFightPhotoLevelRedDot = 1474] = "OnRefreshFightPhotoLevelRedDot", e[e
                .OnSyncFightPhotoTiltAngle = 1475] = "OnSyncFightPhotoTiltAngle", e[e.OnSubmitItemSuccess = 1476] =
            "OnSubmitItemSuccess", e[e.OnSubmitItemFail = 1477] = "OnSubmitItemFail", e[e.OnSubmitItemLevelUp = 1478] =
            "OnSubmitItemLevelUp", e[e.OnSubmitItemLevelMax = 1479] = "OnSubmitItemLevelMax", e[e
                .OnCameraSequenceSetUiVisible = 1480] = "OnCameraSequenceSetUiVisible", e[e
                .OnUiScreenRootVisibleChange = 1481] = "OnUiScreenRootVisibleChange", e[e
                .OnTurntableControllerBusyStateChange = 1482] = "OnTurntableControllerBusyStateChange", e[e
                .OnAnyProgressControlEnableStateChange = 1483] = "OnAnyProgressControlEnableStateChange", e[e
                .OnDropItemSuccess = 1484] = "OnDropItemSuccess", e[e.OnInteractDropItemSuccess = 1485] =
            "OnInteractDropItemSuccess", e[e.OnExecuteUiCameraSequenceEvent = 1486] = "OnExecuteUiCameraSequenceEvent",
            e[e.OnInputAnyKey = 1487] = "OnInputAnyKey", e[e.OnImmersiveInputStateChange = 1488] =
            "OnImmersiveInputStateChange", e[e.OnAddDynamicOption = 1489] = "OnAddDynamicOption", e[e
                .OnRemoveDynamicOption = 1490] = "OnRemoveDynamicOption", e[e.OnFilterDataUpdate = 1491] =
            "OnFilterDataUpdate", e[e.OnPlayNpcPerformSequence = 1492] = "OnPlayNpcPerformSequence", e[e
                .OnNpcPerformSequenceFinished = 1493] = "OnNpcPerformSequenceFinished", e[e
                .OnAntiqueShopUpgradeSequenceFinished = 1494] = "OnAntiqueShopUpgradeSequenceFinished", e[e
                .OnAntiqueShopLevelMaxSequenceFinished = 1495] = "OnAntiqueShopLevelMaxSequenceFinished", e[e
                .OnAntiqueShopUpgradeSequencePlayFail = 1496] = "OnAntiqueShopUpgradeSequencePlayFail", e[e
                .OnCookSuccessSequenceFinished = 1497] = "OnCookSuccessSequenceFinished", e[e
                .OnBeginPlayCookSuccessDisplay = 1498] = "OnBeginPlayCookSuccessDisplay", e[e
                .OnPlayCookSuccessDisplayFinished = 1499] = "OnPlayCookSuccessDisplayFinished", e[e
                .OnBeginPlayCookFailDisplay = 1500] = "OnBeginPlayCookFailDisplay", e[e.OnPlayCookFailDisplayFinished =
                1501] = "OnPlayCookFailDisplayFinished", e[e.OnBeginPlayCompositeWorkingDisplay = 1502] =
            "OnBeginPlayCompositeWorkingDisplay", e[e.OnPlayCompositeWorkingDisplayFinished = 1503] =
            "OnPlayCompositeWorkingDisplayFinished", e[e.OnBeginPlayForgingWorkingDisplay = 1504] =
            "OnBeginPlayForgingWorkingDisplay", e[e.OnPlayForgingWorkingDisplayFinished = 1505] =
            "OnPlayForgingWorkingDisplayFinished", e[e.OnCharFootOnTheGround = 1506] = "OnCharFootOnTheGround", e[e
                .BattleViewActiveSequenceFinish = 1507] = "BattleViewActiveSequenceFinish", e[e.ShowFloatTips = 1508] =
            "ShowFloatTips", e[e.SmartObjectAiAlterNotify = 1509] = "SmartObjectAiAlterNotify", e[e.OnSetActorHidden =
                1510] = "OnSetActorHidden", e[e.OnPreSetActorHidden = 1511] = "OnPreSetActorHidden", e[e
                .OnCheckGamePing = 1512] = "OnCheckGamePing", e[e.OnRemoveItemRedDot = 1513] = "OnRemoveItemRedDot", e[e
                .RunGm = 1514] = "RunGm", e[e.GmHandleActionFailed = 1515] = "GmHandleActionFailed", e[e
                .TestEffectAddDaRec = 1516] = "TestEffectAddDaRec", e[e.TestEffectAddEffectRec = 1517] =
            "TestEffectAddEffectRec", e[e.TestManuallyGarbageCollection = 1518] = "TestManuallyGarbageCollection", e[e
                .GmEntityPerformanceTestFinish = 1519] = "GmEntityPerformanceTestFinish", e[e.GmOnlyShowMiniMap =
            1520] = "GmOnlyShowMiniMap", e[e.GmOnlyShowJoyStick = 1521] = "GmOnlyShowJoyStick", e[e
                .GmHideMissionAndBossName = 1522] = "GmHideMissionAndBossName", e[e.RogueBattleDescModeChange = 1523] =
            "RogueBattleDescModeChange", e[e.RogueBattleSelectOption = 1524] = "RogueBattleSelectOption", e[e
                .RogueBattleSelectOptionPreview = 1525] = "RogueBattleSelectOptionPreview", e[e
                .RoguelikeCloseGainSelectView = 1526] = "RoguelikeCloseGainSelectView", e[e.RoguelikeDataUpdate =
            1527] = "RoguelikeDataUpdate", e[e.RoguelikeChooseDataResult = 1528] = "RoguelikeChooseDataResult", e[e
                .RoguelikeChooseDataNotify = 1529] = "RoguelikeChooseDataNotify", e[e.RoguelikeInfoSelectedToken =
            1530] = "RoguelikeInfoSelectedToken", e[e.RoguelikeRefreshGain = 1531] = "RoguelikeRefreshGain", e[e
                .RoguelikeSelectSkill = 1532] = "RoguelikeSelectSkill", e[e.RoguelikeTalentLevelUp = 1533] =
            "RoguelikeTalentLevelUp", e[e.RoguelikeCurrencyUpdate = 1534] = "RoguelikeCurrencyUpdate", e[e
                .RoguelikeSelectToken = 1535] = "RoguelikeSelectToken", e[e.RoguelikeSelectSeason = 1536] =
            "RoguelikeSelectSeason", e[e.RoguelikeGetTokenReward = 1537] = "RoguelikeGetTokenReward", e[e
                .RogueTermUnlock = 1538] = "RogueTermUnlock", e[e.RoguelikeHasSelectEntryAndShow = 1539] =
            "RoguelikeHasSelectEntryAndShow", e[e.RoguelikeArchiveSaved = 1540] = "RoguelikeArchiveSaved", e[e
                .WeeklyRogueInstDataUpdate = 1541] = "WeeklyRogueInstDataUpdate", e[e.WeeklyRogueSelectOption = 1542] =
            "WeeklyRogueSelectOption", e[e.WeeklyRogueDescModeChange = 1543] = "WeeklyRogueDescModeChange", e[e
                .WeeklyRogueShopSelect = 1544] = "WeeklyRogueShopSelect", e[e.WeeklyRogueRefreshScoreRedDot = 1545] =
            "WeeklyRogueRefreshScoreRedDot", e[e.WeeklyRogueCycleRefresh = 1546] = "WeeklyRogueCycleRefresh", e[e
                .WeeklyRogueRedDotInfoRefresh = 1547] = "WeeklyRogueRedDotInfoRefresh", e[e
                .WeeklyRogueBurstEnableChange = 1548] = "WeeklyRogueBurstEnableChange", e[e.MapDragMoveForward = 1549] =
            "MapDragMoveForward", e[e.MapDragMoveRight = 1550] = "MapDragMoveRight", e[e
                .PermanentRogueBattleSummaryInfoToggle = 1551] = "PermanentRogueBattleSummaryInfoToggle", e[e
                .PermanentRogueRewardUpdate = 1552] = "PermanentRogueRewardUpdate", e[e
                .PermanentRogueSeasonRedDotUpdate = 1553] = "PermanentRogueSeasonRedDotUpdate", e[e
                .PermanentRogueSkillCurrencyRedDotUpdate = 1554] = "PermanentRogueSkillCurrencyRedDotUpdate", e[e
                .RogueResSelectSkill = 1555] = "RogueResSelectSkill", e[e.RogueResTalentLevelUp = 1556] =
            "RogueResTalentLevelUp", e[e.RogueResEnterInstClicked = 1557] = "RogueResEnterInstClicked", e[e
                .RogueResEndingSwitch = 1558] = "RogueResEndingSwitch", e[e.RogueResEndingRedDotUpdate = 1559] =
            "RogueResEndingRedDotUpdate", e[e.RogueResMapSummaryTeamUpdate = 1560] = "RogueResMapSummaryTeamUpdate", e[e
                .RogueResMapSummaryFettersSubTabUpdate = 1561] = "RogueResMapSummaryFettersSubTabUpdate", e[e
                .RogueResMapSummaryTeamToBondUpdate = 1562] = "RogueResMapSummaryTeamToBondUpdate", e[e
                .RogueResMapSummaryBondUpdate = 1563] = "RogueResMapSummaryBondUpdate", e[e.RogueViewInfoRefresh =
            1564] = "RogueViewInfoRefresh", e[e.RogueResMapSummaryTeamShowAgain = 1565] =
            "RogueResMapSummaryTeamShowAgain", e[e.RogueTeamEditViewLinkBtnRefresh = 1566] =
            "RogueTeamEditViewLinkBtnRefresh", e[e.RogueMapMoveTweenStarOrEnd = 1567] = "RogueMapMoveTweenStarOrEnd", e[
                e.RogueMapEventDetailOpenOrClose = 1568] = "RogueMapEventDetailOpenOrClose", e[e.RogueResTeamLvChange =
                1569] = "RogueResTeamLvChange", e[e.RogueResMoodChange = 1570] = "RogueResMoodChange", e[e
                .RogueResNewRoleFlagChange = 1571] = "RogueResNewRoleFlagChange", e[e.OnPreparePhotoScreenShot = 1572] =
            "OnPreparePhotoScreenShot", e[e.OnMarkItemViewCreate = 1573] = "OnMarkItemViewCreate", e[e
                .OnMarkItemViewDestroy = 1574] = "OnMarkItemViewDestroy", e[e.TakeMarkComponentEnterContainer = 1575] =
            "TakeMarkComponentEnterContainer", e[e.TakeMarkComponentExitContainer = 1576] =
            "TakeMarkComponentExitContainer", e[e.OnMarkItemViewEnter = 1577] = "OnMarkItemViewEnter", e[e
                .OnMarkItemViewExit = 1578] = "OnMarkItemViewExit", e[e.LogCustomMarkInfo = 1579] = "LogCustomMarkInfo",
            e[e.OnOpenSystemFeed = 1580] = "OnOpenSystemFeed", e[e.OnCloseSystemFeed = 1581] = "OnCloseSystemFeed", e[e
                .OnDeliveryProps = 1582] = "OnDeliveryProps", e[e.OnWorldMapTrackMarkItem = 1583] =
            "OnWorldMapTrackMarkItem", e[e.OnSundialRingChangeShine = 1584] = "OnSundialRingChangeShine", e[e
                .OnSundialRingSwitch = 1585] = "OnSundialRingSwitch", e[e.OnNeedUpdateSundialTips = 1586] =
            "OnNeedUpdateSundialTips", e[e.OnSignalDeviceLinkingCheck = 1587] = "OnSignalDeviceLinkingCheck", e[e
                .OnSignalDeviceReset = 1588] = "OnSignalDeviceReset", e[e.OnSignalDeviceLinking = 1589] =
            "OnSignalDeviceLinking", e[e.OnSignalDeviceFinish = 1590] = "OnSignalDeviceFinish", e[e
                .OnOverlapSceneItemExploreInteractRange = 1591] = "OnOverlapSceneItemExploreInteractRange", e[e
                .OnUseMapExploreToolSuccess = 1592] = "OnUseMapExploreToolSuccess", e[e
                .OnMapExploreToolPlaceNumUpdated = 1593] = "OnMapExploreToolPlaceNumUpdated", e[e.DoLeaveLevel = 1594] =
            "DoLeaveLevel", e[e.OnInstanceChange = 1595] = "OnInstanceChange", e[e.RefreshInputData = 1596] =
            "RefreshInputData", e[e.ClearSceneBegin = 1597] = "ClearSceneBegin", e[e.OnExploreProgressResponse = 1598] =
            "OnExploreProgressResponse", e[e.OnReceiveAreaStageRewardResponse = 1599] =
            "OnReceiveAreaStageRewardResponse";
        e[e.OnAreaExploreProgressUpdate = 1600] = "OnAreaExploreProgressUpdate", e[e.ToggleShowCustomMark = 1601] =
            "ToggleShowCustomMark", e[e.ToggleShowCompletedPlayMark = 1602] = "ToggleShowCompletedPlayMark", e[e
                .RedDotUpdateMapAreaBoxReward = 1603] = "RedDotUpdateMapAreaBoxReward", e[e.AreaPlayPointUpdate =
            1604] = "AreaPlayPointUpdate", e[e.AreaStoryProgressSave = 1605] = "AreaStoryProgressSave", e[e
                .NavigateMarkAndShowRange = 1606] = "NavigateMarkAndShowRange", e[e.HideNavigateMarkRange = 1607] =
            "HideNavigateMarkRange", e[e.UpdateOnlinePlayersArea = 1608] = "UpdateOnlinePlayersArea", e[e
                .PlayerMarkItemChanged = 1609] = "PlayerMarkItemChanged", e[e.OpenExploreAreaDetailViewFromMap = 1610] =
            "OpenExploreAreaDetailViewFromMap", e[e.OnExploreScoreRewardResponse = 1611] =
            "OnExploreScoreRewardResponse", e[e.OnCountryExploreScoreInfoResponse = 1612] =
            "OnCountryExploreScoreInfoResponse", e[e.OnExploreLevelNotify = 1613] = "OnExploreLevelNotify", e[e
                .ShipTowerStageUpdate = 1614] = "ShipTowerStageUpdate", e[e.ShipTowerRewardReceive = 1615] =
            "ShipTowerRewardReceive", e[e.ShipTowerBattleTip = 1616] = "ShipTowerBattleTip", e[e
                .ShipTowerSureResetStage = 1617] = "ShipTowerSureResetStage", e[e.ShipTowerSureCoverChallenge = 1618] =
            "ShipTowerSureCoverChallenge", e[e.ShipTowerTeamRecommendApplyFinish = 1619] =
            "ShipTowerTeamRecommendApplyFinish", e[e.BattleUiToggleShipTowerBuffInfo = 1620] =
            "BattleUiToggleShipTowerBuffInfo", e[e.RedDotUpdateShipTowerReward = 1621] = "RedDotUpdateShipTowerReward",
            e[e.OpenActivityViewShipTower = 1622] = "OpenActivityViewShipTower", e[e.ShipTowerBuffNewUpdate = 1623] =
            "ShipTowerBuffNewUpdate", e[e.ShipTowerEndlessRecordUpdate = 1624] = "ShipTowerEndlessRecordUpdate", e[e
                .DangoMonopolyTaskUpdate = 1625] = "DangoMonopolyTaskUpdate", e[e.DangoMonopolyMoveStart = 1626] =
            "DangoMonopolyMoveStart", e[e.DangoMonopolyMovePause = 1627] = "DangoMonopolyMovePause", e[e
                .DangoMonopolyMoveContinue = 1628] = "DangoMonopolyMoveContinue", e[e.DangoMonopolyMoveEnd = 1629] =
            "DangoMonopolyMoveEnd", e[e.DangoMonopolyEnterNextRound = 1630] = "DangoMonopolyEnterNextRound", e[e
                .DangoMonopolyBoardRewardUpdate = 1631] = "DangoMonopolyBoardRewardUpdate", e[e
                .DangoMonopolyGridRewardUpdate = 1632] = "DangoMonopolyGridRewardUpdate", e[e
                .DangoMonopolyStartShowProcess = 1633] = "DangoMonopolyStartShowProcess", e[e
                .DangoMonopolyEndShowProcess = 1634] = "DangoMonopolyEndShowProcess", e[e.DangoMonopolyTransitionClose =
                1635] = "DangoMonopolyTransitionClose", e[e.DangoMonopolyMoveStepStartOrEnd = 1636] =
            "DangoMonopolyMoveStepStartOrEnd", e[e.DangoMonopolyViewStart = 1637] = "DangoMonopolyViewStart", e[e
                .DangoMonopolyViewShowProcessStartOrEnd = 1638] = "DangoMonopolyViewShowProcessStartOrEnd", e[e
                .DangoMonopolyCameraFocusOnMainDango = 1639] = "DangoMonopolyCameraFocusOnMainDango", e[e
                .RedDotUpdateDangoMonopolyTask = 1640] = "RedDotUpdateDangoMonopolyTask", e[e
                .RedDotUpdateDangoMonopolyNum = 1641] = "RedDotUpdateDangoMonopolyNum", e[e
                .RedDotUpdateDangoMonopolyRound = 1642] = "RedDotUpdateDangoMonopolyRound", e[e
                .MoraleProgressRewardUpdate = 1643] = "MoraleProgressRewardUpdate", e[e.MoraleProgressScoreUpdate =
                1644] = "MoraleProgressScoreUpdate", e[e.MoraleAreaChangeFlag = 1645] = "MoraleAreaChangeFlag", e[e
                .RedDotUpdateMoraleScoreBox = 1646] = "RedDotUpdateMoraleScoreBox", e[e.RedDotUpdateMoraleFlagBox =
                1647] = "RedDotUpdateMoraleFlagBox", e[e.RedDotUpdateMoraleAreaBuff = 1648] =
            "RedDotUpdateMoraleAreaBuff", e[e.BattleUiToggleMoraleBuffInfo = 1649] = "BattleUiToggleMoraleBuffInfo", e[e
                .OnMoralePromptShow = 1650] = "OnMoralePromptShow", e[e.ActivityMapExploreStateUpdate = 1651] =
            "ActivityMapExploreStateUpdate", e[e.OnSignalCatchSuccess = 1652] = "OnSignalCatchSuccess", e[e
                .OnSignalCatchFailed = 1653] = "OnSignalCatchFailed", e[e.OnSignalCatchStart = 1654] =
            "OnSignalCatchStart", e[e.OnSignalCatchContinue = 1655] = "OnSignalCatchContinue", e[e
                .OnSignalCatchStartAgain = 1656] = "OnSignalCatchStartAgain", e[e.RefreshMonthCardRedDot = 1657] =
            "RefreshMonthCardRedDot", e[e.OnSetJoystickMode = 1658] = "OnSetJoystickMode", e[e
                .OnSetMotorcycleJoystickMode = 1659] = "OnSetMotorcycleJoystickMode", e[e
                .OnMotorcycleRoundJoystickChanged = 1660] = "OnMotorcycleRoundJoystickChanged", e[e
                .OnOverlapEncloseSpace = 1661] = "OnOverlapEncloseSpace", e[e.OnEncloseSpaceTypeChange = 1662] =
            "OnEncloseSpaceTypeChange", e[e.OnSubLevelAdded = 1663] = "OnSubLevelAdded", e[e.OnLevelEnvChange = 1664] =
            "OnLevelEnvChange", e[e.OnWorldOriginInUiMode = 1665] = "OnWorldOriginInUiMode", e[e
                .OnAndroidConfigurationChange = 1666] = "OnAndroidConfigurationChange", e[e.OnChatPlayerInfoChanged =
                1667] = "OnChatPlayerInfoChanged", e[e.OnPlotTransitionRemoveCallback = 1668] =
            "OnPlotTransitionRemoveCallback", e[e.OnEnterOrExitExecutionRange = 1669] = "OnEnterOrExitExecutionRange",
            e[e.OnExecutionOptionChange = 1670] = "OnExecutionOptionChange", e[e.OnInteractActionEnd = 1671] =
            "OnInteractActionEnd", e[e.OnBeforeCharActionWithTarget = 1672] = "OnBeforeCharActionWithTarget", e[e
                .CharActionStateChange = 1673] = "CharActionStateChange", e[e.MReady = 1674] = "MReady", e[e
                .OnLevelFuncFlagSet = 1675] = "OnLevelFuncFlagSet", e[e.OnLevelFuncFlagChanged = 1676] =
            "OnLevelFuncFlagChanged", e[e.OnRefreshRewardView = 1677] = "OnRefreshRewardView", e[e
                .OnRefreshSpecialItemAllowReqUse = 1678] = "OnRefreshSpecialItemAllowReqUse", e[e
                .OnSdkFocusStateChange = 1679] = "OnSdkFocusStateChange", e[e.ReconnectClearData = 1680] =
            "ReconnectClearData", e[e.OnPreEndPIE = 1681] = "OnPreEndPIE", e[e.NoticeJourneyReceive = 1682] =
            "NoticeJourneyReceive", e[e.OnEntityInOutRangeLocal = 1683] = "OnEntityInOutRangeLocal", e[e
                .OnMyPlayerInOutRangeLocal = 1684] = "OnMyPlayerInOutRangeLocal", e[e.OnActorInOutRangeLocal = 1685] =
            "OnActorInOutRangeLocal", e[e.OnEntityInOutRangeOnline = 1686] = "OnEntityInOutRangeOnline", e[e
                .OnPlayerInOutRangeOnline = 1687] = "OnPlayerInOutRangeOnline", e[e.RoleTriggerInit = 1688] =
            "RoleTriggerInit", e[e.OnSetLoginServerId = 1689] = "OnSetLoginServerId", e[e.SetDecalShadowEnabled =
            1690] = "SetDecalShadowEnabled", e[e.OnSelectTimePreset = 1691] = "OnSelectTimePreset", e[e
                .OnGlobalUiSceneStateChanged = 1692] = "OnGlobalUiSceneStateChanged", e[e.OnSetGamePaused = 1693] =
            "OnSetGamePaused", e[e.OnActionKeyChanged = 1694] = "OnActionKeyChanged", e[e.OnAxisKeyChanged = 1695] =
            "OnAxisKeyChanged", e[e.BeamCastStart = 1696] = "BeamCastStart", e[e.BeamCastStop = 1697] = "BeamCastStop",
            e[e.BeamCastActorChange = 1698] = "BeamCastActorChange", e[e.BeamReflectStart = 1699] = "BeamReflectStart",
            e[e.BeamReflectStop = 1700] = "BeamReflectStop", e[e.OnResetPhotographCamera = 1701] =
            "OnResetPhotographCamera", e[e.OnSpecialItemNotAllow = 1702] = "OnSpecialItemNotAllow", e[e
                .OnMarkItemShowStateChange = 1703] = "OnMarkItemShowStateChange", e[e.OnMarkItemUpdateMarkHideInfo =
                1704] = "OnMarkItemUpdateMarkHideInfo", e[e.OnTimeStopRequest = 1705] = "OnTimeStopRequest", e[e
                .OnAbsoluteTimeStop = 1706] = "OnAbsoluteTimeStop", e[e.OnFightTestEnd = 1707] = "OnFightTestEnd", e[e
                .OnManipulateShowLandTips = 1708] = "OnManipulateShowLandTips", e[e.BeforeUiModelLoadStart = 1709] =
            "BeforeUiModelLoadStart", e[e.OnUiModelRoleConfigIdChange = 1710] = "OnUiModelRoleConfigIdChange", e[e
                .OnUiModelRoleDataIdChange = 1711] = "OnUiModelRoleDataIdChange", e[e.OnUiModelStartLoad = 1712] =
            "OnUiModelStartLoad", e[e.OnUiModelLoadComplete = 1713] = "OnUiModelLoadComplete", e[e
                .OnUiModelSetMorphTypeComplete = 1714] = "OnUiModelSetMorphTypeComplete", e[e.OnUiModelVisibleChange =
                1715] = "OnUiModelVisibleChange", e[e.OnUiModelSetDitherEffect = 1716] = "OnUiModelSetDitherEffect", e[e
                .WorldMapSubMapChanged = 1717] = "WorldMapSubMapChanged", e[e.WorldMapSubMapChangedFromUpdate = 1718] =
            "WorldMapSubMapChangedFromUpdate", e[e.WorldMapSelectMultiMap = 1719] = "WorldMapSelectMultiMap", e[e
                .RoguelikePopularEntriesChange = 1720] = "RoguelikePopularEntriesChange", e[e
                .OnSceneItemSplineMoveBroken = 1721] = "OnSceneItemSplineMoveBroken", e[e.OnSceneItemSplineMoveStarted =
                1722] = "OnSceneItemSplineMoveStarted", e[e.OnSceneItemSplineMoveStopped = 1723] =
            "OnSceneItemSplineMoveStopped", e[e.OnSceneItemMoveBroken = 1724] = "OnSceneItemMoveBroken", e[e
                .OnSceneItemMoveStopped = 1725] = "OnSceneItemMoveStopped", e[e.OnSceneItemRotateStopped = 1726] =
            "OnSceneItemRotateStopped", e[e.OnFragmentMemoryDataUpdate = 1727] = "OnFragmentMemoryDataUpdate", e[e
                .OnFragmentMemoryCollectUpdate = 1728] = "OnFragmentMemoryCollectUpdate", e[e.OnFragmentTopicSelect =
                1729] = "OnFragmentTopicSelect", e[e.OnFragmentTopicClick = 1730] = "OnFragmentTopicClick", e[e
                .FragmentRewardRedDot = 1731] = "FragmentRewardRedDot", e[e.FragmentRewardTopicRedDot = 1732] =
            "FragmentRewardTopicRedDot", e[e.FragmentRewardEntranceRedDot = 1733] = "FragmentRewardEntranceRedDot", e[e
                .OnChangeBossRushBuff = 1734] = "OnChangeBossRushBuff", e[e.RequestChangeBossRushView = 1735] =
            "RequestChangeBossRushView", e[e.BossRushDataUpdate = 1736] = "BossRushDataUpdate", e[e
                .BossRefreshBossRushRewardRedDot = 1737] = "BossRefreshBossRushRewardRedDot", e[e
                .BossRefreshBossRushReward = 1738] = "BossRefreshBossRushReward", e[e.BossRushBuffTabChange = 1739] =
            "BossRushBuffTabChange", e[e.BossRushSubViewChanged = 1740] = "BossRushSubViewChanged", e[e
                .BossRushTaskStateChanged = 1741] = "BossRushTaskStateChanged", e[e.RefreshMowingTowerData = 1742] =
            "RefreshMowingTowerData", e[e.RefreshMowingTowerRewardRedDot = 1743] = "RefreshMowingTowerRewardRedDot", e[e
                .RefreshMowingTowerReward = 1744] = "RefreshMowingTowerReward", e[e.ChangeMowingTowerBuff = 1745] =
            "ChangeMowingTowerBuff", e[e.ChangeMowingTowerMainView = 1746] = "ChangeMowingTowerMainView", e[e
                .TowerDefenseOnOpenPhantomView = 1747] = "TowerDefenseOnOpenPhantomView", e[e
                .TowerDefenseOnClickOnePhantom = 1748] = "TowerDefenseOnClickOnePhantom", e[e
                .TowerDefenseSelfPhantomConfirm = 1749] = "TowerDefenseSelfPhantomConfirm", e[e
                .TowerDefensePhantomChanged = 1750] = "TowerDefensePhantomChanged", e[e
                .TowerDefenseBeforeConfirmQuickRoleSelect = 1751] = "TowerDefenseBeforeConfirmQuickRoleSelect", e[e
                .TowerDefenseOnWaveChanged = 1752] = "TowerDefenseOnWaveChanged", e[e
                .TowerDefenseOnActivityInfoUpdateNotify = 1753] = "TowerDefenseOnActivityInfoUpdateNotify", e[e
                .TowerDefenseOnInstanceInfoUpdateNotify = 1754] = "TowerDefenseOnInstanceInfoUpdateNotify", e[e
                .TowerDefenseOnPhantomInfoUpdateNotify = 1755] = "TowerDefenseOnPhantomInfoUpdateNotify", e[e
                .TowerDefenseShowInBattleView = 1756] = "TowerDefenseShowInBattleView", e[e
                .TowerDefenseOnShowPhantomInFormation = 1757] = "TowerDefenseOnShowPhantomInFormation", e[e
                .TowerDefenseOnTowerDefenseBattleEndNotify = 1758] = "TowerDefenseOnTowerDefenseBattleEndNotify", e[e
                .TowerDefenseDataInit = 1759] = "TowerDefenseDataInit", e[e.OnBeforeDestroyInstanceDungeonEntranceView =
                1760] = "OnBeforeDestroyInstanceDungeonEntranceView", e[e.TrapFollowerSkillCd = 1761] =
            "TrapFollowerSkillCd", e[e.RefreshTrapDefensePsFeedback = 1762] = "RefreshTrapDefensePsFeedback", e[e
                .TowerDefenseRecycleRaycastNotify = 1763] = "TowerDefenseRecycleRaycastNotify", e[e
                .TowerDefenseEventStepUpdate = 1764] = "TowerDefenseEventStepUpdate", e[e.TowerDefenseEventNotifyType =
                1765] = "TowerDefenseEventNotifyType", e[e.TrapDefenseMapMarkRemoved = 1766] =
            "TrapDefenseMapMarkRemoved", e[e.TrapDefenseMapChanged = 1767] = "TrapDefenseMapChanged", e[e
                .TrapDefenseComboNumChange = 1768] = "TrapDefenseComboNumChange", e[e.TrapDefenseOnSystemInfoNotify =
                1769] = "TrapDefenseOnSystemInfoNotify", e[e.OnClickEnterInstanceSingle = 1770] =
            "OnClickEnterInstanceSingle", e[e.OnNeedRefreshByProtocol = 1771] = "OnNeedRefreshByProtocol", e[e
                .MowingBasicBuffGridItemClick = 1772] = "MowingBasicBuffGridItemClick", e[e
                .MowingSuperBuffGridItemClick = 1773] = "MowingSuperBuffGridItemClick", e[e
                .MowingRiskInBattleViewSetActive = 1774] = "MowingRiskInBattleViewSetActive", e[e
                .MowingRiskInBattleRootUpdate = 1775] = "MowingRiskInBattleRootUpdate", e[e
                .MowingRiskOnInstanceClearRewardResponse = 1776] = "MowingRiskOnInstanceClearRewardResponse", e[e
                .MowingRiskOnScoreRewardResponse = 1777] = "MowingRiskOnScoreRewardResponse", e[e
                .MowingRiskOnBuffCountRewardResponse = 1778] = "MowingRiskOnBuffCountRewardResponse", e[e
                .MowingRiskOnRefreshRewardRedDot = 1779] = "MowingRiskOnRefreshRewardRedDot", e[e
                .MowingRiskOnRefreshBuffAllRedDot = 1780] = "MowingRiskOnRefreshBuffAllRedDot", e[e
                .MowingRiskOnBuffTipsAfterDestroy = 1781] = "MowingRiskOnBuffTipsAfterDestroy", e[e
                .MowingRiskOnNeedPlayLevelUpSequence = 1782] = "MowingRiskOnNeedPlayLevelUpSequence", e[e
                .MowingRiskOnGetReward = 1783] = "MowingRiskOnGetReward", e[e.SpecialOpenMapAction = 1784] =
            "SpecialOpenMapAction", e[e.VersionPreheatRewardResponse = 1785] = "VersionPreheatRewardResponse", e[e
                .VersionPreheatOnClickVote = 1786] = "VersionPreheatOnClickVote", e[e.VersionPreheatSendVote = 1787] =
            "VersionPreheatSendVote", e[e.Spring25DrawRewardDone = 1788] = "Spring25DrawRewardDone", e[e
                .Spring25SkinRewardDone = 1789] = "Spring25SkinRewardDone", e[e.Spring25InviteDone = 1790] =
            "Spring25InviteDone", e[e.Spring25SelectLetter = 1791] = "Spring25SelectLetter", e[e
                .Spring25ActivityParseDone = 1792] = "Spring25ActivityParseDone", e[e.Spring25CloseLetterList = 1793] =
            "Spring25CloseLetterList", e[e.Spring25UnlockAnimDone = 1794] = "Spring25UnlockAnimDone", e[e
                .OnSetGameModeDataDone = 1795] = "OnSetGameModeDataDone", e[e.OnBossRushBuffViewOpened = 1796] =
            "OnBossRushBuffViewOpened", e[e.OnTutorialTipExistChanged = 1797] = "OnTutorialTipExistChanged", e[e
                .OnTutorialUpdate = 1798] = "OnTutorialUpdate", e[e.AddLevelLoadingTimeDilationTag = 1799] =
            "AddLevelLoadingTimeDilationTag", e[e.RemoveLevelLoadingTimeDilationTag = 1800] =
            "RemoveLevelLoadingTimeDilationTag", e[e.RogueLevelLoadingLockTimeDilation = 1801] =
            "RogueLevelLoadingLockTimeDilation", e[e.RogueLevelLoadingUnlockTimeDilation = 1802] =
            "RogueLevelLoadingUnlockTimeDilation", e[e.BusinessInvestResult = 1803] = "BusinessInvestResult", e[e
                .SetDelegationResultData = 1804] = "SetDelegationResultData", e[e.PopularityChange = 1805] =
            "PopularityChange", e[e.OpenTipsTravelView = 1806] = "OpenTipsTravelView", e[e.OpenTipsShopView = 1807] =
            "OpenTipsShopView", e[e.UnlockMoonChasingData = 1808] = "UnlockMoonChasingData", e[e
                .RefreshCorniceMeetingRedDot = 1809] = "RefreshCorniceMeetingRedDot", e[e
                .OnClickActivityCorniceMeetingTab = 1810] = "OnClickActivityCorniceMeetingTab", e[e
                .OnPlayerFollowerConfigChanged = 1811] = "OnPlayerFollowerConfigChanged", e[e
                .OnPlayerFollowerPossessed = 1812] = "OnPlayerFollowerPossessed", e[e.OnPlayerFollowerUnPossessed =
                1813] = "OnPlayerFollowerUnPossessed", e[e.OnPlayerFollowerEnableChange = 1814] =
            "OnPlayerFollowerEnableChange", e[e.OnFollowerAdd = 1815] = "OnFollowerAdd", e[e.BuildAnimFinish = 1816] =
            "BuildAnimFinish", e[e.ConditionUnlockRole = 1817] = "ConditionUnlockRole", e[e.TakenRewardTargetData =
                1818] = "TakenRewardTargetData", e[e.RefreshRewardTargetData = 1819] = "RefreshRewardTargetData", e[e
                .RefreshDelegate = 1820] = "RefreshDelegate", e[e.ElevatorMove = 1821] = "ElevatorMove", e[e
                .OnHighSpeedModeChanged = 1822] = "OnHighSpeedModeChanged", e[e.SlowStreamingBySoar = 1823] =
            "SlowStreamingBySoar", e[e.OnDropDownListVisibleChanged = 1824] = "OnDropDownListVisibleChanged", e[e
                .OnGlobalFootstepMaterialChange = 1825] = "OnGlobalFootstepMaterialChange", e[e
                .OnForbidWeatherStateChange = 1826] = "OnForbidWeatherStateChange", e[e.OnPortalRegister = 1827] =
            "OnPortalRegister", e[e.OnPortalUnRegister = 1828] = "OnPortalUnRegister", e[e
                .OnRolePassPortalBeforeTeleport = 1829] = "OnRolePassPortalBeforeTeleport", e[e
                .OnRolePassPortalAfterTeleport = 1830] = "OnRolePassPortalAfterTeleport", e[e.OnEnterVehicle = 1831] =
            "OnEnterVehicle", e[e.OnLeaveVehicle = 1832] = "OnLeaveVehicle", e[e.OnVehicleBeenEntered = 1833] =
            "OnVehicleBeenEntered", e[e.OnVehicleBeenLeaved = 1834] = "OnVehicleBeenLeaved", e[e
                .OnEnterVehicleAtOnceResponse = 1835] = "OnEnterVehicleAtOnceResponse", e[e
                .OnLeaveVehicleAtOnceResponse = 1836] = "OnLeaveVehicleAtOnceResponse", e[e.OnEnterVehicleRideSharing =
                1837] = "OnEnterVehicleRideSharing", e[e.OnLeaveVehicleRideSharing = 1838] =
            "OnLeaveVehicleRideSharing", e[e.OnChangeRideSharingPassenger = 1839] = "OnChangeRideSharingPassenger", e[e
                .OnRemoveRideSharingPassenger = 1840] = "OnRemoveRideSharingPassenger", e[e
                .OnChangeRideSharingPassengerResponse = 1841] = "OnChangeRideSharingPassengerResponse", e[e
                .OnRemoveRideSharingPassengerResponse = 1842] = "OnRemoveRideSharingPassengerResponse", e[e
                .OnChangeRideSharingPassengerNotify = 1843] = "OnChangeRideSharingPassengerNotify", e[e
                .OnRemoveRideSharingPassengerNotify = 1844] = "OnRemoveRideSharingPassengerNotify", e[e
                .OnSpecialVehicleShareNotify = 1845] = "OnSpecialVehicleShareNotify", e[e
                .OnMovieMotorRideSharingModeChangeRequest = 1846] = "OnMovieMotorRideSharingModeChangeRequest", e[e
                .OnMovieMotorRideSharingModeChangeResponse = 1847] = "OnMovieMotorRideSharingModeChangeResponse", e[e
                .OnVehicleSkillEnableChanged = 1848] = "OnVehicleSkillEnableChanged", e[e
                .OnVehicleSkillUsableCountChanged = 1849] = "OnVehicleSkillUsableCountChanged", e[e
                .OnBeforeAttachVehicle = 1850] = "OnBeforeAttachVehicle", e[e.OnAfterAttachVehicle = 1851] =
            "OnAfterAttachVehicle", e[e.OnWaterfallMoveBegin = 1852] = "OnWaterfallMoveBegin", e[e.OnWaterfallMoveEnd =
                1853] = "OnWaterfallMoveEnd", e[e.OnVehicleDriverChange = 1854] = "OnVehicleDriverChange", e[e
                .OnVehicleActivate = 1855] = "OnVehicleActivate", e[e.OnCoBathSwitchFirstPlayerView = 1856] =
            "OnCoBathSwitchFirstPlayerView", e[e.OnChangeModuleDebugLevel = 1857] = "OnChangeModuleDebugLevel", e[e
                .OnBattleLinkStop = 1858] = "OnBattleLinkStop", e[e.OnBattleLinkRestart = 1859] = "OnBattleLinkRestart",
            e[e.OnBattleLinkStatusChanged = 1860] = "OnBattleLinkStatusChanged", e[e.OnNewLinkStatusChanged = 1861] =
            "OnNewLinkStatusChanged", e[e.OnBattleLinkToggle = 1862] = "OnBattleLinkToggle", e[e.OnMoraleActiveChanged =
                1863] = "OnMoraleActiveChanged", e[e.OnMoraleExpChanged = 1864] = "OnMoraleExpChanged", e[e
                .OnMoraleTempExpChanged = 1865] = "OnMoraleTempExpChanged", e[e.OnMoraleSumLevelChanged = 1866] =
            "OnMoraleSumLevelChanged", e[e.OnMoraleIndomitableLevelChanged = 1867] = "OnMoraleIndomitableLevelChanged",
            e[e.OnMoralePlayIndomitableLevelAnim = 1868] = "OnMoralePlayIndomitableLevelAnim", e[e
                .OnMoraleTempExpViewVisibleChanged = 1869] = "OnMoraleTempExpViewVisibleChanged", e[e
                .OnMoraleBattleFail = 1870] = "OnMoraleBattleFail", e[e.OnMarkActorInFighting = 1871] =
            "OnMarkActorInFighting", e[e.OnPunishMarkStateChanged = 1872] = "OnPunishMarkStateChanged", e[e
                .OnInputSettingResponse = 1873] = "OnInputSettingResponse", e[e.OnInputSettingUpdateNotify = 1874] =
            "OnInputSettingUpdateNotify", e[e.RecallActivityInfoUpdate = 1875] = "RecallActivityInfoUpdate", e[e
                .ActivityDirectTrainDataUpdate = 1876] = "ActivityDirectTrainDataUpdate", e[e
                .ActivityDirectTrainRedDotUpdate = 1877] = "ActivityDirectTrainRedDotUpdate", e[e
                .OnActivityDirectTrainProSetActive = 1878] = "OnActivityDirectTrainProSetActive", e[e
                .OnScratchTicketConditionRefresh = 1879] = "OnScratchTicketConditionRefresh", e[e
                .OnSelectRoleDreamDungeon = 1880] = "OnSelectRoleDreamDungeon", e[e.OnMailBindInfoResponse = 1881] =
            "OnMailBindInfoResponse", e[e.OnMailBindRewardResponse = 1882] = "OnMailBindRewardResponse", e[e
                .OnMailBindResponse = 1883] = "OnMailBindResponse", e[e.OnMailBindInfoNotify = 1884] =
            "OnMailBindInfoNotify", e[e.RefreshMailBindRedDot = 1885] = "RefreshMailBindRedDot", e[e
                .CharacterWeaponLoaded = 1886] = "CharacterWeaponLoaded", e[e.FightWeaponSkinChange = 1887] =
            "FightWeaponSkinChange", e[e.EquipWeaponSkin = 1888] = "EquipWeaponSkin", e[e.UninstallWeaponSkin = 1889] =
            "UninstallWeaponSkin", e[e.OnRoleFlyEquipNotify = 1890] = "OnRoleFlyEquipNotify", e[e
                .OnRoleFlyEquipChangeNotify = 1891] = "OnRoleFlyEquipChangeNotify", e[e.OnFlySkinEquipResponse = 1892] =
            "OnFlySkinEquipResponse", e[e.OnFlySkinUnLoadResponse = 1893] = "OnFlySkinUnLoadResponse", e[e
                .OnFlySkinAllUnLoadResponse = 1894] = "OnFlySkinAllUnLoadResponse", e[e
                .OnFlySkinEquipToAllRoleResponse = 1895] = "OnFlySkinEquipToAllRoleResponse", e[e.OnRoleFlySkinChange =
                1896] = "OnRoleFlySkinChange", e[e.OnFlyEquipAddNotify = 1897] = "OnFlyEquipAddNotify", e[e
                .RefreshFlySkinTabRedDot = 1898] = "RefreshFlySkinTabRedDot", e[e.RefreshFlySkinChildTabRed = 1899] =
            "RefreshFlySkinChildTabRed", e[e.OnSkinRootViewDestroy = 1900] = "OnSkinRootViewDestroy", e[e
                .OnUpdateAreaAlertEnable = 1901] = "OnUpdateAreaAlertEnable", e[e.OnUpdateAreaAlertValue = 1902] =
            "OnUpdateAreaAlertValue", e[e.OnUpdateAreaAlertUiEnable = 1903] = "OnUpdateAreaAlertUiEnable", e[e
                .OnUpdateAreaAlertUiVisible = 1904] = "OnUpdateAreaAlertUiVisible", e[e.LevelPlayReportSimpleUpdate =
                1905] = "LevelPlayReportSimpleUpdate", e[e.LevelPlayReportDetailUpdate = 1906] =
            "LevelPlayReportDetailUpdate", e[e.LevelPlayStateDetailUpdate = 1907] = "LevelPlayStateDetailUpdate", e[e
                .OnBigStuffedDollGameStageUpdate = 1908] = "OnBigStuffedDollGameStageUpdate", e[e
                .OnBigStuffedDollArrowStayAreaUpdate = 1909] = "OnBigStuffedDollArrowStayAreaUpdate", e[e
                .OnBigStuffedDollRingItemSequencePlayStart = 1910] = "OnBigStuffedDollRingItemSequencePlayStart", e[e
                .OnBigStuffedDollRingItemSequencePlayEnd = 1911] = "OnBigStuffedDollRingItemSequencePlayEnd", e[e
                .OnRacingBetsDataRefresh = 1912] = "OnRacingBetsDataRefresh", e[e.OnRacingBetsBettingInfoUpdate =
            1913] = "OnRacingBetsBettingInfoUpdate", e[e.OnRacingBetsPlayerInfoUpdate = 1914] =
            "OnRacingBetsPlayerInfoUpdate", e[e.OnRacingBetsDangoOddsUpdate = 1915] = "OnRacingBetsDangoOddsUpdate", e[e
                .OnRacingBetsRewardRefresh = 1916] = "OnRacingBetsRewardRefresh", e[e.OnRacingBetsDangoOrderRefresh =
                1917] = "OnRacingBetsDangoOrderRefresh", e[e.OnRacingBetsDangoOrderEnd = 1918] =
            "OnRacingBetsDangoOrderEnd", e[e.OnRacingBetsDangoRoundStart = 1919] = "OnRacingBetsDangoRoundStart", e[e
                .OnRacingBetsDiceAnim = 1920] = "OnRacingBetsDiceAnim", e[e.OnRacingBetsDiceAnimEnd = 1921] =
            "OnRacingBetsDiceAnimEnd", e[e.OnRacingBetsDungeonDangoRankChange = 1922] =
            "OnRacingBetsDungeonDangoRankChange", e[e.OnRacingBetsLegMatchEnd = 1923] = "OnRacingBetsLegMatchEnd", e[e
                .OnRacingBetsRedDotUpdate = 1924] = "OnRacingBetsRedDotUpdate", e[e.OnRacingBetsPushBulletScreen =
            1925] = "OnRacingBetsPushBulletScreen", e[e.OnRacingBetsViewAfterShow = 1926] = "OnRacingBetsViewAfterShow",
            e[e.OnRacingBetsReplay = 1927] = "OnRacingBetsReplay", e[e.OnFloroRanchNextDayTaskRefresh = 1928] =
            "OnFloroRanchNextDayTaskRefresh", e[e.OnFloroRanchInsertTask = 1929] = "OnFloroRanchInsertTask", e[e
                .OnFloroRanchStageInfoRefresh = 1930] = "OnFloroRanchStageInfoRefresh", e[e
                .OnFloroRanchCardEntityCountChange = 1931] = "OnFloroRanchCardEntityCountChange", e[e
                .FloroRanchDataRedDot = 1932] = "FloroRanchDataRedDot", e[e.FloroRanchRaceRedDot = 1933] =
            "FloroRanchRaceRedDot", e[e.FloroRanchSkillChange = 1934] = "FloroRanchSkillChange", e[e
                .FloroRanchSkillRedDotRefresh = 1935] = "FloroRanchSkillRedDotRefresh", e[e.FloroRanchSettlement =
            1936] = "FloroRanchSettlement", e[e.FloroRanchWeeklySettlement = 1937] = "FloroRanchWeeklySettlement", e[e
                .FloroRanchSubInsHistoryUpdate = 1938] = "FloroRanchSubInsHistoryUpdate", e[e
                .OnFloroRanchDebugInfoRefresh = 1939] = "OnFloroRanchDebugInfoRefresh", e[e
                .OnFloroRanchSuccessSettleViewOpen = 1940] = "OnFloroRanchSuccessSettleViewOpen", e[e
                .OnFloroRanchStageStartTaskBeforeFinish = 1941] = "OnFloroRanchStageStartTaskBeforeFinish", e[e
                .FishingRefreshBackpackData = 1942] = "FishingRefreshBackpackData", e[e
                .FishingBackpackDeliverableRefresh = 1943] = "FishingBackpackDeliverableRefresh", e[e
                .FishingShipSkinChangeSuccess = 1944] = "FishingShipSkinChangeSuccess", e[e
                .DriveFishingShipStateChanged = 1945] = "DriveFishingShipStateChanged", e[e.FishingRefreshQuestView =
                1946] = "FishingRefreshQuestView", e[e.FishingRefreshDockId = 1947] = "FishingRefreshDockId", e[e
                .OnRefreshTempFishingPointNum = 1948] = "OnRefreshTempFishingPointNum", e[e
                .FishingEntrustStartShowTrackText = 1949] = "FishingEntrustStartShowTrackText", e[e
                .FishingEntrustEndShowTrackText = 1950] = "FishingEntrustEndShowTrackText", e[e.OnFishingSailing =
            1951] = "OnFishingSailing", e[e.FishingRefreshHandBookRewardView = 1952] =
            "FishingRefreshHandBookRewardView", e[e.FishingShipDataRefresh = 1953] = "FishingShipDataRefresh", e[e
                .FishingPointFinish = 1954] = "FishingPointFinish", e[e.OnFishingQteStageUpdate = 1955] =
            "OnFishingQteStageUpdate", e[e.OnFishingQteAreaChange = 1956] = "OnFishingQteAreaChange", e[e
                .OnFishingTechNodeRefresh = 1957] = "OnFishingTechNodeRefresh", e[e.OnFishingTechNodeRedDotRefresh =
                1958] = "OnFishingTechNodeRedDotRefresh", e[e.OnFishingRoleTechRefresh = 1959] =
            "OnFishingRoleTechRefresh", e[e.FishingTimeLimitRewardListRefresh = 1960] =
            "FishingTimeLimitRewardListRefresh", e[e.FishingTimeLimitRewardProgressRefresh = 1961] =
            "FishingTimeLimitRewardProgressRefresh", e[e.FishingTimeLimitShopRefresh = 1962] =
            "FishingTimeLimitShopRefresh", e[e.FishingShipSkinClick = 1963] = "FishingShipSkinClick", e[e
                .FishingTechViewComeBack = 1964] = "FishingTechViewComeBack", e[e.FishingRoleTechViewOpened = 1965] =
            "FishingRoleTechViewOpened", e[e.FishingDockyardItemTipsShown = 1966] = "FishingDockyardItemTipsShown", e[e
                .FishingQteBtnHitValidArea = 1967] = "FishingQteBtnHitValidArea", e[e.OnFishingQteScoreReachedMaximum =
                1968] = "OnFishingQteScoreReachedMaximum", e[e.FishingBackpackBtnStateChange = 1969] =
            "FishingBackpackBtnStateChange", e[e.OnTreasureCompassUnitVisibleChange = 1970] =
            "OnTreasureCompassUnitVisibleChange", e[e.OnFishingBackpackQuickSellToggleStateChange = 1971] =
            "OnFishingBackpackQuickSellToggleStateChange", e[e.PlayerSoarChanged = 1972] = "PlayerSoarChanged", e[e
                .FilterCriteriaChanged = 1973] = "FilterCriteriaChanged", e[e.EntityToLoadFilterCreated = 1974] =
            "EntityToLoadFilterCreated", e[e.EntityToLoadFilterDestroyed = 1975] = "EntityToLoadFilterDestroyed", e[e
                .EntityToLoadParamUpdated = 1976] = "EntityToLoadParamUpdated", e[e.VehicleInputLayerPress = 1977] =
            "VehicleInputLayerPress", e[e.VehicleInputLayerRelease = 1978] = "VehicleInputLayerRelease", e[e
                .SkillLongPressStart = 1979] = "SkillLongPressStart", e[e.SkillLongPressEnd = 1980] =
            "SkillLongPressEnd", e[e.CheckClientEvent = 1981] = "CheckClientEvent", e[e.StartMoveWithSpline = 1982] =
            "StartMoveWithSpline", e[e.OnPhonographSwitchMusic = 1983] = "OnPhonographSwitchMusic", e[e
                .OnPhonographSelectDisable = 1984] = "OnPhonographSelectDisable", e[e.OnPhonographPlayTick = 1985] =
            "OnPhonographPlayTick", e[e.OnPhonographPlayStop = 1986] = "OnPhonographPlayStop", e[e
                .OnPhonographRemoveNewTag = 1987] = "OnPhonographRemoveNewTag", e[e.OnPhonographSetBgm = 1988] =
            "OnPhonographSetBgm", e[e.RefreshActivityEntranceScroller = 1989] = "RefreshActivityEntranceScroller", e[e
                .RefreshActivityEntranceItemContent = 1990] = "RefreshActivityEntranceItemContent", e[e
                .FarmGoldRefreshRewardRedDot = 1991] = "FarmGoldRefreshRewardRedDot", e[e.EntityCampModify = 1992] =
            "EntityCampModify", e[e.MobileGamepadDisconnect = 1993] = "MobileGamepadDisconnect", e[e
                .DisableCustomInputData = 1994] = "DisableCustomInputData", e[e.EnableCacheCustomInputData = 1995] =
            "EnableCacheCustomInputData", e[e.EnableActionRecord = 1996] = "EnableActionRecord", e[e
                .SolarSpeedClickRewardTab = 1997] = "SolarSpeedClickRewardTab", e[e.SolarSpeedRewarded = 1998] =
            "SolarSpeedRewarded", e[e.SolarSpeedSubViewOnRefreshView = 1999] = "SolarSpeedSubViewOnRefreshView", e[e
                .ShipTowerTeamPanelShown = 2e3] = "ShipTowerTeamPanelShown", e[e.OnCharacterMorphTypeChanged = 2001] =
            "OnCharacterMorphTypeChanged", e[e.OnBeforeCharacterMorphTypeChanged = 2002] =
            "OnBeforeCharacterMorphTypeChanged", e[e.OnCharacterSetMaster = 2003] = "OnCharacterSetMaster", e[e
                .OnSwitchSelfCenteredMode = 2004] = "OnSwitchSelfCenteredMode", e[e.OnGravityFlipAnimFinish = 2005] =
            "OnGravityFlipAnimFinish", e[e.BabelTowerRefreshLevelInfo = 2006] = "BabelTowerRefreshLevelInfo", e[e
                .BabelTowerRefreshQuestState = 2007] = "BabelTowerRefreshQuestState", e[e
                .BabelTowerDifficultyLevelClick = 2008] = "BabelTowerDifficultyLevelClick", e[e.BabelTowerLevelClick =
                2009] = "BabelTowerLevelClick", e[e.OnBabelActivityInstInfoUpdate = 2010] =
            "OnBabelActivityInstInfoUpdate", e[e.OnAbyssRoleInfoUpdate = 2011] = "OnAbyssRoleInfoUpdate", e[e
                .OnAbyssPluginInfoUpdate = 2012] = "OnAbyssPluginInfoUpdate", e[e.OnAbyssRewardStateUpdate = 2013] =
            "OnAbyssRewardStateUpdate", e[e.RefreshAbyssRewardRedDot = 2014] = "RefreshAbyssRewardRedDot", e[e
                .OnAbyssUnlockChallengeStateUpdate = 2015] = "OnAbyssUnlockChallengeStateUpdate", e[e
                .OnAbyssChallengeResult = 2016] = "OnAbyssChallengeResult", e[e.OnAbyssLikeChange = 2017] =
            "OnAbyssLikeChange", e[e.OnAbyssFormationUpdate = 2018] = "OnAbyssFormationUpdate", e[e.OnAbyssAddRole =
                2019] = "OnAbyssAddRole", e[e.OnAbyssDangoLevelUp = 2020] = "OnAbyssDangoLevelUp", e[e
                .OnAbyssPluginItemEquip = 2021] = "OnAbyssPluginItemEquip", e[e.OnAbyssPluginRecovery = 2022] =
            "OnAbyssPluginRecovery", e[e.RefreshAbyssDevelopRedDot = 2023] = "RefreshAbyssDevelopRedDot", e[e
                .OnAbyssDangoSelect = 2024] = "OnAbyssDangoSelect", e[e.RefreshAbyssDangoRedDot = 2025] =
            "RefreshAbyssDangoRedDot", e[e.OnAbyssRoomInfoUpdate = 2026] = "OnAbyssRoomInfoUpdate", e[e
                .OnAbyssFirstRoomEnter = 2027] = "OnAbyssFirstRoomEnter", e[e.OnAbyssRoomPreloadFinished = 2028] =
            "OnAbyssRoomPreloadFinished", e[e.RefreshFormationDango = 2029] = "RefreshFormationDango", e[e
                .ShowBadDangoTip = 2030] = "ShowBadDangoTip", e[e.OnAbyssPluginDangoSelect = 2031] =
            "OnAbyssPluginDangoSelect", e[e.OnAbyssTeamBtnVisibleRefresh = 2032] = "OnAbyssTeamBtnVisibleRefresh", e[e
                .OnAbyssPluginEquipAttrRefresh = 2033] = "OnAbyssPluginEquipAttrRefresh", e[e.PreDownloadStateUpdate =
                2034] = "PreDownloadStateUpdate", e[e.OnPreDownloadAvailableUpdate = 2035] =
            "OnPreDownloadAvailableUpdate", e[e.InviteNewbieEntered = 2036] = "InviteNewbieEntered", e[e
                .InviteNewbieInviteCodeChanged = 2037] = "InviteNewbieInviteCodeChanged", e[e
                .RefreshCommonH5ActivityRedDot = 2038] = "RefreshCommonH5ActivityRedDot", e[e.OnCiacconaAvgReChoose =
                2039] = "OnCiacconaAvgReChoose", e[e.OnCiacconaReChooseConfirm = 2040] = "OnCiacconaReChooseConfirm", e[
                e.OnCiacconaReChooseCancel = 2041] = "OnCiacconaReChooseCancel", e[e.NotifyBtCiacconaChapterFinish =
                2042] = "NotifyBtCiacconaChapterFinish", e[e.OnCiacconaChapterFinish = 2043] =
            "OnCiacconaChapterFinish", e[e.OnCiacconaChapterDataUpdate = 2044] = "OnCiacconaChapterDataUpdate", e[e
                .OnCiacconaInspirationDataUpdate = 2045] = "OnCiacconaInspirationDataUpdate", e[e
                .OnCiacconaEndingDataUpdate = 2046] = "OnCiacconaEndingDataUpdate", e[e.OnCiacconaRewardDataUpdate =
                2047] = "OnCiacconaRewardDataUpdate", e[e.OnCiacconaActivityStateUpdate = 2048] =
            "OnCiacconaActivityStateUpdate", e[e.OnCiacconaAvgInspirationChoiceShow = 2049] =
            "OnCiacconaAvgInspirationChoiceShow", e[e.OnCiacconaChapterFirstStart = 2050] =
            "OnCiacconaChapterFirstStart", e[e.OnCiacconaChapterRestart = 2051] = "OnCiacconaChapterRestart", e[e
                .OnTermExplanationViewOpening = 2052] = "OnTermExplanationViewOpening", e[e
                .OnTermExplanationViewBeforeStart = 2053] = "OnTermExplanationViewBeforeStart", e[e
                .OnTermExplanationViewClosed = 2054] = "OnTermExplanationViewClosed", e[e
                .OnTermExplanationRegisteredTextContentChange = 2055] = "OnTermExplanationRegisteredTextContentChange",
            e[e.OnQuestReviewMainViewBeforeHide = 2056] = "OnQuestReviewMainViewBeforeHide", e[e
                .OnOpenQuestReviewDetail = 2057] = "OnOpenQuestReviewDetail", e[e.ResDownLoadStateRefresh = 2058] =
            "ResDownLoadStateRefresh", e[e.RefreshRound = 2059] = "RefreshRound", e[e.OwnBattleStatusChange = 2060] =
            "OwnBattleStatusChange", e[e.OwnBattleAttrChange = 2061] = "OwnBattleAttrChange", e[e.OwnHandCardAdd =
            2062] = "OwnHandCardAdd", e[e.OwnHandCardRemove = 2063] = "OwnHandCardRemove", e[e.OwnHandCardAddFourCost =
                2064] = "OwnHandCardAddFourCost", e[e.OpponentBattleStatusChange = 2065] = "OpponentBattleStatusChange",
            e[e.OpponentBattleAttrChange = 2066] = "OpponentBattleAttrChange", e[e.ReplaceCardFinish = 2067] =
            "ReplaceCardFinish", e[e.OwnCardLibraryChange = 2068] = "OwnCardLibraryChange", e[e.OpponentHandCardChange =
                2069] = "OpponentHandCardChange", e[e.OpponentCardLibraryChange = 2070] = "OpponentCardLibraryChange",
            e[e.PhantomArenaTriggerSkillEffect = 2071] = "PhantomArenaTriggerSkillEffect", e[e.NotifyCardTaskData =
                2072] = "NotifyCardTaskData", e[e.DiscardCardPanelActive = 2073] = "DiscardCardPanelActive", e[e
                .ReserveCardPanelActive = 2074] = "ReserveCardPanelActive", e[e.RefreshBattleCardNum = 2075] =
            "RefreshBattleCardNum", e[e.RefreshHandCardState = 2076] = "RefreshHandCardState", e[e
                .PhantomArenaCardAttrRefresh = 2077] = "PhantomArenaCardAttrRefresh", e[e
                .PhantomArenaCardFactorsRefresh = 2078] = "PhantomArenaCardFactorsRefresh", e[e
                .OnPhantomArenaCardUnlock = 2079] = "OnPhantomArenaCardUnlock", e[e.OnPhantomArenaCardOutlookUnlock =
                2080] = "OnPhantomArenaCardOutlookUnlock", e[e.NotifyBattleCardChange = 2081] =
            "NotifyBattleCardChange", e[e.OnPhantomArenaTaskAwardUpdate = 2082] = "OnPhantomArenaTaskAwardUpdate", e[e
                .OnPhantomArenaMasterInfoUpdate = 2083] = "OnPhantomArenaMasterInfoUpdate", e[e
                .OnPhantomArenaCardRewardUpdate = 2084] = "OnPhantomArenaCardRewardUpdate", e[e
                .OnPhantomArenaBadgeRewardUpdate = 2085] = "OnPhantomArenaBadgeRewardUpdate", e[e
                .OnPhantomArenaChallengeUpdate = 2086] = "OnPhantomArenaChallengeUpdate", e[e
                .OnPhantomArenaRoleRewardUpdate = 2087] = "OnPhantomArenaRoleRewardUpdate", e[e.OnPhantomArenaShopOpen =
                2088] = "OnPhantomArenaShopOpen", e[e.OnPhantomArenaBattleLoadingHide = 2089] =
            "OnPhantomArenaBattleLoadingHide", e[e.OnPhantomArenaBattleDamageAccumulateEnd = 2090] =
            "OnPhantomArenaBattleDamageAccumulateEnd", e[e.PhantomArenaStartTurnResult = 2091] =
            "PhantomArenaStartTurnResult", e[e.OnPhantomArenaHandCardsShowHideChange = 2092] =
            "OnPhantomArenaHandCardsShowHideChange", e[e.OnPhantomArenaCardDetailShowHideChange = 2093] =
            "OnPhantomArenaCardDetailShowHideChange", e[e.OnPhantomArenaBattleCardNumChange = 2094] =
            "OnPhantomArenaBattleCardNumChange", e[e.OnPhantomArenaChildViewOpen = 2095] =
            "OnPhantomArenaChildViewOpen", e[e.OnHandAreaAddCard = 2096] = "OnHandAreaAddCard", e[e
                .GamepadTriggerCardInfo = 2097] = "GamepadTriggerCardInfo", e[e.PhantomBattleBoardSettleNotify = 2098] =
            "PhantomBattleBoardSettleNotify", e[e.OpponentSealFieldChange = 2099] = "OpponentSealFieldChange", e[e
                .OwnSealRecycleChange = 2100] = "OwnSealRecycleChange", e[e.OnFieldCardSkillActivated = 2101] =
            "OnFieldCardSkillActivated", e[e.CumulativeShopTaskRefresh = 2102] = "CumulativeShopTaskRefresh", e[e
                .CumulativeShopTaskViewDataRefresh = 2103] = "CumulativeShopTaskViewDataRefresh", e[e
                .RefreshPlayerInfoVisible = 2104] = "RefreshPlayerInfoVisible", e[e.UpdateRayTraceReflection = 2105] =
            "UpdateRayTraceReflection", e[e.OnEntityBeSlashAim = 2106] = "OnEntityBeSlashAim", e[e.OnSelectHintChange =
                2107] = "OnSelectHintChange", e[e.OnInEntityInteractRangeChange = 2108] =
            "OnInEntityInteractRangeChange", e[e.OnInteractionSpotStateChange = 2109] = "OnInteractionSpotStateChange",
            e[e.SetInteractSpotOccupied = 2110] = "SetInteractSpotOccupied", e[e.OnInteractionLongPressProgressChange =
                2111] = "OnInteractionLongPressProgressChange", e[e.RefreshBeginnerCarnivalTask = 2112] =
            "RefreshBeginnerCarnivalTask", e[e.NpcAnimStateSwitchBegin = 2113] = "NpcAnimStateSwitchBegin", e[e
                .NpcAnimStateSwitchEnd = 2114] = "NpcAnimStateSwitchEnd", e[e.SoarTypeChange = 2115] = "SoarTypeChange",
            e[e.OnDemoInteractiveActorAdd = 2116] = "OnDemoInteractiveActorAdd", e[e.OnDemoInteractiveActorRemove =
                2117] = "OnDemoInteractiveActorRemove", e[e.OnDemoInteractiveActorMemberUpdated = 2118] =
            "OnDemoInteractiveActorMemberUpdated", e[e.OnDemoInteractiveActorMemberCalled = 2119] =
            "OnDemoInteractiveActorMemberCalled", e[e.TuningStandUpdate = 2120] = "TuningStandUpdate", e[e
                .TuningStandSuccess = 2121] = "TuningStandSuccess", e[e.TuningStandSuccessShowStart = 2122] =
            "TuningStandSuccessShowStart", e[e.TuningStandSuccessShowEnd = 2123] = "TuningStandSuccessShowEnd", e[e
                .TuningStandBubbleUpdate = 2124] = "TuningStandBubbleUpdate", e[e.TuningStandBubbleEnd = 2125] =
            "TuningStandBubbleEnd", e[e.TuningStandTooLongTime = 2126] = "TuningStandTooLongTime", e[e
                .TuningStandOnLinkMiss = 2127] = "TuningStandOnLinkMiss", e[e.OnKingShipAttrItemSetShow = 2128] =
            "OnKingShipAttrItemSetShow", e[e.OnKingShipAllAttrItemShown = 2129] = "OnKingShipAllAttrItemShown", e[e
                .OnRefreshBeginnerCarnivalChoseRole = 2130] = "OnRefreshBeginnerCarnivalChoseRole", e[e
                .OnMontageRemain = 2131] = "OnMontageRemain", e[e.OnGeneratedMonsterPatrolGroup = 2132] =
            "OnGeneratedMonsterPatrolGroup", e[e.OnGroupAiSyncTagAdded = 2133] = "OnGroupAiSyncTagAdded", e[e
                .OnStateTaskFinished = 2134] = "OnStateTaskFinished", e[e.OnStateActivated = 2135] = "OnStateActivated",
            e[e.OnForeverTimeDilationAdd = 2136] = "OnForeverTimeDilationAdd", e[e.OnForeverTimeDilationRemove = 2137] =
            "OnForeverTimeDilationRemove", e[e.TrapDefenseBuildingDevelopSelectUpdate = 2138] =
            "TrapDefenseBuildingDevelopSelectUpdate", e[e.TrapDefenseBuildingBottomSelectUpdate = 2139] =
            "TrapDefenseBuildingBottomSelectUpdate", e[e.TrapDefenseBuildingPreviewSelectUpdate = 2140] =
            "TrapDefenseBuildingPreviewSelectUpdate", e[e.TrapDefenseOnDevelopUpdate = 2141] =
            "TrapDefenseOnDevelopUpdate", e[e.TrapDefenseOnDevelopResetAll = 2142] = "TrapDefenseOnDevelopResetAll", e[e
                .TrapDefenseOnSlotUpdate = 2143] = "TrapDefenseOnSlotUpdate", e[e.TrapDefenseOnBranchUpdate = 2144] =
            "TrapDefenseOnBranchUpdate", e[e.TrapDefenseActivityDataUpdate = 2145] = "TrapDefenseActivityDataUpdate", e[
                e.TrapDefenseLevelDataListUpdate = 2146] = "TrapDefenseLevelDataListUpdate", e[e
                .TrapDefenseBdBuffListUpdate = 2147] = "TrapDefenseBdBuffListUpdate", e[e.TrapDefenseBdBuffAllUpdate =
                2148] = "TrapDefenseBdBuffAllUpdate", e[e.TrapDefenseRewardUpdate = 2149] = "TrapDefenseRewardUpdate",
            e[e.TrapDefenseTalentTreeUpdate = 2150] = "TrapDefenseTalentTreeUpdate", e[e.TrapDefenseShopRefresh =
            2151] = "TrapDefenseShopRefresh", e[e.TrapDefenseBuildingDevelopDetailUpdate = 2152] =
            "TrapDefenseBuildingDevelopDetailUpdate", e[e.TrapDefenseBdBuffSelectChange = 2153] =
            "TrapDefenseBdBuffSelectChange", e[e.RedDotUpdateTrapDefenseFixedReward = 2154] =
            "RedDotUpdateTrapDefenseFixedReward", e[e.RedDotUpdateTrapDefenseLimitReward = 2155] =
            "RedDotUpdateTrapDefenseLimitReward", e[e.RedDotUpdateTrapDefenseTalentTree = 2156] =
            "RedDotUpdateTrapDefenseTalentTree", e[e.RedDotUpdateTrapDefenseBdBuffNewUnlock = 2157] =
            "RedDotUpdateTrapDefenseBdBuffNewUnlock", e[e.RedDotUpdateTrapDefenseLevelModeLevelReachOpenTime = 2158] =
            "RedDotUpdateTrapDefenseLevelModeLevelReachOpenTime", e[e
                .RedDotUpdateTrapDefenseRougeModeLevelReachOpenTime = 2159] =
            "RedDotUpdateTrapDefenseRougeModeLevelReachOpenTime", e[e.RedDotUpdateTrapDefenseRougeModeOpen = 2160] =
            "RedDotUpdateTrapDefenseRougeModeOpen", e[e.TrapDefenseLevelUpPointUpdate = 2161] =
            "TrapDefenseLevelUpPointUpdate", e[e.TrapDefenseInventoryDataUpdate = 2162] =
            "TrapDefenseInventoryDataUpdate", e[e.TrapDefenseBuildingDevelopDetailInfoItemUpdate = 2163] =
            "TrapDefenseBuildingDevelopDetailInfoItemUpdate", e[e.TrapDefensePreviewMachine = 2164] =
            "TrapDefensePreviewMachine", e[e.TrapDefenseBuildingDevelopMainViewStart = 2165] =
            "TrapDefenseBuildingDevelopMainViewStart", e[e.TrapDefenseMainLevelViewOpen = 2166] =
            "TrapDefenseMainLevelViewOpen", e[e.OnCommonKeySettingKeyChange = 2167] = "OnCommonKeySettingKeyChange", e[e
                .RefreshLifePointDrawChallengeRedDot = 2168] = "RefreshLifePointDrawChallengeRedDot", e[e
                .RefreshLifePointDrawGroupRedDot = 2169] = "RefreshLifePointDrawGroupRedDot", e[e
                .OnChangeBasedPlatform = 2170] = "OnChangeBasedPlatform", e[e.ForceClientTravelModify = 2171] =
            "ForceClientTravelModify", e[e.GreatSwordLevelPlayUiInfoUpdated = 2172] =
            "GreatSwordLevelPlayUiInfoUpdated", e[e.GreatSwordLevelSelectedComplete = 2173] =
            "GreatSwordLevelSelectedComplete", e[e.GreatSwordLevelRefreshUI = 2174] = "GreatSwordLevelRefreshUI", e[e
                .OnSelectActivityFunPlayChallengeItem = 2175] = "OnSelectActivityFunPlayChallengeItem", e[e
                .RefreshActivityFunPlayRedDot = 2176] = "RefreshActivityFunPlayRedDot", e[e.ActivityFunPlayInfoRefresh =
                2177] = "ActivityFunPlayInfoRefresh", e[e.RefreshLineCrossGroupRedDot = 2178] =
            "RefreshLineCrossGroupRedDot", e[e.RefreshLineCrossChallengeRedDot = 2179] =
            "RefreshLineCrossChallengeRedDot", e[e.MoonSignRewardRefresh = 2180] = "MoonSignRewardRefresh", e[e
                .SeekTraceMoveActionInput = 2181] = "SeekTraceMoveActionInput", e[e.SeekTraceMoveAxisInput = 2182] =
            "SeekTraceMoveAxisInput", e[e.SeekTraceSelectItemInput = 2183] = "SeekTraceSelectItemInput", e[e
                .SeekTraceResetItemInput = 2184] = "SeekTraceResetItemInput", e[e.OnOnlyAllowFightInputStateChanged =
                2185] = "OnOnlyAllowFightInputStateChanged", e[e.OnVisionIntensifyViewShow = 2186] =
            "OnVisionIntensifyViewShow", e[e.VersionCheckRefresh = 2187] = "VersionCheckRefresh", e[e
                .CheckMusicBeatsEvent = 2188] = "CheckMusicBeatsEvent", e[e.OnVisionRecommendFetterGroupSelected =
            2189] = "OnVisionRecommendFetterGroupSelected", e[e.RoleDevTargetRoleIdChange = 2190] =
            "RoleDevTargetRoleIdChange", e[e.RoleDevelopNeedItemsChanged = 2191] = "RoleDevelopNeedItemsChanged", e[e
                .OnRoleDevViewOpen = 2192] = "OnRoleDevViewOpen", e[e.BtnStateUpdate = 2193] = "BtnStateUpdate", e[e
                .OnArtemisStateRefresh = 2194] = "OnArtemisStateRefresh", e[e.OnArtemisQteAreaChange = 2195] =
            "OnArtemisQteAreaChange", e[e.SurvivorsRogueShowBonusWaveTips = 2196] = "SurvivorsRogueShowBonusWaveTips",
            e[e.SurvivorsRogueShowEndlessWaveTips = 2197] = "SurvivorsRogueShowEndlessWaveTips", e[e
                .SurvivorsRogueSwitchWaveTipsState = 2198] = "SurvivorsRogueSwitchWaveTipsState", e[e
                .SurvivorsRebindCommandView = 2199] = "SurvivorsRebindCommandView", e[e.SurvivorsRogueWeaponGainUpdate =
                2200] = "SurvivorsRogueWeaponGainUpdate", e[e.SurvivorsRogueRoleGainUpdate = 2201] =
            "SurvivorsRogueRoleGainUpdate", e[e.SurvivorsRogueBossTrackedMarkerUpdate = 2202] =
            "SurvivorsRogueBossTrackedMarkerUpdate", e[e.SurvivorsRoguePlayerEntityCreated = 2203] =
            "SurvivorsRoguePlayerEntityCreated", e[e.SurvivorsInstSettle = 2204] = "SurvivorsInstSettle", e[e
                .SurvivorsRogueTalentNodeUpdate = 2205] = "SurvivorsRogueTalentNodeUpdate", e[e
                .SurvivorsRogueLevelDetailViewEndlessToggleRefresh = 2206] =
            "SurvivorsRogueLevelDetailViewEndlessToggleRefresh", e[e.SurvivorsRogueComboBuffShow = 2207] =
            "SurvivorsRogueComboBuffShow", e[e.SurvivorsRoguePopViewRefresh = 2208] = "SurvivorsRoguePopViewRefresh", e[
                e.SurvivorsRogueWeaponDetailTabViewShow = 2209] = "SurvivorsRogueWeaponDetailTabViewShow", e[e
                .QuestTreeNodeDataUpdate = 2210] = "QuestTreeNodeDataUpdate", e[e.RegionalTerminalGameplayPinUpdate =
                2211] = "RegionalTerminalGameplayPinUpdate", e[e.AreaMapGroupIdChanged = 2212] =
            "AreaMapGroupIdChanged", e[e.AnimCompActiveStateChange = 2213] = "AnimCompActiveStateChange", e[e
                .OnPrizeDrawingRewardStatusChanged = 2214] = "OnPrizeDrawingRewardStatusChanged", e[e
                .OnPrizeDrawingQuestUpdated = 2215] = "OnPrizeDrawingQuestUpdated", e[e
                .OnHonamiStoryLifeSupportChanged = 2216] = "OnHonamiStoryLifeSupportChanged", e[e
                .OnHonamiStoryRoleEquipChanged = 2217] = "OnHonamiStoryRoleEquipChanged", e[e.OnHonamiScanMarkItemView =
                2218] = "OnHonamiScanMarkItemView", e[e.OnPickUpHonamiStoryItem = 2219] = "OnPickUpHonamiStoryItem", e[e
                .PlayerEntityStarted = 2220] = "PlayerEntityStarted", e[e.PlayerEntityEnded = 2221] =
            "PlayerEntityEnded", e[e.OnMarkItemAutoPilotTrackStateChange = 2222] =
            "OnMarkItemAutoPilotTrackStateChange", e[e.OnAutoPilotStateChange = 2223] = "OnAutoPilotStateChange", e[e
                .OnCircleStateChange = 2224] = "OnCircleStateChange", e[e.OnUpdateAutoPilotLine = 2225] =
            "OnUpdateAutoPilotLine", e[e.MovieModeAspectOffsetUpdate = 2226] = "MovieModeAspectOffsetUpdate", e[e
                .MovieModeAspectOffsetApply = 2227] = "MovieModeAspectOffsetApply", e[e.MovieModeHideUiChange = 2228] =
            "MovieModeHideUiChange", e[e.OnPanoramicActive = 2229] = "OnPanoramicActive", e[e.OnPanoramicDisable =
            2230] = "OnPanoramicDisable", e[e.OnActivityNewPlayerSupportTrialRoleItemSelect = 2231] =
            "OnActivityNewPlayerSupportTrialRoleItemSelect", e[e.OnActivityNewPlayerSupportTaskUpdate = 2232] =
            "OnActivityNewPlayerSupportTaskUpdate", e[e.OnActivityNewPlayerSupportTrialRoleUpdate = 2233] =
            "OnActivityNewPlayerSupportTrialRoleUpdate", e[e.OnActivityNewPlayerSupportCurTrialRoleChange = 2234] =
            "OnActivityNewPlayerSupportCurTrialRoleChange", e[e.InfrastructureFireExpAdd = 2235] =
            "InfrastructureFireExpAdd", e[e.InfrastructureFireShopRefresh = 2236] = "InfrastructureFireShopRefresh", e[e
                .InfrastructureActivityTaskDataUpdate = 2237] = "InfrastructureActivityTaskDataUpdate", e[e
                .InfrastructureArchiveTaskUpdate = 2238] = "InfrastructureArchiveTaskUpdate", e[e
                .InfrastructurePhoneTaskUpdate = 2239] = "InfrastructurePhoneTaskUpdate", e[e
                .InfrastructureRoadNoticeUpdate = 2240] = "InfrastructureRoadNoticeUpdate", e[e
                .InfrastructureArchiveReadUpdate = 2241] = "InfrastructureArchiveReadUpdate", e[e
                .InfrastructureTraceRoadUpdate = 2242] = "InfrastructureTraceRoadUpdate", e[e
                .InfrastructureSelectRoadNetworkMark = 2243] = "InfrastructureSelectRoadNetworkMark", e[e
                .InfrastructureRoadDataUpdate = 2244] = "InfrastructureRoadDataUpdate", e[e
                .InfrastructureShopRedDotUpdate = 2245] = "InfrastructureShopRedDotUpdate", e[e
                .VillageInfrActivityTaskDataUpdate = 2246] = "VillageInfrActivityTaskDataUpdate", e[e
                .VillageInfrTreeDataUpdate = 2247] = "VillageInfrTreeDataUpdate", e[e.VillageInfrVillageDataUpdate =
                2248] = "VillageInfrVillageDataUpdate", e[e.VillageInfrScoreRewardDataUpdate = 2249] =
            "VillageInfrScoreRewardDataUpdate", e[e.VillageInfrTreeFinishCondDataUpdate = 2250] =
            "VillageInfrTreeFinishCondDataUpdate", e[e.VillageDeliverySuccess = 2251] = "VillageDeliverySuccess", e[e
                .VillageCompleteDelivery = 2252] = "VillageCompleteDelivery", e[e.VillageInfrMainViewOnSelect = 2253] =
            "VillageInfrMainViewOnSelect", e[e.CloseVillageInfrBuildInfoView = 2254] = "CloseVillageInfrBuildInfoView",
            e[e.VillageInfrMissionItemClick = 2255] = "VillageInfrMissionItemClick", e[e.MotorDevelopRootUpdate =
            2256] = "MotorDevelopRootUpdate", e[e.MotorDevelopInfoUpdate = 2257] = "MotorDevelopInfoUpdate", e[e
                .MotorDevelopTechTreeUpdate = 2258] = "MotorDevelopTechTreeUpdate", e[e.MotorDevelopTaskUpdate = 2259] =
            "MotorDevelopTaskUpdate", e[e.SelectMotorDevelopTab = 2260] = "SelectMotorDevelopTab", e[e
                .MotorDiyInfoUpdate = 2261] = "MotorDiyInfoUpdate", e[e.MotorDiyFullOutlookUpdate = 2262] =
            "MotorDiyFullOutlookUpdate", e[e.MotorDiyOnSelectToggleClick = 2263] = "MotorDiyOnSelectToggleClick", e[e
                .MotorParkourFinishLap = 2264] = "MotorParkourFinishLap", e[e.OnMotorSwitchMusic = 2265] =
            "OnMotorSwitchMusic", e[e.OnMotorMusicEnableStateChanged = 2266] = "OnMotorMusicEnableStateChanged", e[e
                .OnMotorMusicSortDragCancel = 2267] = "OnMotorMusicSortDragCancel", e[e.OnMotorMusicPlayerShow = 2268] =
            "OnMotorMusicPlayerShow", e[e.OnPhoneMsgUpdateNotify = 2269] = "OnPhoneMsgUpdateNotify", e[e
                .OnUpdateShortMsgOptionData = 2270] = "OnUpdateShortMsgOptionData", e[e.OnNewPhoneMsgNeedShowTips =
                2271] = "OnNewPhoneMsgNeedShowTips", e[e.OnPhoneMsgChatShowChange = 2272] = "OnPhoneMsgChatShowChange",
            e[e.OnPhoneMsgChatTabClick = 2273] = "OnPhoneMsgChatTabClick", e[e.OnPhoneMsgDialogShowClick = 2274] =
            "OnPhoneMsgDialogShowClick", e[e.OnPhoneMsgBgShowClick = 2275] = "OnPhoneMsgBgShowClick", e[e
                .OnPhoneMsgReadProgressUpdate = 2276] = "OnPhoneMsgReadProgressUpdate", e[e.OnPhoneMsgSetAsRead =
            2277] = "OnPhoneMsgSetAsRead", e[e.OnPhoneMsgSetReceived = 2278] = "OnPhoneMsgSetReceived", e[e
                .OnPhoneTipsClose = 2279] = "OnPhoneTipsClose", e[e.PhoneMsgDialogAndBgUpdate = 2280] =
            "PhoneMsgDialogAndBgUpdate", e[e.PhoneMsgDialogAndBgRedDotUpdate = 2281] =
            "PhoneMsgDialogAndBgRedDotUpdate", e[e.OnWeatherCentralRedDotUpdate = 2282] =
            "OnWeatherCentralRedDotUpdate", e[e.RoadBookTaskRefresh = 2283] = "RoadBookTaskRefresh", e[e
                .RoadBookMotorRefresh = 2284] = "RoadBookMotorRefresh", e[e.RoadBookTaskNavigationNext = 2285] =
            "RoadBookTaskNavigationNext", e[e.WheelTowerCycleChange = 2286] = "WheelTowerCycleChange", e[e
                .GuessJokerCardUpdateTaskData = 2287] = "GuessJokerCardUpdateTaskData", e[e
                .GuessJokerFinishPokerPerformAction = 2288] = "GuessJokerFinishPokerPerformAction", e[e
                .EncircleMapChange = 2289] = "EncircleMapChange", e[e.EncircleReset = 2290] = "EncircleReset", e[e
                .EncircleDataUpdate = 2291] = "EncircleDataUpdate", e[e.MotorArrowInitBoss = 2292] =
            "MotorArrowInitBoss", e[e.MotorArrowSubLevelNotify = 2293] = "MotorArrowSubLevelNotify", e[e
                .MotorArrowBossStateChange = 2294] = "MotorArrowBossStateChange", e[e.MotorArrowBossCreate = 2295] =
            "MotorArrowBossCreate", e[e.MotorArrowBossRemove = 2296] = "MotorArrowBossRemove", e[e
                .MotorArrowScoreUpdate = 2297] = "MotorArrowScoreUpdate", e[e.MotorArrowBossHpChange = 2298] =
            "MotorArrowBossHpChange", e[e.MotorArrowSave = 2299] = "MotorArrowSave", e[e.MotorArrowGameOver = 2300] =
            "MotorArrowGameOver", e[e.SpringManorFunctionOpenNotify = 2301] = "SpringManorFunctionOpenNotify", e[e
                .SpringManorTaskUpdateNotify = 2302] = "SpringManorTaskUpdateNotify", e[e.SpringManorAtmosphereUpdate =
                2303] = "SpringManorAtmosphereUpdate", e[e.FurnitureFunctionOpenNotify = 2304] =
            "FurnitureFunctionOpenNotify", e[e.OnCoopLevelUpdate = 2305] = "OnCoopLevelUpdate", e[e.OnCoopSpUpdate =
                2306] = "OnCoopSpUpdate", e[e.OnCoopLevelToggleClick = 2307] = "OnCoopLevelToggleClick", e[e
                .OnPinballRoleLevelUp = 2308] = "OnPinballRoleLevelUp", e[e.OnPinballRoleStateChange = 2309] =
            "OnPinballRoleStateChange", e[e.OnPinballEntityHpChanged = 2310] = "OnPinballEntityHpChanged", e[e
                .OnPinballFirstLaunch = 2311] = "OnPinballFirstLaunch", e[e.OnPinballFeverChange = 2312] =
            "OnPinballFeverChange", e[e.OnPinballScoreChanged = 2313] = "OnPinballScoreChanged", e[e
                .OnPinballComboChanged = 2314] = "OnPinballComboChanged", e[e.OnPinballRoleChargeMax = 2315] =
            "OnPinballRoleChargeMax", e[e.OnPinballRoleUseSkill = 2316] = "OnPinballRoleUseSkill", e[e
                .OnPinballEntityCreated = 2317] = "OnPinballEntityCreated", e[e.OnPinballWeaponLockChanged = 2318] =
            "OnPinballWeaponLockChanged", e[e.RefreshPinballRoleRedDot = 2319] = "RefreshPinballRoleRedDot", e[e
                .OnPinballBattleViewSwitchIn = 2320] = "OnPinballBattleViewSwitchIn", e[e.RefreshPinballWeaponRedDot =
                2321] = "RefreshPinballWeaponRedDot", e[e.OnRefreshKurotatoRoleRedDot = 2322] =
            "OnRefreshKurotatoRoleRedDot", e[e.OnRefreshKurotatoWeaponAndPropRedDot = 2323] =
            "OnRefreshKurotatoWeaponAndPropRedDot", e[e.OnRefreshKurotatoNormalRewardData = 2324] =
            "OnRefreshKurotatoNormalRewardData", e[e.OnRefreshKurotatoLimitRewardData = 2325] =
            "OnRefreshKurotatoLimitRewardData", e[e.OnNpcBeenAttackedStart = 2326] = "OnNpcBeenAttackedStart", e[e
                .OnNpcBeenAttackedEnd = 2327] = "OnNpcBeenAttackedEnd", e[e.OnNpcBeenImpactedStart = 2328] =
            "OnNpcBeenImpactedStart", e[e.OnNpcBeenImpactedEnd = 2329] = "OnNpcBeenImpactedEnd", e[e
                .OnNpcSwitchTimetable = 2330] = "OnNpcSwitchTimetable", e[e.OnNpcStopTimetable = 2331] =
            "OnNpcStopTimetable", e[e.OnTsBasePlayerControllerReceiveSetupInputComponent = 2332] =
            "OnTsBasePlayerControllerReceiveSetupInputComponent", e[e.OnTsBasePlayerControllerReceiveBeginPlay = 2333] =
            "OnTsBasePlayerControllerReceiveBeginPlay", e[e.OnTsBasePlayerControllerReceiveDestroyed = 2334] =
            "OnTsBasePlayerControllerReceiveDestroyed", e[e.OnTsBasePlayerControllerReceiveTick = 2335] =
            "OnTsBasePlayerControllerReceiveTick", e[e.OnTsBasePlayerControllerReceivedPlayer = 2336] =
            "OnTsBasePlayerControllerReceivedPlayer", e[e.OnTsBasePlayerControllerInitInputHandle = 2337] =
            "OnTsBasePlayerControllerInitInputHandle", e[e.OnTsBasePlayerControllerAddInputBinding = 2338] =
            "OnTsBasePlayerControllerAddInputBinding", e[e.OnTsBasePlayerControllerClearInputBinding = 2339] =
            "OnTsBasePlayerControllerClearInputBinding", e[e.OnTsBasePlayerControllerOnSetupInputComponent = 2340] =
            "OnTsBasePlayerControllerOnSetupInputComponent", e[e.OnTsBasePlayerControllerBindTouchHandle = 2341] =
            "OnTsBasePlayerControllerBindTouchHandle", e[e.OnTsBasePlayerControllerInputAction = 2342] =
            "OnTsBasePlayerControllerInputAction", e[e.OnTsBasePlayerControllerInputAxis = 2343] =
            "OnTsBasePlayerControllerInputAxis", e[e.OnTsBasePlayerControllerOnTouchBegin = 2344] =
            "OnTsBasePlayerControllerOnTouchBegin", e[e.OnTsBasePlayerControllerOnTouchEnd = 2345] =
            "OnTsBasePlayerControllerOnTouchEnd", e[e.OnTsBasePlayerControllerOnTouchMove = 2346] =
            "OnTsBasePlayerControllerOnTouchMove", e[e.OnTsBasePlayerControllerOnPressAnyKey = 2347] =
            "OnTsBasePlayerControllerOnPressAnyKey", e[e.OnTsBasePlayerControllerOnReleaseAnyKey = 2348] =
            "OnTsBasePlayerControllerOnReleaseAnyKey", e[e.OnTsBasePlayerControllerRemoveActionHandle = 2349] =
            "OnTsBasePlayerControllerRemoveActionHandle", e[e.OnTsBasePlayerControllerGetActionHandle = 2350] =
            "OnTsBasePlayerControllerGetActionHandle", e[e.OnTsBasePlayerControllerRemoveAxisHandle = 2351] =
            "OnTsBasePlayerControllerRemoveAxisHandle", e[e.OnTsBasePlayerControllerGetAxisHandle = 2352] =
            "OnTsBasePlayerControllerGetAxisHandle", e[e.OnTsBasePlayerControllerIsInTouch = 2353] =
            "OnTsBasePlayerControllerIsInTouch", e[e.OnTsBasePlayerControllerSetIsPrintKeyName = 2354] =
            "OnTsBasePlayerControllerSetIsPrintKeyName", e[e.OnTsBasePlayerControllerTouchBegin = 2355] =
            "OnTsBasePlayerControllerTouchBegin", e[e.OnTsBasePlayerControllerTouchEnd = 2356] =
            "OnTsBasePlayerControllerTouchEnd", e[e.OnTsBasePlayerControllerTouchMove = 2357] =
            "OnTsBasePlayerControllerTouchMove", e[e.OnTsBasePlayerControllerPressAnyKey = 2358] =
            "OnTsBasePlayerControllerPressAnyKey", e[e.OnTsBasePlayerControllerReleaseAnyKey = 2359] =
            "OnTsBasePlayerControllerReleaseAnyKey", e[e.OnTsCharacterControllerReceiveBeginPlay = 2360] =
            "OnTsCharacterControllerReceiveBeginPlay", e[e.OnTsCharacterControllerReceiveDestroyed = 2361] =
            "OnTsCharacterControllerReceiveDestroyed", e[e.OnTsCharacterControllerReceivePossess = 2362] =
            "OnTsCharacterControllerReceivePossess", e[e.OnTsCharacterControllerReceiveUnPossess = 2363] =
            "OnTsCharacterControllerReceiveUnPossess", e[e.OnTsCharacterControllerOnSetupInputComponent = 2364] =
            "OnTsCharacterControllerOnSetupInputComponent", e[e.OnTsCharacterControllerReceivePreProcessInput = 2365] =
            "OnTsCharacterControllerReceivePreProcessInput", e[e.OnTsCharacterControllerReceivePostProcessInput =
            2366] = "OnTsCharacterControllerReceivePostProcessInput", e[e.OnTsCharacterControllerSetUiRootActive =
            2367] = "OnTsCharacterControllerSetUiRootActive", e[e.OnTsCharacterControllerSetUiRootDeactivate = 2368] =
            "OnTsCharacterControllerSetUiRootDeactivate", e[e.OnTsUiManagerInit = 2369] = "OnTsUiManagerInit", e[e
                .OnTsLayerInit = 2370] = "OnTsLayerInit", e[e.OnTsLguiEventSystemInit = 2371] =
            "OnTsLguiEventSystemInit", e[e.OpenViewRedirectToCs = 2372] = "OpenViewRedirectToCs", e[e
                .CloseViewRedirectToCs = 2373] = "CloseViewRedirectToCs", e[e.OpenViewRedirectToTs = 2374] =
            "OpenViewRedirectToTs", e[e.CloseViewRedirectToTs = 2375] = "CloseViewRedirectToTs", e[e
                .HideViewRedirectToTs = 2376] = "HideViewRedirectToTs", e[e.CloseAndOpenRedirectToTs = 2377] =
            "CloseAndOpenRedirectToTs", e[e.CloseAndOpenRedirectToCs = 2378] = "CloseAndOpenRedirectToCs", e[e
                .PreOpenViewAsyncRedirectToCs = 2379] = "PreOpenViewAsyncRedirectToCs", e[e
                .PreOpenViewAsyncRedirectToTs = 2380] = "PreOpenViewAsyncRedirectToTs", e[e
                .OpenViewAfterPreOpenedAsyncToCs = 2381] = "OpenViewAfterPreOpenedAsyncToCs", e[e
                .OpenViewAfterPreOpenedAsyncToTs = 2382] = "OpenViewAfterPreOpenedAsyncToTs", e[e
                .TsNotifyCsViewOnCreateAsync = 2383] = "TsNotifyCsViewOnCreateAsync", e[e.TsNotifyCsBeforeStartAsync =
                2384] = "TsNotifyCsBeforeStartAsync", e[e.TsNotifyCsOnBeforeHideAsync = 2385] =
            "TsNotifyCsOnBeforeHideAsync", e[e.TsNotifyCsOnPlayingStartSequenceAsync = 2386] =
            "TsNotifyCsOnPlayingStartSequenceAsync", e[e.TsNotifyCsOnPlayingCloseSequenceAsync = 2387] =
            "TsNotifyCsOnPlayingCloseSequenceAsync", e[e.TsNotifyCsOnBeforeShowAsyncImplementImplement = 2388] =
            "TsNotifyCsOnBeforeShowAsyncImplementImplement", e[e.CsNotifyTsViewOnCreateAsync = 2389] =
            "CsNotifyTsViewOnCreateAsync", e[e.CsNotifyTsBeforeStartAsync = 2390] = "CsNotifyTsBeforeStartAsync", e[e
                .CsNotifyTsOnBeforeHideAsync = 2391] = "CsNotifyTsOnBeforeHideAsync", e[e
                .CsNotifyTsOnPlayingStartSequenceAsync = 2392] = "CsNotifyTsOnPlayingStartSequenceAsync", e[e
                .CsNotifyTsOnPlayingCloseSequenceAsync = 2393] = "CsNotifyTsOnPlayingCloseSequenceAsync", e[e
                .CsNotifyTsOnBeforeShowAsyncImplementImplement = 2394] =
            "CsNotifyTsOnBeforeShowAsyncImplementImplement", e[e.NotifyCsOnNetReceiveResponse = 2395] =
            "NotifyCsOnNetReceiveResponse", e[e.NotifyCsOnNetReceiveException = 2396] = "NotifyCsOnNetReceiveException",
            e[e.NotifyCsOnNetReceiveTcpException = 2397] = "NotifyCsOnNetReceiveTcpException", e[e
                .NotifyCsOnNetReceivePush = 2398] = "NotifyCsOnNetReceivePush", e[e.NotifyCsOnNetKcpConnectSuccess =
                2399] = "NotifyCsOnNetKcpConnectSuccess";
        e[e.NotifyCsOnNetError = 2400] = "NotifyCsOnNetError", e[e.NotifyCsCleanNetMessageCaches = 2401] =
            "NotifyCsCleanNetMessageCaches", e[e.CsNetCall = 2402] = "CsNetCall", e[e.CsNotifyTsOpenWorldMapView =
            2403] = "CsNotifyTsOpenWorldMapView", e[e.CsNotifyTsTrackQuest = 2404] = "CsNotifyTsTrackQuest", e[e
                .TsNotifyCsTrackQuestResponse = 2405] = "TsNotifyCsTrackQuestResponse", e[e
                .CsNotifyTsQuestTreeGotoQuest = 2406] = "CsNotifyTsQuestTreeGotoQuest", e[e
                .CsNotifyInfoSwitchInputControllerType = 2407] = "CsNotifyInfoSwitchInputControllerType", e[e
                .CsNotifyTsUiNavigationBehaviorListenerAwakeBP = 2408] =
            "CsNotifyTsUiNavigationBehaviorListenerAwakeBP", e[e.CsNotifyTsUiNavigationBehaviorListenerStartBP = 2409] =
            "CsNotifyTsUiNavigationBehaviorListenerStartBP", e[e
                .CsNotifyTsUiNavigationBehaviorListenerOnNotifyNavigationEnterBP = 2410] =
            "CsNotifyTsUiNavigationBehaviorListenerOnNotifyNavigationEnterBP", e[e
                .CsNotifyTsUiNavigationBehaviorListenerOnNotifyNavigationSelectBP = 2411] =
            "CsNotifyTsUiNavigationBehaviorListenerOnNotifyNavigationSelectBP", e[e
                .CsNotifyTsUiNavigationBehaviorListenerOnEnableBP = 2412] =
            "CsNotifyTsUiNavigationBehaviorListenerOnEnableBP", e[e.CsNotifyTsUiNavigationBehaviorListenerOnDisableBP =
                2413] = "CsNotifyTsUiNavigationBehaviorListenerOnDisableBP", e[e
                .CsNotifyTsUiNavigationBehaviorListenerOnNotifyInteractiveBP = 2414] =
            "CsNotifyTsUiNavigationBehaviorListenerOnNotifyInteractiveBP", e[e
                .CsNotifyTsUiNavigationBehaviorListenerOnNotifyNotInteractiveBP = 2415] =
            "CsNotifyTsUiNavigationBehaviorListenerOnNotifyNotInteractiveBP", e[e
                .CsNotifyTsUiNavigationBehaviorListenerOnDestroyBP = 2416] =
            "CsNotifyTsUiNavigationBehaviorListenerOnDestroyBP", e[e
                .CsNotifyTsUiNavigationBehaviorListenerOnCheckCanSetNavigationBP = 2417] =
            "CsNotifyTsUiNavigationBehaviorListenerOnCheckCanSetNavigationBP", e[e
                .CsNotifyTsUiNavigationBehaviorListenerOnCheckLoopScrollChangeNavigationBP = 2418] =
            "CsNotifyTsUiNavigationBehaviorListenerOnCheckLoopScrollChangeNavigationBP", e[e
                .CsNotifyTsUiNavigationPanelConfigAwakeBP = 2419] = "CsNotifyTsUiNavigationPanelConfigAwakeBP", e[e
                .CsNotifyTsUiNavigationPanelConfigStartBP = 2420] = "CsNotifyTsUiNavigationPanelConfigStartBP", e[e
                .CsNotifyTsUiNavigationPanelConfigOnEnableBP = 2421] = "CsNotifyTsUiNavigationPanelConfigOnEnableBP", e[
                e.CsNotifyTsUiNavigationPanelConfigOnDisableBP = 2422] = "CsNotifyTsUiNavigationPanelConfigOnDisableBP",
            e[e.CsNotifyTsUiNavigationPanelConfigOnDestroyBP = 2423] = "CsNotifyTsUiNavigationPanelConfigOnDestroyBP",
            e[e.CsNotifyTsLguiEventSystemActorInputTrigger = 2424] = "CsNotifyTsLguiEventSystemActorInputTrigger", e[e
                .CsNotifyTsLguiEventSystemActorInputNavigation = 2425] =
            "CsNotifyTsLguiEventSystemActorInputNavigation", e[e
                .CsNotifyTsLguiEventSystemActorInputTriggerForNavigation = 2426] =
            "CsNotifyTsLguiEventSystemActorInputTriggerForNavigation", e[e.CsNotifyTsLguiEventSystemActorInputScroll =
                2427] = "CsNotifyTsLguiEventSystemActorInputScroll", e[e
                .CsNotifyTsLguiEventSystemActorInputTouchTrigger = 2428] =
            "CsNotifyTsLguiEventSystemActorInputTouchTrigger", e[e.CsNotifyTsLguiEventSystemActorInputTouchMove =
            2429] = "CsNotifyTsLguiEventSystemActorInputTouchMove", e[e
                .CsNotifyTsLguiEventSystemActorSetClickThresholdWithInputKeyType = 2430] =
            "CsNotifyTsLguiEventSystemActorSetClickThresholdWithInputKeyType", e[e
                .CsNotifyTsLguiEventSystemActorGetNowHitComponent = 2431] =
            "CsNotifyTsLguiEventSystemActorGetNowHitComponent", e[e.CsNotifyTsLguiEventSystemActorGetPointerEventData =
                2432] = "CsNotifyTsLguiEventSystemActorGetPointerEventData", e[e
                .CsNotifyTsLguiEventSystemActorIsPointerEventDataLineTrace = 2433] =
            "CsNotifyTsLguiEventSystemActorIsPointerEventDataLineTrace", e[e.CsNotifyTsUiBlurSetEnableUiBlur = 2434] =
            "CsNotifyTsUiBlurSetEnableUiBlur", e[e.CsNotifyTsUiHotKeyActorComponentAwakeBP = 2435] =
            "CsNotifyTsUiHotKeyActorComponentAwakeBP", e[e.CsNotifyTsUiHotKeyActorComponentStartBP = 2436] =
            "CsNotifyTsUiHotKeyActorComponentStartBP", e[e.CsNotifyTsUiHotKeyActorComponentOnEnableBP = 2437] =
            "CsNotifyTsUiHotKeyActorComponentOnEnableBP", e[e.CsNotifyTsUiHotKeyActorComponentOnDisableBP = 2438] =
            "CsNotifyTsUiHotKeyActorComponentOnDisableBP", e[e.CsNotifyTsUiHotKeyActorComponentOnDestroyBP = 2439] =
            "CsNotifyTsUiHotKeyActorComponentOnDestroyBP", e[e.CsNotifyTsUiNavigationTextChangeListenerAwakeBP = 2440] =
            "CsNotifyTsUiNavigationTextChangeListenerAwakeBP", e[e.CsNotifyTsUiNavigationTextChangeListenerStartBP =
                2441] = "CsNotifyTsUiNavigationTextChangeListenerStartBP", e[e
                .CsNotifyTsUiNavigationTextChangeListenerOnNotifyTextChangeBP = 2442] =
            "CsNotifyTsUiNavigationTextChangeListenerOnNotifyTextChangeBP", e[e
                .CsNotifyTsUiNavigationPlatformChangeListenerAwakeBP = 2443] =
            "CsNotifyTsUiNavigationPlatformChangeListenerAwakeBP", e[e
                .CsNotifyTsUiNavigationPlatformChangeListenerOnDestroyBP = 2444] =
            "CsNotifyTsUiNavigationPlatformChangeListenerOnDestroyBP", e[e.CsRequestTsOpenView = 2445] =
            "CsRequestTsOpenView", e[e.TsWorldDone = 2446] = "TsWorldDone", e[e.TsReconnectClearData = 2447] =
            "TsReconnectClearData", e[e.TsOnPreEndPIE = 2448] = "TsOnPreEndPIE", e[e
                .CsNotifyUiNavigationNewControllerSetNavigationFocusForView = 2449] =
            "CsNotifyUiNavigationNewControllerSetNavigationFocusForView", e[e.TsActiveBattleView = 2450] =
            "TsActiveBattleView", e[e.ResetToViewRedirectToTs = 2451] = "ResetToViewRedirectToTs", e[e
                .ResetToViewRedirectToCs = 2452] = "ResetToViewRedirectToCs", e[e.CsNotifyTsAddBlackScreen = 2453] =
            "CsNotifyTsAddBlackScreen", e[e.CsNotifyTsRemoveBlackScreen = 2454] = "CsNotifyTsRemoveBlackScreen", e[e
                .TsNotifyCsAddBlackScreenFinish = 2455] = "TsNotifyCsAddBlackScreenFinish", e[e
                .CsRequestTsHandleQuestTreeNode = 2456] = "CsRequestTsHandleQuestTreeNode", e[e
                .TsHandleQuestTreeNodeResponse = 2457] = "TsHandleQuestTreeNodeResponse", e[e.TsClearSceneBegin =
            2458] = "TsClearSceneBegin", e[e.TsAfterLoadMap = 2459] = "TsAfterLoadMap", e[e.TsSyncSetServerId = 2460] =
            "TsSyncSetServerId", e[e.CsNotifyShowTips = 2461] = "CsNotifyShowTips", e[e.CsRequestSelectMail = 2462] =
            "CsRequestSelectMail", e[e.CsRequestPickMailAttachment = 2463] = "CsRequestPickMailAttachment", e[e
                .CsRequestDeleteMail = 2464] = "CsRequestDeleteMail", e[e.TsOnReadMailResponse = 2465] =
            "TsOnReadMailResponse", e[e.TsOnPickMailAttachmentResponse = 2466] = "TsOnPickMailAttachmentResponse", e[e
                .TsOnDeleteMailResponse = 2467] = "TsOnDeleteMailResponse", e[e.CsRequestOpenSdkExternalUrl = 2468] =
            "CsRequestOpenSdkExternalUrl", e[e.CsRequestOpenSdkUrlWnd = 2469] = "CsRequestOpenSdkUrlWnd", e[e
                .CsRequestSyncTsTimeModelParam = 2470] = "CsRequestSyncTsTimeModelParam", e[e
                .TsResponseSyncToCsTimeModelParam = 2471] = "TsResponseSyncToCsTimeModelParam", e[e
                .CsRequestSyncServerGameTime = 2472] = "CsRequestSyncServerGameTime", e[e.TsResponseSyncServerGameTime =
                2473] = "TsResponseSyncServerGameTime", e[e.CsRequestAdjustTime = 2474] = "CsRequestAdjustTime", e[e
                .TsRequestAdjustTime = 2475] = "TsRequestAdjustTime", e[e.CsRequestLockTimeRunStateClient = 2476] =
            "CsRequestLockTimeRunStateClient", e[e.TsRequestLockTimeRunStateClient = 2477] =
            "TsRequestLockTimeRunStateClient", e[e.CsRequestLockTimeSyncLockStateClient = 2478] =
            "CsRequestLockTimeSyncLockStateClient", e[e.TsRequestLockTimeSyncLockStateClient = 2479] =
            "TsRequestLockTimeSyncLockStateClient", e[e.CsRequestSetTimeScale = 2480] = "CsRequestSetTimeScale", e[e
                .TsRequestSetTimeScale = 2481] = "TsRequestSetTimeScale", e[e.CsRequestTimeCanOpenViewState = 2482] =
            "CsRequestTimeCanOpenViewState", e[e.TsResponseTimeCanOpenViewState = 2483] =
            "TsResponseTimeCanOpenViewState", e[e.TsOnTimeEnterGame = 2484] = "TsOnTimeEnterGame", e[e
                .TsOnTimeBeforeLoadMap = 2485] = "TsOnTimeBeforeLoadMap", e[e.TsOnTimeWorldDone = 2486] =
            "TsOnTimeWorldDone", e[e.TsSyncUseClientLockState = 2487] = "TsSyncUseClientLockState", e[e
                .TsNotifyLevelSequencePlayerBannedState = 2488] = "TsNotifyLevelSequencePlayerBannedState", e[e
                .CsNotifyOpenHelpView = 2489] = "CsNotifyOpenHelpView", e[e.TsNotifyQuestTrackState = 2490] =
            "TsNotifyQuestTrackState", e[e.NotifyCsLocalStorageInit = 2491] = "NotifyCsLocalStorageInit", e[e
                .CsSyncItemTipsData = 2492] = "CsSyncItemTipsData", e[e.CsRequestOpenFunctionRelateView = 2493] =
            "CsRequestOpenFunctionRelateView", e[e.TsSyncTickPauseState = 2494] = "TsSyncTickPauseState", e[e
                .TsSyncSceneTime = 2495] = "TsSyncSceneTime", e[e.TsOnRequestFriendInfoResponse = 2496] =
            "TsOnRequestFriendInfoResponse", e[e.CsRequestFriendHandle = 2497] = "CsRequestFriendHandle", e[e
                .CsRequestChangeFriendRemark = 2498] = "CsRequestChangeFriendRemark", e[e.CsRequestFriendDelete =
            2499] = "CsRequestFriendDelete", e[e.CsRequestFriendApplicationDelete = 2500] =
            "CsRequestFriendApplicationDelete", e[e.TsSyncInstanceType = 2501] = "TsSyncInstanceType", e[e
                .TsSyncHeadInfo = 2502] = "TsSyncHeadInfo", e[e.CsSyncSelectedPlayerId = 2503] =
            "CsSyncSelectedPlayerId", e[e.CsSyncFriendShowingView = 2504] = "CsSyncFriendShowingView", e[e
                .CsSyncFriendFilterState = 2505] = "CsSyncFriendFilterState", e[e.CsRequestLookCard = 2506] =
            "CsRequestLookCard", e[e.CsRequestAddMutePlayer = 2507] = "CsRequestAddMutePlayer", e[e
                .CsRequestRemoveMutePlayer = 2508] = "CsRequestRemoveMutePlayer", e[e.CsSyncRequestSearchData = 2509] =
            "CsSyncRequestSearchData", e[e.TsSyncResponseSearchBasicData = 2510] = "TsSyncResponseSearchBasicData", e[e
                .TsSyncResponseSearchSdkData = 2511] = "TsSyncResponseSearchSdkData", e[e.CsRequestBlockData = 2512] =
            "CsRequestBlockData", e[e.TsResponseBlockData = 2513] = "TsResponseBlockData", e[e
                .CsRequestFriendRecentlyTeam = 2514] = "CsRequestFriendRecentlyTeam", e[e.TsResponseFriendRecentlyTeam =
                2515] = "TsResponseFriendRecentlyTeam", e[e.CsSyncCachePlayerData = 2516] = "CsSyncCachePlayerData", e[e
                .CsRequestReportPlayer = 2517] = "CsRequestReportPlayer", e[e.CsRequestShowFriendPromptCode = 2518] =
            "CsRequestShowFriendPromptCode", e[e.CsRequestChatOption = 2519] = "CsRequestChatOption", e[e
                .CsRequestJoinWorld = 2520] = "CsRequestJoinWorld", e[e.TsSyncBirthdayResetState = 2521] =
            "TsSyncBirthdayResetState", e[e.CsRequestSdkBlockingUserData = 2522] = "CsRequestSdkBlockingUserData", e[e
                .TsResponseSdkBlockingUserData = 2523] = "TsResponseSdkBlockingUserData", e[e
                .CsRequestSdkTargetRelationData = 2524] = "CsRequestSdkTargetRelationData", e[e
                .TsResponseSdkTargetRelationData = 2525] = "TsResponseSdkTargetRelationData", e[e
                .CsRequestCommunicationRestricted = 2526] = "CsRequestCommunicationRestricted", e[e
                .TsResponseCommunicationRestricted = 2527] = "TsResponseCommunicationRestricted", e[e
                .CsRequestCommunicationRestrictedSync = 2528] = "CsRequestCommunicationRestrictedSync", e[e
                .TsResponseCommunicationRestrictedSync = 2529] = "TsResponseCommunicationRestrictedSync", e[e
                .CsRequestSdkPlayOnlyState = 2530] = "CsRequestSdkPlayOnlyState", e[e.TsResponseSdkPlayOnlyState =
            2531] = "TsResponseSdkPlayOnlyState", e[e.CsRequestSdkFriendOnlyState = 2532] =
            "CsRequestSdkFriendOnlyState", e[e.TsResponseSdkFriendOnlyState = 2533] = "TsResponseSdkFriendOnlyState", e[
                e.CsRequestSaveSdkFriendOnlyState = 2534] = "CsRequestSaveSdkFriendOnlyState", e[e.TsSyncAddMutePlayer =
                2535] = "TsSyncAddMutePlayer", e[e.TsSyncRemoveMutePlayer = 2536] = "TsSyncRemoveMutePlayer", e[e
                .TsSyncLanguageChange = 2537] = "TsSyncLanguageChange", e[e.TsSyncThirdPartyInfo = 2538] =
            "TsSyncThirdPartyInfo", e[e.LoadingPhaseChange = 2539] = "LoadingPhaseChange", e[e.TsSyncChatEnterTeam =
                2540] = "TsSyncChatEnterTeam", e[e.TsSyncChatLeaveTeam = 2541] = "TsSyncChatLeaveTeam", e[e
                .TsSyncChatEnterOnlineWorld = 2542] = "TsSyncChatEnterOnlineWorld", e[e.TsSyncChatLeaveOnlineWorld =
                2543] = "TsSyncChatLeaveOnlineWorld", e[e.CsRequestChangePlayerRemark = 2544] =
            "CsRequestChangePlayerRemark", e[e.TsSyncChangePlayerRemark = 2545] = "TsSyncChangePlayerRemark", e[e
                .TsSyncTime = 2546] = "TsSyncTime", e[e.TsActivityCreateSubView = 2547] = "TsActivityCreateSubView", e[e
                .TsActivityBeforeShowSelfAsync = 2548] = "TsActivityBeforeShowSelfAsync", e[e
                .TsActivityBeforeHideSelfAsync = 2549] = "TsActivityBeforeHideSelfAsync", e[e.TsActivityOnDestroy =
                2550] = "TsActivityOnDestroy", e[e.TsActivitySetActive = 2551] = "TsActivitySetActive", e[e
                .TsActivityOnCommonViewStateChange = 2552] = "TsActivityOnCommonViewStateChange", e[e
                .TsActivityRefreshView = 2553] = "TsActivityRefreshView", e[e.TsActivityPlaySubViewSequence = 2554] =
            "TsActivityPlaySubViewSequence", e[e.CsNotifyTsActivityOnCreateAsync = 2555] =
            "CsNotifyTsActivityOnCreateAsync", e[e.CsNotifyTsActivityBeforeShowSelfAsync = 2556] =
            "CsNotifyTsActivityBeforeShowSelfAsync", e[e.CsNotifyTsActivityBeforeHideSelfAsync = 2557] =
            "CsNotifyTsActivityBeforeHideSelfAsync", e[e.CsMemoryFragmentMainViewRequestScreenshot = 2558] =
            "CsMemoryFragmentMainViewRequestScreenshot", e[e.CsRequestShowWorldLevelUpEffect = 2559] =
            "CsRequestShowWorldLevelUpEffect", e[e.CsRequestDestroyWorldLevelUpEffect = 2560] =
            "CsRequestDestroyWorldLevelUpEffect", e[e.CsRequestWorldLevelChangeInFight = 2561] =
            "CsRequestWorldLevelChangeInFight", e[e.TsResponseWorldLevelChangeInFight = 2562] =
            "TsResponseWorldLevelChangeInFight", e[e.CsRequestDownWorldLevel = 2563] = "CsRequestDownWorldLevel", e[e
                .CsRequestRegainWorldLevel = 2564] = "CsRequestRegainWorldLevel", e[e.TsSyncWorldLevelChangeEvent =
                2565] = "TsSyncWorldLevelChangeEvent", e[e.TsSyncOriginWorldLevelUpEvent = 2566] =
            "TsSyncOriginWorldLevelUpEvent", e[e.TsSyncAchievementFinish = 2567] = "TsSyncAchievementFinish", e[e
                .OnRefreshSubPackageDownLoadByPriority = 2568] = "OnRefreshSubPackageDownLoadByPriority", e[e
                .OnRefreshSubPackDownLoadState = 2569] = "OnRefreshSubPackDownLoadState", e[e
                .OnRefreshSubPackUseCellData = 2570] = "OnRefreshSubPackUseCellData", e[e.OnRefreshSubPackClearData =
                2571] = "OnRefreshSubPackClearData", e[e.OnHookPointStateChanged = 2572] = "OnHookPointStateChanged", e[
                e.OnSunSpiritEnableUpdated = 2573] = "OnSunSpiritEnableUpdated", e[e
                .OnSunSpiritOccupiedByPlayerChanged = 2574] = "OnSunSpiritOccupiedByPlayerChanged", e[e
                .OnSunSpiritOccupiedByGearChanged = 2575] = "OnSunSpiritOccupiedByGearChanged", e[e
                .OnSunSpiritLauncherWatchSelectedChanged = 2576] = "OnSunSpiritLauncherWatchSelectedChanged", e[e
                .ShowRollBlockTips = 2577] = "ShowRollBlockTips", e[e.RollBlockAllCompleted = 2578] =
            "RollBlockAllCompleted", e[e.OnRollBlockReseting = 2579] = "OnRollBlockReseting", e[e
                .OnRollBlockDifficultyChanged = 2580] = "OnRollBlockDifficultyChanged", e[e
                .PhantomInteractEditGridRefresh = 2581] = "PhantomInteractEditGridRefresh", e[e
                .PhantomInteractNewUnlock = 2582] = "PhantomInteractNewUnlock", e[e.MonsterDebug = 2583] =
            "MonsterDebug", e[e.OnEnableCrowdAiSystem = 2584] = "OnEnableCrowdAiSystem", e[e.MotorInMovieModeChange =
                2585] = "MotorInMovieModeChange", e[e.MotorSubStateModeChange = 2586] = "MotorSubStateModeChange", e[e
                .MotorOnHit = 2587] = "MotorOnHit", e[e.EnableGrapplingHookMark = 2588] = "EnableGrapplingHookMark", e[e
                .OnMapCustomMarkPanelShow = 2589] = "OnMapCustomMarkPanelShow", e[e.OnPhantomArenaChooseCardPanelShow =
                2590] = "OnPhantomArenaChooseCardPanelShow", e[e.OnPhantomArenaDiscardCardPanelShow = 2591] =
            "OnPhantomArenaDiscardCardPanelShow", e[e.OnMotorDiyViewShow = 2592] = "OnMotorDiyViewShow", e[e
                .OnPhantomArenaPlayFieldEffect = 2593] = "OnPhantomArenaPlayFieldEffect", e[e
                .MotorDevelopTreeTypeRedDotUpdate = 2594] = "MotorDevelopTreeTypeRedDotUpdate", e[e
                .OnGroupTrialRoleRedDotUpdate = 2595] = "OnGroupTrialRoleRedDotUpdate", e[e
                .OnActivityNewPlayerSupportInfoUpdate = 2596] = "OnActivityNewPlayerSupportInfoUpdate", e[e
                .OnActivityNewPlayerSupportEntranceRedDotUpdate = 2597] =
            "OnActivityNewPlayerSupportEntranceRedDotUpdate", e[e.OnEnterWheelTowerEndlessMode = 2598] =
            "OnEnterWheelTowerEndlessMode", e[e.MotorDiyInfoRedDotUpdate = 2599] = "MotorDiyInfoRedDotUpdate", e[e
                .OnGuideTriggerEvent = 2600] = "OnGuideTriggerEvent", e[e.OnEnterOrExitUnopenedArea = 2601] =
            "OnEnterOrExitUnopenedArea", e[e.OnSetBattleUiChildCacheStateNotify = 2602] =
            "OnSetBattleUiChildCacheStateNotify", e[e.OnSetBattleUiChildCacheState = 2603] =
            "OnSetBattleUiChildCacheState", e[e.OnPhoneMsgPanelOpen = 2604] = "OnPhoneMsgPanelOpen", e[e.OnPhoneMsgAdd =
                2605] = "OnPhoneMsgAdd", e[e.OnPhoneHaveMsgToRemove = 2606] = "OnPhoneHaveMsgToRemove", e[e
                .OnPhoneMsgFilterChanged = 2607] = "OnPhoneMsgFilterChanged", e[e.OnTouchUiEditSave = 2608] =
            "OnTouchUiEditSave", e[e.OnViewShow = 2609] = "OnViewShow", e[e.RegressBpExpAnim = 2610] =
            "RegressBpExpAnim", e[e.TriggerBreakWeakness = 2611] = "TriggerBreakWeakness", e[e
                .LevelPlayRewardDetailUpdate = 2612] = "LevelPlayRewardDetailUpdate", e[e
                .LevelPlayMarkGamePlayStateUpdate = 2613] = "LevelPlayMarkGamePlayStateUpdate", e[e
                .CommonPlayMarkGamePlayStateUpdate = 2614] = "CommonPlayMarkGamePlayStateUpdate", e[e
                .FeedbackRewardRefresh = 2615] = "FeedbackRewardRefresh", e[e.InfrastructureFireDataUpdate = 2616] =
            "InfrastructureFireDataUpdate", e[e.OnSceneItemNearbyTrackingEnd = 2617] = "OnSceneItemNearbyTrackingEnd",
            e[e.OnBrochureBookItemStateUpdate = 2618] = "OnBrochureBookItemStateUpdate", e[e
                .MotorDiyInfoPreviewRedDotUpdate = 2619] = "MotorDiyInfoPreviewRedDotUpdate", e[e
                .ActivityPayShopGoodsBuy = 2620] = "ActivityPayShopGoodsBuy", e[e.OnMotorDevelopTaskUpdate = 2621] =
            "OnMotorDevelopTaskUpdate", e[e.OnDrinksUnlockClickedNotify = 2622] = "OnDrinksUnlockClickedNotify", e[e
                .OnGuessJokerRedDotNotify = 2623] = "OnGuessJokerRedDotNotify", e[e.OnSpringManorGameplayFinish =
            2624] = "OnSpringManorGameplayFinish", e[e.OnFurnitureUnlockNotify = 2625] = "OnFurnitureUnlockNotify", e[e
                .OnFurnitureAreaUnlockNotify = 2626] = "OnFurnitureAreaUnlockNotify", e[e
                .UpdateFurnitureEntranceRedDot = 2627] = "UpdateFurnitureEntranceRedDot", e[e
                .OnRoleSkillInputPanelVisible = 2628] = "OnRoleSkillInputPanelVisible", e[e.OnFlagChallengeTaskUpdate =
                2629] = "OnFlagChallengeTaskUpdate", e[e.OnFlagChallengeBattleActiveChanged = 2630] =
            "OnFlagChallengeBattleActiveChanged", e[e.OnFlagChallengeExpChanged = 2631] = "OnFlagChallengeExpChanged",
            e[e.OnFlagChallengeTempExpChanged = 2632] = "OnFlagChallengeTempExpChanged", e[e
                .OnFlagChallengeTotalLevelChanged = 2633] = "OnFlagChallengeTotalLevelChanged", e[e
                .OnFlagChallengeStrongholdOccupied = 2634] = "OnFlagChallengeStrongholdOccupied", e[e
                .OnFlagChallengeFixedRoleLevelUpdate = 2635] = "OnFlagChallengeFixedRoleLevelUpdate", e[e
                .OnFlagChallengeDungeonActiveChanged = 2636] = "OnFlagChallengeDungeonActiveChanged", e[e
                .OnFlagChallengeLevelNewlyUnlock = 2637] = "OnFlagChallengeLevelNewlyUnlock", e[e
                .OnFlagChallengeBuffNewlyUnlock = 2638] = "OnFlagChallengeBuffNewlyUnlock", e[e
                .OnFlagChallengeBuffNewlyUnlockHintChanged = 2639] = "OnFlagChallengeBuffNewlyUnlockHintChanged", e[e
                .OnFlagChallengeBattleBuffNewlyUnlock = 2640] = "OnFlagChallengeBattleBuffNewlyUnlock", e[e
                .OnFlagChallengeRoleSelectCategoryUpdate = 2641] = "OnFlagChallengeRoleSelectCategoryUpdate", e[e
                .BattleUiToggleFlagChallengeBuffInfo = 2642] = "BattleUiToggleFlagChallengeBuffInfo", e[e
                .OnFlagChallengeUpdateStrongholdData = 2643] = "OnFlagChallengeUpdateStrongholdData", e[e
                .OnFlagChallengeUpdateLevelData = 2644] = "OnFlagChallengeUpdateLevelData", e[e.OrnamentRedDotRefresh =
                2645] = "OrnamentRedDotRefresh", e[e.OnOrnamentChange = 2646] = "OnOrnamentChange", e[e
                .OnOrnamentUnlock = 2647] = "OnOrnamentUnlock", e[e.OnPhantomConfigManagerDataUpdate = 2648] =
            "OnPhantomConfigManagerDataUpdate", e[e.OnPayShopConditionFinish = 2649] = "OnPayShopConditionFinish", e[e
                .KurotatoOnStepChanged = 2650] = "KurotatoOnStepChanged", e[e.KurotatoOnUpgradeRewardDataChanged =
            2651] = "KurotatoOnUpgradeRewardDataChanged", e[e.KurotatoOnChestRewardDataChanged = 2652] =
            "KurotatoOnChestRewardDataChanged", e[e.KurotatoOnShopDataChanged = 2653] = "KurotatoOnShopDataChanged", e[e
                .KurotatoOnItemUpdate = 2654] = "KurotatoOnItemUpdate", e[e.KurotatoOnWeaponUpdate = 2655] =
            "KurotatoOnWeaponUpdate", e[e.KurotatoOnWeaponRefined = 2656] = "KurotatoOnWeaponRefined", e[e
                .KurotatoOnRoleSaveStateUpdate = 2657] = "KurotatoOnRoleSaveStateUpdate", e[e
                .KurotatoEnemyDetailBookGridItemClick = 2658] = "KurotatoEnemyDetailBookGridItemClick", e[e
                .KurotatoPlayerOneHpLeft = 2659] = "KurotatoPlayerOneHpLeft", e[e.KurotatoOnPropertyUpdate = 2660] =
            "KurotatoOnPropertyUpdate", e[e.KurotatoBossTrackedMarkerUpdate = 2661] = "KurotatoBossTrackedMarkerUpdate",
            e[e.KurotatoTreasureBoxTrackedMarkerUpdate = 2662] = "KurotatoTreasureBoxTrackedMarkerUpdate", e[e
                .KurotatoOnSystemInfoUpdate = 2663] = "KurotatoOnSystemInfoUpdate", e[e.KurotatoOnPlayerDie = 2664] =
            "KurotatoOnPlayerDie", e[e.KurotatoOnWaveCountDownFinish = 2665] = "KurotatoOnWaveCountDownFinish", e[e
                .OnGolemHackingLevelStateUpdate = 2666] = "OnGolemHackingLevelStateUpdate", e[e
                .OnPhantomArenaMapUnlockUpdate = 2667] = "OnPhantomArenaMapUnlockUpdate", e[e.NotifyGuideBreakFocus =
                2668] = "NotifyGuideBreakFocus", e[e.OnGuideTriggerResetEvent = 2669] = "OnGuideTriggerResetEvent", e[e
                .OnRhythmShipJumpLevel = 2670] = "OnRhythmShipJumpLevel", e[e.OnRhythmShipSelectRoleRefresh = 2671] =
            "OnRhythmShipSelectRoleRefresh", e[e.OnRhythmShipTaskRefresh = 2672] = "OnRhythmShipTaskRefresh", e[e
                .OnRhythmShipTaskTabRefresh = 2673] = "OnRhythmShipTaskTabRefresh", e[e.OnRhythmShipRedDotRefresh =
                2674] = "OnRhythmShipRedDotRefresh", e[e.OnRhythmGameNoteResultUpdate = 2675] =
            "OnRhythmGameNoteResultUpdate", e[e.OnRhythmGameFinish = 2676] = "OnRhythmGameFinish", e[e
                .OnRhythmGameFeverModeChanged = 2677] = "OnRhythmGameFeverModeChanged", e[e
                .OnRhythmGameFeverScoreChanged = 2678] = "OnRhythmGameFeverScoreChanged", e[e
                .OnRhythmGameSpeedLevelConfigIndexChanged = 2679] = "OnRhythmGameSpeedLevelConfigIndexChanged", e[e
                .OnRhythmGameStartCoolDown = 2680] = "OnRhythmGameStartCoolDown", e[e
                .OnRhythmGameAutoJudgeCountChanged = 2681] = "OnRhythmGameAutoJudgeCountChanged", e[e
                .OnRhythmGameEndCoolDown = 2682] = "OnRhythmGameEndCoolDown", e[e.OnRhythmGameStartPhase = 2683] =
            "OnRhythmGameStartPhase", e[e.OnRhythmGameStartNormalPhase = 2684] = "OnRhythmGameStartNormalPhase", e[e
                .OnRhythmGameEndPhase = 2685] = "OnRhythmGameEndPhase", e[e.OnRhythmGameFreePhase = 2686] =
            "OnRhythmGameFreePhase", e[e.DropCatchActivityRewardUpdate = 2687] = "DropCatchActivityRewardUpdate", e[e
                .OnAutoPilotTrackMarkVisibleChanged = 2688] = "OnAutoPilotTrackMarkVisibleChanged", e[e
                .OnArcadeGameplayFinish = 2689] = "OnArcadeGameplayFinish", e[e.OnTetrisChallengeStateUpdate = 2690] =
            "OnTetrisChallengeStateUpdate", e[e.OnTetrisScoreChanged = 2691] = "OnTetrisScoreChanged", e[e
                .OnTetrisDragCancel = 2692] = "OnTetrisDragCancel", e[e.OnFlagChallengeCalculatedLevelUpdate = 2693] =
            "OnFlagChallengeCalculatedLevelUpdate", e[e.OnBeforeOpenLoginView = 2694] = "OnBeforeOpenLoginView", e[e
                .OnEntitySelfDirectionUpdate = 2695] = "OnEntitySelfDirectionUpdate", e[e.SlidingBlockGameStageChanged =
                2696] = "SlidingBlockGameStageChanged", e[e.WuWuLogisticsTaskUpdate = 2697] = "WuWuLogisticsTaskUpdate",
            e[e.SlidingBlockCheckLineClear = 2698] = "SlidingBlockCheckLineClear", e[e.SlidingBlockSqueezePlayer =
            2699] = "SlidingBlockSqueezePlayer", e[e.OnAnniversaryActivityRewardUpdate = 2700] =
            "OnAnniversaryActivityRewardUpdate", e[e.OnBossPilingReward = 2701] = "OnBossPilingReward", e[e
                .OnRoleSkillBranchInGamePlayChanged = 2702] = "OnRoleSkillBranchInGamePlayChanged", e[e
                .OnQuickHackCurrentRamChange = 2703] = "OnQuickHackCurrentRamChange", e[e.OnQuickHackMaxRamChange =
                2704] = "OnQuickHackMaxRamChange", e[e.OnQuickHackAllSkillChange = 2705] = "OnQuickHackAllSkillChange",
            e[e.OnQuickHackSelectSkillChange = 2706] = "OnQuickHackSelectSkillChange", e[e
                .OnQuickHackDurationLimitChange = 2707] = "OnQuickHackDurationLimitChange", e[e
                .OnQuickHackTargetChange = 2708] = "OnQuickHackTargetChange", e[e.OnQuickHackSceneItemStateChange =
                2709] = "OnQuickHackSceneItemStateChange", e[e.OnQuickHackCameraControlChange = 2710] =
            "OnQuickHackCameraControlChange", e[e.OnQuickHackStartMark = 2711] = "OnQuickHackStartMark", e[e
                .OnQuickHackClose = 2712] = "OnQuickHackClose", e[e.OnQuickHackCameraControlClose = 2713] =
            "OnQuickHackCameraControlClose", e[e.WeeklyChallengeRefresh = 2714] = "WeeklyChallengeRefresh", e[e
                .WeeklyChallengeRefreshRedDotChanged = 2715] = "WeeklyChallengeRefreshRedDotChanged", e[e
                .WeeklyChallengeRewardStateChanged = 2716] = "WeeklyChallengeRewardStateChanged", e[e
                .WeeklyChallengeScoreChanged = 2717] = "WeeklyChallengeScoreChanged", e[e.OnTrialRoleDataChanged =
            2718] = "OnTrialRoleDataChanged", e[e.OnProjectionPhotoItemStartDrag = 2719] =
            "OnProjectionPhotoItemStartDrag", e[e.OnProjectionPhotoItemEndDrag = 2720] = "OnProjectionPhotoItemEndDrag",
            e[e.OnProjectionPhotoFinishDrag = 2721] = "OnProjectionPhotoFinishDrag", e[e
                .OnProjectionPhotoItemPointDown = 2722] = "OnProjectionPhotoItemPointDown", e[e
                .OnProjectionPhotoItemPointUp = 2723] = "OnProjectionPhotoItemPointUp", e[e
                .OnProjectionPhotoSliderEndDrag = 2724] = "OnProjectionPhotoSliderEndDrag", e[e
                .OnHorizontalSliderValueFirstChange = 2725] = "OnHorizontalSliderValueFirstChange", e[e
                .OnProjectionPhotoItemDragCancel = 2726] = "OnProjectionPhotoItemDragCancel", e[e
                .VisionSummonEndByAction = 2727] = "VisionSummonEndByAction", e[e.ClosePlotCaptionImageView = 2728] =
            "ClosePlotCaptionImageView", e[e.MultiMotorRankInfoRefresh = 2729] = "MultiMotorRankInfoRefresh", e[e
                .MultiMotorRefresh = 2730] = "MultiMotorRefresh", e[e.MultiMotorBuffRefresh = 2731] =
            "MultiMotorBuffRefresh", e[e.MultiMotorPassLine = 2732] = "MultiMotorPassLine", e[e.MultiMotorStart =
            2733] = "MultiMotorStart", e[e.OnDollGrabMachineClawStateStart = 2734] = "OnDollGrabMachineClawStateStart",
            e[e.OnDollGrabMachineGrabbingActorChanged = 2735] = "OnDollGrabMachineGrabbingActorChanged", e[e
                .OnDollGrabMachineClawStateEnd = 2736] = "OnDollGrabMachineClawStateEnd", e[e
                .OnDollGrabMachineRemainingTimeAdd = 2737] = "OnDollGrabMachineRemainingTimeAdd", e[e
                .OnDollGrabMachineGrabDoll = 2738] = "OnDollGrabMachineGrabDoll", e[e
                .OnDollGrabMachineEndlessScoreChanged = 2739] = "OnDollGrabMachineEndlessScoreChanged", e[e
                .OnDollGrabMachineStartCoolDown = 2740] = "OnDollGrabMachineStartCoolDown", e[e
                .OnDollGrabMachineEndCoolDown = 2741] = "OnDollGrabMachineEndCoolDown", e[e.OnDollGrabMachineEnd =
            2742] = "OnDollGrabMachineEnd", e[e.OnDollGrabMachineRestart = 2743] = "OnDollGrabMachineRestart", e[e
                .OnDollGrabMachinePause = 2744] = "OnDollGrabMachinePause", e[e.OnDollGrabMachineResume = 2745] =
            "OnDollGrabMachineResume", e[e.QuestMultiLineTimePointChange = 2746] = "QuestMultiLineTimePointChange", e[e
                .RealmBetweenTaskRefresh = 2747] = "RealmBetweenTaskRefresh", e[e.RealmBetweenMotorRefresh = 2748] =
            "RealmBetweenMotorRefresh", e[e.RealmBetweenTaskNavigationNext = 2749] = "RealmBetweenTaskNavigationNext",
            e[e.OnWuWaGoRoleDead = 2750] = "OnWuWaGoRoleDead", e[e.OnWuWaGoMoveMonsterActed = 2751] =
            "OnWuWaGoMoveMonsterActed", e[e.OnWuWaGoUserPickScreen = 2752] = "OnWuWaGoUserPickScreen", e[e
                .OnWuWaGoUserPreviewScreen = 2753] = "OnWuWaGoUserPreviewScreen", e[e.OnWuWaGoUserPickDirection =
            2754] = "OnWuWaGoUserPickDirection", e[e.OnWuWaGoUserUseInteraction = 2755] = "OnWuWaGoUserUseInteraction",
            e[e.OnWuWaGoInteractionAvailable = 2756] = "OnWuWaGoInteractionAvailable", e[e.OnWuWaGoPlayTipAvailable =
                2757] = "OnWuWaGoPlayTipAvailable", e[e.OnWuWaGoCinematicPlayingChanged = 2758] =
            "OnWuWaGoCinematicPlayingChanged", e[e.OnWuWaGoProgressUpdate = 2759] = "OnWuWaGoProgressUpdate", e[e
                .OnWuWaGoRollbackAvailable = 2760] = "OnWuWaGoRollbackAvailable", e[e.OnGotoAnomaly = 2761] =
            "OnGotoAnomaly", e[e.ActivitySignGrandRewardRefresh = 2762] = "ActivitySignGrandRewardRefresh", e[e
                .OnWorldMapExtraUiOpen = 2763] = "OnWorldMapExtraUiOpen", e[e.OnWorldMapExtraUiClose = 2764] =
            "OnWorldMapExtraUiClose"
    }(EEventName = exports.EEventName || (exports.EEventName = {}));
//# sourceMappingURL=EventDefine.js.map
