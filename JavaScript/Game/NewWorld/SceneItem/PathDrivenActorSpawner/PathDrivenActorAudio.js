"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PathDrivenActorAudio = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../Core/Common/Log");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
class PathDrivenActorAudio
{
    constructor(t, i, s)
    {
        this.vJa = i;
        this.q8p = s;
        this.qxa = IComponent_1.EIntervalSplineSpawnAudioConfigType.AllActorAddAudio;
        this.dRC = void 0;
        this.Rii = 0;
        this.Uii = 0;
        this.UCt = 0;
        this.l0S = UE.NewArray(UE.Vector);
        this._0S = new UE.Vector;
        this.uj1 = void 0;
        this.zge = void 0;
        this.u0S = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.v0y = !1;
        this.cp = !1;
        this.c0S = !1;
        this.sye = !1;
        this.qxa = t.Type;
        t.Type === IComponent_1.EIntervalSplineSpawnAudioConfigType.AllActorAddAudio ? (i = t; this.dRC = (0, AudioSystem_1.parseAudioEventPath)(i.AkEvent); this.Rii = i.Offset?.X ?? 0; this.Uii = i.Offset?.Y ?? 0; this.UCt = i.Offset?.Z ?? 0; this.dRC || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorAudio] 音频事件路径无效", ["PbDataId", s], ["AkEvent", i.AkEvent]); this.v0y = !0)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorAudio] 未支持的音效配置类型", ["PbDataId", s], ["ConfigType", t.Type]); this.v0y = !0)
    }
    UpdatePositions(t)
    {
        this.v0y || this.qxa === IComponent_1.EIntervalSplineSpawnAudioConfigType.AllActorAddAudio && this.d0S(t)
    }
    SetRunning(t)
    {
        this.cp = t;
        this.m0S()
    }
    Stop()
    {
        this.u0S !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.u0S, 0); this.u0S = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE);
        this.l0S.Empty();
        this.zge?.IsValid() && this.zge.SetLocationOffsets(this.l0S);
        this.uj1 = void 0;
        this.zge = void 0;
        this.sye = !1;
        this.c0S = !1;
        this.cp = !1
    }
    d0S(t)
    {
        if (this.g0S())
        {
            var i;
            s = this.uj1.D_K2_GetActorLocation();
            this.l0S.Empty();
            for (const h of t) !h.Finished && h.Actor?.IsValid() && (i = h.Actor.D_K2_GetActorLocation(); this._0S.Set(i.X - s.X + this.Rii, i.Y - s.Y + this.Uii, i.Z - s.Z + this.UCt); this.l0S.Add(this._0S));
            this.c0S = 0 < this.l0S.Num();
            this.c0S && this.zge.SetLocationOffsets(this.l0S);
            this.m0S()
        }
    }
    m0S()
    {
        var t = this.cp && this.c0S;
        if (t !== this.sye)
            if (this.u0S === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE)
            {
                if (t)
                {
                    var i = AudioSystem_1.AudioSystem.PostEvent(this.dRC; this.zge,
                    {
                        StopWhenOwnerDestroyed: !0
                    });
                    if (i === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE) return;
                    this.u0S = i;
                    this.sye = !0
                }
            }
        else this.sye = t, AudioSystem_1.AudioSystem.ExecuteAction(this.u0S, t ? 2 : 1)
    }
    g0S()
    {
        if (!this.zge?.IsValid() || !this.uj1?.IsValid())
        {
            if (this.zge) return this.Stop(), !(this.v0y = !0);
            var t = this.vJa.GetComponent(1)?.Owner;
            i = t?.IsValid() ? AudioSystem_1.AudioSystem.GetAkComponent(t) : void 0;
            if (!i?.IsValid()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorAudio] 取不到spawner实体Actor的AkComponent", ["PbDataId";
this.q8p]), !(this.v0y = !0);
            this.uj1 = t;
            this.zge = i
        }
        return !0
    }
}
exports.PathDrivenActorAudio = PathDrivenActorAudio;
//# sourceMappingURL=PathDrivenActorAudio.js.map
