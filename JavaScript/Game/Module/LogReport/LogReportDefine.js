"use strict";
var __decorate = this && this.__decorate || function (t, e, o, s)
{
    var i;
    r = arguments.length;
    n = r < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, o) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, o, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(i = t[a]) && (n = (r < 3 ? i(n) : 3 < r ? i(e, o, n) : i(e, o)) || n);
    return 3 < r && n && Object.defineProperty(e, o, n), n
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityViewOpenLogData = exports.TotalTopUpVideoOpenLogData = exports.ExploreToolGeneralUseLogData = exports.FollowShooterUseLogData = exports.ScanSkillUseLogData = exports.ManipulateSkillUseLogData = exports.HookSkillUseLogData = exports.ExploreToolItemUseLogData = exports.ExploreToolEquipLogData = exports.ExploreToolSwitchLogData = exports.ExploreToolAuthorizationLogData = exports.ExploreToolUseLogData = exports.ExploreToolAssemblyLogData = exports.SettingMenuLogData = exports.PlayFlowLogData = exports.DefaultFilterLogEvent = exports.SettingMenuLogEvent = exports.PhotographerLogData = exports.AdviceWatchLogData = exports.QuestDiscoverLogData = exports.ReconvProcessLink = exports.LoginProcessLink = exports.DeathRecord = exports.ElevatorUsedRecord = exports.TriggerBuffDamageRecord = exports.InstMonsterSkillReportLog = exports.InstReactionLogRecord = exports.InstRoleSkillReportLog = exports.InstMonsterStateRecord = exports.InstRoleStateRecord = exports.InstFightEndRecord = exports.InstFightStartRecord = exports.ReactionRecord = exports.ReactionLogRecord = exports.MonsterSkillRecord = exports.MonsterSkillReportLog = exports.RoleSkillRecord = exports.RoleSkillReportLog = exports.MonsterStateRecord = exports.RoleStateRecord = exports.BattleEndLogData = exports.MonsterInfoLogData = exports.TeamCharacterLogData = exports.BattleStartLogData = exports.HangUpTimeLogData = exports.AssemblyLogData = exports.PlayerCommonLogData = exports.CommonLogData = exports.PresetProperties = exports.SETTING_LOG_DEFAULT_VALUE = void 0;
exports.NewTowerRewardPreviewEvent = exports.NewTowerMedalShareEvent = exports.NewTowerClickMedalSkipEvent = exports.NewTowerClickMedalEvent = exports.NewTowerEnterMedalEvent = exports.ClickTermExplanationEvent = exports.EnterViewWithTermsEvent = exports.PhantomArenaDeckUpdateEvent = exports.GachaRecordClickLogEvent = exports.NoticeClickLogEvent = exports.GameInformationClickLogEvent = exports.RecallDownLoadDialogLogEvent = exports.MobileResCleanUpFinishLogEvent = exports.MobileResCleanUpLogEvent = exports.MobileResCleanUpLogEventContentData = exports.InitialMobileResCleanUpViewLogEvent = exports.SubPackageClearSpaceFinishLogEvent = exports.SubPackageClearSpaceLogEvent = exports.SubPackageOutOfSpaceLogEvent = exports.SubPackageDownLoadLogEvent = exports.SubPackageKeySubPackageLogEvent = exports.DownloadVideoResNotEnoughSpaceLogData = exports.DownloadVideoResLogData = exports.CiacconaEnterMainViewLogEvent = exports.PreDownloadDownloadNoSpaceBeforeStartRecord = exports.PreDownloadDownloadModeSuccessRecord = exports.PreDownloadPauseRecord = exports.PreDownloadDownloadModeSwitchRecord = exports.PreDownloadEntranceRecord = exports.BirthdayRepeatEnterEvent = exports.BirthdaySelectRoleEvent = exports.LinkageClickGoEvent = exports.LinkageSwitchModuleEvent = exports.SdkStartReview = exports.ShareEvent = exports.MailJumpLogEvent = exports.MailBindJumpToWebViewEvent = exports.MailBindClickEvent = exports.GamepadActiveEvent = exports.SdkPayGetServerBillEvent = exports.FailSdkPayEvent = exports.SuccessSdkPayEvent = exports.StartSdkPayEvent = exports.ActivityPreheatLogData = exports.ActivityRegressLogData = exports.ActivityRecallLogData = exports.WeeklyChallengeGoToClickLogData = exports.ActivityLockConditionClickLogData = exports.ActivityViewJumpClickLogData = exports.ActivityTabViewOpenLogData = void 0;
exports.OnClickGachaTryRoleLogEvent = exports.OnClickGachaOperationLogEvent = exports.OnClickGachaScrollLogEvent = exports.OnClickAddCurrencyLogEvent = exports.FindSunSpiritFinishLogEvent = exports.FindSunSpiritStartLogEvent = exports.ExploreEntityLogEvent = exports.MotorcycleMusicPlayLogEvent = exports.PhonographPlayLogEvent = exports.OnClickActivityCategorytab = exports.OnJumpInShortMessageLogEvent = exports.OnSelectShortMessageLogEvent = exports.OnOpenPhoneViewLogEvent = exports.ArtemisLevelUnlockLogEvent = exports.NextVersionContentLogEvent = exports.ActivityPreWarmStayLogEvent = exports.ActivityPreWarmOpenLogEvent = exports.CustomServiceLogEvent = exports.QuestTreeClickAcceptableLogEvent = exports.QuestTreeJumpLogEvent = exports.QuestTreeClickLogEvent = exports.QuestTreeEnterLogEvent = exports.QuestViewEnterLogEvent = exports.FightPhotoTimeDilationLogEvent = exports.FightPhotoTakePhotoLogEvent = exports.RoleSkillInputLogEvent = exports.RoleSkillTreeLogEvent = exports.RoleDevelopSkillRecommendClickLogEvent = exports.RoleDevLogEvent = exports.UiInteractChatLogEvent = exports.UiInteractRouletteLogEvent = exports.UiInteractSpaceKeyLogEvent = exports.ParallelDownloadConfirmBoxOperation = exports.AutoShowParallelDownloadConfirmBox = exports.ActivityRecommendGotoLogEvent = exports.NewPlayerSupportEntranceClickLogEvent = exports.NewPlayerAdventureJumpLogEvent = exports.MotorSummonGetOnLogEvent = exports.MotorDriftLogEvent = exports.MotorFirstSightLogEvent = exports.MotorSkillLogEvent = exports.HoldHandSitDownLogEvent = exports.HoldHandExitLogEvent = exports.HoldHandEnterLogEvent = exports.ShipTowerSwitch = exports.KingShipLogEvent = exports.TetrisRoundLogEvent = exports.TetrisResultLogEvent = exports.TetrisStartLogEvent = exports.LifePointDrawLogEvent = void 0;
exports.FightPhotoTeamSkinData = exports.BabelTowerEnterSelectionLogEvent = exports.DeBuffSelectionData = exports.BuffSelectionData = exports.BabelTowerRankChangeEvent = exports.WuWaGoGameplayFinishEvent = exports.WuWaGoGameplayEnterEvent = exports.RoleLangCustomSettingEvent = exports.AreaTerminalOpenSettingsLogEvent = exports.AreaTerminalOpenLogEvent = exports.AreaTerminalActivitySkipLogEvent = exports.AreaTerminalOpenActivityLogEvent = exports.SheriffReasoningCompleteEvent = exports.SheriffQuestLogEvent = exports.SplashScreenLogEvent = exports.GolemHackingEndEvent = exports.GolemHackingStartEvent = exports.TetrisGameFinishLogEvent = exports.TetrisGameTriggerLogEvent = exports.DropCatchGameplayEndReport = exports.DropCatchGameplayStartReport = exports.PhantomDiscardPlanShareReport = exports.PhantomDiscardPlanAutoDiscardFiveReport = exports.PhantomDiscardLockPlanReport = exports.PhantomDiscardPlanSmartDiscardConfirmReport = exports.PhantomDiscardPlanSmartDiscardReport = exports.PhantomDiscardPlanRecycleReport = exports.PeriodicActivityRewardClearReport = exports.PeriodicActivityRewardAppearReport = exports.PeriodicActivityRedClearReport = exports.PeriodicActivityRedAppearReport = exports.GuessJokerExitSaveReport = exports.FurnitureSaveLogEvent = exports.PhantomDiscardPlanPlanLogData = exports.FurniturePlaceDiffLogData = exports.FurniturePlaceLogData = exports.FurnitureDesignLogEvent = exports.DrinksGameplayResultLogEvent = exports.DrinksGameplayInviteLogEvent = exports.OnBattlePassOperationLogEvent = exports.OnClickBattlePassTabViewLogEvent = exports.OnClickRechargeItemLogEvent = exports.OnClickPayShopItemLogEvent = exports.OnOpenGiftPackageDetailsViewLogEvent = exports.OnClickRecommendSkinButtonLogEvent = exports.OnClickPayShopTabLogEvent = exports.OnConfirmGachaSelectionLogEvent = exports.OnClickShortMessageLogEvent = exports.OnClickFunctionItemLogEvent = exports.OnClickFunctionViewButtonLogEvent = void 0;
exports.MatchThreeLevelSettleLogData = exports.MatchThreeLevelEnterLogData = exports.MatchThreeTargetDetailData = exports.MoonChasingSource = exports.RecallQuestClickLogEvent = exports.Team3DSwitchLogData = exports.PhotographTakePhotoLogData = exports.ActivityGotoClickLogData = exports.ActivityFinishSinkLogData = exports.WeeklyChallengeRedClearLogEvent = exports.WeeklyChallengeEndTimeRefreshLogEvent = exports.DirectTrainGotoQuestLogEvent = exports.DirectTrainOpenModuleLogEvent = exports.FightPhotoDurationLogEvent = void 0;
const UE = require("ue");
Json_1 = require("../../../Core/Common/Json");
Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
TimeUtil_1 = require("../../Common/TimeUtil");
PROJECT_ID = "Aki";
EVENT_ID_REGISTRY = new Map;

