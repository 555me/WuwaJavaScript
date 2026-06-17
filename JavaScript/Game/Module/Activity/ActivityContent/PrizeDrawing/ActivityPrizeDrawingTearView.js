"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityPrizeDrawingTearView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    CommonCurrencyItem_1 = require("../../../Common/CommonCurrencyItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    UiNavigationViewManager_1 = require("../../../UiNavigation/New/UiNavigationViewManager"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ActivityButtonItem_1 = require("../UniversalComponents/Functional/ActivityButtonItem"),
    PrizeDrawingTearCoverItem_1 = require("./Components/TearItem/PrizeDrawingTearCoverItem"),
    ALPHA_TWEEN_DURATION = .2,
    TEAR_DAMPING_SPEED = .4,
    TEAR_ROTATION_SENSITIVITY = 10,
    TEAR_SHINE_ALPHA_TWEEN_DURATION = .5,
    END_ANIM_DELAY = 500,
    MAX_SLIDE_DISTANCE = 110,
    GAMEPAD_OFFSET_X_RANGE = 100,
    GAMEPAD_PROGRESS_TWEEN_DURATION = .2,
    TEAR_ROTATION_MAX_ANGLE = 20,
    tearType2AnimName = {
        [0]: "SkipC",
        1: "SkipB",
        2: "SkipB",
        3: "SkipA"
    };
class ActivityPrizeDrawingTearView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.bzt = !1, this.FPm = 0, this.NPm = 0, this.jPm = void 0, this.wAt = void 0,
            this.yGe = void 0, this.zym = void 0, this.Jym = void 0, this.SPe = void 0, this.ac = 0, this
            .Oze = !1, this.HPm = !1, this.$Pm = !1, this.Ykm = () => {
                this.Oze = Info_1.Info.IsInGamepad(), this.Oze ? this.GetItem(6)
                    ?.SetUIActive(!1) : 0 === this.ac && this.GetItem(6)
                    ?.SetUIActive(!0)
            }, this.Pkc = () => {
                this.Jym?.IsUnOpened() || (this.CNe.IsAllFinished() || !this.CNe.HaveEnoughCoinToRoll() ? this
                    .CloseMe() : this.Zym())
            }, this._5e = () => {
                this.CloseMe()
            }, this.Y8d = () => {
                var t;
                this.Jym?.IsUnOpened() && (this.Jym.SetTearShadowActive(!1), this.SetGamepadCanPress(!1), t =
                    tearType2AnimName[this.FPm], this.SPe?.PlaySequencePurely(t, !0))
            }, this.yct = t => {
                "SkipA" !== t && "SkipB" !== t && "SkipC" !== t || this.Jym?.Open(!1)
            }, this.WPm = t => {
                "Reveal" === t && this.Jym?.PlayRevelAnimation()
            }, this.Eem = t => (this.bzt = !0, this.Jym?.IsUnOpened() && (this.$8d(1), this.Jym
                ?.OnStartDragging()), !0), this.Iem = t => (this.bzt = !1, this.Jym?.IsUnOpened() && (this.$8d(
                0), this.Jym?.OnStopDragging()), !0), this.Tem = () => {
                this.SetGamepadCanPress(!1), 0 !== this.Gqm() ? (this.GetItem(9)
                    ?.SetUIActive(!0), this.tSm(this.Jym.GetFxControl(), !1, !0,
                        TEAR_SHINE_ALPHA_TWEEN_DURATION), this.tSm(this.Jym.GetFxControlMinor(), !1, !0,
                        TEAR_SHINE_ALPHA_TWEEN_DURATION), TimerSystem_1.GameplayTimerSystem.Has(this.jPm) &&
                    TimerSystem_1.GameplayTimerSystem.Remove(this.jPm), this.jPm = TimerSystem_1
                    .GameplayTimerSystem.Delay(() => {
                        this.Jkm()
                    }, END_ANIM_DELAY)) : this.Jkm()
            }
    }
    get CNe() {
        return ActivityControllerHolder_1.ActivityControllerHolder.PrizeDrawingController.ActivityData
    }
    GetGamepadCanPress() {
        return this.HPm
    }
    SetGamepadCanPress(t) {
        this.HPm = t, UiNavigationViewManager_1.UiNavigationViewManager.RefreshCurrentHotKey()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this._5e],
            [1, this.Y8d]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [],
            i = (this.wAt = new ActivityButtonItem_1.ActivityButtonItem, t.push(this.wAt
                .CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner())), new CommonCurrencyItem_1.CommonCurrencyItem);
        t.push(i.CreateThenShowByResourceIdAsync("UiItem_Cost", this.GetItem(5))), this.zym =
            new PrizeDrawingTearCoverItem_1.PrizeDrawingTearCoverItemBase, t.push(this.zym
                .CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner())), this.Jym = new PrizeDrawingTearCoverItem_1.PrizeDrawingTearCoverItem, t.push(
                this.Jym.CreateThenShowByActorAsync(this.GetItem(7)
                    .GetOwner())), await Promise.all(t), i.RefreshTemp(this.CNe.GetCostCoinId()), i
            .SetButtonActive(!1), this.Jym.OpenedCallback = this.Tem
    }
    OnStart() {
        this.yGe = this.GetItem(4);
        var t = this.GetScrollViewWithScrollbar(3);
        t?.OnPointerBeginDragCallBack.Bind(this.Eem), t?.OnPointerEndDragCallBack.Bind(this.Iem), this.wAt
            ?.SetFunction(this.Pkc), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this
            .GetRootItem()), this.SPe.BindSequenceCloseEvent(this.yct), this.Ykm(), this.eSm()
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), TimerSystem_1.GameplayTimerSystem.Has(this.jPm) && TimerSystem_1.GameplayTimerSystem
            .Remove(this.jPm)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.WPm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.Ykm)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.WPm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.Ykm)
    }
    OnGamepadPress() {
        this.$Pm = !0, this.Eem(void 0)
    }
    OnGamepadRelease() {
        this.$Pm = !1, this.Iem(void 0)
    }
    OnGamepadHold(t) {
        var t = 1 <= t ? 1 : MathUtils_1.MathUtils.Lerp(this.NPm, t, GAMEPAD_PROGRESS_TWEEN_DURATION),
            i = (this.NPm = t, MathUtils_1.MathUtils.Lerp(0, -GAMEPAD_OFFSET_X_RANGE, t));
        this.QPm(i, 0), this.Jym?.OnTick(t)
    }
    OnTick() {
        var t, i;
        this.$Pm || (this.NPm = MathUtils_1.MathUtils.Lerp(this.NPm, 0, GAMEPAD_PROGRESS_TWEEN_DURATION), t =
            this.yGe.GetAnchorOffsetX(), i = this.yGe.GetAnchorOffsetY(), this.QPm(t, i), void 0 === this
            .SPe?.GetCurrentSequence() && (i = MathUtils_1.MathUtils.Clamp(-t / MAX_SLIDE_DISTANCE, 0, 1),
                this.Jym?.OnTick(Math.max(i, this.NPm))))
    }
    QPm(t, i) {
        var e = this.yGe.RelativeRotation;
        let s = 0,
            h = 0;
        this.bzt && (h = -i / TEAR_ROTATION_SENSITIVITY, s = t / TEAR_ROTATION_SENSITIVITY);
        i = MathUtils_1.MathUtils.Clamp(s, -TEAR_ROTATION_MAX_ANGLE, TEAR_ROTATION_MAX_ANGLE), t = MathUtils_1
            .MathUtils.Clamp(h, -TEAR_ROTATION_MAX_ANGLE, TEAR_ROTATION_MAX_ANGLE);
        e.Roll = MathUtils_1.MathUtils.Lerp(e.Roll, t, TEAR_DAMPING_SPEED), e.Pitch = MathUtils_1.MathUtils
            .Lerp(e.Pitch, i, TEAR_DAMPING_SPEED), this.yGe.SetUIRelativeRotation(e)
    }
    eSm() {
        this.Zkm(), this.z8d()
            .then(() => {
                this.eqm()
            })
    }
    async Zym() {
        this.Zkm(), this.Jym?.Reset(), this.Jym?.SetUiActive(!0);
        var t = [];
        t.push(this.z8d()), t.push(this.SPe?.PlaySequenceAsync("Next", new CustomPromise_1.CustomPromise, !0)),
            await Promise.all(t), this.eqm()
    }
    Zkm() {
        this.$8d(0, !1)
    }
    eqm() {
        this.SetGamepadCanPress(!0), this.tqm(), this.GetItem(9)
            ?.SetUIActive(!1)
    }
    async z8d() {
        var i = await ActivityControllerHolder_1.ActivityControllerHolder.PrizeDrawingController.GachaRequest();
        if (void 0 === i) this.CloseMe();
        else {
            const e = [];
            i.AOd.forEach(t => {
                var i = ConfigManager_1.ConfigManager.PrizeDrawingConfig.GetKujiAwardsGroupById(t.S9n),
                    i = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(i
                        .RewardId)[0];
                e.push({
                    ItemId: i[0].ItemId,
                    Count: Object.values(t._vs)[0],
                    Times: t.$Us,
                    Rare: ConfigManager_1.ConfigManager.PrizeDrawingConfig
                        .GetKujiAwardsGroupById(t.S9n)
                        .Rank
                })
            });
            let t = void 0;
            t = 1 === i.POd ? 2 : 0 === e[0].Rare ? 3 : 1 < e[0].Times ? 1 : 0, this.FPm = t, this.Jym
                ?.RefreshEffectVisible(this.Gqm()), await this.Jym?.CreateTearItem(e, t)
        }
    }
    tqm() {
        this.CNe.IsAllFinished() ? this.wAt?.SetShowText("PrefabTextItem_1120255634_Text") : this.CNe
            .HaveEnoughCoinToRoll() ? this.wAt?.SetShowText("Ichiban_Kuji_TearAgain") : this.wAt?.SetShowText(
                "Ichiban_Kuji_confirm")
    }
    Jkm() {
        this.jPm = void 0;
        var t = this.Jym?.GetTearItem();
        this.zym?.AttachTearItemToContent(t), this.Jym?.SetUiActive(!1), this.zym?.SetUiActive(!0), this.$8d(2),
            this.SPe?.PlaySequencePurely("Next"), this.SPe?.StopCurrentSequence()
    }
    $8d(t, i = !0) {
        this.ac = t, this.tSm(this.GetItem(6), 0 === t && !this.Oze, i), this.tSm(this.GetButton(1)
            .RootUIComp, 0 === t, i), this.tSm(this.GetButton(0)
            .RootUIComp, 2 === t, i), this.tSm(this.wAt.GetRootItem(), 2 === t, i), this.tSm(this.GetItem(
            5), 1 !== t, i)
    }
    tSm(t, i, e, s) {
        var h;
        e ? (e = i ? 1 : 0, (h = !t.IsUIActiveInHierarchy() && i) && t.SetUIActive(!0), t.PlayUIItemAlphaTween(
                h ? 0 : t.GetAlpha(), e, s ?? ALPHA_TWEEN_DURATION)) : (t.SetUIActive(i), t.SetAlpha(i ? 1 :
            0)), t.SetRaycastTarget(i)
    }
    Gqm() {
        switch (this.FPm) {
            case 0:
                return 0;
            case 3:
                return 2;
            case 2:
            case 1:
                return 1;
            default:
                return 0
        }
    }
}
exports.ActivityPrizeDrawingTearView = ActivityPrizeDrawingTearView;
//# sourceMappingURL=ActivityPrizeDrawingTearView.js.map
