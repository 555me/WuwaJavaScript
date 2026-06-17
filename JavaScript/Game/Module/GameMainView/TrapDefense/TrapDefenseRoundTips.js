"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseRoundTips = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils");
class TrapDefenseRoundTips extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.TDe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        this.Data = this.OpenParam, this.GetArtText(0)
            ?.SetText(this.Data.Round.toString());
        var e = ModelManager_1.ModelManager.TrapDefenseModel.GetCurrentBatchData(),
            i = !StringUtils_1.StringUtils.IsBlank(e.WaveWarningTips);
        this.GetItem(1)
            ?.SetUIActive(i), i && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.WaveWarningTips), this
            .tGo()
    }
    OnBeforeDestroy() {
        var e = this.Data?.Callback;
        e && e(), this.cG()
    }
    tGo() {
        this.TDe = TimerSystem_1.TimerSystem.Delay(() => {
            this.TDe = void 0, this.CloseMe()
        }, 3e3)
    }
    cG() {
        this.TDe && (TimerSystem_1.TimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
}
exports.TrapDefenseRoundTips = TrapDefenseRoundTips;
//# sourceMappingURL=TrapDefenseRoundTips.js.map
