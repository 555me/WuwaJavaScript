"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewPlayerSupportTrialRoleListItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
class NewPlayerSupportTrialRoleListItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.UIi = void 0, this.sCg = void 0, this.aOf = void 0, this.$Ve = void 0, this.Wvt = () => {
            this.UIi && this.UIi(this, this.aOf.TrialRoleGroupId)
        }, this.Lke = () => !this.sCg || this.sCg(), this.aOf = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Wvt]
        ]
    }
    OnStart() {
        this.$Ve = this.GetExtendToggle(0), this.$Ve.CanExecuteChange.Bind(this.Lke), this.Og(),
            RedDotController_1.RedDotController.BindRedDot("RedDotTrialRoleGroup", this.GetItem(6), void 0, this
                .aOf.TrialRoleGroupId)
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotTrialRoleGroup", this.GetItem(6), this.aOf
            .TrialRoleGroupId)
    }
    Og() {
        var e = this.aOf.IsLocked(),
            t = (this.GetItem(1)
                ?.SetUIActive(!e), this.GetItem(4)
                ?.SetUIActive(!e), this.GetItem(2)
                ?.SetUIActive(e), this.GetItem(5)
                ?.SetUIActive(e), this.GetTexture(3)),
            e = (t.SetChangeColor(e, t.changeColor), ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this
                .aOf.RealRoleId)),
            e = e.FormationRoleCard;
        this.SetTextureByPath(e, t)
    }
    SetSelectCallback(e) {
        this.UIi = e
    }
    SetSelected(e) {
        this.$Ve?.SetToggleState(e ? 1 : 0), e && ModelManager_1.ModelManager.TrialRoleModel
            .SaveTrialRoleUnlockRedDotById(this.aOf.TrialRoleGroupId, !1)
    }
    SelectItem() {
        this.Wvt()
    }
    SetCanSelectCallback(e) {
        this.sCg = e
    }
}
exports.NewPlayerSupportTrialRoleListItem = NewPlayerSupportTrialRoleListItem;
//# sourceMappingURL=NewPlayerSupportTrialRoleListItem.js.map
