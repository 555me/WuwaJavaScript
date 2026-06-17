"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PlotSequenceInertiaKeeper = void 0;
const Log_1 = require("../../../Core/Common/Log");
Vector_1 = require("../../../Core/Utils/Math/Vector");
Global_1 = require("../../Global");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
class PlotSequenceInertiaKeeper
{

    static get Active()
    {

        return this.dce
    }
    static Start(e)
    {

        var t, o, r;
        this.dce || (r = (t = Global_1.Global.BaseCharacter)?.CharacterMovement, t && r && (!!(o = (o = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Valid ? o.Entity?.GetComponent(245) : void 0)?.IsOnVehicle && "Motorcycle" === o?.VehicleType || 1 === (o = r.MovementMode) && (r = r.Velocity; this.Ks0.Set(r.X, r.Y, 0); this.Ks0.GetSafeNormal2D(this.Qs0); this.Qs0.SizeSquared2D() <= 0 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 74, "[PlotSequenceInertiaKeeper] 起始水平速度过小，跳过维持", ["reason", e], ["velocityXY";
this.Ks0]) : (this.Xs0 = o; this.dce = !0; this.UYi = ControllerHolder_1.ControllerHolder.PlotController.AddTick(this.J_), (r = (t.CharacterActorComponent?.Entity)?.GetComponent(69))?.Valid && (this.Ys0 = r.Disable("PlotSequenceInertiaKeeper")), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 74, "[PlotSequenceInertiaKeeper] 开始维持角色运动惯性", ["reason", e], ["velocityXY";
this.Ks0], ["inputDirect";
this.Qs0], ["movementMode", o], ["inputCompDisabled", void 0 !== this.Ys0])))))
    }
    static Stop(e)
    {

        var t, o, r;
        this.dce && (this.dce = !1, -1 !== this.UYi && (ControllerHolder_1.ControllerHolder.PlotController.RemoveTick(this.UYi); this.UYi = -1), (o = (t = Global_1.Global.BaseCharacter?.CharacterActorComponent)?.MoveComp) && (this.Lz.Set(0, 0, 0); o.SetForceSpeed(this.Lz)), t && (this.Lz.Set(0, 0, 0); t.SetInputDirect(this.Lz, !1)), void 0 !== this.Ys0 && ((r = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity?.GetComponent(69))?.Valid && r.Enable(this.Ys0, "PlotSequenceInertiaKeeper"); this.Ys0 = void 0); r = this.Xs0; this.Xs0 = void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 74, "[PlotSequenceInertiaKeeper] 停止维持角色运动惯性", ["reason", e], ["cachedMovementMode", r], ["velocityCleared", !!o], ["inputDirectCleared", !!t])
    }
}
exports.PlotSequenceInertiaKeeper = PlotSequenceInertiaKeeper, (_a = PlotSequenceInertiaKeeper).UYi = -1;
PlotSequenceInertiaKeeper.dce = !1;
PlotSequenceInertiaKeeper.Ks0 = Vector_1.Vector.Create(0, 0, 0);
PlotSequenceInertiaKeeper.Qs0 = Vector_1.Vector.Create(0, 0, 0);
PlotSequenceInertiaKeeper.Lz = Vector_1.Vector.Create(0, 0, 0);
PlotSequenceInertiaKeeper.Xs0 = void 0;
PlotSequenceInertiaKeeper.Ys0 = void 0;
PlotSequenceInertiaKeeper.J_ = e =>
{

    var t, o;
    _a.dce && (o = (t = Global_1.Global.BaseCharacter)?.CharacterMovement, t && o ? void 0 !== _a.Xs0 && o.MovementMode !== _a.Xs0 ? _a.Stop("MovementMode changed") : (_a.Lz.Set(_a.Ks0.X, _a.Ks0.Y, o.Velocity.Z), (o = t.CharacterActorComponent) && o.MoveComp ? (o.MoveComp.SetForceSpeed(_a.Lz); o.SetInputDirect(_a.Qs0, !1)) : _a.Stop("CharacterActorComponent invalid")) : _a.Stop("BaseCharacter or CharacterMovement invalid"))
};
//# sourceMappingURL=PlotSequenceInertiaKeeper.js.map
