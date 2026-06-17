"use strict";
var __decorate = this && this.__decorate || function (e, t, i, o) {
    var r, s = arguments.length,
        n = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, o);
    else
        for (var a = e.length - 1; 0 <= a; a--)(r = e[a]) && (n = (s < 3 ? r(n) : 3 < s ? r(t, i, n) : r(t, i)) ||
            n);
    return 3 < s && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTimeScaleComponent = void 0;
const AudioDefine_1 = require("../../../../Core/Audio/AudioDefine"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    PawnTimeScaleComponent_1 = require("../../Pawn/Component/PawnTimeScaleComponent");
let MotorcycleTimeScaleComponent = class MotorcycleTimeScaleComponent extends PawnTimeScaleComponent_1
    .PawnTimeScaleComponent {
        constructor() {
            super(...arguments), this.dKr = 1, this.CKr = 1, this.VehiclePerformComp = void 0, this.J81 = !1
        }
        OnStart() {
            return !!super.OnStart() && (this.J81 = ControllerHolder_1.ControllerHolder.EffectAudioController
                .CheckInSpecialInstanceDungeon(), this.VehiclePerformComp = this.Entity.GetComponent(254), !0)
        }
        OnEnd() {
            return !0
        }
        IsTimescaleValid(e) {
            if (ModelManager_1.ModelManager.GameModeModel?.IsMulti) switch (e.SourceType) {
                case 3:
                case 4:
                case 6:
                case 5:
                case 7:
                    break;
                default:
                    return !1
            }
            return super.IsTimescaleValid(e)
        }
        OnTick(e) {
            let t = 1,
                i = 0,
                o = 1,
                r = 1;
            var s = this.VehiclePerformComp?.Driver?.GetComponent(193);
            if (s) this.FreezeTimeScaleInternal = s.FreezeTimeScale, t = s.CurrentTimeScale, o = s
                .LastAkCompTimeScale;
            else {
                for (; !this.TimeScaleList.Empty;) {
                    var n = this.TimeScaleList.Top;
                    if (!n) break;
                    if (this.IsTimescaleValid(n)) {
                        t = n.CalculateTimeScale(), i = n.SourceType, o = n.EndTime - n.StartTime >= AudioDefine_1
                            .ENTITY_TIMESCALE_ENABLE_THRESHOLD ? t : this.CKr;
                        break
                    }
                    this.TimeScaleMap.delete(n.Id), this.TimeScaleList.Pop()
                }
                var s = this.GetTopForeverTimeScale();
                this.FreezeTimeScaleInternal = t, t *= s, r = o * this.Entity.TimeDilation * ModelManager_1
                    .ModelManager.CharacterModel.SelfCenteredTimeDilation * s
            }
            r !== this.dKr && (s = this.ActorComp?.Owner) && (this.J81 || AudioSystem_1.AudioSystem.SetRtpcValue(
                    "entity_time_scale_combat", r, {
                        Actor: s
                    }), r < AudioDefine_1.ENTITY_TIMESCALE_PAUSE_THRESHOLD && this.dKr >= AudioDefine_1
                .ENTITY_TIMESCALE_PAUSE_THRESHOLD ? AudioSystem_1.AudioSystem.PostEvent("time_scale_pause", s) :
                r >= AudioDefine_1.ENTITY_TIMESCALE_PAUSE_THRESHOLD && this.dKr < AudioDefine_1
                .ENTITY_TIMESCALE_PAUSE_THRESHOLD && AudioSystem_1.AudioSystem.PostEvent("time_scale_resume", s)
                ), this.dKr = r, this.CKr = o, t !== this.TimeScaleInternal && (Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("Vehicle", 6, "摩托时间流速变化", ["entityId", this.Entity.Id], ["newScale", t], ["oldScale",
                    this.TimeScaleInternal
                ], ["sourceType", i]), this.TimeScaleInternal = t, this.Entity.SetTimeDilation(this
                    .TimeDilation))
        }
    };
MotorcycleTimeScaleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(279)],
    MotorcycleTimeScaleComponent), exports.MotorcycleTimeScaleComponent = MotorcycleTimeScaleComponent;
//# sourceMappingURL=MotorcycleTimeScaleComponent.js.map
