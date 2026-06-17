"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpikeTrapController = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    WuWaGoRole_1 = require("../../Model/Role/WuWaGoRole"),
    WuWaGoActorMoveHelper_1 = require("../../Movement/WuWaGoActorMoveHelper"),
    WuWaGoWorldMoveDriver_1 = require("../../Movement/WuWaGoWorldMoveDriver"),
    WuWaGoDefine_1 = require("../../WuWaGoDefine"),
    WuWaGoGlobal_1 = require("../../WuWaGoGlobal"),
    GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase");
class SpikeTrapController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase {
        constructor() {
            super(...arguments), this.wBi = !1, this.ptv = 0
        }
        get f00() {
            return this.Entity
        }
        OnCreate() {
            this.wBi = !1;
            var e = this.GameData.GetGridById(this.Entity.StandGridId)
                ?.OccupiedUnitId;
            return this.f00.ResetOccupantTrackingBaseline(e ?? WuWaGoDefine_1.INVALID_UNIT_ID), this
                .RegisterAttachedGridMoveParticipant(), !0
        }
        OnDestroy() {
            this.wBi = !0, this.ptv++, this.UnregisterAttachedGridMoveParticipant()
        }
        OnRollbackRestore() {
            this.ptv++
        }
        async OnExecuteAction() {
            await Promise.resolve();
            var e = this.f00.ConsumeEnterOccupantId();
            void 0 !== e && (e = this.GameData.AllUnits.get(e)) instanceof WuWaGoRole_1.WuWaGoRole && (this.f00
                .OnStepped() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "地刺陷阱击杀", ["trapId", this
                    .Entity.Id
                ], ["targetId", e.Id]), await Promise.all([this.aJ0(e, SpikeTrapController.hJ0,
                    SpikeTrapController.lJ0), this.BB0(e)])) : await this.aJ0(e, this.Kov(), SpikeTrapController
                    .uJ0))
        }
        Kov() {
            var e = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.SpikeFallHeight;
            return void 0 !== e && 0 < e ? e : SpikeTrapController.Qov
        }
        async BB0(e) {
            await this.GameMode.GetRoleController(e.Id)
                ?.TakeAttack(!1)
        }
        async aJ0(e, r, t) {
            const o = this.ptv;
            var i = Vector_1.Vector.Create();
            this.iN0(e, r, i) && (r = Vector_1.Vector.Create(e.GetWorldLocation()), await this.cJ0(o)) &&
                await new WuWaGoWorldMoveDriver_1.WuWaGoWorldMoveDriver({
                    Targets: WuWaGoActorMoveHelper_1.WuWaGoActorMoveHelper.BuildRoleMoveTargets(e),
                    FromWorldPosition: r,
                    ToWorldPosition: i,
                    DurationMs: t,
                    TickIntervalMs: SpikeTrapController.dJ0,
                    SettleDurationMs: 0,
                    ShouldAbort: () => this.wBi || o !== this.ptv
                })
                .Run()
        }
        async cJ0(e) {
            const r = new CustomPromise_1.CustomPromise;
            return TimerSystem_1.TimerSystem.Delay(() => {
                r.SetResult()
            }, SpikeTrapController.mJ0), await r.Promise, !this.wBi && e === this.ptv
        }
        iN0(e, r, t) {
            var o, i = this.GameData.GetGridById(e.StandGridId),
                a = this.GameData.OriginTransform;
            return !(!i || !a || r <= 0 || (o = Vector_1.Vector.Create(), !this._N0(i, o)) || (i = o.Multiply(-r,
                    Vector_1.Vector.Create()), o = Vector_1.Vector.Create(), a.TransformVector(i, o),
                Vector_1.Vector.Create(e.GetWorldLocation())
                .Addition(o, t), 0))
        }
        _N0(e, r) {
            switch (e.GridShape) {
                case "Horizontal":
                    return r.DeepCopy(Vector_1.Vector.UpVectorProxy), !0;
                case "Vertical":
                    return e.WallFrame ? (r.Set(-e.WallFrame.WallNormalX * e.WallFrame.OwnerSign, -e.WallFrame
                        .WallNormalY * e.WallFrame.OwnerSign, 0), !0) : !1;
                default:
                    return !1
            }
        }
    }(exports.SpikeTrapController = SpikeTrapController)
    .mJ0 = 300, SpikeTrapController.Qov = 40, SpikeTrapController.uJ0 = 50, SpikeTrapController.hJ0 = 180,
    SpikeTrapController.lJ0 = 100, SpikeTrapController.dJ0 = 20;
//# sourceMappingURL=SpikeTrapController.js.map
