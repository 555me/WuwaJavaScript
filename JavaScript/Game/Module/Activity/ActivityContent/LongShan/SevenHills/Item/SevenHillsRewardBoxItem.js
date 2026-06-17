"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SevenHillsRewardBoxItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    ActivityLongShanController_1 = require("../../ActivityLongShanController"),
    Y_BIAS = 30;
class SevenHillsRewardBoxItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this._7s = void 0, this.ActivityData = void 0, this.lRo = () => {
            switch (this._7s) {
                case 1:
                    this.Zkt(!1);
                    break;
                case 0:
                    this.e2t();
                    break;
                case 2:
                    this.Zkt(!0)
            }
        }, this.e2t = () => {
            var t = this.ActivityData.GetAllAvailableScoreRewardIds();
            0 < t.length && ActivityLongShanController_1.ActivityLongShanController.RequestScoreReward(this
                .ActivityData.Id, t)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIButtonComponent],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UINiagara],
            [8, UE.UINiagara]
        ], this.BtnBindInfo = [
            [1, this.lRo]
        ]
    }
    OnStart() {
        this.GetUiNiagara(7)
            .SetAlpha(0), this.GetUiNiagara(7)
            .SetUIActive(!0), this.GetUiNiagara(8)
            .SetUIActive(!1)
    }
    Refresh(t, e, s) {
        var i = (this.Pe = t)
            .GetState();
        this.GetText(6)
            .SetText(t.Goal.toString()), this.RefreshRewardState(i)
    }
    RefreshRewardState(t) {
        var e = this.GetUiNiagara(8),
            s = (e.SetUIActive(!1), e.Deactivate(), this.GetSprite(2)
                .SetUIActive(1 === t), this.GetSprite(3)
                .SetUIActive(0 === t), this.GetSprite(4)
                .SetUIActive(2 === t), this.GetItem(5)
                .SetUIActive(0 === t), this.ActivityData.GetScoreRewardRelativeProgress(this.Pe.Id));
        this.GetSprite(0)
            .SetFillAmount(s), this.GetUiNiagara(7)
            .SetAlpha(0 === t ? 1 : 0), 0 === this._7s && 2 === t && (e.SetUIActive(!0), e.ActivateSystem(!0)),
            this._7s = t
    }
    Zkt(t) {
        var e = [];
        for (const r of this.Pe.GetPreviewReward()) {
            var s = {
                Id: r[0].ItemId,
                Num: r[1],
                Received: t
            };
            e.push(s)
        }
        var i = {
            RewardLists: e,
            MountItem: this.GetButton(1)
                .RootUIComp,
            PosBias: new UE.Vector(0, Y_BIAS, 0)
        };
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshRewardPopUp, i)
    }
}
exports.SevenHillsRewardBoxItem = SevenHillsRewardBoxItem;
//# sourceMappingURL=SevenHillsRewardBoxItem.js.map
