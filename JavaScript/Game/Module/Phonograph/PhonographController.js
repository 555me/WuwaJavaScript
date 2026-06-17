"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhonographController = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    ErrorCodeController_1 = require("../ErrorCode/ErrorCodeController"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController");
class PhonographController extends UiControllerBase_1.UiControllerBase {
        static OnRegisterNetEvent() {
            Net_1.Net.Register(25165, PhonographController.OnPhantomMusicNotify)
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(25165)
        }
        static OnLeaveLevel() {
            return ModelManager_1.ModelManager.PhonographModel.GlobalMusicId = 0, this.StopMusic(), !0
        }
        static async UnlockMusicRequest(e) {
            var r = new Protocol_1.Aki.Protocol._p_,
                e = (r.bMs = e, await Net_1.Net.CallAsync(19309, r));
            if (!e) return !1;
            if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) {
                const o = await UiManager_1.UiManager.OpenViewAsync("PhonographNewMusicView", {
                    UnlockMusicList: [],
                    CloseCallback: this.OpenView
                });
                return void 0 !== o
            }
            ModelManager_1.ModelManager.PhonographModel.NewMusicIds = e.eL_;
            const o = await UiManager_1.UiManager.OpenViewAsync("PhonographNewMusicView", {
                UnlockMusicList: e.eL_,
                CloseCallback: this.OpenView
            });
            return void 0 !== o
        }
        static SendMusicSaveRequest(e) {
            var r = new Protocol_1.Aki.Protocol.y0g;
            r.E0g = e, Net_1.Net.Call(29033, r, e => {
                e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 29033)
            })
        }
        static SwitchMusicRequest(r, o) {
            var e = new Protocol_1.Aki.Protocol.mp_;
            e.SPl = r, Net_1.Net.Call(17716, e, e => {
                e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsById("PhonographSwitchMusicSuccess"),
                    ModelManager_1.ModelManager.PhonographModel.RecordMusicId = r, o())
            })
        }
        static async GetMusicInfoRequest() {
            var e = new Protocol_1.Aki.Protocol.up_,
                e = await Net_1.Net.CallAsync(26661, e);
            if (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) return ModelManager_1.ModelManager.PhonographModel
                .UnlockMusicIds = e.tL_, e;
            ErrorCodeController_1.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26661)
        }
        static PlayMusic(r, e = !1) {
            if (e) return this.PlayGlobalMusic(r);
            var e = ModelManager_1.ModelManager.PhonographModel?.EntityActor,
                o = (e?.IsValid() && AudioSystem_1.AudioSystem.StopAll(e), ConfigManager_1.ConfigManager
                    .PhonographConfig?.GetMusicById(r));
            if (!o) return 0;
            if (!e?.IsValid()) return 0;
            this.StopMusic(!1);
            const a = AudioSystem_1.AudioSystem.PostEvent(o.MusicEvent, e, {
                CallbackMask: 1,
                CallbackHandler: (e, r) => {
                    0 === e && a === ModelManager_1.ModelManager.PhonographModel.CurrentMusicHandleId &&
                        this.Ivg()
                }
            });
            return ModelManager_1.ModelManager.PhonographModel.CurrentMusicHandleId = a, ModelManager_1.ModelManager
                .PhonographModel.GetMusicDuration(r)
                .then(e => {
                    ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicTotalTime = e, ModelManager_1
                        .ModelManager.PhonographModel.CurrentPlayMusicTime = 0, ModelManager_1.ModelManager
                        .PhonographModel.CurrentPlayMusicId = r
                }), a
        }
        static PlayGlobalMusic(r, e = !1) {
            if (0 === r) return this.StopMusic(!1), 0;
            if (r === ModelManager_1.ModelManager.PhonographModel.GlobalMusicId && !e) return 0;
            e = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicById(r);
            if (!e) return 0;
            this.StopMusic(!1), AudioSystem_1.AudioSystem.SetRtpcValue("phonograph_switch_to_2d", 1);
            const o = AudioSystem_1.AudioSystem.PostEvent(e.MusicEvent, void 0, {
                CallbackMask: 1,
                CallbackHandler: (e, r) => {
                    0 === e && o === ModelManager_1.ModelManager.PhonographModel.CurrentMusicHandleId &&
                        this.Ivg()
                }
            });
            return ModelManager_1.ModelManager.PhonographModel.CurrentMusicHandleId = o, ModelManager_1.ModelManager
                .PhonographModel.GetMusicDuration(r)
                .then(e => {
                    ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicTotalTime = e, ModelManager_1
                        .ModelManager.PhonographModel.CurrentPlayMusicTime = 0, ModelManager_1.ModelManager
                        .PhonographModel.CurrentPlayMusicId = r
                }), o
        }
        static Ivg() {
            0 !== ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicId && ModelManager_1.ModelManager
                .PhonographModel.IsGlobal ? this.PlayGlobalMusic(ModelManager_1.ModelManager.PhonographModel
                    .GlobalMusicId, !0) : this.StopMusic()
        }
        static StopMusic(e = !0) {
            AudioSystem_1.AudioSystem.SetRtpcValue("phonograph_switch_to_2d", 0);
            var r = ModelManager_1.ModelManager.PhonographModel?.EntityActor;
            r?.IsValid() && AudioSystem_1.AudioSystem.StopAll(r), ModelManager_1.ModelManager.PhonographModel
                .CurrentMusicHandleId && (AudioSystem_1.AudioSystem.ExecuteAction(ModelManager_1.ModelManager
                        .PhonographModel.CurrentMusicHandleId, 0), ModelManager_1.ModelManager.PhonographModel
                    .CurrentMusicHandleId = 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnPhonographPlayStop), ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicId = 0,
                ModelManager_1.ModelManager.PhonographModel.CurrentPlayMusicTime = 0, ModelManager_1.ModelManager
                .PhonographModel.CurrentPlayMusicTotalTime = 0, e && EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnPhonographSwitchMusic)
        }
        static PlayMusicByEntityId(e) {
            var r, o, a = ModelManager_1.ModelManager.PhonographModel.GetPlayIdRecord(e),
                a = (0 !== a && AudioSystem_1.AudioSystem.ExecuteAction(a, 0), ModelManager_1.ModelManager
                    .PhonographModel.GetRecordMusicId(e));
            0 !== a && (a = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicById(a)) && (o = ModelManager_1
                    .ModelManager.CreatureModel?.GetEntityByPbDataId(e)) && (r = o.Entity?.CheckGetComponent(1)) &&
                (o = AudioSystem_1.AudioSystem.PostEvent(a.MusicEvent, r.Owner), ModelManager_1.ModelManager
                    .PhonographModel.SetPlayIdRecord(e, o))
        }
        static StopMusicByEntityId(e) {
            var r = ModelManager_1.ModelManager.PhonographModel.GetPlayIdRecord(e);
            0 !== r && (AudioSystem_1.AudioSystem.ExecuteAction(r, 0), ModelManager_1.ModelManager.PhonographModel
                .RemovePlayIdRecord(e))
        }
    }(exports.PhonographController = PhonographController)
    .OnPhantomMusicNotify = e => {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 58, "Server Notify Post Audio", ["musicId", e.E0g]),
            ModelManager_1.ModelManager.PhonographModel.GlobalMusicId = e.E0g, PhonographController.PlayGlobalMusic(e
                .E0g, !0)
    }, PhonographController.OpenView = () => {
        UiManager_1.UiManager.OpenView("PhonographView")
    };
//# sourceMappingURL=PhonographController.js.map
