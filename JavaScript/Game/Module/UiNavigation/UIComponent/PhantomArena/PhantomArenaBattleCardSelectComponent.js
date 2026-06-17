"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleCardSelectComponent = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    PhantomArenaDefine_1 = require("../../../PhantomArena/Battle/PhantomArenaDefine"),
    UiNavigationViewManager_1 = require("../../New/UiNavigationViewManager"),
    PhantomArenaBattleComponentBase_1 = require("./PhantomArenaBattleComponentBase");
class PhantomArenaBattleCardSelectComponent extends PhantomArenaBattleComponentBase_1.PhantomArenaBattleComponentBase {
    OnPress() {
        var e;
        this.Proxy && (this.Proxy.GamepadLogic.IsInCardSelectState ? this.$ku() : (e = ControllerHolder_1
            .ControllerHolder.UiNavigationNewController.GetCurrentNavigationFocusListener()
            ?.GetNavigationComponent()) && ("PhantomArenaOwnHandToggle" === e.GetType() ? this.L7c(e) :
            "PhantomArenaOwnBattleToggle" === e.GetType() && this.A7c(e)))
    }
    async $ku() {
        var e = this.Proxy.GamepadLogic.SelectedCard.Data.Index,
            a = this.Proxy.GamepadLogic.HandIndex,
            t = await this.Proxy.GamepadLogic.PutDownCardToFunctional();
        UiNavigationViewManager_1.UiNavigationViewManager.RefreshCurrentHotKey(), t || (e !==
            PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX ? (t = this.Hku(e), ControllerHolder_1
                .ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(t)) : -1 !== a && (e =
                this.x2u(a), ControllerHolder_1.ControllerHolder.UiNavigationNewController
                .SwitchNavigationFocus(e)))
    }
    async L7c(e) {
        ModelManager_1.ModelManager.UiNavigationModel?.RepeatMove(), await e.TriggerSelectCard() && (e = this
            .Hku(0), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SwitchNavigationFocus(e))
    }
    async A7c(e) {
        ModelManager_1.ModelManager.UiNavigationModel?.RepeatMove(), await e.TriggerSelectCard(),
            UiNavigationViewManager_1.UiNavigationViewManager.RefreshCurrentHotKey()
    }
    Hku(e) {
        var a = ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .GetCurrentNavigationFocusListener()
            ?.GetNavigationGroup();
        if (a) {
            var t = [];
            for (const n of a.ListenerList) "PhantomArenaOwnBattleToggle" === n.GetNavigationComponent()
                .GetType() && t.push(n);
            return t[e]
        }
    }
    x2u(e) {
        var a = ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .GetCurrentNavigationFocusListener()
            ?.GetNavigationGroup();
        if (a) {
            var t = [];
            for (const n of a.ListenerList) "PhantomArenaOwnHandToggle" === n.GetNavigationComponent()
                .GetType() && t.push(n);
            return t[e]
        }
    }
}
exports.PhantomArenaBattleCardSelectComponent = PhantomArenaBattleCardSelectComponent;
//# sourceMappingURL=PhantomArenaBattleCardSelectComponent.js.map
