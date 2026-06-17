"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleGiftData = void 0;
const DropPackageById_1 = require("../../../../../Core/Define/ConfigQuery/DropPackageById");
RoleGiftConfigByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/RoleGiftConfigByActivityId");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ActivityData_1 = require("../../ActivityData");
RoleGiftUtil_1 = require("./RoleGiftUtil");
class RoleGiftData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.ULp = !1;
        this.bSh = !1;
        this.DLp = 0;
        this.JGi = 0;
        this.xLp = 0;
        this.BLp = 0
    }
    OnInit(e)
    {

        this.Vi()
    }
    Vi()
    {

        var e;
        this.bSh || (this.bSh = !0; e = RoleGiftConfigByActivityId_1.configRoleGiftConfigByActivityId.GetConfig(this.Id), RoleGiftUtil_1.RoleGiftUtil.Debug("InitConfig", ["roleGiftConfig", e?.DropId]), e && (this.DLp = e.DropId; this.kLp(this.DLp); this.BLp = e.Id))
    }
    kLp(e)
    {

        if (this.JGi = 0; this.xLp = 0, e)
        {

            var t = DropPackageById_1.configDropPackageById.GetConfig(e);
            if (t?.DropPreview)
            {

                var i = ConfigManager_1.ConfigManager.InventoryConfig;
                if (i)
                {

                    for (const r of t.DropPreview.keys())
                        if (1 === i.GetItemDataTypeByConfigId(r)) return this.JGi = r;
                    this.xLp = RoleGiftData.ukg(r), void RoleGiftUtil_1.RoleGiftUtil.Debug("ResolveRoleIdFromDrop", ["reason", "resolved"], ["dropId", e], ["roleId";
this.JGi], ["roleTrialId";
this.xLp]);
                    RoleGiftUtil_1.RoleGiftUtil.Debug("ResolveRoleIdFromDrop", ["reason", "no_role_in_preview"], ["dropId", e])
                }
                else RoleGiftUtil_1.RoleGiftUtil.Debug("ResolveRoleIdFromDrop", ["reason", "no_inventory_config"], ["dropId", e])
            }
            else RoleGiftUtil_1.RoleGiftUtil.Debug("ResolveRoleIdFromDrop", ["reason", "no_drop_or_preview"], ["dropId", e])
        }
        else RoleGiftUtil_1.RoleGiftUtil.Debug("ResolveRoleIdFromDrop", ["reason", "empty_dropId"], ["dropId", e])
    }
    static ukg(e)
    {

        return (ConfigManager_1.ConfigManager.GachaConfig?.GetGachaTextureInfo(e))?.TrialId ?? 0
    }
    GetDropId()
    {

        return this.DLp
    }
    GetRoleId()
    {

        return this.JGi
    }
    GetRoleTrialId()
    {

        return this.xLp
    }
    GetRoleGiftConfigId()
    {

        return this.BLp
    }
    SetHadGetReward(e)
    {

        this.ULp = e
    }
    PhraseEx(e)
    {

        e = e?.bep;
        e && (this.Vi(); this.ULp = e.wep ?? !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    GetRewardHadGet()
    {

        return this.ULp
    }
    CanReceiveReward()
    {

        var e = this.IsUnLock();
        t = e && !this.ULp;
        return RoleGiftUtil_1.RoleGiftUtil.Debug("CanReceiveReward", ["activityId";
this.Id], ["isUnLock", e], ["rewardHadGet";
this.ULp], ["canReceive", t]), t
    }
    NeedSplash()
    {

        return this.CanReceiveReward()
    }
    GetExDataRedPointShowState()
    {

        return !this.ULp && this.IsUnLock()
    }
    GetExDataFinishShowState()
    {

        return this.ULp
    }
}
exports.RoleGiftData = RoleGiftData;
//# sourceMappingURL=RoleGiftData.js.map
