"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeAchieveSpecialPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    RoguelikeAchieveSpecialItem_1 = require("./RoguelikeAchieveSpecialItem");
class RoguelikeAchieveSpecialPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Aho = void 0, this.dg0 = void 0, this.HLn = void 0, this.Lg0 = () => {
                this.dg0?.RoguelikeInfo && ControllerHolder_1.ControllerHolder.RoguelikeController
                    .OpenRogueInfoView(this.dg0.RoguelikeInfo, !1, !1, 2)
            }, this.tV_ = () => new RoguelikeAchieveSpecialItem_1.RoguelikeAchieveSpecialItem, this.wg0 = (e,
            i) => {
                e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRoguelikeSpecialConfig(e.GainEntry
                        .ConfigId), i = ConfigManager_1.ConfigManager.RoguelikeConfig
                    ?.GetRoguelikeSpecialConfig(i.GainEntry.ConfigId), e = e ? ConfigManager_1.ConfigManager
                    .RoguelikeConfig.GetRoguelikeMiraclecreationColorConfig(e.ColorType) : void 0, i = i ?
                    ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguelikeMiraclecreationColorConfig(i
                        .ColorType) : void 0, e = e?.Sort ?? 0;
                return (i?.Sort ?? 0) - e
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Lg0]
        ]
    }
    OnStart() {
        this.Aho = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.tV_, this.GetItem(4)
                .GetOwner()), this.SetUiActive(!1), this.GetButton(0)
            ?.SetSelfInteractive(!1), this.flo([])
    }
    OnBeforeDestroy() {
        this.Aho = void 0, this.dg0 = void 0, this.HLn = void 0
    }
    SetViewModel(e) {
        this.HLn = e, this.GetButton(0)
            ?.SetSelfInteractive(void 0 !== this.dg0)
    }
    Refresh(e) {
        (this.dg0 = e)
        ?.HasData ? (e = e.RoguelikeInfo, e = this.bg0(e.SpecialEntryList), this.SetUiActive(!0), this
            .GetButton(0)
            ?.SetSelfInteractive(void 0 !== this.HLn), this.GetText(2)
            .SetText(e.length.toString()), this.flo(e)) : this.SetUiActive(!1)
    }
    flo(e) {
        this.Aho?.RefreshByData(e)
    }
    bg0(e) {
        return e.map(e => ({
                GainEntry: e
            }))
            .sort(this.wg0)
    }
}
exports.RoguelikeAchieveSpecialPanel = RoguelikeAchieveSpecialPanel;
//# sourceMappingURL=RoguelikeAchieveSpecialPanel.js.map
