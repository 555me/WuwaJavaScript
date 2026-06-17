"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.activityNewbieCourseV2Config = exports.ActivityNewbieCourseV2Config = void 0;
const NewbieCourseV2All_1 = require("../../../../../Core/Define/ConfigQuery/NewbieCourseV2All"),
    ConfigBase_1 = require("../../../../../Core/Framework/ConfigBase"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager");
class ActivityNewbieCourseV2Config extends ConfigBase_1.ConfigBase {
    GetConfigList(r = 0) {
        var e, o = NewbieCourseV2All_1.configNewbieCourseV2All.GetConfigList() ?? [];
        return r <= 0 ? [...o].sort((e, r) => e.TargetLevel - r.TargetLevel || e.Id - r.Id) : [...0 < (e = o
                .filter(e => e.ActivityId === r))
            .length ? e : o
        ].sort((e, r) => e.TargetLevel - r.TargetLevel || e.Id - r.Id)
    }
    GetRewardList(e) {
        var r = [];
        for (const o of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e)
                .DropPreview) r.push({
            ItemId: o[0],
            Count: o[1]
        });
        return r
    }
    GetWeaponPreviewIdsForActivity(e) {
        var r = [];
        for (const o of this.GetConfigList(e))
            for (const i of o.WeaponPreviewList) r.push(i);
        return r
    }
}
exports.ActivityNewbieCourseV2Config = ActivityNewbieCourseV2Config, exports.activityNewbieCourseV2Config =
    new ActivityNewbieCourseV2Config;
//# sourceMappingURL=ActivityNewbieCourseV2Config.js.map
