"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityBubbleComponent = void 0;
const TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class ActivityBubbleComponent {
    constructor(e, t, i, r) {
        this.mrg = e, this.frg = t, this.grg = i, this.Crg = r, this.Pe = void 0, this.prg = !1
    }
    RefreshBubble(e) {
        this.Pe = e;
        var t = ModelManager_1.ModelManager.ActivityModel;
        if (e.RedPointShowState) return this.HideBubble(), !1;
        if (e.UpdateImportantBubble(), !e.IsShowImportantBubble || 0 === e.BubbleType) return this.HideBubble(), !1;
        if (3 !== e.BubbleType && t.CheckBubbleHasClicked(e.Id, e.BubbleType)) return this.HideBubble(), !1;
        t = ActivityBubbleComponent.vrg.get(e.BubbleType);
        if (!t) return this.HideBubble(), !1;
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        if (!t) return this.HideBubble(), !1;
        this.ShowBubble(), this.Crg(t, this.frg, !1);
        t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat7(this.L2e(e.BubbleEndShowTime)).CountDownText;
        return t && this.grg.SetText(t), !0
    }
    ShowBubble() {
        this.prg = !0, this.mrg.SetUIActive(!0)
    }
    HideBubble() {
        this.prg = !1, this.mrg.SetUIActive(!1)
    }
    CheckToUpdateBubbleClickState() {
        var e;
        return !(!this.prg || 0 === this.Pe.BubbleType) && (e = ModelManager_1.ModelManager.ActivityModel.CheckBubbleHasClicked(this.Pe.Id, this.Pe.BubbleType), ModelManager_1.ModelManager.ActivityModel.SetBubbleHasClicked(this.Pe.Id, this.Pe.BubbleType), e !== ModelManager_1.ModelManager.ActivityModel.CheckBubbleHasClicked(this.Pe.Id, this.Pe.BubbleType))
    }
    GetIsShowBubble() {
        return this.prg
    }
    L2e(e) {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return Math.max(e - t, 1)
    }
}(exports.ActivityBubbleComponent = ActivityBubbleComponent).vrg = new Map([
    [1, "WhiteTimeIcon"],
    [2, "YellowTimeIcon"],
    [3, "RedTimeIcon"]
]);
//# sourceMappingURL=ActivityBubbleComponent.js.map