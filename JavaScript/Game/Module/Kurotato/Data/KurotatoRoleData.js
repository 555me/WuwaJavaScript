"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoRoleData = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
class KurotatoRoleData
{
    constructor(t, e)
    {
        this.Lo = void 0;
        this.P4e = !1;
        this.dTp = 0;
        this.mTp = 0;
        this.LOe = 0;
        this.xs0 = void 0;
        this.lk0 = void 0;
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
    set HistoryWave(t)
    {
        this.dTp = t
    }
    get HistoryWave()
    {
        return this.dTp
    }
    set HistoryKillNum(t)
    {
        this.mTp = t
    }
    get HistoryKillNum()
    {
        return this.mTp
    }
    get HasHistory()
    {
        return 0 !== this.dTp
    }
    get HasArchived()
    {
        return void 0 !== this.xs0
    }
    set ArchivedData(t)
    {
        this.xs0 = t
    }
    get ArchivedData()
    {
        return this.xs0
    }
    get HasHandBookRedDot()
    {
        return !(!this.IsUnLock || 0 === this.ConditionId) && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.LOe, 0, 1; this.Id, 0)
    }
    ReadHandBookRedDot(t = !0)
    {
        this.IsUnLock && this.HasHandBookRedDot && (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.LOe, 1; this.Id, 0, 1), t) && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.LOe), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRefreshKurotatoRoleRedDot))
    }
    get HasRoleSelectRedDot()
    {
        return !(!this.IsUnLock || 0 === this.ConditionId) && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.LOe, 0, 5; this.Id, 0)
    }
    ReadRoleSelectRedDot()
    {
        this.IsUnLock && this.HasRoleSelectRedDot && ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.LOe, 5; this.Id, 0, 1)
    }
    get NeedPlayUnlockAnim()
    {
        return !(!this.IsUnLock || 0 === this.ConditionId) && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.LOe, 0, 6; this.Id, 0)
    }
    MarkUnlockAnimPlayed()
    {
        this.NeedPlayUnlockAnim && ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.LOe, 6; this.Id, 0, 1)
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
    get RealRoleId()
    {
        return ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(this.Id).GetDataId()
    }
    get RealRoleSkinId()
    {
        return ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(this.Id).GetRoleSkinId()
    }
    get InitItemIds()
    {
        return void 0 === this.lk0 && (this.lk0 = this.Lo.InitItemIds.filter(t => 2 === ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(t)?.Type));
        this.lk0
    }
    get InitWeaponIds()
    {
        return this.Lo.InitWeaponIds
    }
    get ConditionId()
    {
        return this.Lo.UnlockConditionId
    }
    get JumpLevelId()
    {
        return this.Lo.JumpLevelId
    }
    get SortId()
    {
        return this.Lo.SortId
    }
}
exports.KurotatoRoleData = KurotatoRoleData;
//# sourceMappingURL=KurotatoRoleData.js.map
