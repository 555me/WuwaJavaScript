"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonKeySettingRowContainerItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    KeySettingViewModel_1 = require("../KeySettingViewModel"),
    CommonKeySettingRowKeyItem_1 = require("./CommonKeySettingRowKeyItem"),
    CommonKeySettingRowTypeItem_1 = require("./CommonKeySettingRowTypeItem");
class CommonKeySettingRowContainerItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.KeySettingRowData = void 0, this.DPi = void 0, this.RPi = void 0, this.UPi =
            t => {
                0 === t ? this.DPi?.SetDetailItemVisible(!1) : this.DPi?.SetDetailItemVisible(!0)
            }, this._ui = () => {
                KeySettingViewModel_1.KeySettingViewModel.HoverKey(this.KeySettingRowData)
            }, this.uui = () => {
                KeySettingViewModel_1.KeySettingViewModel.UnHoverKey(this.KeySettingRowData)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        var t = this.GetExtendToggle(0);
        t?.OnStateChange.Add(this.UPi), t?.OnHover.Add(this._ui), t?.OnUnHover.Add(this.uui), this.SetActive(!0)
    }
    OnBeforeDestroy() {
        this.KeySettingRowData = void 0, this.DPi = void 0, this.RPi = void 0;
        var t = this.GetExtendToggle(0);
        t?.OnStateChange.Remove(this.UPi), t?.OnHover.Remove(this._ui), t?.OnUnHover.Remove(this.uui)
    }
    async Init(t) {
        await Promise.all([this.CreateByActorAsync(t.GetOwner(), void 0, !0), this.PPi(), this.APi()])
    }
    Update(t, e) {
        this.KeySettingRowData = t;
        var i = KeySettingViewModel_1.KeySettingViewModel.InputControllerType;
        switch (t.GetRowType()) {
            case 2:
                this.GetExtendToggle(0)
                    ?.SetSelfInteractive(!0), this.DPi.Refresh(t, i), this.GetItem(2)
                    .SetUIActive(!0), this.GetItem(1)
                    .SetUIActive(!1);
                break;
            case 1:
                this.GetExtendToggle(0)
                    ?.SetSelfInteractive(!1), this.RPi.Refresh(t), this.GetItem(2)
                    .SetUIActive(!1), this.GetItem(1)
                    .SetUIActive(!0)
        }
        this.EUt(t.IsExpandDetail)
    }
    ClearItem() {}
    GetUsingItem(t) {
        switch (t.GetRowType()) {
            case 1:
                return this.GetItem(1)
                    .GetOwner();
            case 2:
                return this.GetItem(2)
                    .GetOwner();
            default:
                return
        }
    }
    async PPi() {
        var t = this.GetItem(2)
            ?.GetOwner();
        t && (this.DPi = new CommonKeySettingRowKeyItem_1.CommonKeySettingRowKeyItem, await this.DPi
            .CreateThenShowByActorAsync(t))
    }
    async APi() {
        var t = this.GetItem(1)
            ?.GetOwner();
        t && (this.RPi = new CommonKeySettingRowTypeItem_1.CommonKeySettingRowTypeItem, await this.RPi
            .CreateThenShowByActorAsync(t))
    }
    EUt(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(t ? 1 : 0)
    }
}
exports.CommonKeySettingRowContainerItem = CommonKeySettingRowContainerItem;
//# sourceMappingURL=CommonKeySettingRowContainerItem.js.map
