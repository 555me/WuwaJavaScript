"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendProxy = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
class VisionNewRecommendProxy
{
    constructor()
    {
        this.IsFromRoleDev = !1;
        this.CurrentSelectRoleId = 0;
        this.CurrentSelectFetterRecommendInfo = void 0;
        this.IsSimpleMode = !0;
        this.CurrentSelectFirstVisionMonsterId = 0;
        this.GetSelectedFetterGroupIdCallBack = void 0;
        this.GetSelectedFirstVisionMonsterIdCallBack = void 0;
        this.RefreshSelectedRecommendDetail = void 0;
        this.IsFromRoleDevFirstSelect = !1;
        this.MainViewSequence = void 0
    }
    GetCurrentSelectRecommendInfo()
    {
        return this.CurrentSelectFetterRecommendInfo
    }
    GetSystemRecommendInfoList()
    {
        return ModelManager_1.ModelManager.VisionRecommendModel.GetRoleSystemFetterRecommendList(this.CurrentSelectRoleId)
    }
    GetUsageRecommendInfoList()
    {
        return ModelManager_1.ModelManager.VisionRecommendModel.GetRoleUsageFetterRecommendList(this.CurrentSelectRoleId)
    }
}
exports.VisionNewRecommendProxy = VisionNewRecommendProxy;
//# sourceMappingURL=VisionNewRecommendProxy.js.map
