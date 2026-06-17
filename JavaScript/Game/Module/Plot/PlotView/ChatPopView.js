"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChatPopView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    PlotAudioById_1 = require("../../../../Core/Define/ConfigQuery/PlotAudioById"),
    SpeakerById_1 = require("../../../../Core/Define/ConfigQuery/SpeakerById"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    PublicUtil_1 = require("../../../Common/PublicUtil"),
    LevelConditionRegistry_1 = require("../../../LevelGamePlay/LevelConditions/LevelConditionRegistry"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    CiacconaGalDefine_1 = require("../../CiacconaGal/CiacconaGalDefine"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    PlotAudioModel_1 = require("../PlotAudioModel"),
    PlotDefine_1 = require("../PlotDefine"),
    MAX_CHAT_ITEM_COUNT = 2,
    ON_ALL_TALK_FINISHED_DELAY_MS = 2e3,
    VOICE_CALLBACK_TIMEOUT_MS = 1e4,
    PROTAGONIST_ICON_FEMALE =
    "/Game/Aki/UI/UIResources/Common/Image/IconRoleHead256/T_IconRoleHead256_5_a_UI.T_IconRoleHead256_5_a_UI",
    PROTAGONIST_ICON_MALE =
    "/Game/Aki/UI/UIResources/Common/Image/IconRoleHead256/T_IconRoleHead256_4_a_UI.T_IconRoleHead256_4_a_UI";
class ChatPopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Grp = void 0, this.Orp = [], this.Frp = [], this.Nrp = 0, this.sye = !1, this
            .Vrp = !1, this.Hrp = void 0, this.jrp = 0, this.$rp = void 0, this.lZi = AudioSystem_1
            .INVALID_AUDIO_EVENT_VALUE, this.Kjg = 0, this.r0p = void 0, this._r0 = void 0, this.SJd = () => {
                this.Vrp && (this.Wrp(), this.eoo())
            }, this.X7C = () => new ChatItemGrid
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem],
            [2, UE.UIVerticalLayout]
        ]
    }
    OnStart() {
        this.Grp = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.X7C);
        var i = this.OpenParam;
        i && (void 0 !== i.ParentViewId && UiManager_1.UiManager.GetView(i.ParentViewId)
            ?.AddChild(this), i.FlowId && this.LoadFlowData(i.FlowId), this.Hrp = i.OnAllShownCallback, this
            .jrp = i.Condition ?? 0, 0 < this.jrp ? this.Krp() : this.eoo())
    }
    Krp() {
        this.Vrp = !0, this.$rp = new LevelConditionRegistry_1.ConditionPassCallback(this.SJd),
            LevelConditionRegistry_1.LevelConditionRegistry.RegisterConditionGroup(this.jrp, this.$rp) || (this
                .Vrp = !1, this.$rp = void 0, this.eoo())
    }
    Wrp() {
        this.Vrp && (this.Vrp = !1, this.$rp) && (LevelConditionRegistry_1.LevelConditionRegistry
            .UnRegisterConditionGroup(this.jrp, this.$rp), this.$rp = void 0)
    }
    eoo() {
        this.sye || (this.sye = !0, this.ShowNextTalk())
    }
    LoadFlowData(i) {
        this.Orp.length = 0, this.Frp.length = 0, this.Nrp = 0;
        i = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(i[0], Number(i[1]), Number(i[2]));
        if (i)
            for (const o of i)
                if ("ShowTalk" === o.Name)
                    for (const r of o.Params.TalkItems) {
                        var e = r.WhoId ? SpeakerById_1.configSpeakerById.GetConfig(r.WhoId) : void 0,
                            t = e ? PublicUtil_1.PublicUtil.GetConfigTextByTable(0, e.Id) ?? "" : "",
                            e = r.WhoId === PlotDefine_1.PLOT_SELF_SPEAKER_ID ? 1 === ModelManager_1
                            .ModelManager.PlayerInfoModel?.GetPlayerGender() ? PROTAGONIST_ICON_MALE :
                            PROTAGONIST_ICON_FEMALE : e?.HeadIconAsset ?? "",
                            s = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(r.TidTalk ?? "") ?? "";
                        StringUtils_1.StringUtils.IsEmpty(s) || this.Orp.push({
                            Icon: e,
                            Name: t,
                            Message: s,
                            Time: "",
                            TidTalk: r.TidTalk
                        })
                    }
    }
    ShowNextTalk() {
        if (this.Nrp >= this.Orp.length) return !1;
        for (const e of this.Frp) e.IsCompleted = !0;
        var i = this.Orp[this.Nrp];
        return i.IsCompleted = !1, this.Frp.push(i), this.Frp.length > MAX_CHAT_ITEM_COUNT && this.Frp.splice(0,
            this.Frp.length - MAX_CHAT_ITEM_COUNT), this.afp(), this.Nrp++, this.Grp.RefreshByData(this.Frp,
            () => {
                this.fze()
            }), this.Qrp(i), !0
    }
    afp() {
        var e = this.Frp.length - 1;
        for (let i = 0; i < this.Frp.length; i++) {
            var t = this.Frp[i],
                s = e - i;
            0 == s ? (t.DisplayMode = 0, t.IsCompleted = !1) : (t.DisplayMode = 1 == s ? 1 : 2, t
                .IsCompleted = !0)
        }
    }
    Qrp(i) {
        this.Xrp();
        i = i.TidTalk;
        if (i) {
            var e = PlotAudioById_1.configPlotAudioById.GetConfig(i);
            if (e) {
                const t = ++this.Kjg;
                e = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(e);
                this.lZi = AudioSystem_1.AudioSystem.PostEvent(CiacconaGalDefine_1.CIACCONA_VOICE_AUDIO_EVENT,
                    void 0, {
                        ExternalSourceName: CiacconaGalDefine_1.CIACCONA_VOICE_EXTN_SRC_NAME,
                        ExternalSourceMediaName: e,
                        CallbackMask: 1,
                        CallbackHandler: i => {
                            0 === i ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 99,
                                "[ChatPopView] [Error_CALLBACK] EAkCallbackType.EndOfEvent", [
                                    "DialogVersion", this.Kjg
                                ]) : 3 === i && Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 99,
                                "[ChatPopView] [Error_CALLBACK] EAkCallbackType.Duration", [
                                    "DialogVersion", this.Kjg
                                ]), t !== this.Kjg ? Log_1.Log.CheckError() && Log_1.Log.Error(
                                "Plot", 99,
                                "[ChatPopView] [Error_CALLBACK] DialogVersion Not Matched", [
                                    "DialogVersion", this.Kjg
                                ], ["currentVersion", t]) : 0 === i && (this.ur0(), this.lZi =
                                AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.Yrp())
                        }
                    }), this.cr0(t)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "[ChatPopView] 无语音配置，跳过语音", ["tidTalk",
                i
            ]), this.Yrp()
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "[ChatPopView] 无TidTalk，跳过语音"), this.Yrp()
    }
    Yrp() {
        !this.sye || this.ShowNextTalk() || this.o0p()
    }
    o0p() {
        this.n0p(), this.r0p = TimerSystem_1.TimerSystem.Delay(() => {
            this.r0p = void 0, this.zrp()
        }, ON_ALL_TALK_FINISHED_DELAY_MS)
    }
    zrp() {
        this.sye = !1, this.Hrp?.(), this.CloseMe()
    }
    HasMoreTalks() {
        return this.Nrp < this.Orp.length
    }
    GetRemainingTalkCount() {
        return this.Orp.length - this.Nrp
    }
    Xrp() {
        this.Kjg++, this.ur0(), AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 0, {
            TransitionDuration: 0
        }), this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.Wrp(), this.Xrp(), this.n0p(), this.ur0()
    }
    n0p() {
        this.r0p && (TimerSystem_1.TimerSystem.Remove(this.r0p), this.r0p = void 0)
    }
    cr0(i) {
        this.ur0(), this._r0 = TimerSystem_1.TimerSystem.Delay(() => {
            this._r0 = void 0, i === this.Kjg && (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 99,
                "[ChatPopView] [Error_CALLBACK] Voice callback timeout, auto continue", [
                    "DialogVersion", this.Kjg
                ]), this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.Yrp())
        }, VOICE_CALLBACK_TIMEOUT_MS)
    }
    ur0() {
        this._r0 && (TimerSystem_1.TimerSystem.Remove(this._r0), this._r0 = void 0)
    }
    fze() {
        var i, e, t = this.GetScrollViewWithScrollbar(0);
        t && (e = 0 < (i = ((e = this.GetVerticalLayout(2)
                    ?.GetRootComponent())
                ?.GetAttachUIChildren())
            ?.Num() ?? 0) ? e.GetAttachUIChild(i - 1) : void 0, t.ScrollToBottomLater(e, !1))
    }
}
exports.ChatPopView = ChatPopView;
class ChatItemGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this._Vf = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        this._Vf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this._Vf?.Clear(), this._Vf = void 0
    }
    Refresh(i, e, t) {
        var s = ModelManager_1.ModelManager.PlotModel.PlotTextReplacer.Replace(i.Name) ?? i.Name,
            o = ModelManager_1.ModelManager.PlotModel.PlotTextReplacer.Replace(i.Message) ?? i.Message,
            s = (this.GetText(2)
                ?.SetText(s), this.GetText(3)
                ?.SetText(o), StringUtils_1.StringUtils.IsEmpty(i.Icon) || this.SetTextureByPath(i.Icon, this
                    .GetTexture(1)), i.DisplayMode);
        this.hfp(s)
    }
    hfp(i) {
        0 === i ? (this._Vf?.PlayLevelSequenceByName("Start"), this.GetItem(4)
            ?.SetUIActive(!1), this.GetItem(5)
            ?.SetUIActive(!1)) : 1 === i ? (this.GetItem(4)
            ?.SetUIActive(!0), this.GetItem(5)
            ?.SetUIActive(!0)) : 2 === i && (this._Vf?.PlayLevelSequenceByName("Close"), this.GetItem(4)
            ?.SetUIActive(!0), this.GetItem(5)
            ?.SetUIActive(!0))
    }
}
//# sourceMappingURL=ChatPopView.js.map
