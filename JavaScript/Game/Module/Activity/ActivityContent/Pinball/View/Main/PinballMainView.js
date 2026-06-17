"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballMainView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../../../Core/Common/Info"),
    ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem"),
    TickSystem_1 = require("../../../../../../../Core/Tick/TickSystem"),
    Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    UiMask_1 = require("../../../../../../Ui/UiMask"),
    LguiFloatTween_1 = require("../../../../../Util/Lgui/LguiFloatTween"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballDefine_1 = require("../../PinballDefine"),
    PinballMainButtonItem_1 = require("./PinballMainButtonItem"),
    PinballMainChapterItem_1 = require("./PinballMainChapterItem"),
    PinballMainChildViewBase_1 = require("./PinballMainChildViewBase"),
    PinballTowerChapterItem_1 = require("./PinballTowerChapterItem"),
    ITEM_OFFSET_X = 95,
    ITEM_OFFSET_Y = 100,
    CHAPTER_CURVE_PROGRESS_MIN = .1,
    CHAPTER_CURVE_PROGRESS_MAX = .9,
    CHAPTER_ITEM_X_SPACING_SCALE = 1,
    CHAPTER_LAST_ITEM_X_GAP_RATIO = 1.125,
    CHAPTER_INITIAL_SCROLL_TWEEN_DURATION = 1,
    CHAPTER_GAMEPAD_SCROLL_TWEEN_DURATION = .3,
    CHAPTER_LAST_ITEM_RIGHT_MARGIN = 80,
    AUTO_REFRESH_CHAPTER_ITEMS_INTERVAL = 1e3;
class PinballMainView extends PinballMainChildViewBase_1.PinballMainChildViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.qNC = [], this.$5d = new Map, this.YMd = [], this.hmp =
            new Map, this.GNC = void 0, this.ONC = [], this.yGe = void 0, this.Wzu = Vector2D_1.Vector2D
            .Create(), this.FNC = void 0, this.lmp = void 0, this.Llp = new LguiFloatTween_1.LguiFloatTween,
            this.ViewMask = new UiMask_1.UiMask, this._mp = void 0, this.blp = 0, this.NNC = 0, this.VNC = 0,
            this.Be1 = 0, this.wlp = 0, this.HNC = 0, this.jNC = 0, this.Plp = !1, this.Alp = !1, this.Ulp = 0,
            this.FFp = -1, this.xlp = TickSystem_1.TickSystem.InvalidId, this.Gxp = 0, this.hYp = 0, this.ump =
            "", this.Blp = i => {
                this.hYp += i, this.hYp >= AUTO_REFRESH_CHAPTER_ITEMS_INTERVAL && (this.hYp = 0, this.lYp()), !
                    this.Plp || this.ONC.length <= 0 || this.Oxp(i)
            }, this.klp = () => {
                this.Alp = !0, this.ViewMask.SetMask("PinballMainScrollMoveTween", !0)
            }, this.qlp = i => {
                this.Ulp = i, this.Alp && this.Glp(i), this.$NC(this.Ulp)
            }, this.Olp = () => {
                this.Alp = !1, this.ViewMask.SetMask("PinballMainScrollMoveTween", !1), this.Plp = !0, this._mp
                    ?.()
            }, this.Ga_ = i => {
                var t;
                !i || !this.FNC || this.ONC.length <= 0 || Info_1.Info.IsInGamepad() || (t = this
                    .GetScrollViewWithScrollbar(0)) && (t = 1 - MathUtils_1.MathUtils.Clamp(t.Horizontal ? i
                    .X : i.Y, 0, 1), this.Ulp = t, this.$NC(t))
            }, this.WNC = () => {
                UiManager_1.UiManager.OpenView("PinballPermanentRewardView", this.CNe)
            }, this.KNC = () => {
                UiManager_1.UiManager.OpenView("PinballLimitedRewardView", this.CNe)
            }, this.X5d = () => {
                UiManager_1.UiManager.OpenView("PinballShopView")
            }, this.QNC = () => {
                UiManager_1.UiManager.OpenView("PinballRoleView")
            }, this.JNC = i => {
                var [t, s] = this.CNe.GetPermanentTaskProgress();
                i?.SetText(t + "/" + s)
            }, this.ZNC = i => {
                var [t, s] = this.CNe.GetTimeLimitTaskProgress();
                i?.SetText(t + "/" + s)
            }, this.Psp = () => this.CNe.GetPermanentTaskList()
            .some(i => i.IsUnclaimed), this.Asp = () => !!this.CNe.CheckIfInRewardTime() && this.CNe
            .GetTimeLimitTaskList()
            .some(i => i.IsUnclaimed), this._Yp = () => this.CNe?.CheckIfInRewardTime() ?? !1, this.p3p = () =>
            this.CNe?.IsShopEntranceHasRedDot() ?? !1, this.e3C = (i, t) => {
                this.CNe?.CheckToSetChapterRedDotAsRead(i.ChapterId), this.ViewModel.SetLevelDataList(t), this
                    .ViewModel.SetChapterData(i), this.OpenChildView("PinballLevelView")
            }, this.t3C = (i, t) => {
                this.CNe?.CheckToSetChapterRedDotAsRead(i.ChapterId), this.ViewModel.SetLevelDataList(t), this
                    .ViewModel.SetChapterData(i), this.OpenChildView("PinballTowerLevelView")
            }, this.Flp = (i, t, s) => {
                Info_1.Info.IsInGamepad() && this.VFp(s), this.ump !== i && (this.ViewModel.ChangePlanetTexture
                    ?.(i), this.ViewModel.ChangePlanetMaskTexture?.(t), this.ViewModel
                    .ChangePlanetSwitchTexture?.(i), this.PlayRootSequence("Switch"), this.ump = i)
            }, this.i3C = () => {
                this.OpenChildView("PinballDailyLevelView")
            }, this.dmp = () => {
                this.Ylp(this.Ulp, 1, CHAPTER_INITIAL_SCROLL_TWEEN_DURATION, () => {
                    Info_1.Info.IsInGamepad() && (i = this.GNC.GetChapterButtonUiItem()) &&
                        ControllerHolder_1.ControllerHolder.UiNavigationNewController
                        .SetNavigationFocusForView(i);
                    var i = this.CNe.GetTowerChapterData(),
                        t = i.LevelIds.map(i => this.CNe.GetLevelData(i));
                    this.ViewModel.SetLevelDataList(t), this.ViewModel.SetChapterData(i), this.CNe
                        ?.CheckToSetChapterRedDotAsRead(i.ChapterId), this.OpenChildView(
                            "PinballTowerLevelView")
                })
            }, this.plo = () => {
                this.BackToLastView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [7, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent],
            [13, UE.UIText]
        ], this.BtnBindInfo = [
            [7, this.i3C],
            [12, this.dmp]
        ]
    }
    async OnBeforeStartAsync() {
        this.CNe = ModelManager_1.ModelManager.PinballModel.ActivityData, this.HVd(), this.GetItem(1)
            .SetUIActive(!1), this.GetItem(2)
            .SetUIActive(!1);
        var i = this.GetScrollViewWithScrollbar(0),
            t = i.Content?.GetUIItem(),
            s = (this.yGe = t)
            .GetWidth(),
            t = (this.NNC = s, this.VNC = t.GetHeight(), this.Be1 = i.GetViewport()
                .GetUIItem()
                .GetWidth(), this.blp = i.GetViewport()
                .GetUIItem()
                .GetStretchLeft(), this.wlp = s + this.blp, this.HNC = -this.blp, this.jNC = this.VNC / 2,
                await this.Ykl(), await Promise.all([this.$Vd(), this.r3C()]), this.EZC(), this.Nlp(), this.$NC(
                    0), i.OnScrollValueChange.Bind(this.Ga_), this.Vlp(), i.Content.GetComponentByClass(UE
                    .UIInturnAnimController.StaticClass()));
        this.lmp = t
    }
    OnBeforeShow() {
        this.FFp = -1, this.P6C(), this.o3C(), this.fFm(), this.Hlp(), this.lmp?.Play(), this.jlp()
    }
    OnBeforeHide() {
        this.$lp(), this.Llp.KillTween()
    }
    OnBeforeDestroy() {
        this.Wlp(), this.Llp.Destroy();
        for (const i of this.$5d.values()) i.Clear();
        this.$5d.clear(), this.qNC = []
    }
    HVd() {
        var i, t, s, e;
        0 < this.qNC.length || (this.qNC = [], i = {
            Type: 3,
            UiRegisterId: 3,
            OnClickCallback: this.WNC,
            SetTextCallback: this.JNC,
            ShowRedDot: this.Psp
        }, t = {
            Type: 4,
            UiRegisterId: 4,
            OnClickCallback: this.KNC,
            SetTextCallback: this.ZNC,
            ShowRedDot: this.Asp,
            ShowCallback: this._Yp
        }, s = {
            FunctionId: 10153,
            Type: 1,
            UiRegisterId: 5,
            OnClickCallback: this.X5d,
            ShowRedDot: this.p3p
        }, e = {
            FunctionId: 10152,
            Type: 2,
            UiRegisterId: 6,
            OnClickCallback: this.QNC,
            RedDotName: "RedDotPinballRoleFunction"
        }, this.qNC.push(i), this.qNC.push(t), this.qNC.push(s), this.qNC.push(e))
    }
    async Ykl() {
        const t = new CustomPromise_1.CustomPromise;
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PinballChapterScrollCurve");
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.CurveFloat, i => {
            this.FNC = i, t.SetResult(i)
        }), await t.Promise
    }
    async $Vd() {
        var i, t = [];
        for (const s of this.qNC) this.$5d.has(s.Type) || ((i = new PinballMainButtonItem_1
                .PinballMainButtonItem)
            .SetConfigData(s), this.$5d.set(s.Type, i), t.push(i.CreateThenShowByActorAsync(this.GetItem(s
                    .UiRegisterId)
                .GetOwner())));
        await Promise.all(t)
    }
    n3C(i = !1) {
        var i = i ? this.GetItem(2) : this.GetItem(1),
            t = this.GetScrollViewWithScrollbar(0)
            .Content.GetUIItem();
        return LguiUtil_1.LguiUtil.CopyItem(i, t)
    }
    async r3C() {
        var i = [],
            t = this.CNe.GetMainChapterList();
        let s = 0;
        for (; s < t.length; s++) {
            var e = this.n3C(),
                h = (this.ONC.push(e), new PinballMainChapterItem_1.PinballMainChapterItem);
            h.OnClickChapterBack = this.e3C, h.OnPointerEnterChapterBack = this.Flp, i.push(h
                .CreateThenShowByActorAsync(e.GetOwner())), this.YMd.push(h)
        }
        var r = this.n3C(!0),
            a = (this.ONC.push(r), new PinballTowerChapterItem_1.PinballTowerChapterItem);
        a.OnClickTowerBack = this.t3C, a.OnPointerEnterChapterBack = this.Flp, i.push(a
            .CreateThenShowByActorAsync(r.GetOwner())), this.GNC = a, await Promise.all(i)
    }
    s3C(i, t, s, e = 0, h = 0) {
        var s = s - 1,
            r = (CHAPTER_CURVE_PROGRESS_MAX - CHAPTER_CURVE_PROGRESS_MIN) / s,
            a = this.HNC + ITEM_OFFSET_X,
            e = CHAPTER_CURVE_PROGRESS_MIN + (t - e) * r,
            t = e + (0 < s && t === s ? r * (CHAPTER_LAST_ITEM_X_GAP_RATIO - 1) : 0),
            s = this.FNC.GetFloatValue(e),
            r = a + t * this.wlp * CHAPTER_ITEM_X_SPACING_SCALE - h,
            e = this.VNC * s - this.jNC - ITEM_OFFSET_Y;
        this.Wzu.Set(r, e), i.SetAnchorOffset(this.Wzu.ToUeVector2D())
    }
    P6C() {
        this.ViewModel && (this.ViewModel.SetViewTitle?.("Pinball_Main_Ttile"), this.ViewModel.SetViewHelpId?.(
            PinballDefine_1.PINBALL_MAIN_LEVEL_HELP), this.ViewModel.SetOverrideCloseFunc(this.plo))
    }
    lYp() {
        var i = this.$5d.get(4);
        i?.SetButtonState(), i?.SetProgressText(), i?.SetRedDot()
    }
    fFm() {
        for (const t of this.$5d.values()) t.SetButtonState(), t.SetProgressText(), t.SetRedDot();
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballActivityConfigByActivityId(this.CNe.Id),
            i = ModelManager_1.ModelManager.FunctionModel.IsOpen(i.DailyLevelFuncId),
            i = (this.GetItem(11)
                .SetUIActive(i), this.GetItem(9)
                .SetUIActive(!1), this.GetText(10)
                .SetUIActive(!1), this.CNe.GetDailyChapterData());
        i && (i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(i.ChapterId),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), i.Name))
    }
    EZC() {
        for (const i of this.$5d.values()) i.BindRedDot()
    }
    o3C() {
        this.hmp.clear();
        var t = this.CNe.GetMainChapterList();
        for (let i = 0; i < t.length; i++) {
            var s = t[i],
                e = this.YMd[i],
                h = this.CNe.IsNewChapterUnlocked(s.ChapterId);
            e.Refresh(s, h), h && this.hmp.set(e, s)
        }
        var r = this.CNe.GetTowerChapterData();
        if (r) {
            var a = this.CNe.IsNewChapterUnlocked(r.ChapterId);
            this.GNC.Refresh(r, a), a && this.hmp.set(this.GNC, r);
            let i = !1;
            if (1 === this.CNe.GetChapterLockStatus(r.ChapterId))
                for (const l of r.LevelIds) {
                    var _ = this.CNe.IsLevelPassed(l),
                        n = this.CNe.GetLevelLockStatus(l);
                    if (!_ && 1 === n) {
                        i = !0;
                        break
                    }
                }
            this.GetButton(12)
                .RootUIComp.SetUIActive(i), i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnGuideTriggerEvent, "PinballNewTowerLevelBtn")
        }
    }
    Hlp() {
        if (!(this.Plp || this.ONC.length <= 0) && this.GetScrollViewWithScrollbar(0)) {
            const s = this.Klp();
            var i = this.Qlp(s),
                t = this.Xlp();
            this.Ulp = t, this.Glp(t), this.$NC(t), this.Ylp(t, i, CHAPTER_INITIAL_SCROLL_TWEEN_DURATION,
        () => {
                var i;
                Info_1.Info.IsInGamepad() && (i = (s === this.ONC.length - 1 ? this.GNC : this.YMd[s])
                        .GetChapterButtonUiItem()) && ControllerHolder_1.ControllerHolder
                    .UiNavigationNewController.SetNavigationFocusForView(i), this.Fxp()
            })
        }
    }
    Fxp() {
        if (!(this.hmp.size <= 0)) {
            const s = [];
            this.hmp.forEach((i, t) => {
                t.Refresh(i), s.push(t.PlayUnlockTweenAsync())
            }), Promise.all(s)
        }
    }
    Vlp() {
        this.xlp = TickSystem_1.TickSystem.Add(this.Blp, "PinballMainViewChapterScroll", 0, !0, void 0, !0)
            .Id
    }
    jlp() {
        this.xlp !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this.xlp)
    }
    $lp() {
        this.xlp !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.xlp)
    }
    Wlp() {
        this.xlp !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.xlp), this.xlp =
            TickSystem_1.TickSystem.InvalidId)
    }
    Oxp(i) {
        this.Gxp += i, this.Gxp >= AUTO_REFRESH_CHAPTER_ITEMS_INTERVAL && (this.Gxp = 0, this.o3C(), this.Fxp())
    }
    Klp() {
        var i, t = this.CNe.GetMainChapterList(),
            s = this.CNe;
        let e = 0,
            h = !0;
        for (let i = 0; i < t.length; i++) {
            1 === s.GetChapterLockStatus(t[i].ChapterId) && (e = i);
            var r = s.IsChapterPassed(t[i].ChapterId);
            r || (h = !1)
        }
        return e = h && (i = s.GetTowerChapterData(), 1 === s.GetChapterLockStatus(i.ChapterId)) ? this.ONC
            .length - 1 : e
    }
    Xlp() {
        var i, t, s, e = this.ONC.length - 1;
        return e <= 0 ? 0 : (i = this.zlp(e), t = this.HNC + ITEM_OFFSET_X, s = (s = this.ONC[0]) ? s
        .GetWidth() / 2 : 0, -e * ((this.Be1 / 2 + s - t) / (this.wlp * CHAPTER_ITEM_X_SPACING_SCALE)) / i)
    }
    Qlp(i) {
        var t = this.ONC.length - 1,
            i = i - t * (-(this.HNC + ITEM_OFFSET_X) / (this.wlp * CHAPTER_ITEM_X_SPACING_SCALE)),
            t = this.zlp(t);
        return MathUtils_1.MathUtils.Clamp(i / t, 0, 1)
    }
    zlp(i) {
        var t = (CHAPTER_CURVE_PROGRESS_MAX - CHAPTER_CURVE_PROGRESS_MIN) / i,
            s = this.HNC + ITEM_OFFSET_X,
            e = this.wlp * CHAPTER_ITEM_X_SPACING_SCALE,
            h = this.ONC[this.ONC.length - 1].GetWidth() / 2,
            r = Math.max(0, (this.NNC - this.Be1) / 2),
            h = (this.Be1 / 2 - h + CHAPTER_LAST_ITEM_RIGHT_MARGIN + r - s) / e,
            r = i - (MathUtils_1.MathUtils.Clamp(h, CHAPTER_CURVE_PROGRESS_MIN, 1) - (0 < i ? t * (
                CHAPTER_LAST_ITEM_X_GAP_RATIO - 1) : 0) - CHAPTER_CURVE_PROGRESS_MIN) / t;
        return MathUtils_1.MathUtils.Clamp(r, 0, i)
    }
    Ylp(i, t, s, e) {
        this.Llp.PlayTween(i, t, s), this._mp = e
    }
    Nlp() {
        this.Llp.BindStartTween(this.klp), this.Llp.BindUpdateTween(this.qlp), this.Llp.BindCompleteTween(this
            .Olp)
    }
    Glp(i) {
        var t = this.GetScrollViewWithScrollbar(0);
        t && (i = MathUtils_1.MathUtils.Clamp(i, 0, 1), i = t.Horizontal ? 1 - i : i, t.SetScrollProgress(i))
    }
    $NC(i) {
        var t = this.ONC.length - 1,
            t = this.zlp(t),
            s = i * Math.max(t, 0),
            e = this.yGe.GetAnchorOffsetX();
        for (let i = 0; i < this.ONC.length; i++) {
            var h = this.ONC[i];
            this.s3C(h, i, this.ONC.length, s, e)
        }
    }
    VFp(i) {
        this.Plp && this.CNe && ((i = this.HFp(i)) < 0 || i === this.FFp || (this.FFp = i, i = this.Qlp(i), this
            .Ylp(this.Ulp, i, CHAPTER_GAMEPAD_SCROLL_TWEEN_DURATION)))
    }
    HFp(t) {
        var s = this.CNe.GetMainChapterList();
        for (let i = 0; i < s.length; i++)
            if (s[i].ChapterId === t) return i;
        var i = this.CNe.GetTowerChapterData();
        return i && i.ChapterId === t ? this.ONC.length - 1 : -1
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        if ("ChapterBtn" === i[0] && !(i.length < 2)) return i = Number.parseInt(i[1], 10), !(Number.isNaN(i) ||
                i < 0 || i >= this.YMd.length) && (i = this.YMd[i]?.GetChapterButtonUiItem()) ? [i, i] :
            void 0
    }
}
exports.PinballMainView = PinballMainView;
//# sourceMappingURL=PinballMainView.js.map
