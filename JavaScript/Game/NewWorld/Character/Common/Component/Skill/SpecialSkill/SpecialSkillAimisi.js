"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialSkillAimisi = exports.AIMISI_MORPH_EXPLORE_SKILL_ID = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
RouletteController_1 = require("../../../../../../Module/Roulette/RouletteController");
SpecialSkillMorphBase_1 = require("./SpecialSkillMorphBase");
exports.AIMISI_MORPH_EXPLORE_SKILL_ID = 121001;
class SpecialSkillAimisi extends SpecialSkillMorphBase_1.SpecialSkillMorphBase
{
    constructor()
    {
        super(...arguments);
        this.fvC = !1;
        this.xie = (e, i) =>
        {
            e = e.Entity?.Id === this.SpecialSkillComponent.Entity.Id;
            i?.Entity?.Id === this.SpecialSkillComponent.Entity.Id ? this.l5g("Aimisi下场", !0) : e && this._5g("Aimisi上场", !0)
        };
        this.OnCharacterMorphTypeChanged = (e, i, t) =>
        {
            this.RefreshNoUpdateMeshes(i), 0 !== i ? this._5g("Aimisi切换到形态二") : this.l5g("Aimisi恢复到形态一")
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
    GetSubMeshConfigKey(e)
    {
        switch (e)
        {
            case 0:
                return "AimisiMorph0SubMeshList";
            case 1:
                return "AimisiMorph1SubMeshList";
            default:
                return ""
        }
    }
    OnStart()
    {
        super.OnStart();
        this.AnimComp = this.SpecialSkillComponent.Entity.GetComponent(196);
        this.BuffComp?.SetDeferredCueCreationEnable(!0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    OnEnd()
    {
        super.OnEnd();
        this.BuffComp?.SetDeferredCueCreationEnable(!1);
        this.fvC && this.l5g("Aimisi实体销毁", !0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    _5g(e; i = !1)
    {
        var t = ModelManager_1.ModelManager.ExploreModel;
        t && (i || this.SpecialSkillComponent.Entity.Id === ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.Id) && void 0 !== (i = this.MorphComp?.GetMorphType()) && 0 !== i && (t.CheckNeedChangeSkill(exports.AIMISI_MORPH_EXPLORE_SKILL_ID, 2) && RouletteController_1.RouletteController.ExploreSkillSetRequest(exports.AIMISI_MORPH_EXPLORE_SKILL_ID, void 0, !0); t.SetExploreSkillId(exports.AIMISI_MORPH_EXPLORE_SKILL_ID, 2, e); this.fvC = !0)
    }
    l5g(e; i = !1)
    {
        var t = ModelManager_1.ModelManager.ExploreModel;
        t && (i || this.SpecialSkillComponent.Entity.Id === ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity?.Id) && (t.ResetExplodeSkillId(2, e); i = t.GetTopLayerExplodeSkillId(), RouletteController_1.RouletteController.ExploreSkillSetRequest(i, void 0, !0); this.fvC = !1)
    }
}
exports.SpecialSkillAimisi = SpecialSkillAimisi;
//# sourceMappingURL=SpecialSkillAimisi.js.map
