"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WriteLetterView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    WriteLetterController_1 = require("../../../LevelGamePlay/WriteLetter/WriteLetterController"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LetterOptionItem_1 = require("./LetterOptionItem"),
    LetterPanel_1 = require("./LetterPanel");
class WriteLetterView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.sp0 = void 0, this.Xxn = void 0, this.Kx0 = !1, this.BTC = () => {
            var t = new LetterOptionItem_1.LetterOptionItem;
            return t.SetOnClick(this.Zu), t
        }, this.ap0 = t => {
            this.Ibi(t)
        }, this.Zu = t => {
            var e = t.Actions?.find(t => "JumpTalk" === t.Name);
            e ? (e = e.Params, this.sp0?.RevealTalkById(e.TalkId)) : Log_1.Log.CheckWarn() && Log_1.Log
                .Warn("Plot", 7, "[WriteLetterView] 选项未配置JumpTalk", ["TidTalkOption", t.TidTalkOption])
        }, this.Y8d = () => {
            this.CloseMe()
        }, this.fFo = () => {}, this.hp0 = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UILayoutBase],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIButtonComponent],
            [10, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [8, this.Y8d],
            [9, this.fFo],
            [10, this.hp0]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.GetLayoutBase(6),
            e = this.GetItem(7),
            t = (t && e && (this.Xxn = new GenericLayout_1.GenericLayout(t, this.BTC, e.GetOwner())), this
                .GetItem(5)
                ?.SetUIActive(!1), this.GetButton(10)
                ?.RootUIComp.SetUIActive(!1), this.sp0 = new LetterPanel_1.LetterPanel, await this.sp0
                .CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner()), this.sp0.SetOnCurrentTalkChanged(this.ap0), this.OpenParam);
        t ? (this.rp0(t.LetterStyle), this.sp0.Initialize(t)) : (this.rp0(0), Log_1.Log.CheckWarn() && Log_1.Log
            .Warn("Plot", 7, "[WriteLetterView] OpenParam缺失"))
    }
    OnBeforeDestroy() {
        var t;
        this.Kx0 || (t = this.OpenParam?.GameplayId) && (this.Kx0 = !0, WriteLetterController_1
            .WriteLetterController.RequestWriteLetterComplete(t))
    }
    rp0(t) {
        t = 0 === t;
        this.GetItem(0)
            ?.SetUIActive(t), this.GetItem(1)
            ?.SetUIActive(t), this.GetItem(2)
            ?.SetUIActive(!t), this.GetItem(3)
            ?.SetUIActive(!t)
    }
    Ibi(t) {
        var t = t?.Options,
            e = this.sp0?.IsLastShowTalkCompleted() ?? !1;
        this.GetButton(10)
            ?.RootUIComp.SetUIActive(e), this.sp0?.SetNextButtonVisible(!e), t && 0 !== t.length && this.Xxn ? (
                this.GetItem(5)
                ?.SetUIActive(!0), this.Xxn.RefreshByData(t.slice())) : this.GetItem(5)
            ?.SetUIActive(!1)
    }
}
exports.WriteLetterView = WriteLetterView;
//# sourceMappingURL=WriteLetterView.js.map
