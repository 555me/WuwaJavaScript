"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRandomEventView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchDefine_1 = require("../FloroRanchDefine"),
    FloroRanchRandomEventItem_1 = require("./Item/FloroRanchRandomEventItem"),
    FloroRanchToyGridItem_1 = require("./Item/FloroRanchToyGridItem");
class FloroRanchRandomEventView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.pIa = void 0, this.PNo = void 0, this.iO1 = void 0, this.IDu = 0, this.Juu =
            new Map, this.xQu = void 0, this.Zge = 0, this.rcu = async e => {
                var i = new FloroRanchToyGridItem_1.FloroRanchToyGridItem,
                    r = (i.BindClickCallback(this.kdu), this.GetItem(11)),
                    t = this.GetItem(10),
                    r = LguiUtil_1.LguiUtil.CopyItem(r, t);
                await i.CreateThenShowByActorAsync(r.GetOwner()), this.Juu.set(e, i)
            }, this.Bad = e => {
                this.GetItem(10)
                    .SetAlpha(e ? 1 : 0)
            }, this.R$c = e => {
                this.jzc(e), this.$zc()
            }, this.kdu = e => {
                e < 0 || (UiManager_1.UiManager.OpenView("FloroRanchShopTipView", {
                        ToyPoint: e,
                        SellCallback: this.R$c,
                        ShowToyListCallback: this.Bad
                    }), this.Juu.get(e)
                    ?.SetSelectState(!1))
            }, this.TDu = () => {
                var e = new FloroRanchRandomEventItem_1.FloroRanchRandomEventItem;
                return e.BindClickCallback(this.bDu), e
            }, this.sOt = () => {
                const r = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
                if (r) {
                    var i = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchWeeklyChoiceById(
                        this.IDu);
                    if (i) {
                        var t = i.NeedRemoveToyCount,
                            o = i.NeedEmptyGridCount;
                        if (0 < t) {
                            var a = i.ToyRelateQuality;
                            let e = 0;
                            for (const d of ModelManager_1.ModelManager.FloroRanchGamePlayModel
                                    .GetShowToyEntityList()) {
                                var n = d.CheckGetComponent(3);
                                !n?.ToyData?.CheckCanSell() || 0 < a && n.ToyData.GetToyQualityData()
                                    .Id !== a || e++
                            }
                            if (e < t) return void ScrollingTipsController_1.ScrollingTipsController
                                .ShowTipsByTextId("Farm_EventBlockTip")
                        }
                        var t = o - t;
                        if (0 < t)
                            if (ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount -
                                ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurToyCount() < t)
                                return (t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(520))
                                    .FunctionMap.set(2, () => {
                                        this.Gc0(r)
                                    }), void ControllerHolder_1.ControllerHolder.ConfirmBoxController
                                    .ShowConfirmBoxNew(t);
                        var s = i.GetToyRelateQuality;
                        if (0 < s) {
                            var h, l, _, M = ModelManager_1.ModelManager.FloroRanchGamePlayModel.Races;
                            let e = 0;
                            for ([h, l] of ModelManager_1.ModelManager.FloroRanchModel
                                .GetFloroRanchToyDataMap()) l.GetRarity() === s && r.IsToyUnlocked(h) && (
                                1 === (_ = l.GetToyType()) || 2 === _ && M.includes(l.GetRace())) && e++;
                            let i = 0;
                            for (const g of ModelManager_1.ModelManager.FloroRanchGamePlayModel
                                    .GetShowToyEntityList()) g.CheckGetComponent(3)
                                ?.ToyData?.GetToyQualityData()
                                .Id === s && i++;
                            if (e - i < o) return void ScrollingTipsController_1.ScrollingTipsController
                                .ShowTipsByTextId("WeeklyFarm_SameToyTip")
                        }
                    }
                    this.Gc0(r)
                }
            }, this.bDu = (e, i) => {
                this.IDu !== i && (this.IDu = i, this.iO1.SelectGridProxy(e), this.GetButton(8)
                    .SetSelfInteractive(!0))
            }, this.Ndu = () => {
                ModelManager_1.ModelManager.FloroRanchGamePlayModel.HideRecordView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.SpineSkeletonAnimationComponent],
            [5, UE.UIItem],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.sOt],
            [9, this.Ndu]
        ]
    }
    async OnBeforeStartAsync() {
        var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
        if (e) {
            this.Juu.clear();
            var i = [],
                r = ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount;
            for (let e = 0; e < r; e++) i.push(this.rcu(e));
            this.GetItem(11)
                .SetUIActive(!1), await Promise.all(i);
            var t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
                o = e.GetFloroRanchParamConfig(),
                a = o.Spine,
                o = o.SpineSkeletonData,
                t = 0 <= t && t < a.length && t < o.length ? t : 0,
                a = a[t],
                o = o[t],
                t = (await this.SetSpineAssetByPath(a, o, this.GetSpine(4)), 1 === e.ActivityDataType),
                a = FloroRanchDefine_1.FLORO_RANCH_OTHER_VIEW_SPINE_SCALE * (t ? FloroRanchDefine_1
                    .FLORO_RANCH_WEEKLY_SPINE_SCALE_FACTOR : 1),
                o = (this.GetSpine(4)
                    .GetOwner()
                    .GetComponentByClass(UE.UIItem.StaticClass())
                    .SetRelativeScale3D(new UE.Vector(a, a, a)), this.Qh_(), this.OpenParam),
                e = (this.PNo = o.CloseCallback, this.pIa = o.EventData, this.IDu = 0, this.GetButton(8)
                    .SetSelfInteractive(!1), this.iO1 = new GenericLayout_1.GenericLayout(this
                        .GetVerticalLayout(6), this.TDu), this.pIa.zru);
            this.iO1?.RefreshByData(e)
        }
    }
    OnBeforeShow() {
        var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData(),
            i = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchWeeklyEventById(this.pIa.J2s);
        this.GetText(1)
            ?.ShowTextNew(i.Title), this.GetButton(8)
            .SetSelfInteractive(0 !== this.IDu), this.GetSpine(4)
            .SetAnimation(0, "idle", !0), this.$zc(), this.xQu.SetEnableUiBlur(!0), this.GetVerticalLayout(6)
            .GetOwner()
            .GetComponentByClass(UE.UIInturnAnimController.StaticClass())
            ?.Play(), e && (e = (i = ModelManager_1.ModelManager.FloroRanchModel
                    .GetFloroRanchRandomAudioDataByType(4, e.GetVoiceCharacterType()))
                ?.GetAudioText(), i = i?.GetAudioEvent(), e ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                        3), e), i && (this.Zge = AudioSystem_1.AudioSystem.PostEvent(i)), this.GetItem(2)
                    ?.SetUIActive(!0)) : this.GetItem(2)
                ?.SetUIActive(!1))
    }
    OnBeforeHide() {
        this.xQu.SetEnableUiBlur(!1), 0 !== this.Zge && (AudioSystem_1.AudioSystem.ExecuteAction(this.Zge, 0),
            this.Zge = 0)
    }
    Qh_() {
        this.xQu = new UE.TsUiBlur_C, this.xQu.SetEnableUiBlur(!1)
    }
    $zc() {
        var i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount;
        for (let e = 0; e < i; e++) ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetToyEntityByPoint(e) ?
            this.Cid(e) : this.jzc(e)
    }
    Cid(e) {
        var i = this.Juu.get(e);
        i && (e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetToyEntityByPoint(e), i.PlayShowAnim(e))
    }
    jzc(e) {
        e = this.Juu.get(e);
        e && e.SetInfoPanelActive(!1)
    }
    Gc0(e) {
        var e = e.Id,
            i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId;
        FloroRanchController_1.FloroRanchController.SendFloroRanchEventChoiceRequest(e, i, this.pIa.w5n, this
            .IDu, e => {
                this.CloseMe(), this.PNo?.()
            })
    }
}
exports.FloroRanchRandomEventView = FloroRanchRandomEventView;
//# sourceMappingURL=FloroRanchRandomEventView.js.map
