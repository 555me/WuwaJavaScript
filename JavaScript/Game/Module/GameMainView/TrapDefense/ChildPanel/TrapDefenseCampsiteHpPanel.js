"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseCampsiteHpPanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel");
class TrapDefenseCampsiteHpPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.dJu = !1, this.Sequence = void 0, this.vK1 = e => {
            "WarnOut" === e ? this.GetItem(8)
                ?.SetUIActive(!1) : "Hit" !== e && "Treatment" !== e || this.UXu(0)
        }, this.q7u = (e, t) => {
            var i, s = this.GetArtText(6);
            !e && t ? (s.SetText(MathUtils_1.MathUtils.LongToNumber(t.oTs)
                .toString()), this.UXu(0)) : e && t && (e = MathUtils_1.MathUtils.LongToNumber(e.oTs),
                t = MathUtils_1.MathUtils.LongToNumber(t.oTs), (i = this.GetArtText(7))
                .SetUIActive(!0), s.SetText(MathUtils_1.MathUtils.LongToNumber(t)
                    .toString()), e < t ? (i.SetText("+" + (t - e)
                    .toString()), this.UXu(1)) : t < e && (i.SetText((t - e)
                    .toString()), this.UXu(2)))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIArtText],
            [7, UE.UIArtText],
            [8, UE.UIItem],
            [9, UE.UITexture]
        ]
    }
    InitializeTemp() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.Sequence
            .BindOnEndSequenceEvent(this.vK1), this.UXu(0), this.mJu(this.dJu)
    }
    OnShowBattleChildViewPanel(e) {
        var t = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetHealth();
        this.GetArtText(6)
            .SetText(t.toString()), this.GetArtText(7)
            .SetUIActive(!1), ModelManager_1.ModelManager.TrapDefenseModel.BattleData.AddTreeVarUpdateDelegate(
                IQuest_1.ETrapDefenseSystemVarType.Health, this.q7u)
    }
    OnBeforeShow() {
        this.Sequence.PlaySequencePurely("Start")
    }
    async OnBeforeHideAsync() {
        var e = new CustomPromise_1.CustomPromise;
        await this.Sequence.PlaySequenceAsync("Close", e)
    }
    OnHideBattleChildViewPanel() {
        ModelManager_1.ModelManager.TrapDefenseModel.BattleData.RemoveTreeVarUpdateDelegate(IQuest_1
            .ETrapDefenseSystemVarType.Health, this.q7u)
    }
    OnBeforeDestroy() {
        this.Sequence.Clear()
    }
    UXu(e) {
        2 === e ? (this.Sequence.StopSequenceByKey("Treatment", !1, !0), this.Sequence.PlaySequencePurely(
                "Hit")) : 1 === e ? (this.Sequence.StopSequenceByKey("Hit", !1, !0), this.Sequence
                .PlaySequencePurely("Treatment")) : this.GetArtText(7)
            ?.SetUIActive(!1)
    }
    SetWarningItemActive(e) {
        this.dJu !== e && (this.dJu = e, this.mJu(e))
    }
    mJu(e) {
        e ? (this.GetItem(8)
            ?.SetUIActive(!0), this.Sequence.StopSequenceByKey("WarnOut", !1, !0), this.Sequence
            .PlaySequencePurely("Warn")) : (this.Sequence.StopSequenceByKey("Warn", !1, !0), this.Sequence
            .PlaySequencePurely("WarnOut"))
    }
    SetLightItemActive(e) {
        this.GetTexture(9)
            .SetUIActive(e)
    }
}
exports.TrapDefenseCampsiteHpPanel = TrapDefenseCampsiteHpPanel;
//# sourceMappingURL=TrapDefenseCampsiteHpPanel.js.map
