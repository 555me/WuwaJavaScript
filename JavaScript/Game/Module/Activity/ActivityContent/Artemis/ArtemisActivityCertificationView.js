"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ArtemisActivityCertificationView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
class ArtemisActivityCertificationView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.zWf = !1, this.rag = !1, this.HDe = () => {}, this.AIf = (i, t) => {
            "Sequence_Bottom_In" === t && (this.rag = !0)
        }, this.ZZm = () => {
            this.rag && this.HDe?.()
        }, this.JWf = () => {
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
            [0, this.ZZm]
        ]
    }
    OnStart() {
        this.RootActor?.OnSequencePlayEvent.Bind(this.AIf), this.GetText(6)
            ?.ShowTextNew("Activity_ArtemisChatFixTips_1"), this.GetText(5)
            ?.ShowTextNew("Activity_ArtemisChatFixTips_2"), this.GetText(7)
            ?.ShowTextNew("Activity_ArtemisChatFixTips_3"), this.GetArtText(2)
            ?.SetText("100")
    }
    OnAddEventListener() {
        this.UiViewSequence?.AddSequenceFinishEvent("Fix_Done_02", this.JWf)
    }
    OnRemoveEventListener() {
        this.UiViewSequence.RemoveSequenceFinishEvent("Fix_Done_02", this.JWf)
    }
    OnBeforeShow() {
        var i = this.OpenParam;
        this.rag = !1, this.zWf = i?.IsPlayFixedDone, this.HDe = i?.CallBack, this.zWf ? this.UiViewSequence
            ?.PlaySequence("Fix_Done_02", !0) : this.UiViewSequence?.PlaySequence("Wanring", !0)
    }
}
exports.ArtemisActivityCertificationView = ArtemisActivityCertificationView;
//# sourceMappingURL=ArtemisActivityCertificationView.js.map
