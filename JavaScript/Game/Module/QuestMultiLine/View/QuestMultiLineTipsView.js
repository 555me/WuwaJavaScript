"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLineTipsView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    QuestMultiLineDefine_1 = require("../QuestMultiLineDefine");
class QuestMultiLineTipsView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Ya0 = 0, this.XJ0 = !1, this.nZ1 = 0, this.sZ1 = !1, this.eTt = () => {
            ControllerHolder_1.ControllerHolder.QuestMultiLineController.OpenQuestMultiLineView(this.Ya0,
                this.XJ0, !1), this.UiViewSequence.PlaySequence("CloseTips", !0)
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
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_QuestBranchIcon");
        await this.SetSpriteAsync(i, this.GetSprite(1), !1)
    }
    OnStart() {
        this.Ya0 = this.OpenParam.TimePointId, this.XJ0 = this.OpenParam.EnableAnimation, this.nZ1 = 0,
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "QuestBranch_OpenTips_Content"), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(4), "QuestBranch_OpenTips_Title"), this.UiViewSequence
            .AddSequenceFinishEvent("StartTips", this.aZ1), this.UiViewSequence.AddSequenceFinishEvent(
                "CloseTips", this.hZ1)
    }
    OnAfterShow() {
        this.UiViewSequence.PlaySequence("StartTips")
    }
    OnTick(i) {
        var t;
        0 !== this.Ya0 && this.sZ1 && (this.nZ1 >= QuestMultiLineDefine_1.TIPS_TIMER_DURATION_MS ? (this
            .UiViewSequence.PlaySequence("CloseTips", !0), this.sZ1 = !1) : (t = this.GetSprite(3), this
            .nZ1 += i, i = Math.max(QuestMultiLineDefine_1.TIPS_TIMER_DURATION_MS - this.nZ1, 0), t
            ?.SetFillAmount(i / QuestMultiLineDefine_1.TIPS_TIMER_DURATION_MS)))
    }
}
exports.QuestMultiLineTipsView = QuestMultiLineTipsView;
//# sourceMappingURL=QuestMultiLineTipsView.js.map
