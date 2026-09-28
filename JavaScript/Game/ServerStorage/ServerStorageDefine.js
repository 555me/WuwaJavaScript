"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.serverStorageEntryRegistry = exports.SERVER_STORAGE_SAVE_DELAY = void 0;
const Protocol_1 = require("../../Core/Define/Net/Protocol");
ServerStorageBoolean_1 = require("./Container/ServerStorageBoolean");
ServerStorageLong_1 = require("./Container/ServerStorageLong");
ServerStorageMap_1 = require("./Container/ServerStorageMap");
ServerStorageMapMap_1 = require("./Container/ServerStorageMapMap");
ServerStorageNumber_1 = require("./Container/ServerStorageNumber");
ServerStorageSet_1 = require("./Container/ServerStorageSet");
ServerStorageString_1 = require("./Container/ServerStorageString");
exports.SERVER_STORAGE_SAVE_DELAY = 3e3;
exports.serverStorageEntryRegistry = {
    [Protocol_1.Aki.Protocol.Wjg.Proto_Default]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.XU1]: ServerStorageMapMap_1.ServerStorageMapMap,
    [Protocol_1.Aki.Protocol.Wjg.Proto_VisionSkin]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_LoopTowerIsClickSeason]: ServerStorageNumber_1.ServerStorageNumber,
    [Protocol_1.Aki.Protocol.Wjg.Proto_LoopTowerIsClickShop]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.Proto_TowerOverLockArea]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.Proto_WeaponSkinRedDot]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_FlySkinRedDot]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_CalabashSkinRedDot]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_MailBindNextShowRedDotTime]: ServerStorageLong_1.ServerStorageLong,
    [Protocol_1.Aki.Protocol.Wjg.Proto_RedDotAdventureNewSoundAreaTabLastUpdateTime]: ServerStorageLong_1.ServerStorageLong,
    [Protocol_1.Aki.Protocol.Wjg.Proto_SuitWeaponFirstWearRecord]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_RoleSkinRedDot]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_FirstOpenVisionGroup]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.Proto_ShipTowerSeason]: ServerStorageNumber_1.ServerStorageNumber,
    [Protocol_1.Aki.Protocol.Wjg.Proto_AdventrueShipTowerSeason]: ServerStorageNumber_1.ServerStorageNumber,
    [Protocol_1.Aki.Protocol.Wjg.Proto_AdventrueWeeklyRogue]: ServerStorageNumber_1.ServerStorageNumber,
    [Protocol_1.Aki.Protocol.Wjg.Proto_AdventrueTower]: ServerStorageNumber_1.ServerStorageNumber,
    [Protocol_1.Aki.Protocol.Wjg.Proto_IntroductionVersion]: ServerStorageString_1.ServerStorageString,
    [Protocol_1.Aki.Protocol.Wjg.Proto_DetectionRedDotRecord]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_ExploreActivityFirstUnlock]: ServerStorageNumber_1.ServerStorageNumber,
    [Protocol_1.Aki.Protocol.Wjg.Proto_FilterRedPoint]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.Proto_VisionRecoveryBatchTip]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.Proto_VisionRecoveryBatchAimTip]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.Proto_MotorDiyNewUnlockId]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_MotorDevelopNewUnlockTree]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_PhantomBattleConfigApplyPlanWhenSaved]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.Proto_FeiXuePreheatSubViewRedDot]: ServerStorageMap_1.ServerStorageMap,
    [Protocol_1.Aki.Protocol.Wjg.Proto_DropCatchRoleClickDetail]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_FlagChallengeNewlyUnlockedLevelIds]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_FlagChallengeNewlyUnlockedBuff]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.Proto_PeriodicActivityRedLogReport]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_CoopRolePhotoRedDot]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_CoopRoleNewLevelRedDot]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_FlagChallengeNewlyUnlockedBuffIds]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_RoguelikeNewPhantomUnlock]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_RoguelikeNewCharacterUnlock]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_RoguelikeNewEntriesGroupUnlock]: ServerStorageMap_1.ServerStorageMap,
    [Protocol_1.Aki.Protocol.Wjg.Proto_Ornament]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_GetOrnament]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_AnniversaryActivityFirstClick]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_VisionRefineTip]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.Proto_GachaAccumulateFirstOpen]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_Photography]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_ItemBackpackFirstCheck]: ServerStorageMap_1.ServerStorageMap,
    [Protocol_1.Aki.Protocol.Wjg.Proto_PhoneMsgChatShowRedDot]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_GolemCrack]: ServerStorageMap_1.ServerStorageMap,
    [Protocol_1.Aki.Protocol.Wjg.Proto_QuestBranchSystem]: ServerStorageMap_1.ServerStorageMap,
    [Protocol_1.Aki.Protocol.Wjg.Proto_WheelTowerSeasonReview]: ServerStorageMap_1.ServerStorageMap,
    [Protocol_1.Aki.Protocol.Wjg.Proto_ThroughTrainFirstCheck]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_VersionPayGiftRedDot]: ServerStorageMap_1.ServerStorageMap,
    [Protocol_1.Aki.Protocol.Wjg.Proto_NormalPayGiftRedDot]: ServerStorageMap_1.ServerStorageMap,
    [Protocol_1.Aki.Protocol.Wjg.Proto_FightPhotoTab]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_FirstOpenDailyActivityTab]: ServerStorageMap_1.ServerStorageMap,
    [Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomRecord]: ServerStorageSet_1.ServerStorageSet,
    [Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomFuncClicked]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.Proto_ActivityRecommend]: ServerStorageBoolean_1.ServerStorageBoolean,
    [Protocol_1.Aki.Protocol.Wjg.Proto_ActivityRecommend2]: ServerStorageLong_1.ServerStorageLong,
    [Protocol_1.Aki.Protocol.Wjg.Proto_PhoneMsgLastOpenBigPanelTime]: ServerStorageLong_1.ServerStorageLong,
    [Protocol_1.Aki.Protocol.Wjg.Proto_MotorSceneHadCheck]: ServerStorageSet_1.ServerStorageSet
};
//# sourceMappingURL=ServerStorageDefine.js.map
