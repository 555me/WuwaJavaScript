"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleBackgroundMusicSwitchItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class RoleBackgroundMusicSwitchItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.RoleData = void 0, this.fKc = e => {
            void 0 === this.RoleData || this.RoleData.IsTrialRole() || (1 === e ? ControllerHolder_1
                .ControllerHolder.RoleController.RoleOperateSelfBgmRequest(this.RoleData.GetDataId(), !
                    1) : 0 === e && ControllerHolder_1.ControllerHolder.RoleController
                .RoleOperateSelfBgmRequest(this.RoleData.GetDataId(), !0))
        }, this.gKc = e => {
            void 0 !== this.RoleData && this.RoleData.GetDataId() === e && this.Refresh()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UITexture]
        ]
    }
    OnStart() {
        var e = this.GetExtendToggle(0);
        e.SetSelfInteractive(!1), e.SetCanClickWhenDisable(!0), e.OnPointUpCallBack.Bind(this.fKc),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleBackgroundMusicEnabledChanged, this
                .gKc)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleBackgroundMusicEnabledChanged, this.gKc)
    }
    RefreshByRoleData(e) {
        this.RoleData = e, this.Refresh()
    }
    Refresh() {
        var e, t;
        void 0 !== this.RoleData && (this.SetRoleIcon("", this.GetTexture(2), this.RoleData.GetRoleId()), e =
            this.GetExtendToggle(0), t = this.RoleData.GetBackgroundMusicEnabled(), e.SetToggleState(t ? 1 :
                0))
    }
}
exports.RoleBackgroundMusicSwitchItem = RoleBackgroundMusicSwitchItem;
//# sourceMappingURL=RoleBackgroundMusicSwitchItem.js.map
