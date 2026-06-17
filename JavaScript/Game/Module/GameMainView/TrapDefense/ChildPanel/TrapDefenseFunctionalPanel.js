"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseFunctionalPanel = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class TrapDefenseFunctionalPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.Sequence = void 0, this.TipsItem = void 0, this.U6u = () => {
            ModelManager_1.ModelManager.TrapDefenseModel.OpenViewBdSum()
        }, this.B6u = () => {
            ModelManager_1.ModelManager.TrapDefenseModel?.OpenViewMonster(void 0, 1)
        }, this.k6u = () => {
            ControllerHolder_1.ControllerHolder.TrapDefenseController.OpenPauseView()
        }, this.vK1 = e => {
            "Close" === e && this.TipsItem.SetUIActive(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.U6u],
            [1, this.B6u],
            [2, this.k6u]
        ]
    }
    InitializeTemp() {
        this.TipsItem = this.GetItem(3), this.TipsItem.SetUIActive(!1), this.Sequence = new UiSequencePlayer_1
            .UiSequencePlayer(this.TipsItem), this.Sequence.BindOnEndSequenceEvent(this.vK1), this
            .UpdateBdSumState()
    }
    OnBeforeDestroy() {
        this.Sequence.Clear()
    }
    SetTips(e) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), e), this.TipsItem.SetUIActive(!0), this.Sequence
            .PlaySequencePurely("Start")
    }
    HideTips() {
        this.Sequence.StopSequenceByKey("Start", !1, !0), this.Sequence.PlaySequencePurely("Close")
    }
    UpdateBdSumState() {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstIsRogue();
        this.GetButton(0)
            ?.RootUIComp.SetUIActive(e)
    }
}
exports.TrapDefenseFunctionalPanel = TrapDefenseFunctionalPanel;
//# sourceMappingURL=TrapDefenseFunctionalPanel.js.map
