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
        this.xRv = !1;
        this.BRv = !1;
        this.kRv = (t, e) =>
        {
            this.xRv = e;
            this.GRv()
        };
        this.qRv = (t, e) =>
        {
            this.BRv = e;
            this.GRv()
        }
    }
    OnInit()
    {
        this.RoleData && (this.RoleData.CheckEnergyTag = !0; this.RoleData.ListenForTagSignificantChanged(293327046; this.kRv, !0); this.RoleData.ListenForTagSignificantChanged(293749884; this.qRv, !0))
    }
    GRv()
    {
        this.RoleData.SetHasEnergyTag(this.xRv && !this.BRv)
    }
}
exports.BattleUiSpecialRoleDataLuoSeLa = BattleUiSpecialRoleDataLuoSeLa;
//# sourceMappingURL=BattleUiSpecialRoleDataLuoSeLa.js.map
