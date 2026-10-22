"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoBattleSkillData = void 0;
const InputEnums_1 = require("../../../../Input/InputEnums");
ModelManager_1 = require("../../../../Manager/ModelManager");
BattleSkillDataBase_1 = require("../../Data/BattleSkillDataBase");
class KurotatoBattleSkillData extends BattleSkillDataBase_1.BattleSkillDataBase
{
    constructor(t)
    {
        super();
        this.bSo = !0;
        this.wmo = void 0;
        this.ESo = void 0;
        this.SSo = void 0;
        this.sDe = void 0;
        this.TSo = void 0;
        this.LSo = void 0;
        this.wmo = t
    }
    OnInitData()
    {
        var t;
        this.wmo && (this.sDe = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity; this.sDe && (t = this.sDe.Entity; this.LSo = t.GetComponent(230); this.TSo = t.GetComponent(46)); this.ESo = this.TSo.GetSkillInfo(this.wmo); this.SSo = this.LSo?.GetGroupSkillCdInfo(this.wmo))
    }
    RefreshSkillCd()
    {
        if (this.LSo)
        {
            var t = this.GetGroupSkillCdInfo();
            if (!t || t.RemainingCount <= 0) return void(this.bSo = !1)
        }
        this.bSo = !0
    }
    GetSkillId()
    {
        return this.wmo
    }
    GetSkillTexturePath()
    {
        return this.ESo?.SkillIcon?.AssetPathName.toString()
    }
    GetActionType()
    {
        return InputEnums_1.EInputAction.闪避
    }
    GetButtonType()
    {
        return InputEnums_1.EInputAction.闪避
    }
    IsEnable()
    {
        return this.bSo
    }
    GetGroupSkillCdInfo()
    {
        return this.SSo
    }
    HasCdComponent()
    {
        return !0
    }
    GetSkillRemainingCoolDown()
    {
        return this.SSo ? this.SSo.CurRemainingCd : 0
    }
    IsCdVisible()
    {
        return !0
    }
}
exports.KurotatoBattleSkillData = KurotatoBattleSkillData;
//# sourceMappingURL=KurotatoBattleSkillData.js.map
