"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevPhantomDungeonData = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RoleDevPhantomVisionSuitItemData_1 = require("./RoleDevPhantomVisionSuitItemData");
class RoleDevPhantomDungeonData extends RoleDevPhantomVisionSuitItemData_1.RoleDevPhantomVisionSuitItemData {
    InitByDungeon(e) {
        var a, o;
        e && (a = ModelManager_1.ModelManager.AdventureGuideModel?.GetSilentAreaDetectData(e)) && !a.IsLock && (
            a = a.Conf) && (o = this.GetDungeonDropRewards(a), this.InitByBaseData(e, 1, a.Name || "", 0,
            "RoleProject_Button03", a.BigIcon), this.SetRewardDataList(o), this.SetDungeonId(e))
    }
    GetDungeonDropRewards(e) {
        var a = [];
        if (e.ShowRewardMap) {
            e = 63 === e.Secondary || 64 === e.Secondary ? ConfigManager_1.ConfigManager.AdventureModuleConfig
                .GetNightMareShowReward(e.ShowRewardMapCalabash) : ConfigManager_1.ConfigManager
                .AdventureModuleConfig.GetShowReward(e.ShowRewardMap);
            if (e)
                for (var [o, n] of e) a.push({
                    ItemId: o,
                    Count: n,
                    HaveFinish: !1
                })
        }
        return a
    }
}
exports.RoleDevPhantomDungeonData = RoleDevPhantomDungeonData;
//# sourceMappingURL=RoleDevPhantomDungeonData.js.map
