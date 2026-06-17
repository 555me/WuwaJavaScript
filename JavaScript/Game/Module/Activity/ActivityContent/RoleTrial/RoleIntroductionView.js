"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleIntroductionView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    RoleSkillInputPanel_1 = require("../../../RoleUi/RoleSkill/RoleSkillInputPanel"),
    SimpleGenericLayout_1 = require("../../../Util/Layout/SimpleGenericLayout"),
    RoleSkinTrialController_1 = require("../RoleSkinTrail/RoleSkinTrialController"),
    ActivityRoleTrialController_1 = require("./ActivityRoleTrialController");
class RoleIntroductionView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.Nmo = void 0, this.$be = void 0, this.PDd = void 0, this.ADd =
            void 0, this.DDd = 0, this.pFe = () => {
                this.CloseMe()
            }, this.wrh = () => {
                0 === this.DDd ? this.DDd = 1 : this.DDd = 0, this.zao()
            }, this.UDd = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.pFe]
        ]
    }
    async OnBeforeStartAsync() {
        this.dFe = this.OpenParam, this.DDd = 0, this.$be = new SimpleGenericLayout_1.SimpleGenericLayout(this
            .GetHorizontalLayout(2)), this.Nmo = new RoleSkillInputPanel_1.RoleSkillInputPanel;
        var i = this.GetItem(8)
            .GetOwner();
        await this.Nmo.CreateThenShowByActorAsync(i), this.PDd = new ButtonItem_1.ButtonItem, this.ADd =
            new ButtonItem_1.ButtonItem, await Promise.all([this.PDd.CreateThenShowByActorAsync(this.GetItem(9)
                .GetOwner()), this.ADd.CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner())]), this.PDd.SetFunction(this.wrh), this.ADd.SetFunction(this.UDd), this.ADd
            .SetLocalTextNew("RoleTrialButton3"), await this.RefreshAsync()
    }
    async RefreshAsync() {
        var i = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillInputConfigById(this.dFe),
            t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.dFe);
        if (i && t) {
            i = 0 < i.SkillDescList.length;
            i || (this.DDd = 1);
            const r = this.GetTexture(1);
            r.SetUIActive(!1), this.SetRoleIcon(t.FormationRoleCard, r, this.dFe, void 0, () => {
                    r.SetUIActive(!0)
                }), this.GetText(3)
                .ShowTextNew(t.Name);
            var e = ConfigManager_1.ConfigManager.ElementInfoConfig.GetElementInfo(t.ElementId),
                s = ConfigManager_1.ConfigManager.ElementInfoConfig.GetElementInfoLocalName(e.Name);
            this.GetText(5)
                .SetText(s), this.SetElementIcon(e.Icon, this.GetTexture(4), t.ElementId), this.$be
                .RebuildLayout(t.QualityId), await this.Nmo.RefreshUiAsync(this.dFe, !0, !1), this.PDd
                .SetActive(i), this.zao(), this.C4e()
        }
    }
    zao() {
        var i = 0 === this.DDd ? "RoleTrialButton2" : "RoleTrialButton1";
        this.ADd.SetActive(1 === this.DDd), this.PDd.SetLocalTextNew(i), this.Nmo.SetFeatureActive(0 === this
            .DDd), this.Nmo.SetEmptyActive(0 === this.DDd), this.Nmo.SetTrickActive(1 === this.DDd)
    }
    C4e() {
        let i = "";
        if (!RoleSkinTrialController_1.RoleSkinTrialController.CheckIfInRoleSkinTrialInstance()) {
            var t = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
            for (const s of ActivityRoleTrialController_1.ActivityRoleTrialController
                    .GetCurrentActivityDataList()) {
                var e = s.GetConfigByRoleAndInstance(this.dFe, t);
                if (e) {
                    i = e.InstanceText;
                    break
                }
            }
        }
        StringUtils_1.StringUtils.IsEmpty(i) ? this.GetItem(7)
            .SetUIActive(!1) : (this.GetText(6)
                .ShowTextNew(i), this.GetItem(7)
                .SetUIActive(!0))
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleIntroductionViewHide)
    }
    OnBeforeDestroy() {
        this.A7l()
    }
    A7l() {
        RoleSkinTrialController_1.RoleSkinTrialController.CheckIfInRoleSkinTrialInstance() ?
            RoleSkinTrialController_1.RoleSkinTrialController.RequestRoleSkinTrialUiEndPush() :
            ActivityRoleTrialController_1.ActivityRoleTrialController.PushRoleIntroductionViewDone()
    }
}
exports.RoleIntroductionView = RoleIntroductionView;
//# sourceMappingURL=RoleIntroductionView.js.map
