"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillBranchExtension = exports.FormationSkillBranchToggleHandler = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
CommonRoleSkillBranchSwitchItem_1 = require("../../../RoleUi/RoleSkill/CommonRoleSkillBranchSwitchItem");
FormationNetHandler_1 = require("../../Controller/FormationNetHandler");
class FormationSkillBranchToggleHandler
{
    constructor(t)
    {
        this.gLy = t;
        this.S5g = 0;
        this.Sqv = void 0;
        this.OnRoleSkillBranchChanged = t =>
        {
            t !== this.S5g || !this.Sqv || this.Sqv.IsMulti && !this.Sqv.IsSelf || ((t = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(t)) < 0 ? this.gLy()?.SetUiActive(!1) : (this.Sqv = {
                ...this.Sqv,
                ActiveBranchIndex: t
            }; this.Eqv(this.Sqv)))
        };
        this.SwitchBranchHandler = t =>
        {
            this.S5g <= 0 || FormationNetHandler_1.FormationNetHandler.RequestSwitchSkillBranch(this.S5g, t; t =>
            {
                this.gLy()?.SetActiveBranchIndex(t)
            })
        };
        this.Tqv = t => ConfigManager_1.ConfigManager.FormationConfig.GetSkillBranchIcon(this.S5g, t)
    }
    Refresh(t, e)
    {
        this.S5g = t;
        this.Sqv = e;
        this.Eqv(e)
    }
    Clear()
    {
        this.S5g = 0;
        this.Sqv = void 0;
        this.gLy()?.SetUiActive(!1)
    }
    ApplyLastDto()
    {
        this.Eqv(this.Sqv)
    }
    Eqv(t)
    {
        var e = this.gLy();
        void 0 !== e && (!t || t.IsHiddenByInstSubType ? e.SetUiActive(!1) : (e.SetUiActive(!0); e.SetToggleInteractive(!(t.IsMulti && !t.IsSelf)); e.SetActiveBranchIndex(t.ActiveBranchIndex), e.RefreshIcon(this.Tqv)))
    }
}
exports.FormationSkillBranchToggleHandler = FormationSkillBranchToggleHandler;
class SkillBranchExtension
{
    constructor()
    {
        this.S1a = void 0;
        this.fLy = new FormationSkillBranchToggleHandler(() => this.S1a)
    }
    async OnAttach(t, e)
    {
        t = t.GetSkillBranchToggleItemOwner();
        void 0 !== t && (this.S1a = new FormationRoleSlotSkillBranchToggleItem; this.S1a.SwitchBranchHandler = this.fLy.SwitchBranchHandler, await this.S1a.CreateThenShowByActorAsync(t); this.S1a.SetUiActive(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchChanged; this.fLy.OnRoleSkillBranchChanged), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.fLy.OnRoleSkillBranchChanged))
    }
    OnDetach()
    {
        void 0 !== this.S1a && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged; this.fLy.OnRoleSkillBranchChanged), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.fLy.OnRoleSkillBranchChanged); this.fLy.Clear(); this.S1a = void 0)
    }
    OnRefresh(t)
    {
        void 0 !== this.S1a && this.fLy.Refresh(t.ConfigId, t.SkillBranch)
    }
    OnSlotStartMove()
    {
        this.S1a?.SetUiActive(!1)
    }
    OnSlotStopMove()
    {
        this.fLy.ApplyLastDto()
    }
}
exports.SkillBranchExtension = SkillBranchExtension;
class FormationRoleSlotSkillBranchToggleItem extends CommonRoleSkillBranchSwitchItem_1.CommonRoleSkillBranchSwitchItem
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UISprite], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UISprite], [6, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.OnToggleStateChange]]
    }
    GetBranchToggle()
    {
        return this.GetExtendToggle(0)
    }
    CollectBranchItems()
    {
        return [new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(3); t =>
        {
            this.GetItem(4).SetUIActive(t);
            this.GetSprite(1).SetUIActive(t)
        }), new CommonRoleSkillBranchSwitchItem_1.SkillBranchSwitchItemGroup(this.GetSprite(5); t =>
        {
            this.GetItem(6).SetUIActive(t);
            this.GetSprite(2).SetUIActive(t)
        })]
    }
}
//# sourceMappingURL=SkillBranchExtension.js.map
