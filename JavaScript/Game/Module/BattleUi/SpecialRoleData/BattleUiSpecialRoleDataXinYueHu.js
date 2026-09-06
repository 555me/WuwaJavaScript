"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiSpecialRoleDataXinYueHu = void 0;
const BattleUiSpecialRoleDataBase_1 = require("./BattleUiSpecialRoleDataBase");
class BattleUiSpecialRoleDataXinYueHu extends BattleUiSpecialRoleDataBase_1.BattleUiSpecialRoleDataBase
{
    constructor()
    {
        super(...arguments);
        this.dcM = !1;
        this.mcM = !1;
        this.gcM = (t, e) =>
        {
            this.dcM = e;
            this.GRv()
        };
        this.fcM = (t, e) =>
        {
            this.mcM = e;
            this.GRv()
        }
    }
    OnInit()
    {
        this.RoleData && (this.RoleData.CheckEnergyTag = !0; this.RoleData.ListenForTagSignificantChanged(9175856; this.gcM, !0); this.RoleData.ListenForTagSignificantChanged(1569250026; this.fcM, !0))
    }
    GRv()
    {
        this.RoleData?.SetHasEnergyTag(this.dcM || this.mcM)
    }
}
exports.BattleUiSpecialRoleDataXinYueHu = BattleUiSpecialRoleDataXinYueHu;
//# sourceMappingURL=BattleUiSpecialRoleDataXinYueHu.js.map
