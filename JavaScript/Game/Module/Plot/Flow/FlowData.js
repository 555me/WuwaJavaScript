"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlowContext = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Pool_1 = require("../../../../Core/Container/Pool");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
CAPACITY = 20;
class FlowContext
{

    constructor()
    {

        this.IsServerNotify = !1;
        this.FlowListName = "";
        this.FlowId = 0;
        this.FlowStateId = 0;
        this.Context = void 0;
        this.CurActionId = 0;
        this.IsWaitRenderData = !0;
        this.CurSubActionId = 0;
        this.CurShowTalk = void 0;
        this.CurShowTalkActionId = 0;
        this.CurTalkId = -1;
        this.CurOptionId = -1;
        this.IsBackground = !1;
        this.IsFadeSkip = !1;
        this.IsSegmentSkipping = !1;
        this.HasSkipped = !1;
        this.IsBreakdown = !1;
        this.IsServerEnd = !1;
        this.IsAsync = !1;
        this.FlowIncId = 0;
        this.HasAdjustCamera = !1;
        this.CanSkip = !1;
        this.TalkHistory = new Array;
        this.OptionsHistory = new Map;
        this.OptionsCollection = [];
        this.UiParam = void 0;
        this.FormatIdInner = void 0;
        this.Pos = void 0;
        this.RollbackRecord = [];
        this.KeepMainRolePose = !1;
        this.SeamlessPlot = !1;
        this.DeferredFinalizeFlags = 0;
        this.NeedPreloadUiSequenceData = void 0;
        this.PromptStyle = void 0;
        this.Callback = void 0
    }
    Init(t, i)
    {

        this.ht();
        this.IsServerNotify = t.IsServerNotify;
        this.FlowIncId = t.FlowIncId;
        this.FlowListName = t.FlowListName;
        this.FlowId = t.FlowId;
        this.IsBackground = i;
        this.IsBreakdown = t.IsBreakdown;
        this.Context = t.Context;
        this.IsAsync = t.IsAsync;
        this.UiParam = t.UiParam;
        this.FlowStateId = t.StateId;
        this.Pos = t.Pos;
        this.KeepMainRolePose = t.KeepMainRolePose;
        this.SeamlessPlot = t.Seamless, t.PreloadSequenceUiData && (this.NeedPreloadUiSequenceData = [...t.PreloadSequenceUiData]);
        this.PromptStyle = t.PromptStyle;
        this.Callback = t.Callback
    }
    ht()
    {

        this.FlowIncId = -1;
        this.Context = void 0;
        this.CurActionId = 0;
        this.CurSubActionId = 0;
        this.IsAsync = !1;
        this.CurShowTalk = void 0;
        this.CurTalkId = -1;
        this.CurOptionId = -1;
        this.IsBackground = !1;
        this.IsSegmentSkipping = !1;
        this.HasSkipped = !1;
        this.IsBreakdown = !1;
        this.IsServerEnd = !1;
        this.HasAdjustCamera = !1;
        this.TalkHistory.length = 0;
        this.OptionsHistory.clear();
        this.OptionsCollection.length = 0;
        this.UiParam = void 0;
        this.FlowListName = "";
        this.FlowId = 0;
        this.FlowStateId = 0;
        this.FormatIdInner = void 0;
        this.CanSkip = !1;
        this.CurShowTalkActionId = 0;
        this.IsFadeSkip = !1;
        this.Pos = void 0;
        this.RollbackRecord.length = 0;
        this.KeepMainRolePose = !1;
        this.SeamlessPlot = !1;
        this.DeferredFinalizeFlags = 0;
        this.NeedPreloadUiSequenceData = void 0;
        this.Callback = void 0
    }
    AddDeferredFinalizeFlag(t)
    {

        this.DeferredFinalizeFlags |= t
    }
    ConsumeDeferredFinalizeFlags()
    {

        var t = this.DeferredFinalizeFlags;
        return this.DeferredFinalizeFlags = 0, t
    }
    static Create()
    {

        let t = FlowContext.Pool.Get();
        return t = t || FlowContext.Pool.Create()
    }
    Recycle()
    {

        this.ht(), FlowContext.Pool.Put(this)
    }
    get FormatId()
    {

        return this.FormatIdInner || (this.FormatIdInner = StringUtils_1.StringUtils.Format("{

                0
            },
            {

                1
            },
            {

                2
            }
            ";
            this.FlowListName; this.FlowId.toString(); this.FlowStateId.toString()));
    this.FormatIdInner
}
LogError(t, ...i)
{

    Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 26, StringUtils_1.StringUtils.Format("[Flow] {

            0
        }
        ",t),...i,["
        IncId ";
        this.FlowIncId], ["Id";
this.FormatId], ["ActionId";
this.CurActionId], ["SubActionId";
this.CurSubActionId], ["TalkId";
this.CurTalkId])
}
}(exports.FlowContext = FlowContext).Pool = new Pool_1.Pool(CAPACITY, () => new FlowContext);
//# sourceMappingURL=FlowData.js.map
