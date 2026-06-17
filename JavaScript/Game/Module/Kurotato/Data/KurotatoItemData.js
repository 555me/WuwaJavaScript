"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoItemData = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
class KurotatoItemData
{
    constructor(t, e)
    {
        this.Lo = void 0;
        this.P4e = !1;
        this.LOe = 0;
        this.Lo = t;
        this.LOe = e
    }
    set IsUnLock(t)
    {
        this.P4e = t
    }
    get IsUnLock()
    {
        return this.P4e
    }
    get HasRedDot()
    {
        return !(!this.IsUnLock || 0 === this.ConditionId) && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.LOe, 0, 3; this.Id, 0)
    }
    ReadRedDot(t = !0)
    {
        this.IsUnLock && this.HasRedDot && (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.LOe, 3; this.Id, 0, 1), t) && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.LOe), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoWeaponAndPropRedDot))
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
        return this.Lo.UnlockConditionId
    }
    get Quality()
    {
        return this.Lo.Quality
    }
}
exports.KurotatoItemData = KurotatoItemData;
//# sourceMappingURL=KurotatoItemData.js.map
