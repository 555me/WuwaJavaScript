"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsDangoOddsItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    DangoManager_1 = require("../../../Dango/DangoLogic/DangoManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RacingBetsDangoOddsItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Oxc = void 0, this.qxc = void 0, this.kqe = () => {
                this.qxc(this.Oxc)
            }, this.A5e = () => 1 !== this.GetExtendToggle(0)
            ?.GetToggleState(), this.st1 = () => {
                0 === this.Oxc.Odds ? this.GetText(1)
                    .SetText("-") : this.GetText(1)
                    .SetText((this.Oxc.Odds / 100)
                        .toString())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.A5e)
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsDangoOddsUpdate, this.st1)
    }
    Refresh(t, e, s) {
        this.Oxc = t;
        t = DangoManager_1.DangoManager.GetDangoData(this.Oxc.DangoId);
        0 === this.Oxc.Odds ? this.GetText(1)
            .SetText("-") : this.GetText(1)
            .SetText((this.Oxc.Odds / 100)
                .toString());
        const i = this.GetTexture(2);
        this.SetTextureShowUntilLoaded(t.Icon, i, () => {
            i.SetSizeFromTexture()
        });
        t = this.Oxc.IsAbuDango ?? !1;
        this.GetItem(4)
            .SetUIActive(!t), this.GetItem(5)
            .SetUIActive(t), this.Gxc(e)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsDangoOddsUpdate, this.st1)
    }
    RefreshOddsDango(t) {
        this.GetItem(3)
            .SetUIActive(t === this.Oxc.DangoId)
    }
    OnSelected(t) {
        this.Gxc(!0)
    }
    OnDeselected(t) {
        this.Gxc(!1)
    }
    Gxc(t) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(t ? 1 : 0)
    }
    BindClickGearItemCallBack(t) {
        this.qxc = t
    }
}
exports.RacingBetsDangoOddsItem = RacingBetsDangoOddsItem;
//# sourceMappingURL=RacingBetsDangoOddsItem.js.map
