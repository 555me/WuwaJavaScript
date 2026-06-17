"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseMachineSelectItem = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../../Core/Common/Time"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class TrapDefenseMachineSelectItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Toggle = void 0, this.ToggleClick = void 0, this.Data = void 0, this.Index =
            0, this.CdText = void 0, this.CdSprite = void 0, this.CdTime = 0, this.CdActiveState = !1, this
            .gke = () => {
                return 1 !== this.Toggle.GetToggleState()
            }, this.Yju = i => {
                1 === i && this.ToggleClick(this)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UISprite],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Yju]
        ]
    }
    OnStart() {
        this.CdText = this.GetText(6), this.CdSprite = this.GetSprite(7), this.CdActiveState = !1, this.Toggle =
            this.GetExtendToggle(0), this.Toggle.CanExecuteChange.Bind(this.gke)
    }
    esd(i) {
        this.CdActiveState !== i && (this.CdActiveState = i, this.GetItem(5)
            .SetUIActive(i))
    }
    tsd() {
        var i = (this.CdTime / TimeUtil_1.TimeUtil.InverseMillisecond)
            .toFixed(1);
        this.CdText?.SetText(i)
    }
    isd() {
        this.CdSprite?.SetFillAmount(this.CdTime / this.Data.GetCoolDown())
    }
    Refresh(i) {
        this.Data = i, this.RefreshSelf()
    }
    RefreshSelf() {
        var i = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.IsCanBuildMachine,
            t = this.GetItem(3),
            s = this.GetTexture(1),
            e = this.GetExtendToggle(0);
        t.SetUIActive(!this.Data), s.SetUIActive(!!this.Data), e.SetSelfInteractive(!!this.Data || i), this
            .RefreshCd(), this.RefreshCoin(), this.Data && (t = this.Data.GetIconPath(), this.SetTextureAsync(t,
                s))
    }
    RefreshCoin() {
        var i, t, s = this.GetItem(8);
        this.Data && this.Data.IsBuilding ? (i = ModelManager_1.ModelManager.TrapDefenseModel.BattleData
                .GetGoldNum(), s.SetUIActive(!0), (t = this.GetText(2))
                .SetText(this.Data.GetBuildingCost(!0)
                    .toString()), t.SetChangeColor(i < this.Data.GetBuildingCost(!0), t.changeColor)) : s
            .SetUIActive(!1)
    }
    RefreshCd() {
        this.Data && 0 < this.Data.GetRemainCd() ? (this.CdTime = this.Data.GetRemainCd() * TimeUtil_1.TimeUtil
            .InverseMillisecond, this.esd(0 < this.CdTime), this.tsd(), this.isd()) : (this.CdTime = 0, this
            .esd(!1))
    }
    SetToggleState(i, t = !1) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(i, t)
    }
    Tick(i) {
        !this.Data || this.Data.IsBuilding || this.CdTime <= 0 || (this.CdTime -= i * Time_1.Time.TimeDilation,
            this.esd(0 < this.CdTime), this.tsd(), this.isd())
    }
}
exports.TrapDefenseMachineSelectItem = TrapDefenseMachineSelectItem;
//# sourceMappingURL=TrapDefenseMachineSelectItem.js.map
