"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WriteLetterView = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
WriteLetterController_1 = require("../../../LevelGamePlay/WriteLetter/WriteLetterController");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LetterBlackScreenSuppressor_1 = require("./LetterBlackScreenSuppressor");
LetterOptionItem_1 = require("./LetterOptionItem");
LetterPanel_1 = require("./LetterPanel");
class WriteLetterView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.dp0 = void 0;
        this.Xxn = void 0;
        this.wB0 = !1;
        this.RMv = !1;
        this.LMv = !1;
        this.gkv = !1;
        this.ROv = new LetterBlackScreenSuppressor_1.LetterBlackScreenSuppressor;
        this.BTC = () =>
        {
            var t = new LetterOptionItem_1.LetterOptionItem;
            return t.SetOnClick(this.Zu), t
        };
        this.mp0 = t =>
        {
            var e;
            this.Ibi(t), t && "InnerVoice" !== t.Style?.Type && void 0 !== (e = this.OpenParam?.LetterId) && WriteLetterController_1.WriteLetterController.RecordWriteLetterContent(e, t)
        };
        this.Zu = t =>
        {
            var e = t.Actions?.find(t => "JumpTalk" === t.Name);
            e ? (e = e.Params; this.dp0?.RevealTalkById(e.TalkId)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[WriteLetterView] 选项未配置JumpTalk", ["TidTalkOption", t.TidTalkOption])
        };
        this.Y8d = () =>
        {
            this.dp0?.SkipToFinish();
            this.k8v()
        };
        this.fkv = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] View.OnLastShowTalkFinished 被调用", ["AlreadyReached";
this.gkv]);
            this.gkv || (this.gkv = !0; this.Ibi(this.dp0?.GetCurrentTalkItem()))
        };
        this.fFo = () =>
        {};
        this.gp0 = () =>
        {
            this.LMv && this.k8v()
        };
        this.wMv = () =>
        {
            this.dp0?.Advance()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UILayoutBase], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent], [10, UE.UIButtonComponent], [11, UE.UIButtonComponent]];
        this.BtnBindInfo = [[8;
this.Y8d], [9;
this.fFo], [10;
this.gp0], [11;
this.wMv]]
    }
    async OnBeforeStartAsync()
    {
        this.ROv.Suppress();
        var t = this.GetLayoutBase(6);
        e = this.GetItem(7);
        t = (t && e && (this.Xxn = new GenericLayout_1.GenericLayout(t; this.BTC; e.GetOwner())); this.GetItem(5)?.SetUIActive(!1); this.GetButton(9)?.RootUIComp.SetUIActive(!1); this.dp0 = new LetterPanel_1.LetterPanel, await this.dp0.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()); this.dp0.SetOnCurrentTalkChanged(this.mp0); this.dp0.SetOnLastShowTalkFinished(this.fkv); this.OpenParam);
        t ? (this._p0(t.LetterStyle); this.dp0.Initialize(t)) : (this._p0(0), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[WriteLetterView] OpenParam缺失"))
    }
    OnBeforeDestroy()
    {
        var t, e;
        this.ROv.Restore(), !this.wB0 && (void 0 !== (e = (t = this.OpenParam)?.LetterId) && WriteLetterController_1.WriteLetterController.RequestWriteLetterSaveContent(e); e = t?.GameplayId) && (this.wB0 = !0, WriteLetterController_1.WriteLetterController.RequestWriteLetterComplete(e))
    }
    async k8v()
    {
        await this.ROv.Restore();
        this.CloseMe()
    }
    _p0(t)
    {
        t = 0 === t;
        this.GetItem(0)?.SetUIActive(t);
        this.GetItem(1)?.SetUIActive(t);
        this.GetItem(2)?.SetUIActive(!t);
        this.GetItem(3)?.SetUIActive(!t)
    }
    Ibi(t)
    {
        var t = t?.Options;
        e = 0 < (t?.length ?? 0) && !!this.Xxn;
        (this.dp0?.IsAllShowTalkExhausted() ?? !1) && this.gkv ? (this.dp0?.SetNextButtonVisible(!1); this.GetButton(11)?.RootUIComp.SetUIActive(!1); this.RMv || (this.RMv = !0; this.sFe())) : (this.dp0?.SetNextButtonVisible(!e); this.GetButton(11)?.RootUIComp.SetUIActive(!e)), t && 0 !== t.length && this.Xxn ? (this.GetItem(5)?.SetUIActive(!0); this.Xxn.RefreshByData(t.slice())) : this.GetItem(5)?.SetUIActive(!1)
    }
    async sFe()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] View.PlaySwitchSequence 开始"), await this.PlaySequenceAsync("Switch"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] View.PlaySwitchSequence 完成");
        this.LMv = !0
    }
}
exports.WriteLetterView = WriteLetterView;
//# sourceMappingURL=WriteLetterView.js.map
