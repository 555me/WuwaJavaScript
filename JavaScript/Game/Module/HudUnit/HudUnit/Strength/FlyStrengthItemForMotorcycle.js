"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlyStrengthItemForMotorcycle = void 0;
const FlyStrengthItem_1 = require("./FlyStrengthItem");
class FlyStrengthItemForMotorcycle extends FlyStrengthItem_1.FlyStrengthItem {
    constructor() {
        super(...arguments), this.Hpp = (t, s) => {
            s || (this.OnFlyTagChanged(t, !1), this.SetActive(!1))
        }, this.jpp = (t, s) => {
            this.OnFlyTagChanged(t, s)
        }
    }
    GetResourceId() {
        return "UiItem_EnergyMoto"
    }
    OnStart() {
        this.StrengthAttributeId = 17, super.OnStart(), this.OnEnableStrengthItem(this.IsEnableStrengthItem)
    }
    OnAddEntityEvents() {
        var t;
        this.RoleData && (t = this.RoleData.GameplayTagComponent) && (this.ListenForTagAddOrRemove(t, 346080557,
                this.Hpp), t = (this.RoleData.EntityHandle?.Entity?.GetComponent(246))
            ?.VehicleEntity?.GetComponent(221)) && (this.ListenForTagAddOrRemove(t, -1809415382, this.jpp),
            this.ListenForTagAddOrRemove(t, -605460490, this.OnSpeedUpTagChanged), this
            .ListenForTagAddOrRemove(t, 877785120, this.OnLockTagChanged), this.ListenForTagAddOrRemove(t, -
                1419066875, this.OnHideTagChanged), this.IsFlying = t?.HasTag(-1809415382) ?? !1, this
            .IsSpeedUp = t?.HasTag(-605460490) ?? !1, this.IsLock = t?.HasTag(877785120) ?? !1, this
            .IsHideTag = t?.HasTag(-1419066875) ?? !1)
    }
    OnRefreshRoleData() {
        this.RefreshSpeedUp(), this.RefreshLockState(), this.RefreshVisible()
    }
}
exports.FlyStrengthItemForMotorcycle = FlyStrengthItemForMotorcycle;
//# sourceMappingURL=FlyStrengthItemForMotorcycle.js.map
