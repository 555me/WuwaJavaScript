"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialSkillRebecca = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
GameplayCueController_1 = require("../../Abilities/GameplayCueSFX/Controller/GameplayCueController");
SpecialSkillAimingBase_1 = require("./SpecialSkillAimingBase");
REBECCA_AIM_MARK_CUE_ID = 1308503001;
class SpecialSkillRebecca extends SpecialSkillAimingBase_1.SpecialSkillAimingBase
{

    constructor()
    {

        super(...arguments);
        this.cBe = void 0;
        this.MIa = 750;
        this.SIa = 400;
        this.cZr = void 0;
        this.NSC = GameplayCueController_1.INVALID_CUE_HANDLE;
        this.VSC = void 0;
        this.HSC = void 0
    }
    get AimingTagId()
    {

        return -884504590
    }
    get SwitchLockTargetEventName()
    {

        return EventDefine_1.EEventName.SpecialSkillRebeccaSwitchLockTarget
    }
    OnStart()
    {

        this.cBe = this.SpecialSkillComponent.Entity.GetComponent(45);
        this.cZr = this.SpecialSkillComponent.Entity.GetComponent(35), super.OnStart()
    }
    OnAimingStart()
    {

        this.cBe && (this.cBe.SkillTarget = void 0; this.cBe.SkillTargetSocket = "");
        this.LockOn()
    }
    LockOn()
    {

        this.LockOnRect(this.Distance; this.MIa; this.SIa)
    }
    DoOnTargetLocked(i, t)
    {

        this.cZr && this.cZr.LockOnSpecifyTarget(i, t);
        this.cBe && this.cZr && (this.cBe.SkillTarget = this.cZr.GetCurrentTarget(); this.cBe.SkillTargetSocket = this.cZr.GetCurrentTargetSocketName());
        this.jSC(i, t)
    }
    DoOnTargetUnlocked(i, t)
    {

        this.cZr && this.cZr.LockOnSpecifyTarget(void 0);
        this.cBe && (this.cBe.SkillTarget = void 0; this.cBe.SkillTargetSocket = "");
        this.$SC()
    }
    jSC(i, t)
    {

        this.$SC();
        i = i.Entity?.GetComponent(23);
        i && (this.HSC = i; this.NSC = i.AddCue(REBECCA_AIM_MARK_CUE_ID); this.NSC !== GameplayCueController_1.INVALID_CUE_HANDLE) && (this.VSC = i.GetCueByHandle(this.NSC); this.VSC) && t && this.VSC.SetSocketAndReattach(t)
    }
    $SC()
    {

        this.HSC && this.NSC !== GameplayCueController_1.INVALID_CUE_HANDLE && this.HSC.RemoveCueByHandle(this.NSC);
        this.NSC = GameplayCueController_1.INVALID_CUE_HANDLE;
        this.VSC = void 0;
        this.HSC = void 0
    }
}
exports.SpecialSkillRebecca = SpecialSkillRebecca;
//# sourceMappingURL=SpecialSkillRebecca.js.map
