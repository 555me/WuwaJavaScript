"use strict";
var __decorate = this && this.__decorate || function (e, t, i, r) {
    var o, s = arguments.length,
        n = s < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, i) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, r);
    else
        for (var a = e.length - 1; 0 <= a; a--)(o = e[a]) && (n = (s < 3 ? o(n) : 3 < s ? o(t, i, n) : o(t, i)) ||
            n);
    return 3 < s && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterTimeScaleComponent = void 0;
const AudioDefine_1 = require("../../../../../Core/Audio/AudioDefine"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    PawnTimeScaleComponent_1 = require("../../../Pawn/Component/PawnTimeScaleComponent");
let CharacterTimeScaleComponent = class CharacterTimeScaleComponent extends PawnTimeScaleComponent_1
    .PawnTimeScaleComponent {
        constructor() {
            super(...arguments), this.LastAkTimeScale = 1, this.LastAkCompTimeScale = 1, this.gKr = 1, this
                .TimeStopEntitySet = new Set, this.J81 = !1
        }
        OnStart() {
            return !!super.OnStart() && (this.J81 = ControllerHolder_1.ControllerHolder.EffectAudioController
                .CheckInSpecialInstanceDungeon(), !0)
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
                r = 1;
            for (; !this.TimeScaleList.Empty;) {
                var o = this.TimeScaleList.Top;
                if (!o) break;
                if (this.IsTimescaleValid(o)) {
                    t = o.CalculateTimeScale(), i = o.SourceType, r = o.EndTime - o.StartTime >= AudioDefine_1
                        .ENTITY_TIMESCALE_ENABLE_THRESHOLD ? t : this.LastAkCompTimeScale;
                    break
                }
                this.TimeScaleMap.delete(o.Id), this.TimeScaleList.Pop()
            }
            var s, n = this.Entity.GetComponent(17),
                n = (!this.ActorComp || this.ActorComp.IsMoveAutonomousProxy || n && n.IsDead() || (t = this.gKr,
                    r = this.gKr), this.FreezeTimeScaleInternal = t, this.GetTopForeverTimeScale()),
                n = (t *= n, r * this.Entity.TimeDilation * ModelManager_1.ModelManager.CharacterModel
                    .SelfCenteredTimeDilation * n);
            n !== this.LastAkTimeScale && (s = this.ActorComp?.Owner) && (this.J81 || AudioSystem_1.AudioSystem
                .SetRtpcValue("entity_time_scale_combat", n, {
                    Actor: s
                }), n < AudioDefine_1.ENTITY_TIMESCALE_PAUSE_THRESHOLD && this.LastAkTimeScale >= AudioDefine_1
                .ENTITY_TIMESCALE_PAUSE_THRESHOLD ? AudioSystem_1.AudioSystem.PostEvent("time_scale_pause", s) :
                n >= AudioDefine_1.ENTITY_TIMESCALE_PAUSE_THRESHOLD && this.LastAkTimeScale < AudioDefine_1
                .ENTITY_TIMESCALE_PAUSE_THRESHOLD && AudioSystem_1.AudioSystem.PostEvent("time_scale_resume", s)
                ), this.LastAkTimeScale = n, this.LastAkCompTimeScale = r, t !== this.TimeScaleInternal && (
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 19, "实体流速变化", ["entityId", this.Entity
                    .Id], ["newScale", t], ["oldScale", this.TimeScaleInternal], ["sourceType", i]), this
                .TimeScaleInternal = t, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1
                    .EEventName.CharBeHitTimeScale, t, i), this.Entity.SetTimeDilation(this.TimeDilation))
        }
        SetMoveSyncTimeScale(e) {
            this.gKr = e
        }
        SetTimeScale(e, t, i, r, o, s, n = !1) {
            var a = this.Entity.GetComponent(188)
                ?.BuffEffectManager?.FilterFirstById(85);
            return a ? a.SetTimeScale(e, t, i, r, o, s, n) : super.SetTimeScale(e, t, i, r, o, s, n)
        }
        RemoveTimeScale(e) {
            var t = this.Entity.GetComponent(188)
                ?.BuffEffectManager?.FilterFirstById(85);
            t ? t.RemoveTimeScale(e) : super.RemoveTimeScale(e)
        }
    };
CharacterTimeScaleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(193)],
    CharacterTimeScaleComponent), exports.CharacterTimeScaleComponent = CharacterTimeScaleComponent;
//# sourceMappingURL=CharacterTimeScaleComponent.js.map
