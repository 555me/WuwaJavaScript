"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotSequenceInertiaKeeper = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Vector_1 = require("../../../Core/Utils/Math/Vector");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
SequenceDefine_1 = require("./Sequence/SequenceDefine");
INERTIA_DEBUG_DURATION = 10;
class PlotSequenceInertiaKeeper
{
    static get Active()
    {
        return this.dce
    }
    static Start(e)
    {
        var t, i, r;
        this.dce || (r = (i = Global_1.Global.BaseCharacter)?.CharacterMovement, i && r && (!!(t = (t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity)?.Valid ? t.Entity?.GetComponent(254) : void 0)?.IsOnVehicle && "Motorcycle" === t?.VehicleType || 1 === (t = r.MovementMode) && (i = i.CharacterActorComponent)?.Valid && i.MoveComp && (r = r.Velocity; this.iN0.Set(r.X, r.Y, 0); this.iN0.GetSafeNormal2D(this.rN0); this.rN0.SizeSquared2D() <= 0 ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 75, "[PlotSequenceInertiaKeeper] 起始水平速度过小，跳过维持", ["reason", e], ["velocityXY";
this.iN0]) : (this.oN0 = t; this.ony = i.Entity.Id; this.nny = i; this.dce = !0; this.UYi = ControllerHolder_1.ControllerHolder.PlotController.AddTick(this.J_), (r = i.Entity.GetComponent(71))?.Valid && (this.nN0 = r.Disable("PlotSequenceInertiaKeeper"); this.sny = r), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 75, "[PlotSequenceInertiaKeeper] 开始维持角色运动惯性", ["reason", e], ["entityId";
this.ony], ["velocityXY";
this.iN0], ["inputDirect";
this.rN0], ["movementMode", t], ["inputCompDisabled", void 0 !== this.nN0]); this.TYS(`开始维持 reason=${e} velocityXY=` + this.iN0.ToString(), new UE.LinearColor(0, 1, 0, 1))))))
    }
    static Stop(e)
    {
        var t, i, r, o;
        this.dce && (this.dce = !1, -1 !== this.UYi && (ControllerHolder_1.ControllerHolder.PlotController.RemoveTick(this.UYi); this.UYi = -1), (i = (t = this.nny?.Valid ? this.nny : void 0)?.MoveComp) && (this.Lz.Set(0, 0, 0); i.SetForceSpeed(this.Lz)), t && (this.Lz.Set(0, 0, 0); t.SetInputDirect(this.Lz, !1)), void 0 !== this.nN0 && (this.sny?.Valid && this.sny.Enable(this.nN0, "PlotSequenceInertiaKeeper"); this.nN0 = void 0); r = this.oN0; o = this.ony; this.oN0 = void 0; this.ony = -1; this.nny = void 0; this.sny = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 75, "[PlotSequenceInertiaKeeper] 停止维持角色运动惯性", ["reason", e], ["entityId", o], ["cachedMovementMode", r], ["velocityCleared", !!i], ["inputDirectCleared", !!t]); this.TYS(`停止维持 reason=${e} entityId=` + o, new UE.LinearColor(1, .5, 0, 1)))
    }
    static TYS(e, t)
    {
        var i;
        SequenceDefine_1.SHOW_SEAMLESS_SCREEN_DEBUG_INFO && (i = GlobalData_1.GlobalData.World) && UE.KismetSystemLibrary.PrintString(i, "[PlotSequenceInertiaKeeper] " + e, !0, !1, t, INERTIA_DEBUG_DURATION)
    }
}
exports.PlotSequenceInertiaKeeper = PlotSequenceInertiaKeeper, (_a = PlotSequenceInertiaKeeper).UYi = -1;
PlotSequenceInertiaKeeper.dce = !1;
PlotSequenceInertiaKeeper.iN0 = Vector_1.Vector.Create(0, 0, 0);
PlotSequenceInertiaKeeper.rN0 = Vector_1.Vector.Create(0, 0, 0);
PlotSequenceInertiaKeeper.Lz = Vector_1.Vector.Create(0, 0, 0);
PlotSequenceInertiaKeeper.oN0 = void 0;
PlotSequenceInertiaKeeper.nN0 = void 0;
PlotSequenceInertiaKeeper.ony = -1;
PlotSequenceInertiaKeeper.nny = void 0;
PlotSequenceInertiaKeeper.sny = void 0;
PlotSequenceInertiaKeeper.J_ = e =>
{
    var t, i;
    _a.dce && (t = (i = Global_1.Global.BaseCharacter)?.CharacterMovement, i && t ? (i = i.CharacterActorComponent)?.Valid && i.MoveComp && i.Entity.Id === _a.ony ? void 0 !== _a.oN0 && t.MovementMode !== _a.oN0 ? _a.Stop("MovementMode changed") : (_a.Lz.Set(_a.iN0.X, _a.iN0.Y, t.Velocity.Z), i.MoveComp.SetForceSpeed(_a.Lz); i.SetInputDirect(_a.rN0, !1)) : _a.Stop("Entity changed or invalid") : _a.Stop("BaseCharacter or CharacterMovement invalid"))
};
//# sourceMappingURL=PlotSequenceInertiaKeeper.js.map
