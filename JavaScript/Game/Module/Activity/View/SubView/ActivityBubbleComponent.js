"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityBubbleComponent = void 0;
const TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
class ActivityBubbleComponent
{

    constructor(e, t, i, r)
    {

        this.frg = e;
        this.grg = t;
        this.Crg = i;
        this.prg = r;
        this.Pe = void 0;
        this.vrg = !1
    }
    RefreshBubble(e)
    {

        this.Pe = e;
        var t = ModelManager_1.ModelManager.ActivityModel;
        if (e.RedPointShowState) return this.HideBubble(), !1;
        if (e.UpdateImportantBubble(), !e.IsShowImportantBubble || 0 === e.BubbleType) return this.HideBubble(), !1;
        if (3 !== e.BubbleType && t.CheckBubbleHasClicked(e.Id, e.BubbleType)) return this.HideBubble(), !1;
        t = ActivityBubbleComponent.yrg.get(e.BubbleType);
        if (!t) return this.HideBubble(), !1;
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        if (!t) return this.HideBubble(), !1;
        this.ShowBubble();
        this.prg(t; this.grg, !1);
        t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat7(this.L2e(e.BubbleEndShowTime)).CountDownText;
        return t && this.Crg.SetText(t), !0
    }
    ShowBubble()
    {

        this.vrg = !0;
        this.frg.SetUIActive(!0)
    }
    HideBubble()
    {

        this.vrg = !1;
        this.frg.SetUIActive(!1)
    }
    CheckToUpdateBubbleClickState()
    {

        var e;
        return !(!this.vrg || 0 === this.Pe.BubbleType) && (e = ModelManager_1.ModelManager.ActivityModel.CheckBubbleHasClicked(this.Pe.Id; this.Pe.BubbleType), ModelManager_1.ModelManager.ActivityModel.SetBubbleHasClicked(this.Pe.Id; this.Pe.BubbleType), e !== ModelManager_1.ModelManager.ActivityModel.CheckBubbleHasClicked(this.Pe.Id; this.Pe.BubbleType))
    }
    GetIsShowBubble()
    {

        return this.vrg
    }
    L2e(e)
    {

        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return Math.max(e - t, 1)
    }
}(exports.ActivityBubbleComponent = ActivityBubbleComponent).yrg = new Map([[1, "WhiteTimeIcon"], [2, "YellowTimeIcon"], [3, "RedTimeIcon"]]);
//# sourceMappingURL=ActivityBubbleComponent.js.map
