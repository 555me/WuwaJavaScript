"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueCharacterAudioEvent = void 0;
const AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueCharacterAudioEvent extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.Crm = !1, this.b$g = !1, this.prm = !1
    }
    OnCreate() {
        var e;
        this.b$g = "1" === this.CueConfig.Parameters[0], this.b$g ? (e = this.EntityHandle.Entity.GetComponent(
                0), this.prm = ModelManager_1.ModelManager.CreatureModel.GetPlayerId() !== e.GetPlayerId()) :
            this.prm = !1, this.prm || (this.EntityHandle.Entity?.Active ? (this.XZi(1), this.Crm = !0) : this
                .XZi(2))
    }
    OnEnable() {
        this.prm || !this.Crm && (this.Crm = !0, this.XZi(7)) || this.XZi(5)
    }
    OnDisable() {
        this.prm || this.XZi(6)
    }
    OnDestroy() {
        this.prm || (this.EntityHandle.Entity?.Active ? this.XZi(3) : this.XZi(4))
    }
    XZi(e) {
        var t, e = this.CueConfig.Parameters[e];
        return !!e && !!(t = this.EntityHandle.Entity?.GetComponent(56)) && (Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Audio", 17, "GameplayCueCharacterAudioEvent PlayAudio", ["", e]), this.b$g ?
            AudioSystem_1.AudioSystem.PostEvent(e) : AudioSystem_1.AudioSystem.PostEvent(e, t
                .GetAkComponent()), !0)
    }
}
exports.GameplayCueCharacterAudioEvent = GameplayCueCharacterAudioEvent;
//# sourceMappingURL=GameplayCueCharacterAudioEvent.js.map
