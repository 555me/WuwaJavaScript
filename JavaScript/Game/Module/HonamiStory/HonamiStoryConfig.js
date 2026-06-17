"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    HonamiStoryActivityAll_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryActivityAll"),
    HonamiStoryActivityByActivityId_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryActivityByActivityId"),
    HonamiStoryAreaByActivityId_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryAreaByActivityId"),
    HonamiStoryAreaById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryAreaById"),
    HonamiStoryAreaTaskById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryAreaTaskById"),
    HonamiStoryBackPackById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryBackPackById"),
    HonamiStoryBuffTempById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryBuffTempById"),
    HonamiStoryBuffTempLibraryById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryBuffTempLibraryById"),
    HonamiStoryDangerLevelById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryDangerLevelById"),
    HonamiStoryEffectById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryEffectById"),
    HonamiStoryEquipById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryEquipById"),
    HonamiStoryItemById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryItemById"),
    HonamiStoryItemCollectionByActivityId_1 = require(
        "../../../Core/Define/ConfigQuery/HonamiStoryItemCollectionByActivityId"),
    HonamiStoryItemQualityById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryItemQualityById"),
    HonamiStoryLifeSupportByActivityId_1 = require(
        "../../../Core/Define/ConfigQuery/HonamiStoryLifeSupportByActivityId"),
    HonamiStoryLifeSupportById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryLifeSupportById"),
    HonamiStoryLimitTaskByActivityId_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryLimitTaskByActivityId"),
    HonamiStoryLimitTaskById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryLimitTaskById"),
    HonamiStoryLoadingPerformByBTIdAndTiming_1 = require(
        "../../../Core/Define/ConfigQuery/HonamiStoryLoadingPerformByBTIdAndTiming"),
    HonamiStoryLoadingPerformById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryLoadingPerformById"),
    HonamiStoryLoadingPerformByTiming_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryLoadingPerformByTiming"),
    HonamiStoryMapMarkAll_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryMapMarkAll"),
    HonamiStoryMapMarkById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryMapMarkById"),
    HonamiStoryMarkWhiteListAll_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryMarkWhiteListAll"),
    HonamiStoryMarkWhiteListById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryMarkWhiteListById"),
    HonamiStoryMascotByActivityId_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryMascotByActivityId"),
    HonamiStoryMascotById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryMascotById"),
    HonamiStoryOutDialogByActivityId_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryOutDialogByActivityId"),
    HonamiStoryPluginBoxItemByActivityId_1 = require(
        "../../../Core/Define/ConfigQuery/HonamiStoryPluginBoxItemByActivityId"),
    HonamiStoryPluginBoxItemById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryPluginBoxItemById"),
    HonamiStoryPluginSlotById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryPluginSlotById"),
    HonamiStoryPluginSubTypeById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryPluginSubTypeById"),
    HonamiStoryPluginTagById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryPluginTagById"),
    HonamiStoryPropById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryPropById"),
    HonamiStoryPropLibraryById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryPropLibraryById"),
    HonamiStoryResidentTaskByActivityId_1 = require(
        "../../../Core/Define/ConfigQuery/HonamiStoryResidentTaskByActivityId"),
    HonamiStoryResidentTaskById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryResidentTaskById"),
    HonamiStoryScanMachineById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryScanMachineById"),
    HonamiStoryScoreRewardByActivityId_1 = require(
        "../../../Core/Define/ConfigQuery/HonamiStoryScoreRewardByActivityId"),
    HonamiStoryScoreRewardById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryScoreRewardById"),
    HonamiStoryTalentByActivityId_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryTalentByActivityId"),
    HonamiStoryWeaponByActivityId_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryWeaponByActivityId"),
    HonamiStoryWeaponById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryWeaponById"),
    HonamiStoryWeaponSuitById_1 = require("../../../Core/Define/ConfigQuery/HonamiStoryWeaponSuitById"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase"),
    HonamiStoryUtil_1 = require("./HonamiStoryUtil");
class HonamiStoryConfig extends ConfigBase_1.ConfigBase {
    GetHonamiStoryBackPack(o) {
        var i = HonamiStoryBackPackById_1.configHonamiStoryBackPackById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "HonamiStoryBackPack表无效id", ["id", o])
    }
    GetHonamiStoryItem(o) {
        var i = HonamiStoryItemById_1.configHonamiStoryItemById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "HonamiStoryItem表无效itemId", ["itemId", o])
    }
    GetHonamiStoryEquip(o) {
        var i = HonamiStoryEquipById_1.configHonamiStoryEquipById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "HonamiStoryEquip表无效itemId", ["itemId", o])
    }
    GetHonamiStoryPropLibrary(o) {
        var i = HonamiStoryPropLibraryById_1.configHonamiStoryPropLibraryById.GetConfig(o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
            "HonamiStoryPropLibrary表无效Id", ["id", o]), []) : i.HonamiStoryPropId
    }
    GetHonamiStoryProp(o) {
        var i = HonamiStoryPropById_1.configHonamiStoryPropById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "HonamiStoryProp表无效Id", ["id", o])
    }
    GetHonamiStoryBuffTempLibrary(o) {
        var i = HonamiStoryBuffTempLibraryById_1.configHonamiStoryBuffTempLibraryById.GetConfig(o);
        if (void 0 !== i) return i.BuffTermpId;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "HonamiStoryBuffTempLibrary表无效Id", ["id",
            o])
    }
    GetHonamiStoryBuffTempDescFromLibrary(o) {
        o = this.GetHonamiStoryBuffTempLibrary(o);
        if (o) {
            var i = HonamiStoryBuffTempById_1.configHonamiStoryBuffTempById.GetConfig(o);
            if (void 0 !== i) return i.Desc;
            Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "HonamiStoryBuffTemp表无效Id", ["id", o])
        }
    }
    GetHonamiStoryBuffTemp(o) {
        var i = HonamiStoryBuffTempById_1.configHonamiStoryBuffTempById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryBuffTemp表无效Id", ["id", o])
    }
    GetHonamiStoryQuality(o) {
        var i = HonamiStoryItemQualityById_1.configHonamiStoryItemQualityById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "HonamiStoryItemQuality表无效Id", ["id", o])
    }
    GetHonamiStoryActivityConfig(o) {
        var i = HonamiStoryActivityByActivityId_1.configHonamiStoryActivityByActivityId.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryActivity表无效activityId", [
            "activityId", o
        ])
    }
    GetAllActivityConfig() {
        var o = HonamiStoryActivityAll_1.configHonamiStoryActivityAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 77,
            "HonamiStoryActivity表无效All"), []) : o
    }
    GetHonamiStoryMascotConfig(o) {
        var i = HonamiStoryMascotById_1.configHonamiStoryMascotById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryMascot表无效id", ["id", o])
    }
    GetHonamiStoryMascotConfigList(o) {
        var i = HonamiStoryMascotByActivityId_1.configHonamiStoryMascotByActivityId.GetConfigList(o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryMascot表无效activityId", ["activityId", o]), []) : i
    }
    GetHonamiStoryAreaConfig(o) {
        if (0 !== o) {
            var i = HonamiStoryAreaById_1.configHonamiStoryAreaById.GetConfig(o);
            if (void 0 !== i) return i;
            Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryArea表无效areaId", ["areaId",
                o
            ])
        }
    }
    GetHonamiStoryAreaConfigList(o) {
        var i = HonamiStoryAreaByActivityId_1.configHonamiStoryAreaByActivityId.GetConfigList(o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryArea表无效activityId", ["activityId", o]), []) : i
    }
    GetHonamiStoryLimitTaskConfigList(o) {
        var i = HonamiStoryLimitTaskByActivityId_1.configHonamiStoryLimitTaskByActivityId.GetConfigList(o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryLimitTask表无效activityId", ["activityId", o]), []) : i
    }
    GetHonamiStoryPermanentTaskConfigList(o) {
        var i = HonamiStoryResidentTaskByActivityId_1.configHonamiStoryResidentTaskByActivityId.GetConfigList(
        o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryResidentTask表无效activityId", ["activityId", o]), []) : i
    }
    GetHonamiStoryScoreRewardConfigList(o) {
        var i = HonamiStoryScoreRewardByActivityId_1.configHonamiStoryScoreRewardByActivityId.GetConfigList(o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryScoreReward表无效activityId", ["activityId", o]), []) : i
    }
    GetHonamiStoryTalentConfigList(o) {
        var i = HonamiStoryTalentByActivityId_1.configHonamiStoryTalentByActivityId.GetConfigList(o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryTalent表无效activityId", ["activityId", o]), []) : i
    }
    GetHonamiStoryItemCollectionConfigList(o) {
        var i = HonamiStoryItemCollectionByActivityId_1.configHonamiStoryItemCollectionByActivityId
            .GetConfigList(o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryItemCollection表无效activityId", ["activityId", o]), []) : i
    }
    GetHonamiStoryAreaTaskById(o) {
        var i = HonamiStoryAreaTaskById_1.configHonamiStoryAreaTaskById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryAreaTask表无效id", ["id", o])
    }
    GetHonamiStoryLimitTaskConfig(o) {
        var i = HonamiStoryLimitTaskById_1.configHonamiStoryLimitTaskById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryLimitTask表无效id", ["id", o])
    }
    GetHonamiStoryPermanentTaskConfig(o) {
        var i = HonamiStoryResidentTaskById_1.configHonamiStoryResidentTaskById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryResidentTask表无效id", ["id", o])
    }
    GetHonamiStoryScoreRewardConfig(o) {
        var i = HonamiStoryScoreRewardById_1.configHonamiStoryScoreRewardById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryScoreReward表无效id", ["id", o])
    }
    GetWeaponSuit(o) {
        var i = HonamiStoryWeaponSuitById_1.configHonamiStoryWeaponSuitById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryWeaponSuit表无效id", ["id", o])
    }
    GetPluginSubType(o) {
        var i = HonamiStoryPluginSubTypeById_1.configHonamiStoryPluginSubTypeById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryPluginSubType表无效id", ["id", o])
    }
    GetPluginTag(o) {
        var i = HonamiStoryPluginTagById_1.configHonamiStoryPluginTagById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryPluginTag表无效id", ["id", o])
    }
    GetLifeSupport(o) {
        var i = HonamiStoryLifeSupportById_1.configHonamiStoryLifeSupportById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryLifeSupport表无效id", ["id", o])
    }
    GetLifeSupportList(o) {
        var i = HonamiStoryLifeSupportByActivityId_1.configHonamiStoryLifeSupportByActivityId.GetConfigList(o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryLifeSupport表无效id", ["activityId", o]), []) : i
    }
    GetWeaponConfig(o) {
        if (0 !== o) {
            var i = HonamiStoryWeaponById_1.configHonamiStoryWeaponById.GetConfig(o);
            if (!(0 < o && void 0 === i)) return i
        }
    }
    GetHonamiStoryWeaponConfigList(o) {
        var i = HonamiStoryWeaponByActivityId_1.configHonamiStoryWeaponByActivityId.GetConfigList(o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryWeapon表无效activityId", ["activityId", o]), []) : i
    }
    GetHonamiStoryOutDialogList(o) {
        var i = HonamiStoryOutDialogByActivityId_1.configHonamiStoryOutDialogByActivityId.GetConfigList(o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryOutDialog表无效id", ["activityId", o]), []) : i
    }
    GetEffectConfig(o) {
        var i = HonamiStoryEffectById_1.configHonamiStoryEffectById.GetConfig(o);
        if (!(0 < o && void 0 === i)) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryEffect表无效id", ["id", o])
    }
    GetDoubleClickDelay() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("HonamiStoryBackpackClickInterval") ?? 300
    }
    GetSlotUnlockConfig(o) {
        var i = HonamiStoryPluginSlotById_1.configHonamiStoryPluginSlotById.GetConfig(o);
        if (!(0 < o && void 0 === i)) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryPluginSlot表无效id", ["id", o])
    }
    GetDangerLevelConfig(o) {
        var i = HonamiStoryDangerLevelById_1.configHonamiStoryDangerLevelById.GetConfig(o);
        if (!(0 < o && void 0 === i)) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryEffect表无效id", ["id", o])
    }
    GetLoadingPerformConfigById(o) {
        var i = HonamiStoryLoadingPerformById_1.configHonamiStoryLoadingPerformById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryLoadingPerform表无效id", ["id",
            o])
    }
    GetLoadingPerformConfigByBtAndTime(o, i) {
        var r = HonamiStoryLoadingPerformByBTIdAndTiming_1.configHonamiStoryLoadingPerformByBTIdAndTiming
            .GetConfig(o, i);
        if (void 0 !== r) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78, "HonamiStoryLoadingPerform表无效BtId/timing",
            ["BtId", o], ["Timing", i])
    }
    GetLoadingPerformConfigListByTiming(o) {
        var i = HonamiStoryLoadingPerformByTiming_1.configHonamiStoryLoadingPerformByTiming.GetConfigList(o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 78,
            "HonamiStoryLoadingPerform表无效timing", ["timing", o]), []) : i
    }
    GetHonamiMapMarkList() {
        var o = HonamiStoryMapMarkAll_1.configHonamiStoryMapMarkAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 86,
            "HonamiStoryMapMark表无效"), []) : o
    }
    GetHonamiMapMarkById(o) {
        var i = HonamiStoryMapMarkById_1.configHonamiStoryMapMarkById.GetConfig(o);
        if (!(0 < o && void 0 === i)) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 86, "HonamiStoryMapMark表无效id", ["id", o])
    }
    GetHonamiScanItemWhiteListConfigByEntityConfigId(o) {
        return HonamiStoryMarkWhiteListById_1.configHonamiStoryMarkWhiteListById.GetConfig(o)
    }
    GetHonamiScanItemWhileListIds() {
        return HonamiStoryMarkWhiteListAll_1.configHonamiStoryMarkWhiteListAll.GetConfigList()
            ?.map(o => o.Id) ?? []
    }
    GetHonamiStoryPluginBoxItemById(o) {
        var i = HonamiStoryPluginBoxItemById_1.configHonamiStoryPluginBoxItemById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58, "HonamiStoryPluginBoxItem表无效Id", ["Id", o])
    }
    GetHonamiStoryPluginBoxItemList(o) {
        var i = HonamiStoryPluginBoxItemByActivityId_1.configHonamiStoryPluginBoxItemByActivityId.GetConfigList(
            o);
        return void 0 === i ? (Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 58,
            "HonamiStoryPluginBoxItem表无效ActivityId", ["activityId", o]), []) : i
    }
    GetScrollingSpeed() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("HonamiStoryScrollMoveSpeed") ?? 10
    }
    GetDragThresholdSpeed() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("HonamiStoryDragBeginDistanceThreshold") ??
            9
    }
    GetDragOffset() {
        return HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView() ? [CommonParamById_1.configCommonParamById
            .GetIntConfig("HonamiStoryMobileDragOffsetX") ?? 0, CommonParamById_1.configCommonParamById
            .GetIntConfig("HonamiStoryMobileDragOffsetY") ?? 140
        ] : [0, 0]
    }
    GetPickUpRange() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("HonamiStoryMobilePickUpRange") ?? 1e3
    }
    GetScanMachineById(o) {
        var i = HonamiStoryScanMachineById_1.configHonamiStoryScanMachineById.GetConfig(o);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 86, "HonamiStoryScanMachine表无效id", ["id", o])
    }
}
exports.HonamiStoryConfig = HonamiStoryConfig;
//# sourceMappingURL=HonamiStoryConfig.js.map
