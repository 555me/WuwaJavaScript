"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrialRoleGroupData = void 0;
const ConfigCommon_1 = require("../../../Core/Config/ConfigCommon"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager");
class TrialRoleGroupData {
    constructor(t) {
        this.yBf = void 0, this.SBf = void 0, this.h0i = 0, this.TDf = void 0, this.MBf = void 0, this.yBf = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(t);
        t = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfigsByGroupId(this.yBf.GroupId);
        this.TDf = ConfigCommon_1.ConfigCommon.ToList(t), this.TDf?.sort((t, e) => t.WorldLevel - e.WorldLevel)
    }
    get RealRoleId() {
        return this.yBf?.ParentId ?? 0
    }
    get TrialRoleId() {
        return this.yBf?.Id ?? 0
    }
    get TrialRoleGroupId() {
        return this.yBf?.GroupId ?? 0
    }
    get Status() {
        return this.h0i
    }
    get TrialRoleConfig() {
        return this.yBf
    }
    get TrialRoleData() {
        return this.SBf
    }
    get TrialRoleType() {
        return this.yBf.Type
    }
    SetIsUnlocked(t) {
        this.h0i = t ? 1 : 0, t && !this.SBf && (this.SBf = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(this.TrialRoleId), this.SBf.SetIsVisibleInFormation(!1), this.SBf.SetIsVisibleInRoleSystem(!1)), this.SBf?.SetIsUnlock(t), void 0 !== this.MBf && (this.SBf?.SetIsVisibleInFormation(this.MBf), this.MBf = void 0)
    }
    SetIsVisibleInFormation(t) {
        this.SBf ? this.SBf.SetIsVisibleInFormation(t) : this.MBf = t
    }
    SetIsVisibleInRoleSystem(t) {
        this.SBf?.SetIsVisibleInRoleSystem(t)
    }
    SetActivatedTrialRoleId(t) {
        var e = this.SBf;
        this.yBf = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(t), this.SBf = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(t), e && e !== this.SBf && (e.SetIsVisibleInFormation(!1), e.SetIsVisibleInRoleSystem(!1))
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
        return this.yBf?.WorldLevel ?? 0
    }
    GetNextWorldLevel() {
        if (!this.TDf) return -1;
        let t = this.TDf.findIndex(t => t.Id === this.TrialRoleId) ?? -1;
        return 0 <= t && t + 1 < this.TDf.length ? t = this.TDf[t + 1].WorldLevel : -1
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
        for (const i of this.TDf) {
            if (i.WorldLevel > t) break;
            e = i.Id
        }
        return e
    }
    SetActivatedRoleAttr(t, e) {
        if (this.SBf) {
            var i = this.SBf.GetAttributeData();
            i.ClearRoleBaseAttr();
            for (const r of t) i.SetRoleBaseAttr(r.Z4n, r.e5n);
            i.ClearRoleAddAttr();
            for (const s of e) i.SetRoleAddAttr(s.Z4n, s.e5n)
        }
    }
}
exports.TrialRoleGroupData = TrialRoleGroupData;
//# sourceMappingURL=TrialRoleGroupData.js.map