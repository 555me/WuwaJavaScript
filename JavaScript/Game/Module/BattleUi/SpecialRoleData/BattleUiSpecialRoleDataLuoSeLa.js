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
        this.gu0 = !1;
        this.fu0 = !1;
        this.Cu0 = (t, e) =>
        {

            this.gu0 = e;
            this.pu0()
        };
        this.vu0 = (t, e) =>
        {

            this.fu0 = e;
            this.pu0()
        }
    }
    OnInit()
    {

        this.RoleData && (this.RoleData.CheckEnergyTag = !0; this.RoleData.ListenForTagSignificantChanged(293327046; this.Cu0, !0); this.RoleData.ListenForTagSignificantChanged(293749884; this.vu0, !0))
    }
    pu0()
    {

        this.RoleData.SetHasEnergyTag(this.gu0 && !this.fu0)
    }
}
exports.BattleUiSpecialRoleDataLuoSeLa = BattleUiSpecialRoleDataLuoSeLa;
//# sourceMappingURL=BattleUiSpecialRoleDataLuoSeLa.js.map
