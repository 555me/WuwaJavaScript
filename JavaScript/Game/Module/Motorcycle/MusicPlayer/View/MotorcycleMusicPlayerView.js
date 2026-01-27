"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleMusicPlayerView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    GameSettingsDefine_1 = require("../../../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../../../GameSettings/GameSettingsManager"),
    GlobalData_1 = require("../../../../GlobalData"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    AutoAttachItem_1 = require("../../../AutoAttach/AutoAttachItem"),
    NoCircleAttachView_1 = require("../../../AutoAttach/NoCircleAttachView"),
    LongPressButtonItem_1 = require("../../../Common/Button/LongPressButtonItem"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    MotorcycleMusicPlayerDefine_1 = require("../MotorcycleMusicPlayerDefine"),
    MAX_OFFSET = 117,
    DESC_SCROLL_SPEED = 30,
    DESC_RESET_WAIT_TIME = 3e3,
    DESC_START_WAIT_TIME = 1500,
    CD_ROTATE_SPEED = .2,
    ITEM_SPACING = 276,
    SHADOW_START = 70,
    SHADOW_END = 170,
    FORCE_SHOW_ALBUM_COUNT = 7,
    START_SCROLL_COUNT = 3;
class MotorcycleMusicPlayerView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.xqe = void 0, this.GPm = new Map, this.FPm = void 0, this.NPm = -1, this.VPm = void 0, this.vPm = void 0, this.jPm = void 0, this.HPm = void 0, this.$Pm = void 0, this.TDe = void 0, this.vJf = void 0, this.WPm = 0, this.LYm = void 0, this.PYm = void 0, this.QPm = Rotator_1.Rotator.Create(0, 0, 0), this.AYm = !1, this.Fff = Vector2D_1.Vector2D.Create(0, 0), this.Nff = [], this.AUf = [], this.u6f = void 0, this.Vff = () => {
            var i = this.FPm.GetItems();
            this.Nff.length = i.length;
            for (let t = 0; t < i.length; t++) this.Nff[t] ? (this.Nff[t].Distance = Math.abs(i[t].GetCurrentMovePercentage() - .5), this.Nff[t].UiItem = i[t].GetRootItem()) : this.Nff[t] = {
                UiItem: i[t].GetRootItem(),
                Distance: Math.abs(i[t].GetCurrentMovePercentage() - .5)
            };
            this.Nff.sort((t, i) => t.Distance - i.Distance);
            let e = !1;
            for (let t = 1; t < this.Nff.length; t += 2) {
                var s = this.Nff[t - 1].UiItem.GetHierarchyIndex();
                if (this.Nff[t].UiItem.GetHierarchyIndex() > s || this.Nff[t + 1]?.UiItem.GetHierarchyIndex() > s) {
                    e = !0;
                    break
                }
            }
            if (e)
                for (const t of this.Nff) t.UiItem.SetHierarchyIndex(-1)
        }, this.XPm = () => {
            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause() || (this.WPm -= CD_ROTATE_SPEED, this.WPm < -360 && (this.WPm += 360), this.QPm.Yaw = this.WPm, this.GetSprite(22).SetUIRelativeRotation(this.QPm.ToUeRotator()))
        }, this.yJf = () => {
            this.zPm()
        }, this.JPm = () => {
            var t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum();
            const i = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId(); - 1 !== t && -1 !== i && this.NPm === t ? (this._Am(), this.uAm(this.NPm, !1, !1, () => {
                var t;
                this.xqe && -1 !== (t = this.AUf.findIndex(t => t.Id === i)) && !this.IsItemInViewport(t) && this.xqe.ScrollToGridIndex(t, !1)
            }), this.FPm.RefreshItems()) : this.ZPm(), this.eAm()
        }, this.tAm = t => {
            t = new MotorcycleAlbumItemGrid(t);
            return t.OnSelectAlbumItem = this.KPm, t.OnClickAlbumItem = this.iAm, t.OnClickBtnPlay = this.rAm, t
        }, this.oAm = () => {
            var t = new MotorcycleMusicItemGrid;
            return t.OnClickCallback = this.nAm, t.OnClickLikeCallback = this.sAm, t
        }, this.nAm = t => {
            this.aAm(t)
        }, this.hAm = () => {
            TimerSystem_1.TimerSystem.Has(this.$Pm) && (TimerSystem_1.TimerSystem.Remove(this.$Pm), this.$Pm = void 0), this.$Pm = TimerSystem_1.TimerSystem.Delay(() => {
                this.lAm(0)
            }, DESC_RESET_WAIT_TIME)
        }, this.lAm = t => {
            this.GetText(10).SetAnchorOffsetX(t)
        }, this.sAm = t => {
            var i; - 1 !== t && (ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicNew(t) && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.ClearMusicNew(t), i = ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.RequestToggleMusicFavorite(t), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicFavorite(t) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorMusicTips05"), this.NPm !== ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() ? (ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum() === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetPlayList(Array.from(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList())), this.ZPm()) : (this._Am(), i && !this.vPm.includes(t) ? (this.vPm.unshift(t), this.uAm(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId(), !1, !0)) : this.uAm(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId(), !1, !1)))
        }, this.rAm = (t, i) => {
            this.NPm !== i && (this.FPm?.AttachToIndex(this.VPm.findIndex(t => t.Id === i)), this.NPm = i);
            var e = this.cAm(i)?.[0];
            e && this.aAm(e), this.FPm.RefreshItems()
        }, this.iAm = t => {
            this.FPm?.AttachToIndex(t.GetCurrentShowItemIndex())
        }, this.KPm = i => {
            if (void 0 !== this.u6f) {
                if (i !== this.u6f) return;
                this.u6f = void 0
            }
            if (this.NPm !== i) {
                var t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList();
                this.NPm === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() && (ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum() === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetPlayList(Array.from(t)), this.DYm(!1)), this.NPm = i, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "MotorMusicAlbum", this.VPm.findIndex(t => t.Id === i) + 1, this.VPm.length), this.uAm(i, !0, !1, () => {
                    var t = this.AUf.findIndex(t => t.Id === ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId()),
                        t = -1 !== t ? t : 0;
                    0 !== this.xqe.GetDisplayGridNum() && (this.IsItemInViewport(t) ? this.xqe.ResetGridController() : this.xqe.ScrollToGridIndex(t, !0), t = this.xqe.GetGrid(t)) && Info_1.Info.IsInGamepad() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t)
                }), this.GetButton(5).RootUIComp.SetUIActive(this.NPm === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() && 2 <= (this.vPm?.length ?? 0)), this.GetButton(26)?.RootUIComp.SetUIActive(this.FPm.GetCurrentSelectIndex() < this.VPm.length - 1), this.GetButton(27)?.RootUIComp.SetUIActive(0 < this.FPm.GetCurrentSelectIndex()), this.GetButton(19).RootUIComp.SetUIActive(this.NPm !== ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId());
                for (const e of this.VPm) e.IsSelected = e.Id === this.NPm;
                this.FPm?.RefreshItems()
            }
        }, this.dAm = () => {
            var t;
            2 <= ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList().length && (t = {
                MusicList: this.vPm,
                OnCallback: this.UYm
            }, UiManager_1.UiManager.OpenView("MotorcycleMusicSortView", t))
        }, this.UYm = t => {
            this.vPm = t, this.uAm(this.NPm, !1, !0), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetPlayList(this.vPm)
        }, this.mAm = () => {
            this.sAm(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId())
        }, this.i71 = () => {
            ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.QuickPlayMusic(!1), this.xYm()
        }, this.fAm = () => {
            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause() ? ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.ResumeMusic() : ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PauseMusic(), this.xYm(), this.ZPm()
        }, this.XRo = () => {
            ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.QuickPlayMusic(), this.xYm()
        }, this.Hff = () => {
            ControllerHolder_1.ControllerHolder.UiNavigationNewController.ResetNavigationFocusForViewWithDirtyCheck(), this.FPm?.AttachToNextItem(1)
        }, this.jff = () => {
            ControllerHolder_1.ControllerHolder.UiNavigationNewController.ResetNavigationFocusForViewWithDirtyCheck(), this.FPm?.AttachToNextItem(-1)
        }, this.gAm = () => {
            let t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetPlayMode();
            switch (t) {
                case 0:
                    t = 1;
                    break;
                case 1:
                    t = 2;
                    break;
                case 2:
                    t = 0
            }
            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetCurPlayMode(t), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(MotorcycleMusicPlayerDefine_1.motorPlayModeName[t]), this.CAm()
        }, this.pAm = () => {
            this.FPm?.AttachToIndex(this.VPm.findIndex(t => t.Id === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId()))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIText],
            [12, UE.UISprite],
            [13, UE.UIText],
            [14, UE.UIExtendToggle],
            [15, UE.UIButtonComponent],
            [16, UE.UIExtendToggle],
            [17, UE.UIButtonComponent],
            [18, UE.UIButtonComponent],
            [19, UE.UIButtonComponent],
            [20, UE.UILoopScrollViewComponent],
            [21, UE.UISprite],
            [22, UE.UISprite],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIButtonComponent],
            [27, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.dAm],
            [14, this.mAm],
            [15, this.i71],
            [16, this.fAm],
            [17, this.XRo],
            [18, this.gAm],
            [19, this.pAm],
            [26, this.Hff],
            [27, this.jff]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMotorSwitchMusic, this.JPm)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMotorSwitchMusic, this.JPm)
    }
    async LoadCurveResource() {
        const i = new CustomPromise_1.CustomPromise,
            e = (ResourceSystem_1.ResourceSystem.LoadAsync(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetRotateCurvePath(), UE.CurveFloat, t => {
                MotorcycleAlbumItemGrid.RotateCurve = t, i.SetResult(t)
            }), new CustomPromise_1.CustomPromise),
            s = (ResourceSystem_1.ResourceSystem.LoadAsync(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetScaleCurvePath(), UE.CurveFloat, t => {
                MotorcycleAlbumItemGrid.ScaleCurve = t, e.SetResult(t)
            }), new CustomPromise_1.CustomPromise);
        ResourceSystem_1.ResourceSystem.LoadAsync(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetAlphaCurvePath(), UE.CurveFloat, t => {
            MotorcycleAlbumItemGrid.AlphaCurve = t, s.SetResult(t)
        }), await Promise.all([i.Promise, e.Promise, s.Promise])
    }
    async OnBeforeStartAsync() {
        this.jPm = (0, puerts_1.toManualReleaseDelegate)(this.lAm), await this.LoadCurveResource(), this.LYm = this.GetItem(24)?.GetOwner()?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), this.PYm = this.GetItem(25)?.GetOwner()?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)).SetCloseCallBack(this.CloseMe.bind(this)), this.Jfo(), this.c6f(), this.d6f();
        let i = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum(); - 1 === i && (ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PlayDefaultMusic(), i = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum()), this.kYm(i), this.u6f = i, this.FPm.ReloadView(this.VPm.length, this.VPm);
        var t = this.VPm.findIndex(t => t.Id === i),
            t = (this.FPm.AttachToIndex(Math.max(t - START_SCROLL_COUNT, 0), !0), this.FPm.AttachToIndex(t, !1), this.TDe = TimerSystem_1.TimerSystem.Forever(this.XPm, TimerSystem_1.MIN_TIME), this.vJf = TimerSystem_1.TimerSystem.Forever(this.yJf, CommonDefine_1.MILLIONSECOND_PER_SECOND), this.CAm(), this._Am(), this.zPm(), this.eAm(), this.xYm(), GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.MUSICVOLUMEFUNCTION)),
            e = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.MASTERVOLUMEFUNCTION);
        0 !== t && 0 !== e || ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("MotorMusicTips01")
    }
    Jfo() {
        this.FPm = new NoCircleAttachView_1.NoCircleAttachView(this.GetItem(2).GetOwner(), !0), this.GetItem(3)?.SetUIActive(!1), this.FPm.CreateItems(this.GetItem(3).GetOwner(), -(this.GetItem(3).GetWidth() - ITEM_SPACING), this.tAm, 0), this.FPm.SetShowItemNum(FORCE_SHOW_ALBUM_COUNT), this.FPm.SetMoveItemsCallback(this.Vff), this.FPm.SetMoveMultiFactor(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetAlbumVelocity());
        var t = this.GetLoopScrollViewComponent(20),
            i = this.GetItem(7)?.GetOwner();
        t && i && (this.xqe = new LoopScrollView_1.LoopScrollView(t, i, this.oAm))
    }
    d6f() {
        const t = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicList() ?? [];
        for (const i of t) i.Album.forEach(t => {
            this.GPm.has(t) || this.GPm.set(t, []), this.GPm.get(t).push(i.Id)
        });
        this.vPm = Array.from(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList());
        for (const t of this.GPm.values()) {
            const s = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
            t.sort((t, i) => {
                var e = s.IsMusicUnlock(t);
                return e !== s.IsMusicUnlock(i) ? e ? -1 : 1 : t - i
            })
        }
    }
    c6f() {
        var t = new LongPressButtonItem_1.LongPressButtonItem(this.GetButton(26), 1, this.Hff),
            i = new LongPressButtonItem_1.LongPressButtonItem(this.GetButton(27), 1, this.jff);
        t.ShouldPlayLongPressSound = !0, i.ShouldPlayLongPressSound = !0
    }
    OnBeforeShow() {
        var t = this.RootItem.GetRootCanvas().GetViewportSize(),
            i = MathUtils_1.MathUtils.RangeClamp(this.GetItem(2).GetPositionInScreen(!0).X, 0, t.X, -1, 1),
            t = MathUtils_1.MathUtils.RangeClamp(this.GetItem(2).GetPositionInScreen(!0).Y, 0, t.Y, 1, -1);
        this.Fff.X = -i, this.Fff.Y = -t, UiLayer_1.UiLayer.UiRootItem.GetRootCanvas().ProjectCenterOffset = this.Fff.ToUeVector2D()
    }
    OnAfterHide() {
        UiLayer_1.UiLayer.UiRootItem.GetRootCanvas().ProjectCenterOffset = Vector2D_1.Vector2D.ZeroVector
    }
    kYm(i) {
        var t = (ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicAlbumList() ?? []).map(t => ({
            Id: t.Id,
            Config: t,
            UnlockMusicNum: ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetUnlockMusicByAlbum(t.Id).length,
            AllMusicNum: this.GPm.get(t.Id)?.length ?? 0,
            IsSelected: t.Id === i
        }));
        t.sort((t, i) => t.Config.SortIndex - i.Config.SortIndex), this.VPm = t
    }
    OnBeforeDestroy() {
        this.jPm && ((0, puerts_1.releaseManualReleaseDelegate)(this.lAm), this.jPm = void 0), TimerSystem_1.TimerSystem.Has(this.$Pm) && (TimerSystem_1.TimerSystem.Remove(this.$Pm), this.$Pm = void 0), this.TDe && (TimerSystem_1.TimerSystem.Remove(this.TDe), this.TDe = void 0), this.vJf && (TimerSystem_1.TimerSystem.Remove(this.vJf), this.vJf = void 0), this.vAm(), this.NPm === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() && (this.DYm(!0), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum() === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId()) && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetPlayList(Array.from(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList())), ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.SendFavoriteUpdateRequest(), UiLayer_1.UiLayer.UiRootItem.GetRootCanvas().ProjectCenterOffset = Vector2D_1.Vector2D.ZeroVector, ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.ClearAlbum2MusicCache(), MotorcycleAlbumItemGrid.RotateCurve = void 0, MotorcycleAlbumItemGrid.ScaleCurve = void 0, MotorcycleAlbumItemGrid.AlphaCurve = void 0
    }
    DYm(t = 0) {
        var i;
        this.vPm && (i = this.vPm.filter(t => ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicFavorite(t)), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetFavoriteMusicList(i))
    }
    eAm() {
        this.lAm(0), TimerSystem_1.TimerSystem.Has(this.$Pm) && TimerSystem_1.TimerSystem.Remove(this.$Pm), this.vAm(), this.$Pm = TimerSystem_1.TimerSystem.Delay(() => {
            var t = this.GetItem(9).Width,
                i = this.GetText(10).Width;
            t < i && (this.vAm(), this.HPm = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World, this.jPm, 0, t - i, (i - t) / DESC_SCROLL_SPEED, 0, 0), this.HPm.OnCompleteCallBack.Bind(this.hAm))
        }, DESC_START_WAIT_TIME)
    }
    vAm() {
        this.HPm && (this.HPm.Kill(), this.HPm = void 0)
    }
    aAm(t) {
        this.NPm === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() ? ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetPlayList(this.vPm ?? []) : ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum() !== this.NPm && this.NPm !== ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetPlayList(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetUnlockMusicByAlbum(this.NPm).map(t => t.Id)), ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.PlayAlbumMusic(this.NPm, t), this.xYm()
    }
    _Am() {
        var t, i = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId(); - 1 !== i && (t = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicById(i)) && (this.GetText(8).ShowTextNew(t.Title), t = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(t.Desc).replace(/[\n]+/g, " "), this.GetText(10).SetText(t), t = !ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause(), this.GetExtendToggle(16).SetToggleStateForce(t ? 1 : 0), t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel?.IsMusicFavorite(i), this.GetExtendToggle(14).SetToggleStateForce(t ? 1 : 0), this.zPm())
    }
    zPm() {
        var t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel,
            i = ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.GetCurrentPlayTimeFromAudio();
        let e = i / t.CurrentPlayMusicTotalTime;
        0 === t.CurrentPlayMusicTotalTime && (e = 0), this.GetSprite(12).SetFillAmount(e), this.GetText(11).SetText(TimeUtil_1.TimeUtil.GetTimeDataFormat(i)), this.GetText(13).SetText("/" + TimeUtil_1.TimeUtil.GetTimeDataFormat(t.CurrentPlayMusicTotalTime))
    }
    cAm(t) {
        return t !== ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() ? this.GPm.get(t) : this.vPm
    }
    uAm(t, i = !1, e = !1, s) {
        let r = this.GPm.get(t);
        t === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() && (i ? (r = Array.from(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList()), this.vPm = r) : r = this.vPm);
        t = (r = void 0 === r ? [] : r).map(t => {
            return {
                Id: t,
                IsFavorite: ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicFavorite(t)
            }
        });
        this.AUf = t, this.xqe.RefreshByData(t, !1, s, e), this.GetItem(23)?.SetUIActive(0 === t.length)
    }
    ZPm() {
        this._Am(), this.uAm(this.NPm), this.FPm.RefreshItems()
    }
    CAm() {
        this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(MotorcycleMusicPlayerDefine_1.motorMusicPlayModeIcon[ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetPlayMode()]), this.GetSprite(21), !1)
    }
    xYm() {
        var t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause();
        t !== this.AYm && ((this.AYm = t) ? (this.LYm?.Stop(), this.PYm?.Play()) : (this.LYm?.Play(), this.PYm?.Stop()))
    }
    IsItemInViewport(t, i = 0) {
        var e, s, r;
        return !!this.xqe && !!this.xqe.IsGridDisplaying(t) && !(!(t = this.xqe.GetGrid(t)) || (e = (r = this.GetLoopScrollViewComponent(20)).ContentUIItem, r = r.GetViewport()?.GetUIItem(), !e) || !r || (s = t.GetAnchorOffsetY(), t = t.GetHeight(), r = r.GetHeight(), -s < e.GetAnchorOffsetY()) || -s + t > e.GetAnchorOffsetY() + r)
    }
}
exports.MotorcycleMusicPlayerView = MotorcycleMusicPlayerView;
class MotorcycleAlbumItemGrid extends AutoAttachItem_1.AutoAttachItem {
    constructor() {
        super(...arguments), this.OnSelectAlbumItem = void 0, this.OnClickAlbumItem = void 0, this.OnClickBtnPlay = void 0, this.yAm = void 0, this.TmpVector = Vector_1.Vector.Create(0, 0, 0), this.TmpRotate = Rotator_1.Rotator.Create(0, 0, 0)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.SAm.bind(this)],
            [4, this.MAm.bind(this)]
        ]
    }
    GetAlbumData() {
        return this.yAm
    }
    SAm(t) {
        this.yAm && this.OnClickAlbumItem?.(this, this.yAm.Id)
    }
    MAm() {
        this.yAm && this.OnClickBtnPlay?.(this, this.yAm.Id)
    }
    EAm() {
        return this.yAm ? this.yAm.Id === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() ? ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList().length : this.yAm.UnlockMusicNum : 0
    }
    _Oe() {
        var t, i, e;
        this.yAm && (i = (t = 0 < this.EAm()) && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum() === this.yAm.Id, e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause(), this.GetItem(5).SetUIActive(i && !e), this.GetButton(4).RootUIComp.SetUIActive(t && !i && this.SelectState), this.GetItem(11)?.SetUIActive(i && e))
    }
    OnRefreshItem(t) {
        var i, e;
        t && (i = (this.yAm = t).Config, this.GetText(2)?.ShowTextNew(i.Title), t.Id === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() ? this.GetText(3)?.SetText(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList().length.toString()) : this.GetText(3)?.SetText(t.UnlockMusicNum + "/" + t.AllMusicNum), e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.CheckAlbumHasNewMusic(t.Id), this.GetItem(10)?.SetUIActive(e), this.SetTextureByPath(i.Cover, this.GetTexture(8)), this.GetItem(1)?.SetUIActive(t.Id === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId()), this.GetExtendToggle(0).SetToggleStateForce(t.IsSelected ? 1 : 0), this._Oe())
    }
    OnSelect() {
        this.GetExtendToggle(0).SetToggleStateForce(1), this.yAm && this.OnSelectAlbumItem?.(this.yAm.Id)
    }
    OnUnSelect() {
        this.GetExtendToggle(0).SetToggleStateForce(0)
    }
    OnMoveItem() {
        var t = this.GetCurrentMovePercentage();
        let i = MathUtils_1.MathUtils.RangeClamp(Math.abs(this.RootItem.GetAnchorOffsetX()), ITEM_SPACING, 2 * ITEM_SPACING, 0, MAX_OFFSET);
        .5 < t && (i = -i);
        this.GetItem(9)?.SetAnchorOffsetX(i);
        var t = this.RootItem.GetAnchorOffsetX() + i,
            e = (this.TmpRotate.Pitch = MotorcycleAlbumItemGrid.RotateCurve.GetFloatValue(t), MotorcycleAlbumItemGrid.AlphaCurve.GetFloatValue(t));
        this.RootItem?.SetAlpha(e), e = MotorcycleAlbumItemGrid.ScaleCurve.GetFloatValue(t), this.GetItem(9).SetUIRelativeRotation(this.TmpRotate.ToUeRotator()), this.TmpVector.Set(e, e, e), this.GetItem(9).SetUIItemScale(this.TmpVector.ToUeVectorOld()), t > SHADOW_START ? (this.GetItem(6)?.SetUIActive(!0), this.GetItem(6)?.SetAlpha(MathUtils_1.MathUtils.RangeClamp(t, SHADOW_START, SHADOW_END, 0, 1))) : this.GetItem(6)?.SetUIActive(!1), t < -SHADOW_START ? (this.GetItem(7)?.SetUIActive(!0), this.GetItem(7)?.SetAlpha(MathUtils_1.MathUtils.RangeClamp(t, -SHADOW_START, -SHADOW_END, 0, 1))) : this.GetItem(7)?.SetUIActive(!1)
    }
}
MotorcycleAlbumItemGrid.RotateCurve = void 0, MotorcycleAlbumItemGrid.ScaleCurve = void 0, MotorcycleAlbumItemGrid.AlphaCurve = void 0;
class MotorcycleMusicItemGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickCallback = void 0, this.OnClickLikeCallback = void 0, this.xe = -1, this.THm = () => {
            -1 !== this.xe && UiManager_1.UiManager.OpenView("MotorcycleMusicDetailView", this.xe)
        }, this.IAm = () => {
            -1 !== this.xe && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicUnlock(this.xe) && this.OnClickCallback?.(this.xe)
        }, this.TAm = () => {
            -1 !== this.xe && (ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicUnlock(this.xe) ? this.OnClickLikeCallback?.(this.xe) : (this.IHe(), UiManager_1.UiManager.OpenView("MotorcycleMusicDetailView", this.xe)))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIExtendToggle],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.IAm],
            [3, this.TAm]
        ]
    }
    OnSelected(t) {
        this.GetExtendToggle(0).SetToggleStateForce(1)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0).SetToggleStateForce(0)
    }
    OnStart() {
        this.GetExtendToggle(0).OnUndeterminedClicked.Add(this.THm)
    }
    IHe() {
        this.GetExtendToggle(3)?.SetToggleStateForce(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicFavorite(this.xe) ? 1 : 0, !1, !0)
    }
    Refresh(t, i, e) {
        this.xe = t.Id;
        var s, r, t = t.Id,
            h = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicById(t);
        h && (this.xe = t, t = (s = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicUnlock(t)) && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId() === t, r = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause(), this.IHe(), this.GetItem(4)?.SetUIActive(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicNew(this.xe)), this.GetExtendToggle(0).SetToggleStateForce(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId() === this.xe ? 1 : 0, !1, !1, !0), s || this.GetExtendToggle(0).SetToggleStateForce(2), this.GetSprite(7)?.SetUIActive(!s), this.GetItem(6)?.SetUIActive(t && !r), this.GetItem(5)?.SetUIActive(s && !t), this.GetItem(8)?.SetUIActive(t && r), this.GetText(1)?.ShowTextNew(h.Title), this.GetExtendToggle(3)?.RootUIComp?.SetUIActive(s), ModelManager_1.ModelManager.PhonographModel.GetMusicDuration(this.xe).then(t => this.GetText(2)?.SetText(TimeUtil_1.TimeUtil.GetTimeDataFormat(Math.trunc(t)))))
    }
}
//# sourceMappingURL=MotorcycleMusicPlayerView.js.map