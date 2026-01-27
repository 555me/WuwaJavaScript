"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityDirectTrainProView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Macro_1 = require("../../../../../Core/Preprocessor/Macro"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    GameSettingsDeviceRender_1 = require("../../../../GameSettings/GameSettingsDeviceRender"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    HelpController_1 = require("../../../Help/HelpController"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityManager_1 = require("../../ActivityManager"),
    ActivityTipsButton_1 = require("../../View/SubView/ActivityTipsButton"),
    ActivityDirectTrainProPageSelectContent_1 = require("./ActivityDirectTrainProPageSelectContent"),
    TimeUtil_1 = require("../../../../Common/TimeUtil");
class ActivityDirectTrainProView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.g9m = 0, this.h5e = [], this.C9m = new Map, this.p9m = void 0, this.v9m = new Map, this.i5e = void 0, this.s5e = void 0, this.lqe = void 0, this.bel = void 0, this.C5e = () => {
            var t = new ActivityDirectTrainProPageSelectContent_1.ActivityDirectTrainProPageSelectContent;
            return t.BindCanToggleExecuteChange((t, i) => !0), t.BindToggleClick(this.Bke), t
        }, this.Bke = (t, i) => {
            i && this.Gel(t)
        }, this.CLn = t => {
            t.length <= 0 || (this.lqe.SetCurrencyItemVisible(!0), this.lqe.SetCurrencyItemList(t).catch(() => {}))
        }, this._5e = () => {
            this.s5e?.OnCommonViewStateChange(!1), this.JB1()
        }, this.XOe = () => {
            HelpController_1.HelpController.OpenHelpById(this.t5e)
        }, this.$Oe = () => {
            this.CloseMe()
        }, this.E5e = t => {
            this.s5e?.PlaySubViewSequence(t)
        }
    }
    get y9m() {
        var t = this.C9m.get(this.g9m) ?? 0;
        return this.h5e[t]
    }
    get t5e() {
        return this.y9m.GetHelpId()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UITexture],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UIButtonComponent],
            [15, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [8, this._5e]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetActivityViewCurrency, this.CLn), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlaySequenceEventByStringParam, this.E5e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SetActivityViewCurrency, this.CLn), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlaySequenceEventByStringParam, this.E5e)
    }
    async OnBeforeStartAsync() {
        this.Fq(), this.I5e(), await Promise.all([this.T5e(), this.i5e.RefreshByDataAsync(this.h5e)]), this.GetButton(14)?.RootUIComp.SetUIActive(!1), this.GetButton(15)?.RootUIComp.SetUIActive(!1), this.GetItem(2)?.SetUIActive(!1), this.GetItem(9)?.SetUIActive(!1), this.GetItem(10)?.SetUIActive(!1), ControllerHolder_1.ControllerHolder.ActivityController?.EnableRefreshTimer(TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    OnStart() {
        this.lqe.SetTitleLocalText("Activity_Title"), this.uxt(), this.D5e();
        var t = this.p9m?.ForceRemindIndex;
        this.Gel(this.h5e[t ?? 0]), this.GetButton(8).GetRootComponent().SetUIActive(!1)
    }
    OnBeforeShow() {
        this.s5e?.RefreshView(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.TemporaryDisableDLSSG("CommonActivityView")
    }
    async OnBeforeHideAsync() {
        await this.s5e?.BeforeHideSelfAsync(), GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelTemporaryDisableDLSSG("CommonActivityView")
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.ActivityController?.DisableRefreshTimer()
    }
    OnAfterDestroy() {
        this.v9m.clear()
    }
    Fq() {
        if (this.p9m = this.OpenParam, void 0 === this.p9m) Log_1.Log.CheckError() && Log_1.Log.Error("ActivityDirectTrain", 95, "[剧情直通车]InitData()->", ["直通车数据异常", typeof this.OpenParam]);
        else {
            this.C9m.clear();
            for (const t of this.p9m.ActivityDataList) this.C9m.set(t.Id, this.h5e.length), this.h5e.push(t)
        }
    }
    async bNe(t) {
        this.i5e.GetScrollItemByKey(this.g9m)?.SetToggleState(!1, !1), this.g9m = t, this.i5e.GetScrollItemByKey(t)?.SetToggleState(!0, !0), this.D5e(), await this.R5e(this.y9m, !0)
    }
    I5e() {
        var t = this.GetScrollViewWithScrollbar(1);
        this.i5e = new GenericScrollViewNew_1.GenericScrollViewNew(t, this.C5e)
    }
    async Gel(t) {
        t && t.Id !== this.g9m && await this.bNe(t.Id)
    }
    async T5e() {
        var t = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetHelpCallBack(this.XOe), this.lqe.SetCloseCallBack(this.$Oe), this.bel = new ActivityTipsButton_1.ActivityTipsButton, t.push(this.bel.CreateByActorAsync(this.GetItem(10).GetOwner())), await Promise.all(t)
    }
    D5e() {
        var t = this.y9m.GetTitle();
        this.lqe.SetHelpBtnActive(0 !== this.t5e), this.lqe.SetTitle(t.replace(/<.*?>/g, "")), this.bel.SetActive(this.y9m.LocalConfig.ShowPermanentTips), this.JB1()
    }
    async WNe(t) {
        const i = new CustomPromise_1.CustomPromise;
        var e = this.GetTexture(7),
            t = (e.SetUIActive(!1), t.BgTexturePath);
        this.SetTextureByPath(t, e, void 0, () => {
            i.SetResult()
        }), await i.Promise
    }
    async S9m(t) {
        var i = this.v9m.get(t.Id);
        if (i) return i;
        var i = ActivityManager_1.ActivityManager.GetActivityController(this.y9m.Type),
            e = this.GetItem(5),
            s = i.GetActivityResource(this.y9m);
        const r = i.CreateSubPageComponent(this.y9m);
        r.SetData(this.y9m);
        i = r.CreateByPathAsync(s, e).then(() => r);
        return this.v9m.set(t.Id, i), i
    }
    async R5e(t, i) {
        var e = await this.S9m(this.y9m);
        this.g9m === t.Id && (await this.WNe(this.y9m), this.s5e && this.s5e.SetActive(!1), this.s5e = e, await this.s5e.BeforeShowSelfAsync(), this.s5e.RefreshView(), this.GetTexture(7).SetUIActive(!0), this.s5e.SetActive(!0), i) && (this.UiViewSequence.HasSequenceNameInPlaying("Switch") ? this.UiViewSequence.ReplaySequence("Switch") : this.UiViewSequence.PlaySequence("Switch"))
    }
    JB1() {
        var t = this.y9m.LocalConfig.TabResource;
        t && this.lqe.SetTitleIcon(t)
    }
    uxt() {
        var t = this.GetText(13);
        GlobalData_1.GlobalData.IsPlayInEditor ? t.SetUIActive(!0) : t.SetUIActive(!1)
    }
    W6l(t) {
        this.GetText(13).SetText("DebugId: " + t)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        return t && !(t.length <= 0) && "ConfirmBtn" === t[0] ? this.s5e?.GetGuideUiItemAndUiItemForShowEx(t) : void 0
    }
}
exports.ActivityDirectTrainProView = ActivityDirectTrainProView;
//# sourceMappingURL=ActivityDirectTrainProView.js.map