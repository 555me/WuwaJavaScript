"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LongTimeToTriggerInScrollComponent = exports.LongTimeToTriggerComponent = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ModelManager_1 = require("../../../Manager/ModelManager");
HotKeyViewDefine_1 = require("../HotKeyViewDefine");
UiNavigationNewController_1 = require("../New/UiNavigationNewController");
HotKeyComponent_1 = require("./HotKeyComponent");
class LongTimeToTriggerComponent extends HotKeyComponent_1.HotKeyComponent
{
    constructor()
    {
        super(...arguments);
        this.vqo = 0;
        this.Mqo = void 0;
        this.Eqo = !1;
        this.Sqo = () =>
        {
            this.vqo += TimerSystem_1.MIN_TIME;
            var e;
            t = this.GetHotKeyConfig();
            let i = 0;
            this.vqo > t.ReleaseFailureTime && (this.yqo(); e = t.LongPressTime; i = (this.vqo - t.ReleaseFailureTime) / e), 1 <= i ? (this.OnHandleLongPressRefresh(i); this.ReleaseWithoutCheck()) : (this.cAm(i); this.eJd(0 < i ? 1 : 0))
        }
    }
    OnPress(e)
    {
        this.Iqo();
        this.Tqo();
        this.OnPressAction()
    }
    OnRelease(e)
    {
        this.vqo >= e.LongPressTime + e.ReleaseFailureTime && this.ClickButton(e.BindButtonTag);
        this.cAm(0);
        this.eJd(0);
        this.Iqo();
        this.OnReleaseAction();
        this.Eqo = !1
    }
    ClickButton(e)
    {
        e === HotKeyViewDefine_1.EXIT_TAG ? UiNavigationNewController_1.UiNavigationNewController.HotKeyCloseView() : UiNavigationNewController_1.UiNavigationNewController.ClickButton(e)
    }
    OnUnRegisterMe()
    {
        this.Iqo()
    }
    Iqo()
    {
        this.Mqo && (TimerSystem_1.GameplayTimerSystem.Remove(this.Mqo); this.Mqo = void 0);
        this.vqo = 0
    }
    Tqo()
    {
        this.Mqo = TimerSystem_1.GameplayTimerSystem.Forever(this.Sqo, TimerSystem_1.MIN_TIME)
    }
    cAm(e)
    {
        this.CurComponent.SetLongPressState(e);
        this.OnHandleLongPressRefresh(e)
    }
    eJd(e)
    {
        6 === this.GetHotKeyConfig().ApplicableType && this.CurComponent.SetLongPressItemAlpha(e)
    }
    yqo()
    {
        if (!this.Eqo)
        {
            this.Eqo = !0;
            var e = ModelManager_1.ModelManager.UiNavigationModel;
            if (e)
                for (const t of e.GetActionHotKeyComponentSet(this.GetActionName())) t.ResetPressState()
        }
    }
    OnPressAction()
    {}
    OnReleaseAction()
    {}
    OnHandleLongPressRefresh(e)
    {}
}
class LongTimeToTriggerInScrollComponent extends(exports.LongTimeToTriggerComponent = LongTimeToTriggerComponent)
{
    OnRefreshSelfHotKeyState(e)
    {
        var t = this.GetBindButtonTag();
        StringUtils_1.StringUtils.IsEmpty(t) || ((e = e.GetActiveListenerByTag(t)) && e.IsInNormalScrollDisplayByGridActor() ? this.SetVisibleMode(2, e.IsListenerActive()) : this.SetVisibleMode(2, !1))
    }
}
exports.LongTimeToTriggerInScrollComponent = LongTimeToTriggerInScrollComponent;
//# sourceMappingURL=LongTimeToTriggerComponent.js.map
