"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PanoramicPointUnlockTipsView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    LguiUtil_1 = require("../Util/LguiUtil");
class PanoramicPointUnlockTipsView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.nZ1 = 0, this.sZ1 = !1, this.r1t = CommonParamById_1.configCommonParamById
            .GetFloatConfig("PanoramicPointTipsDuration") * TimeUtil_1.TimeUtil.InverseMillisecond, this.eTt =
            () => {
                const i = {
                    SelectedId: this.OpenParam.ConfigId
                };
                UiManager_1.UiManager.OpenView("HandBookEntranceView", {
                    SelectedTabType: 2
                }, () => {
                    UiManager_1.UiManager.OpenView("GeographyHandBookView", i)
                }), this.UiViewSequence.PlaySequence("CloseTips", !0)
            }, this.aZ1 = () => {
                this.UiViewSequence.PlaySequence("StartAtOnce"), this.sZ1 = !0
            }, this.hZ1 = () => {
                this.sZ1 = !1, this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UIButtonComponent],
            [3, UE.UISprite],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [2, this.eTt]
        ]
    }
    async OnBeforeStartAsync() {
        var i = CommonParamById_1.configCommonParamById.GetStringConfig("PanoramicPointTipsIcon");
        await this.SetSpriteAsync(i, this.GetSprite(1), !1)
    }
    OnStart() {
        this.sZ1 = !1, this.nZ1 = 0;
        var i = CommonParamById_1.configCommonParamById.GetStringConfig("PanoramicPointTipsTitle"),
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), i), CommonParamById_1
                .configCommonParamById.GetStringConfig("PanoramicPointTipsDescription"));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i), this.UiViewSequence.AddSequenceFinishEvent(
            "StartTips", this.aZ1), this.UiViewSequence.AddSequenceFinishEvent("CloseTips", this.hZ1)
    }
    OnAfterShow() {
        this.UiViewSequence.PlaySequence("StartTips")
    }
    OnTick(i) {
        var t;
        this.sZ1 && (this.nZ1 >= this.r1t ? (this.UiViewSequence.PlaySequence("CloseTips", !0), this.sZ1 = !1) :
            (t = this.GetSprite(3), this.nZ1 += i, i = Math.max(this.r1t - this.nZ1, 0), t?.SetFillAmount(
                i / this.r1t)))
    }
}
exports.PanoramicPointUnlockTipsView = PanoramicPointUnlockTipsView;
//# sourceMappingURL=PanoramicPointUnlockTipsView.js.map
