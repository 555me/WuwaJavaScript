"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QtaPromptPlayer = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ScreenEffectSystem_1 = require("../../Render/Effect/ScreenEffectSystem/ScreenEffectSystem"),
    QtaLog_1 = require("./QtaLog");
class QtaPromptPlayer {
    constructor() {
        this.nx = void 0, this.JmC = void 0, this.JOC = void 0, this.Lod = -1, this.Rod = void 0, this.ZOC = void 0,
            this.Pod = void 0, this.SIl = !1, this.yIl = [], this.eGC = 0, this.tGC = [], this.iGC = 0
    }
    SetQtaContext(t) {
        (this.nx = t)
        .ExtraParams?.EntityHandle && (this.JmC = t.ExtraParams.EntityHandle.Entity?.GetComponent(242))
    }
    StartUiEffect(e) {
        if (1 === Info_1.Info.OperationType) {
            if (e.HideAllBattleUiInMobile) return this.SIl = !0, void ModelManager_1.ModelManager.BattleUiModel
                .ChildViewData.HideBattleView(7, [21])
        } else if (e.HideAllBattleUi) return this.SIl = !0, void ModelManager_1.ModelManager.BattleUiModel
            .ChildViewData.HideBattleView(7, [21]);
        this.SIl = !1;
        var i = e.HideUiElement.Num();
        if (0 < i) {
            var s = [];
            for (let t = 0; t < i; t++) s.push(e.HideUiElement.Get(t));
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(7, s, !1), this.yIl = s
        } else this.yIl.length = 0
    }
    RemoveUiEffect() {
        var t;
        this.SIl ? (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(7), this.SIl = !1) : (t =
            this.yIl) && (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildrenVisible(7, t, !0),
            this.yIl.length = 0)
    }
    PlayEffectByResult(t, e) {
        1 === t ? this.PlayEffect(7, e) : this.PlayEffect(8, e)
    }
    PlayEffect(t, e) {
        this.nx && e === this.nx.HandleId && this.nx.GetPromptResource(t) && (this.StopEffect(e), this.pag(t), this
            .mW_(t), this.GLe(t), this.QCg(t), this.StopQtaAudio(this.eGC), this.eGC = this.PlayQtaAudio(t))
    }
    StopEffect(t) {
        this.nx && t === this.nx.HandleId && this.rGC()
    }
    rGC() {
        this.hfC(), this.Tod(), this.bod(!1), this.$Cg(), this.StopQtaAudio(this.eGC), this.eGC = 0
    }
    RemoveEffect() {
        this.RemoveUiEffect(), this.rGC()
    }
    pag(t) {
        if (this.JmC) {
            this.hfC();
            t = this.nx.GetPromptResource(t)
                ?.CueIds;
            if (t && 0 < t.length)
                for (const i of t) {
                    var e = this.JmC.AddCue(i);
                    this.tGC.push(e)
                }
        }
    }
    hfC() {
        if (this.JmC && 0 < this.tGC.length) {
            for (const t of this.tGC) this.JmC.RemoveCueByHandle(t);
            this.tGC.length = 0
        }
    }
    mW_(t) {
        if (this.nx && !this.oGC()) {
            const i = this.nx.GetPromptResource(t)
                ?.ScreenEffect1;
            i && (this.JOC = i, ScreenEffectSystem_1.ScreenEffectSystem.GetInstance()
                .PlayScreenEffect(i), 0 === i.Loop) && (e = (i.Start + i.End) * TimeUtil_1.TimeUtil
                .InverseMillisecond, this.Rod = TimerSystem_1.TimerSystem.Delay(() => {
                    ScreenEffectSystem_1.ScreenEffectSystem.GetInstance()
                        .EndScreenEffect(i), this.JOC = void 0, this.Rod = void 0
                }, MathUtils_1.MathUtils.Clamp(e, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME)));
            var e = this.nx.GetPromptResource(t)
                ?.ScreenEffect2;
            e && (t = this.nx.GetPromptResource(t)
                .ScreenEffect2Path) && (this.Lod = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1
                    .GlobalData.World, Transform_1.Transform.Create()
                    .ToUeTransform(), t, "[QtaController.PlayScreenEffect]", void 0, 3, void 0), 0 === e
                .LoopTime) && (t = (e.StartTime + e.EndTime) * TimeUtil_1.TimeUtil.InverseMillisecond, this
                .Rod = TimerSystem_1.TimerSystem.Delay(() => {
                    EffectSystem_1.EffectSystem.StopEffectById(this.Lod,
                        "[QtaController.ScreenEffectTimer]", !0), this.Lod = -1, this.Rod = void 0
                }, MathUtils_1.MathUtils.Clamp(t, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME)))
        }
    }
    Tod() {
        this.Rod && (TimerSystem_1.TimerSystem.Remove(this.Rod), this.Rod = void 0), this.JOC && (
            ScreenEffectSystem_1.ScreenEffectSystem.GetInstance()
            .EndScreenEffect(this.JOC), this.JOC = void 0), -1 !== this.Lod && (EffectSystem_1.EffectSystem
            .StopEffectById(this.Lod, "[QtaController.RemoveScreenEffect]", !0), this.Lod = -1)
    }
    oGC() {
        return void 0 !== this.JOC || -1 !== this.Lod
    }
    GLe(t) {
        this.nx && !this.ZOC && (t = this.nx.GetPromptResource(t)
            ?.CameraShake) && (this.ZOC = Global_1.Global.CharacterCameraManager.StartMatineeCameraShake(t),
            this.ZOC) && (t = this.ZOC.OscillatorTimeRemaining * TimeUtil_1.TimeUtil.InverseMillisecond, this
            .Pod = TimerSystem_1.TimerSystem.Delay(() => {
                Global_1.Global.CharacterCameraManager.StopCameraShake(this.ZOC, !1), this.ZOC = void 0,
                    this.Pod = void 0
            }, MathUtils_1.MathUtils.Clamp(t, TimerSystem_1.MIN_TIME, TimerSystem_1.MAX_TIME)))
    }
    bod(t = !0) {
        this.Pod && (TimerSystem_1.TimerSystem.Remove(this.Pod), this.Pod = void 0), this.ZOC && (Global_1.Global
            .CharacterCameraManager.StopCameraShake(this.ZOC, t), this.ZOC = void 0)
    }
    QCg(t) {
        var e;
        this.nx && (e = this.nx.GetPromptResource(t)
            ?.GamepadShake) && this.nx.Type && (this.iGC = t, ControllerHolder_1.ControllerHolder
            .GamepadController.TriggerGamepadShakeByQte(this.nx.Type, e))
    }
    $Cg() {
        var t;
        this.nx && (t = this.nx.GetPromptResource(this.iGC)
                ?.GamepadShake, this.iGC = 0, t) && this.nx.Type && ControllerHolder_1.ControllerHolder
            .GamepadController.StopQteGamepadShake(this.nx.Type, t)
    }
    PlayQtaAudio(t, e) {
        return this.nGC(this.nx?.GetPromptResource(t)
            ?.Audio)
    }
    nGC(t, e) {
        if (t) {
            var i = (0, AudioSystem_1.parseAudioEventPath)(t);
            if (i) return e ? AudioSystem_1.AudioSystem.PostEvent(i, e) : AudioSystem_1.AudioSystem.PostEvent(i);
            QtaLog_1.QtaLog.Info(this.nx, "PlayQtaAudioWithPath 缺少有效路径", ["", t])
        }
        return AudioSystem_1.INVALID_AUDIO_EVENT_VALUE
    }
    SeekQtaAudio(t, e, i, s) {
        e && (e = (0, AudioSystem_1.parseAudioEventPath)(e)) && AudioSystem_1.AudioSystem.SeekOnEvent(e, t, {
            Actor: i,
            Handle: s
        })
    }
    StopQtaAudio(t, e) {
        t !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && AudioSystem_1.AudioSystem.ExecuteAction(t, 0, {
            TransitionDuration: e
        })
    }
}
exports.QtaPromptPlayer = QtaPromptPlayer;
//# sourceMappingURL=QtaPromptPlayer.js.map
