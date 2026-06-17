"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueCardObtainItem = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SurvivorsRogueCardScrollItemBase_1 = require("./SurvivorsRogueCardScrollItemBase");
class SurvivorsRogueCardObtainItem extends SurvivorsRogueCardScrollItemBase_1.SurvivorsRogueCardScrollItemBase {
    constructor() {
        super(...arguments), this.GoodData = void 0
    }
    async RefreshAsync(e, a, r) {
        var s = (this.GoodData = e)
            .VTd;
        switch (s.R5n) {
            case "kTd":
                await this.Swd(s, r);
                break;
            case "qTd":
                await this.Mwd(s, r);
                break;
            case "xTd":
                await this.Ewd(s, r);
                break;
            case "UTd":
                await this.Iwd(s, r)
        }
        this.SetSelected(a, !1, !0)
    }
    async Swd(e, a) {
        var r = e.kTd,
            s = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(r.Q6n),
            o = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRoleLv(e.v9n),
            s = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(s.TrialRoleId),
            r = {
                Type: 2,
                Id: r.Q6n,
                IncId: e.w5n,
                Index: a,
                QualityId: o.Quality,
                TitleText: s.GetName(),
                DescId: o.Describe,
                UseToggle: !0,
                IsLevelUp: !0,
                PropertyId: o.PropertyId,
                LvUpCount: o.Level,
                TagVisible: !1
            };
        await this.Apply(r)
    }
    async Mwd(e, a) {
        var r = e.qTd,
            s = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(r.zys),
            o = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeaponLv(e.v9n),
            r = {
                Type: 1,
                Id: r.zys,
                IncId: e.w5n,
                Index: a,
                QualityId: o.Quality,
                TitleId: s.Name,
                DescId: o.Describe,
                UseToggle: !0,
                IsLevelUp: !0,
                PropertyId: o.PropertyId,
                LvUpCount: o.Level,
                TagVisible: !1
            };
        await this.Apply(r)
    }
    async Ewd(e, a) {
        var r = e.v9n,
            s = e.xTd,
            o = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(r),
            i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeaponDefaultEvolve(r),
            r = {
                Type: 1,
                Id: r,
                IncId: e.w5n,
                Index: a,
                QualityId: i.Quality,
                TitleId: o.Name,
                DescId: i.Describe,
                UseToggle: !0,
                TagId: "SurvivorsCard_WeaponLvTag",
                TagParams: [s.F6n.toString()],
                IsLevelUp: !1,
                WeaponBondInfo: !0
            };
        await this.Apply(r)
    }
    async Iwd(e, a) {
        var r = e.v9n,
            s = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsItem(r),
            r = {
                Type: 0,
                Id: r,
                IncId: e.w5n,
                Index: a,
                QualityId: s.Quality,
                TitleId: s.Name,
                DescId: s.Desc,
                UseToggle: !0,
                IsLevelUp: !1
            };
        await this.Apply(r)
    }
    OnSelected(e) {
        this.SetSelected(!0, e)
    }
    OnDeselected(e) {
        this.SetSelected(!1, e)
    }
    GetKey(e, a) {
        return e.VTd.w5n
    }
}
exports.SurvivorsRogueCardObtainItem = SurvivorsRogueCardObtainItem;
//# sourceMappingURL=SurvivorsRogueCardObtainItem.js.map
