"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorRaceSettlementView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GeneralLogicTreeController_1 = require("../../GeneralLogicTree/GeneralLogicTreeController");
class MotorRaceSettlementView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Nvr = 0, this._Xe = -1, this.cbf = () => {
            this.Nvr = 1, this.CloseMe()
        }, this.dbf = () => {
            this.Nvr = 0, this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.cbf],
            [4, this.dbf]
        ]
    }
    OnBeforeShow() {
        var e = this.OpenParam;
        this._Xe = e.IncId;
        let t = 2;
        e.Score >= e.RankS ? (t = 0, AudioSystem_1.AudioSystem.PostEvent(
                "play_ui_moto_parkour_settlement_level_s")) : e.Score >= e.RankB ? (t = 1, AudioSystem_1
                .AudioSystem.PostEvent("play_ui_moto_parkour_settlement_level_a")) : AudioSystem_1.AudioSystem
            .PostEvent("play_ui_moto_parkour_settlement_level_others"), this.GetItem(0)
            .SetUIActive(0 === t), this.GetItem(1)
            .SetUIActive(1 === t), this.GetItem(2)
            .SetUIActive(2 === t), this.GetItem(5)
            .SetUIActive(0 === t), this.GetItem(6)
            .SetUIActive(1 === t), this.GetItem(7)
            .SetUIActive(2 === t), this.GetText(11)
            .SetText(e.RankS.toString()), this.GetText(12)
            .SetText(e.RankA.toString()), this.GetText(13)
            .SetText(e.RankB.toString()), this.GetText(8)
            ?.SetText(e.Score.toString())
    }
    OnAfterDestroy() {
        this.$Ge(this.Nvr, this._Xe)
    }
    $Ge(e, t) {
        GeneralLogicTreeController_1.GeneralLogicTreeController.OpenSystemBoardResultRequest(e, t)
    }
}
exports.MotorRaceSettlementView = MotorRaceSettlementView;
//# sourceMappingURL=MotorRaceSettlementView.js.map
