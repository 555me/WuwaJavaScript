"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationEditSortMoveComponent = exports.FormationEditSortCancelComponent = exports.FormationEditSortConfirmComponent = exports.FormationEditSortComponent = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
HotKeyComponent_1 = require("./HotKeyComponent");
AXIS_PRESS_THRESHOLD = .7;
AXIS_RELEASE_THRESHOLD = .2;
FIRST_REPEAT_DELAY = 500;
REPEAT_INTERVAL = 200;
class FormationEditSortBaseComponent extends HotKeyComponent_1.HotKeyComponent
{
    constructor(t)
    {
        super(t), ControllerHolder_1.ControllerHolder.FormationEditSortController.AddCustomShieldHotKeyComponentSetData(this.HotKeyMapIndex)
    }
    OnRefreshSelfHotKeyState(t)
    {
        this.SetVisibleMode(2; this.IsVisibleSelf())
    }
}
class FormationEditSortComponent extends FormationEditSortBaseComponent
{
    OnPress(t)
    {
        ControllerHolder_1.ControllerHolder.FormationEditSortController.EnterSortMode()
    }
    IsVisibleSelf()
    {
        return ControllerHolder_1.ControllerHolder.FormationEditSortController.CanEnterSortMode()
    }
}
exports.FormationEditSortComponent = FormationEditSortComponent;
class FormationEditSortConfirmComponent extends FormationEditSortBaseComponent
{
    OnPress(t)
    {
        ControllerHolder_1.ControllerHolder.FormationEditSortController.Confirm()
    }
    IsVisibleSelf()
    {
        return ControllerHolder_1.ControllerHolder.FormationEditSortController.IsSortMode
    }
}
exports.FormationEditSortConfirmComponent = FormationEditSortConfirmComponent;
class FormationEditSortCancelComponent extends FormationEditSortBaseComponent
{
    OnPress(t)
    {
        ControllerHolder_1.ControllerHolder.FormationEditSortController.Cancel()
    }
    IsVisibleSelf()
    {
        return ControllerHolder_1.ControllerHolder.FormationEditSortController.IsSortMode
    }
}
exports.FormationEditSortCancelComponent = FormationEditSortCancelComponent;
class FormationEditSortMoveComponent extends FormationEditSortBaseComponent
{
    constructor()
    {
        super(...arguments);
        this.xsr = 0;
        this.TgM = void 0;
        this.wgM = () =>
        {
            this.TgM = void 0;
            this.RgM() ? (this.LgM(); this.TgM = TimerSystem_1.GameplayTimerSystem.Forever(this.LgM, REPEAT_INTERVAL)) : this.jLg()
        };
        this.LgM = () =>
        {
            this.RgM() ? ControllerHolder_1.ControllerHolder.FormationEditSortController.MoveSort(this.xsr) : this.jLg()
        }
    }
    OnPress(t)
    {
        this.uuu(1 === t.AxisDirection ? -1 : 1)
    }
    OnRelease()
    {
        this.jLg()
    }
    OnInputAxis(t, o)
    {
        t === this.GetAxisName() && ((t = Math.abs(o)) <= AXIS_RELEASE_THRESHOLD ? this.jLg() : t < AXIS_PRESS_THRESHOLD || this.uuu(0 < o ? -1 : 1))
    }
    OnFinishInputAxis()
    {
        this.jLg()
    }
    OnUnRegisterMe()
    {
        this.jLg()
    }
    OnClear()
    {
        this.jLg()
    }
    IsVisibleSelf()
    {
        return ControllerHolder_1.ControllerHolder.FormationEditSortController.IsSortMode
    }
    uuu(t)
    {
        var o = FormationEditSortMoveComponent.PgM;
        o && o !== this || this.xsr !== t && (this.xsr = t, (FormationEditSortMoveComponent.PgM = this).bgM(); this.LgM(); this.RgM()) && (this.TgM = TimerSystem_1.GameplayTimerSystem.Delay(this.wgM, FIRST_REPEAT_DELAY))
    }
    RgM()
    {
        return FormationEditSortMoveComponent.PgM === this && 0 !== this.xsr && this.IsHotKeyActive() && ControllerHolder_1.ControllerHolder.FormationEditSortController.IsSortMode
    }
    jLg()
    {
        this.xsr = 0;
        this.bgM();
        FormationEditSortMoveComponent.PgM === this && (FormationEditSortMoveComponent.PgM = void 0)
    }
    bgM()
    {
        this.TgM && (TimerSystem_1.GameplayTimerSystem.Remove(this.TgM); this.TgM = void 0)
    }
}(exports.FormationEditSortMoveComponent = FormationEditSortMoveComponent).PgM = void 0;
//# sourceMappingURL=FormationEditSortComponent.js.map
