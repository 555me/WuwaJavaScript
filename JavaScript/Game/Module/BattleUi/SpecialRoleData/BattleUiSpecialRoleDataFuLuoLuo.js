"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleUiSpecialRoleDataFuLuoLuo = void 0;
const BattleUiSpecialRoleDataBase_1 = require("./BattleUiSpecialRoleDataBase");
class BattleUiSpecialRoleDataFuLuoLuo extends BattleUiSpecialRoleDataBase_1.BattleUiSpecialRoleDataBase
{

    constructor()
    {

        super(...arguments);
        this.Dgd = (t, e) =>
        {

            this.RoleData.SetHasEnergyTag(e)
        }
    }
    OnInit()
    {

        this.RoleData && (this.RoleData.CheckEnergyTag = !0; this.RoleData.ListenForTagSignificantChanged(414280119; this.Dgd, !0))
    }
}
exports.BattleUiSpecialRoleDataFuLuoLuo = BattleUiSpecialRoleDataFuLuoLuo;
//# sourceMappingURL=BattleUiSpecialRoleDataFuLuoLuo.js.map
