"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleMusicPlayerController = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
Net_1 = require("../../../../Core/Net/Net");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
Global_1 = require("../../../Global");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
DELAY_SEND_FAVORITE_UPDATE_REQUEST_TIME = 1e3;
class MotorcycleMusicPlayerController extends ControllerBase_1.ControllerBase
{
    static async GetMusicInfoRequest()
    {
        var e = new Protocol_1.Aki.Protocol.up_;
        e = await Net_1.Net.CallAsync(19247, e);
        if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19247);
        else
        {
            this.GetLimitMusicInfoRequest(e.$Ev);
            var t = [];
            i = e.Lzm ?? [];
            for (const o of e.$Ev ?? []) o.KEv && t.push(...o.KEv);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 113, "获取收藏专辑id为", ["CollectMusicIds", i]);
            this.JJm = i;
            ModelManager_1.ModelManager.PhonographModel.UnlockMusicIds = t, ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetFavoriteMusicList(i)
        }
    }
    static GetLimitMusicInfoRequest(e)
    {
        var t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
        if (e && 0 !== e.length)
        {
            var i = new Map;
            o = new Map;
            for (const n of e)
            {
                var r = MathUtils_1.MathUtils.LongToNumber(n.cps);
                a = MathUtils_1.MathUtils.LongToNumber(n.dps);
                s = {
                    AlbumId: n.WEv,
                    BeginTime: r,
                    EndTime: a,
                    MusicIds: new Set(n.KEv ?? [])
                };
                i.set(s.AlbumId, s);
                for (const _ of s.MusicIds) o.set(_, s)
            }
            t.SetAlbumTimeInfoMaps(i, o)
        }
        else t.ClearAlbumTimeInfos()
    }
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGetPlayerBasicInfo; this.Wvi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle; this.E6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BackLoginView; this.loo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAggroAdd; this.lWe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAggroRemoved; this.cWe), !0
    }
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGetPlayerBasicInfo; this.Wvi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle; this.E6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BackLoginView; this.loo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAggroAdd; this.lWe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAggroRemoved; this.cWe);
        this.Pef();
        this.Izf();
        this.tDg();
        this.$QC.clear(), !0
    }
    static async LCf()
    {
        var e, t;
        i = ModelManager_1.ModelManager.PhonographModel.GetUnlockItemIds();
        0 === i.length ? (await this.GetMusicInfoRequest(); this.FCy()) : (i = await this.UnlockMusicRequest(i), await this.GetMusicInfoRequest(); this.FCy(), i && 0 < i.length && (t = (e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel).GetUnlockMusicByAlbum(e.GetCurPlayAlbum()).map(e => e.Id); e.SetPlayList(t), e.AddMusicListToNew(i), UiManager_1.UiManager.OpenView("MotorMusicNewMusicTips", i)))
    }
    static FCy()
    {
        var e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
        t = e.GetCurPlayAlbum();
        e.ShouldFallbackForExpired(t) && (this.Pef(); this.StopMusic(), e.SwitchToDefaultAlbumWithoutPlay(); t = e.GetUnlockMusicByAlbum(e.GetCurPlayAlbum()).map(e => e.Id); e.SetPlayList(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorMusicForceRefresh; e.GetCurPlayAlbum()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorSwitchMusic), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorMusic_TimeLimited_tips"))
    }
    static Pef()
    {
        this.Uef && (TimerSystem_1.TimerSystem.Remove(this.Uef); this.Uef = void 0)
    }
    static async UnlockMusicRequest(e)
    {
        var t = new Protocol_1.Aki.Protocol._p_;
        e = (t.bMs = e, await Net_1.Net.CallAsync(15391, t));
        return e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19978), []) : (ModelManager_1.ModelManager.PhonographModel.NewMusicIds = e.eL_, e.eL_) : []
    }
    static CheckIsEnable(e = !1)
    {
        return !(!ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsEnable || !this.uSf) || (e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorMusicTips08"), !1)
    }
    static OpenMusicPlayerView()
    {
        this.CheckIsEnable(!0) && UiManager_1.UiManager.OpenView("MotorcycleMusicPlayerView")
    }
    static PlayDefaultMusic()
    {
        let e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleCurPlayAlbumId);
        t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleCurPlayMusicId);
        var i = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
        o = (void 0 === e && (e = ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetDefaultAlbumId()); i.GetUnlockMusicByAlbum(e).map(e => e.Id));
        void 0 === t && (t = o[0]);
        i.SetPlayList(o);
        this.PlayAlbumMusic(e, t)
    }
    static PlayAlbumMusic(e, t)
    {
        if (this.CheckIsEnable(!0))
        {
            const o = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
            var i = (ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicById(t)?.Album ?? []).find(e => o.IsTimeLimitAlbum(e));
            if (o.ShouldFallbackForExpired(e) || void 0 !== i && o.ShouldFallbackForExpired(i)) this.NCy();
            else
            {
                o.IsMusicNew(t) && o.ClearMusicNew(t);
                o.SetCurPlayMusic(e, t);
                i = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicById(t);
                if (i)
                {
                    this.StopMusic();
                    const r = AudioSystem_1.AudioSystem.PostEvent(i.MusicEvent, Global_1.Global.CharacterCameraManager,
                    {
                        CallbackMask: 1,
                        CallbackHandler: (e, t) =>
                        {
                            0 === e && r === this.xDm && this.Ivg()
                        }
                    });
                    ModelManager_1.ModelManager.PhonographModel.GetMusicDuration(t).then(e =>
                    {
                        o.CurrentPlayMusicTotalTime = Math.trunc(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorSwitchMusic)
                    });
                    this.sye = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorSwitchMusic);
                    this.xDm = r, AudioSystem_1.AudioSystem.SetState("system_motor_radio", "playing");
                    i = new LogReportDefine_1.MotorcycleMusicPlayLogEvent;
                    i.i_item_id = t;
                    i.i_album_id = e, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i)
                }
            }
        }
    }
    static StopMusic()
    {
        var e = this.xDm;
        this.xDm = -1;
        this.sye = !1, -1 !== e && AudioSystem_1.AudioSystem.ExecuteAction(e, 0);
        ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.CurrentPlayMusicTotalTime = 0, AudioSystem_1.AudioSystem.SetState("system_motor_radio", "none")
    }
    static GetCurrentPlayTimeFromAudio()
    {
        var e;
        return -1 === this.xDm || void 0 === (e = AudioSystem_1.AudioSystem.GetSourcePlayPosition(this.xDm)) ? 0 : Math.floor(e * CommonDefine_1.SECOND_PER_MILLIONSECOND)
    }
    static caf(e)
    {
        this.sye && (AudioSystem_1.AudioSystem.ExecuteAction(this.xDm, 1,
        {
            TransitionDuration: e
        }); this.sye = !1, AudioSystem_1.AudioSystem.SetState("system_motor_radio", "none"))
    }
    static PauseMusic()
    {
        this.CheckIsEnable(!0) && -1 !== this.xDm && (this.caf(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFadeOutTime()), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetIsPause(!0))
    }
    static ResumeMusic()
    {
        var e, t, i, o;
        this.CheckIsEnable(!0) && ((e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel).ShouldFallbackForExpired(e.GetCurPlayAlbum()) ? this.NCy() : -1 === this.xDm ? (t = (e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel).GetCurPlayAlbum(); i = e.GetCurPlayMusicId(), -1 === t || -1 === i ? this.PlayDefaultMusic() : (0 === e.GetCurrentPlayList().length && (o = e.GetUnlockMusicByAlbum(t).map(e => e.Id); e.SetPlayList(o)); this.PlayAlbumMusic(t, i))) : this.PCf(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFadeInTime()))
    }
    static PCf(e)
    {
        this.sye || (e = e ?? ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFadeInTime(), AudioSystem_1.AudioSystem.ExecuteAction(this.xDm, 2,
        {
            TransitionDuration: e
        }); this.sye = !0, ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetIsPause(!1), AudioSystem_1.AudioSystem.SetState("system_motor_radio", "playing"))
    }
    static QuickPlayMusic(t = !0)
    {
        if (this.CheckIsEnable(!0))
        {
            const a = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
            var i = a.GetCurPlayAlbum();
            if (0 === a.GetCurrentPlayList().length) this.PlayAlbumMusic(a.GetCurPlayAlbum(); a.GetCurPlayMusicId());
            else switch (a.GetPlayMode())
            {
                case 0:
                case 2:
                    var o = a.GetCurrentPlayList();
                    r = o.findIndex(e => e === a.GetCurPlayMusicId());
                    if (-1 !== r)
                    {
                        let e = 0;
                        e = t ? (r + 1) % o.length : (r - 1 + o.length) % o.length;
                        this.PlayAlbumMusic(i, o[e])
                    }
                    else 0 < o.length && this.PlayAlbumMusic(i, o[0]);
                    break;
                case 1:
                    t ? this.qDm(i) : (-1 === (r = a.GetPrevMusicId()) ? this.qDm(i) : this.PlayAlbumMusic(i, r), a.ClearPrevMusicId())
            }
        }
    }
    static qDm(e)
    {
        const t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
        var i = Array.from(t.GetCurrentPlayList());
        o = (1 < i.length && -1 !== (o = i.findIndex(e => e === t.GetCurPlayMusicId())) && i.splice(o, 1), MathUtils_1.MathUtils.GetRandomItem(i));
        o && this.PlayAlbumMusic(e, o)
    }
    static Ivg()
    {
        var e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
        e.ShouldFallbackForExpired(e.GetCurPlayAlbum()) ? this.NCy() : this.sye ? 2 !== e.GetPlayMode() ? this.QuickPlayMusic() : this.PlayAlbumMusic(e.GetCurPlayAlbum(); e.GetCurPlayMusicId()) : this.StopMusic()
    }
    static NCy()
    {
        var e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
        t = (this.StopMusic(), e.SwitchToDefaultAlbumWithoutPlay(); e.GetUnlockMusicByAlbum(e.GetCurPlayAlbum()).map(e => e.Id));
        e.SetPlayList(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorMusicForceRefresh; e.GetCurPlayAlbum()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorSwitchMusic), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorMusic_TimeLimited_tips")
    }
    static SendFavoriteUpdateRequest()
    {
        const i = this.JJm;
        var e;
        t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList();
        t.length === i.length && t.every((e, t) => e === i[t]) || ((e = Protocol_1.Aki.Protocol.bzm.create()).Lzm = Array.from(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Motor", 113, "上报收藏专辑id为", ["curList", t]); this.JJm = e.Lzm, Net_1.Net.Call(24815, e; e =>
        {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29261)
        }))
    }
    static GSg(e, t)
    {
        var i = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
        t && !t() || (t = i.IsEnable, e(), t !== i.IsEnable && this.IRl())
    }
    static PushAreaDisableCount()
    {
        this.GSg(() =>
        {
            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IncreaseDisableCount()
        })
    }
    static PopAreaDisableCount()
    {
        this.GSg(() =>
        {
            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.DecreaseDisableCount()
        }, () => !ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsEnable)
    }
    static SetFunctionEnable(e)
    {
        this.GSg(() =>
        {
            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetFunctionEnable(e)
        })
    }
    static IRl()
    {
        var e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
        t = e.IsEnable;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorMusicEnableStateChanged, t);
        this.uSf && (!t && this.sye ? this.caf(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetInterruptFadeOutTime()) : t && (e.ShouldFallbackForExpired(e.GetCurPlayAlbum()) ? this.NCy() : e.GetIsPause() || this.PCf(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetRestartFadeInTime())))
    }
    static RequestToggleMusicFavorite(e)
    {
        return !!ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.ToggleMusicFavorite(e) && (this.Tzf(), !0)
    }
    static Tzf()
    {
        this.bzf && (TimerSystem_1.TimerSystem.Remove(this.bzf); this.bzf = void 0);
        this.bzf = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.SendFavoriteUpdateRequest();
            this.bzf = void 0
        }, DELAY_SEND_FAVORITE_UPDATE_REQUEST_TIME)
    }
    static Izf()
    {
        this.bzf && (TimerSystem_1.TimerSystem.Remove(this.bzf); this.bzf = void 0)
    }
    static tDg()
    {
        this.iDg && (TimerSystem_1.TimerSystem.Remove(this.iDg); this.iDg = void 0)
    }
}
exports.MotorcycleMusicPlayerController = MotorcycleMusicPlayerController, (_a = MotorcycleMusicPlayerController).xDm = -1;
MotorcycleMusicPlayerController.JJm = [];
MotorcycleMusicPlayerController.Uef = void 0;
MotorcycleMusicPlayerController.sye = !1;
MotorcycleMusicPlayerController.uSf = !1;
MotorcycleMusicPlayerController.bzf = void 0;
MotorcycleMusicPlayerController.iDg = void 0;
MotorcycleMusicPlayerController.Bef = () =>
{
    -1 === ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId() || -1 === _a.xDm ? _a.PlayDefaultMusic() : ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause() || _a.ResumeMusic();
    _a.Uef = void 0
};
MotorcycleMusicPlayerController.M6l = e =>
{
    ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && e.IsDriver && "Motorcycle" === e.VehicleType && e.IsRolePassenger(!0) && (_a.iDg ? _a.tDg() : (_a.uSf = !0, _a.LCf(), AudioSystem_1.AudioSystem.SetRtpcValue("phonograph_switch_to_2d", 1), _a.Pef(), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsEnable && (_a.Uef = TimerSystem_1.TimerSystem.Delay(_a.Bef, ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetStartDelay()))))
};
MotorcycleMusicPlayerController.E6l = e =>
{
    ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && e.IsDriver && "Motorcycle" === e.VehicleType && e.IsRolePassenger(!0) && (_a.tDg(); _a.iDg = TimerSystem_1.TimerSystem.Next(() =>
    {
        _a.iDg = void 0;
        _a.uSf = !1, _a.Pef(), AudioSystem_1.AudioSystem.SetRtpcValue("phonograph_switch_to_2d", 0), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsEnable && !ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause() && _a.caf(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFadeOutTime())
    }))
};
MotorcycleMusicPlayerController.Wvi = () =>
{
    _a.GetMusicInfoRequest(), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.LoadLocalStorageData()
};
MotorcycleMusicPlayerController.loo = () =>
{
    _a.StopMusic()
}, MotorcycleMusicPlayerController.$QC = new Set;
MotorcycleMusicPlayerController.lWe = e =>
{
    for (const t of e)(EntitySystem_1.EntitySystem.Get(t)?.GetComponent(0)?.GetAttributeComponent())?.FightMusicBanRadioMusic && _a.$QC.add(t);
    _a.GSg(() =>
    {
        ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetFightMusicEnable(0 === _a.$QC.size)
    })
};
MotorcycleMusicPlayerController.cWe = e =>
{
    for (const t of e) _a.$QC.has(t) && _a.$QC.delete(t);
    _a.GSg(() =>
    {
        ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetFightMusicEnable(0 === _a.$QC.size)
    })
};
//# sourceMappingURL=MotorcycleMusicPlayerController.js.map
