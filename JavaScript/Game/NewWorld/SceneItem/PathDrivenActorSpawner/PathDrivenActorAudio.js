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
        this.QbS = UE.NewArray(UE.Vector);
        this.XbS = new UE.Vector;
        this.uj1 = void 0;
        this.zge = void 0;
        this.YbS = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.ZSy = !1;
        this.cp = !1;
        this.zbS = !1;
        this.sye = !1;
        this.qxa = t.Type;
        t.Type === IComponent_1.EIntervalSplineSpawnAudioConfigType.AllActorAddAudio ? (i = t; this.dRC = (0, AudioSystem_1.parseAudioEventPath)(i.AkEvent); this.Rii = i.Offset?.X ?? 0; this.Uii = i.Offset?.Y ?? 0; this.UCt = i.Offset?.Z ?? 0; this.dRC || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorAudio] 音频事件路径无效", ["PbDataId", s], ["AkEvent", i.AkEvent]); this.ZSy = !0)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorAudio] 未支持的音效配置类型", ["PbDataId", s], ["ConfigType", t.Type]); this.ZSy = !0)
    }
    UpdatePositions(t)
    {
        this.ZSy || this.qxa === IComponent_1.EIntervalSplineSpawnAudioConfigType.AllActorAddAudio && this.JbS(t)
    }
    SetRunning(t)
    {
        this.cp = t;
        this.ZbS()
    }
    Stop()
    {
        this.YbS !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.YbS, 0); this.YbS = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE);
        this.QbS.Empty();
        this.zge?.IsValid() && this.zge.SetLocationOffsets(this.QbS);
        this.uj1 = void 0;
        this.zge = void 0;
        this.sye = !1;
        this.zbS = !1;
        this.cp = !1
    }
    JbS(t)
    {
        if (this.ePS())
        {
            var i;
            s = this.uj1.D_K2_GetActorLocation();
            this.QbS.Empty();
            for (const h of t) !h.Finished && h.Actor?.IsValid() && (i = h.Actor.D_K2_GetActorLocation(); this.XbS.Set(i.X - s.X + this.Rii, i.Y - s.Y + this.Uii, i.Z - s.Z + this.UCt); this.QbS.Add(this.XbS));
            this.zbS = 0 < this.QbS.Num();
            this.zbS && this.zge.SetLocationOffsets(this.QbS);
            this.ZbS()
        }
    }
    ZbS()
    {
        var t = this.cp && this.zbS;
        if (t !== this.sye)
            if (this.YbS === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE)
            {
                if (t)
                {
                    var i = AudioSystem_1.AudioSystem.PostEvent(this.dRC; this.zge,
                    {
                        StopWhenOwnerDestroyed: !0
                    });
                    if (i === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE) return;
                    this.YbS = i;
                    this.sye = !0
                }
            }
        else this.sye = t, AudioSystem_1.AudioSystem.ExecuteAction(this.YbS, t ? 2 : 1)
    }
    ePS()
    {
        if (!this.zge?.IsValid() || !this.uj1?.IsValid())
        {
            if (this.zge) return this.Stop(), !(this.ZSy = !0);
            var t = this.vJa.GetComponent(1)?.Owner;
            i = t?.IsValid() ? AudioSystem_1.AudioSystem.GetAkComponent(t) : void 0;
            if (!i?.IsValid()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 102, "[PathDrivenActorAudio] 取不到spawner实体Actor的AkComponent", ["PbDataId";
this.q8p]), !(this.ZSy = !0);
            this.uj1 = t;
            this.zge = i
        }
        return !0
    }
}
exports.PathDrivenActorAudio = PathDrivenActorAudio;
//# sourceMappingURL=PathDrivenActorAudio.js.map
