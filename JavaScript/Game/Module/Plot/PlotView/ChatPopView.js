"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ChatPopView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    PlotAudioById_1 = require("../../../../Core/Define/ConfigQuery/PlotAudioById"),
    SpeakerById_1 = require("../../../../Core/Define/ConfigQuery/SpeakerById"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    PublicUtil_1 = require("../../../Common/PublicUtil"),
    LevelConditionRegistry_1 = require("../../../LevelGamePlay/LevelConditions/LevelConditionRegistry"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    PlotAudioModel_1 = require("../PlotAudioModel"),
    PlotDefine_1 = require("../PlotDefine"),
    MAX_CHAT_ITEM_COUNT = 2;
class ChatPopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yYC = void 0, this.SYC = [], this.MYC = [], this.EYC = 0, this.sye = !1, this.IYC = !1, this.TYC = void 0, this.RYC = 0, this.LYC = void 0, this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.Kjg = 0, this.SJd = () => {
            this.IYC && (this.bYC(), this.eoo())
        }, this.oFC = () => new ChatItemGrid
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.yYC = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(1).GetOwner(), this.oFC);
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
                        var t = r.WhoId ? SpeakerById_1.configSpeakerById.GetConfig(r.WhoId) : void 0,
                            e = t ? PublicUtil_1.PublicUtil.GetConfigTextByTable(0, t.Id) ?? "" : "",
                            t = t?.HeadRoundIconAsset ?? "",
                            s = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(r.TidTalk ?? "") ?? "";
                        StringUtils_1.StringUtils.IsEmpty(s) || this.SYC.push({
                            Icon: t,
                            Name: e,
                            Message: s,
                            Time: "",
                            TidTalk: r.TidTalk
                        })
                    }
    }
    ShowNextTalk() {
        if (this.EYC >= this.SYC.length) return !1;
        for (const t of this.MYC) t.IsCompleted = !0;
        var i = this.SYC[this.EYC];
        return i.IsCompleted = !1, this.MYC.push(i), this.MYC.length > MAX_CHAT_ITEM_COUNT && this.MYC.splice(0, this.MYC.length - MAX_CHAT_ITEM_COUNT), this.EYC++, this.yYC.RefreshByData(this.MYC, !1, () => {
            this.fze()
        }), this.PYC(i), !0
    }
    PYC(i) {
        this.AYC();
        i = i.TidTalk;
        if (i) {
            var t = PlotAudioById_1.configPlotAudioById.GetConfig(i);
            if (t) {
                const e = ++this.Kjg;
                t = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(t);
                this.lZi = AudioSystem_1.AudioSystem.PostEvent(PlotDefine_1.PLOT_REVIEW_LOG_AUDIO_EVENT, void 0, {
                    ExternalSourceName: PlotDefine_1.PLOT_REVIEW_LOG_EXTERNAL_SOURCE_NAME,
                    ExternalSourceMediaName: t,
                    CallbackMask: 1,
                    CallbackHandler: i => {
                        e === this.Kjg && 0 === i && (this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.UYC())
                    }
                })
            } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Log", 99, "[ChatPopView] 无语音配置，跳过语音", ["tidTalk", i]), this.UYC()
        } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Log", 99, "[ChatPopView] 无TidTalk，跳过语音"), this.UYC()
    }
    UYC() {
        !this.sye || this.ShowNextTalk() || this.DYC()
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
        this.Kjg++, AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 0, {
            TransitionDuration: 0
        }), this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.bYC(), this.AYC()
    }
    fze() {
        this.GetLoopScrollViewComponent(0)?.SetScrollProgress(1)
    }
}
exports.ChatPopView = ChatPopView;
class ChatItemGrid extends GridProxyAbstract_1.GridProxyAbstract {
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
    Refresh(i, t, e) {
        this.GetText(2)?.SetText(i.Name), this.GetText(3)?.SetText(i.Message), StringUtils_1.StringUtils.IsEmpty(i.Icon) || this.SetTextureByPath(i.Icon, this.GetTexture(1));
        i = i.IsCompleted ?? !1;
        this.GetItem(4)?.SetUIActive(i), this.GetItem(5)?.SetUIActive(i)
    }
}
//# sourceMappingURL=ChatPopView.js.map