"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleGuideManager = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    PhantomArenaBattleGuideFactory_1 = require("./PhantomArenaBattleGuideFactory");
class PhantomArenaBattleGuideManager {
    constructor(i) {
        this.Proxy = i, this.E1u = void 0, this.I1u = void 0, this.wBu = !1
    }
    RegisterGuideInterface(i) {
        this.I1u = i
    }
    RegisterBehaviorTreeGuideData(i) {
        var t = i.EnableOperation.Type;
        this.E1u = PhantomArenaBattleGuideFactory_1.PhantomArenaBattleGuideFactory.GetGuideData(t, i), this.wBu = !i
            .IsTheLast, Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "行为引导操作限制", ["Type", t], [
                "HasNextGuide", this.wBu
            ])
    }
    CheckCanExecuteAndShowFailTips(i, ...t) {
        return !this.E1u && !this.wBu || (this.E1u || !this.wBu) && this.E1u.Type === i && !!this.E1u
            .CheckCanExecute(...t) || (this.ShowGuideTips(), !1)
    }
    CheckInGuideAndShowTips() {
        return !!this.InGuiding && (this.ShowGuideTips(), !0)
    }
    FinishCurrentGuide() {
        this.E1u && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "行为引导操作限制完成", ["Type", this.E1u
            .Type
        ], ["HasNextGuide", this.wBu]), this.E1u = void 0, this.I1u) && (this.I1u.FinishCurrentGuide(), this
            .I1u = void 0)
    }
    TryExitCurrentGuide() {
        this.E1u && this.I1u && (this.I1u.ExitCurrentGuide(), this.I1u = void 0)
    }
    TryCacheGuideData(i, ...t) {
        this.E1u && this.E1u.Type === i && this.E1u.CacheGuideData(...t)
    }
    TryFinishGuideByType(i, ...t) {
        this.E1u && this.E1u.Type === i && this.E1u.CheckCanFinishGuide(...t) && this.FinishCurrentGuide()
    }
    get InGuiding() {
        return void 0 !== this.E1u || this.wBu
    }
    ShowGuideTips() {
        this.E1u ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(this.E1u.Tips) : this.wBu &&
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                "Text_BvBPlayerOperationForbidden_Text")
    }
}
exports.PhantomArenaBattleGuideManager = PhantomArenaBattleGuideManager;
//# sourceMappingURL=PhantomArenaBattleGuideManager.js.map
