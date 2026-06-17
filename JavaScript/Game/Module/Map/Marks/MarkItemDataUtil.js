"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MarkItemDataUtil = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    WorldMapDefine_1 = require("../../WorldMap/WorldMapDefine"),
    MapDefine_1 = require("../MapDefine");
class MarkItemDataUtil {
    static TransformMarkTypeToClient(r) {
        return this.pNa.get(r) ?? 0
    }
    static GetMarkIcon(r) {
        var e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(r);
        if (e) switch (e.ObjectType) {
            case 10:
            case 19:
                var o = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(e.RelativeId);
                return !o || o.IsClose ? e.LockMarkPic : e.UnlockMarkPic;
            case 39:
            case 40:
                return ModelManager_1.ModelManager.MapModel.IsConfigMarkIdUnlock(r) ? e.UnlockMarkPic : e
                    .LockMarkPic;
            default:
                return e.LockMarkPic
        }
    }
    static GetMarkTopRightIconPath(r, e, o, a) {
        if (o) return ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(WorldMapDefine_1
            .BLOCK_MARK_ICON_PATH);
        if (ModelManager_1.ModelManager.MapModel.IsCompleteMark(r)) return ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath("SP_ComIconFinish");
        var o = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(r),
            n = MapDefine_1.canDisableGameplayFinishMarkType.has(e) && o?.IsDisableGameplayFinishIcon;
        if (a && !n) return ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_ComIconFinish");
        if (o) {
            if (9 === o.RelativeSubType || 10 === o.RelativeSubType) {
                a = ModelManager_1.ModelManager.AdventureGuideModel.GetNightMareTarget(o.MapId, o.RelativeId);
                if (a[0] === a[1] && 0 < a[1]) return ConfigManager_1.ConfigManager.UiResourceConfig
                    .GetResourcePath("SP_MarkTimeLimit")
            }
            if (7 === o.RelativeSubType) {
                n = ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId;
                if ((ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(n)
                        ?.GetStrongholdDataByMarkId(r))
                    ?.IsPass) return ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "SP_ComIconFinish")
            }
        }
        if (43 === e) {
            a = ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigByMarkId(r);
            if (ModelManager_1.ModelManager.InfrastructureModel.GetRoadMaterialEnough(a.Id)) return ConfigManager_1
                .ConfigManager.UiResourceConfig.GetResourcePath("SP_InfrastructureUpgradeIcon")
        }
        if (47 === e && ModelManager_1.ModelManager.VillageInfrModel.GetCanVillageLevelUp()) return ConfigManager_1
            .ConfigManager.UiResourceConfig.GetResourcePath("SP_InfrastructureUpgradeIcon");
        if (48 === e) {
            o = ConfigManager_1.ConfigManager.VillageInfrConfig.GetTreeConfigByMarkId(r);
            if (ModelManager_1.ModelManager.VillageInfrModel.GetCanTreeLevelUp(o.Id)) return ConfigManager_1
                .ConfigManager.UiResourceConfig.GetResourcePath("SP_InfrastructureUpgradeIcon")
        }
    }
    static IsCommonGamePlayMarkComplete(r) {
        r = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(r);
        if (r) {
            var e = ModelManager_1.ModelManager.LevelPlayReportModel;
            if (e.IsCommonLevelPlayComplete(r.RelativeDungeonId, r.RelativeId)) return !0;
            if (29 === r.ObjectType)
                for (const a of r.AssociatedGameplayMarks) {
                    var o = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(a);
                    if (void 0 !== o && e.IsCommonLevelPlayComplete(o.RelativeDungeonId, o.RelativeId)) return !0
                }
        }
        return !1
    }
}(exports.MarkItemDataUtil = MarkItemDataUtil)
.pNa = new Map([
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_None, 0],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_Custom, 9],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.aTs, 12],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_TemporaryTeleport, 15],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_SoundBox, 16],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_HookLockSoundBox, 16],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_TreasureBoxPoint, 17],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.O7n, 18],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_CalmingWindBell, 21],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_EnrichmentArea, 22],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_EnrichmentAreaChild, 23],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_HonamiStory, 39],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_HonamiStoryChild, 40],
    [Protocol_1.Aki.Protocol.w5s.ENUMS.Proto_LahairoHookLock, 16]
]);
//# sourceMappingURL=MarkItemDataUtil.js.map
