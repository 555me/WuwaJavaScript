"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWaGoPullRodEntity = void 0;
const puerts_1 = require("puerts"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    WuWaGoGameplayEntityBase_1 = require("./WuWaGoGameplayEntityBase");
class PullRodRollbackCapture extends WuWaGoGameplayEntityBase_1.GameplayEntityRollbackCapture {
    Restore() {
        super.Restore(), this.Entity.SyncPresentationForRollback()
    }
}
class WuWaGoPullRodEntity extends WuWaGoGameplayEntityBase_1.WuWaGoGameplayEntityBase {
    constructor(t, e, r, o) {
        super(IComponent_1.EWuWaGoEntityType.PullRod, t, e, r), this.InteractConfig = [], this.InteractConfig =
            o.InteractConfig
    }
    Interact() {
        var t = this.State,
            e = "关卡.Common.状态.常态" === this.State ? "关卡.Common.状态.激活" : "关卡.Common.状态.常态";
        return this.SetState(e), {
            PreviousState: t,
            CurrentState: e,
            StateAction: this.GetActionByState(t)
        }
    }
    GetActionByState(e = this.State) {
        return this.InteractConfig.find(t => t.EntityState === e)
    }
    RestoreInitialStateForGameOver() {
        this.RestoreInitialStateWithStateChanged()
    }
    CaptureRollback() {
        return new PullRodRollbackCapture(this)
    }
    SyncPresentationForRollback() {
        this.SwitchSceneItemStateByGameplayEntityState(this.State, !1, !0)
    }
    GetFacingTargetWorldPosition() {
        var e = this.GetActorRaw();
        if (e?.IsValid()) {
            var r = (0, puerts_1.$ref)(void 0),
                r = (e.GetAttachedActors(r, !0), (0, puerts_1.$unref)(r)),
                r = 0 < r?.Num() ? r.Get(0) : void 0;
            let t = r?.IsValid() ? r : e;
            return r?.IsValid() && (e = (0, puerts_1.$ref)(void 0), r.GetAttachedActors(e, !0), (e = 0 < (r = (
                        0, puerts_1.$unref)(e))
                    ?.Num() ? r.Get(0) : void 0)
                ?.IsValid()) && (t = e), Vector_1.Vector.Create(t.D_K2_GetActorLocation())
        }
    }
    OnStateChanged(t) {
        this.SwitchSceneItemStateByGameplayEntityState(t)
    }
}
exports.WuWaGoPullRodEntity = WuWaGoPullRodEntity;
//# sourceMappingURL=WuWaGoPullRodEntity.js.map
