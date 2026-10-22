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
        this.WbM = !1;
        this.KbM = !1;
        this.QbM = (t, e) =>
        {
            this.WbM = e;
            this.GRv()
        };
        this.XbM = (t, e) =>
        {
            this.KbM = e;
            this.GRv()
        }
    }
    OnInit()
    {
        this.RoleData && (this.RoleData.CheckEnergyTag = !0; this.RoleData.ListenForTagSignificantChanged(9175856; this.QbM, !0); this.RoleData.ListenForTagSignificantChanged(1569250026; this.XbM, !0))
    }
    GRv()
    {
        this.RoleData?.SetHasEnergyTag(this.WbM || this.KbM)
    }
}
exports.BattleUiSpecialRoleDataXinYueHu = BattleUiSpecialRoleDataXinYueHu;
//# sourceMappingURL=BattleUiSpecialRoleDataXinYueHu.js.map
