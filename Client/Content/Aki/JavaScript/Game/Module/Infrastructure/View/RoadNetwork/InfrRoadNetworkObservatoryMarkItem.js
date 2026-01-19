"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrRoadNetworkObservatoryMarkItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class InfrRoadNetworkObservatoryMarkItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Hea = void 0, this.klf = !1, this.aVm = void 0, this.Olf = void 0, this.hVm = () => {
            this.aVm?.()
        }, this.yct = e => {
            "Finish" === e && (this.Olf?.(), this.Olf = void 0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.hVm]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Hea.BindSequenceCloseEvent(this.yct), this.Refresh()
    }
    OnAfterShow() {
        this.klf || this.Hea?.PlayLevelSequenceByName("Start")
    }
    Refresh() {
        this.Kbe(), this._Vm()
    }
    Kbe() {
        ModelManager_1.ModelManager.InfrastructureModel.FireLevel === ConfigManager_1.ConfigManager.InfrastructureConfig.GetMaxLevel() && (this.GetItem(2).SetUIActive(!0), this.GetItem(1).SetUIActive(!0))
    }
    _Vm() {
        var e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetLevelConfigById(ModelManager_1.ModelManager.InfrastructureModel.FireLevel);
        e ? this.GetText(3).ShowTextNew(e.Description) : this.GetText(3).SetUIActive(!1)
    }
    SetOnClickToggleCb(e) {
        this.aVm = e
    }
    SetNeedPlayFinishSeq(e) {
        this.klf = e
    }
    SetSelected(e) {
        this.GetExtendToggle(0).SetToggleState(e ? 1 : 0), e && this.aVm?.()
    }
    ShowMarkFinish(e) {
        this.Hea?.PlayLevelSequenceByName("Finish"), this.Olf = e
    }
    ShowLevelUpSeq() {
        this.Hea?.PlayLevelSequenceByName("LevelUp")
    }
}
exports.InfrRoadNetworkObservatoryMarkItem = InfrRoadNetworkObservatoryMarkItem;
//# sourceMappingURL=InfrRoadNetworkObservatoryMarkItem.js.map