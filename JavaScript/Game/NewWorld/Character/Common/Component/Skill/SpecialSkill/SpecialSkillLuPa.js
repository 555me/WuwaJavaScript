"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialSkillLuPa = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
SpecialSkillAimingBase_1 = require("./SpecialSkillAimingBase");
class SpecialSkillLuPa extends SpecialSkillAimingBase_1.SpecialSkillAimingBase
{

    constructor()
    {

        super(...arguments);
        this.GSC = 1207601;
        this.Znl = 500;
        this.cBe = void 0;
        this.EIe = void 0;
        this.hBa = void 0;
        this.FSC = 0
    }
    get AimingTagId()
    {

        return -307383857
    }
    get SwitchLockTargetEventName()
    {

        return EventDefine_1.EEventName.SpecialSkillLuPaSwitchLockTarget
    }
    OnStart()
    {

        var i;
        this.cBe = this.SpecialSkillComponent.Entity.GetComponent(45);
        this.EIe = this.SpecialSkillComponent.Entity.GetComponent(0);
        this.hBa = this.cBe?.GetSkill(this.GSC);
        0 === this.FSC && (i = this.hBa?.SkillInfo?.SpecialBuffInCode)?.Num() && (this.FSC = Number(i.Get(0))), super.OnStart()
    }
    LockOn()
    {

        this.LockOnCircle(this.Distance; this.Znl)
    }
    DoOnTargetLocked(i, t)
    {

        i.Entity.GetComponent(187).AddBuff(this.FSC,
        {

            InstigatorId: this.EIe.GetCreatureDataId(),
            Reason: "露帕特殊技能瞄准目标加Buff",
            PreMessageId: this.hBa?.MNc
        })
    }
    DoOnTargetUnlocked(i, t)
    {

        i.Valid && i.Entity.GetComponent(187)?.RemoveBuff(this.FSC, -1, "露帕特殊技能瞄准目标移除Buff"; this.hBa?.MNc)
    }
}
exports.SpecialSkillLuPa = SpecialSkillLuPa;
//# sourceMappingURL=SpecialSkillLuPa.js.map
