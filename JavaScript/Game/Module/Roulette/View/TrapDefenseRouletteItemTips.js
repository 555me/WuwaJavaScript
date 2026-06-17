"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseRouletteItemTips = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class TrapDefenseRouletteItemTips extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Sequence = void 0, this.Tips = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText]
        ]
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    async OnBeforeHideAsync() {
        this.Sequence.StopSequenceByKey("UiIn", !1, !0);
        var e = new CustomPromise_1.CustomPromise;
        await this.Sequence.PlaySequenceAsync("UiOut", e)
    }
    OnDestroy() {
        this.Sequence.Clear()
    }
    RefreshTips(e) {
        e ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e), this.SetActive(!0), this.Tips ? this
                .Sequence.PlaySequencePurely("UiSwitch") : this.Sequence.PlaySequencePurely("UiIn")) : this
            .SetActive(!1), this.Tips = e
    }
}
exports.TrapDefenseRouletteItemTips = TrapDefenseRouletteItemTips;
//# sourceMappingURL=TrapDefenseRouletteItemTips.js.map
