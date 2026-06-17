"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueInfoSpecialView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../Ui/Base/UiViewSequence"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    RoguelikeSelectSpecialItem_1 = require("./RoguelikeSelectSpecialItem");
class RogueInfoSpecialView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Aho = void 0, this.UiViewSequence = void 0, this.wg0 = (e, i) => {
                e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRoguelikeSpecialConfig(e.ConfigId), i =
                    ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRoguelikeSpecialConfig(i.ConfigId), e =
                    e ? ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguelikeMiraclecreationColorConfig(e
                        .ColorType) : void 0, i = i ? ConfigManager_1.ConfigManager.RoguelikeConfig
                    .GetRoguelikeMiraclecreationColorConfig(i.ColorType) : void 0, e = e?.Sort ?? 0;
                return (i?.Sort ?? 0) - e
            }, this.Pho = () => new RoguelikeSelectSpecialItem_1.RoguelikeSelectSpecialItem(this.xho), this
            .xho = (e, i) => {
                e.SetSelect(!1), UiManager_1.UiManager.OpenView("RoguelikeSpecialDetailView", [i, void 0])
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout]
        ]
    }
    OnBeforeCreateImplement() {
        this.UiViewSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiViewSequence)
    }
    OnStart() {
        this.Aho = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0), this.Pho)
    }
    Refresh(e) {
        e = [...e].sort(this.wg0);
        this.Aho.RefreshByData(e)
    }
}
exports.RogueInfoSpecialView = RogueInfoSpecialView;
//# sourceMappingURL=RogueInfoSpecialView.js.map
