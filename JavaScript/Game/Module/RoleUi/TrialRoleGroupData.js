"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrialRoleGroupData = void 0;
const ConfigCommon_1 = require("../../../Core/Config/ConfigCommon"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager");
class TrialRoleGroupData {
    constructor(t) {
        this.mNf = void 0, this.fNf = void 0, this.h0i = 0, this.oOf = void 0, this.gNf = void 0, this.mNf = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(t);
        t = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfigsByGroupId(this.mNf.GroupId);
        this.oOf = ConfigCommon_1.ConfigCommon.ToList(t), this.oOf?.sort((t, e) => t.WorldLevel - e.WorldLevel)
    }
    get RealRoleId() {
        return this.mNf?.ParentId ?? 0
    }
    get TrialRoleId() {
        return this.mNf?.Id ?? 0
    }
    get TrialRoleGroupId() {
        return this.mNf?.GroupId ?? 0
    }
    get Status() {
        return this.h0i
    }
    get TrialRoleConfig() {
        return this.mNf
    }
    get TrialRoleData() {
        return this.fNf
    }
    get TrialRoleType() {
        return this.mNf.Type
    }
    SetIsUnlocked(t) {
        this.h0i = t ? 1 : 0, t && !this.fNf && (this.fNf = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(this.TrialRoleId), this.fNf.SetIsVisibleInFormation(!1), this.fNf.SetIsVisibleInRoleSystem(!1)), this.fNf?.SetIsUnlock(t), void 0 !== this.gNf && (this.fNf?.SetIsVisibleInFormation(this.gNf), this.gNf = void 0)
    }
    SetIsVisibleInFormation(t) {
        this.fNf ? this.fNf.SetIsVisibleInFormation(t) : this.gNf = t
    }
    SetIsVisibleInRoleSystem(t) {
        this.fNf?.SetIsVisibleInRoleSystem(t)
    }
    SetActivatedTrialRoleId(t) {
        var e = this.fNf;
        this.mNf = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(t), this.fNf = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(t), e && e !== this.fNf && (e.SetIsVisibleInFormation(!1), e.SetIsVisibleInRoleSystem(!1))
    }
    IsLocked() {
        return 0 === this.h0i
    }
    IsUnlocked() {
        return 1 === this.h0i
    }
    CanUpgrade() {
        return !!this.IsUnlocked() && this.IsReachUpgradeCondition()
    }
    GetCurWorldLevel() {
        return this.mNf?.WorldLevel ?? 0
    }
    GetNextWorldLevel() {
        if (!this.oOf) return -1;
        let t = this.oOf.findIndex(t => t.Id === this.TrialRoleId) ?? -1;
        return 0 <= t && t + 1 < this.oOf.length ? t = this.oOf[t + 1].WorldLevel : -1
    }
    IsMaxLevel() {
        return this.GetNextWorldLevel() < 0
    }
    IsReachUpgradeCondition() {
        var t;
        return !(this.IsMaxLevel() || (t = this.GetNextWorldLevel()) < 0) && t <= ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel
    }
    GetPreviewTrialRoleId() {
        if (this.IsUnlocked()) return this.TrialRoleId;
        var t = ModelManager_1.ModelManager.WorldLevelModel.OriginWorldLevel;
        let e = this.TrialRoleId;
        for (const i of this.oOf) {
            if (i.WorldLevel > t) break;
            e = i.Id
        }
        return e
    }
    SetActivatedRoleAttr(t, e) {
        if (this.fNf) {
            var i = this.fNf.GetAttributeData();
            i.ClearRoleBaseAttr();
            for (const r of t) i.SetRoleBaseAttr(r.Z4n, r.e5n);
            i.ClearRoleAddAttr();
            for (const s of e) i.SetRoleAddAttr(s.Z4n, s.e5n)
        }
    }
}
exports.TrialRoleGroupData = TrialRoleGroupData;
//# sourceMappingURL=TrialRoleGroupData.js.map