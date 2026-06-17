"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PlotFlow = exports.PlotCenterText = exports.PlotFlowStateItem = exports.PlotResultInfo = exports.PlotStateInfo = exports.PlotInfo = void 0;
const Pool_1 = require("../../../Core/Container/Pool");
SpeakerById_1 = require("../../../Core/Define/ConfigQuery/SpeakerById");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiModel_1 = require("../../Ui/UiModel");
CAPACITY = 20;
class PlotInfo
{

    constructor()
    {

        this.FlowListName = "";
        this.FlowId = 0;
        this.StateId = 0;
        this.StateActions = void 0;
        this.KeepMusic = !1;
        this.Context = void 0;
        this.IsServerNotify = !1;
        this.FlowIncId = void 0;
        this.IsBackground = !1;
        this.IsBreakdown = !1;
        this.IsServerEnd = !1;
        this.IsAsync = !1;
        this.PlotLevel = "LevelC";
        this.IsWaitAnim = !1;
        this.UiParam = void 0;
        this.CanBeAbandoned = !1;
        this.FadeBegin = void 0;
        this.Pos = void 0;
        this.KeepMainRolePose = !1;
        this.CheckPreload = !1;
        this.Seamless = !1;
        this.PreloadSequenceUiData = new Array;
        this.PromptStyle = void 0;
        this.BlockAudio = void 0;
        this.Callback = void 0;
        this.IsTeleportTransition = !1;
        this.tI1 = void 0
    }
    Init(t, i, s, o, e, h, r, l, n; d = {}; v = !1; a = !1, c; I = !1, P; u = !1)
    {

        this.FlowListName = s;
        this.FlowId = o;
        this.StateId = e;
        this.StateActions = h;
        this.KeepMusic = r;
        this.IsServerNotify = t;
        this.Context = l;
        this.FlowIncId = i;
        this.IsBackground = a;
        this.IsBreakdown = !1;
        this.IsAsync = n;
        this.UiParam = d;
        this.CanBeAbandoned = v;
        this.Pos = c;
        this.CheckPreload = I;
        this.Callback = P;
        this.IsTeleportTransition = u;
        this.Seamless = I, PlotInfo.AnalyzeLevel(this, h)
    }
    static AnalyzeLevel(i, s)
    {

        let t = "LevelC";
        o = void 0;
        e = !1;
        h = !1;
        r = void 0;
        l = !1;
        var n, d;
        if (0 < s.length && "SetPlotMode" === (n = s[0]).Name && (n = n.Params; t = n.Mode; o = n.PromptStyle; e = n.WaitForPlayerMotionEnd ?? !1; h = n.NoUiEnterAnimation || i.Seamless, n.FastFadeIn && (r = n.FastFadeIn.ScreenType ?? IAction_1.EFadeInScreenShowType.Black), n.KeepMainRolePose) && (l = !0), !r && 1 < s.length && "FadeInScreen" === (n = s[1]).Name && (n = n.Params; r = n.ScreenType ?? IAction_1.EFadeInScreenShowType.Black), i.Seamless)
        {

            let t = "";
            for (const v of s) "SetPlotMode" === v.Name ? (d = v.Params; t = d.Mode) : "ShowTalk" !== v.Name || "LevelB" !== t && "LevelA" !== t || i.PreloadSequenceUiData.push(v.Params.SequenceDataAsset)
        }
        i.PlotLevel = t;
        i.IsWaitAnim = e;
        i.UiParam.DisableAnim = h;
        i.FadeBegin = r;
        i.KeepMainRolePose = l, "LevelD" !== t && "Prompt" !== t || i.UiParam.ViewName || (i.UiParam.ViewName = this.Lgp()), "Prompt" === t && (this.u3d(s, i); i.PromptStyle = o?.Type ?? IAction_1.EPromptStyle.Default)
    }
    static Lgp()
    {

        return ModelManager_1.ModelManager.SlidingBlocksModel.IsInGame ? "TetrisGameView" : UiModel_1.UiModel.MainViewName
    }
    static u3d(t, i)
    {

        var s, o;
        e = new Map;
        for (const h of t)
            if ("ShowTalk" === h.Name)
                for (const r of h.Params.TalkItems) !i.BlockAudio && r.PlayVoice && (i.BlockAudio = r.TidTalk), r.WhoId && (s = SpeakerById_1.configSpeakerById.GetConfig(r.WhoId), StringUtils_1.StringUtils.IsEmpty(s?.HeadRoundIconAsset) ? (o = StringUtils_1.StringUtils.Format("{

                            0
                        },
                        {

                            1
                        },
                        {

                            2
                        }
                        ",i.FlowListName,i.FlowId.toString(),i.StateId.toString()),ControllerHolder_1.ControllerHolder.FlowController.LogError(" [PlotTips] 没有头像路径， 检查对话人配置 ",["
                        id ",r.WhoId],["
                        flow ",o])):e.set(s.Id,s.HeadRoundIconAsset));
                        i.UiParam.TipsTalkTexturePaths = e
                    }
                    Clear()
                    {

                        this.FlowListName = void 0;
                        this.StateId = void 0;
                        this.StateActions = void 0;
                        this.KeepMusic = !1;
                        this.FlowId = void 0;
                        this.Context = void 0;
                        this.IsServerNotify = void 0;
                        this.FlowIncId = void 0;
                        this.IsBackground = !1;
                        this.IsBreakdown = !1;
                        this.IsServerEnd = !1;
                        this.IsAsync = !1;
                        this.UiParam = void 0;
                        this.CanBeAbandoned = !1;
                        this.FadeBegin = void 0;
                        this.Pos = void 0;
                        this.Seamless = !1;
                        this.PreloadSequenceUiData.length = 0;
                        this.PromptStyle = void 0;
                        this.BlockAudio = void 0;
                        this.tI1 = void 0;
                        this.Callback = void 0
                    }
                    static Create()
                    {

                        let t = PlotInfo.RUe.Get();
                        return t = t || PlotInfo.RUe.Create()
                    }
                    Recycle()
                    {

                        this.Clear(), PlotInfo.RUe.Put(this)
                    }
                    get FormatId()
                    {

                        return this.tI1 || (this.tI1 = StringUtils_1.StringUtils.Format("{

                                0
                            },
                            {

                                1
                            },
                            {

                                2
                            }
                            ";
                            this.FlowListName; this.FlowId.toString(); this.StateId.toString())); this.tI1
                }
    }(exports.PlotInfo = PlotInfo).RUe = new Pool_1.Pool(CAPACITY, () => new PlotInfo);
    class PlotStateInfo
    {

