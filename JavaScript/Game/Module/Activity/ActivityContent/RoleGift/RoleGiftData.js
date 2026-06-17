"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleGiftData = void 0;
const DropPackageById_1 = require("../../../../../Core/Define/ConfigQuery/DropPackageById"),
    RoleGiftConfigByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/RoleGiftConfigByActivityId"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ActivityData_1 = require("../../ActivityData"),
    RoleGiftUtil_1 = require("./RoleGiftUtil");
class RoleGiftData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.VAp = !1, this.bSh = !1, this.HAp = 0, this.JGi = 0, this.jAp = 0, this.$Ap =
            0
    }
    OnInit(e) {
        this.Vi()
    }
    Vi() {
        var e;
        this.bSh || (this.bSh = !0, e = RoleGiftConfigByActivityId_1.configRoleGiftConfigByActivityId.GetConfig(
                this.Id), RoleGiftUtil_1.RoleGiftUtil.Debug("InitConfig", ["roleGiftConfig", e?.DropId]),
            e && (this.HAp = e.DropId, this.WAp(this.HAp), this.$Ap = e.Id))
    }
    WAp(e) {
        if (this.JGi = 0, this.jAp = 0, e) {
            var t = DropPackageById_1.configDropPackageById.GetConfig(e);
            if (t?.DropPreview) {
                var i = ConfigManager_1.ConfigManager.InventoryConfig;
                if (i) {
                    for (const r of t.DropPreview.keys())
                        if (1 === i.GetItemDataTypeByConfigId(r)) return this.JGi = r, this.jAp = RoleGiftData
                            .ukg(r), void RoleGiftUtil_1.RoleGiftUtil.Debug("ResolveRoleIdFromDrop", [
                                "reason", "resolved"
                            ], ["dropId", e], ["roleId", this.JGi], ["roleTrialId", this.jAp]);
                    RoleGiftUtil_1.RoleGiftUtil.Debug("ResolveRoleIdFromDrop", ["reason", "no_role_in_preview"],
                        ["dropId", e])
                } else RoleGiftUtil_1.RoleGiftUtil.Debug("ResolveRoleIdFromDrop", ["reason",
                    "no_inventory_config"
                ], ["dropId", e])
            } else RoleGiftUtil_1.RoleGiftUtil.Debug("ResolveRoleIdFromDrop", ["reason", "no_drop_or_preview"],
                ["dropId", e])
        } else RoleGiftUtil_1.RoleGiftUtil.Debug("ResolveRoleIdFromDrop", ["reason", "empty_dropId"], ["dropId",
            e
        ])
    }
    static ukg(e) {
        return (ConfigManager_1.ConfigManager.GachaConfig?.GetGachaTextureInfo(e))
            ?.TrialId ?? 0
    }
    GetDropId() {
        return this.HAp
    }
    GetRoleId() {
        return this.JGi
    }
    GetRoleTrialId() {
        return this.jAp
    }
    GetRoleGiftConfigId() {
        return this.$Ap
    }
    SetHadGetReward(e) {
        this.VAp = e
    }
    PhraseEx(e) {
        e = e?.Hep;
        e && (this.Vi(), this.VAp = e.jep ?? !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .ActivityViewRefreshCurrent, this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.RefreshCommonActivityRedDot, this.Id))
    }
    GetRewardHadGet() {
        return this.VAp
    }
    CanReceiveReward() {
        var e = this.IsUnLock(),
            t = e && !this.VAp;
        return RoleGiftUtil_1.RoleGiftUtil.Debug("CanReceiveReward", ["activityId", this.Id], ["isUnLock", e], [
            "rewardHadGet", this.VAp
        ], ["canReceive", t]), t
    }
    NeedSplash() {
        return this.CanReceiveReward()
    }
    GetExDataRedPointShowState() {
        return !this.VAp && this.IsUnLock()
    }
    GetExDataFinishShowState() {
        return this.VAp
    }
}
exports.RoleGiftData = RoleGiftData;
//# sourceMappingURL=RoleGiftData.js.map
