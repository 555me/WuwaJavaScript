"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialSkillAimisi = exports.AIMISI_MORPH_EXPLORE_SKILL_ID = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil");
RouletteController_1 = require("../../../../../../Module/Roulette/RouletteController");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
CharacterBuffIds_1 = require("../../Abilities/CharacterBuffIds");
SpecialSkillMorphBase_1 = require("./SpecialSkillMorphBase");
AIMISI_SPECIAL_CONFIG = "/Game/Aki/Character/Role/FemaleM/Aimisi/Data/DA_AimisiSpecialConfig.DA_AimisiSpecialConfig";
exports.AIMISI_MORPH_EXPLORE_SKILL_ID = 121001;
class SpecialSkillAimisi extends SpecialSkillMorphBase_1.SpecialSkillMorphBase
{

    constructor()
    {

        super(...arguments);
        this.EIe = void 0;
        this.epm = void 0;
        this.tpm = void 0;
        this.fvC = !1;
        this.xie = (e, i) =>
        {

            e = e.Entity?.Id === this.SpecialSkillComponent.Entity.Id;
            i?.Entity?.Id === this.SpecialSkillComponent.Entity.Id ? this.l5g("Aimisi下场", !0) : e && this._5g("Aimisi上场", !0)
        };
        this.OnCharacterMorphTypeChanged = (e, i, t) =>
        {

            this.RefreshNoUpdateMeshes(i), 0 !== i ? this._5g("Aimisi切换到形态二") : this.l5g("Aimisi恢复到形态一")
        };
        this.ipm = (e, i) =>
        {

            if (this.epm?.合轴技能?.Contains(e))
            {

                const t = this.AnimComp.MontageGetPosition();
                ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(this.tpm.Entity, !0, "SpecialSkillAimisi.OnCharBeforeInterrupt", !0);
                e = this.tpm.Entity.GetComponent(225);
                0 === this.MorphComp?.GetMorphType() ? e?.RemoveBuff(CharacterBuffIds_1.buffId.Morph1, -1, "艾弥斯伴生物形态设置") : e?.AddBuff(CharacterBuffIds_1.buffId.Morph1,
                {

                    InstigatorId: this.EIe.GetCreatureDataId(),
                    Reason: "艾弥斯伴生物形态设置"
                });
                this.tpm.Entity.GetComponent(3)?.SetActorLocationAndRotation(this.ActorComp.ActorLocation; this.ActorComp.ActorRotation, "SpecialSkillAimisi.SetActorLocationAndRotation");
                this.tpm.Entity.GetComponent(44)?.BeginSkillAsync(i).then(e =>
                {

                    e && this.tpm.Entity.GetComponent(190)?.MontageSetPosition(t)
                })
            }
        }
    }
    get MorphBuffsConfigKey()
    {

        return "AimisiMorphBuffs"
    }
    get MorphCueIdConfigKey()
    {

        return "AimisiMorphCues"
    }
    get ResetMorphSkillsConfigKey()
    {

        return "AimisiResetMorphSkills"
    }
    get NotResetMorphSkillsConfigKey()
    {

        return "AimisiNotResetMorphSkills"
    }
    get ChangeRoleResetMorphTagsConfigKey()
    {

        return "AimisiChangeRoleResetMorphTags"
    }
    get Morph0SubMeshConfigKey()
    {

        return "AimisiMorph0SubMeshList"
    }
    get Morph1SubMeshConfigKey()
    {

        return "AimisiMorph1SubMeshList"
    }
    OnStart()
    {

        super.OnStart();
        this.AnimComp = this.SpecialSkillComponent.Entity.GetComponent(190);
        this.EIe = this.SpecialSkillComponent.Entity.GetComponent(0);
        this.BuffComp?.SetDeferredCueCreationEnable(!0), EventSystem_1.EventSystem.AddWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1.EEventName.CharBeforeInterruptWithTarget; this.ipm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie), ResourceSystem_1.ResourceSystem.LoadAsync(AIMISI_SPECIAL_CONFIG, UE.BP_AimisiSpecialConfig_C; e =>
        {

            e?.IsValid && (this.epm = e)
        });
        this.tpm = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.SpecialSkillComponent.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantCustom, 1);
        this.tpm?.Valid || CombatLog_1.CombatLog.Error("Skill"; this.SpecialSkillComponent.Entity, "无法找到艾弥斯伴生物")
    }
    OnEnd()
    {

        super.OnEnd();
        this.BuffComp?.SetDeferredCueCreationEnable(!1);
        this.fvC && this.l5g("Aimisi实体销毁", !0), EventSystem_1.EventSystem.RemoveWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1.EEventName.CharBeforeInterruptWithTarget; this.ipm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    _5g(e; i = !1)
    {

        var t = ModelManager_1.ModelManager.ExploreModel;
        t && (i || this.SpecialSkillComponent.Entity.Id === ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.Id) && void 0 !== (i = this.MorphComp?.GetMorphType()) && 0 !== i && (t.CheckNeedChangeSkill(exports.AIMISI_MORPH_EXPLORE_SKILL_ID, 1) && RouletteController_1.RouletteController.ExploreSkillSetRequest(exports.AIMISI_MORPH_EXPLORE_SKILL_ID, void 0, !0); t.SetExploreSkillId(exports.AIMISI_MORPH_EXPLORE_SKILL_ID, 1, e); this.fvC = !0)
    }
    l5g(e; i = !1)
    {

        var t = ModelManager_1.ModelManager.ExploreModel;
        t && (i || this.SpecialSkillComponent.Entity.Id === ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.Id) && (t.ResetExplodeSkillId(1, e); i = t.GetTopLayerExplodeSkillId(), RouletteController_1.RouletteController.ExploreSkillSetRequest(i, void 0, !0); this.fvC = !1)
    }
}
exports.SpecialSkillAimisi = SpecialSkillAimisi;
//# sourceMappingURL=SpecialSkillAimisi.js.map
