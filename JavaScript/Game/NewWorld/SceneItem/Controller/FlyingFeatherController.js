"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlyingFeatherController = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    SpecificScanEffectData_1 = require("../SpecificScanEffect/SpecificScanEffectData"),
    SCAN_EFFECT_CLASS_PATH = "/Game/Aki/Effect/BluePrint/BP_FX_Common/BP_Fx_Scanning_2_7.BP_Fx_Scanning_2_7_C";
class FlyingFeatherController extends ControllerBase_1.ControllerBase {
        static OnTick(e) {
            if (0 !== this.Mjd.size) {
                var t, r, o = [];
                for ([t, r] of this.Mjd) r.Update(e) || o.push(t);
                for (const c of o) this.StopFlyingFeatherScanEffect(c)
            }
        }
        static StartFlyingFeatherScanEffect(t) {
            return Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 31,
                    "[FlyingFeatherController] StartChargeSlashScanEffect"), this._A++, ResourceSystem_1
                .ResourceSystem.LoadAsync(SCAN_EFFECT_CLASS_PATH, UE.Class, e => {
                    e ? ((e = ActorSystem_1.ActorSystem.Spawn(e, t, void 0))
                            .StartScanEffect(), this.Mjd.set(this._A, new SpecificScanEffectData_1
                                .SpecificScanEffectData(this._A, e, t.GetLocation(), 2))) : Log_1.Log
                        .CheckError() && Log_1.Log.Error("LevelEvent", 31, "加载飞雷神扫描特效失败", ["path",
                            SCAN_EFFECT_CLASS_PATH
                        ])
                }), this._A
        }
        static StopFlyingFeatherScanEffect(e) {
            var t = this.Mjd.get(e);
            t ? (ActorSystem_1.ActorSystem.Put("StopChargeSlashScanEffect", t.EffectActor), this.Mjd.delete(e)) :
                Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 31,
                    "[StopFlyingFeatherScanEffect] data is null", ["id", e])
        }
        static StopAllFlyingFeatherScanEffect() {
            for (var [, e] of this.Mjd) ActorSystem_1.ActorSystem.Put("StopAllFlyingFeatherScanEffect", e
                .EffectActor);
            this.Mjd.clear()
        }
    }(exports.FlyingFeatherController = FlyingFeatherController)
    ._A = -1, FlyingFeatherController.Mjd = new Map;
//# sourceMappingURL=FlyingFeatherController.js.map
