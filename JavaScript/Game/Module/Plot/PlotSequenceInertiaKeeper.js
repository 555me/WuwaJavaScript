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
        var t, i, o;
        this.dce || (o = (i = Global_1.Global.BaseCharacter)?.CharacterMovement, i && o && (!!(t = (t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Valid ? t.Entity?.GetComponent(247) : void 0)?.IsOnVehicle && "Motorcycle" === t?.VehicleType || 1 === (t = o.MovementMode) && (i = i.CharacterActorComponent)?.Valid && i.MoveComp && (o = o.Velocity; this.mF0.Set(o.X, o.Y, 0); this.mF0.GetSafeNormal2D(this.gF0); this.gF0.SizeSquared2D() <= 0 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 75, "[PlotSequenceInertiaKeeper] 起始水平速度过小，跳过维持", ["reason", e], ["velocityXY";
this.mF0]) : (this.fF0 = t; this.q8v = i.Entity.Id; this.O8v = i; this.dce = !0; this.UYi = ControllerHolder_1.ControllerHolder.PlotController.AddTick(this.J_), (o = i.Entity.GetComponent(70))?.Valid && (this.CF0 = o.Disable("PlotSequenceInertiaKeeper"); this.F8v = o), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 75, "[PlotSequenceInertiaKeeper] 开始维持角色运动惯性", ["reason", e], ["entityId";
this.q8v], ["velocityXY";
this.mF0], ["inputDirect";
this.gF0], ["movementMode", t], ["inputCompDisabled", void 0 !== this.CF0])))))
    }
    static Stop(e)
    {
        var t, i, o, r;
        this.dce && (this.dce = !1, -1 !== this.UYi && (ControllerHolder_1.ControllerHolder.PlotController.RemoveTick(this.UYi); this.UYi = -1), (i = (t = this.O8v?.Valid ? this.O8v : void 0)?.MoveComp) && (this.Lz.Set(0, 0, 0); i.SetForceSpeed(this.Lz)), t && (this.Lz.Set(0, 0, 0); t.SetInputDirect(this.Lz, !1)), void 0 !== this.CF0 && (this.F8v?.Valid && this.F8v.Enable(this.CF0, "PlotSequenceInertiaKeeper"); this.CF0 = void 0); o = this.fF0; r = this.q8v; this.fF0 = void 0; this.q8v = -1; this.O8v = void 0; this.F8v = void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 75, "[PlotSequenceInertiaKeeper] 停止维持角色运动惯性", ["reason", e], ["entityId", r], ["cachedMovementMode", o], ["velocityCleared", !!i], ["inputDirectCleared", !!t])
    }
}
exports.PlotSequenceInertiaKeeper = PlotSequenceInertiaKeeper, (_a = PlotSequenceInertiaKeeper).UYi = -1;
PlotSequenceInertiaKeeper.dce = !1;
PlotSequenceInertiaKeeper.mF0 = Vector_1.Vector.Create(0, 0, 0);
PlotSequenceInertiaKeeper.gF0 = Vector_1.Vector.Create(0, 0, 0);
PlotSequenceInertiaKeeper.Lz = Vector_1.Vector.Create(0, 0, 0);
PlotSequenceInertiaKeeper.fF0 = void 0;
PlotSequenceInertiaKeeper.CF0 = void 0;
PlotSequenceInertiaKeeper.q8v = -1;
PlotSequenceInertiaKeeper.O8v = void 0;
PlotSequenceInertiaKeeper.F8v = void 0;
PlotSequenceInertiaKeeper.J_ = e =>
{
    var t, i;
    _a.dce && (t = (i = Global_1.Global.BaseCharacter)?.CharacterMovement, i && t ? (i = i.CharacterActorComponent)?.Valid && i.MoveComp && i.Entity.Id === _a.q8v ? void 0 !== _a.fF0 && t.MovementMode !== _a.fF0 ? _a.Stop("MovementMode changed") : (_a.Lz.Set(_a.mF0.X, _a.mF0.Y, t.Velocity.Z), i.MoveComp.SetForceSpeed(_a.Lz); i.SetInputDirect(_a.gF0, !1)) : _a.Stop("Entity changed or invalid") : _a.Stop("BaseCharacter or CharacterMovement invalid"))
};
//# sourceMappingURL=PlotSequenceInertiaKeeper.js.map
