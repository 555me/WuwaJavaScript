"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiSpecialRoleDataLuoSeLa = void 0;
const BattleUiSpecialRoleDataBase_1 = require("./BattleUiSpecialRoleDataBase");
class BattleUiSpecialRoleDataLuoSeLa extends BattleUiSpecialRoleDataBase_1.BattleUiSpecialRoleDataBase
{
    constructor()
    {
        super(...arguments);
        this.Nyv = !1;
        this.Vyv = !1;
        this.Hyv = (t, e) =>
        {
            this.Nyv = e;
            this.jyv()
        };
        this.$yv = (t, e) =>
        {
            this.Vyv = e;
            this.jyv()
        }
    }
    OnInit()
    {
        this.RoleData && (this.RoleData.CheckEnergyTag = !0; this.RoleData.ListenForTagSignificantChanged(293327046; this.Hyv, !0); this.RoleData.ListenForTagSignificantChanged(293749884; this.$yv, !0))
    }
    jyv()
    {
        this.RoleData.SetHasEnergyTag(this.Nyv && !this.Vyv)
    }
}
exports.BattleUiSpecialRoleDataLuoSeLa = BattleUiSpecialRoleDataLuoSeLa;
//# sourceMappingURL=BattleUiSpecialRoleDataLuoSeLa.js.map
