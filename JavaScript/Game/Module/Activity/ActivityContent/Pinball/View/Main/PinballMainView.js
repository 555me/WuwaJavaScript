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
        super(...arguments), this.CNe = void 0, this.CkC = [], this.$5d = new Map, this.YMd = [], this.Sop = new Map, this.vkC = void 0, this.pkC = [], this.yGe = void 0, this.Wzu = Vector2D_1.Vector2D.Create(), this.ykC = void 0, this.Mop = void 0, this.WZC = new LguiFloatTween_1.LguiFloatTween, this.ViewMask = new UiMask_1.UiMask, this.Eop = void 0, this.KZC = 0, this.SkC = 0, this.MkC = 0, this.Be1 = 0, this.QZC = 0, this.EkC = 0, this.IkC = 0, this.XZC = !1, this.YZC = !1, this.zZC = 0, this.lgp = -1, this.ZZC = TickSystem_1.TickSystem.InvalidId, this.mdp = 0, this.Mpp = 0, this.Iop = "", this.eep = i => {
            this.Mpp += i, this.Mpp >= AUTO_REFRESH_CHAPTER_ITEMS_INTERVAL && (this.Mpp = 0, this.Epp()), !this.XZC || this.pkC.length <= 0 || this.gdp(i)
        }, this.tep = () => {
            this.YZC = !0, this.ViewMask.SetMask("PinballMainScrollMoveTween", !0)
        }, this.iep = i => {
            this.zZC = i, this.YZC && this.rep(i), this.TkC(this.zZC)
        }, this.oep = () => {
            this.YZC = !1, this.ViewMask.SetMask("PinballMainScrollMoveTween", !1), this.XZC = !0, this.Eop?.()
        }, this.Ga_ = i => {
            var t;
            !i || !this.ykC || this.pkC.length <= 0 || Info_1.Info.IsInGamepad() || (t = this.GetScrollViewWithScrollbar(0)) && (t = 1 - MathUtils_1.MathUtils.Clamp(t.Horizontal ? i.X : i.Y, 0, 1), this.zZC = t, this.TkC(t))
        }, this.RkC = () => {
            UiManager_1.UiManager.OpenView("PinballPermanentRewardView", this.CNe)
        }, this.LkC = () => {
            UiManager_1.UiManager.OpenView("PinballLimitedRewardView", this.CNe)
        }, this.X5d = () => {
            UiManager_1.UiManager.OpenView("PinballShopView")
        }, this.bkC = () => {
            UiManager_1.UiManager.OpenView("PinballRoleView")
        }, this.DkC = i => {
            var [t, s] = this.CNe.GetPermanentTaskProgress();
            i?.SetText(t + "/" + s)
        }, this.UkC = i => {
            var [t, s] = this.CNe.GetTimeLimitTaskProgress();
            i?.SetText(t + "/" + s)
        }, this.GJC = () => this.CNe.GetPermanentTaskList().some(i => i.IsUnclaimed), this.OJC = () => !!this.CNe.CheckIfInRewardTime() && this.CNe.GetTimeLimitTaskList().some(i => i.IsUnclaimed), this.Ipp = () => this.CNe?.CheckIfInRewardTime() ?? !1, this.Ogp = () => this.CNe?.IsShopEntranceHasRedDot() ?? !1, this.xkC = (i, t) => {
            this.CNe?.CheckToSetChapterRedDotAsRead(i.ChapterId), this.ViewModel.SetLevelDataList(t), this.ViewModel.SetChapterData(i), this.OpenChildView("PinballLevelView")
        }, this.BkC = (i, t) => {
            this.CNe?.CheckToSetChapterRedDotAsRead(i.ChapterId), this.ViewModel.SetLevelDataList(t), this.ViewModel.SetChapterData(i), this.OpenChildView("PinballTowerLevelView")
        }, this.nep = (i, t, s) => {
            Info_1.Info.IsInGamepad() && this.ugp(s), this.Iop !== i && (this.ViewModel.ChangePlanetTexture?.(i), this.ViewModel.ChangePlanetMaskTexture?.(t), this.ViewModel.ChangePlanetSwitchTexture?.(i), this.PlayRootSequence("Switch"), this.Iop = i)
        }, this.kkC = () => {
            this.OpenChildView("PinballDailyLevelView")
        }, this.Rop = () => {
            this.fep(this.zZC, 1, CHAPTER_INITIAL_SCROLL_TWEEN_DURATION, () => {
                Info_1.Info.IsInGamepad() && (i = this.vkC.GetChapterButtonUiItem()) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(i);
                var i = this.CNe.GetTowerChapterData(),
                    t = i.LevelIds.map(i => this.CNe.GetLevelData(i));
                this.ViewModel.SetLevelDataList(t), this.ViewModel.SetChapterData(i), this.CNe?.CheckToSetChapterRedDotAsRead(i.ChapterId), this.OpenChildView("PinballTowerLevelView")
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
            [7, this.kkC],
            [12, this.Rop]
        ]
    }
    async OnBeforeStartAsync() {
        this.CNe = ModelManager_1.ModelManager.PinballModel.ActivityData, this.HVd(), this.GetItem(1).SetUIActive(!1), this.GetItem(2).SetUIActive(!1);
        var i = this.GetScrollViewWithScrollbar(0),
            t = i.Content?.GetUIItem(),
            s = (this.yGe = t).GetWidth(),
            t = (this.SkC = s, this.MkC = t.GetHeight(), this.Be1 = i.GetViewport().GetUIItem().GetWidth(), this.KZC = i.GetViewport().GetUIItem().GetStretchLeft(), this.QZC = s + this.KZC, this.EkC = -this.KZC, this.IkC = this.MkC / 2, await this.Ykl(), await Promise.all([this.$Vd(), this.qkC()]), this._KC(), this.aep(), this.TkC(0), i.OnScrollValueChange.Bind(this.Ga_), this.hep(), i.Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass()));
        this.Mop = t
    }
    OnBeforeShow() {
        this.lgp = -1, this.zNC(), this.OkC(), this.fFm(), this.lep(), this.Mop?.Play(), this._ep()
    }
    OnBeforeHide() {
        this.uep(), this.WZC.KillTween()
    }
    OnBeforeDestroy() {
        this.cep(), this.WZC.Destroy();
        for (const i of this.$5d.values()) i.Clear();
        this.$5d.clear(), this.CkC = []
    }
    HVd() {
        var i, t, s, e;
        0 < this.CkC.length || (this.CkC = [], i = {
            Type: 3,
            UiRegisterId: 3,
            OnClickCallback: this.RkC,
            SetTextCallback: this.DkC,
            ShowRedDot: this.GJC
        }, t = {
            Type: 4,
            UiRegisterId: 4,
            OnClickCallback: this.LkC,
            SetTextCallback: this.UkC,
            ShowRedDot: this.OJC,
            ShowCallback: this.Ipp
        }, s = {
            FunctionId: 10153,
            Type: 1,
            UiRegisterId: 5,
            OnClickCallback: this.X5d,
            ShowRedDot: this.Ogp
        }, e = {
            FunctionId: 10152,
            Type: 2,
            UiRegisterId: 6,
            OnClickCallback: this.bkC,
            RedDotName: "RedDotPinballRoleFunction"
        }, this.CkC.push(i), this.CkC.push(t), this.CkC.push(s), this.CkC.push(e))
    }
    async Ykl() {
        const t = new CustomPromise_1.CustomPromise;
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PinballChapterScrollCurve");
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.CurveFloat, i => {
            this.ykC = i, t.SetResult(i)
        }), await t.Promise
    }
    async $Vd() {
        var i, t = [];
        for (const s of this.CkC) this.$5d.has(s.Type) || ((i = new PinballMainButtonItem_1.PinballMainButtonItem).SetConfigData(s), this.$5d.set(s.Type, i), t.push(i.CreateThenShowByActorAsync(this.GetItem(s.UiRegisterId).GetOwner())));
        await Promise.all(t)
    }
    GkC(i = !1) {
        var i = i ? this.GetItem(2) : this.GetItem(1),
            t = this.GetScrollViewWithScrollbar(0).Content.GetUIItem();
        return LguiUtil_1.LguiUtil.CopyItem(i, t)
    }
    async qkC() {
        var i = [],
            t = this.CNe.GetMainChapterList();
        let s = 0;
        for (; s < t.length; s++) {
            var e = this.GkC(),
                h = (this.pkC.push(e), new PinballMainChapterItem_1.PinballMainChapterItem);
            h.OnClickChapterBack = this.xkC, h.OnPointerEnterChapterBack = this.nep, i.push(h.CreateThenShowByActorAsync(e.GetOwner())), this.YMd.push(h)
        }
        var r = this.GkC(!0),
            a = (this.pkC.push(r), new PinballTowerChapterItem_1.PinballTowerChapterItem);
        a.OnClickTowerBack = this.BkC, a.OnPointerEnterChapterBack = this.nep, i.push(a.CreateThenShowByActorAsync(r.GetOwner())), this.vkC = a, await Promise.all(i)
    }
    FkC(i, t, s, e = 0, h = 0) {
        var s = s - 1,
            r = (CHAPTER_CURVE_PROGRESS_MAX - CHAPTER_CURVE_PROGRESS_MIN) / s,
            a = this.EkC + ITEM_OFFSET_X,
            e = CHAPTER_CURVE_PROGRESS_MIN + (t - e) * r,
            t = e + (0 < s && t === s ? r * (CHAPTER_LAST_ITEM_X_GAP_RATIO - 1) : 0),
            s = this.ykC.GetFloatValue(e),
            r = a + t * this.QZC * CHAPTER_ITEM_X_SPACING_SCALE - h,
            e = this.MkC * s - this.IkC - ITEM_OFFSET_Y;
        this.Wzu.Set(r, e), i.SetAnchorOffset(this.Wzu.ToUeVector2D())
    }
    zNC() {
        this.ViewModel && (this.ViewModel.SetViewTitle?.("Pinball_Main_Ttile"), this.ViewModel.SetViewHelpId?.(PinballDefine_1.PINBALL_MAIN_LEVEL_HELP), this.ViewModel.SetOverrideCloseFunc(this.plo))
    }
    Epp() {
        var i = this.$5d.get(4);
        i?.SetButtonState(), i?.SetProgressText(), i?.SetRedDot()
    }
    fFm() {
        for (const t of this.$5d.values()) t.SetButtonState(), t.SetProgressText(), t.SetRedDot();
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballActivityConfigByActivityId(this.CNe.Id),
            i = ModelManager_1.ModelManager.FunctionModel.IsOpen(i.DailyLevelFuncId),
            i = (this.GetItem(11).SetUIActive(i), this.GetItem(9).SetUIActive(!1), this.GetText(10).SetUIActive(!1), this.CNe.GetDailyChapterData());
        i && (i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballChapterConfigById(i.ChapterId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), i.Name))
    }
    _KC() {
        for (const i of this.$5d.values()) i.BindRedDot()
    }
    OkC() {
        this.Sop.clear();
        var t = this.CNe.GetMainChapterList();
        for (let i = 0; i < t.length; i++) {
            var s = t[i],
                e = this.YMd[i],
                h = this.CNe.IsNewChapterUnlocked(s.ChapterId);
            e.Refresh(s, h), h && this.Sop.set(e, s)
        }
        var r = this.CNe.GetTowerChapterData();
        if (r) {
            var a = this.CNe.IsNewChapterUnlocked(r.ChapterId);
            this.vkC.Refresh(r, a), a && this.Sop.set(this.vkC, r);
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
            this.GetButton(12).RootUIComp.SetUIActive(i), i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "PinballNewTowerLevelBtn")
        }
    }
    lep() {
        if (!(this.XZC || this.pkC.length <= 0) && this.GetScrollViewWithScrollbar(0)) {
            const s = this.dep();
            var i = this.mep(s),
                t = this.gep();
            this.zZC = t, this.rep(t), this.TkC(t), this.fep(t, i, CHAPTER_INITIAL_SCROLL_TWEEN_DURATION, () => {
                var i;
                Info_1.Info.IsInGamepad() && (i = (s === this.pkC.length - 1 ? this.vkC : this.YMd[s]).GetChapterButtonUiItem()) && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(i), this.fdp()
            })
        }
    }
    fdp() {
        if (!(this.Sop.size <= 0)) {
            const s = [];
            this.Sop.forEach((i, t) => {
                t.Refresh(i), s.push(t.PlayUnlockTweenAsync())
            }), Promise.all(s)
        }
    }
    hep() {
        this.ZZC = TickSystem_1.TickSystem.Add(this.eep, "PinballMainViewChapterScroll", 0, !0, void 0, !0).Id
    }
    _ep() {
        this.ZZC !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this.ZZC)
    }
    uep() {
        this.ZZC !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.ZZC)
    }
    cep() {
        this.ZZC !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.ZZC), this.ZZC = TickSystem_1.TickSystem.InvalidId)
    }
    gdp(i) {
        this.mdp += i, this.mdp >= AUTO_REFRESH_CHAPTER_ITEMS_INTERVAL && (this.mdp = 0, this.OkC(), this.fdp())
    }
    dep() {
        var i, t = this.CNe.GetMainChapterList(),
            s = this.CNe;
        let e = 0,
            h = !0;
        for (let i = 0; i < t.length; i++) {
            1 === s.GetChapterLockStatus(t[i].ChapterId) && (e = i);
            var r = s.IsChapterPassed(t[i].ChapterId);
            r || (h = !1)
        }
        return e = h && (i = s.GetTowerChapterData(), 1 === s.GetChapterLockStatus(i.ChapterId)) ? this.pkC.length - 1 : e
    }
    gep() {
        var i, t, s, e = this.pkC.length - 1;
        return e <= 0 ? 0 : (i = this.Cep(e), t = this.EkC + ITEM_OFFSET_X, s = (s = this.pkC[0]) ? s.GetWidth() / 2 : 0, -e * ((this.Be1 / 2 + s - t) / (this.QZC * CHAPTER_ITEM_X_SPACING_SCALE)) / i)
    }
    mep(i) {
        var t = this.pkC.length - 1,
            i = i - t * (-(this.EkC + ITEM_OFFSET_X) / (this.QZC * CHAPTER_ITEM_X_SPACING_SCALE)),
            t = this.Cep(t);
        return MathUtils_1.MathUtils.Clamp(i / t, 0, 1)
    }
    Cep(i) {
        var t = (CHAPTER_CURVE_PROGRESS_MAX - CHAPTER_CURVE_PROGRESS_MIN) / i,
            s = this.EkC + ITEM_OFFSET_X,
            e = this.QZC * CHAPTER_ITEM_X_SPACING_SCALE,
            h = this.pkC[this.pkC.length - 1].GetWidth() / 2,
            r = Math.max(0, (this.SkC - this.Be1) / 2),
            h = (this.Be1 / 2 - h + CHAPTER_LAST_ITEM_RIGHT_MARGIN + r - s) / e,
            r = i - (MathUtils_1.MathUtils.Clamp(h, CHAPTER_CURVE_PROGRESS_MIN, 1) - (0 < i ? t * (CHAPTER_LAST_ITEM_X_GAP_RATIO - 1) : 0) - CHAPTER_CURVE_PROGRESS_MIN) / t;
        return MathUtils_1.MathUtils.Clamp(r, 0, i)
    }
    fep(i, t, s, e) {
        this.WZC.PlayTween(i, t, s), this.Eop = e
    }
    aep() {
        this.WZC.BindStartTween(this.tep), this.WZC.BindUpdateTween(this.iep), this.WZC.BindCompleteTween(this.oep)
    }
    rep(i) {
        var t = this.GetScrollViewWithScrollbar(0);
        t && (i = MathUtils_1.MathUtils.Clamp(i, 0, 1), i = t.Horizontal ? 1 - i : i, t.SetScrollProgress(i))
    }
    TkC(i) {
        var t = this.pkC.length - 1,
            t = this.Cep(t),
            s = i * Math.max(t, 0),
            e = this.yGe.GetAnchorOffsetX();
        for (let i = 0; i < this.pkC.length; i++) {
            var h = this.pkC[i];
            this.FkC(h, i, this.pkC.length, s, e)
        }
    }
    ugp(i) {
        this.XZC && this.CNe && ((i = this.cgp(i)) < 0 || i === this.lgp || (this.lgp = i, i = this.mep(i), this.fep(this.zZC, i, CHAPTER_GAMEPAD_SCROLL_TWEEN_DURATION)))
    }
    cgp(t) {
        var s = this.CNe.GetMainChapterList();
        for (let i = 0; i < s.length; i++)
            if (s[i].ChapterId === t) return i;
        var i = this.CNe.GetTowerChapterData();
        return i && i.ChapterId === t ? this.pkC.length - 1 : -1
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        if ("ChapterBtn" === i[0] && !(i.length < 2)) return i = Number.parseInt(i[1], 10), !(Number.isNaN(i) || i < 0 || i >= this.YMd.length) && (i = this.YMd[i]?.GetChapterButtonUiItem()) ? [i, i] : void 0
    }
}
exports.PinballMainView = PinballMainView;
//# sourceMappingURL=PinballMainView.js.map