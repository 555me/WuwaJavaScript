"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureDesignView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiFloatTween_1 = require("../../../Util/Lgui/LguiFloatTween"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    FurnitureCameraComponent_1 = require("../Component/FurnitureCameraComponent"),
    FurnitureAreaData_1 = require("../Data/FurnitureAreaData"),
    FurnitureDefine_1 = require("../FurnitureDefine"),
    FurnitureAreaCameraSelectionItem_1 = require("./FurnitureAreaCameraSelectionItem"),
    FurnitureAreaPointItem_1 = require("./FurnitureAreaPointItem"),
    FurnitureScrollItem_1 = require("./FurnitureScrollItem"),
    FurnitureSlotScrollItem_1 = require("./FurnitureSlotScrollItem");
class FurnitureDesignView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this._Ui = 0, this.uA_ = [], this.h6t = -1, this.lKf = 0, this._Kf = -1, this.uKf =
            0, this.cKf = -1, this.dKf = 0, this.mKf = -1, this.fKf = 0, this.oGg = 0, this.r8g = 0, this.gKf =
            void 0, this.n1g = void 0, this.ngi = [], this.CKf = [], this.pKf = [], this.vKf = new Map, this
            .ivg = !1, this.tGg = 0, this.ZFg = !1, this.lVg = !1, this.lqe = void 0, this.o8g = void 0, this
            .yKf = void 0, this.SKf = void 0, this.MKf = void 0, this.$pt = void 0, this.AtmosphereTween =
            void 0, this.n8g = new FurnitureCameraComponent_1.FurnitureCameraComponent, this.oBg = () => {
                var t = this.SKf?.GetItemByIndex(0);
                t && this.SKf?.LateScrollTo(t)
            }, this.Jvt = () => {
                if (this.n1g && 0 !== this.n1g.size) {
                    const e = [],
                        s = [];
                    for (var [t, i] of this.n1g) {
                        t = ModelManager_1.ModelManager.FurnitureModel.GetAreaData(t);
                        t && !t.Compare(i) && (e.push(t), s.push(i))
                    }
                    0 === e.length ? this.CloseMe() : this.i4g(433, () => {
                        this.LXg(!1);
                        for (let t = 0; t < e.length; t++) ControllerHolder_1.ControllerHolder
                            .FurnitureController.ChangeAreaFurnitureSceneItemsAsync(s[t], e[t]);
                        this.CloseMe()
                    }, () => {
                        this.rvg()
                            .then(() => {
                                this.CloseMe()
                            })
                    })
                } else this.CloseMe()
            }, this.s8g = () => {
                var t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureAreaConfig(this.lKf),
                    i = t.CameraList;
                0 === this.r8g ? this.r8g = i.length - 1 : this.r8g--, this.n8g.EnterAreaCamera(t.CameraList[
                    this.r8g]), this.RefreshAreaCameraSelectionItem()
            }, this.a8g = () => {
                var t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureAreaConfig(this.lKf),
                    i = t.CameraList;
                this.r8g === i.length - 1 ? this.r8g = 0 : this.r8g++, this.n8g.EnterAreaCamera(t.CameraList[
                    this.r8g]), this.RefreshAreaCameraSelectionItem()
            }, this.Pwe = () => {
                let t = this.h6t + 1;
                t >= this.uA_.length && (t = 0), this.TrySwitchArea(t)
            }, this.wwe = () => {
                let t = this.h6t - 1;
                t < 0 && (t = this.uA_.length - 1), this.TrySwitchArea(t)
            }, this.EKf = () => {
                this.rvg()
                    .then(t => {
                        this.RefreshSaveBtn(), this.sGg();
                        for (const e of this.CKf) e.IsCheck = e.FurnitureConfig.Id === this.oGg;
                        var i = this.SKf?.GetScrollItemList();
                        if (i)
                            for (const s of i) s.RefreshCheckItem()
                    })
            }, this.rvg = async () => !!this.gKf && (this.LXg(!0), ControllerHolder_1.ControllerHolder
                .FurnitureController.FurnitureSaveRequestAsync(this.gKf)), this.QQg = async (t, i) => {
                var e = ControllerHolder_1.ControllerHolder.BlackScreenController,
                    t = (await e.AddBlackScreenAsync("None", "SaveAndTeleport"), t && await this.rvg(),
                        ModelManager_1.ModelManager.FurnitureModel.GetAreaData(this.lKf));
                i && this.gKf && t && await ControllerHolder_1.ControllerHolder.FurnitureController
                    .ChangeAreaFurnitureSceneItemsAsync(this.gKf, t), await ControllerHolder_1
                    .ControllerHolder.FurnitureController.TeleportToAreaAsync(this.lKf), await this
                    .M$g(), e.RemoveBlackScreen("Close", "SaveAndTeleport")
            }, this.M$g = async () => {
                const i = new CustomPromise_1.CustomPromise;
                return UiManager_1.UiManager.ResetToBattleView(t => {
                    i.SetResult(t)
                }), i.Promise
            }, this.IKf = () => {
                this.SelectAreaCameraToggle()
            }, this.a1g = () => {
                var t;
                this.gKf && (t = {
                    AreaData: this.gKf,
                    OnApplyDelegate: this.h1g
                }, UiManager_1.UiManager.OpenView("FurniturePresetView", t))
            }, this.eNg = () => !1, this.tNg = () => !1, this.iNg = () => !1, this.rNg = () => {
                this.lVg = !0, this.GetButton(23)
                    .RootUIComp.SetUIActive(!0), this.GetExtendToggle(22)
                    ?.RootUIComp.SetUIActive(!1), this.GetExtendToggle(21)
                    ?.RootUIComp.SetUIActive(!1), this.RefreshAreaCameraSelectionItem()
            }, this.eWf = () => {
                this.lVg = !1, this.GetButton(23)
                    .RootUIComp.SetUIActive(!1), this.GetExtendToggle(22)
                    ?.RootUIComp.SetUIActive(!0), this.GetExtendToggle(21)
                    ?.RootUIComp.SetUIActive(!0), this.RefreshAreaCameraSelectionItem()
            }, this.oNg = () => {
                this.CancelAreaCameraToggle()
            }, this.o4g = () => {
                var t;
                this.gKf && (t = ModelManager_1.ModelManager.FurnitureModel.GetAreaData(this
                    .lKf)) && (!t.Compare(this.gKf) ? this.i4g(451, () => {
                        this.QQg(!1, !0)
                    }, () => {
                        this.QQg(!0, !1)
                    }) : this.i4g(460, void 0, () => {
                        this.QQg(!1, !1)
                    }))
            }, this.h1g = t => {
                this.xKf(), this.kKf(), this.yKf?.RefreshByData(this.ngi), this
                    .RefreshFurnitureScrollItemLayout(), this.RefreshAtmosphereText(!0), this
                    .RefreshSaveBtn(), this.gKf && (this.gKf.UsePreset = !0);
                var i = {
                    AreaId: this.gKf.GetAreaId(),
                    OperationType: 2
                };
                ControllerHolder_1.ControllerHolder.FurnitureController.FurnitureDesignReport(i)
            }, this.TKf = t => {
                this.SelectSlot(t)
            }, this.bKf = t => {
                this.SelectFurniture(t)
            }, this.RKf = t => {
                this.SelectFurniture(-1)
            }, this.yct = t => {
                "Hide" === t && this.GetItem(17)
                    .SetUIActive(!1)
            }, this.LKf = t => 0 === this.wKf(t), this.PKf = t => {
                var i = this.wKf(t);
                if (0 !== i) switch (i) {
                    case 2:
                        this.dHg(t);
                        break;
                    case 3:
                        this.mHg(t);
                        break;
                    case 4:
                        ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                            "DIY_RemoveBannedTips")
                }
            }, this.bqg = t => {
                var i = this.CKf[t];
                i && i.RedDotShowState && (ControllerHolder_1.ControllerHolder.FurnitureController
                    .SetFurnitureDesignItemRedDotAsRead(i.FurnitureConfig.Id), i
                    .RedDotShowState = !1, (i = this.SKf?.GetScrollItemByIndex(t)) && i
                    .RefreshRedDot(), this.RefreshAllSlotRedDot())
            }, this.ovg = i => {
                UiManager_1.UiManager.CloseView("FurnitureGetWayView", t => {
                    t && ControllerHolder_1.ControllerHolder.FurnitureController
                        .OpenFurnitureShopViewAsync(i)
                })
            }, this.AKf = () => {
                var t = new FurnitureSlotScrollItem_1.FurnitureSlotScrollItem;
                return t.OnItemSelected = this.TKf, t
            }, this.DKf = () => {
                var t = new FurnitureScrollItem_1.FurnitureScrollItem;
                return t.OnItemSelectedDelegate = this.bKf, t.OnItemUnSelectedDelegate = this.RKf, t
                    .CanToggleChangedDelegate = this.LKf, t.OnPointUpCallBackDelegate = this.PKf, t
                    .OnPointerEnterDelegate = this.bqg, t
            }, this.UKf = () => new FurnitureAreaPointItem_1.FurnitureAreaPointItem, this.iGg =
            t => {
                t = Math.floor(t);
                this.GetArtText(18)
                    .SetText("" + t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [6, UE.UILayoutBase],
            [7, UE.UIItem],
            [8, UE.UIScrollViewWithScrollbarComponent],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIScrollViewWithScrollbarComponent],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIExtendToggle],
            [17, UE.UIItem],
            [18, UE.UIArtText],
            [19, UE.UIArtText],
            [20, UE.UIButtonComponent],
            [21, UE.UIExtendToggle],
            [22, UE.UIExtendToggle],
            [23, UE.UIButtonComponent],
            [24, UE.UIButtonComponent],
            [25, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.Pwe],
            [3, this.wwe],
            [11, this.EKf],
            [20, this.a1g],
            [23, this.eWf],
            [24, this.o4g]
        ]
    }
    async OnBeforeStartAsync() {
        this.n1g = ControllerHolder_1.ControllerHolder.FurnitureController.StartEditArea();
        var t = this.OpenParam,
            t = (this._Ui = t.MapId, this.uA_ = Array.from(this.n1g?.keys() ?? []), this.uA_.sort((t, i) => t -
                    i), this.lKf = t.ToSelectAreaId, this.h6t = this.uA_.indexOf(this.lKf), this._Kf = 0, this
                .lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(this.Jvt), this.o8g =
                new FurnitureAreaCameraSelectionItem_1.FurnitureAreaCameraSelectionItem, this.o8g
                .PreBtnClickDelegate = this.s8g, this.o8g.NextBtnClickDelegate = this.a8g, this.yKf =
                new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(8), this.AKf,
                    this.GetItem(10)
                    .GetOwner()), this.SKf = new GenericScrollViewNew_1.GenericScrollViewNew(this
                    .GetScrollViewWithScrollbar(12), this.DKf), this.MKf = new GenericLayout_1.GenericLayout(
                    this.GetLayoutBase(6), this.UKf), this.gKf = this.n1g?.get(this.lKf), ControllerHolder_1
                .ControllerHolder.FurnitureController),
            t = (await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), t.LoadAllFurnitureSceneItemByMapIdAsync(this._Ui, t
                    .FurnitureEntityFilter), this.o8g.CreateThenShowByActorAsync(this.GetItem(25)
                    .GetOwner())]), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem),
                this.$pt.BindSequenceCloseEvent(this.yct), this.AtmosphereTween = new LguiFloatTween_1
                .LguiFloatTween, this.AtmosphereTween.SetCurrentEase(12), this.AtmosphereTween.BindUpdateTween(
                    this.iGg), this.GetExtendToggle(16)),
            t = (t.CanExecuteChange.Bind(this.eNg), t.OnPointUpCallBack.Bind(this.IKf), this.GetExtendToggle(
                22)),
            t = (t.CanExecuteChange.Bind(this.tNg), t.OnPointUpCallBack.Bind(this.oNg), this.GetExtendToggle(
                21)),
            t = (t.CanExecuteChange.Bind(this.iNg), t.OnPointUpCallBack.Bind(this.rNg), this.GetArtText(19)
                .SetUIActive(!1), ModelManager_1.ModelManager.FurnitureModel.FurnitureEntityVisibleManager);
        t.DisabledAllEntities(), t.LockFurnitureEntity()
    }
    async OnBeforeShowAsyncImplementImplement() {
        var t = this._Kf,
            t = (this.ResetSlotSelected(), this.xKf(), this.BKf(t), this.kKf(), this.qKf(), this.r8g = 0,
                await Promise.all([this.yKf?.RefreshByDataAsync(this.ngi), this.SKf?.RefreshByDataAsync(this
                    .CKf), this.MKf?.RefreshByDataAsync(this.pKf)]), this.RefreshFurnitureEmptyItem(), this
                .RefreshAtmosphereText(), this.RefreshAreaNameText(), this.RefreshPresetBtn(), this
                .RefreshSaveBtn(), this.oBg(), this.RefreshSwitchAreaBtn(), this
                .RefreshAreaCameraSelectionItem(), ControllerHolder_1.ControllerHolder.BlackScreenController),
            i = "OnFurnitureDesignViewBeforeShow";
        await t.AddBlackScreenAsync("None", i), this.EnterCurSelectedSceneSlotCamera(!1), this
            .PauseTimeDilation(), t.RemoveBlackScreen("Close", i)
    }
    OnBeforeHide() {
        this.ResumeTimeDilation()
    }
    OnBeforeDestroy() {
        var t = ModelManager_1.ModelManager.FurnitureModel.FurnitureEntityVisibleManager,
            t = (t.UnlockFurnitureEntity(), t.EnabledAllEntities(), ControllerHolder_1.ControllerHolder
                .FurnitureController);
        t.DoUnloadNeedUnloadedSceneItem(), t.UnloadAllServerFurnitureSceneItem(), t.EndEditArea(),
            ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent
            .ExitFixSceneSubCamera(), this.AtmosphereTween.Destroy()
    }
    PauseTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("FurnitureDesignView")
    }
    ResumeTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("FurnitureDesignView")
    }
    BKf(t) {
        var i;
        return !(t < 0 || t >= this.ngi.length || this._Kf === t || (-1 !== this._Kf && (i = this.ngi[this
            ._Kf]) && (i.IsSelected = !1), this._Kf = t, (i = this.ngi[t]) && (i.IsSelected = !0, this
                .uKf = i.SceneSlotEntityId, this.cKf = i.SubSlotIndex, this.dKf = i.SlotType, this.fKf =
                i.PlacedFurnitureId), 0))
    }
    OKf(t) {
        var i;
        return !(t >= this.CKf.length || this.mKf === t || (-1 !== this.mKf && (i = this.CKf[this.mKf]) && (i
            .IsSelected = !1), -1 === (this.mKf = t) ? this.fKf = 0 : ((i = this.CKf[t]) && (i
            .IsSelected = !0, this.fKf = i.FurnitureConfig.Id), 0)))
    }
    xKf() {
        this.ngi.length = 0;
        var t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureAreaConfig(this.lKf);
        if (t) {
            var i = this.gKf;
            if (i) {
                for (const e of t.SlotEntityIds) this.GKf(e, i), this.FKf(e, i);
                this.NKf(), this.VKf(), this.HKf(), this.jKf()
            }
        }
    }
    kKf() {
        if (this.gKf) {
            this.CKf.length = 0;
            var t = this.ngi[this._Kf];
            if (t) {
                this.sGg();
                for (const i of ModelManager_1.ModelManager.FurnitureModel.GetFurnitureConfigListBySlotInfo(this
                        .gKf, t.SceneSlotEntityId, t.SubSlotIndex) ?? []) this.CKf.push(this.$Kf(i));
                this.WKf(), this.mKf = this.CKf.findIndex(t => t.FurnitureConfig.Id === this.fKf)
            }
        }
    }
    qKf() {
        this.pKf.length = 0;
        for (const t of this.uA_) this.pKf.push(t === this.lKf)
    }
    WKf() {
        this.CKf.sort((t, i) => {
            var e, s;
            return t.IsSelected !== i.IsSelected ? t.IsSelected ? -1 : 1 : t.IsLock !== i.IsLock ? t
                .IsLock ? 1 : -1 : (e = 0 < t.FurnitureConfig.LimitCount) != (s = 0 < i.FurnitureConfig
                    .LimitCount) ? (!e || 0 !== t.LeftCount) && (s && 0 === i.LeftCount || e) ? -1 : 1 :
                e && t.LeftCount !== i.LeftCount ? i.LeftCount - t.LeftCount : 0 != (s = i
                    .FurnitureConfig.QualityId - t.FurnitureConfig.QualityId) ? s : i.FurnitureConfig
                .Id - t.FurnitureConfig.Id
        })
    }
    $Kf(t) {
        var i = ModelManager_1.ModelManager.FurnitureModel,
            e = t.Id,
            t = {
                FurnitureConfig: t,
                RedDotShowState: ModelManager_1.ModelManager.FurnitureModel
                    .CheckFurnitureDesignItemRedDotByConfig(t),
                IsSelected: e === this.fKf,
                LeftCount: 0,
                IsLock: !i.GetIsFurnitureUnlockById(e),
                IsCheck: e === this.oGg
            };
        return this.qfg(t), t
    }
    qfg(t) {
        var i = t.FurnitureConfig.LimitCount,
            e = t.FurnitureConfig.Id;
        let s = 0;
        if (0 < i) {
            let t = 0;
            for (const r of this.n1g.values()) t += r.GetFurnitureUseCount(e);
            s = i - t
        }
        t.LeftCount = s
    }
    sGg() {
        var t = ModelManager_1.ModelManager.FurnitureModel.GetAreaData(this.lKf);
        t && (t = t.GetSlotData(this.uKf, this.cKf)) && (this.oGg = t.GetPlacedFurnitureConfigId())
    }
    VKf() {
        this.vKf.clear();
        for (const i of this.ngi) {
            var t = this.KKf(i.TagId);
            i.TagIndex = t, i.ShowTagIndex = 1 < t
        }
    }
    HKf() {
        this._Kf = this.ngi.findIndex(t => this.XKf(t)), this.ngi.forEach((t, i) => {
            t.IsSelected = i === this._Kf
        })
    }
    jKf() {
        var i = this.ngi.length;
        for (let t = 0; t < i; t++) this.ngi[t].LineShowState = t !== i - 1
    }
    GKf(t, i) {
        var e, s = ModelManager_1.ModelManager.FurnitureModel.GetSceneSlotEntitySlotInfo(this._Ui, t);
        s && (e = i.GetSceneSlotData(t), s = s.FurnitureTag, e = {
            SceneSlotEntityId: t,
            PlacedFurnitureId: e?.GetPlacedFurnitureConfigId() ?? 0,
            SubSlotIndex: -1,
            SlotType: 0,
            TagId: s,
            TagIndex: 0,
            ShowTagIndex: !1,
            IsSelected: !1,
            LineShowState: !1,
            RedDotShowState: ModelManager_1.ModelManager.FurnitureModel.CheckFurnitureSlotRedDot(i, t, -
                1)
        }, this.ngi.push(e))
    }
    FKf(i, e) {
        var s = e.GetSceneSlotData(i);
        if (s?.GetPlacedFurnitureConfigId()) {
            var r = s.GetSubSlotDataListLength();
            if (!(r <= 0))
                for (let t = 0; t < r; t++) {
                    var h, a, o = s.GetSubSlotData(t);
                    o && (h = o.GetSlotTagId(), a = this.KKf(h), o = {
                        SceneSlotEntityId: i,
                        PlacedFurnitureId: o.GetPlacedFurnitureConfigId(),
                        SubSlotIndex: t,
                        SlotType: 1,
                        TagId: h,
                        TagIndex: a,
                        ShowTagIndex: !1,
                        IsSelected: !1,
                        LineShowState: !1,
                        RedDotShowState: ModelManager_1.ModelManager.FurnitureModel
                            .CheckFurnitureSlotRedDot(e, i, t)
                    }, this.ngi.push(o))
                }
        }
    }
    NKf() {
        this.ngi.sort((t, i) => t.SceneSlotEntityId !== i.SceneSlotEntityId ? t.SceneSlotEntityId - i
            .SceneSlotEntityId : t.SubSlotIndex - i.SubSlotIndex)
    }
    KKf(t) {
        var i = (this.vKf.get(t) ?? 0) + 1;
        return this.vKf.set(t, i), i
    }
    XKf(t) {
        return t.SlotType === this.dKf && t.SceneSlotEntityId === this.uKf && t.SubSlotIndex === this.cKf
    }
    SelectSlot(t) {
        var i, e = this._Kf;
        this.BKf(t) && (t = this._Kf, (i = this.yKf?.GetGenericLayout()) && (i.GetLayoutItemByIndex(e)
                ?.RefreshItemToggle(), i.GetLayoutItemByIndex(t)
                ?.RefreshItemToggle()), this.kKf(), this.RefreshFurnitureScrollItemLayout(!0), this
            .EnterCurSelectedSceneSlotCamera())
    }
    SelectFurniture(t) {
        var i, e, s, r, h = this.mKf,
            a = this.CKf[this.mKf];
        this.OKf(t) && (t = this.mKf, i = this.CKf[this.mKf], e = this.gKf) && (s = ControllerHolder_1
            .ControllerHolder.FurnitureController, r = {
                AreaSlotContext: {
                    AreaData: e,
                    SlotContext: e = {
                        SlotEntityId: this.uKf,
                        SubSlotIndex: this.cKf
                    }
                },
                FurnitureId: this.fKf,
                KeepSubFurniture: !0
            }, s.PlaceFurnitureAsync(r), 0 === this.dKf ? (this.xKf(), this.yKf?.RefreshByData(this.ngi)) :
            (s = this.ngi[this._Kf]) && (s.PlacedFurnitureId = this.fKf, this.yKf?.GetScrollItemByIndex(this
                    ._Kf)
                ?.RefreshIcon()), (r = this.SKf?.GetGenericLayout()) && (this.Ofg(h, r), this.Ofg(t, r)),
            this.RefreshAtmosphereText(!0), this.RefreshSaveBtn(), s = this.gKf.UsePreset ? 3 : 1, h = a
            ?.FurnitureConfig.Id ?? 0, t = i?.FurnitureConfig.Id ?? 0, r = {
                AreaId: this.gKf.GetAreaId(),
                OperationType: s,
                SlotContext: e,
                OldFurnitureId: h,
                NewFurnitureId: t
            }, ControllerHolder_1.ControllerHolder.FurnitureController.FurnitureDesignReport(r))
    }
    Ofg(t, i) {
        var e, s; - 1 !== t && (e = this.CKf[t]) && (this.qfg(e), s = i.GetLayoutItemByIndex(t)) && (s
            .RefreshCount(), s.RefreshItemToggle())
    }
    RefreshSwitchAreaBtn() {
        var t = 1 < this.uA_.length;
        this.GetButton(3)
            .RootUIComp.SetUIActive(t), this.GetButton(4)
            .RootUIComp.SetUIActive(t)
    }
    ResetSlotSelected() {
        this._Kf = -1, this.uKf = 0, this.cKf = -1, this.dKf = 0, this.mKf = -1, this.fKf = 0, this.CKf.length =
            0
    }
    i4g(t, i, e) {
        t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(t);
        t.IsEscViewTriggerCallBack = !1, t.FunctionMap.set(1, i), t.FunctionMap.set(2, e), ControllerHolder_1
            .ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    TrySwitchArea(i, e = 0, s = -1, r) {
        const h = this.gKf;
        if (h) {
            const a = ModelManager_1.ModelManager.FurnitureModel.GetAreaData(this.lKf);
            a && (a?.Compare(h) ? (this.SwitchArea(i, e, s), r?.()) : this.i4g(443, () => {
                this.LXg(!1), ControllerHolder_1.ControllerHolder.FurnitureController
                    .ChangeAreaFurnitureSceneItemsAsync(h, a);
                var t = new FurnitureAreaData_1.FurnitureAreaData;
                t.DeepCopy(a), this.n1g?.set(a.GetAreaId(), t), this.SwitchArea(i, e, s), r?.()
            }, () => {
                this.rvg(), this.SwitchArea(i, e, s), r?.()
            }))
        }
    }
    SwitchArea(t, i = 0, e = -1) {
        var s = new UiAsyncTask_1.UiAsyncTask("SwitchArea", async () => this.SwitchAreaAsync(t, i, e));
        this.RunAsyncTask(s)
    }
    async SwitchAreaAsync(i, e = 0, s = -1) {
        if (!(i < 0 || i >= this.uA_.length)) {
            var r = ControllerHolder_1.ControllerHolder.BlackScreenController;
            await r.AddBlackScreenAsync("None", "SwitchArea"), this.h6t = i, this.lKf = this.uA_[i], this.h6t =
                i, this.gKf = this.n1g?.get(this.lKf) ?? void 0, this.ResetSlotSelected(), this.xKf();
            let t = 0;
            0 < e && (t = this.ngi.findIndex(t => t.SceneSlotEntityId === e && t.SubSlotIndex === s)), this.BKf(
                    t), this.kKf(), this.qKf(), this.r8g = 0, this.yKf?.RefreshByData(this.ngi), this
                .RefreshFurnitureScrollItemLayout(!0), this.MKf?.RefreshByData(this.pKf), this
                .RefreshAtmosphereText(), this.RefreshAreaNameText(), this.RefreshSaveBtn(), this
                .RefreshAreaCameraSelectionItem(), this.EnterCurSelectedSceneSlotCamera(!1), r
                .RemoveBlackScreen("Close", "SwitchArea"), this.$pt?.PlayOrReplaySequenceByName("Switch")
        }
    }
    SelectAreaCameraToggle() {
        this.ZFg = !0, this.GetExtendToggle(21)
            ?.RootUIComp.SetUIActive(!0), this.GetExtendToggle(16)
            ?.RootUIComp.SetUIActive(!1), this.GetExtendToggle(22)
            ?.RootUIComp.SetUIActive(!0);
        var t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureAreaConfig(this.lKf);
        this.n8g.EnterAreaCamera(t.CameraList[this.r8g]), ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("DIY_CamEnterSuccess_Tip"), this.$pt
            ?.PlayOrReplaySequenceByName("Hide", !0), this.RefreshAreaCameraSelectionItem()
    }
    CancelAreaCameraToggle() {
        this.ZFg = !1, this.GetExtendToggle(21)
            ?.RootUIComp.SetUIActive(!1), this.GetExtendToggle(16)
            ?.RootUIComp.SetUIActive(!0), this.GetExtendToggle(22)
            ?.RootUIComp.SetUIActive(!1), this.EnterCurSelectedSceneSlotCamera(), this.GetItem(17)
            .SetUIActive(!0), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "DIY_CamBackSuccess_Tip"), this.$pt?.PlayOrReplaySequenceByName("Show"), this
            .RefreshAreaCameraSelectionItem()
    }
    EnterCurSelectedSceneSlotCamera(i = !0) {
        if (0 !== this.uKf) {
            let t = void 0;
            i || (t = {
                FadeInTime: 0,
                FadeInExp: 0
            });
            i = {
                SlotEntityId: this.uKf,
                SubSlotIndex: this.cKf
            };
            this.n8g.EnterSlotCamera(i, t)
        }
    }
    RefreshFurnitureScrollItemLayout(t = !1) {
        this.SKf?.RefreshByData(this.CKf, this.oBg, t), this.RefreshFurnitureEmptyItem()
    }
    RefreshAtmosphereText(t = !1) {
        var i;
        this.gKf && (i = this.gKf.GetAtmosphere(), t && this.tGg !== i ? (this.GetArtText(18)
            .SetText("" + this.tGg), this.AtmosphereTween.PlayTween(this.tGg, i, FurnitureDefine_1
                .FURNITURE_ATMOSPHERE_TWEEN_DURATION)) : (this.AtmosphereTween.KillTween(), this
            .GetArtText(18)
            .SetText("" + i)), this.tGg = i)
    }
    RefreshAreaNameText() {
        var t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureAreaConfig(this.lKf);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), t.AreaName)
    }
    RefreshFurnitureEmptyItem() {
        this.GetItem(15)
            .SetUIActive(0 === this.CKf.length)
    }
    RefreshSaveBtn() {
        var t;
        this.gKf && (t = ModelManager_1.ModelManager.FurnitureModel.GetAreaData(this.lKf)) && (t = !t.Compare(
                this.gKf), this.GetButton(11)
            .SetSelfInteractive(t))
    }
    RefreshAreaCameraSelectionItem() {
        var t = this.ZFg && !this.lVg;
        this.o8g?.SetUiActive(t), t && (t = ConfigManager_1.ConfigManager.FurnitureConfig
            .GetFurnitureAreaConfig(this.lKf)
            .CameraList[this.r8g], t = ConfigManager_1.ConfigManager.FurnitureConfig.GetAreaCameraConfig(t),
            this.o8g?.Refresh(t.CameraName))
    }
    RefreshPresetBtn() {
        var t = ModelManager_1.ModelManager.FurnitureModel.GetFurniturePresetFunctionIsUnlocked();
        this.GetButton(20)
            .RootUIComp.SetUIActive(t)
    }
    RefreshAllSlotRedDot() {
        if (this.gKf) {
            for (const i of this.ngi) i.RedDotShowState = ModelManager_1.ModelManager.FurnitureModel
                .CheckFurnitureSlotRedDot(this.gKf, i.SceneSlotEntityId, i.SubSlotIndex);
            var t = this.yKf?.GetScrollItemList();
            if (t)
                for (const e of t) e.RefreshRedDot()
        }
    }
    wKf(t) {
        var i, t = this.CKf[t];
        return t ? t.IsLock ? 2 : (i = t.FurnitureConfig.LimitCount, !t.IsSelected && 0 < i && t.LeftCount <=
            0 ? 3 : !((i = t.FurnitureConfig.TagId) <= 0) && (i = ConfigManager_1.ConfigManager
                .FurnitureConfig.GetFurnitureTagConfig(i)) ? !i.CanUnPlace && t.IsSelected ? 4 : 0 : 1) : 1
    }
    dHg(t) {
        t = this.CKf[t]?.FurnitureConfig;
        t && (1 === t.SourceType ? this.fHg(t) : 2 === t.SourceType ? this.gHg(t) : 3 === t.SourceType && this
            .kYg(t))
    }
    fHg(e) {
        const s = e.GetWayId;
        if (!(s <= 0)) {
            var r = ModelManager_1.ModelManager.PayShopModel.GetPayShopGoods(s);
            if (r) {
                let t = "",
                    i = void 0;
                ModelManager_1.ModelManager.FurnitureModel.GetFurnitureShopFunctionIsUnlocked() ? (h = r
                    .IfCanBuy(), t = h ? "" : r.GetConditionTextId(), i = () => {
                        this.ovg(s)
                    }) : t = "DIY_Furniture_Obtain_AtmoLockedState";
                var h = {
                    FurnitureConfig: e,
                    LockReason: 2,
                    LockReasonTextId: t,
                    JumpFunction: i
                };
                UiManager_1.UiManager.OpenView("FurnitureGetWayView", h)
            }
        }
    }
    gHg(t) {
        var i = {
            FurnitureConfig: t,
            LockReason: 3,
            LockReasonTextId: "",
            JumpFunction: () => {
                this.nvg(t)
            }
        };
        UiManager_1.UiManager.OpenView("FurnitureGetWayView", i)
    }
    kYg(t) {
        t = {
            FurnitureConfig: t,
            LockReason: 4,
            LockReasonTextId: "DIY_Furniture_Gain_AtmoLockedState",
            LockReasonTextParams: [t.GetWayId.toString()]
        };
        UiManager_1.UiManager.OpenView("FurnitureGetWayView", t)
    }
    mHg(t) {
        if (this.n1g && this.gKf) {
            t = this.CKf[t]?.FurnitureConfig;
            if (t) {
                var i = t.Id;
                const e = ModelManager_1.ModelManager.FurnitureModel.FindFurniturePlacedSlot(i, this.n1g);
                if (e) {
                    i = {
                        SlotEntityId: this.uKf,
                        SubSlotIndex: this.cKf
                    }, i = {
                        AreaData: this.gKf,
                        SlotContext: i
                    };
                    const s = {
                        SourceContext: e,
                        TargetContext: i
                    };
                    i = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureAreaConfig(e.AreaData
                        .GetAreaId()), t = {
                        FurnitureConfig: t,
                        LockReason: 1,
                        LockReasonTextId: "DIY_OccupiedWindow_OccState_1",
                        LockReasonTextParams: [MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i
                            .AreaName)],
                        JumpFunction: () => {
                            this.svg(e)
                        },
                        ConfirmFunction: () => {
                            this.avg(s)
                        }
                    };
                    UiManager_1.UiManager.OpenView("FurnitureGetWayView", t)
                }
            }
        }
    }
    nvg(i) {
        UiManager_1.UiManager.CloseView("FurnitureGetWayView", t => {
            ControllerHolder_1.ControllerHolder.FurnitureController.TryJumpToFurnitureGift(i)
        })
    }
    svg(t) {
        var i, e = t.AreaData.GetAreaId(),
            e = this.uA_.indexOf(e); - 1 !== e && (i = (t = t.SlotContext)
            .SlotEntityId, t = t.SubSlotIndex, this.TrySwitchArea(e, i, t, () => {
                UiManager_1.UiManager.CloseView("FurnitureGetWayView")
            }))
    }
    avg(t) {
        this.i4g(440, void 0, () => {
            this.CHg(t)
        })
    }
    async CHg(t) {
        var i, e, s, r, h, a;
        this.ivg || (this.ivg = !0, i = ControllerHolder_1.ControllerHolder.FurnitureController, s = (e = t
                .SourceContext)
            .AreaData, a = (h = e.SlotContext)
            .SlotEntityId, r = (t = t.TargetContext)
            .AreaData, h = h.SubSlotIndex, a = {
                AreaSlotContext: t,
                FurnitureId: t = e.AreaData.GetPlacedFurnitureConfigId(a, h),
                KeepSubFurniture: !0
            }, await Promise.all([i.PlaceFurnitureAsync({
                AreaSlotContext: e,
                FurnitureId: -1,
                KeepSubFurniture: !1
            }), i.PlaceFurnitureAsync(a)]), await ControllerHolder_1.ControllerHolder.FurnitureController
            .FurnitureSaveRequestAsync(s), await ControllerHolder_1.ControllerHolder.FurnitureController
            .FurnitureSaveRequestAsync(r), this.fKf = t, this.xKf(), this.kKf(), this.yKf?.RefreshByData(
                this.ngi), this.RefreshFurnitureScrollItemLayout(), this.RefreshAtmosphereText(!0), this
            .RefreshSaveBtn(), UiManager_1.UiManager.CloseView("FurnitureGetWayView"), this.ivg = !1)
    }
    LXg(t) {
        var i = ModelManager_1.ModelManager.FurnitureModel.GetAreaData(this.lKf),
            e = this.gKf;
        i && e && (i = {
            AreaId: this.lKf,
            OldAreaData: i,
            NewAreaData: e,
            IsSave: t
        }, ControllerHolder_1.ControllerHolder.FurnitureController.FurnitureSaveReport(i))
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var i, e = t[0];
        return "Furniture" === e ? (i = Number(t[1]), (i = (this.SKf?.GetScrollItemByIndex(i))
            ?.GetRootItem()) ? [i, i] : void 0) : "FurnitureSlot" === e && (i = Number(t[1]), e = (this.yKf
                ?.GetScrollItemByIndex(i))
            ?.GetRootItem()) ? [e, e] : void 0
    }
}
exports.FurnitureDesignView = FurnitureDesignView;
//# sourceMappingURL=FurnitureDesignView.js.map
