"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerTeamSelectMainPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    WheelTowerRoleSelectPanel_1 = require("./WheelTowerRoleSelectPanel"),
    WheelTowerTeamSelectPanel_1 = require("./WheelTowerTeamSelectPanel"),
    WheelTowerTemplateSelectPanel_1 = require("./WheelTowerTemplateSelectPanel");
class WheelTowerTeamSelectMainPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnSelectModeChange = void 0, this.OnRoleSelect = void 0, this.OnTeamSelect = void 0, this.Ivt = void 0, this.wtf = void 0, this.Ltf = void 0, this.Ptf = void 0, this.Atf = () => {
            var e = new TeamTabItem;
            return e.SetToggleClickCallback(this.l6c), e
        }, this.l6c = e => {
            this.Ivt?.SelectGridProxy(e), this.wtf?.SetUiActive(0 === e), this.Ltf?.SetUiActive(1 === e), this.Ptf?.SetUiActive(2 === e);
            let t = void 0;
            switch (e) {
                case 0:
                    this.wtf?.Refresh(), t = this.wtf.GetFirstRoleId();
                    break;
                case 1:
                    this.Ltf?.Refresh();
                    break;
                case 2:
                    this.Ptf?.Refresh(), t = this.Ptf.GetFirstRoleId()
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
        this.wtf = new WheelTowerRoleSelectPanel_1.WheelTowerRoleSelectPanel, e.push(this.wtf.CreateByActorAsync(this.GetItem(2).GetOwner())), this.Ltf = new WheelTowerTeamSelectPanel_1.WheelTowerTeamSelectPanel, e.push(this.Ltf.CreateByActorAsync(this.GetItem(3).GetOwner())), this.Ptf = new WheelTowerTemplateSelectPanel_1.WheelTowerTemplateSelectPanel, e.push(this.Ptf.CreateByActorAsync(this.GetItem(4).GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.Ivt = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.Atf), this.Ivt.RefreshByData(["WheelBattleSelect_Role", "WheelBattleSelect_Team", "WheelBattleSelect_Template"], () => {
            this.l6c(0)
        }), this.wtf.OnRoleSelect = e => this.OnRoleSelect?.(e), this.Ltf.OnTeamSelectCallback = e => this.OnTeamSelect?.(e), this.Ptf.OnTemplateSelect = e => this.OnRoleSelect?.(e)
    }
    RefreshPanel() {
        var e = this.Ivt.GetSelectedGridIndex();
        if (!(e < 0)) switch (e) {
            case 0:
                this.wtf?.OnlyRefreshScroll();
                break;
            case 2:
                this.Ptf?.OnlyRefreshScroll();
                break;
            case 1:
                this.Ltf?.Refresh()
        }
    }
    GetTabItem(e) {
        return this.Ivt?.GetGridByDisplayIndex(e)
    }
}
exports.WheelTowerTeamSelectMainPanel = WheelTowerTeamSelectMainPanel;
class TeamTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.gtf = void 0, this.Bke = e => {
            1 === e && this.gtf?.(this.GridIndex)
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
        this.GetItem(2)?.SetUIActive(!1)
    }
    Refresh(e, t, i) {
        this.GetText(1)?.ShowTextNew(e), this.Oei(t)
    }
    SetToggleClickCallback(e) {
        this.gtf = e
    }
    OnSelected(e) {
        this.Oei(!0)
    }
    OnDeselected(e) {
        this.Oei(!1)
    }
    Oei(e) {
        this.GetExtendToggle(0)?.SetToggleStateForce(e ? 1 : 0, !1)
    }
}
//# sourceMappingURL=WheelTowerTeamSelectMainPanel.js.map