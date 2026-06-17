"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrastructureFireExpPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    numEnum = [1, 2, 3, 4, 5],
    preNumEnum = [11, 12, 13, 14, 15],
    nextNumEnum = [6, 7, 8, 9, 10],
    sequenceName = ["FirstDigit", "SecondDigit", "ThirdDigit", "FourthDigit", "FifthDigit"];
class InfrastructureFireExpPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.hBf = [], this.Hea = void 0, this.B5m = void 0, this.rHf = void 0, this.fFo =
            () => {
                this.B5m?.()
            }, this.yct = e => {
                sequenceName.includes(e) && this.rHf?.()
            }, this.Tct = (e, i) => {
                sequenceName.includes(e) && "On" === i && (i = sequenceName.indexOf(e), e = this.hBf[i], this
                    .GetArtText(numEnum[i])
                    .SetText(e.toString()))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIArtText],
            [2, UE.UIArtText],
            [3, UE.UIArtText],
            [4, UE.UIArtText],
            [5, UE.UIArtText],
            [6, UE.UIArtText],
            [7, UE.UIArtText],
            [8, UE.UIArtText],
            [9, UE.UIArtText],
            [10, UE.UIArtText],
            [11, UE.UIArtText],
            [12, UE.UIArtText],
            [13, UE.UIArtText],
            [14, UE.UIArtText],
            [15, UE.UIArtText],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.fFo]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(16)), this.Hea
            .BindSequenceCloseEvent(this.yct), this.GetItem(16)
            .GetOwner()
            .OnSequencePlayEvent.Bind(this.Tct), this.k5m(0, !0)
    }
    UpdateExp() {
        return this.k5m()
    }
    RefreshExpBeforeRoadBuilt(e) {
        e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigById(e);
        this.k5m(e.FireExpReward, !0)
    }
    k5m(e = 0, i = !1) {
        let t = 10 ** (numEnum.length - 1);
        var n = this.hBf;
        this.hBf = [];
        let s = ModelManager_1.ModelManager.InfrastructureModel.FireExp - e,
            r = 0;
        for (; r < numEnum.length;) {
            var u = Math.floor(s / t);
            this.hBf.push(u), s %= t, t /= 10, r++
        }
        let a = !1,
            h = !(r = 0);
        for (; r < numEnum.length;) {
            var E = this.GetArtText(numEnum[r]),
                m = this.GetArtText(preNumEnum[r]),
                o = this.GetArtText(nextNumEnum[r]),
                l = this.hBf[r];
            (h = h && 0 === l && r < numEnum.length - 1) ? E.SetChangeColor(!0, E.changeColor): E
                .SetChangeColor(!1, E.Color), i && E.SetText(l.toString()), (r < n.length && l !== n[r] || a) &&
                (a = !0, m.SetText(((n[r] + 9) % 10)
                    .toString()), o.SetText(((n[r] + 1) % 10)
                    .toString()), i || this.Hea.PlayLevelSequenceByName(sequenceName[r])), r++
        }
        return a
    }
    SetOnClickHelpCb(e) {
        this.B5m = e
    }
    SetOnDigitSequenceFinishCb(e) {
        this.rHf = e
    }
}
exports.InfrastructureFireExpPanel = InfrastructureFireExpPanel;
//# sourceMappingURL=InfrastructureFireExpPanel.js.map
