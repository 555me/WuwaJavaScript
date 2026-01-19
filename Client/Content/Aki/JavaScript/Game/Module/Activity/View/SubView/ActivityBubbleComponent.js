"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityBubbleComponent = void 0;
const TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class ActivityBubbleComponent {
    constructor(i, t, e, r) {
        this.Xjf = i, this.Yjf = t, this.zjf = e, this.Jjf = r, this.Pe = void 0, this.Zjf = !1, this.$Vm = 0
    }
    RefreshBubble(i) {
        this.Pe = i;
        var t = ModelManager_1.ModelManager.ActivityModel;
        if (i.FinishShowState || i.RedPointShowState) return this.HideBubble(), !1;
        if (!i.CheckIfInOpenTime()) return this.HideBubble(), !1;
        var [e, , r] = t.GetTimeVisibleAndRemainTime(i);
        if (!e || r <= 0) return this.HideBubble(), !1;
        e = ConfigManager_1.ConfigManager.ActivityConfig.GetActivityTimeShow(i.LocalConfig.TimeShowId);
        if (!e) return this.HideBubble(), !1;
        var s = this.L2e(r),
            s = TimeUtil_1.TimeUtil.CalculateRemainingTime(s, 3)?.TimeValue ?? 0;
        if (this.$Vm = t.GetBubbleTypeByTimeInterval(e, s), 0 === this.$Vm) return this.HideBubble(), !1;
        if (3 !== this.$Vm && t.CheckBubbleHasClicked(i.Id, this.$Vm)) return this.HideBubble(), !1;
        e = ActivityBubbleComponent.e$f.get(this.$Vm);
        if (!e) return this.HideBubble(), !1;
        s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        if (!s) return this.HideBubble(), !1;
        this.ShowBubble(), this.Jjf(s, this.Yjf, !1);
        t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat7(this.L2e(r)).CountDownText;
        return t && this.zjf.SetText(t), !0
    }
    ShowBubble() {
        this.Zjf = !0, this.Xjf.SetUIActive(!0)
    }
    HideBubble() {
        this.Zjf = !1, this.Xjf.SetUIActive(!1)
    }
    CheckToUpdateBubbleClickState() {
        var i;
        return !(!this.Zjf || 0 === this.$Vm) && (i = ModelManager_1.ModelManager.ActivityModel.CheckBubbleHasClicked(this.Pe.Id, this.$Vm), ModelManager_1.ModelManager.ActivityModel.SetBubbleHasClicked(this.Pe.Id, this.$Vm), i !== ModelManager_1.ModelManager.ActivityModel.CheckBubbleHasClicked(this.Pe.Id, this.$Vm))
    }
    GetIsShowBubble() {
        return this.Zjf
    }
    L2e(i) {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return Math.max(i - t, 1)
    }
}(exports.ActivityBubbleComponent = ActivityBubbleComponent).e$f = new Map([
    [1, "WhiteTimeIcon"],
    [2, "YellowTimeIcon"],
    [3, "RedTimeIcon"]
]);
//# sourceMappingURL=ActivityBubbleComponent.js.map