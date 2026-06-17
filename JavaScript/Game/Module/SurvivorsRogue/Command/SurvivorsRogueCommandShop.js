"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueCommandShop = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SurvivorsRogueCommandBase_1 = require("./SurvivorsRogueCommandBase");
class SurvivorsRogueCommandShop extends SurvivorsRogueCommandBase_1.SurvivorsRogueCommandBase {
    constructor() {
        super(...arguments), this.StepSize = 1
    }
    ToString() {
        return `[Shop] Count: ${this.Bwd().zTd.length} RefreshCost: ` + this.Bwd()
            .fm1
    }
    Bwd() {
        return this.Data.WTd.XTd
    }
    Back2Fore() {
        this.ViewProxy || this.OpenView("SurvivorsRogueShopView", !1)
    }
    Fore2Back() {}
    OnStartExecute() {
        this.OpenView("SurvivorsRogueShopView", !1)
    }
    OnExecute() {}
    OnFinish() {
        this.RequestCommand([Protocol_1.Aki.Protocol.tbd.Proto_GiveUp])
    }
    OnDelete() {}
    RequestLock(e, r, o) {
        !this.InForeground || this.IsFinished || ControllerHolder_1.ControllerHolder.SurvivorsRogueController
            .RequestDataLock(this.IncId, e, r, e => {
                o?.(e), e && (r ? ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("SurvivorsCard_LockTips") : ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("SurvivorsCard_UnLockTips"))
            })
    }
    GetViewInfo() {
        var e = this.Bwd();
        return {
            DataList: e.zTd,
            RefreshItemId: e.mm1,
            RefreshCost: e.fm1
        }
    }
    IsShopPurchaseAvailable() {
        var e = ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.GetCurrencyCount();
        for (const r of this.Bwd()
                .zTd)
            if (!r.O2s && r.qN_ <= e) return !0;
        return !1
    }
}
exports.SurvivorsRogueCommandShop = SurvivorsRogueCommandShop;
//# sourceMappingURL=SurvivorsRogueCommandShop.js.map
