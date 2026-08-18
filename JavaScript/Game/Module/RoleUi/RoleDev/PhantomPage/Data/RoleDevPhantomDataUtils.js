"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleDevPhantomDataUtils = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
RoleDevPhantomSuitItemData_1 = require("./RoleDevPhantomSuitItemData");
class RoleDevPhantomDataUtils
{
    static RefreshSuitDataListByRecommendInfo(t, a, o)
    {
        var n, r;
        i = [];
        if (a && 0 !== a.length)
        {
            let e = a.find(e => e.GetPlanId() === o);
            (e = e || a.find(e => e.GetRecommendFetterGroupId() === o)) && (a = e.GetRecommendFetterGroupId(); n = e.GetFetterType(), ConfigManager_1.ConfigManager.RoleDevConfig?.GetPhantomJumpGroupConfig(a)) && ((r = new RoleDevPhantomSuitItemData_1.RoleDevPhantomSuitItemData).Init(a, t, e), i.push(r); 1 === n) && 0 < (a = e.GetSpecialFetterSubGroupId()) && ConfigManager_1.ConfigManager.RoleDevConfig?.GetPhantomJumpGroupConfig(a) && ((r = new RoleDevPhantomSuitItemData_1.RoleDevPhantomSuitItemData).Init(a, t, e), i.push(r))
        }
        return i
    }
    static SortRecommendInfo(e)
    {
        return e.sort((e, t) => t.GetUsage() - e.GetUsage()), e
    }
    static RefreshSuitDataListByFetterGroupId(e, t)
    {
        var a;
        o = [];
        return ConfigManager_1.ConfigManager.RoleDevConfig?.GetPhantomJumpGroupConfig(t) && ((a = new RoleDevPhantomSuitItemData_1.RoleDevPhantomSuitItemData).Init(t, e, void 0), o.push(a)), o
    }
    static GetDefaultRecommendPlanId(e)
    {
        e = ModelManager_1.ModelManager.VisionRecommendModel.GetRoleFetterRecommendInfo(e);
        return e && 0 !== e.length ? (RoleDevPhantomDataUtils.SortRecommendInfo(e), e[0].GetPlanId()) : 0
    }
}
exports.RoleDevPhantomDataUtils = RoleDevPhantomDataUtils;
//# sourceMappingURL=RoleDevPhantomDataUtils.js.map
