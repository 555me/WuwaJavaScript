"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s) {
    var n, o = arguments.length,
        r = o < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, s);
    else
        for (var a = e.length - 1; 0 <= a; a--)(n = e[a]) && (r = (o < 3 ? n(r) : 3 < o ? n(t, i, r) : n(t, i)) ||
            r);
    return 3 < o && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemTimeScaleComponent = void 0;
const AudioDefine_1 = require("../../../Core/Audio/AudioDefine"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    LevelGeneralNetworks_1 = require("../../LevelGamePlay/LevelGeneralNetworks"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    PawnTimeScaleComponent_1 = require("../Pawn/Component/PawnTimeScaleComponent"),
    downsizeTag = 301831016,
    upsizeTag = 273828843;
let SceneItemTimeScaleComponent = class SceneItemTimeScaleComponent extends PawnTimeScaleComponent_1
    .PawnTimeScaleComponent {
        constructor() {
            super(...arguments), this.Xte = void 0, this.EIe = void 0
        }
        OnInit() {
            return !!super.OnInit() && (this.EIe = this.Entity.GetComponent(0), !0)
        }
        OnStart() {
            return !!super.OnStart() && (this.TimeScaleList.Empty && this.SetTimeScaleTicking(!1,
                    "[SceneItemTimeScaleComponent] OnStart, 初始关闭时间缩放"), this.Xte = this.Entity.GetComponent(
                212), !0)
        }
        SetTimeScaleTicking(e, t) {
            e && void 0 !== this.DisableHandle ? this.Enable(this.DisableHandle, t ??
                    "[SceneItemTimeScaleComponent] 开启Tick") && (this.DisableHandle = void 0) : e || void 0 !== this
                .DisableHandle || (this.DisableHandle = this.Disable(t ?? "[SceneItemTimeScaleComponent] 关闭Tick"),
                    this.bla())
        }
        OnTick(e) {
            let t = 1,
                i = 1,
                s = !1;
            for (; !this.TimeScaleList.Empty;) {
                var n = this.TimeScaleList.Top;
                if (!n) break;
                if (this.IsTimescaleValid(n)) {
                    t = n.CalculateTimeScale(), s = n.NeedAddSceneItemTag, n.EndTime - n.StartTime >= AudioDefine_1
                        .ENTITY_TIMESCALE_ENABLE_THRESHOLD && (i = t);
                    break
                }
                this.TimeScaleMap.delete(n.Id), this.TimeScaleList.Pop()
            }
            this.FreezeTimeScaleInternal = t;
            var o = this.GetTopForeverTimeScale();
            t *= o, i *= o, t !== this.TimeScaleInternal && (this.bla(), s && 1 !== t && this.Xte?.AddTag(1 < t ?
                    upsizeTag : downsizeTag), this.TimeScaleInternal = t, this.Entity.SetTimeDilation(this
                    .TimeDilation)), i *= this.TimeDilation * (ModelManager_1.ModelManager.CharacterModel
                    ?.SelfCenteredTimeDilation ?? 1), this.Entity.GetComponent(218)
                ?.UpdateAkFinalTimeScale(i), this.TimeScaleList.Empty && this.SetTimeScaleTicking(!1,
                    "[PawnTimeScaleComponent] 时间缩放结束")
        }
        SetTimeScale(e, t, i, s, n, o = !1) {
            e = super.SetTimeScale(e, t, i, s, n, o);
            return 0 <= e && this.SetTimeScaleTicking(!0), this.OnTick(0), e
        }
        RemoveTimeScale(e) {
            super.RemoveTimeScale(e), this.OnTick(0)
        }
        SetForeverTimeScale(e, t, i = 0) {
            e = super.SetForeverTimeScale(e, t, i);
            return this.OnTick(0), e
        }
        RemoveForeverTimeScale(e) {
            super.RemoveForeverTimeScale(e), this.OnTick(0)
        }
        bla() {
            this.Xte && (this.Xte.RemoveTag(downsizeTag), this.Xte.RemoveTag(upsizeTag))
        }
        OnChangeTimeDilation(t) {
            if (super.OnChangeTimeDilation(t), this.EIe && LevelGeneralNetworks_1.LevelGeneralNetworks
                .CheckEntityCanPushTimeDilation(this.EIe.GetEntityTimeScaleModifyStrategy())) {
                let e = this.CurrentTimeScale * t;
                t = this.Entity.GetComponent(321);
                t && 0 !== t?.ExtraTimeDilationInSelfCenteredMode && (e /= t.ExtraTimeDilationInSelfCenteredMode),
                    LevelGeneralNetworks_1.LevelGeneralNetworks.PushEntityTimeDilation(this.EIe.GetCreatureDataId(),
                        e)
            }
        }
    };
SceneItemTimeScaleComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(220)],
    SceneItemTimeScaleComponent), exports.SceneItemTimeScaleComponent = SceneItemTimeScaleComponent;
//# sourceMappingURL=SceneItemTimeScaleComponent.js.map
