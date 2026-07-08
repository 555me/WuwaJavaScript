"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HandBookQuestPlotView = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
PlotAudioById_1 = require("../../../Core/Define/ConfigQuery/PlotAudioById");
SpeakerById_1 = require("../../../Core/Define/ConfigQuery/SpeakerById");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
PublicUtil_1 = require("../../Common/PublicUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiViewBase_1 = require("../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem");
UiNavigationNewController_1 = require("../UiNavigation/New/UiNavigationNewController");
LguiUtil_1 = require("../Util/LguiUtil");
DynScrollView_1 = require("../Util/ScrollView/DynScrollView");
HandBookDefine_1 = require("./HandBookDefine");
HandBookQuestPlotItem_1 = require("./HandBookQuestPlotItem");
HandBookQuestPlotList_1 = require("./HandBookQuestPlotList");
HandBootPlotDynamicItem_1 = require("./HandBootPlotDynamicItem");
HandBootQuestDynamicItem_1 = require("./HandBootQuestDynamicItem");
class HandBookQuestPlotView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.NodeScrollView = void 0;
        this.PlotListScrollView = void 0;
        this.n6t = void 0;
        this.xPn = void 0;
        this.PPn = void 0;
        this.wPn = [];
        this.BPn = new Map;
        this.$Bn = void 0;
        this.b9i = 0;
        this.NeedScrollIndex = 0;
        this.GPn = 0;
        this.YBn = !1;
        this.CFn = "";
        this.WQs = !1;
        this.zBn = "";
        this.OPn = new Map;
        this.ZBn = [];
        this.NPn = (i, t, e) =>
        {
            var o = new HandBookQuestPlotItem_1.HandBookQuestPlotItem;
            return o.BindClickCallback(this.ebn), o.BindIsSelectFunction(this.tbn), o
        };
        this.FPn = (i, t, e) =>
        {
            var o = new HandBookQuestPlotList_1.HandBookQuestPlotList;
            return o.BindClickOptionToggleBack(this.Zu), o.BindOnRefreshNode(this.ibn), o
        };
        this.pFe = () =>
        {
            this.CloseMe()
        };
        this.ebn = (e, i) =>
        {
            if (!this.YBn)
            {
                let t = 0;
                var o = this.wPn.length;
                for (let i = 0; i < o; i++) this.wPn[i].NodeText === e && (t = i);
                this.ibn(e);
                this.YBn = !0, Info_1.Info.IsInGamepad() ? this.PlotListScrollView?.ScrollToItemIndexByOffset(t) : this.PlotListScrollView?.ScrollToItemIndex(t);
                this.PlotListScrollView?.BindLateUpdate(() =>
                {
                    this.YBn = !1;
                    this.PlotListScrollView?.UnBindLateUpdate()
                })
            }
        };
        this.kPn = (i = !0, t) =>
        {
            this.wPn = [];
            this.VPn();
            this.PlotListScrollView?.RefreshByData(this.wPn, i);
            this.WQs = !0;
            this.PlotListScrollView?.BindLateUpdate(() =>
            {
                this.WQs = !1, t && this.ibn(t);
                this.fje()
            })
        };
        this._Kd = new Map;
        this.Z9s = [];
        this.Zu = (i, t, e, o) =>
        {
            let s = this.BPn.get(i);
            (s = s || new Map).set(t, e);
            this.BPn.set(i, s);
            this.Z9s.push(i, t, e);
            this.NeedScrollIndex = this.PlotListScrollView?.GetDisplayGridStartIndex() ?? 0;
            this.kPn(), HandBookQuestPlotList_1.HandBookQuestPlotTalkAudioUtil.ClearCurPlayAudio()
        };
        this.wwe = () =>
        {
            HandBookQuestPlotList_1.HandBookQuestPlotTalkAudioUtil.ClearCurPlayAudio();
            this.b9i--;
            this.BPn.clear();
            this.Og()
        };
        this.Pwe = () =>
        {
            HandBookQuestPlotList_1.HandBookQuestPlotTalkAudioUtil.ClearCurPlayAudio();
            this.b9i++;
            this.BPn.clear();
            this.Og()
        };
        this.ibn = t =>
        {
            if (!this.YBn && this.CFn !== t && !this.WQs)
            {
                this.CFn = t;
                let i = !1;
                for (const o of this.NodeScrollView.GetScrollItemItems()) o?.GetTidText() === t ? (o.SetToggleState(1), UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForViewSameGroup(o.GetToggleItem().GetRootComponent()); i = !0) : o.SetToggleState(0);
                if (!i)
                {
                    let i = 0;
                    for (var [e] of this.OPn)
                    {
                        if (e === t) break;
                        i++
                    }
                    this.NodeScrollView?.ScrollToItemIndex(i).finally(() =>
                    {
                        this.NodeScrollView?.GetScrollItemFromIndex(0)?.SetToggleState(1)
                    })
                }
            }
        };
        this.tbn = i => this.CFn === i
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIDynScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIButtonComponent], [6, UE.UIButtonComponent], [7, UE.UIText], [8, UE.UIDynScrollViewComponent]];
        this.BtnBindInfo = [[5;
this.wwe], [6;
this.Pwe]]
    }
    async OnBeforeStartAsync()
    {
        this.PPn = new HandBootPlotDynamicItem_1.HandBootPlotDynamicItem;
        this.PlotListScrollView = new DynScrollView_1.DynamicScrollView(this.GetUIDynScrollViewComponent(8); this.GetItem(4); this.PPn; this.FPn), await this.PlotListScrollView.Init();
        this.xPn = new HandBootQuestDynamicItem_1.HandBootQuestDynamicItem;
        this.NodeScrollView = new DynScrollView_1.DynamicScrollView(this.GetUIDynScrollViewComponent(1); this.GetItem(2); this.xPn; this.NPn), await this.NodeScrollView.Init()
    }
    OnStart()
    {
        this.zBn = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ColonTag") ?? "";
        this.zBn = this.zBn + " ";
        this.n6t = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.n6t.SetCloseCallBack(this.pFe);
        this.n6t.SetHelpBtnActive(!1);
        var i = this.OpenParam;
        this.$Bn = i.ConfigIdList;
        this.b9i = i.Index;
        this.Og()
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhotoSelect; this.$Bn[this.b9i]), HandBookQuestPlotList_1.HandBookQuestPlotTalkAudioUtil.ClearCurPlayAudio()
    }
    Og()
    {
        var e = this.$Bn?.length ?? 0;
        if (this.b9i >= e || this.b9i < 0) Log_1.Log.CheckError() && Log_1.Log.Error("HandBook", 5, "HandBookPlot_剧情图鉴选择任务出错", ["index:";
this.b9i]);
        else
        {
            this.GetButton(5)?.RootUIComp.SetUIActive(0 < this.b9i);
            this.GetButton(6)?.RootUIComp.SetUIActive(this.b9i + 1 < e);
            var e = this.$Bn[this.b9i];
            o = ConfigManager_1.ConfigManager.HandBookConfig.GetPlotHandBookConfig(e);
            if (o)
            {
                if (!ModelManager_1.ModelManager.HandBookModel.GetHandBookInfo(o.Type, e)?.IsRead)
                {
                    var s = o.Type;
                    const u = ConfigManager_1.ConfigManager.HandBookConfig?.GetPlotTypeConfig(s)?.Type;
                    ControllerHolder_1.ControllerHolder.HandBookController.SendIllustratedReadRequest(u, e)
                }
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), o.Descrtption);
                var n = ModelManager_1.ModelManager.QuestNewModel?.GetQuestConfig(o.QuestId);
                s = n?.TidName ? PublicUtil_1.PublicUtil.GetConfigTextByKey(n.TidName) : "";
                this.n6t.SetTitle(s);
                const u = ConfigManager_1.ConfigManager.HandBookConfig?.GetPlotTypeConfig(o.Type);
                e = ConfigManager_1.ConfigManager.HandBookConfig?.GetQuestTab(u.Type);
                this.n6t.SetTitleIcon(e.Icon);
                let i = [];
                for (const g of o.ShowQuestList)
                {
                    var r = ConfigManager_1.ConfigManager.HandBookConfig.GetQuestPlotConfig(g);
                    if (!r) return void(Log_1.Log.CheckError() && Log_1.Log.Error("HandBook", 5, "HandBookPlot_剧情图鉴获取任务对应剧情配置出错", ["questId:", g]));
                    i = i.concat(JSON.parse(r.Data))
                }
                this.OPn.clear();
                this.ZBn = [];
                let t = "";
                for (const v of i)
                {
                    const d = v.IsHideUi ? "" : v.TidTip;
                    if ("" === d)
                    {
                        if ("" === t)
                        {
                            var h = n?.TidName ?? "";
                            a = this.OPn.get(h);
                            if (!a)
                            {
                                (a = []).push(v);
                                t = h;
                                this.OPn.set(h, a);
                                continue
                            }
                        }
                        this.OPn.get(t).push(v)
                    }
                    else if ("" !== t && "" !== d && PublicUtil_1.PublicUtil.GetConfigTextByKey(t) === PublicUtil_1.PublicUtil.GetConfigTextByKey(d)) this.OPn.get(t).push(v);
                    else
                    {
                        let i = this.OPn.get(d);
                        i ? i.push(v) : ((i = []).push(v); t = d; this.OPn.set(d, i))
                    }
                }
                var l;
                _ = [];
                for ([l] of this.OPn)
                {
                    var f = new HandBookDefine_1.HandBookQuestDynamicData;
                    f.TidText = l, _.push(f);
                    this.ZBn.push(l)
                }
                this.NodeScrollView.RefreshByData(_);
                const d = _[0].TidText;
                this.kPn(!1, d)
            }
        }
    }
    VPn()
    {
        let i = 0;
        for (var [t, e] of this.OPn)
        {
            var o;
            s = new HandBookDefine_1.HandBookPlotDynamicData;
            s.NodeText = t;
            s.BelongToNode = t;
            this.wPn.push(s);
            for (const n of e) n.Flow.FlowListName && "" !== n.Flow.FlowListName && (o = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(n.Flow.FlowListName, n.Flow.FlowId, n.Flow.StateId)) && this.HPn(o, i++, t)
        }
    }
    HPn(i, t, e)
    {
        this.GPn = 0;
        for (const l of i)
            if ("PlayMovie" === l.Name) Log_1.Log.CheckDebug() && Log_1.Log.Debug("HandBook", 5, "播片剧情");
            else if ("ShowTalk" === l.Name)
        {
            var o, s;
            n = l.Params.TalkItems;
            let i = 0;
            this._Kd.clear();
            for (const _ of n)
            {
                if (this._Kd.set(_.Id, i++); this.GPn < 0) return;
                if (this.GPn)
                {
                    var r = this._Kd.get(this.GPn);
                    h = this._Kd.get(_.Id);
                    if (!r || h < r) continue
                }
                if ("QTE" === _.Type) Log_1.Log.CheckDebug() && Log_1.Log.Debug("HandBook", 5, "QTE演出，屏蔽");
                else if ("NoTextItem" === _.Type)
                {
                    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("HandBook", 5, "无文本演出，处理跳转"), _.Actions && this.jPn(_.Actions, _.Id)) return
                }
                else
                {
                    if (this.GPn = 0, (_.WhoId || _.TidTalk) && "Option" !== _.Type)
                    {
                        h = new HandBookDefine_1.HandBookPlotDynamicData;
                        r = (h.BelongToNode = e, _.WhoId ? SpeakerById_1.configSpeakerById.GetConfig(_.WhoId) : void 0);
                        let i = "";
                        " " !== (i = r ? PublicUtil_1.PublicUtil.GetConfigTextByTable(0, r.Id) ?? "" : i) && "" !== i && (i += this.zBn);
                        h.TalkOwnerName = i, _.PlayVoice && (a = PlotAudioById_1.configPlotAudioById.GetConfig(_.TidTalk); h.PlotAudio = a);
                        var a = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(_.TidTalk);
                        h.TalkText = a;
                        h.PlotId = t;
                        h.TalkItemId = _.Id;
                        this.wPn.push(h)
                    }
                    if (_.Options && 0 < _.Options.length && (o = this.BPn.get(t)?.get(_.Id) ?? 0; s = _.Options[o]; this.jPn(s.Actions, _.Id); this.tVs(_.Options, o, e, t, _.Id)), _.Actions && this.jPn(_.Actions, _.Id)) return
                }
            }
        }
    }
    jPn(i, t)
    {
        if (i)
            for (const n of i)
            {
                if ("FinishTalk" === n.Name || "FinishState" === n.Name) return !0;
                if ("JumpTalk" === n.Name)
                {
                    var e = n.Params.TalkId;
                    o = this._Kd.get(e);
                    s = this._Kd.get(t);
                    if (o && o <= s)
                    {
                        this.GPn = -1;
                        break
                    }
                    this.GPn = e
                }
            }
        return !1
    }
    tVs(t, e, o, s, n)
    {
        const r = new HandBookDefine_1.HandBookPlotDynamicData;
        r.BelongToNode = o;
        r.OptionTalker = !0;
        this.wPn.push(r);
        for (let i = 0; i < t.length; i++)
        {
            var h = t[i];
            const r = new HandBookDefine_1.HandBookPlotDynamicData;
            r.BelongToNode = o;
            r.OptionIndex = i;
            r.TalkOption = h;
            r.IsChoseOption = e === i;
            r.PlotId = s;
            r.TalkItemId = n;
            this.wPn.push(r)
        }
    }
    fje()
    {
        if (0 < this.Z9s.length)
        {
            for (const i of this.PlotListScrollView?.GetScrollItemItems())
                if (i.OptionData?.TalkOption && i.OptionData?.PlotId === this.Z9s[0] && i.OptionData?.TalkItemId === this.Z9s[1] && i.OptionData?.OptionIndex === this.Z9s[2])
                {
                    TimerSystem_1.TimerSystem.Next(() =>
                    {
                        UiNavigationNewController_1.UiNavigationNewController.SetNavigationFocusForView(i.GetOptionToggle().GetRootComponent())
                    });
                    this.Z9s = [];
                    break
                }
        }
        else this.PlotListScrollView?.UnBindLateUpdate()
    }
}
exports.HandBookQuestPlotView = HandBookQuestPlotView;
//# sourceMappingURL=HandBookQuestPlotView.js.map
