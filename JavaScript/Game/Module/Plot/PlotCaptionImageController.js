"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotCaptionImageController = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    PlotCaptionImagePanel_1 = require("./PlotView/PlotCaptionImagePanel");
class PlotCaptionImageController extends ControllerBase_1.ControllerBase {
        static async OpenAsync(e, t, o) {
            var i;
            e ? this.lbo ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 74, "[PlotCaptionController] 上一次报幕未结束") :
                (i = new PlotCaptionImagePanel_1.PlotCaptionImagePanel, await (this.lbo = i)
                    .CreateThenShowByResourceIdAsync(e, UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1
                        .ELayerType.CG)), await i.PlaySequenceAsync(o?.UiStartAnimName ?? "Start"), this.aov(t, o)
                    ) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 74,
                    "[PlotCaptionController] OpenAsync 参数缺失", ["uiPrefabId", e])
        }
        static async aov(e, t) {
            this.lbo && (0 < e && await this.yU0(e), await this.lbo.PlaySequenceAsync(t?.UiEndAnimName ?? "Close"),
                this.SU0())
        }
        static async yU0(e) {
            const t = new CustomPromise_1.CustomPromise;
            TimerSystem_1.TimerSystem.Delay(() => {
                t.SetResult(void 0)
            }, e * CommonDefine_1.MILLIONSECOND_PER_SECOND), await t.Promise
        }
        static SU0() {
            this.lbo && (this.lbo.Destroy(), this.lbo = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.ClosePlotCaptionImageView, "PlotCaptionImageView"))
        }
        static OnClear() {
            return this.SU0(), !0
        }
    }(exports.PlotCaptionImageController = PlotCaptionImageController)
    .lbo = void 0;
//# sourceMappingURL=PlotCaptionImageController.js.map
