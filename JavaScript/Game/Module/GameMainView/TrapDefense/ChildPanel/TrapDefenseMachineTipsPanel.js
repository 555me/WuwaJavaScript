"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMachineTipsPanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseMachineTipsPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.Sequence = void 0, this.Data = void 0, this.IsMobileRouletteVisible = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    InitializeTemp() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.Sequence.Clear()
    }
    OnBeforeShow() {
        this.Sequence.PlaySequencePurely("Start")
    }
    async OnBeforeHideAsync() {
        var e = new CustomPromise_1.CustomPromise;
        await this.Sequence.PlaySequenceAsync("Close", e)
    }
    OnCheckBattleChildViewPanelShowCondition() {
        return this.YEd
    }
    zEd() {
        this.YEd ? this.ShowBattleChildViewPanel() : this.HideBattleChildViewPanel()
    }
    SetMachineItem(e) {
        var i, t;
        e !== this.Data && (e?.IsBuilding && ([i, t] = e.GetDesc(), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(0), e.GetName()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i, ...
                t), this.Data?.IsBuilding) && this.Sequence.PlaySequencePurely("Switch"), this.Data = e,
            this.zEd())
    }
    RefreshMachineStateByRoulette(e) {
        this.IsMobileRouletteVisible = e, this.zEd()
    }
    get YEd() {
        return !this.IsMobileRouletteVisible && (this.Data?.IsBuilding ?? !1)
    }
}
exports.TrapDefenseMachineTipsPanel = TrapDefenseMachineTipsPanel;
//# sourceMappingURL=TrapDefenseMachineTipsPanel.js.map
