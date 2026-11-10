"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AudioSystem = exports.parseAudioEventPath = exports.parseAudioEventPathInConfig = exports.INVALID_AUDIO_EVENT_VALUE = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../Common/Info");
Log_1 = require("../Common/Log");
FNameUtil_1 = require("../Utils/FNameUtil");
AudioEventPool_1 = require("./AudioEventPool");
ExecutionQueue_1 = require("./ExecutionQueue");
INVALID_PLAYING_ID = 0;

function instanceOf(t, e)
{
    return t.IsValid() && "function" != typeof t.IsA && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 57, "[Core.AudioSystem] 排查 Object.IsA 失效问题", ["object", t]), t.IsValid() && t.IsA(e.StaticClass()) && t.GetWorld()?.IsValid()
}

function parseAudioEventPathInConfig(t)
{
    var e = /^\/Game\/Aki\/WwiseAudio\/Events\/(?<name>\w+)/.exec(t);
    return e || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 57, "[Core.AudioSystem] 非法的 AudioEvent 路径", ["path", t], ["reason", "未在 /Game/Aki/WwiseAudio/Events/ 路径下或命名不符合规范"]), e?.groups?.name
}

function parseAudioEventPath(t)
{
    t = "string" == typeof t ? t : t.ToAssetPathName();
    return t ? t.split(".").at(-1)?.toLowerCase() : void 0
}
exports.INVALID_AUDIO_EVENT_VALUE = 0;
exports.parseAudioEventPathInConfig = parseAudioEventPathInConfig;
exports.parseAudioEventPath = parseAudioEventPath;
class AudioSystem
{
    static Tick(t)
    {
        this.a8.Tick(t)
    }
    static PostEvent(o, i, s)
    {
        return !o || o.length < 1 || "None" === o || "none" === o ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[Core.AudioSystem] 空的音频事件event参数", ["Event", o]), exports.INVALID_AUDIO_EVENT_VALUE) : i instanceof UE.Object && i.IsValid() && "function" != typeof i.IsA ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 57, "[Core.AudioSystem.PostEvent] 排查 Object.IsA 失效问题", ["target", i]), exports.INVALID_AUDIO_EVENT_VALUE) : this.h8.Enqueue(async t =>
        {
            var e = await this.l8(o, i, s ??
            {}, t);
            e && (this._8.set(t, e); this.u8.set(e, t))
        })
    }
    static async l8(e, o, i, s)
    {
        if (!e || e.length < 1) Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 43, "[Core.AudioSystem] 空的音频事件event参数");
        else
        {
            var n = await this.a8.GetAudioEvent(e);
            if (n && n.IsValid())
            {
                var
                {
                    ExternalSourceName: r,
                    ExternalSourceMediaName: a
                } = i,
                {
                    CallbackMask: r = 1,
                    CallbackHandler: a
                } = (r && a && UE.WwiseExternalSourceStatics.SetExternalSourceMediaByName(r, a), i);
                r = 1 | r;
                u = e.toLowerCase();
                a = this.c8(u, a);
                let t = void 0;
                if (void 0 === o) t = n.PostOnActor(void 0, a, r, !1);
                else if (o instanceof UE.TransformDouble)
                {
                    var d = o.GetLocation();
                    A = o.GetRotation().Rotator();
                    t = n.D_PostAtLocation(d, A, a, r, Info_1.Info.World)
                }
                else if (instanceOf(o, UE.Actor))
                {
                    var
                    {
                        StopWhenOwnerDestroyed: d = !1
                    } = i;
                    t = n.PostOnActor(o.IsValid() ? o : void 0, a, r, d)
                }
                else
                {
                    if (!instanceOf(o, UE.AkComponent)) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 57, "[Core.AudioSystem] PostEvent 执行失败", ["Event", e], ["Args", i], ["Reason", "目标对象无效"]));
                    var
                    {
                        StopWhenOwnerDestroyed: A = !1
                    } = i;
                    t = n.PostOnComponent(o.IsValid() ? o : void 0, a, r, A)
                }
                if (t !== INVALID_PLAYING_ID) return "play_external_vo_subtitle_assist" === u && Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 57, "[Core.AudioSystem] EndOfEvent 回调注册", ["PlayingId", t], ["Event", e]);
                this.OnAudioRecordStart?.(s, n, e), t;
                Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 57, "[Core.AudioSystem] PostEvent 执行失败", ["Event", e], ["Target", void 0 === o ? "Global" : o instanceof UE.TransformDouble ? o.ToString() : o.IsValid() ? o.GetName() : "InValid Object"], ["Args", i], ["Reason", "SoundEngine 内部异常"])
            }
        }
    }
    static c8(o, i)
    {
        const s = (t, e) =>
        {
            i?.(t, e);
            0 === t && ((0, puerts_1.releaseManualReleaseDelegate)(s); t = e.PlayingID, (e = this.u8.get(t)) && (this.u8.delete(t); this._8.delete(e)), e && this.OnAudioRecordEnd?.(e), "play_external_vo_subtitle_assist" === o) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 57, "[Core.AudioSystem] EndOfEvent 回调执行", ["PlayingId", t], ["Event", o])
        };
        return (0, puerts_1.toManualReleaseDelegate)(s)
    }
    static ExecuteAction(...t)
    {
        if ("string" == typeof t[0])
        {
            const [i, s;
n = {}] = t;
            if (!i || i.length < 1) Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 43, "[Core.AudioSystem] 空的音频事件event参数");
            else
            {
                const r = void 0 !== n.Actor;
                this.h8.Enqueue(() =>
                {
                    var t, e, o;
                    r && !n.Actor?.IsValid() ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 57, "[Core.AudioSystem] 绑定的 Actor 已失效，跳过执行") : (
                    {
                        Actor: t,
                        TransitionDuration: e,
                        TransitionFadeCurve: o
                    } = n, UE.KuroAudioStatics.ExecuteActionOnEventName(i, s, t, e, o))
                })
            }
        }
        else
        {
            const [a, u;
d = {}] = t;
            0 === u && this.h8.Cancel(a) || this.h8.Enqueue(() =>
            {
                var t, e;
                o = this._8.get(a);
                o && (
                {
                    TransitionDuration: t,
                    TransitionFadeCurve: e
                } = d, UE.KuroAudioStatics.ExecuteActionOnPlayingId(o, u, t, e); 1 === u ? this.OnAudioRecordPause?.(a) : 2 === u && this.OnAudioRecordResume?.(a))
            })
        }
    }
    static SeekOnEvent(e, o; i = {})
    {
        if (!e || e.length < 1) Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 43, "[Core.AudioSystem] 空的音频事件event参数");
        else
        {
            const s = void 0 !== i.Actor;
            this.h8.Enqueue(() =>
            {
                var t;
                s && !i.Actor?.IsValid() ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 57, "[Core.AudioSystem] 绑定的 Actor 已失效，跳过执行") : void 0 === i.Handle ? UE.KuroAudioStatics.SeekOnEventName(e, o, i.Actor, void 0, i.SnapToMarker) : (t = this._8.get(i.Handle)) && UE.KuroAudioStatics.SeekOnEventName(e, o, i.Actor, t, i.SnapToMarker)
            })
        }
    }
    static GetSourcePlayPosition(t; e = !1)
    {
        var o;
        t = this._8.get(t);
        if (t) return -1 === (o = UE.KuroAudioStatics.GetSourcePlayPosition(t)) && e && Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 32, "[Core.AudioSystem] GetSourcePlayPosition", ["playingId", t], ["position", o]), -1 === o ? void 0 : o;
        e && Log_1.Log.CheckError() && Log_1.Log.Error("Audio", 32, "[Core.AudioSystem] GetSourcePlayPosition", ["playingId", t])
    }
    static GetSourcePlayPositionWithExtrapolation(t; e = !1)
    {
        var o;
        t = this._8.get(t);
        if (t) return -1 === (o = UE.KuroAudioStatics.GetSourcePlayPosition(t)) && e && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 32, "[Core.AudioSystem] GetSourcePlayPosition", ["playingId", t], ["position", o]), -1 === o ? void 0 : o;
        e && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 32, "[Core.AudioSystem] GetSourcePlayPositionWithExtrapolation", ["playingId", t])
    }
    static SetSwitch(t, e, o)
    {
        this.h8.Enqueue(() =>
        {
            o?.IsValid() ? UE.KuroAudioStatics.SetSwitch(t, e, o) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 57, "[Core.AudioSystem] 绑定的 Actor 已失效，跳过执行")
        })
    }
    static SetState(t, e)
    {
        this.h8.Enqueue(() =>
        {
            UE.KuroAudioStatics.SetState(t, e)
        })
    }
    static SetStateByString(t, e)
    {
        this.h8.Enqueue(() =>
        {
            UE.KuroAudioStatics.SetState(t, e)
        })
    }
    static SetRtpcValue(t, e; o = {})
    {
        const
        {
            Actor: i,
            TransitionDuration: s,
            TransitionFadeCurve: n
        } = o;
        r = void 0 !== i;
        this.h8.Enqueue(() =>
        {
            r && !i?.IsValid() ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 57, "[Core.AudioSystem] 绑定的 Actor 已失效，跳过执行") : UE.KuroAudioStatics.SetRtpcValue(t, e, i, s, n)
        })
    }
    static StopAll(t)
    {
        this.h8.Enqueue(() =>
        {
            t?.IsValid() ? UE.KuroAudioStatics.StopAll(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Audio", 57, "[Core.AudioSystem] 绑定的 Actor 已失效，跳过执行")
        })
    }
    static GetAkComponent(t; e = {})
    {
        var
        {
            SocketName: e,
            OnCreated: o
        } = e;
        let i = void 0;
        i = "string" == typeof e ? FNameUtil_1.FNameUtil.GetDynamicFName(0 < e.length ? e : "None") : e && 0 < e.toString().length ? e : FNameUtil_1.FNameUtil.GetDynamicFName("None");
        e = (0, puerts_1.$ref)(!1);
        let s = void 0;
        return instanceOf(t, UE.Actor) ? s = UE.KuroAudioStatics.GetAkComponent(t.RootComponent, i, e) : instanceOf(t, UE.SceneComponent) && (s = UE.KuroAudioStatics.GetAkComponent(t, i, e)), (0, puerts_1.$unref)(e) && (t = s?.GetOwner(), o) && t && s && o(t, s), s
    }
    static PreloadAudioEvent(t)
    {
        this.a8.PreloadAudioEvent(t)
    }
    static ReleaseAudioEvent(t)
    {
        this.a8.ReleaseAudioEvent(t)
    }
    static async GetAudioEvent(t)
    {
        return await this.a8.GetAudioEvent(t)
    }
}(exports.AudioSystem = AudioSystem).a8 = new AudioEventPool_1.AudioEventPool;
AudioSystem.h8 = new ExecutionQueue_1.ExecutionQueue;
AudioSystem._8 = new Map;
AudioSystem.u8 = new Map;
AudioSystem.OnAudioRecordStart = void 0;
AudioSystem.OnAudioRecordPause = void 0;
AudioSystem.OnAudioRecordResume = void 0;
AudioSystem.OnAudioRecordEnd = void 0;
//# sourceMappingURL=AudioSystem.js.map