        constructor()
        {

            this.StateMap = new Map
        }
        Reset()
        {

            this.StateMap.clear()
        }
    }
    exports.PlotStateInfo = PlotStateInfo;
    class PlotResultInfo
    {

        constructor()
        {

            this.FlowListName = "";
            this.FlowId = 0;
            this.StateId = 0;
            this.FlowIncId = 0;
            this.ResultCode = 0
        }
        Reset()
        {

            this.ResultCode = 0
        }
        get FormatId()
        {

            return StringUtils_1.StringUtils.Format("{

                0
            },
            {

                1
            },
            {

                2
            }
            ";
            this.FlowListName;
            this.FlowId.toString();
            this.StateId.toString())
    }
}
exports.PlotResultInfo = PlotResultInfo;
class PlotFlowStateItem
{

    constructor(t, i, s, o)
    {

        this.PbDataId = t;
        this.FlowListName = i;
        this.FlowId = s;
        this.StateId = o
    }
}
exports.PlotFlowStateItem = PlotFlowStateItem;
class PlotCenterText
{

    constructor()
    {

        this.Text = "";
        this.AudioId = "";
        this.AutoClose = !1;
        this.UniversalTone = void 0;
        this.TalkAkEvent = void 0;
        this.TalkEndAkEvent = void 0;
        this.Config = void 0;
        this.Callback = void 0
    }
    Clear()
    {

        this.Text = void 0;
        this.AudioId = "";
        this.AutoClose = !1;
        this.UniversalTone = void 0;
        this.TalkAkEvent = void 0;
        this.Config = void 0;
        this.Callback = void 0
    }
}
exports.PlotCenterText = PlotCenterText;
class PlotFlow
{

    constructor(t, i, s)
    {

        this.FlowListName = void 0;
        this.FlowId = void 0;
        this.StateId = void 0;
        this.FlowListName = t;
        this.FlowId = i;
        this.StateId = s
    }
}
exports.PlotFlow = PlotFlow;
//# sourceMappingURL=PlotData.js.map
