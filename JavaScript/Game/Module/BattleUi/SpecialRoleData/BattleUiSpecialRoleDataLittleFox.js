"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiSpecialRoleDataLittleFox = void 0;
const CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
BattleUiSpecialRoleDataBase_1 = require("./BattleUiSpecialRoleDataBase");
blackWhiteStateTagId = -168213637;
class BattleUiSpecialRoleDataLittleFox extends BattleUiSpecialRoleDataBase_1.BattleUiSpecialRoleDataBase
{
    constructor()
    {
        super(...arguments);
        this.EBM = void 0;
        this.IBM = (t, e) =>
        {
            this.RoleData && (e ? this.RoleData.SetOverrideRoleHeadIcon(this.EBM) : this.RoleData.SetOverrideRoleHeadIcon(void 0))
        }
    }
    OnInit()
    {
        this.RoleData && (this.EBM = CommonParamById_1.configCommonParamById.GetStringConfig("BlackWhiteFoxHeadIcon"); this.RoleData.ListenForTagSignificantChanged(blackWhiteStateTagId; this.IBM, !0))
    }
}
exports.BattleUiSpecialRoleDataLittleFox = BattleUiSpecialRoleDataLittleFox;
//# sourceMappingURL=BattleUiSpecialRoleDataLittleFox.js.map
