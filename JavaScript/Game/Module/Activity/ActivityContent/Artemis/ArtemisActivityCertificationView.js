"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisActivityCertificationView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
class ArtemisActivityCertificationView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.g5f = !1, this.wQf = !1, this.HDe = () => {}, this.LSf = (i, t) => {
            "Sequence_Bottom_In" === t && (this.wQf = !0)
        }, this.gzm = () => {
            this.wQf && this.HDe?.()
        }, this.C5f = () => {
            this.HDe?.(), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIArtText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.gzm]
        ]
    }
    OnStart() {
        this.RootActor?.OnSequencePlayEvent.Bind(this.LSf), this.GetText(6)?.ShowTextNew("Activity_ArtemisChatFixTips_1"), this.GetText(5)?.ShowTextNew("Activity_ArtemisChatFixTips_2"), this.GetText(7)?.ShowTextNew("Activity_ArtemisChatFixTips_3"), this.GetArtText(2)?.SetText("100")
    }
    OnAddEventListener() {
        this.UiViewSequence?.AddSequenceFinishEvent("Fix_Done_02", this.C5f)
    }
    OnRemoveEventListener() {
        this.UiViewSequence.RemoveSequenceFinishEvent("Fix_Done_02", this.C5f)
    }
    OnBeforeShow() {
        var i = this.OpenParam;
        this.wQf = !1, this.g5f = i?.IsPlayFixedDone, this.HDe = i?.CallBack, this.g5f ? this.UiViewSequence?.PlaySequence("Fix_Done_02", !0) : this.UiViewSequence?.PlaySequence("Wanring", !0)
    }
}
exports.ArtemisActivityCertificationView = ArtemisActivityCertificationView;
//# sourceMappingURL=ArtemisActivityCertificationView.js.map