"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevPhantomDataUtils = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RoleDevPhantomSuitItemData_1 = require("./RoleDevPhantomSuitItemData");
class RoleDevPhantomDataUtils {
    static RefreshSuitDataListByRecommendInfo(e, t, a) {
        var o, r, n, i = [];
        return t && 0 !== t.length && (t = t.find(e => e.GetRecommendFetterGroupId() === a)) && (r = t
                .GetRecommendFetterGroupId(), o = t.GetFetterType(), ConfigManager_1.ConfigManager.RoleDevConfig
                ?.GetPhantomJumpGroupConfig(r)) && ((n = new RoleDevPhantomSuitItemData_1
                    .RoleDevPhantomSuitItemData)
                .Init(r, e, t), i.push(n), 1 === o) && 0 < (r = t.GetSpecialFetterSubGroupId()) && ConfigManager_1
            .ConfigManager.RoleDevConfig?.GetPhantomJumpGroupConfig(r) && ((n = new RoleDevPhantomSuitItemData_1
                    .RoleDevPhantomSuitItemData)
                .Init(r, e, t), i.push(n)), i
    }
    static SortRecommendInfo(e) {
        return e.sort((e, t) => t.GetUsage() - e.GetUsage()), e
    }
    static RefreshSuitDataListByFetterGroupId(e, t) {
        var a, o = [];
        return ConfigManager_1.ConfigManager.RoleDevConfig?.GetPhantomJumpGroupConfig(t) && ((a =
                new RoleDevPhantomSuitItemData_1.RoleDevPhantomSuitItemData)
            .Init(t, e, void 0), o.push(a)), o
    }
    static GetDefaultRecommendFetterGroupId(e) {
        e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(e);
        return e ? (RoleDevPhantomDataUtils.SortRecommendInfo(e), e[0].GetRecommendFetterGroupId()) : 0
    }
}
exports.RoleDevPhantomDataUtils = RoleDevPhantomDataUtils;
//# sourceMappingURL=RoleDevPhantomDataUtils.js.map
