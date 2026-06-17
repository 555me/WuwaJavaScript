"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeBossChallengeSwitchItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class RoguelikeBossChallengeSwitchItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.V60 = void 0, this.Uf0 = void 0, this.Df0 = [], this.NOe = 0, this.xf0 = () =>
            new RoguelikeBossChallengePagePointItem, this.Bf0 = () => {
                this.Df0.length <= 1 || (this.NOe = (this.NOe - 1 + this.Df0.length) % this.Df0.length, this.Uf0
                    ?.SelectGridProxy(this.NOe, !0), this.Dst(), this.V60?.(0))
            }, this.kf0 = () => {
                this.Df0.length <= 1 || (this.NOe = (this.NOe + 1) % this.Df0.length, this.Uf0?.SelectGridProxy(
                    this.NOe, !0), this.Dst(), this.V60?.(1))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Bf0],
            [1, this.kf0]
        ]
    }
    OnStart() {
        this.Uf0 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.xf0)
    }
    OnBeforeDestroy() {
        this.V60 = void 0, this.Uf0 = void 0, this.Df0 = []
    }
    SetOnBossChangedCallback(t) {
        this.V60 = t
    }
    RefreshBossList(t) {
        this.Df0 = t, this.NOe = 0, this.qf0(), this.Gf0(), this.Dst()
    }
    SetSelectedIndex(t) {
        t < 0 || t >= this.Df0.length || (this.NOe = t, this.qf0(), this.Uf0?.SelectGridProxy(this.NOe, !0),
            this.Dst())
    }
    GetCurrentIndex() {
        return this.NOe
    }
    GetCurrentBossId() {
        return this.Df0[this.NOe] ?? 0
    }
    qf0() {
        var t = 1 < this.Df0.length;
        this.GetButton(0)
            .RootUIComp.SetUIActive(t), this.GetButton(1)
            .RootUIComp.SetUIActive(t)
    }
    Dst() {
        var t = this.Df0[this.NOe];
        void 0 !== t && (t = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueTowerConfig(t)) &&
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name)
    }
    Gf0() {
        var t = 1 < this.Df0.length;
        this.GetHorizontalLayout(3)
            .RootUIComp.SetUIActive(t), t && (t = this.Df0.map((t, i) => i === this.NOe), this.Uf0
                ?.RefreshByData(t, () => {
                    this.Uf0?.SelectGridProxy(this.NOe, !0)
                }))
    }
}
exports.RoguelikeBossChallengeSwitchItem = RoguelikeBossChallengeSwitchItem;
class RoguelikeBossChallengePagePointItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    Refresh() {
        this.OnDeselected()
    }
    OnSelected() {
        this.GetItem(0)
            .SetUIActive(!0)
    }
    OnDeselected() {
        this.GetItem(0)
            .SetUIActive(!1)
    }
}
//# sourceMappingURL=RoguelikeBossChallengeSwitchItem.js.map
