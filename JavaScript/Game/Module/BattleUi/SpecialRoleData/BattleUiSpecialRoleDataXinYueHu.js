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
        this.s6M = !1;
        this.a6M = !1;
        this.h6M = (t, e) =>
        {
            this.s6M = e;
            this.GRv()
        };
        this.l6M = (t, e) =>
        {
            this.a6M = e;
            this.GRv()
        }
    }
    OnInit()
    {
        this.RoleData && (this.RoleData.CheckEnergyTag = !0; this.RoleData.ListenForTagSignificantChanged(9175856; this.h6M, !0); this.RoleData.ListenForTagSignificantChanged(1569250026; this.l6M, !0))
    }
    GRv()
    {
        this.RoleData?.SetHasEnergyTag(this.s6M || this.a6M)
    }
}
exports.BattleUiSpecialRoleDataXinYueHu = BattleUiSpecialRoleDataXinYueHu;
//# sourceMappingURL=BattleUiSpecialRoleDataXinYueHu.js.map
