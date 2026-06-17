"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoWeaponData = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
class KurotatoWeaponData
{
    constructor(e, t)
    {
        this.Lo = void 0;
        this.P4e = !1;
        this.LOe = 0;
        this.Lo = e;
        this.LOe = t
    }
    set IsUnLock(e)
    {
        this.P4e = e
    }
    get IsUnLock()
    {
        return this.P4e
    }
    get HasRedDot()
    {
        return !(!this.IsUnLock || 0 === this.ConditionId) && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.LOe, 0, 2; this.Id, 0)
    }
    ReadRedDot(e = !0)
    {
        this.IsUnLock && this.HasRedDot && (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.LOe, 2; this.Id, 0, 1), e) && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.LOe), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoWeaponAndPropRedDot))
    }
    get Id()
    {
        return this.Lo.Id
    }
    get Name()
    {
        return this.Lo.Name
    }
    get Desc()
    {
        return this.Lo.Desc
    }
    get DescParam()
    {
        return this.Lo.DescParams
    }
    get ConditionId()
    {
        return ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponGroupById(this.Lo.GroupId).UnlockConditionId
    }
    get Quality()
    {
        return this.Lo.Quality
    }
}
exports.KurotatoWeaponData = KurotatoWeaponData;
//# sourceMappingURL=KurotatoWeaponData.js.map
