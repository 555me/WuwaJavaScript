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
        this.sp0 = void 0;
        this.Xxn = void 0;
        this.Kx0 = !1;
        this.Afv = !1;
        this.Ufv = !1;
        this.vIv = !1;
        this.ZRv = new LetterBlackScreenSuppressor_1.LetterBlackScreenSuppressor;
        this.BTC = () =>
        {
            var t = new LetterOptionItem_1.LetterOptionItem;
            return t.SetOnClick(this.Zu), t
        };
        this.ap0 = t =>
        {
            var e;
            this.Ibi(t), t && "InnerVoice" !== t.Style?.Type && void 0 !== (e = this.OpenParam?.LetterId) && WriteLetterController_1.WriteLetterController.RecordWriteLetterContent(e, t)
        };
        this.Zu = t =>
        {
            var e = t.Actions?.find(t => "JumpTalk" === t.Name);
            e ? (e = e.Params; this.sp0?.RevealTalkById(e.TalkId)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[WriteLetterView] 选项未配置JumpTalk", ["TidTalkOption", t.TidTalkOption])
        };
        this.Y8d = () =>
        {
            this.sp0?.SkipToFinish();
            this.BPv()
        };
        this.yIv = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] View.OnLastShowTalkFinished 被调用", ["AlreadyReached";
this.vIv]);
            this.vIv || (this.vIv = !0; this.Ibi(this.sp0?.GetCurrentTalkItem()))
        };
        this.fFo = () =>
        {};
        this.hp0 = () =>
        {
            this.Ufv && this.BPv()
        };
        this.Dfv = () =>
        {
            this.sp0?.Advance()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UILayoutBase], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UIButtonComponent], [10, UE.UIButtonComponent], [11, UE.UIButtonComponent]];
        this.BtnBindInfo = [[8;
this.Y8d], [9;
this.fFo], [10;
this.hp0], [11;
this.Dfv]]
    }
    async OnBeforeStartAsync()
    {
        this.ZRv.Suppress();
        var t = this.GetLayoutBase(6);
        e = this.GetItem(7);
        t = (t && e && (this.Xxn = new GenericLayout_1.GenericLayout(t; this.BTC; e.GetOwner())); this.GetItem(5)?.SetUIActive(!1); this.GetButton(9)?.RootUIComp.SetUIActive(!1); this.sp0 = new LetterPanel_1.LetterPanel, await this.sp0.CreateThenShowByActorAsync(this.GetItem(4).GetOwner()); this.sp0.SetOnCurrentTalkChanged(this.ap0); this.sp0.SetOnLastShowTalkFinished(this.yIv); this.OpenParam);
        t ? (this.rp0(t.LetterStyle); this.sp0.Initialize(t)) : (this.rp0(0), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[WriteLetterView] OpenParam缺失"))
    }
    OnBeforeDestroy()
    {
        var t, e;
        this.ZRv.Restore(), !this.Kx0 && (void 0 !== (e = (t = this.OpenParam)?.LetterId) && WriteLetterController_1.WriteLetterController.RequestWriteLetterSaveContent(e); e = t?.GameplayId) && (this.Kx0 = !0, WriteLetterController_1.WriteLetterController.RequestWriteLetterComplete(e))
    }
    async BPv()
    {
        await this.ZRv.Restore();
        this.CloseMe()
    }
    rp0(t)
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
        (this.sp0?.IsAllShowTalkExhausted() ?? !1) && this.vIv ? (this.sp0?.SetNextButtonVisible(!1); this.GetButton(11)?.RootUIComp.SetUIActive(!1); this.Afv || (this.Afv = !0; this.sFe())) : (this.sp0?.SetNextButtonVisible(!e); this.GetButton(11)?.RootUIComp.SetUIActive(!e)), t && 0 !== t.length && this.Xxn ? (this.GetItem(5)?.SetUIActive(!0); this.Xxn.RefreshByData(t.slice())) : this.GetItem(5)?.SetUIActive(!1)
    }
    async sFe()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] View.PlaySwitchSequence 开始"), await this.PlaySequenceAsync("Switch"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] View.PlaySwitchSequence 完成");
        this.Ufv = !0
    }
}
exports.WriteLetterView = WriteLetterView;
//# sourceMappingURL=WriteLetterView.js.map
