"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FindSunSpiritLevelModifier = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    SceneInteractionManager_1 = require("../../../../Render/Scene/Interaction/SceneInteractionManager");
class FindSunSpiritLevelModifier {
    constructor() {
        this.iKf = "", this.rKf = 0, this.UAe = Vector_1.Vector.Create(), this.mC = Rotator_1.Rotator.Create(), this
            .G2e = 0, this.x4f = void 0, this.oKf = void 0
    }
    async RefreshAsync(t, e, i, s) {
        if (this.iKf = t, this.UAe.DeepCopy(i), this.mC.DeepCopy(s), this.G2e = e ? 1 : 0, this.oKf?.Remove(), this
            .oKf = void 0, 0 < this.rKf)(t = SceneInteractionManager_1.SceneInteractionManager.Get()
                .GetSceneInteractionMainActor(this.rKf))
            ?.IsValid() && t.D_K2_SetActorLocationAndRotation(this.UAe.ToUeVector(), this.mC.ToUeRotator(), !1,
                void 0, !0);
        else {
            const r = new CustomPromise_1.CustomPromise;
            this.rKf = SceneInteractionManager_1.SceneInteractionManager.Get()
                .CreateSceneInteractionLevel(this.iKf, 0, this.UAe.ToUeVector(), this.mC.ToUeRotator(), () => {
                    r.SetResult(), SceneInteractionManager_1.SceneInteractionManager.Get()
                        .SwitchSceneInteractionToState(this.rKf, this.Ksm(this.G2e), !1, !1)
                }, !0, !1), await r.Promise
        }
    }
    Clear() {
        this.oKf?.Remove(), this.oKf = void 0, SceneInteractionManager_1.SceneInteractionManager.Get()
            .DestroySceneInteraction(this.rKf)
    }
    ResetState(t) {
        this.oKf?.Remove(), this.oKf = void 0, this.Usi(t ? 1 : 0)
    }
    UpdateSelect(t) {
        t = t ? 1 : 0;
        2 === this.G2e ? this.x4f = t : this.Usi(t)
    }
    Trigger(t) {
        2 !== this.G2e && (this.Usi(2), this.oKf = TimerSystem_1.TimerSystem.Delay(() => {
            (this.oKf = void 0) !== this.x4f ? (this.Usi(this.x4f), this.x4f = void 0) : this.Usi(1)
        }, t))
    }
    Usi(t) {
        this.G2e = t, SceneInteractionManager_1.SceneInteractionManager.Get()
            .SwitchSceneInteractionToState(this.rKf, this.Ksm(t), !1, !1)
    }
    Ksm(t) {
        switch (t) {
            case 0:
                return 0;
            case 1:
                return 1;
            case 2:
                return 2;
            default:
                return 0
        }
    }
}
exports.FindSunSpiritLevelModifier = FindSunSpiritLevelModifier;
//# sourceMappingURL=FindSunSpiritLevelModifier.js.map
