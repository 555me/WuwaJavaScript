"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoRoleGridItem = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class KurotatoRoleGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    constructor() {
        super(...arguments), this.dFe = 0, this.LimitRoleList = [], this.RecommendRoleList = [], this.IsEndlessLevel = !1, this.IsHandBookContext = !1, this.$9l = !1, this.Erf = void 0
    }
    OnStart() {
        this.GetItemGridExtendToggle().bLockStateOnSelect = !0
    }
    OnRefresh(t, i, e) {
        this.dFe = t;
        var s = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData().GetKurotatoRoleData(t),
            o = s.RealRoleId,
            r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(o),
            t = (this.$9l = !s.IsUnLock || 0 < this.LimitRoleList.length && !this.LimitRoleList.includes(t), this.IsHandBookContext ? s.HasHandBookRedDot : s.HasRoleSelectRedDot),
            r = {
                Type: 2,
                Data: r,
                ItemConfigId: o,
                SkinId: s.RealRoleSkinId,
                BottomTextId: s.Name,
                IsShowLock: !s.IsUnLock,
                IsDisable: this.$9l,
                IsRecommendVisible: this.RecommendRoleList.includes(o),
                IsShowArchive: this.IsEndlessLevel && s.HasArchived,
                IsNewVisible: !this.$9l && t
            };
        this.SetUseFixedAsync(!0), this.Apply(r)
    }
    SetToggleClickCallback(t) {
        this.Erf = t
    }
    OnExtendToggleStateChanged(t) {
        1 === t && this.Erf?.(this.dFe)
    }
    OnExtendToggleClicked() {
        this.rfa(), this.IsSelected || this.Erf?.(this.dFe)
    }
    OnSelected(t) {
        this.SetSelected(!0, !0)
    }
    OnDeselected(t) {
        this.SetSelected(!1, !0)
    }
    rfa() {
        var t;
        this.$9l || (t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData().GetKurotatoRoleData(this.dFe), this.IsHandBookContext && t.HasHandBookRedDot ? (t.ReadHandBookRedDot(), this.SetNewVisible(!1)) : !this.IsHandBookContext && t.HasRoleSelectRedDot && (t.ReadRoleSelectRedDot(), this.SetNewVisible(!1)))
    }
}
exports.KurotatoRoleGridItem = KurotatoRoleGridItem;
//# sourceMappingURL=KurotatoRoleGridItem.js.map