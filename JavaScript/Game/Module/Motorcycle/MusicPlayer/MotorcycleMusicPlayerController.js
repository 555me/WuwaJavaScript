"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleMusicPlayerController = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Time_1 = require("../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    Global_1 = require("../../../Global"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    DELAY_SEND_FAVORITE_UPDATE_REQUEST_TIME = 1e3,
    CHECK_UNLOCK_MUSIC_TIME = 200;
class MotorcycleMusicPlayerController extends ControllerBase_1.ControllerBase {
    static async GetMusicInfoRequest() {
        var e = new Protocol_1.Aki.Protocol.up_,
            e = await Net_1.Net.CallAsync(26661, e);
        e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26661) : (this.wYm = e.cXm, ModelManager_1.ModelManager.PhonographModel.UnlockMusicIds = e.tL_, ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetFavoriteMusicList(e.cXm))
    }
    static OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGetPlayerBasicInfo, this.Wvi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BackLoginView, this.loo), !0
    }
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGetPlayerBasicInfo, this.Wvi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BackLoginView, this.loo), this.Qzm(), this.h6f(), !0
    }
    static async kff() {
        var e, t, r;
        Time_1.Time.SystemNow - this.eWf < CHECK_UNLOCK_MUSIC_TIME || 0 !== (e = ModelManager_1.ModelManager.PhonographModel.GetUnlockItemIds()).length && (e = await this.UnlockMusicRequest(e), await this.GetMusicInfoRequest(), e) && 0 < e.length && (r = (t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel).GetUnlockMusicByAlbum(t.GetCurPlayAlbum()).map(e => e.Id), t.SetPlayList(r), t.AddMusicListToNew(e), UiManager_1.UiManager.OpenView("MotorMusicNewMusicTips", e))
    }
    static Qzm() {
        this.Xzm && (TimerSystem_1.TimerSystem.Remove(this.Xzm), this.Xzm = void 0)
    }
    static async UnlockMusicRequest(e) {
        var t = new Protocol_1.Aki.Protocol._p_,
            e = (t.bMs = e, await Net_1.Net.CallAsync(19309, t));
        return e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15522), []) : (ModelManager_1.ModelManager.PhonographModel.NewMusicIds = e.eL_, e.eL_) : []
    }
    static CheckIsEnable(e = !1) {
        return !(!ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsEnable || !this.dpf) || (e && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorMusicTips08"), !1)
    }
    static OpenMusicPlayerView() {
        this.CheckIsEnable(!0) && UiManager_1.UiManager.OpenView("MotorcycleMusicPlayerView")
    }
    static PlayDefaultMusic() {
        let e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleCurPlayAlbumId),
            t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorcycleCurPlayMusicId);
        var r = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel,
            i = (void 0 === e && (e = ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetDefaultAlbumId()), r.GetUnlockMusicByAlbum(e).map(e => e.Id));
        void 0 === t && (t = i[0]), r.SetPlayList(i), this.PlayAlbumMusic(e, t)
    }
    static PlayAlbumMusic(e, t) {
        if (this.CheckIsEnable(!0)) {
            const i = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
            i.IsMusicNew(t) && i.ClearMusicNew(t), i.SetCurPlayMusic(e, t);
            var r = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicById(t);
            if (r) {
                this.StopMusic();
                const o = AudioSystem_1.AudioSystem.PostEvent(r.MusicEvent, Global_1.Global.CharacterCameraManager, {
                    CallbackMask: 1048577,
                    CallbackHandler: (e, t) => {
                        0 === e && o === this.fPm && this.sZf()
                    }
                });
                ModelManager_1.ModelManager.PhonographModel.GetMusicDuration(t).then(e => {
                    i.CurrentPlayMusicTotalTime = Math.trunc(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorSwitchMusic)
                }), this.sye = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorSwitchMusic), this.fPm = o, AudioSystem_1.AudioSystem.SetState("system_motor_radio", "playing");
                r = new LogReportDefine_1.MotorcycleMusicPlayLogEvent;
                r.i_item_id = t, r.i_album_id = e, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(r)
            }
        }
    }
    static StopMusic() {
        var e = this.fPm;
        this.fPm = -1, this.sye = !1, -1 !== e && AudioSystem_1.AudioSystem.ExecuteAction(e, 0), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.CurrentPlayMusicTotalTime = 0, AudioSystem_1.AudioSystem.SetState("system_motor_radio", "none")
    }
    static GetCurrentPlayTimeFromAudio() {
        var e;
        return -1 === this.fPm || void 0 === (e = AudioSystem_1.AudioSystem.GetSourcePlayPosition(this.fPm)) ? 0 : Math.floor(e * CommonDefine_1.SECOND_PER_MILLIONSECOND)
    }
    static Aof(e) {
        this.sye && (AudioSystem_1.AudioSystem.ExecuteAction(this.fPm, 1, {
            TransitionDuration: e
        }), this.sye = !1, AudioSystem_1.AudioSystem.SetState("system_motor_radio", "none"))
    }
    static PauseMusic() {
        this.CheckIsEnable(!0) && -1 !== this.fPm && (this.Aof(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFadeOutTime()), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetIsPause(!0))
    }
    static ResumeMusic() {
        this.CheckIsEnable(!0) && -1 !== this.fPm && this.qff(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFadeInTime())
    }
    static qff(e) {
        this.sye || (e = e ?? ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFadeInTime(), AudioSystem_1.AudioSystem.ExecuteAction(this.fPm, 2, {
            TransitionDuration: e
        }), this.sye = !0, ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetIsPause(!1), AudioSystem_1.AudioSystem.SetState("system_motor_radio", "playing"))
    }
    static QuickPlayMusic(t = !0) {
        if (this.CheckIsEnable(!0)) {
            const a = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
            var r = a.GetCurPlayAlbum();
            if (0 === a.GetCurrentPlayList().length) this.PlayAlbumMusic(a.GetCurPlayAlbum(), a.GetCurPlayMusicId());
            else switch (a.GetPlayMode()) {
                case 0:
                case 2:
                    var i = a.GetCurrentPlayList(),
                        o = i.findIndex(e => e === a.GetCurPlayMusicId());
                    if (-1 !== o) {
                        let e = 0;
                        e = t ? (o + 1) % i.length : (o - 1 + i.length) % i.length, this.PlayAlbumMusic(r, i[e])
                    } else 0 < i.length && this.PlayAlbumMusic(r, i[0]);
                    break;
                case 1:
                    t ? this.pPm(r) : (-1 === (o = a.GetPrevMusicId()) ? this.pPm(r) : this.PlayAlbumMusic(r, o), a.ClearPrevMusicId())
            }
        }
    }
    static pPm(e) {
        const t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
        var r = Array.from(t.GetCurrentPlayList()),
            i = (1 < r.length && -1 !== (i = r.findIndex(e => e === t.GetCurPlayMusicId())) && r.splice(i, 1), MathUtils_1.MathUtils.GetRandomItem(r));
        i && this.PlayAlbumMusic(e, i)
    }
    static sZf() {
        var e;
        this.sye ? 2 !== (e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel).GetPlayMode() ? this.QuickPlayMusic() : this.PlayAlbumMusic(e.GetCurPlayAlbum(), e.GetCurPlayMusicId()) : this.StopMusic()
    }
    static SendFavoriteUpdateRequest() {
        const r = this.wYm;
        var e, t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList();
        t.length === r.length && t.every((e, t) => e === r[t]) || ((e = Protocol_1.Aki.Protocol.lXm.create()).cXm = Array.from(t), this.wYm = e.cXm, Net_1.Net.Call(26662, e, e => {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20837)
        }))
    }
    static BZf(e, t) {
        var r = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
        t && !t() || (t = r.IsEnable, e(), t !== r.IsEnable && this.IRl())
    }
    static PushAreaDisableCount() {
        this.BZf(() => {
            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IncreaseDisableCount()
        })
    }
    static PopAreaDisableCount() {
        this.BZf(() => {
            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.DecreaseDisableCount()
        }, () => !ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsEnable)
    }
    static SetFunctionEnable(e) {
        this.BZf(() => {
            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetFunctionEnable(e)
        })
    }
    static IRl() {
        var e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel,
            t = e.IsEnable;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorMusicEnableStateChanged, t), this.dpf && (!t && this.sye ? this.Aof(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetInterruptFadeOutTime()) : t && !e.GetIsPause() && this.qff(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetRestartFadeInTime()))
    }
    static RequestToggleMusicFavorite(e) {
        return !!ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.ToggleMusicFavorite(e) && (this.l6f(), !0)
    }
    static l6f() {
        this._6f && (TimerSystem_1.TimerSystem.Remove(this._6f), this._6f = void 0), this._6f = TimerSystem_1.TimerSystem.Delay(() => {
            this.SendFavoriteUpdateRequest(), this._6f = void 0
        }, DELAY_SEND_FAVORITE_UPDATE_REQUEST_TIME)
    }
    static h6f() {
        this._6f && (TimerSystem_1.TimerSystem.Remove(this._6f), this._6f = void 0)
    }
}
exports.MotorcycleMusicPlayerController = MotorcycleMusicPlayerController, (_a = MotorcycleMusicPlayerController).fPm = -1, MotorcycleMusicPlayerController.wYm = [], MotorcycleMusicPlayerController.Xzm = void 0, MotorcycleMusicPlayerController.sye = !1, MotorcycleMusicPlayerController.dpf = !1, MotorcycleMusicPlayerController._6f = void 0, MotorcycleMusicPlayerController.eWf = 0, MotorcycleMusicPlayerController.zzm = () => {
    -1 === ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId() || -1 === _a.fPm ? _a.PlayDefaultMusic() : ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause() || _a.ResumeMusic(), _a.Xzm = void 0
}, MotorcycleMusicPlayerController.M6l = e => {
    ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && e.IsDriver && "Motorcycle" === e.VehicleType && e.IsRolePassenger(!0) && (_a.dpf = !0, _a.kff(), AudioSystem_1.AudioSystem.SetRtpcValue("phonograph_switch_to_2d", 1), _a.Qzm(), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsEnable) && (_a.Xzm = TimerSystem_1.TimerSystem.Delay(_a.zzm, ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetStartDelay()))
}, MotorcycleMusicPlayerController.E6l = e => {
    ModelManager_1.ModelManager.FunctionModel?.IsOpen(10098) && e.IsDriver && "Motorcycle" === e.VehicleType && e.IsRolePassenger(!0) && (_a.dpf = !1, _a.eWf = Time_1.Time.SystemNow, _a.Qzm(), AudioSystem_1.AudioSystem.SetRtpcValue("phonograph_switch_to_2d", 0), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsEnable) && !ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause() && _a.Aof(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFadeOutTime())
}, MotorcycleMusicPlayerController.Wvi = () => {
    _a.GetMusicInfoRequest(), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.LoadLocalStorageData()
}, MotorcycleMusicPlayerController.loo = () => {
    _a.StopMusic()
};
//# sourceMappingURL=MotorcycleMusicPlayerController.js.map