"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UnopenedAreaController = void 0;
const ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
PublicUtil_1 = require("../../Common/PublicUtil");
Global_1 = require("../../Global");
UnopenedAreaCheck_1 = require("./UnopenedAreaCheck");
UnopenedAreaCustomEffect_1 = require("./UnopenedAreaCustomEffect");
UnopenedAreaPullback_1 = require("./UnopenedAreaPullback");
class UnopenedAreaController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.tBe = !PublicUtil_1.PublicUtil.GetIsSilentLogin();
        this.tBe || this.PauseTick(), !0
    }
    static OnTick(e)
    {
        this.tBe && this.mMv?.Tick(e)
    }
    static OnClear()
    {
        return this.gMv.Clear();
        this.fMv.Clear();
        this.oBe.Clear();
        this.poi(), !0
    }
    static SetCheckUnopenedArea(e)
    {
        this.tBe !== e && ((this.tBe = e) ? this.ResumeTick() : this.PauseTick())
    }
    static OnCheckUnopenedArea(e, t, n)
    {
        return !this.tBe || this.oBe.BinTest(e, t, n)
    }
    static AreaCheckInit(e)
    {
        this.oBe.AreaInit(e)
    }
    static AreaCheckStatesChange(e)
    {
        this.oBe.AreaStatesChange(e)
    }
    static OnEnterUnopenedArea()
    {
        var e;
        this.mMv || ((e = this.fMv.QueryBorderConfig()) ? (this.fMv.SetBorderConfig(e); this.mMv = this.fMv) : this.mMv = this.gMv, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeRole; this.xie) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie); this.mMv.OnEnter() ? this.CMv(!0) : this.poi())
    }
    static OnExitUnopenedArea()
    {
        this.mMv && (this.CMv(!1); this.mMv.OnExit(); this.poi())
    }
    static poi()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeRole; this.xie) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie);
        this.mMv = void 0
    }
    static CMv(e)
    {
        var t = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint();
        t && (EventSystem_1.EventSystem.EmitWithTarget(t, EventDefine_1.EEventName.OnEnterOrExitUnopenedArea, e); this.mMv?.ForbidVehicleOnEnter) && EventSystem_1.EventSystem.EmitWithTarget(t, EventDefine_1.EEventName.OnForbidVehicleInUnopenedArea, e)
    }
    static CheckInPullback()
    {
        return this.gMv.GetInPullback
    }
}(exports.UnopenedAreaController = UnopenedAreaController).tBe = !1;
UnopenedAreaController.gMv = new UnopenedAreaPullback_1.UnopenedAreaPullback;
UnopenedAreaController.fMv = new UnopenedAreaCustomEffect_1.UnopenedAreaCustomEffect;
UnopenedAreaController.oBe = new UnopenedAreaCheck_1.UnopenedAreaCheck;
UnopenedAreaController.mMv = void 0;
UnopenedAreaController.xie = (e, t) =>
{
    var n = UnopenedAreaController.mMv;
    n && (n.OnChangeRole(e, t), t?.Valid && (EventSystem_1.EventSystem.EmitWithTarget(t.Entity, EventDefine_1.EEventName.OnEnterOrExitUnopenedArea, !1), n.ForbidVehicleOnEnter) && EventSystem_1.EventSystem.EmitWithTarget(t.Entity, EventDefine_1.EEventName.OnForbidVehicleInUnopenedArea, !1), e?.Valid) && (EventSystem_1.EventSystem.EmitWithTarget(e.Entity, EventDefine_1.EEventName.OnEnterOrExitUnopenedArea, !0), n.ForbidVehicleOnEnter) && EventSystem_1.EventSystem.EmitWithTarget(e.Entity, EventDefine_1.EEventName.OnForbidVehicleInUnopenedArea, !0)
};
//# sourceMappingURL=UnopenedAreaController.js.map
