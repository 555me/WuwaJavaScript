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
    PROTAGONIST_ICON_FEMALE = "/Game/Aki/UI/UIResources/Common/Image/IconRoleHead256/T_IconRoleHead256_5_a_UI.T_IconRoleHead256_5_a_UI",
    PROTAGONIST_ICON_MALE = "/Game/Aki/UI/UIResources/Common/Image/IconRoleHead256/T_IconRoleHead256_4_a_UI.T_IconRoleHead256_4_a_UI";
class ChatPopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yYC = void 0, this.SYC = [], this.MYC = [], this.EYC = 0, this.sye = !1, this.IYC = !1, this.TYC = void 0, this.RYC = 0, this.LYC = void 0, this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.Kjg = 0, this.Tap = void 0, this.i0p = void 0, this.SJd = () => {
            this.IYC && (this.bYC(), this.eoo())
        }, this.oFC = () => new ChatItemGrid
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem],
            [2, UE.UIVerticalLayout]
        ]
    }
    OnStart() {
        this.yYC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.oFC);
        var i = this.OpenParam;
        i && (void 0 !== i.ParentViewId && UiManager_1.UiManager.GetView(i.ParentViewId)?.AddChild(this), i.FlowId && this.LoadFlowData(i.FlowId), this.TYC = i.OnAllShownCallback, this.RYC = i.Condition ?? 0, 0 < this.RYC ? this.wYC() : this.eoo())
    }
    wYC() {
        this.IYC = !0, this.LYC = new LevelConditionRegistry_1.ConditionPassCallback(this.SJd), LevelConditionRegistry_1.LevelConditionRegistry.RegisterConditionGroup(this.RYC, this.LYC) || (this.IYC = !1, this.LYC = void 0, this.eoo())
    }
    bYC() {
        this.IYC && (this.IYC = !1, this.LYC) && (LevelConditionRegistry_1.LevelConditionRegistry.UnRegisterConditionGroup(this.RYC, this.LYC), this.LYC = void 0)
    }
    eoo() {
        this.sye || (this.sye = !0, this.ShowNextTalk())
    }
    LoadFlowData(i) {
        this.SYC.length = 0, this.MYC.length = 0, this.EYC = 0;
        i = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(i[0], Number(i[1]), Number(i[2]));
        if (i)
            for (const o of i)
                if ("ShowTalk" === o.Name)
                    for (const r of o.Params.TalkItems) {
                        var e = r.WhoId ? SpeakerById_1.configSpeakerById.GetConfig(r.WhoId) : void 0,
                            t = e ? PublicUtil_1.PublicUtil.GetConfigTextByTable(0, e.Id) ?? "" : "",
                            e = r.WhoId === PlotDefine_1.PLOT_SELF_SPEAKER_ID ? 1 === ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerGender() ? PROTAGONIST_ICON_MALE : PROTAGONIST_ICON_FEMALE : e?.HeadIconAsset ?? "",
                            s = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(r.TidTalk ?? "") ?? "";
                        StringUtils_1.StringUtils.IsEmpty(s) || this.SYC.push({
                            Icon: e,
                            Name: t,
                            Message: s,
                            Time: "",
                            TidTalk: r.TidTalk
                        })
                    }
    }
    ShowNextTalk() {
        if (this.EYC >= this.SYC.length) return !1;
        for (const e of this.MYC) e.IsCompleted = !0;
        var i = this.SYC[this.EYC];
        return i.IsCompleted = !1, this.MYC.push(i), this.MYC.length > MAX_CHAT_ITEM_COUNT && this.MYC.splice(0, this.MYC.length - MAX_CHAT_ITEM_COUNT), this.Knp(), this.EYC++, this.yYC.RefreshByData(this.MYC, () => {
            this.fze()
        }), this.PYC(i), !0
    }
    Knp() {
        var e = this.MYC.length - 1;
        for (let i = 0; i < this.MYC.length; i++) {
            var t = this.MYC[i],
                s = e - i;
            0 == s ? (t.DisplayMode = 0, t.IsCompleted = !1) : (t.DisplayMode = 1 == s ? 1 : 2, t.IsCompleted = !0)
        }
    }
    PYC(i) {
        this.AYC();
        i = i.TidTalk;
        if (i) {
            var e = PlotAudioById_1.configPlotAudioById.GetConfig(i);
            if (e) {
                const t = ++this.Kjg;
                e = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(e);
                this.lZi = AudioSystem_1.AudioSystem.PostEvent(CiacconaGalDefine_1.CIACCONA_VOICE_AUDIO_EVENT, void 0, {
                    ExternalSourceName: CiacconaGalDefine_1.CIACCONA_VOICE_EXTN_SRC_NAME,
                    ExternalSourceMediaName: e,
                    CallbackMask: 1,
                    CallbackHandler: i => {
                        0 === i ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 99, "[ChatPopView] [Error_CALLBACK] EAkCallbackType.EndOfEvent", ["DialogVersion", this.Kjg]) : 3 === i && Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 99, "[ChatPopView] [Error_CALLBACK] EAkCallbackType.Duration", ["DialogVersion", this.Kjg]), t !== this.Kjg ? Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 99, "[ChatPopView] [Error_CALLBACK] DialogVersion Not Matched", ["DialogVersion", this.Kjg], ["currentVersion", t]) : 0 === i && (this.r0p(), this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.UYC())
                    }
                }), this.o0p(t)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "[ChatPopView] 无语音配置，跳过语音", ["tidTalk", i]), this.UYC()
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "[ChatPopView] 无TidTalk，跳过语音"), this.UYC()
    }
    UYC() {
        !this.sye || this.ShowNextTalk() || this.Rap()
    }
    Rap() {
        this.Lap(), this.Tap = TimerSystem_1.TimerSystem.Delay(() => {
            this.Tap = void 0, this.DYC()
        }, ON_ALL_TALK_FINISHED_DELAY_MS)
    }
    DYC() {
        this.sye = !1, this.TYC?.(), this.CloseMe()
    }
    HasMoreTalks() {
        return this.EYC < this.SYC.length
    }
    GetRemainingTalkCount() {
        return this.SYC.length - this.EYC
    }
    AYC() {
        this.Kjg++, this.r0p(), AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 0, {
            TransitionDuration: 0
        }), this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.bYC(), this.AYC(), this.Lap(), this.r0p()
    }
    Lap() {
        this.Tap && (TimerSystem_1.TimerSystem.Remove(this.Tap), this.Tap = void 0)
    }
    o0p(i) {
        this.r0p(), this.i0p = TimerSystem_1.TimerSystem.Delay(() => {
            this.i0p = void 0, i === this.Kjg && (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 99, "[ChatPopView] [Error_CALLBACK] Voice callback timeout, auto continue", ["DialogVersion", this.Kjg]), this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.UYC())
        }, VOICE_CALLBACK_TIMEOUT_MS)
    }
    r0p() {
        this.i0p && (TimerSystem_1.TimerSystem.Remove(this.i0p), this.i0p = void 0)
    }
    fze() {
        var i, e, t = this.GetScrollViewWithScrollbar(0);
        t && (e = 0 < (i = ((e = this.GetVerticalLayout(2)?.GetRootComponent())?.GetAttachUIChildren())?.Num() ?? 0) ? e.GetAttachUIChild(i - 1) : void 0, t.ScrollToBottomLater(e, !1))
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
            s = (this.GetText(2)?.SetText(s), this.GetText(3)?.SetText(o), StringUtils_1.StringUtils.IsEmpty(i.Icon) || this.SetTextureByPath(i.Icon, this.GetTexture(1)), i.DisplayMode);
        this.Qnp(s)
    }
    Qnp(i) {
        0 === i ? (this._Vf?.PlayLevelSequenceByName("Start"), this.GetItem(4)?.SetUIActive(!1), this.GetItem(5)?.SetUIActive(!1)) : 1 === i ? (this.GetItem(4)?.SetUIActive(!0), this.GetItem(5)?.SetUIActive(!0)) : 2 === i && (this._Vf?.PlayLevelSequenceByName("Close"), this.GetItem(4)?.SetUIActive(!0), this.GetItem(5)?.SetUIActive(!0))
    }
}
//# sourceMappingURL=ChatPopView.js.map