function CheckEventIdUnique(...s)
{
    return function (t)
    {
        for (const o of s)
        {
            var e = EVENT_ID_REGISTRY.get(o);
            e && 0 < e.length ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LogReport", 10, "检测到LogReport事件id重复", ["事件id", o], ["已有事件名", e], ["新增事件名", t.name]), e.push(t.name)) : EVENT_ID_REGISTRY.set(o, [t.name])
        }
        return t
    }
}
exports.SETTING_LOG_DEFAULT_VALUE = 99999;
class PresetProperties extends Json_1.JsonObjBase
{
    constructor()
    {
        super(...arguments);
        this.system_language = "";
        this.os_version = "";
        this.device_id = "";
        this.screen_height = "";
        this.screen_width = ""
    }
}
exports.PresetProperties = PresetProperties;
class CommonLogData extends Json_1.JsonObjBase
{
    constructor()
    {
        super();
        this.event_id = "";
        this.event_uuid = "";
        this.client_version = "";
        this.project_id = PROJECT_ID;
        this.platform = "";
        this.event_uuid = UE.KismetGuidLibrary.NewGuid().ToString()
    }
}
class PlayerCommonLogData extends(exports.CommonLogData = CommonLogData)
{
    constructor()
    {
        super();
        this.player_id = "";
        this.unique_id = "";
        this.world_level = "";
        this.player_level = "";
        this.region = "";
        this.client_platform = "";
        this.net_status = "";
        this.device_id = "";
        this.world_own_id = ""
    }
}
exports.PlayerCommonLogData = PlayerCommonLogData;
class AssemblyLogData
{
    constructor()
    {
        this.SendTimePeriod = 0;
        this.SendTimeAccumulate = 0
    }
}
exports.AssemblyLogData = AssemblyLogData;
let HangUpTimeLogData = class HangUpTimeLogData extends PlayerCommonLogData
{
    constructor()
    {
        super();
        this.f_hang_up_time = "";
        this.event_id = "7"
    }
};
BattleStartLogData = (HangUpTimeLogData = __decorate([CheckEventIdUnique("7")], HangUpTimeLogData); exports.HangUpTimeLogData = HangUpTimeLogData, class BattleStartLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "102704";
        this.i_area_id = 0;
        this.f_x = 0;
        this.f_y = 0;
        this.f_z = 0;
        this.s_battle_id = "";
        this.s_team_character = void 0;
        this.s_team_hp_per = void 0
    }
});
BattleStartLogData = __decorate([CheckEventIdUnique("102704")], BattleStartLogData);
exports.BattleStartLogData = BattleStartLogData;
class TeamCharacterLogData
{}
exports.TeamCharacterLogData = TeamCharacterLogData;
class MonsterInfoLogData
{
    constructor(t)
    {
        this.pbdata_id = 0;
        this.config_type = 0, t && (this.pbdata_id = t.pbdata_id; this.config_type = t.config_type)
    }
}
exports.MonsterInfoLogData = MonsterInfoLogData;
let BattleEndLogData = class BattleEndLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "102705";
        this.i_area_id = 0;
        this.f_x = 0;
        this.f_y = 0;
        this.f_z = 0;
        this.s_battle_id = "";
        this.s_team_character = new Array;
        this.s_team_hp_per = new Array;
        this.s_monster_hate = new Array;
        this.s_death_monster = new Array;
        this.s_run_monster = new Array;
        this.i_result = 0;
        this.i_death_role_count = 0;
        this.i_revive_times = 0;
        this.i_change_character_times = 0;
        this.i_qte_times = 0;
        this.l_acc_damage = 0;
        this.l_acc_shield_damage = 0;
        this.l_acc_self_damage = 0;
        this.l_acc_skill_heal = 0;
        this.l_acc_item_heal = 0;
        this.i_stop_times = 0;
        this.i_damage_max = 0;
        this.i_acc_dodge_times = 0;
        this.i_dodge_succ_times = 0;
        this.i_non_character_damage = 0;
        this.i_non_character_shield_damage = 0;
        this.i_cost_time = 0;
        this.i_counter_attack_times = 0;
        this.i_bullet_rebound_times = 0;
        this.i_move_duration = -0;
        this.i_swim_duration = -0;
        this.i_glide_duration = -0;
        this.i_climb_duration = -0;
        this.i_behit_duration = -0;
        this.i_skill_duration = -0;
        this.i_dash_duration = -0;
        this.i_other_duration = -0
    }
};
RoleStateRecord = (BattleEndLogData = __decorate([CheckEventIdUnique("102705")], BattleEndLogData); exports.BattleEndLogData = BattleEndLogData, class RoleStateRecord extends PlayerCommonLogData
{
    constructor(t)
    {
        super();
        this.event_id = "102700";
        this.s_battle_id = "";
        this.i_role_id = 0;
        this.i_role_type = 0;
        this.i_role_level = 0;
        this.i_role_quality = 0;
        this.i_role_reson = 0;
        this.i_vision_skill_id = 0;
        this.i_vision_skill_level = 0;
        this.i_weapon_id = 0;
        this.i_weapon_type = 0;
        this.i_weapon_quality = 0;
        this.i_weapon_level = 0;
        this.i_hp_max = 0;
        this.i_begin_hp = 0;
        this.i_end_hp = 0;
        this.i_death_times = 0;
        this.i_revive_times = 0;
        this.l_acc_damage = 0;
        this.l_acc_shield_damage = 0;
        this.TotalGetDamage = 0;
        this.TotalGetDamageTimes = 0;
        this.l_acc_heal_self = 0;
        this.l_acc_heal_other = 0;
        this.l_acc_item_heal = 0;
        this.i_acc_dodge_times = 0;
        this.i_dodge_succ_times = 0;
        this.i_enter_times = 0;
        this.i_leave_times = 0;
        this.LastGoToBattleTimePoint = 0;
        this.i_acc_time = 0;
        this.i_use_item_count = 0;
        this.i_counter_attack_times = 0;
        this.i_bullet_rebound_times = 0;
        this.i_full_element_times = 0;
        this.l_acc_element = 0;
        this.i_full_energy_times = 0;
        this.l_acc_energy = 0;
        this.i_team_position = 0;
        this.i_enter_battle_score = 0;
        this.s_role_skill = void 0;
        this.s_phantom_battle_data = void 0;
        this.s_phantom_fetter_list = void 0;
        this.i_main_page = 0;
        this.i_sub_page = 0;
        this.i_role_id = t
    }
});
MonsterStateRecord = (RoleStateRecord = __decorate([CheckEventIdUnique("102700")], RoleStateRecord); exports.RoleStateRecord = RoleStateRecord, class MonsterStateRecord extends PlayerCommonLogData
{
    constructor(t, e)
    {
        super();
        this.event_id = "102701";
        this.s_battle_id = "";
        this.i_monster_id = 0;
        this.i_monster_level = 0;
        this.i_kill_role_times = 0;
        this.l_acc_damage = 0;
        this.l_acc_shield_damage = 0;
        this.l_acc_heal_other = 0;
        this.l_acc_heal_self = 0;
        this.i_monster_result = Protocol_1.Aki.Protocol.x4s.Proto_MonsterResultRun;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0;
        this.InitTime = 0;
        this.i_acc_time = 0;
        this.i_counter_attack_times = 0;
        this.i_monster_score = 0;
        this.l_acc_hardness = 0;
        this.l_acc_rage = 0;
        this.l_acc_rage_normal = 0;
        this.l_acc_rage_counter = 0;
        this.l_acc_rage_vision = 0;
        this.l_acc_rage_other = 0;
        this.s_pb_model_config_id = "";
        this.i_paralysis_times = 0;
        this.i_bullet_rebound_times = 0;
        this.l_acc_be_damaged = 0;
        this.l_acc_part_destroy = 0;
        this.l_acc_weakness = 0;
        this.i_from_quest = 0;
        this.i_from_play = 0;
        this.i_monster_id = t;
        this.s_pb_model_config_id = e
    }
});
RoleSkillReportLog = (MonsterStateRecord = __decorate([CheckEventIdUnique("102701")], MonsterStateRecord); exports.MonsterStateRecord = MonsterStateRecord, class RoleSkillReportLog extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "102702";
        this.s_battle_id = "";
        this.i_role_id = 0;
        this.i_role_level = 0;
        this.i_role_quality = 0;
        this.s_reports = ""
    }
});
RoleSkillReportLog = __decorate([CheckEventIdUnique("102702")], RoleSkillReportLog);
exports.RoleSkillReportLog = RoleSkillReportLog;
class RoleSkillRecord extends Json_1.JsonObjBase
{
    constructor(t)
    {
        super();
        this.skill_id = 0;
        this.use_count = 0;
        this.hit_count = 0;
        this.real_hit_count = 0;
        this.damage = 0;
        this.skill_type = new Array;
        this.acc_energy = 0;
        this.skill_id = t
    }
}
exports.RoleSkillRecord = RoleSkillRecord;
let MonsterSkillReportLog = class MonsterSkillReportLog extends PlayerCommonLogData
{
    constructor(t, e)
    {
        super();
        this.event_id = "102803";
        this.s_battle_id = "";
        this.i_monster_id = 0;
        this.i_monster_level = 0;
        this.s_pb_model_config_id = "";
        this.s_reports = "";
        this.i_monster_id = t;
        this.s_pb_model_config_id = e
    }
};
MonsterSkillReportLog = __decorate([CheckEventIdUnique("102803")], MonsterSkillReportLog);
exports.MonsterSkillReportLog = MonsterSkillReportLog;
class MonsterSkillRecord extends Json_1.JsonObjBase
{
    constructor(t)
    {
        super();
        this.skill_id = 0;
        this.use_count = 0;
        this.hit_count = 0;
        this.real_hit_count = 0;
        this.damage = 0;
        this.counter_attack_times = 0;
        this.bullet_rebound_times = 0;
        this.dodge_succ_times = 0;
        this.skill_id = t
    }
}
exports.MonsterSkillRecord = MonsterSkillRecord;
let ReactionLogRecord = class ReactionLogRecord extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "102703";
        this.s_battle_id = "";
        this.s_reports = ""
    }
};
ReactionLogRecord = __decorate([CheckEventIdUnique("102703")], ReactionLogRecord);
exports.ReactionLogRecord = ReactionLogRecord;
class ReactionRecord extends Json_1.JsonObjBase
{
    constructor(t, e)
    {
        super();
        this.role_id = 0;
        this.reaction = 0;
        this.trigger_count = 0;
        this.damage = 0;
        this.role_id = t;
        this.reaction = e
    }
}
exports.ReactionRecord = ReactionRecord;
let InstFightStartRecord = class InstFightStartRecord extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "102800";
        this.i_inst_id = 0;
        this.s_fight_id = "";
        this.s_fight_roles = "";
        this.i_start_time = 0;
        this.i_area_index = 0
    }
    Clear()
    {
        this.i_start_time = 0;
        this.i_area_index = 0
    }
};
InstFightEndRecord = (InstFightStartRecord = __decorate([CheckEventIdUnique("102800")], InstFightStartRecord); exports.InstFightStartRecord = InstFightStartRecord, class InstFightEndRecord extends PlayerCommonLogData
{
    constructor()
    {
        super();
        this.event_id = "102801";
        this.i_inst_id = 0;
        this.s_fight_roles = "";
        this.s_fight_id = "";
        this.i_result = 0;
        this.i_reason = 0;
        this.i_inst_use_time = 0;
        this.i_fight_use_time = 0;
        this.l_acc_damage = 0;
        this.l_acc_shield_damage = 0;
        this.l_acc_self_damage = 0;
        this.l_acc_skill_heal = 0;
        this.l_acc_item_heal = 0;
        this.i_stop_times = 0;
        this.i_damage_max = 0;
        this.i_acc_dodge_times = 0;
        this.i_dodge_succ_times = 0;
        this.i_death_role_count = 0;
        this.i_revive_times = 0;
        this.i_counter_attack_times = 0;
        this.i_bullet_rebound_times = 0;
        this.i_move_duration = 0;
        this.i_swim_duration = 0;
        this.i_glide_duration = 0;
        this.i_climb_duration = 0;
        this.i_behit_duration = 0;
        this.i_skill_duration = 0;
        this.i_dash_duration = 0;
        this.i_other_duration = 0;
        this.i_area_index = 0;
        this.i_inst_id = 0;
        this.s_fight_roles = "";
        this.s_fight_id = "";
        this.i_result = 0;
        this.i_reason = 0;
        this.i_inst_use_time = 0;
        this.i_fight_use_time = 0;
        this.l_acc_self_damage = 0;
        this.l_acc_damage = 0;
        this.l_acc_shield_damage = 0;
        this.l_acc_skill_heal = 0;
        this.l_acc_item_heal = 0;
        this.i_acc_dodge_times = 0;
        this.i_dodge_succ_times = 0;
        this.i_stop_times = 0;
        this.i_damage_max = 0;
        this.i_death_role_count = 0;
        this.i_revive_times = 0;
        this.i_counter_attack_times = 0;
        this.i_bullet_rebound_times = 0
    }
    Clear()
    {
        this.i_inst_id = 0;
        this.s_fight_roles = "";
        this.s_fight_id = "";
        this.i_result = 0;
        this.i_reason = 0;
        this.i_inst_use_time = 0;
        this.i_fight_use_time = 0;
        this.l_acc_self_damage = 0;
        this.l_acc_damage = 0;
        this.l_acc_shield_damage = 0;
        this.l_acc_skill_heal = 0;
        this.l_acc_item_heal = 0;
        this.i_acc_dodge_times = 0;
        this.i_dodge_succ_times = 0;
        this.i_stop_times = 0;
        this.i_damage_max = 0;
        this.i_death_role_count = 0;
        this.i_revive_times = 0;
        this.i_counter_attack_times = 0;
        this.i_bullet_rebound_times = 0;
        this.i_move_duration = 0;
        this.i_swim_duration = 0;
        this.i_glide_duration = 0;
        this.i_climb_duration = 0;
        this.i_behit_duration = 0;
        this.i_skill_duration = 0;
        this.i_dash_duration = 0;
        this.i_other_duration = 0;
        this.i_area_index = 0
    }
});
InstRoleStateRecord = (InstFightEndRecord = __decorate([CheckEventIdUnique("102801")], InstFightEndRecord); exports.InstFightEndRecord = InstFightEndRecord, class InstRoleStateRecord extends RoleStateRecord
{
    constructor(t, e, o)
    {
        super(t);
        this.event_id = "102804";
        this.i_inst_id = 0;
        this.s_fight_id = "";
        this.i_inst_id = e;
        this.s_fight_id = o
    }
});
InstMonsterStateRecord = (InstRoleStateRecord = __decorate([CheckEventIdUnique("102804")], InstRoleStateRecord); exports.InstRoleStateRecord = InstRoleStateRecord, class InstMonsterStateRecord extends MonsterStateRecord
{
    constructor(t, e, o, s)
    {
        super(t, e);
        this.event_id = "102805";
        this.i_inst_id = 0;
        this.s_fight_id = "";
        this.i_inst_id = o;
        this.s_fight_id = s
    }
});
InstRoleSkillReportLog = (InstMonsterStateRecord = __decorate([CheckEventIdUnique("102805")], InstMonsterStateRecord); exports.InstMonsterStateRecord = InstMonsterStateRecord, class InstRoleSkillReportLog extends RoleSkillReportLog
{
    constructor(t, e)
    {
        super();
        this.event_id = "102806";
        this.i_inst_id = 0;
        this.s_fight_id = "";
        this.i_inst_id = t;
        this.s_fight_id = e
    }
});
InstReactionLogRecord = (InstRoleSkillReportLog = __decorate([CheckEventIdUnique("102806")], InstRoleSkillReportLog); exports.InstRoleSkillReportLog = InstRoleSkillReportLog, class InstReactionLogRecord extends ReactionLogRecord
{
    constructor(t, e)
    {
        super();
        this.event_id = "102807";
        this.i_inst_id = 0;
        this.s_fight_id = "";
        this.i_inst_id = t;
        this.s_fight_id = e
    }
});
InstMonsterSkillReportLog = (InstReactionLogRecord = __decorate([CheckEventIdUnique("102807")], InstReactionLogRecord); exports.InstReactionLogRecord = InstReactionLogRecord, class InstMonsterSkillReportLog extends MonsterSkillReportLog
{
    constructor(t, e, o, s)
    {
        super(t, e);
        this.event_id = "102808";
        this.i_inst_id = 0;
        this.s_fight_id = "";
        this.i_inst_id = o;
        this.s_fight_id = s
    }
});
TriggerBuffDamageRecord = (InstMonsterSkillReportLog = __decorate([CheckEventIdUnique("102808")], InstMonsterSkillReportLog); exports.InstMonsterSkillReportLog = InstMonsterSkillReportLog, class TriggerBuffDamageRecord extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "6";
        this.i_area_id = "";
        this.s_buff_id = "";
        this.f_time = "";
        this.f_player_pos_x = "";
        this.f_player_pos_y = "";
        this.f_player_pos_z = "";
        this.i_damage = ""
    }
});
ElevatorUsedRecord = (TriggerBuffDamageRecord = __decorate([CheckEventIdUnique("6")], TriggerBuffDamageRecord); exports.TriggerBuffDamageRecord = TriggerBuffDamageRecord, class ElevatorUsedRecord extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "11";
        this.i_area_id = "";
        this.i_config_id = "";
        this.i_state_id = "";
        this.f_player_pos_x = "";
        this.f_player_pos_y = "";
        this.f_player_pos_z = ""
    }
});
DeathRecord = (ElevatorUsedRecord = __decorate([CheckEventIdUnique("11")], ElevatorUsedRecord); exports.ElevatorUsedRecord = ElevatorUsedRecord, class DeathRecord extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "102706";
        this.i_area_id = 0;
        this.i_area_level = 0;
        this.f_x = 0;
        this.f_y = 0;
        this.f_z = 0;
        this.i_death_role_id = 0;
        this.i_death_reason = 0
    }
});
LoginProcessLink = (DeathRecord = __decorate([CheckEventIdUnique("102706")], DeathRecord); exports.DeathRecord = DeathRecord, class LoginProcessLink extends CommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "18000";
        this.s_trace_id = "";
        this.s_user_id = "";
        this.s_user_name = "";
        this.s_login_step = "";
        this.s_app_version = "";
        this.s_launcher_version = "";
        this.s_resource_version = "";
        this.s_client_version = "";
        this.i_error_code = 0;
        this.s_cpu_info = "";
        this.s_device_info = "";
        this.s_driver_date = "";
        this.s_device_id = "";
        this.s_command_line = "";
        this.s_os = "";
        this.s_os_version = "";
        this.o_ini_info = [];
        this.s_selected_udp_host = "";
        this.b_udp_host_pick_by_detection = !1;
        this.i_connect_family = 0;
        this.i_udp_port = 0;
        this.s_resolved_ip = "";
        this.s_ping_results = "";
        this.s_ping_gar_results = "";
        this.s_quality_version = 0
    }
});
ReconvProcessLink = (LoginProcessLink = __decorate([CheckEventIdUnique("18000")], LoginProcessLink); exports.LoginProcessLink = LoginProcessLink, class ReconvProcessLink extends CommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "18001";
        this.s_trace_id = "";
        this.s_player_id = "";
        this.s_user_id = "";
        this.s_user_name = "";
        this.s_reconv_step = "";
        this.s_app_version = "";
        this.s_launcher_version = "";
        this.s_resource_version = "";
        this.s_client_version = "";
        this.i_error_code = 0
    }
});
QuestDiscoverLogData = (ReconvProcessLink = __decorate([CheckEventIdUnique("18001")], ReconvProcessLink); exports.ReconvProcessLink = ReconvProcessLink, class QuestDiscoverLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1007";
        this.i_quest_id = 0;
        this.i_quest_type = 0;
        this.i_icon_distance = 0;
        this.i_area_id = 0;
        this.i_father_area_id = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0
    }
});
AdviceWatchLogData = (QuestDiscoverLogData = __decorate([CheckEventIdUnique("1007")], QuestDiscoverLogData); exports.QuestDiscoverLogData = QuestDiscoverLogData, class AdviceWatchLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1008";
        this.l_advice_id = " ";
        this.o_content = void 0;
        this.i_creator_id = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0;
        this.i_area_id = 0;
        this.i_father_area_id = 0;
        this.i_expression = 0;
        this.i_motion = 0
    }
});
PhotographerLogData = (AdviceWatchLogData = __decorate([CheckEventIdUnique("1008")], AdviceWatchLogData); exports.AdviceWatchLogData = AdviceWatchLogData, class PhotographerLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.i_area_id = 0;
        this.i_father_area_id = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0;
        this.i_motion = 0;
        this.i_expression = 0;
        this.i_role_id = 0;
        this.i_shot_option = 0;
        this.i_self_option = 0;
        this.i_info_option = 0;
        this.i_dof_option = 0;
        this.i_filter_id = 0
    }
});
SettingMenuLogEvent = (PhotographerLogData = __decorate([CheckEventIdUnique("1009")], PhotographerLogData); exports.PhotographerLogData = PhotographerLogData, class SettingMenuLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1017";
        this.i_image_quality = 0;
        this.i_display_mode = 0;
        this.s_resolution = "";
        this.i_brightness = 0;
        this.i_highest_fps = 0;
        this.i_shadow_quality = 0;
        this.i_niagara_quality = 0;
        this.i_fsr = 0;
        this.i_image_detail = 0;
        this.i_scene_ao = 0;
        this.i_volume_Fog = 0;
        this.i_volume_light = 0;
        this.i_motion_blur = 0;
        this.i_anti_aliasing = 0;
        this.i_pcv_sync = 0;
        this.i_horizontal_view_sensitivity = 0;
        this.i_vertical_view_sensitivity = 0;
        this.i_aim_horizontal_view_sensitivity = 0;
        this.i_aim_vertical_view_sensitivity = 0;
        this.f_camera_shake_strength = 0;
        this.i_common_spring_arm_length = 0;
        this.i_fight_spring_arm_length = 0;
        this.i_reset_focus_enable = 0;
        this.i_side_step_camera_enable = 0;
        this.i_soft_lock_camera_enable = 0;
        this.i_joystick_shake_strength = 0;
        this.i_joystick_shake_type = 0;
        this.f_walk_or_run_rate = 0;
        this.i_advice_setting = 0;
        this.i_enemy_id = 0;
        this.i_filter_list = "";
        this.i_image_mode = 0;
        this.eyeprotect_mode = 0;
        this.eyeprotect_list = "";
        this.i_crowd_density = 0;
        this.i_hit_material_effects = 0;
        this.i_auto_adjust = 0;
        this.i_damage_numbers = 0;
        this.i_fluttering_animation = 0;
        this.i_cinematic_quality = 0;
        this.i_teammate_effects = 0;
        this.i_injury_effects = 0;
        this.i_environment_interaction = 0;
        this.i_foliage_blur = 0;
        this.i_auto_exposure = 0;
        this.i_hdr = 0;
        this.i_ui_Brightness = 0;
        this.i_peak_Brightness = 0;
        this.i_recommend_config = 0;
        this.anisotropic_sampling = exports.SETTING_LOG_DEFAULT_VALUE;
        this.render_distance = exports.SETTING_LOG_DEFAULT_VALUE;
        this.dlss = exports.SETTING_LOG_DEFAULT_VALUE;
        this.fsr = exports.SETTING_LOG_DEFAULT_VALUE;
        this.xess = exports.SETTING_LOG_DEFAULT_VALUE;
        this.super_resolution = exports.SETTING_LOG_DEFAULT_VALUE;
        this.ray_tracing = exports.SETTING_LOG_DEFAULT_VALUE;
        this.rt_reflection = exports.SETTING_LOG_DEFAULT_VALUE;
        this.rt_global_illumination = exports.SETTING_LOG_DEFAULT_VALUE;
        this.rt_shadow = exports.SETTING_LOG_DEFAULT_VALUE;
        this.vulkan = exports.SETTING_LOG_DEFAULT_VALUE;
        this.pc_frame_interpolation = exports.SETTING_LOG_DEFAULT_VALUE;
        this.mob_frame_interpolation = exports.SETTING_LOG_DEFAULT_VALUE;
        this.self_dev_interpolation = exports.SETTING_LOG_DEFAULT_VALUE;
        this.game_language = exports.SETTING_LOG_DEFAULT_VALUE;
        this.game_voice = exports.SETTING_LOG_DEFAULT_VALUE;
        this.i_asset_grade = 0
    }
});
DefaultFilterLogEvent = (SettingMenuLogEvent = __decorate([CheckEventIdUnique("1017")], SettingMenuLogEvent); exports.SettingMenuLogEvent = SettingMenuLogEvent, class DefaultFilterLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1805"
    }
});
PlayFlowLogData = (DefaultFilterLogEvent = __decorate([CheckEventIdUnique("1805")], DefaultFilterLogEvent); exports.DefaultFilterLogEvent = DefaultFilterLogEvent, class PlayFlowLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1010";
        this.i_bubble_type = 0;
        this.s_flow_file = "";
        this.i_flow_id = 0;
        this.i_flow_status_id = 0;
        this.i_config_id = 0;
        this.i_area_id = 0;
        this.i_father_area_id = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0
    }
});
PlayFlowLogData = __decorate([CheckEventIdUnique("1010")], PlayFlowLogData);
exports.PlayFlowLogData = PlayFlowLogData;
class SettingMenuLogData extends PlayerCommonLogData
{}
exports.SettingMenuLogData = SettingMenuLogData;
class ExploreToolAssemblyLogData extends AssemblyLogData
{
    constructor(t)
    {
        super();
        this.AssemblyId = "";
        this.AssemblyLogData = new ExploreToolUseLogData;
        this.SetLogDataToAssembly = t =>
        {
            this.AssemblyLogData.o_report.push(t)
        };
        var e = CommonParamById_1.configCommonParamById.GetIntConfig("LogReportPeriod_ExploreTool");
        this.SendTimePeriod = e * TimeUtil_1.TimeUtil.InverseMillisecond;
        this.AssemblyLogData.i_tool_id = t;
        this.AssemblyId = "1026_" + t
    }
    CheckIsSend()
    {
        return 0 !== this.AssemblyLogData.o_report.length
    }
    AfterSend()
    {
        this.AssemblyLogData.o_report.length = 0
    }
}
exports.ExploreToolAssemblyLogData = ExploreToolAssemblyLogData;
let ExploreToolUseLogData = class ExploreToolUseLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1026";
        this.i_tool_id = "";
        this.o_report = []
    }
};
ExploreToolUseLogData = __decorate([CheckEventIdUnique("1026")], ExploreToolUseLogData);
exports.ExploreToolUseLogData = ExploreToolUseLogData;
class ExploreToolAuthorizationLogData
{
    constructor(t, e)
    {
        this.i_auth_id = 0;
        this.i_item_id = 0;
        this.i_auth_id = t;
        this.i_item_id = e
    }
}
exports.ExploreToolAuthorizationLogData = ExploreToolAuthorizationLogData;
let ExploreToolSwitchLogData = class ExploreToolSwitchLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1011";
        this.i_explore_tool_id = 0;
        this.o_authorization = [];
        this.o_new_authorization = []
    }
};
ExploreToolEquipLogData = (ExploreToolSwitchLogData = __decorate([CheckEventIdUnique("1011")], ExploreToolSwitchLogData); exports.ExploreToolSwitchLogData = ExploreToolSwitchLogData, class ExploreToolEquipLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1018";
        this.i_explore_tool_id = 0;
        this.o_authorization = [];
        this.o_new_authorization = [];
        this.i_item_id = 0;
        this.i_operation = 0;
        this.i_roulette_id = 0
    }
});
ExploreToolItemUseLogData = (ExploreToolEquipLogData = __decorate([CheckEventIdUnique("1018")], ExploreToolEquipLogData); exports.ExploreToolEquipLogData = ExploreToolEquipLogData, class ExploreToolItemUseLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1015";
        this.i_father_area_id = 0;
        this.i_area_id = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0;
        this.i_item_id = 0
    }
});
HookSkillUseLogData = (ExploreToolItemUseLogData = __decorate([CheckEventIdUnique("1015")], ExploreToolItemUseLogData); exports.ExploreToolItemUseLogData = ExploreToolItemUseLogData, class HookSkillUseLogData
{
    constructor()
    {
        this.event_id = "1012";
        this.i_father_area_id = 0;
        this.i_area_id = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0;
        this.i_has_target = 0
    }
});
ManipulateSkillUseLogData = (HookSkillUseLogData = __decorate([CheckEventIdUnique("1012")], HookSkillUseLogData); exports.HookSkillUseLogData = HookSkillUseLogData, class ManipulateSkillUseLogData
{
    constructor()
    {
        this.event_id = "1013";
        this.i_father_area_id = 0;
        this.i_area_id = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0;
        this.i_has_target = 0
    }
});
ScanSkillUseLogData = (ManipulateSkillUseLogData = __decorate([CheckEventIdUnique("1013")], ManipulateSkillUseLogData); exports.ManipulateSkillUseLogData = ManipulateSkillUseLogData, class ScanSkillUseLogData
{
    constructor()
    {
        this.event_id = "1014";
        this.i_father_area_id = 0;
        this.i_area_id = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0;
        this.i_has_target = 0
    }
});
FollowShooterUseLogData = (ScanSkillUseLogData = __decorate([CheckEventIdUnique("1014")], ScanSkillUseLogData); exports.ScanSkillUseLogData = ScanSkillUseLogData, class FollowShooterUseLogData
{
    constructor()
    {
        this.event_id = "1025";
        this.i_father_area_id = 0;
        this.i_area_id = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0;
        this.i_has_target = 0
    }
});
FollowShooterUseLogData = __decorate([CheckEventIdUnique("1025")], FollowShooterUseLogData);
exports.FollowShooterUseLogData = FollowShooterUseLogData;
class ExploreToolGeneralUseLogData
{
    constructor()
    {
        this.event_id = "";
        this.i_father_area_id = 0;
        this.i_area_id = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0;
        this.i_skill_id = 0;
        this.i_entity_configId = 0
    }
}
exports.ExploreToolGeneralUseLogData = ExploreToolGeneralUseLogData;
let TotalTopUpVideoOpenLogData = class TotalTopUpVideoOpenLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1944";
        this.i_activity_id = 0;
        this.i_reward_id = 0
    }
};
ActivityViewOpenLogData = (TotalTopUpVideoOpenLogData = __decorate([CheckEventIdUnique("1944")], TotalTopUpVideoOpenLogData); exports.TotalTopUpVideoOpenLogData = TotalTopUpVideoOpenLogData, class ActivityViewOpenLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1019";
        this.i_open_way = 0
    }
});
ActivityTabViewOpenLogData = (ActivityViewOpenLogData = __decorate([CheckEventIdUnique("1019")], ActivityViewOpenLogData); exports.ActivityViewOpenLogData = ActivityViewOpenLogData, class ActivityTabViewOpenLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1020";
        this.i_activity_id = 0;
        this.i_activity_type = 0;
        this.i_time_left = 0;
        this.i_unlock = 0;
        this.i_type = 0
    }
});
ActivityViewJumpClickLogData = (ActivityTabViewOpenLogData = __decorate([CheckEventIdUnique("1020")], ActivityTabViewOpenLogData); exports.ActivityTabViewOpenLogData = ActivityTabViewOpenLogData, class ActivityViewJumpClickLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1021";
        this.i_activity_id = 0;
        this.i_activity_type = 0;
        this.i_unlock = 0;
        this.i_scene = 0
    }
});
ActivityLockConditionClickLogData = (ActivityViewJumpClickLogData = __decorate([CheckEventIdUnique("1021")], ActivityViewJumpClickLogData); exports.ActivityViewJumpClickLogData = ActivityViewJumpClickLogData, class ActivityLockConditionClickLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1029";
        this.i_activity_id = 0;
        this.i_activity_type = 0
    }
});
WeeklyChallengeGoToClickLogData = (ActivityLockConditionClickLogData = __decorate([CheckEventIdUnique("1029")], ActivityLockConditionClickLogData); exports.ActivityLockConditionClickLogData = ActivityLockConditionClickLogData, class WeeklyChallengeGoToClickLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1031";
        this.i_activity_id = 0;
        this.i_activity_type = 0;
        this.i_unlock = 0
    }
});
ActivityRecallLogData = (WeeklyChallengeGoToClickLogData = __decorate([CheckEventIdUnique("1031")], WeeklyChallengeGoToClickLogData); exports.WeeklyChallengeGoToClickLogData = WeeklyChallengeGoToClickLogData, class ActivityRecallLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.i_activity_id = 0;
        this.i_activity_type = 0;
        this.i_time_left = 0;
        this.i_type = 0;
        this.i_quest_id = 0;
        this.i_id = 0;
        this.i_grade_id = 0
    }
});
ActivityRegressLogData = (ActivityRecallLogData = __decorate([CheckEventIdUnique("1023", "1024")], ActivityRecallLogData); exports.ActivityRecallLogData = ActivityRecallLogData, class ActivityRegressLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.i_activity_id = 0;
        this.i_grade_id = 0;
        this.i_question_id = 0
    }
});
ActivityPreheatLogData = (ActivityRegressLogData = __decorate([CheckEventIdUnique("1060", "1061")], ActivityRegressLogData); exports.ActivityRegressLogData = ActivityRegressLogData, class ActivityPreheatLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1030";
        this.i_activity_id = 0;
        this.i_activity_type = 0;
        this.i_time_left = 0;
        this.i_type = 0
    }
});
StartSdkPayEvent = (ActivityPreheatLogData = __decorate([CheckEventIdUnique("1030")], ActivityPreheatLogData); exports.ActivityPreheatLogData = ActivityPreheatLogData, class StartSdkPayEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1040";
        this.s_sdk_pay_order = "";
        this.s_sdk_callback_url = ""
    }
});
SuccessSdkPayEvent = (StartSdkPayEvent = __decorate([CheckEventIdUnique("1040")], StartSdkPayEvent); exports.StartSdkPayEvent = StartSdkPayEvent, class SuccessSdkPayEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1041";
        this.s_sdk_pay_order = ""
    }
});
FailSdkPayEvent = (SuccessSdkPayEvent = __decorate([CheckEventIdUnique("1041")], SuccessSdkPayEvent); exports.SuccessSdkPayEvent = SuccessSdkPayEvent, class FailSdkPayEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1042";
        this.s_sdk_pay_order = "";
        this.s_reason = ""
    }
});
SdkPayGetServerBillEvent = (FailSdkPayEvent = __decorate([CheckEventIdUnique("1042")], FailSdkPayEvent); exports.FailSdkPayEvent = FailSdkPayEvent, class SdkPayGetServerBillEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1043";
        this.s_sdk_pay_order = ""
    }
});
GamepadActiveEvent = (SdkPayGetServerBillEvent = __decorate([CheckEventIdUnique("1043")], SdkPayGetServerBillEvent); exports.SdkPayGetServerBillEvent = SdkPayGetServerBillEvent, class GamepadActiveEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1050";
        this.i_gamepad_count = 0;
        this.i_gamepad_time = 0;
        this.s_suit_name = ""
    }
});
MailBindClickEvent = (GamepadActiveEvent = __decorate([CheckEventIdUnique("1050")], GamepadActiveEvent); exports.GamepadActiveEvent = GamepadActiveEvent, class MailBindClickEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1051";
        this.i_language = 0;
        this.i_if_binded = 0
    }
});
MailBindJumpToWebViewEvent = (MailBindClickEvent = __decorate([CheckEventIdUnique("1051")], MailBindClickEvent); exports.MailBindClickEvent = MailBindClickEvent, class MailBindJumpToWebViewEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1052";
        this.i_language = 0
    }
});
MailJumpLogEvent = (MailBindJumpToWebViewEvent = __decorate([CheckEventIdUnique("1052")], MailBindJumpToWebViewEvent); exports.MailBindJumpToWebViewEvent = MailBindJumpToWebViewEvent, class MailJumpLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1934";
        this.s_mail_id = "";
        this.i_level = 0;
        this.l_received_time = 0;
        this.i_reason = 0;
        this.l_take_time = 0
    }
});
ShareEvent = (MailJumpLogEvent = __decorate([CheckEventIdUnique("1934")], MailJumpLogEvent); exports.MailJumpLogEvent = MailJumpLogEvent, class ShareEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1053";
        this.i_share_channel = 0;
        this.i_share_result = 0;
        this.i_share_scene = 0;
        this.i_extra_choose = 0
    }
});
SdkStartReview = (ShareEvent = __decorate([CheckEventIdUnique("1053")], ShareEvent); exports.ShareEvent = ShareEvent, class SdkStartReview extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1044";
        this.s_channel = "";
        this.i_id = 0
    }
});
LinkageSwitchModuleEvent = (SdkStartReview = __decorate([CheckEventIdUnique("1044")], SdkStartReview); exports.SdkStartReview = SdkStartReview, class LinkageSwitchModuleEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1058";
        this.i_activity_id = 0;
        this.i_activity_type = 0;
        this.i_id = 0;
        this.i_if_finish = 0
    }
});
LinkageClickGoEvent = (LinkageSwitchModuleEvent = __decorate([CheckEventIdUnique("1058")], LinkageSwitchModuleEvent); exports.LinkageSwitchModuleEvent = LinkageSwitchModuleEvent, class LinkageClickGoEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1059";
        this.i_activity_id = 0;
        this.i_activity_type = 0;
        this.i_id = 0
    }
});
BirthdaySelectRoleEvent = (LinkageClickGoEvent = __decorate([CheckEventIdUnique("1059")], LinkageClickGoEvent); exports.LinkageClickGoEvent = LinkageClickGoEvent, class BirthdaySelectRoleEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1062";
        this.i_role_id = 0;
        this.b_if_selected_role = !1;
        this.i_birthday_count = 0;
        this.i_trigger_type = 0;
        this.bird_round_id = 0
    }
});
BirthdayRepeatEnterEvent = (BirthdaySelectRoleEvent = __decorate([CheckEventIdUnique("1062")], BirthdaySelectRoleEvent); exports.BirthdaySelectRoleEvent = BirthdaySelectRoleEvent, class BirthdayRepeatEnterEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1063";
        this.i_item_id = 0;
        this.i_trigger_type = 0;
        this.bird_round_id = 0
    }
});
PreDownloadEntranceRecord = (BirthdayRepeatEnterEvent = __decorate([CheckEventIdUnique("1063")], BirthdayRepeatEnterEvent); exports.BirthdayRepeatEnterEvent = BirthdayRepeatEnterEvent, class PreDownloadEntranceRecord extends PlayerCommonLogData
{
    constructor(t)
    {
        super();
        this.event_id = "1054";
        this.i_entrance_id = 0;
        this.i_entrance_id = t
    }
});
PreDownloadDownloadModeSwitchRecord = (PreDownloadEntranceRecord = __decorate([CheckEventIdUnique("1054")], PreDownloadEntranceRecord); exports.PreDownloadEntranceRecord = PreDownloadEntranceRecord, class PreDownloadDownloadModeSwitchRecord extends PlayerCommonLogData
{
    constructor(t)
    {
        super();
        this.event_id = "1055";
        this.i_download_mode = 0;
        this.i_download_mode = t
    }
});
PreDownloadPauseRecord = (PreDownloadDownloadModeSwitchRecord = __decorate([CheckEventIdUnique("1055")], PreDownloadDownloadModeSwitchRecord); exports.PreDownloadDownloadModeSwitchRecord = PreDownloadDownloadModeSwitchRecord, class PreDownloadPauseRecord extends PlayerCommonLogData
{
    constructor(t)
    {
        super();
        this.event_id = "1056";
        this.i_pause_reason = 0;
        this.i_pause_reason = t
    }
});
PreDownloadDownloadModeSuccessRecord = (PreDownloadPauseRecord = __decorate([CheckEventIdUnique("1056")], PreDownloadPauseRecord); exports.PreDownloadPauseRecord = PreDownloadPauseRecord, class PreDownloadDownloadModeSuccessRecord extends PlayerCommonLogData
{
    constructor(t)
    {
        super();
        this.event_id = "1057";
        this.i_download_mode = 0;
        this.i_download_mode = t
    }
});
PreDownloadDownloadNoSpaceBeforeStartRecord = (PreDownloadDownloadModeSuccessRecord = __decorate([CheckEventIdUnique("1057")], PreDownloadDownloadModeSuccessRecord); exports.PreDownloadDownloadModeSuccessRecord = PreDownloadDownloadModeSuccessRecord, class PreDownloadDownloadNoSpaceBeforeStartRecord extends PlayerCommonLogData
{
    constructor(t)
    {
        super();
        this.event_id = "1708";
        this.i_required_space = 0;
        this.i_required_space = Number(t)
    }
});
CiacconaEnterMainViewLogEvent = (PreDownloadDownloadNoSpaceBeforeStartRecord = __decorate([CheckEventIdUnique("1708")], PreDownloadDownloadNoSpaceBeforeStartRecord); exports.PreDownloadDownloadNoSpaceBeforeStartRecord = PreDownloadDownloadNoSpaceBeforeStartRecord, class CiacconaEnterMainViewLogEvent extends PlayerCommonLogData
{
    constructor(t)
    {
        super();
        this.event_id = "156003";
        this.i_trigger_type = 0;
        this.i_trigger_type = t
    }
});
DownloadVideoResLogData = (CiacconaEnterMainViewLogEvent = __decorate([CheckEventIdUnique("156003")], CiacconaEnterMainViewLogEvent); exports.CiacconaEnterMainViewLogEvent = CiacconaEnterMainViewLogEvent, class DownloadVideoResLogData extends CommonLogData
{
    constructor()
    {
        super();
        this.event_id = "1701";
        this.i_task_id = 0;
        this.b_if_storage_alert = !1;
        this.i_peak_speed = 0;
        this.i_download_time = 0;
        this.i_download_status = 0;
        this.i_role_id = 0;
        this.i_resource_type = 0;
        this.i_resource_size = 0
    }
});
DownloadVideoResNotEnoughSpaceLogData = (DownloadVideoResLogData = __decorate([CheckEventIdUnique("1701")], DownloadVideoResLogData); exports.DownloadVideoResLogData = DownloadVideoResLogData, class DownloadVideoResNotEnoughSpaceLogData extends CommonLogData
{
    constructor()
    {
        super();
        this.event_id = "1702";
        this.i_popup_type = 0;
        this.b_if_storage_alert = !1;
        this.i_required_space = 0;
        this.i_remaining_space = 0
    }
});
SubPackageKeySubPackageLogEvent = (DownloadVideoResNotEnoughSpaceLogData = __decorate([CheckEventIdUnique("1702")], DownloadVideoResNotEnoughSpaceLogData); exports.DownloadVideoResNotEnoughSpaceLogData = DownloadVideoResNotEnoughSpaceLogData, class SubPackageKeySubPackageLogEvent extends CommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1705";
        this.i_download_time = 0;
        this.i_download_status = 0;
        this.o_phantoms = []
    }
});
SubPackageDownLoadLogEvent = (SubPackageKeySubPackageLogEvent = __decorate([CheckEventIdUnique("1705")], SubPackageKeySubPackageLogEvent); exports.SubPackageKeySubPackageLogEvent = SubPackageKeySubPackageLogEvent, class SubPackageDownLoadLogEvent extends CommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1706";
        this.s_suit_name = "";
        this.b_if_storage_alert = !1;
        this.i_peak_speed = 0;
        this.i_download_time = 0;
        this.i_download_status = 0;
        this.i_resource_type = 0;
        this.i_resource_size = 0;
        this.i_state = 0;
        this.i_role_id = 0
    }
});
SubPackageOutOfSpaceLogEvent = (SubPackageDownLoadLogEvent = __decorate([CheckEventIdUnique("1706")], SubPackageDownLoadLogEvent); exports.SubPackageDownLoadLogEvent = SubPackageDownLoadLogEvent, class SubPackageOutOfSpaceLogEvent extends CommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1707";
        this.s_suit_name = "";
        this.i_resource_type = 0;
        this.b_if_storage_alert = !1;
        this.i_required_space = 0;
        this.i_remaining_space = 0;
        this.i_role_id = 0
    }
});
SubPackageClearSpaceLogEvent = (SubPackageOutOfSpaceLogEvent = __decorate([CheckEventIdUnique("1707")], SubPackageOutOfSpaceLogEvent); exports.SubPackageOutOfSpaceLogEvent = SubPackageOutOfSpaceLogEvent, class SubPackageClearSpaceLogEvent extends CommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1710";
        this.i_task_id = 0;
        this.b_if_storage_alert = !1;
        this.i_required_space = 0
    }
});
SubPackageClearSpaceFinishLogEvent = (SubPackageClearSpaceLogEvent = __decorate([CheckEventIdUnique("1710")], SubPackageClearSpaceLogEvent); exports.SubPackageClearSpaceLogEvent = SubPackageClearSpaceLogEvent, class SubPackageClearSpaceFinishLogEvent extends CommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1711";
        this.i_task_id = 0;
        this.i_required_space = 0;
        this.i_remaining_space = 0;
        this.b_if_storage_alert = !1
    }
});
SubPackageClearSpaceFinishLogEvent = __decorate([CheckEventIdUnique("1711")], SubPackageClearSpaceFinishLogEvent);
exports.SubPackageClearSpaceFinishLogEvent = SubPackageClearSpaceFinishLogEvent;
class InitialMobileResCleanUpViewLogEvent extends CommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1712";
        this.i_remaining_space = 0;
        this.i_type = 0;
        this.s_trace_id = "";
        this.unique_id = "";
        this.player_id = ""
    }
}
exports.InitialMobileResCleanUpViewLogEvent = InitialMobileResCleanUpViewLogEvent;
let MobileResCleanUpLogEventContentData = class MobileResCleanUpLogEventContentData
{
    constructor()
    {
        this.Id = 0;
        this.Type = 0
    }
};
MobileResCleanUpLogEventContentData = __decorate([CheckEventIdUnique("1712")], MobileResCleanUpLogEventContentData);
exports.MobileResCleanUpLogEventContentData = MobileResCleanUpLogEventContentData;
class MobileResCleanUpLogEvent extends CommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1713";
        this.i_required_space = 0;
        this.o_content = [];
        this.i_type = 0;
        this.s_trace_id = "";
        this.unique_id = "";
        this.player_id = ""
    }
}
exports.MobileResCleanUpLogEvent = MobileResCleanUpLogEvent;
let MobileResCleanUpFinishLogEvent = class MobileResCleanUpFinishLogEvent extends CommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1714";
        this.s_trace_id = "";
        this.unique_id = "";
        this.player_id = ""
    }
};
RecallDownLoadDialogLogEvent = (MobileResCleanUpFinishLogEvent = __decorate([CheckEventIdUnique("1713")], MobileResCleanUpFinishLogEvent); exports.MobileResCleanUpFinishLogEvent = MobileResCleanUpFinishLogEvent, class RecallDownLoadDialogLogEvent extends CommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1716";
        this.i_recall_id = 0;
        this.b_if_storage_alert = !1;
        this.i_required_space = 0;
        this.i_remaining_space = 0;
        this.s_trace_id = ""
    }
});
GameInformationClickLogEvent = (RecallDownLoadDialogLogEvent = __decorate([CheckEventIdUnique("1714"), CheckEventIdUnique("1716")], RecallDownLoadDialogLogEvent); exports.RecallDownLoadDialogLogEvent = RecallDownLoadDialogLogEvent, class GameInformationClickLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "69001"
    }
});
NoticeClickLogEvent = (GameInformationClickLogEvent = __decorate([CheckEventIdUnique("69001")], GameInformationClickLogEvent); exports.GameInformationClickLogEvent = GameInformationClickLogEvent, class NoticeClickLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "69002"
    }
});
GachaRecordClickLogEvent = (NoticeClickLogEvent = __decorate([CheckEventIdUnique("69002")], NoticeClickLogEvent); exports.NoticeClickLogEvent = NoticeClickLogEvent, class GachaRecordClickLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "69003"
    }
});
PhantomArenaDeckUpdateEvent = (GachaRecordClickLogEvent = __decorate([CheckEventIdUnique("69003")], GachaRecordClickLogEvent); exports.GachaRecordClickLogEvent = GachaRecordClickLogEvent, class PhantomArenaDeckUpdateEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1703";
        this.i_activity_id = 0;
        this.i_deck_order = 0;
        this.s_deck_name = "";
        this.i_operation = 0;
        this.o_deck_info = [];
        this.o_build_click = "";
        this.i_build_id = 0;
        this.i_deck_status = 0;
        this.i_special_effect = 0
    }
});
EnterViewWithTermsEvent = (PhantomArenaDeckUpdateEvent = __decorate([CheckEventIdUnique("1703")], PhantomArenaDeckUpdateEvent); exports.PhantomArenaDeckUpdateEvent = PhantomArenaDeckUpdateEvent, class EnterViewWithTermsEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1067";
        this.i_scene = 0
    }
});
ClickTermExplanationEvent = (EnterViewWithTermsEvent = __decorate([CheckEventIdUnique("1067")], EnterViewWithTermsEvent); exports.EnterViewWithTermsEvent = EnterViewWithTermsEvent, class ClickTermExplanationEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1068";
        this.i_scene = 0
    }
});
NewTowerEnterMedalEvent = (ClickTermExplanationEvent = __decorate([CheckEventIdUnique("1068")], ClickTermExplanationEvent); exports.ClickTermExplanationEvent = ClickTermExplanationEvent, class NewTowerEnterMedalEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1069";
        this.i_activity_id = 0;
        this.i_season_id = 0
    }
});
NewTowerClickMedalEvent = (NewTowerEnterMedalEvent = __decorate([CheckEventIdUnique("1069")], NewTowerEnterMedalEvent); exports.NewTowerEnterMedalEvent = NewTowerEnterMedalEvent, class NewTowerClickMedalEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1070";
        this.i_activity_id = 0;
        this.i_season_id = 0;
        this.i_item_id = 0
    }
});
NewTowerClickMedalSkipEvent = (NewTowerClickMedalEvent = __decorate([CheckEventIdUnique("1070")], NewTowerClickMedalEvent); exports.NewTowerClickMedalEvent = NewTowerClickMedalEvent, class NewTowerClickMedalSkipEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1071";
        this.i_activity_id = 0;
        this.i_season_id = 0;
        this.i_item_id = 0
    }
});
NewTowerMedalShareEvent = (NewTowerClickMedalSkipEvent = __decorate([CheckEventIdUnique("1071")], NewTowerClickMedalSkipEvent); exports.NewTowerClickMedalSkipEvent = NewTowerClickMedalSkipEvent, class NewTowerMedalShareEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1072";
        this.i_season_id = 0;
        this.s_item_id = ""
    }
});
NewTowerRewardPreviewEvent = (NewTowerMedalShareEvent = __decorate([CheckEventIdUnique("1072")], NewTowerMedalShareEvent); exports.NewTowerMedalShareEvent = NewTowerMedalShareEvent, class NewTowerRewardPreviewEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1073";
        this.i_goods_id = 0;
        this.i_item_id = 0;
        this.i_skin_id = 0
    }
});
LifePointDrawLogEvent = (NewTowerRewardPreviewEvent = __decorate([CheckEventIdUnique("1073")], NewTowerRewardPreviewEvent); exports.NewTowerRewardPreviewEvent = NewTowerRewardPreviewEvent, class LifePointDrawLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1704";
        this.i_config_id = 0;
        this.i_group_entity_id = 0;
        this.s_type_name = "";
        this.i_result = 0;
        this.i_try_count = 0
    }
});
TetrisStartLogEvent = (LifePointDrawLogEvent = __decorate([CheckEventIdUnique("1704")], LifePointDrawLogEvent); exports.LifePointDrawLogEvent = LifePointDrawLogEvent, class TetrisStartLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1913";
        this.i_activity_id = 0;
        this.i_inst_id = 0;
        this.i_type = 0;
        this.i_first_pass = 0;
        this.s_trace_id = ""
    }
});
TetrisResultLogEvent = (TetrisStartLogEvent = __decorate([CheckEventIdUnique("1913")], TetrisStartLogEvent); exports.TetrisStartLogEvent = TetrisStartLogEvent, class TetrisResultLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1914";
        this.i_activity_id = 0;
        this.i_inst_id = 0;
        this.i_type = 0;
        this.i_first_pass = 0;
        this.s_trace_id = "";
        this.i_if_back = 0;
        this.i_inst_diff = 0;
        this.i_result = 0;
        this.i_display_mode = 0;
        this.i_get_score = 0;
        this.i_combo_max = 0;
        this.o_reward_items_new = "";
        this.i_round = 0;
        this.i_count = 0;
        this.i_cost_time = 0;
        this.i_first_tab = "";
        this.i_second_tab = "";
        this.o_line_end1 = "";
        this.o_line_end2 = "";
        this.o_line_end3 = "";
        this.o_line_end4 = "";
        this.o_line_end5 = "";
        this.o_line_end6 = ""
    }
});
TetrisRoundLogEvent = (TetrisResultLogEvent = __decorate([CheckEventIdUnique("1914")], TetrisResultLogEvent); exports.TetrisResultLogEvent = TetrisResultLogEvent, class TetrisRoundLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1915";
        this.i_activity_id = 0;
        this.i_inst_id = 0;
        this.i_type = 0;
        this.i_first_pass = 0;
        this.s_trace_id = "";
        this.i_if_back = 0;
        this.i_inst_diff = 0;
        this.i_round = 0;
        this.i_result = 0;
        this.i_display_mode = 0;
        this.i_get_score = 0;
        this.if_con_combo = 0;
        this.i_combo_max = 0;
        this.o_reward_items_new = "";
        this.i_first_tab = "";
        this.i_count = 0;
        this.i_cost_time = 0;
        this.o_line_start1 = "";
        this.o_line_start2 = "";
        this.o_line_start3 = "";
        this.o_line_start4 = "";
        this.o_line_start5 = "";
        this.o_line_start6 = "";
        this.o_line_start7 = "";
        this.o_line_start8 = "";
        this.o_line_end1 = "";
        this.o_line_end2 = "";
        this.o_line_end3 = "";
        this.o_line_end4 = "";
        this.o_line_end5 = "";
        this.o_line_end6 = "";
        this.o_line_end7 = "";
        this.o_line_end8 = ""
    }
});
KingShipLogEvent = (TetrisRoundLogEvent = __decorate([CheckEventIdUnique("1915")], TetrisRoundLogEvent); exports.TetrisRoundLogEvent = TetrisRoundLogEvent, class KingShipLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1801";
        this.i_step_id = 0
    }
});
ShipTowerSwitch = (KingShipLogEvent = __decorate([CheckEventIdUnique("1801")], KingShipLogEvent); exports.KingShipLogEvent = KingShipLogEvent, class ShipTowerSwitch extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1802";
        this.i_inst_id = 0
    }
});
HoldHandEnterLogEvent = (ShipTowerSwitch = __decorate([CheckEventIdUnique("1802")], ShipTowerSwitch); exports.ShipTowerSwitch = ShipTowerSwitch, class HoldHandEnterLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "160301";
        this.reason = ""
    }
});
HoldHandExitLogEvent = (HoldHandEnterLogEvent = __decorate([CheckEventIdUnique("160301")], HoldHandEnterLogEvent); exports.HoldHandEnterLogEvent = HoldHandEnterLogEvent, class HoldHandExitLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "160302";
        this.reason = ""
    }
});
HoldHandSitDownLogEvent = (HoldHandExitLogEvent = __decorate([CheckEventIdUnique("160302")], HoldHandExitLogEvent); exports.HoldHandExitLogEvent = HoldHandExitLogEvent, class HoldHandSitDownLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "160303"
    }
});
MotorSkillLogEvent = (HoldHandSitDownLogEvent = __decorate([CheckEventIdUnique("160303")], HoldHandSitDownLogEvent); exports.HoldHandSitDownLogEvent = HoldHandSitDownLogEvent, class MotorSkillLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "2000";
        this.i_skill_id = ""
    }
});
MotorFirstSightLogEvent = (MotorSkillLogEvent = __decorate([CheckEventIdUnique("2000")], MotorSkillLogEvent); exports.MotorSkillLogEvent = MotorSkillLogEvent, class MotorFirstSightLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "2001";
        this.i_view_switching = 0
    }
});
MotorDriftLogEvent = (MotorFirstSightLogEvent = __decorate([CheckEventIdUnique("2001")], MotorFirstSightLogEvent); exports.MotorFirstSightLogEvent = MotorFirstSightLogEvent, class MotorDriftLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "2002";
        this.i_drift_distance = 0;
        this.i_drift_time = 0
    }
});
MotorSummonGetOnLogEvent = (MotorDriftLogEvent = __decorate([CheckEventIdUnique("2002")], MotorDriftLogEvent); exports.MotorDriftLogEvent = MotorDriftLogEvent, class MotorSummonGetOnLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "2003";
        this.pos_x = 0;
        this.pos_y = 0;
        this.pos_z = 0;
        this.operation_type = 0
    }
});
NewPlayerAdventureJumpLogEvent = (MotorSummonGetOnLogEvent = __decorate([CheckEventIdUnique("2003")], MotorSummonGetOnLogEvent); exports.MotorSummonGetOnLogEvent = MotorSummonGetOnLogEvent, class NewPlayerAdventureJumpLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "2004";
        this.i_roleid_id = 0;
        this.i_inst_type = 0;
        this.i_inst_id = 0;
        this.i_time_left = 0
    }
});
NewPlayerSupportEntranceClickLogEvent = (NewPlayerAdventureJumpLogEvent = __decorate([CheckEventIdUnique("2004")], NewPlayerAdventureJumpLogEvent); exports.NewPlayerAdventureJumpLogEvent = NewPlayerAdventureJumpLogEvent, class NewPlayerSupportEntranceClickLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "2005";
        this.i_entrance_id = 0
    }
});
ActivityRecommendGotoLogEvent = (NewPlayerSupportEntranceClickLogEvent = __decorate([CheckEventIdUnique("2005")], NewPlayerSupportEntranceClickLogEvent); exports.NewPlayerSupportEntranceClickLogEvent = NewPlayerSupportEntranceClickLogEvent, class ActivityRecommendGotoLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "2006";
        this.i_task_type = 0;
        this.i_goto_id = 0
    }
});
AutoShowParallelDownloadConfirmBox = (ActivityRecommendGotoLogEvent = __decorate([CheckEventIdUnique("2006")], ActivityRecommendGotoLogEvent); exports.ActivityRecommendGotoLogEvent = ActivityRecommendGotoLogEvent, class AutoShowParallelDownloadConfirmBox extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1851"
    }
});
ParallelDownloadConfirmBoxOperation = (AutoShowParallelDownloadConfirmBox = __decorate([CheckEventIdUnique("1851")], AutoShowParallelDownloadConfirmBox); exports.AutoShowParallelDownloadConfirmBox = AutoShowParallelDownloadConfirmBox, class ParallelDownloadConfirmBoxOperation extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1852";
        this.i_type = 0
    }
});
UiInteractSpaceKeyLogEvent = (ParallelDownloadConfirmBoxOperation = __decorate([CheckEventIdUnique("1852")], ParallelDownloadConfirmBoxOperation); exports.ParallelDownloadConfirmBoxOperation = ParallelDownloadConfirmBoxOperation, class UiInteractSpaceKeyLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1806";
        this.i_type = 0;
        this.i_status = 0
    }
});
UiInteractRouletteLogEvent = (UiInteractSpaceKeyLogEvent = __decorate([CheckEventIdUnique("1806")], UiInteractSpaceKeyLogEvent); exports.UiInteractSpaceKeyLogEvent = UiInteractSpaceKeyLogEvent, class UiInteractRouletteLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1808";
        this.i_old_count = 0;
        this.i_new_count = 0;
        this.i_inst_id = 0;
        this.i_cost_time = 0;
        this.i_skill_id = 0
    }
});
UiInteractChatLogEvent = (UiInteractRouletteLogEvent = __decorate([CheckEventIdUnique("1808")], UiInteractRouletteLogEvent); exports.UiInteractRouletteLogEvent = UiInteractRouletteLogEvent, class UiInteractChatLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1809";
        this.i_old_count = 0;
        this.i_new_count = 0;
        this.i_inst_id = 0;
        this.i_cost_time = 0;
        this.i_skill_id = 0
    }
});
RoleDevLogEvent = (UiInteractChatLogEvent = __decorate([CheckEventIdUnique("1809")], UiInteractChatLogEvent); exports.UiInteractChatLogEvent = UiInteractChatLogEvent, class RoleDevLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1807";
        this.i_role_id = 0;
        this.i_role_type = 0;
        this.i_main_page = 0;
        this.i_sub_page = 0;
        this.i_type = 0
    }
});
RoleDevelopSkillRecommendClickLogEvent = (RoleDevLogEvent = __decorate([CheckEventIdUnique("1807")], RoleDevLogEvent); exports.RoleDevLogEvent = RoleDevLogEvent, class RoleDevelopSkillRecommendClickLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1919";
        this.i_role_id = 0;
        this.i_operation = 0
    }
});
RoleSkillTreeLogEvent = (RoleDevelopSkillRecommendClickLogEvent = __decorate([CheckEventIdUnique("1919")], RoleDevelopSkillRecommendClickLogEvent); exports.RoleDevelopSkillRecommendClickLogEvent = RoleDevelopSkillRecommendClickLogEvent, class RoleSkillTreeLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1900"
    }
});
RoleSkillInputLogEvent = (RoleSkillTreeLogEvent = __decorate([CheckEventIdUnique("1900")], RoleSkillTreeLogEvent); exports.RoleSkillTreeLogEvent = RoleSkillTreeLogEvent, class RoleSkillInputLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1901"
    }
});
FightPhotoTakePhotoLogEvent = (RoleSkillInputLogEvent = __decorate([CheckEventIdUnique("1901")], RoleSkillInputLogEvent); exports.RoleSkillInputLogEvent = RoleSkillInputLogEvent, class FightPhotoTakePhotoLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1803";
        this.inst_id = 0;
        this.inst_diff = 0;
        this.trace_id = "";
        this.filter_id = 0;
        this.photo_num = 0;
        this.photo_status = 0
    }
});
FightPhotoTimeDilationLogEvent = (FightPhotoTakePhotoLogEvent = __decorate([CheckEventIdUnique("1803")], FightPhotoTakePhotoLogEvent); exports.FightPhotoTakePhotoLogEvent = FightPhotoTakePhotoLogEvent, class FightPhotoTimeDilationLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1804";
        this.inst_id = 0;
        this.inst_diff = 0;
        this.trace_id = ""
    }
});
QuestViewEnterLogEvent = (FightPhotoTimeDilationLogEvent = __decorate([CheckEventIdUnique("1804")], FightPhotoTimeDilationLogEvent); exports.FightPhotoTimeDilationLogEvent = FightPhotoTimeDilationLogEvent, class QuestViewEnterLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1910"
    }
});
QuestTreeEnterLogEvent = (QuestViewEnterLogEvent = __decorate([CheckEventIdUnique("1910")], QuestViewEnterLogEvent); exports.QuestViewEnterLogEvent = QuestViewEnterLogEvent, class QuestTreeEnterLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1911"
    }
});
QuestTreeClickLogEvent = (QuestTreeEnterLogEvent = __decorate([CheckEventIdUnique("1911")], QuestTreeEnterLogEvent); exports.QuestTreeEnterLogEvent = QuestTreeEnterLogEvent, class QuestTreeClickLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1912";
        this.i_chapter_id = 0;
        this.i_quest_id = 0;
        this.i_quest_status = 0;
        this.i_quest_type = 0
    }
});
QuestTreeJumpLogEvent = (QuestTreeClickLogEvent = __decorate([CheckEventIdUnique("1912")], QuestTreeClickLogEvent); exports.QuestTreeClickLogEvent = QuestTreeClickLogEvent, class QuestTreeJumpLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1918";
        this.i_chapter_id = 0;
        this.i_quest_id = 0;
        this.i_quest_status = 0;
        this.i_quest_type = 0;
        this.i_motion = 0
    }
});
QuestTreeClickAcceptableLogEvent = (QuestTreeJumpLogEvent = __decorate([CheckEventIdUnique("1918")], QuestTreeJumpLogEvent); exports.QuestTreeJumpLogEvent = QuestTreeJumpLogEvent, class QuestTreeClickAcceptableLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1917";
        this.i_chapter_id = 0
    }
});
CustomServiceLogEvent = (QuestTreeClickAcceptableLogEvent = __decorate([CheckEventIdUnique("1917")], QuestTreeClickAcceptableLogEvent); exports.QuestTreeClickAcceptableLogEvent = QuestTreeClickAcceptableLogEvent, class CustomServiceLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1810";
        this.s_trace_id = "";
        this.log_status = 0
    }
});
ActivityPreWarmOpenLogEvent = (CustomServiceLogEvent = __decorate([CheckEventIdUnique("1810")], CustomServiceLogEvent); exports.CustomServiceLogEvent = CustomServiceLogEvent, class ActivityPreWarmOpenLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1811";
        this.i_activity_id = 0;
        this.i_chapter_id = 0
    }
});
ActivityPreWarmStayLogEvent = (ActivityPreWarmOpenLogEvent = __decorate([CheckEventIdUnique("1811")], ActivityPreWarmOpenLogEvent); exports.ActivityPreWarmOpenLogEvent = ActivityPreWarmOpenLogEvent, class ActivityPreWarmStayLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1812";
        this.i_activity_id = 0;
        this.i_chapter_id = 0;
        this.i_cost_time = 0
    }
});
NextVersionContentLogEvent = (ActivityPreWarmStayLogEvent = __decorate([CheckEventIdUnique("1812")], ActivityPreWarmStayLogEvent); exports.ActivityPreWarmStayLogEvent = ActivityPreWarmStayLogEvent, class NextVersionContentLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1813";
        this.i_activity_id = 0;
        this.i_second_tab = 0;
        this.i_third_tab = 0
    }
});
ArtemisLevelUnlockLogEvent = (NextVersionContentLogEvent = __decorate([CheckEventIdUnique("1813")], NextVersionContentLogEvent); exports.NextVersionContentLogEvent = NextVersionContentLogEvent, class ArtemisLevelUnlockLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1814";
        this.i_id = 0
    }
});
OnOpenPhoneViewLogEvent = (ArtemisLevelUnlockLogEvent = __decorate([CheckEventIdUnique("1814")], ArtemisLevelUnlockLogEvent); exports.ArtemisLevelUnlockLogEvent = ArtemisLevelUnlockLogEvent, class OnOpenPhoneViewLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1815";
        this.i_open_way = 0;
        this.i_reason = 0
    }
});
OnSelectShortMessageLogEvent = (OnOpenPhoneViewLogEvent = __decorate([CheckEventIdUnique("1815")], OnOpenPhoneViewLogEvent); exports.OnOpenPhoneViewLogEvent = OnOpenPhoneViewLogEvent, class OnSelectShortMessageLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1816";
        this.i_id = 0;
        this.i_type = 0;
        this.i_reason = 0;
        this.l_received_time = 0;
        this.i_role_id = 0
    }
});
OnJumpInShortMessageLogEvent = (OnSelectShortMessageLogEvent = __decorate([CheckEventIdUnique("1816")], OnSelectShortMessageLogEvent); exports.OnSelectShortMessageLogEvent = OnSelectShortMessageLogEvent, class OnJumpInShortMessageLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1817";
        this.i_id = 0;
        this.i_type = 0;
        this.i_role_id = 0;
        this.l_received_time = 0;
        this.i_trigger_type = 0;
        this.i_config_id = 0
    }
});
OnClickActivityCategorytab = (OnJumpInShortMessageLogEvent = __decorate([CheckEventIdUnique("1817")], OnJumpInShortMessageLogEvent); exports.OnJumpInShortMessageLogEvent = OnJumpInShortMessageLogEvent, class OnClickActivityCategorytab extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1818";
        this.i_type = 0;
        this.o_content = []
    }
});
PhonographPlayLogEvent = (OnClickActivityCategorytab = __decorate([CheckEventIdUnique("1818")], OnClickActivityCategorytab); exports.OnClickActivityCategorytab = OnClickActivityCategorytab, class PhonographPlayLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "101701";
        this.i_item_id = 0;
        this.i_album_id = 0
    }
});
MotorcycleMusicPlayLogEvent = (PhonographPlayLogEvent = __decorate([CheckEventIdUnique("101701")], PhonographPlayLogEvent); exports.PhonographPlayLogEvent = PhonographPlayLogEvent, class MotorcycleMusicPlayLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "101702";
        this.i_item_id = 0;
        this.i_album_id = 0
    }
});
ExploreEntityLogEvent = (MotorcycleMusicPlayLogEvent = __decorate([CheckEventIdUnique("101702")], MotorcycleMusicPlayLogEvent); exports.MotorcycleMusicPlayLogEvent = MotorcycleMusicPlayLogEvent, class ExploreEntityLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1172";
        this.i_config_id = 0;
        this.i_type = 0;
        this.interaction = 0;
        this.i_status = 0;
        this.i_result = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0;
        this.i_area_id = 0;
        this.i_father_area_id = 0
    }
});
FindSunSpiritStartLogEvent = (ExploreEntityLogEvent = __decorate([CheckEventIdUnique("1172")], ExploreEntityLogEvent); exports.ExploreEntityLogEvent = ExploreEntityLogEvent, class FindSunSpiritStartLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1819";
        this.i_config_id = 0;
        this.i_id = 0;
        this.s_type_name = "";
        this.i_paint_count = 0
    }
});
FindSunSpiritFinishLogEvent = (FindSunSpiritStartLogEvent = __decorate([CheckEventIdUnique("1819")], FindSunSpiritStartLogEvent); exports.FindSunSpiritStartLogEvent = FindSunSpiritStartLogEvent, class FindSunSpiritFinishLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1820";
        this.i_config_id = 0;
        this.i_id = 0;
        this.s_type_name = "";
        this.i_paint_count = 0;
        this.i_count = 0
    }
});
OnClickAddCurrencyLogEvent = (FindSunSpiritFinishLogEvent = __decorate([CheckEventIdUnique("1820")], FindSunSpiritFinishLogEvent); exports.FindSunSpiritFinishLogEvent = FindSunSpiritFinishLogEvent, class OnClickAddCurrencyLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1821";
        this.i_id = 0
    }
});
OnClickGachaScrollLogEvent = (OnClickAddCurrencyLogEvent = __decorate([CheckEventIdUnique("1821")], OnClickAddCurrencyLogEvent); exports.OnClickAddCurrencyLogEvent = OnClickAddCurrencyLogEvent, class OnClickGachaScrollLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1822";
        this.i_gacha_id = 0
    }
});
OnClickGachaOperationLogEvent = (OnClickGachaScrollLogEvent = __decorate([CheckEventIdUnique("1822")], OnClickGachaScrollLogEvent); exports.OnClickGachaScrollLogEvent = OnClickGachaScrollLogEvent, class OnClickGachaOperationLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1823";
        this.i_gacha_id = 0;
        this.i_operation_type = 0
    }
});
OnClickGachaTryRoleLogEvent = (OnClickGachaOperationLogEvent = __decorate([CheckEventIdUnique("1823")], OnClickGachaOperationLogEvent); exports.OnClickGachaOperationLogEvent = OnClickGachaOperationLogEvent, class OnClickGachaTryRoleLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1824";
        this.i_gacha_id = 0;
        this.i_role_id = 0
    }
});
OnClickFunctionViewButtonLogEvent = (OnClickGachaTryRoleLogEvent = __decorate([CheckEventIdUnique("1824")], OnClickGachaTryRoleLogEvent); exports.OnClickGachaTryRoleLogEvent = OnClickGachaTryRoleLogEvent, class OnClickFunctionViewButtonLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1825";
        this.i_id = 0
    }
});
OnClickFunctionItemLogEvent = (OnClickFunctionViewButtonLogEvent = __decorate([CheckEventIdUnique("1825")], OnClickFunctionViewButtonLogEvent); exports.OnClickFunctionViewButtonLogEvent = OnClickFunctionViewButtonLogEvent, class OnClickFunctionItemLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1854";
        this.i_id = 0;
        this.i_type = 0
    }
});
OnClickShortMessageLogEvent = (OnClickFunctionItemLogEvent = __decorate([CheckEventIdUnique("1854")], OnClickFunctionItemLogEvent); exports.OnClickFunctionItemLogEvent = OnClickFunctionItemLogEvent, class OnClickShortMessageLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1860";
        this.i_id = 0;
        this.i_type = 0;
        this.i_role_id = 0;
        this.l_received_time = 0;
        this.i_config_id = 0
    }
});
OnConfirmGachaSelectionLogEvent = (OnClickShortMessageLogEvent = __decorate([CheckEventIdUnique("1860")], OnClickShortMessageLogEvent); exports.OnClickShortMessageLogEvent = OnClickShortMessageLogEvent, class OnConfirmGachaSelectionLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1855";
        this.i_type = 0;
        this.i_roleid_id = 0;
        this.i_time_left = 0
    }
});
OnClickPayShopTabLogEvent = (OnConfirmGachaSelectionLogEvent = __decorate([CheckEventIdUnique("1855")], OnConfirmGachaSelectionLogEvent); exports.OnConfirmGachaSelectionLogEvent = OnConfirmGachaSelectionLogEvent, class OnClickPayShopTabLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1826";
        this.i_shop_id = 0;
        this.i_tab_id = 0
    }
});
OnClickRecommendSkinButtonLogEvent = (OnClickPayShopTabLogEvent = __decorate([CheckEventIdUnique("1826")], OnClickPayShopTabLogEvent); exports.OnClickPayShopTabLogEvent = OnClickPayShopTabLogEvent, class OnClickRecommendSkinButtonLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1827";
        this.i_operation_type = 0;
        this.i_item_id = 0
    }
});
OnOpenGiftPackageDetailsViewLogEvent = (OnClickRecommendSkinButtonLogEvent = __decorate([CheckEventIdUnique("1827")], OnClickRecommendSkinButtonLogEvent); exports.OnClickRecommendSkinButtonLogEvent = OnClickRecommendSkinButtonLogEvent, class OnOpenGiftPackageDetailsViewLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1828";
        this.i_id = 0;
        this.i_shop_id = 0;
        this.i_tab_id = 0;
        this.i_buy_through_third_party = 0
    }
});
OnClickPayShopItemLogEvent = (OnOpenGiftPackageDetailsViewLogEvent = __decorate([CheckEventIdUnique("1828")], OnOpenGiftPackageDetailsViewLogEvent); exports.OnOpenGiftPackageDetailsViewLogEvent = OnOpenGiftPackageDetailsViewLogEvent, class OnClickPayShopItemLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1829";
        this.i_id = 0;
        this.i_shop_id = 0;
        this.i_tab_id = 0
    }
});
OnClickRechargeItemLogEvent = (OnClickPayShopItemLogEvent = __decorate([CheckEventIdUnique("1829")], OnClickPayShopItemLogEvent); exports.OnClickPayShopItemLogEvent = OnClickPayShopItemLogEvent, class OnClickRechargeItemLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1830";
        this.i_id = 0;
        this.i_shop_id = 0
    }
});
OnClickBattlePassTabViewLogEvent = (OnClickRechargeItemLogEvent = __decorate([CheckEventIdUnique("1830")], OnClickRechargeItemLogEvent); exports.OnClickRechargeItemLogEvent = OnClickRechargeItemLogEvent, class OnClickBattlePassTabViewLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1831";
        this.i_tabIndex = 0
    }
});
OnBattlePassOperationLogEvent = (OnClickBattlePassTabViewLogEvent = __decorate([CheckEventIdUnique("1831")], OnClickBattlePassTabViewLogEvent); exports.OnClickBattlePassTabViewLogEvent = OnClickBattlePassTabViewLogEvent, class OnBattlePassOperationLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1832";
        this.i_operation_type = 0
    }
});
DrinksGameplayInviteLogEvent = (OnBattlePassOperationLogEvent = __decorate([CheckEventIdUnique("1832")], OnBattlePassOperationLogEvent); exports.OnBattlePassOperationLogEvent = OnBattlePassOperationLogEvent, class DrinksGameplayInviteLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1833";
        this.i_activity_id = 0;
        this.i_role_id = 0;
        this.i_inst_id = 0;
        this.i_first_pass = 0;
        this.s_trace_id = ""
    }
});
DrinksGameplayResultLogEvent = (DrinksGameplayInviteLogEvent = __decorate([CheckEventIdUnique("1833")], DrinksGameplayInviteLogEvent); exports.DrinksGameplayInviteLogEvent = DrinksGameplayInviteLogEvent, class DrinksGameplayResultLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1834";
        this.i_activity_id = 0;
        this.i_role_id = 0;
        this.i_inst_id = 0;
        this.i_first_pass = 0;
        this.i_result = 0;
        this.i_first_tab = 0;
        this.i_first_count = 0;
        this.i_second_tab = 0;
        this.i_second_count = 0;
        this.i_third_tab = -1;
        this.i_fourth_tab = -1;
        this.i_fifth_tab = -1;
        this.i_cost_time = 0;
        this.i_require_id = 0;
        this.o_score_buff = [];
        this.s_trace_id = ""
    }
});
FurnitureDesignLogEvent = (DrinksGameplayResultLogEvent = __decorate([CheckEventIdUnique("1834")], DrinksGameplayResultLogEvent); exports.DrinksGameplayResultLogEvent = DrinksGameplayResultLogEvent, class FurnitureDesignLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1835";
        this.i_area_id = 0;
        this.i_slot_id = 0;
        this.i_sub_slot_index = 0;
        this.i_new_furniture_id = 0;
        this.i_old_furniture_id = 0;
        this.i_type = 0;
        this.i_if_finish = 0;
        this.s_trace_id = ""
    }
});
FurnitureDesignLogEvent = __decorate([CheckEventIdUnique("1835")], FurnitureDesignLogEvent);
exports.FurnitureDesignLogEvent = FurnitureDesignLogEvent;
class FurniturePlaceLogData
{
    constructor()
    {
        this.i_slot_id = 0;
        this.i_sub_slot_index = 0;
        this.i_furniture_id = 0
    }
}
exports.FurniturePlaceLogData = FurniturePlaceLogData;
class FurniturePlaceDiffLogData
{
    constructor()
    {
        this.i_slot_id = 0;
        this.i_sub_slot_index = 0;
        this.i_new_furniture_id = 0;
        this.i_old_furniture_id = 0
    }
}
exports.FurniturePlaceDiffLogData = FurniturePlaceDiffLogData;
class PhantomDiscardPlanPlanLogData
{
    constructor()
    {
        this.i_cost = 0;
        this.s_setting = [];
        this.i_type = 0
    }
}
exports.PhantomDiscardPlanPlanLogData = PhantomDiscardPlanPlanLogData;
let FurnitureSaveLogEvent = class FurnitureSaveLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1836";
        this.i_area_id = 0;
        this.o_old_place = void 0;
        this.o_new_place = void 0;
        this.o_diff = void 0;
        this.i_old_atmosphere = 0;
        this.i_new_atmosphere = 0;
        this.i_is_save = 0;
        this.s_trace_id = ""
    }
};
GuessJokerExitSaveReport = (FurnitureSaveLogEvent = __decorate([CheckEventIdUnique("1836")], FurnitureSaveLogEvent); exports.FurnitureSaveLogEvent = FurnitureSaveLogEvent, class GuessJokerExitSaveReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1837";
        this.i_level_id = 0;
        this.s_trace_id = "";
        this.i_turn_id = 0;
        this.i_role_hp = 0;
        this.i_enemy_hp = 0
    }
});
PeriodicActivityRedAppearReport = (GuessJokerExitSaveReport = __decorate([CheckEventIdUnique("1837")], GuessJokerExitSaveReport); exports.GuessJokerExitSaveReport = GuessJokerExitSaveReport, class PeriodicActivityRedAppearReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1838";
        this.i_activity_id = 0;
        this.i_round = 0
    }
});
PeriodicActivityRedClearReport = (PeriodicActivityRedAppearReport = __decorate([CheckEventIdUnique("1838")], PeriodicActivityRedAppearReport); exports.PeriodicActivityRedAppearReport = PeriodicActivityRedAppearReport, class PeriodicActivityRedClearReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1839";
        this.i_activity_id = 0;
        this.i_round = 0;
        this.i_result = 0;
        this.i_way = 0
    }
});
PeriodicActivityRewardAppearReport = (PeriodicActivityRedClearReport = __decorate([CheckEventIdUnique("1839")], PeriodicActivityRedClearReport); exports.PeriodicActivityRedClearReport = PeriodicActivityRedClearReport, class PeriodicActivityRewardAppearReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1840";
        this.i_activity_id = 0;
        this.i_round = 0;
        this.i_step_id = 0
    }
});
PeriodicActivityRewardClearReport = (PeriodicActivityRewardAppearReport = __decorate([CheckEventIdUnique("1840")], PeriodicActivityRewardAppearReport); exports.PeriodicActivityRewardAppearReport = PeriodicActivityRewardAppearReport, class PeriodicActivityRewardClearReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1841";
        this.i_activity_id = 0;
        this.i_round = 0;
        this.i_step_id = 0;
        this.i_way = 0
    }
});
PhantomDiscardPlanRecycleReport = (PeriodicActivityRewardClearReport = __decorate([CheckEventIdUnique("1841")], PeriodicActivityRewardClearReport); exports.PeriodicActivityRewardClearReport = PeriodicActivityRewardClearReport, class PhantomDiscardPlanRecycleReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1842";
        this.i_type = 0;
        this.i_operation = 0
    }
});
PhantomDiscardPlanSmartDiscardReport = (PhantomDiscardPlanRecycleReport = __decorate([CheckEventIdUnique("1842")], PhantomDiscardPlanRecycleReport); exports.PhantomDiscardPlanRecycleReport = PhantomDiscardPlanRecycleReport, class PhantomDiscardPlanSmartDiscardReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1843";
        this.i_type = 0
    }
});
PhantomDiscardPlanSmartDiscardConfirmReport = (PhantomDiscardPlanSmartDiscardReport = __decorate([CheckEventIdUnique("1843")], PhantomDiscardPlanSmartDiscardReport); exports.PhantomDiscardPlanSmartDiscardReport = PhantomDiscardPlanSmartDiscardReport, class PhantomDiscardPlanSmartDiscardConfirmReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1844";
        this.i_type = 0
    }
});
PhantomDiscardLockPlanReport = (PhantomDiscardPlanSmartDiscardConfirmReport = __decorate([CheckEventIdUnique("1844")], PhantomDiscardPlanSmartDiscardConfirmReport); exports.PhantomDiscardPlanSmartDiscardConfirmReport = PhantomDiscardPlanSmartDiscardConfirmReport, class PhantomDiscardLockPlanReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1845";
        this.i_suit_id = 0;
        this.i_success = 0;
        this.i_type = 0;
        this.i_if_finish = 0;
        this.o_setting_plan = void 0
    }
});
PhantomDiscardPlanAutoDiscardFiveReport = (PhantomDiscardLockPlanReport = __decorate([CheckEventIdUnique("1845")], PhantomDiscardLockPlanReport); exports.PhantomDiscardLockPlanReport = PhantomDiscardLockPlanReport, class PhantomDiscardPlanAutoDiscardFiveReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1846";
        this.i_type = 0
    }
});
PhantomDiscardPlanShareReport = (PhantomDiscardPlanAutoDiscardFiveReport = __decorate([CheckEventIdUnique("1846")], PhantomDiscardPlanAutoDiscardFiveReport); exports.PhantomDiscardPlanAutoDiscardFiveReport = PhantomDiscardPlanAutoDiscardFiveReport, class PhantomDiscardPlanShareReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1847";
        this.i_type = 0;
        this.s_my_code = "";
        this.s_others_code = ""
    }
});
DropCatchGameplayStartReport = (PhantomDiscardPlanShareReport = __decorate([CheckEventIdUnique("1847")], PhantomDiscardPlanShareReport); exports.PhantomDiscardPlanShareReport = PhantomDiscardPlanShareReport, class DropCatchGameplayStartReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1848";
        this.i_activity_id = 0;
        this.i_inst_id = 0;
        this.i_first_pass = 0;
        this.s_trace_id = ""
    }
});
DropCatchGameplayEndReport = (DropCatchGameplayStartReport = __decorate([CheckEventIdUnique("1848")], DropCatchGameplayStartReport); exports.DropCatchGameplayStartReport = DropCatchGameplayStartReport, class DropCatchGameplayEndReport extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1849";
        this.i_activity_id = 0;
        this.i_inst_id = 0;
        this.i_first_pass = 0;
        this.s_trace_id = "";
        this.i_result = 0;
        this.i_reason = 0;
        this.i_get_score = 0;
        this.i_skill_times = 0;
        this.i_cost_time = 0;
        this.i_add_time = 0;
        this.o_item_report = void 0
    }
});
TetrisGameTriggerLogEvent = (DropCatchGameplayEndReport = __decorate([CheckEventIdUnique("1849")], DropCatchGameplayEndReport); exports.DropCatchGameplayEndReport = DropCatchGameplayEndReport, class TetrisGameTriggerLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1850";
        this.i_config_id = 0
    }
});
TetrisGameFinishLogEvent = (TetrisGameTriggerLogEvent = __decorate([CheckEventIdUnique("1850")], TetrisGameTriggerLogEvent); exports.TetrisGameTriggerLogEvent = TetrisGameTriggerLogEvent, class TetrisGameFinishLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1853";
        this.i_config_id = 0;
        this.i_result_type = 0;
        this.i_score = 0
    }
});
GolemHackingStartEvent = (TetrisGameFinishLogEvent = __decorate([CheckEventIdUnique("1853")], TetrisGameFinishLogEvent); exports.TetrisGameFinishLogEvent = TetrisGameFinishLogEvent, class GolemHackingStartEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1921";
        this.i_id = 0;
        this.i_type = 0;
        this.i_first_pass = 0;
        this.s_trace_id = ""
    }
});
GolemHackingEndEvent = (GolemHackingStartEvent = __decorate([CheckEventIdUnique("1921")], GolemHackingStartEvent); exports.GolemHackingStartEvent = GolemHackingStartEvent, class GolemHackingEndEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1922";
        this.i_id = 0;
        this.i_first_pass = 0;
        this.i_result = 0;
        this.i_pass_time = 0;
        this.i_total_duration = 0;
        this.s_trace_id = "";
        this.o_path = void 0;
        this.i_count = 0;
        this.i_recount = 0;
        this.i_false_count = 0
    }
});
SplashScreenLogEvent = (GolemHackingEndEvent = __decorate([CheckEventIdUnique("1922")], GolemHackingEndEvent); exports.GolemHackingEndEvent = GolemHackingEndEvent, class SplashScreenLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1916";
        this.i_id = 0
    }
});
SheriffQuestLogEvent = (SplashScreenLogEvent = __decorate([CheckEventIdUnique("1916")], SplashScreenLogEvent); exports.SplashScreenLogEvent = SplashScreenLogEvent, class SheriffQuestLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1930";
        this.i_area_id = 0;
        this.i_quest_id = 0;
        this.i_quest_status = 0
    }
});
SheriffReasoningCompleteEvent = (SheriffQuestLogEvent = __decorate([CheckEventIdUnique("1930")], SheriffQuestLogEvent); exports.SheriffQuestLogEvent = SheriffQuestLogEvent, class SheriffReasoningCompleteEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1920";
        this.i_quest_id = 0;
        this.i_question_id = 0;
        this.i_result_id = 0;
        this.o_clue_id = void 0
    }
});
AreaTerminalOpenActivityLogEvent = (SheriffReasoningCompleteEvent = __decorate([CheckEventIdUnique("1920")], SheriffReasoningCompleteEvent); exports.SheriffReasoningCompleteEvent = SheriffReasoningCompleteEvent, class AreaTerminalOpenActivityLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1923";
        this.i_id = 0;
        this.i_type = 0
    }
});
AreaTerminalActivitySkipLogEvent = (AreaTerminalOpenActivityLogEvent = __decorate([CheckEventIdUnique("1923")], AreaTerminalOpenActivityLogEvent); exports.AreaTerminalOpenActivityLogEvent = AreaTerminalOpenActivityLogEvent, class AreaTerminalActivitySkipLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1924";
        this.i_id = 0;
        this.i_type = 0
    }
});
AreaTerminalOpenLogEvent = (AreaTerminalActivitySkipLogEvent = __decorate([CheckEventIdUnique("1924")], AreaTerminalActivitySkipLogEvent); exports.AreaTerminalActivitySkipLogEvent = AreaTerminalActivitySkipLogEvent, class AreaTerminalOpenLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1925";
        this.i_type = 0
    }
});
AreaTerminalOpenSettingsLogEvent = (AreaTerminalOpenLogEvent = __decorate([CheckEventIdUnique("1925")], AreaTerminalOpenLogEvent); exports.AreaTerminalOpenLogEvent = AreaTerminalOpenLogEvent, class AreaTerminalOpenSettingsLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1926"
    }
});
RoleLangCustomSettingEvent = (AreaTerminalOpenSettingsLogEvent = __decorate([CheckEventIdUnique("1926")], AreaTerminalOpenSettingsLogEvent); exports.AreaTerminalOpenSettingsLogEvent = AreaTerminalOpenSettingsLogEvent, class RoleLangCustomSettingEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1927";
        this.i_language = 0;
        this.i_cover = 0;
        this.i_way = 0
    }
});
WuWaGoGameplayEnterEvent = (RoleLangCustomSettingEvent = __decorate([CheckEventIdUnique("1927")], RoleLangCustomSettingEvent); exports.RoleLangCustomSettingEvent = RoleLangCustomSettingEvent, class WuWaGoGameplayEnterEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1928";
        this.i_level_play_id = 0
    }
});
WuWaGoGameplayFinishEvent = (WuWaGoGameplayEnterEvent = __decorate([CheckEventIdUnique("1928")], WuWaGoGameplayEnterEvent); exports.WuWaGoGameplayEnterEvent = WuWaGoGameplayEnterEvent, class WuWaGoGameplayFinishEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1929";
        this.i_level_play_id = 0;
        this.i_result_type = 0;
        this.savepoint_count = 0;
        this.back_count = 0;
        this.reset_count = 0;
        this.tip_count = 0
    }
});
BabelTowerRankChangeEvent = (WuWaGoGameplayFinishEvent = __decorate([CheckEventIdUnique("1929")], WuWaGoGameplayFinishEvent); exports.WuWaGoGameplayFinishEvent = WuWaGoGameplayFinishEvent, class BabelTowerRankChangeEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1931";
        this.i_best_star = 0;
        this.i_current_star = 0;
        this.i_target_star = 0;
        this.i_dungeon_id = 0;
        this.s_trace_id = "";
        this.s_battle_id = "";
        this.i_old_exp = 0;
        this.i_new_exp = 0;
        this.i_old_level = 0;
        this.i_new_level = 0
    }
});
BabelTowerRankChangeEvent = __decorate([CheckEventIdUnique("1931")], BabelTowerRankChangeEvent);
exports.BabelTowerRankChangeEvent = BabelTowerRankChangeEvent;
class BuffSelectionData
{
    constructor()
    {
        this.i_buff_id = 0
    }
}
exports.BuffSelectionData = BuffSelectionData;
class DeBuffSelectionData
{
    constructor()
    {
        this.i_debuff_id = 0
    }
}
exports.DeBuffSelectionData = DeBuffSelectionData;
let BabelTowerEnterSelectionLogEvent = class BabelTowerEnterSelectionLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1933";
        this.s_trace_id = "";
        this.s_battle_id = "";
        this.s_buff_selection = !1;
        this.s_debuff_selection = "";
        this.o_buff_selection = [];
        this.o_debuff_selection = []
    }
};
BabelTowerEnterSelectionLogEvent = __decorate([CheckEventIdUnique("1933")], BabelTowerEnterSelectionLogEvent);
exports.BabelTowerEnterSelectionLogEvent = BabelTowerEnterSelectionLogEvent;
class FightPhotoTeamSkinData
{
    constructor()
    {
        this.skin_id = 0;
        this.is_trial = 1
    }
}
exports.FightPhotoTeamSkinData = FightPhotoTeamSkinData;
let FightPhotoDurationLogEvent = class FightPhotoDurationLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1932";
        this.i_total_duration = 0;
        this.i_add_time = 0;
        this.o_team_character = [];
        this.o_team_suit = [];
        this.i_result = 0;
        this.i_inst_id = 0;
        this.i_inst_diff = 0;
        this.s_trace_id = ""
    }
};
DirectTrainOpenModuleLogEvent = (FightPhotoDurationLogEvent = __decorate([CheckEventIdUnique("1932")], FightPhotoDurationLogEvent); exports.FightPhotoDurationLogEvent = FightPhotoDurationLogEvent, class DirectTrainOpenModuleLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1112";
        this.i_activity_id = 0;
        this.i_id = 0;
        this.i_quest_id = 0;
        this.i_if_finish = 0;
        this.i_unlock = 0
    }
});
DirectTrainGotoQuestLogEvent = (DirectTrainOpenModuleLogEvent = __decorate([CheckEventIdUnique("1112")], DirectTrainOpenModuleLogEvent); exports.DirectTrainOpenModuleLogEvent = DirectTrainOpenModuleLogEvent, class DirectTrainGotoQuestLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1113";
        this.i_activity_id = 0;
        this.i_id = 0;
        this.i_quest_id = 0;
        this.i_if_finish = 0
    }
});
WeeklyChallengeEndTimeRefreshLogEvent = (DirectTrainGotoQuestLogEvent = __decorate([CheckEventIdUnique("1113")], DirectTrainGotoQuestLogEvent); exports.DirectTrainGotoQuestLogEvent = DirectTrainGotoQuestLogEvent, class WeeklyChallengeEndTimeRefreshLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1935";
        this.i_season_id = 0
    }
});
WeeklyChallengeRedClearLogEvent = (WeeklyChallengeEndTimeRefreshLogEvent = __decorate([CheckEventIdUnique("1935")], WeeklyChallengeEndTimeRefreshLogEvent); exports.WeeklyChallengeEndTimeRefreshLogEvent = WeeklyChallengeEndTimeRefreshLogEvent, class WeeklyChallengeRedClearLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1936";
        this.i_season_id = 0;
        this.i_type = 0
    }
});
ActivityFinishSinkLogData = (WeeklyChallengeRedClearLogEvent = __decorate([CheckEventIdUnique("1936")], WeeklyChallengeRedClearLogEvent); exports.WeeklyChallengeRedClearLogEvent = WeeklyChallengeRedClearLogEvent, class ActivityFinishSinkLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1937";
        this.i_activity_id = 0
    }
});
ActivityGotoClickLogData = (ActivityFinishSinkLogData = __decorate([CheckEventIdUnique("1937")], ActivityFinishSinkLogData); exports.ActivityFinishSinkLogData = ActivityFinishSinkLogData, class ActivityGotoClickLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1938";
        this.i_activity_id = 0;
        this.i_type = 0;
        this.i_scene = 0
    }
});
PhotographTakePhotoLogData = (ActivityGotoClickLogData = __decorate([CheckEventIdUnique("1938")], ActivityGotoClickLogData); exports.ActivityGotoClickLogData = ActivityGotoClickLogData, class PhotographTakePhotoLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1941";
        this.i_area_id = 0;
        this.i_father_area_id = 0;
        this.f_pos_x = 0;
        this.f_pos_y = 0;
        this.f_pos_z = 0;
        this.i_role_id = 0;
        this.i_mode = 0;
        this.i_rotate = 0;
        this.i_zoom = 0;
        this.f_radius = 0;
        this.f_focus_distance = 0;
        this.i_line = 0;
        this.i_hide = 0;
        this.i_face = 0;
        this.i_camera = 0;
        this.i_action = 0;
        this.i_expression = 0;
        this.i_filter = 0;
        this.i_filter_intensity = 0;
        this.i_light = 0;
        this.i_light_direction = 0;
        this.s_time = "";
        this.i_weather = 0;
        this.i_wind = 0;
        this.i_wind_intensity = 0;
        this.i_vibe = 0;
        this.i_frame = 0;
        this.i_watermark = 0
    }
});
Team3DSwitchLogData = (PhotographTakePhotoLogData = __decorate([CheckEventIdUnique("1941")], PhotographTakePhotoLogData); exports.PhotographTakePhotoLogData = PhotographTakePhotoLogData, class Team3DSwitchLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1939";
        this.i_type = 0;
        this.i_formation_id = 0;
        this.i_cost_time = 0;
        this.i_use_time = 0;
        this.s_roles = ""
    }
});
RecallQuestClickLogEvent = (Team3DSwitchLogData = __decorate([CheckEventIdUnique("1939")], Team3DSwitchLogData); exports.Team3DSwitchLogData = Team3DSwitchLogData, class RecallQuestClickLogEvent extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "2007";
        this.i_recall_id = 0;
        this.i_result = 0
    }
});
MoonChasingSource = (RecallQuestClickLogEvent = __decorate([CheckEventIdUnique("2007")], RecallQuestClickLogEvent); exports.RecallQuestClickLogEvent = RecallQuestClickLogEvent, class MoonChasingSource extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1940";
        this.i_open_way = 0;
        this.i_inst_id = 0
    }
});
MoonChasingSource = __decorate([CheckEventIdUnique("1940")], MoonChasingSource);
exports.MoonChasingSource = MoonChasingSource;
class MatchThreeTargetDetailData
{
    constructor()
    {
        this.i_big_skill = 0;
        this.i_small_skill = 0;
        this.i_gen_bomb = 0;
        this.i_gen_cross = 0;
        this.i_gen_ulti = 0;
        this.i_del_bomb = 0;
        this.i_del_cross = 0;
        this.i_del_ulti = 0;
        this.i_max_score = 0;
        this.i_gen_round = 0;
        this.i_del_glass = 0;
        this.i_del_bott = 0;
        this.o_round_count = []
    }
}
exports.MatchThreeTargetDetailData = MatchThreeTargetDetailData;
let MatchThreeLevelEnterLogData = class MatchThreeLevelEnterLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1942";
        this.i_activity_id = 0;
        this.i_activity_type = 0;
        this.i_level_id = 0;
        this.i_inst_diff = 0;
        this.s_trace_id = "";
        this.i_role_id = 0;
        this.i_i_first_pass = 0
    }
};
MatchThreeLevelSettleLogData = (MatchThreeLevelEnterLogData = __decorate([CheckEventIdUnique("1942")], MatchThreeLevelEnterLogData); exports.MatchThreeLevelEnterLogData = MatchThreeLevelEnterLogData, class MatchThreeLevelSettleLogData extends PlayerCommonLogData
{
    constructor()
    {
        super(...arguments);
        this.event_id = "1943";
        this.i_activity_id = 0;
        this.i_activity_type = 0;
        this.i_level_id = 0;
        this.i_inst_diff = 0;
        this.s_trace_id = "";
        this.i_role_id = 0;
        this.i_result = 0;
        this.i_reason = 0;
        this.i_score = 0;
        this.i_score_limit = 0;
        this.i_round = 0;
        this.i_count = 0;
        this.i_first_pass = 0;
        this.i_cost_time = 0;
        this.s_tag = "";
        this.o_target_detail = []
    }
});
MatchThreeLevelSettleLogData = __decorate([CheckEventIdUnique("1943")], MatchThreeLevelSettleLogData);
exports.MatchThreeLevelSettleLogData = MatchThreeLevelSettleLogData;
//# sourceMappingURL=LogReportDefine.js.map
