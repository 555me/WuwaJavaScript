"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerTeamSelectMainPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    WheelTowerRoleSelectPanel_1 = require("./WheelTowerRoleSelectPanel"),
    WheelTowerTeamSelectPanel_1 = require("./WheelTowerTeamSelectPanel"),
    WheelTowerTemplateSelectPanel_1 = require("./WheelTowerTemplateSelectPanel");
class WheelTowerTeamSelectMainPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnSelectModeChange = void 0, this.OnRoleSelect = void 0, this.OnTeamSelect =
            void 0, this.Ivt = void 0, this.Brf = void 0, this.krf = void 0, this.qrf = void 0, this.f9f =
            e => {
                var t = this.Ivt?.GetSelectedGridIndex();
                if (!(void 0 === t || t < 0)) switch (t) {
                    case 0:
                        this.Brf?.RefreshRoleSkillBranch(e);
                        break;
                    case 2:
                        this.qrf?.RefreshRoleSkillBranch(e);
                        break;
                    case 1:
                        this.krf?.Refresh()
                }
            }, this.Orf = () => {
                var e = new TeamTabItem;
                return e.SetToggleClickCallback(this.l6c), e
            }, this.l6c = e => {
                this.Ivt?.SelectGridProxy(e), this.Brf?.SetUiActive(0 === e), this.krf?.SetUiActive(1 === e),
                    this.qrf?.SetUiActive(2 === e);
                let t = void 0;
                switch (e) {
                    case 0:
                        this.Brf?.Refresh(), t = this.Brf.GetFirstRoleId();
                        break;
                    case 1:
                        this.krf?.Refresh();
                        break;
                    case 2:
                        this.qrf?.Refresh(), t = this.qrf.GetFirstRoleId()
                }
                this.OnSelectModeChange?.(e, t ?? 0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.Brf = new WheelTowerRoleSelectPanel_1.WheelTowerRoleSelectPanel, e.push(this.Brf
                .CreateByActorAsync(this.GetItem(2)
                    .GetOwner())), this.krf = new WheelTowerTeamSelectPanel_1.WheelTowerTeamSelectPanel, e.push(
                this.krf.CreateByActorAsync(this.GetItem(3)
                    .GetOwner())), this.qrf = new WheelTowerTemplateSelectPanel_1.WheelTowerTemplateSelectPanel,
            e.push(this.qrf.CreateByActorAsync(this.GetItem(4)
                .GetOwner())), await Promise.all(e), ModelManager_1.ModelManager.RoleSelectModel.ClearData()
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this.f9f),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this.f9f)
    }
    OnAfterHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged, this.f9f),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this
                .f9f)
    }
    OnStart() {
        this.Ivt = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.Orf), this.Ivt
            .RefreshByData(["WheelBattleSelect_Role", "WheelBattleSelect_Team", "WheelBattleSelect_Template"],
            () => {
                this.l6c(0)
            }), this.Brf.OnRoleSelect = e => this.OnRoleSelect?.(e), this.krf.OnTeamSelectCallback = e => this
            .OnTeamSelect?.(e), this.qrf.OnTemplateSelect = e => this.OnRoleSelect?.(e)
    }
    RefreshPanel() {
        var e = this.Ivt.GetSelectedGridIndex();
        if (!(e < 0)) switch (e) {
            case 0:
                this.Brf?.OnlyRefreshScroll();
                break;
            case 2:
                this.qrf?.OnlyRefreshScroll();
                break;
            case 1:
                this.krf?.Refresh()
        }
    }
    GetTabItem(e) {
        return this.Ivt?.GetGridByDisplayIndex(e)
    }
}
exports.WheelTowerTeamSelectMainPanel = WheelTowerTeamSelectMainPanel;
class TeamTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Erf = void 0, this.Bke = e => {
            1 === e && this.Erf?.(this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Bke]
        ]
    }
    OnStart() {
        this.GetItem(2)
            ?.SetUIActive(!1)
    }
    Refresh(e, t, i) {
        this.GetText(1)
            ?.ShowTextNew(e), this.Oei(t)
    }
    SetToggleClickCallback(e) {
        this.Erf = e
    }
    OnSelected(e) {
        this.Oei(!0)
    }
    OnDeselected(e) {
        this.Oei(!1)
    }
    Oei(e) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(e ? 1 : 0, !1)
    }
}
//# sourceMappingURL=WheelTowerTeamSelectMainPanel.js.map
