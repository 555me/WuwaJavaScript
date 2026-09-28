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
        this.vgM = void 0;
        this.ygM = (t, e) =>
        {
            this.RoleData && (e ? this.RoleData.SetOverrideRoleHeadIcon(this.vgM) : this.RoleData.SetOverrideRoleHeadIcon(void 0))
        }
    }
    OnInit()
    {
        this.RoleData && (this.vgM = CommonParamById_1.configCommonParamById.GetStringConfig("BlackWhiteFoxHeadIcon"); this.RoleData.ListenForTagSignificantChanged(blackWhiteStateTagId; this.ygM, !0))
    }
}
exports.BattleUiSpecialRoleDataLittleFox = BattleUiSpecialRoleDataLittleFox;
//# sourceMappingURL=BattleUiSpecialRoleDataLittleFox.js.map
