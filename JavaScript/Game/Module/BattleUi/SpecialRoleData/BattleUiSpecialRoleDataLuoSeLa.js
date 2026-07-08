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
        this.Wgv = !1;
        this.Kgv = !1;
        this.Qgv = (t, e) =>
        {
            this.Wgv = e;
            this.Xgv()
        };
        this.Ygv = (t, e) =>
        {
            this.Kgv = e;
            this.Xgv()
        }
    }
    OnInit()
    {
        this.RoleData && (this.RoleData.CheckEnergyTag = !0; this.RoleData.ListenForTagSignificantChanged(293327046; this.Qgv, !0); this.RoleData.ListenForTagSignificantChanged(293749884; this.Ygv, !0))
    }
    Xgv()
    {
        this.RoleData.SetHasEnergyTag(this.Wgv && !this.Kgv)
    }
}
exports.BattleUiSpecialRoleDataLuoSeLa = BattleUiSpecialRoleDataLuoSeLa;
//# sourceMappingURL=BattleUiSpecialRoleDataLuoSeLa.js.map
