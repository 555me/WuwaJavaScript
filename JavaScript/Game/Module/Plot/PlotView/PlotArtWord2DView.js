"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotArtWord2dView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
FloatingSubtitleLanguageDiffPreprocessor_1 = require("../../../LevelGamePlay/StaticScene/Preprocessor/FloatingSubtitleLanguageDiffPreprocessor");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiLayerType_1 = require("../../../Ui/Define/UiLayerType");
UiModel_1 = require("../../../Ui/UiModel");
LguiUtil_1 = require("../../Util/LguiUtil");
FloatingSubtitleLanguageUtil_1 = require("./FloatingSubtitleLanguageUtil");
PlotArtWord2DTextPanel_1 = require("./PlotArtWord2DTextPanel");
class PlotArtWord2dView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.LrS = [];
        this.b2t = void 0;
        this.wrS = "";
        this.brS = [];
        this.xuC = [];
        this.PrS = -1;
        this.JvM = !0;
        this.ZvM = () =>
        {
            this.J9d()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e;
        t = this.OpenParam;
        t?.SequenceName ? (e = (await this.DrS(t.SequenceName))?.MovieScene) ? (this.wrS = t.SequenceName; this.ArS(e), await this.UrS(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "[PlotArtWord2dView]Sequence资产加载失败", ["sequenceName", t.SequenceName]) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "[PlotArtWord2dView]打开参数未指定SequenceName")
    }
    OnStart()
    {
        if (this.wrS)
        {
            var e = this.RootActor?.GetSequencePlayContextOfKey(this.wrS);
            if (e)
                if (e.bIsAsync = !1, e.ExecutePlay(); this.b2t = this.RootActor?.GetSequencePlayerByKey(this.wrS); this.b2t)
                {
                    var t = UE.NewArray(UE.Actor);
                    for (const i of this.brS) t.Add(i.TextActor);
                    this.b2t.SetBinding(i.BindingId, t), t.Empty();
                    0 < this.brS.length && this.b2t.SequencePlayer?.SetPlaybackPosition(new UE.MovieSceneSequencePlaybackParams(new UE.FrameTime, 0, "", 0, 0)), 0 < this.xuC.length && (this.PrS = 0; this.xrS(this.PrS))
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "[PlotArtWord2dView]Sequence播放器分配失败", ["sequenceName";
this.wrS]);
            else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "[PlotArtWord2dView]界面上找不到指定Sequence", ["sequenceName";
this.wrS])
        }
    }
    async DrS(e)
    {
        if (this.RootActor) return new Promise(t =>
        {
            const i = e =>
            {
                (0, puerts_1.releaseManualReleaseDelegate)(i), t(e)
            };
            this.RootActor.LoadSequenceAssetAsyncByKey(e, (0, puerts_1.toManualReleaseDelegate)(i))
        })
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.ZvM), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.ZvM);
        this.J9d()
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.ZvM), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.ZvM)
    }
    OnBeforeDestroy()
    {
        this.b2t?.SequencePlayer?.Stop();
        this.LrS.length = 0;
        this.brS.length = 0
    }
    eyM()
    {
        var e = UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal);
        return !(e && !UiModel_1.UiModel.CanShowPlotViewWhiteList.has(e.Info.Name)) && 0 === UiModel_1.UiModel.PopList.length
    }
    J9d()
    {
        var e;
        t = this.eyM();
        t !== this.JvM && (e = this.GetItem(0)) && (this.JvM = t; e.SetUIActive(t))
    }
    SwitchToNextMark()
    {
        this.PrS + 1 >= this.xuC.length ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "[PlotArtWord2dView]已在最后一个循环段, 忽略切换标记信号", ["curIndex";
this.PrS]) : (this.PrS++; this.xrS(this.PrS))
    }
    ArS(e)
    {
        var t = e.MarkedFrames;
        i = [];
        for (let e = 0; e < t.Num(); e++)
        {
            var r = t.Get(e);
            i.push(
            {
                Label: r.Label,
                Frame: r.FrameNumber.Value
            })
        }
        i.sort((e, t) => e.Frame - t.Frame), i.length % 2 != 0 && Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "[PlotArtWord2dView]Sequence标记数不是偶数, 末尾标记被忽略", ["count", i.length]);
        this.xuC = [];
        for (let e = 0; e + 1 < i.length; e += 2) this.xuC.push(
        {
            StartLabel: i[e].Label,
            EndLabel: i[e + 1].Label
        })
    }
    async UrS(e)
    {
        var t = this.GetItem(0);
        i = this.GetItem(1);
        if (t && i)
        {
            i.SetUIActive(!1);
            var r = new Set;
            o = e.ObjectBindings;
            for (let e = 0; e < o.Num(); e++)
            {
                var s = o.Get(e).ObjectGuid;
                r.add(`${s.A}_${s.B}_${s.C}_` + s.D)
            }
            var n = e.BindingGroups;
            e = FloatingSubtitleLanguageDiffPreprocessor_1.FloatingSubtitleLanguageDiffPreprocessor.GetLayoutTag();
            a = this.FhM(n, FloatingSubtitleLanguageDiffPreprocessor_1.FLOATING_SUBTITLE_VERTICAL_TAG);
            l = this.FhM(n, FloatingSubtitleLanguageDiffPreprocessor_1.FLOATING_SUBTITLE_HORIZONTAL_TAG);
            for (const f of a) l.has(f) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "[PlotArtWord2dView]同一绑定同时配置VT和HR标签", ["bindingGuid", f]);
            var _ = e === FloatingSubtitleLanguageDiffPreprocessor_1.FLOATING_SUBTITLE_VERTICAL_TAG ? a : l;
            g = new Set([...a, ...l]);
            const c = FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.GetScaleMap(this.wrS);
            var h = [];
            u = n.GetMaxIndex();
            for (let e = 0; e < u; e++)
                if (n.IsValidIndex(e))
                {
                    var d = n.GetKey(e);
                    const P = d.toString();
                    if (!FloatingSubtitleLanguageDiffPreprocessor_1.FloatingSubtitleLanguageDiffPreprocessor.IsLayoutTag(P))
                    {
                        var v = n.Get(d);
                        if (v)
                            for (let e = 0; e < v.IDs.Num(); e++)
                            {
                                const S = v.IDs.Get(e);
                                var L = S.Guid;
                                L = `${L.A}_${L.B}_${L.C}_` + L.D;
                                if (r.has(L))
                                {
                                    if (!g.has(L) || _.has(L))
                                    {
                                        L = LguiUtil_1.LguiUtil.CopyItem(i, t).GetOwner();
                                        const U = new PlotArtWord2DTextPanel_1.PlotArtWord2dTextPanel;
                                        this.LrS.push(U), h.push(U.CreateThenShowByActorAsync(L).then(() =>
                                        {
                                            U.SetTextKey(P), U.ApplyLanguageScale(c.get(P) ?? 1), U.ApplySpaceMark();
                                            U.SetTextAlpha(0);
                                            var e = U.GetTextActor();
                                            e ? this.brS.push(
                                            {
                                                BindingId: S,
                                                TextActor: e
                                            }) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 75, "[PlotArtWord2dView]复制体内找不到UIText节点", ["tag", P])
                                        }))
                                    }
                                }
                                else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "[PlotArtWord2dView]BindingTag指向失效绑定, 已跳过", ["tag", P])
                            }
                    }
                } h.length <= 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 75, "[PlotArtWord2dView]Sequence上没有任何有效BindingTag") : await Promise.all(h)
        }
    }
    FhM(e, t)
    {
        var i = new Set;
        r = e.Get(new UE.FName(t));
        if (r)
            for (let e = 0; e < r.IDs.Num(); e++)
            {
                var o = r.IDs.Get(e).Guid;
                i.add(`${o.A}_${o.B}_${o.C}_` + o.D)
            }
        return i
    }
    xrS(e)
    {
        var e = this.xuC[e];
        t = this.b2t?.SequencePlayer;
        e && t && t.PlayTo_Loop(new UE.MovieSceneSequencePlaybackParams(new UE.FrameTime, 0, e.EndLabel, 2, 0), e.StartLabel)
    }
}
exports.PlotArtWord2dView = PlotArtWord2dView;
//# sourceMappingURL=PlotArtWord2DView.js.map
