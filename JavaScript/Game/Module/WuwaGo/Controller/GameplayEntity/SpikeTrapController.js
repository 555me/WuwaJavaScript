"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpikeTrapController = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
WuWaGoRole_1 = require("../../Model/Role/WuWaGoRole");
WuWaGoActorMoveHelper_1 = require("../../Movement/WuWaGoActorMoveHelper");
WuWaGoWorldMoveDriver_1 = require("../../Movement/WuWaGoWorldMoveDriver");
WuWaGoDefine_1 = require("../../WuWaGoDefine");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase");
class SpikeTrapController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.wBi = !1;
        this.siv = 0
    }
    get E00()
    {
        return this.Entity
    }
    OnCreate()
    {
        if (!super.OnCreate()) return !1;
        this.wBi = !1;
        var e = this.GameData.GetGridById(this.Entity.StandGridId)?.OccupiedUnitId;
        return this.E00.ResetOccupantTrackingBaseline(e ?? WuWaGoDefine_1.INVALID_UNIT_ID);
        this.RegisterAttachedGridMoveParticipant(), !0
    }
    OnDestroy()
    {
        super.OnDestroy();
        this.wBi = !0;
        this.siv++;
        this.UnregisterAttachedGridMoveParticipant()
    }
    OnRollbackRestore()
    {
        this.siv++
    }
    async OnExecuteAction()
    {
        await Promise.resolve();
        var e = this.E00.ConsumeEnterOccupantId();
        void 0 !== e && (e = this.GameData.AllUnits.get(e)) instanceof WuWaGoRole_1.WuWaGoRole && (this.E00.OnStepped() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 19, "地刺陷阱击杀", ["trapId";
this.Entity.Id], ["targetId", e.Id]), await Promise.all([this.WJ0(e, SpikeTrapController.KJ0, SpikeTrapController.QJ0);
this.fk0(e)])) : await this.WJ0(e; this.Gnv(), SpikeTrapController.YJ0))
    }
    Gnv()
    {
        var e = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.SpikeFallHeight;
        return void 0 !== e && 0 < e ? e : SpikeTrapController.qnv
    }
    async fk0(e)
    {
        var r = "AircraftSoldiers" === e.Type ? WuWaGoGlobal_1.WuWaGoGlobal.GetSpikeFallMontage() : void 0;
        await this.GameMode.GetRoleController(e.Id)?.TakeAttack(!1, r)
    }
    async WJ0(e, r, o)
    {
        const t = this.siv;
        var i = Vector_1.Vector.Create();
        this.LN0(e, r, i) && (r = Vector_1.Vector.Create(e.GetWorldLocation()), await this.zJ0(t)) && await new WuWaGoWorldMoveDriver_1.WuWaGoWorldMoveDriver(
        {
            Targets: WuWaGoActorMoveHelper_1.WuWaGoActorMoveHelper.BuildRoleMoveTargets(e),
            FromWorldPosition: r,
            ToWorldPosition: i,
            DurationMs: o,
            TickIntervalMs: SpikeTrapController.JJ0,
            SettleDurationMs: 0,
            ShouldAbort: () => this.wBi || t !== this.siv,
            TimeStopPolicy: 1
        }).Run()
    }
    async zJ0(e)
    {
        const r = new CustomPromise_1.CustomPromise;
        return TimerSystem_1.TimerSystem.Delay(() =>
        {
            r.SetResult()
        }, SpikeTrapController.ZJ0), await r.Promise, !this.wBi && e === this.siv
    }
    LN0(e, r, o)
    {
        var t;
        i = this.GameData.GetGridById(e.StandGridId);
        a = this.GameData.OriginTransform;
        return !(!i || !a || r <= 0 || (t = Vector_1.Vector.Create(), !this.BN0(i, t)) || (i = t.Multiply(-r, Vector_1.Vector.Create()); t = Vector_1.Vector.Create(), a.TransformVector(i, t), Vector_1.Vector.Create(e.GetWorldLocation()).Addition(t, o), 0))
    }
    BN0(e, r)
    {
        switch (e.GridShape)
        {
            case "Horizontal":
                return r.DeepCopy(Vector_1.Vector.UpVectorProxy), !0;
            case "Vertical":
                return e.WallFrame ? (r.Set(-e.WallFrame.WallNormalX * e.WallFrame.OwnerSign, -e.WallFrame.WallNormalY * e.WallFrame.OwnerSign, 0), !0) : !1;
            default:
                return !1
        }
    }
}(exports.SpikeTrapController = SpikeTrapController).ZJ0 = 300;
SpikeTrapController.qnv = 40;
SpikeTrapController.YJ0 = 50;
SpikeTrapController.KJ0 = 180;
SpikeTrapController.QJ0 = 100;
SpikeTrapController.JJ0 = 20;
//# sourceMappingURL=SpikeTrapController.js.map
