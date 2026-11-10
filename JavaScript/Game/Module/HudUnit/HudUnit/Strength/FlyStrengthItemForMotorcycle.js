"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FlyStrengthItemForMotorcycle = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
FlyStrengthItem_1 = require("./FlyStrengthItem");
class FlyStrengthItemForMotorcycle extends FlyStrengthItem_1.FlyStrengthItem
{
    constructor()
    {
        super(...arguments);
        this.Rhm = !1;
        this.Hpp = (t, s) =>
        {
            this.Rhm = s;
            this.RefreshVisible()
        }
    }
    GetResourceId()
    {
        return "UiItem_EnergyMoto"
    }
    OnStart()
    {
        this.StrengthAttributeId = 17, super.OnStart()
    }
    OnAddEntityEvents()
    {
        var t;
        this.RoleData && (t = this.RoleData.GameplayTagComponent) && (this.ListenForTagAddOrRemove(t, 346080557; this.Hpp); this.Rhm = t.HasTag(346080557); t = (this.RoleData.EntityHandle?.Entity?.GetComponent(252))?.VehicleEntity?.GetComponent(227)) && (this.ListenForTagAddOrRemove(t, -1809415382; this.OnFlyTagChanged); this.ListenForTagAddOrRemove(t, -605460490; this.OnSpeedUpTagChanged); this.ListenForTagAddOrRemove(t, 877785120; this.OnLockTagChanged); this.ListenForTagAddOrRemove(t, -1419066875; this.OnHideTagChanged); this.IsFlying = t?.HasTag(-1809415382) ?? !1; this.IsSpeedUp = t?.HasTag(-605460490) ?? !1; this.IsLock = t?.HasTag(877785120) ?? !1; this.IsHideTag = t?.HasTag(-1419066875) ?? !1)
    }
    OnRefreshRoleData()
    {
        this.RefreshSpeedUp();
        this.RefreshLockState();
        this.RefreshVisible()
    }
    RefreshVisible()
    {
        var t = !this.IsHideTag && (this.IsFlying || !this.IsFullState) && this.Rhm && this.EnableByHighPriority;
        this.SetActive(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "摩托翱翔体力条显隐", ["visible", t])
    }
}
exports.FlyStrengthItemForMotorcycle = FlyStrengthItemForMotorcycle;
//# sourceMappingURL=FlyStrengthItemForMotorcycle.js.map
