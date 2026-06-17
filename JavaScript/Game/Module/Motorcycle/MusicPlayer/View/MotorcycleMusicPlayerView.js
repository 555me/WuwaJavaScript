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
        super(...arguments), this.xqe = void 0, this.oUm = new Map, this.nUm = void 0, this.sUm = -1, this.aUm =
            void 0, this.ODm = void 0, this.hUm = void 0, this.lUm = void 0, this._Um = void 0, this.TDe =
            void 0, this.mCg = void 0, this.uUm = 0, this.ZJm = void 0, this.eZm = void 0, this.cUm = Rotator_1
            .Rotator.Create(0, 0, 0), this.tZm = !1, this.UCf = Vector2D_1.Vector2D.Create(0, 0), this.xCf = [],
            this.dGf = [], this.Rzf = void 0, this.BCf = () => {
                var i = this.nUm.GetItems();
                this.xCf.length = i.length;
                for (let t = 0; t < i.length; t++) this.xCf[t] ? (this.xCf[t].Distance = Math.abs(i[t]
                    .GetCurrentMovePercentage() - .5), this.xCf[t].UiItem = i[t].GetRootItem()) : this.xCf[
                    t] = {
                    UiItem: i[t].GetRootItem(),
                    Distance: Math.abs(i[t].GetCurrentMovePercentage() - .5)
                };
                this.xCf.sort((t, i) => t.Distance - i.Distance);
                let e = !1;
                for (let t = 1; t < this.xCf.length; t += 2) {
                    var s = this.xCf[t - 1].UiItem.GetHierarchyIndex();
                    if (this.xCf[t].UiItem.GetHierarchyIndex() > s || this.xCf[t + 1]?.UiItem
                        .GetHierarchyIndex() > s) {
                        e = !0;
                        break
                    }
                }
                if (e)
                    for (const t of this.xCf) t.UiItem.SetHierarchyIndex(-1)
            }, this.mUm = () => {
                ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause() || (this.uUm -=
                    CD_ROTATE_SPEED, this.uUm < -360 && (this.uUm += 360), this.cUm.Yaw = this.uUm, this
                    .GetSprite(22)
                    .SetUIRelativeRotation(this.cUm.ToUeRotator()))
            }, this.fCg = () => {
                this.gUm()
            }, this.CUm = () => {
                var t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum();
                const i = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId(); - 1 !==
                    t && -1 !== i && this.sUm === t ? (this.LUm(), this.PUm(this.sUm, !1, !1, () => {
                        var t;
                        this.xqe && -1 !== (t = this.dGf.findIndex(t => t.Id === i)) && !this
                            .IsItemInViewport(t) && this.xqe.ScrollToGridIndex(t, !1)
                    }), this.nUm.RefreshItems()) : this.pUm(), this.vUm()
            }, this.yUm = t => {
                t = new MotorcycleAlbumItemGrid(t);
                return t.OnSelectAlbumItem = this.dUm, t.OnClickAlbumItem = this.SUm, t.OnClickBtnPlay = this
                    .MUm, t
            }, this.EUm = () => {
                var t = new MotorcycleMusicItemGrid;
                return t.OnClickCallback = this.IUm, t.OnClickLikeCallback = this.TUm, t
            }, this.IUm = t => {
                this.bUm(t)
            }, this.RUm = () => {
                TimerSystem_1.TimerSystem.Has(this._Um) && (TimerSystem_1.TimerSystem.Remove(this._Um), this
                    ._Um = void 0), this._Um = TimerSystem_1.TimerSystem.Delay(() => {
                    this.wUm(0)
                }, DESC_RESET_WAIT_TIME)
            }, this.wUm = t => {
                this.GetText(10)
                    .SetAnchorOffsetX(t)
            }, this.TUm = t => {
                var i; - 1 !== t && (ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicNew(t) &&
                    ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.ClearMusicNew(t), i =
                    ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController
                    .RequestToggleMusicFavorite(t), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
                    .IsMusicFavorite(t) && ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("MotorMusicTips05"), this.sUm !== ConfigManager_1.ConfigManager
                    .MotorMusicPlayerConfig.GetFavoriteAlbumId() ? (ModelManager_1.ModelManager
                        .MotorcycleMusicPlayerModel.GetCurPlayAlbum() === ConfigManager_1.ConfigManager
                        .MotorMusicPlayerConfig.GetFavoriteAlbumId() && ModelManager_1.ModelManager
                        .MotorcycleMusicPlayerModel.SetPlayList(Array.from(ModelManager_1.ModelManager
                            .MotorcycleMusicPlayerModel.GetFavoriteMusicList())), this.pUm()) : (this.LUm(),
                        i && !this.ODm.includes(t) ? (this.ODm.unshift(t), this.PUm(ConfigManager_1
                            .ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId(), !1, !0)) : this.PUm(
                            ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId(), !1, !
                            1)))
            }, this.MUm = (t, i) => {
                this.sUm !== i && (this.nUm?.AttachToIndex(this.aUm.findIndex(t => t.Id === i)), this.sUm = i);
                var e = this.AUm(i)
                    ?.[0];
                e && this.bUm(e), this.nUm.RefreshItems()
            }, this.SUm = t => {
                this.nUm?.AttachToIndex(t.GetCurrentShowItemIndex())
            }, this.dUm = i => {
                if (void 0 !== this.Rzf) {
                    if (i !== this.Rzf) return;
                    this.Rzf = void 0
                }
                if (this.sUm !== i) {
                    var t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList();
                    this.sUm === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() && (
                            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum() ===
                            ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() &&
                            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetPlayList(Array.from(t)),
                            this.iZm(!1)), this.sUm = i, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                            "MotorMusicAlbum", this.aUm.findIndex(t => t.Id === i) + 1, this.aUm.length), this
                        .PUm(i, !0, !1, () => {
                            var t = this.dGf.findIndex(t => t.Id === ModelManager_1.ModelManager
                                    .MotorcycleMusicPlayerModel.GetCurPlayMusicId()),
                                t = -1 !== t ? t : 0;
                            0 !== this.xqe.GetDisplayGridNum() && (this.IsItemInViewport(t) ? this.xqe
                                    .ResetGridController() : this.xqe.ScrollToGridIndex(t, !0), t = this.xqe
                                    .GetGrid(t)) && Info_1.Info.IsInGamepad() && ControllerHolder_1
                                .ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t)
                        }), this.GetButton(5)
                        .RootUIComp.SetUIActive(this.sUm === ConfigManager_1.ConfigManager
                            .MotorMusicPlayerConfig.GetFavoriteAlbumId() && 2 <= (this.ODm?.length ?? 0)), this
                        .GetButton(26)
                        ?.RootUIComp.SetUIActive(this.nUm.GetCurrentSelectIndex() < this.aUm.length - 1), this
                        .GetButton(27)
                        ?.RootUIComp.SetUIActive(0 < this.nUm.GetCurrentSelectIndex()), this.GetButton(19)
                        .RootUIComp.SetUIActive(this.sUm !== ConfigManager_1.ConfigManager
                            .MotorMusicPlayerConfig.GetFavoriteAlbumId());
                    for (const e of this.aUm) e.IsSelected = e.Id === this.sUm;
                    this.nUm?.RefreshItems()
                }
            }, this.DUm = () => {
                var t;
                2 <= ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList()
                    .length && (t = {
                        MusicList: this.ODm,
                        OnCallback: this.rZm
                    }, UiManager_1.UiManager.OpenView("MotorcycleMusicSortView", t))
            }, this.rZm = t => {
                this.ODm = t, this.PUm(this.sUm, !1, !0), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
                    .GetCurPlayAlbum() === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig
                    .GetFavoriteAlbumId() && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetPlayList(
                        Array.from(this.ODm))
            }, this.UUm = () => {
                this.TUm(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId())
            }, this.i71 = () => {
                ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.QuickPlayMusic(!1), this
                    .oZm()
            }, this.xUm = () => {
                ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause() ? ControllerHolder_1
                    .ControllerHolder.MotorcycleMusicPlayerController.ResumeMusic() : ControllerHolder_1
                    .ControllerHolder.MotorcycleMusicPlayerController.PauseMusic(), this.oZm(), this.pUm()
            }, this.XRo = () => {
                ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController.QuickPlayMusic(), this.oZm()
            }, this.kCf = () => {
                ControllerHolder_1.ControllerHolder.UiNavigationNewController
                    .ResetNavigationFocusForViewWithDirtyCheck(), this.nUm?.AttachToNextItem(1)
            }, this.qCf = () => {
                ControllerHolder_1.ControllerHolder.UiNavigationNewController
                    .ResetNavigationFocusForViewWithDirtyCheck(), this.nUm?.AttachToNextItem(-1)
            }, this.BUm = () => {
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
                ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.SetCurPlayMode(t), ControllerHolder_1
                    .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(MotorcycleMusicPlayerDefine_1
                        .motorPlayModeName[t]), this.kUm()
            }, this.qUm = () => {
                this.nUm?.AttachToIndex(this.aUm.findIndex(t => t.Id === ConfigManager_1.ConfigManager
                    .MotorMusicPlayerConfig.GetFavoriteAlbumId()))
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
            [5, this.DUm],
            [14, this.UUm],
            [15, this.i71],
            [16, this.xUm],
            [17, this.XRo],
            [18, this.BUm],
            [19, this.qUm],
            [26, this.kCf],
            [27, this.qCf]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMotorSwitchMusic, this.CUm)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMotorSwitchMusic, this.CUm)
    }
    async LoadCurveResource() {
        const i = new CustomPromise_1.CustomPromise,
            e = (ResourceSystem_1.ResourceSystem.LoadAsync(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig
                .GetRotateCurvePath(), UE.CurveFloat, t => {
                    MotorcycleAlbumItemGrid.RotateCurve = t, i.SetResult(t)
                }), new CustomPromise_1.CustomPromise),
            s = (ResourceSystem_1.ResourceSystem.LoadAsync(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig
                .GetScaleCurvePath(), UE.CurveFloat, t => {
                    MotorcycleAlbumItemGrid.ScaleCurve = t, e.SetResult(t)
                }), new CustomPromise_1.CustomPromise);
        ResourceSystem_1.ResourceSystem.LoadAsync(ConfigManager_1.ConfigManager.MotorMusicPlayerConfig
            .GetAlphaCurvePath(), UE.CurveFloat, t => {
                MotorcycleAlbumItemGrid.AlphaCurve = t, s.SetResult(t)
            }), await Promise.all([i.Promise, e.Promise, s.Promise])
    }
    async OnBeforeStartAsync() {
        this.hUm = (0, puerts_1.toManualReleaseDelegate)(this.wUm), await this.LoadCurveResource(), this.ZJm =
            this.GetItem(24)
            ?.GetOwner()
            ?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), this.eZm = this.GetItem(25)
            ?.GetOwner()
            ?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), new PopupCaptionItem_1
            .PopupCaptionItem(this.GetItem(0))
            .SetCloseCallBack(this.CloseMe.bind(this)), this.Jfo(), this.Lzf(), this.wzf();
        let i = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum(),
            t = (-1 === i && (ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController
                    .PlayDefaultMusic(), i = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
                    .GetCurPlayAlbum()), this.sZm(i), this.nUm.ReloadView(this.aUm.length, this.aUm), this.aUm
                .findIndex(t => t.Id === i)); - 1 === t && (t = 0, i = this.aUm[0]?.Id ?? -1), this.Rzf = i,
            this.nUm.AttachToIndex(Math.max(t - START_SCROLL_COUNT, 0), !0), this.nUm.AttachToIndex(t, !1), this
            .TDe = TimerSystem_1.TimerSystem.Forever(this.mUm, TimerSystem_1.MIN_TIME), this.mCg = TimerSystem_1
            .TimerSystem.Forever(this.fCg, CommonDefine_1.MILLIONSECOND_PER_SECOND), this.kUm(), this.LUm(),
            this.gUm(), this.vUm(), this.oZm();
        var e = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                .MUSICVOLUMEFUNCTION),
            s = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                .MASTERVOLUMEFUNCTION);
        0 !== e && 0 !== s || ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
            "MotorMusicTips01")
    }
    Jfo() {
        this.nUm = new NoCircleAttachView_1.NoCircleAttachView(this.GetItem(2)
                .GetOwner(), !0), this.GetItem(3)
            ?.SetUIActive(!1), this.nUm.CreateItems(this.GetItem(3)
                .GetOwner(), -(this.GetItem(3)
                    .GetWidth() - ITEM_SPACING), this.yUm, 0), this.nUm.SetShowItemNum(FORCE_SHOW_ALBUM_COUNT),
            this.nUm.SetMoveItemsCallback(this.BCf), this.nUm.SetMoveMultiFactor(ConfigManager_1.ConfigManager
                .MotorMusicPlayerConfig.GetAlbumVelocity());
        var t = this.GetLoopScrollViewComponent(20),
            i = this.GetItem(7)
            ?.GetOwner();
        t && i && (this.xqe = new LoopScrollView_1.LoopScrollView(t, i, this.EUm))
    }
    wzf() {
        const t = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicList() ?? [];
        for (const i of t) i.Album.forEach(t => {
            this.oUm.has(t) || this.oUm.set(t, []), this.oUm.get(t)
                .push(i.Id)
        });
        this.ODm = Array.from(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList());
        for (const t of this.oUm.values()) {
            const s = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel;
            t.sort((t, i) => {
                var e = s.IsMusicUnlock(t);
                return e !== s.IsMusicUnlock(i) ? e ? -1 : 1 : t - i
            })
        }
    }
    Lzf() {
        var t = new LongPressButtonItem_1.LongPressButtonItem(this.GetButton(26), 1, this.kCf),
            i = new LongPressButtonItem_1.LongPressButtonItem(this.GetButton(27), 1, this.qCf);
        t.ShouldPlayLongPressSound = !0, i.ShouldPlayLongPressSound = !0
    }
    OnBeforeShow() {
        var t = this.RootItem.GetRootCanvas()
            .GetViewportSize(),
            i = MathUtils_1.MathUtils.RangeClamp(this.GetItem(2)
                .GetPositionInScreen(!0)
                .X, 0, t.X, -1, 1),
            t = MathUtils_1.MathUtils.RangeClamp(this.GetItem(2)
                .GetPositionInScreen(!0)
                .Y, 0, t.Y, 1, -1);
        this.UCf.X = -i, this.UCf.Y = -t, UiLayer_1.UiLayer.UiRootItem.GetRootCanvas()
            .ProjectCenterOffset = this.UCf.ToUeVector2D()
    }
    OnAfterHide() {
        UiLayer_1.UiLayer.UiRootItem.GetRootCanvas()
            .ProjectCenterOffset = Vector2D_1.Vector2D.ZeroVector
    }
    sZm(i) {
        var t = (ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicAlbumList() ?? [])
            .map(t => ({
                Id: t.Id,
                Config: t,
                UnlockMusicNum: ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
                    .GetUnlockMusicByAlbum(t.Id)
                    .length,
                AllMusicNum: this.oUm.get(t.Id)
                    ?.length ?? 0,
                IsSelected: t.Id === i
            }));
        t.sort((t, i) => t.Config.SortIndex - i.Config.SortIndex), this.aUm = t
    }
    OnBeforeDestroy() {
        this.hUm && ((0, puerts_1.releaseManualReleaseDelegate)(this.wUm), this.hUm = void 0), TimerSystem_1
            .TimerSystem.Has(this._Um) && (TimerSystem_1.TimerSystem.Remove(this._Um), this._Um = void 0), this
            .TDe && (TimerSystem_1.TimerSystem.Remove(this.TDe), this.TDe = void 0), this.mCg && (TimerSystem_1
                .TimerSystem.Remove(this.mCg), this.mCg = void 0), this.OUm(), this.sUm === ConfigManager_1
            .ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() && (this.iZm(!0), ModelManager_1
                .ModelManager.MotorcycleMusicPlayerModel.GetCurPlayAlbum() === ConfigManager_1.ConfigManager
                .MotorMusicPlayerConfig.GetFavoriteAlbumId()) && ModelManager_1.ModelManager
            .MotorcycleMusicPlayerModel.SetPlayList(Array.from(ModelManager_1.ModelManager
                .MotorcycleMusicPlayerModel.GetFavoriteMusicList())), ControllerHolder_1.ControllerHolder
            .MotorcycleMusicPlayerController.SendFavoriteUpdateRequest(), UiLayer_1.UiLayer.UiRootItem
            .GetRootCanvas()
            .ProjectCenterOffset = Vector2D_1.Vector2D.ZeroVector, ModelManager_1.ModelManager
            .MotorcycleMusicPlayerModel.ClearAlbum2MusicCache(), MotorcycleAlbumItemGrid.RotateCurve = void 0,
            MotorcycleAlbumItemGrid.ScaleCurve = void 0, MotorcycleAlbumItemGrid.AlphaCurve = void 0
    }
    iZm(t = 0) {
        var i;
        this.ODm && (i = this.ODm.filter(t => ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
                .IsMusicFavorite(t)), ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
            .SetFavoriteMusicList(i))
    }
    vUm() {
        this.wUm(0), TimerSystem_1.TimerSystem.Has(this._Um) && TimerSystem_1.TimerSystem.Remove(this._Um), this
            .OUm(), this._Um = TimerSystem_1.TimerSystem.Delay(() => {
                var t = this.GetItem(9)
                    .Width,
                    i = this.GetText(10)
                    .Width;
                t < i && (this.OUm(), this.lUm = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World,
                        this.hUm, 0, t - i, (i - t) / DESC_SCROLL_SPEED, 0, 0), this.lUm
                    .OnCompleteCallBack.Bind(this.RUm))
            }, DESC_START_WAIT_TIME)
    }
    OUm() {
        this.lUm && (this.lUm.Kill(), this.lUm = void 0)
    }
    bUm(t) {
        this.sUm === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() ? ModelManager_1
            .ModelManager.MotorcycleMusicPlayerModel.SetPlayList(this.ODm ?? []) : ModelManager_1.ModelManager
            .MotorcycleMusicPlayerModel.GetCurPlayAlbum() !== this.sUm && this.sUm !== ConfigManager_1
            .ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() && ModelManager_1.ModelManager
            .MotorcycleMusicPlayerModel.SetPlayList(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
                .GetUnlockMusicByAlbum(this.sUm)
                .map(t => t.Id)), ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController
            .PlayAlbumMusic(this.sUm, t), this.oZm()
    }
    LUm() {
        var t, i = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId(); - 1 !== i && (t =
            ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicById(i)) && (this.GetText(8)
            .ShowTextNew(t.Title), t = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(t.Desc)
            .replace(/[\n]+/g, " "), this.GetText(10)
            .SetText(t), t = !ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause(), this
            .GetExtendToggle(16)
            .SetToggleStateForce(t ? 1 : 0), t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
            ?.IsMusicFavorite(i), this.GetExtendToggle(14)
            .SetToggleStateForce(t ? 1 : 0), this.gUm())
    }
    gUm() {
        var t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel,
            i = ControllerHolder_1.ControllerHolder.MotorcycleMusicPlayerController
            .GetCurrentPlayTimeFromAudio();
        let e = i / t.CurrentPlayMusicTotalTime;
        0 === t.CurrentPlayMusicTotalTime && (e = 0), this.GetSprite(12)
            .SetFillAmount(e), this.GetText(11)
            .SetText(TimeUtil_1.TimeUtil.GetTimeDataFormat(i)), this.GetText(13)
            .SetText("/" + TimeUtil_1.TimeUtil.GetTimeDataFormat(t.CurrentPlayMusicTotalTime))
    }
    AUm(t) {
        return t !== ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() ? this.oUm.get(
            t) : this.ODm
    }
    PUm(t, i = !1, e = !1, s) {
        let r = this.oUm.get(t);
        t === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetFavoriteAlbumId() && (i ? (r = Array.from(
                ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList()), this
            .ODm = r) : r = this.ODm);
        t = (r = void 0 === r ? [] : r)
            .map(t => {
                return {
                    Id: t,
                    IsFavorite: ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicFavorite(t)
                }
            });
        this.dGf = t, this.xqe.RefreshByData(t, !1, s, e), this.GetItem(23)
            ?.SetUIActive(0 === t.length)
    }
    pUm() {
        this.LUm(), this.PUm(this.sUm), this.nUm.RefreshItems()
    }
    kUm() {
        this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
            MotorcycleMusicPlayerDefine_1.motorMusicPlayModeIcon[ModelManager_1.ModelManager
                .MotorcycleMusicPlayerModel.GetPlayMode()]), this.GetSprite(21), !1)
    }
    oZm() {
        var t = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause();
        t !== this.tZm && ((this.tZm = t) ? (this.ZJm?.Stop(), this.eZm?.Play()) : (this.ZJm?.Play(), this.eZm
            ?.Stop()))
    }
    IsItemInViewport(t, i = 0) {
        var e, s, r;
        return !!this.xqe && !!this.xqe.IsGridDisplaying(t) && !(!(t = this.xqe.GetGrid(t)) || (e = (r = this
                .GetLoopScrollViewComponent(20))
            .ContentUIItem, r = r.GetViewport()
            ?.GetUIItem(), !e) || !r || (s = t.GetAnchorOffsetY(), t = t.GetHeight(), r = r.GetHeight(),
            -s < e.GetAnchorOffsetY()) || -s + t > e.GetAnchorOffsetY() + r)
    }
}
exports.MotorcycleMusicPlayerView = MotorcycleMusicPlayerView;
class MotorcycleAlbumItemGrid extends AutoAttachItem_1.AutoAttachItem {
    constructor() {
        super(...arguments), this.OnSelectAlbumItem = void 0, this.OnClickAlbumItem = void 0, this
            .OnClickBtnPlay = void 0, this.GUm = void 0, this.TmpVector = Vector_1.Vector.Create(0, 0, 0), this
            .TmpRotate = Rotator_1.Rotator.Create(0, 0, 0)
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
            [0, this.FUm.bind(this)],
            [4, this.NUm.bind(this)]
        ]
    }
    GetAlbumData() {
        return this.GUm
    }
    FUm(t) {
        this.GUm && this.OnClickAlbumItem?.(this, this.GUm.Id)
    }
    NUm() {
        this.GUm && this.OnClickBtnPlay?.(this, this.GUm.Id)
    }
    VUm() {
        return this.GUm ? this.GUm.Id === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig
            .GetFavoriteAlbumId() ? ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
            .GetFavoriteMusicList()
            .length : this.GUm.UnlockMusicNum : 0
    }
    _Oe() {
        var t, i, e;
        this.GUm && (i = (t = 0 < this.VUm()) && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
            .GetCurPlayAlbum() === this.GUm.Id, e = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
            .GetIsPause(), this.GetItem(5)
            .SetUIActive(i && !e), this.GetButton(4)
            .RootUIComp.SetUIActive(t && !i && this.SelectState), this.GetItem(11)
            ?.SetUIActive(i && e))
    }
    OnRefreshItem(t) {
        var i, e;
        t && (i = (this.GUm = t)
            .Config, this.GetText(2)
            ?.ShowTextNew(i.Title), t.Id === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig
            .GetFavoriteAlbumId() ? this.GetText(3)
            ?.SetText(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetFavoriteMusicList()
                .length.toString()) : this.GetText(3)
            ?.SetText(t.UnlockMusicNum + "/" + t.AllMusicNum), e = ModelManager_1.ModelManager
            .MotorcycleMusicPlayerModel.CheckAlbumHasNewMusic(t.Id), this.GetItem(10)
            ?.SetUIActive(e), this.SetTextureByPath(i.Cover, this.GetTexture(8)), this.GetItem(1)
            ?.SetUIActive(t.Id === ConfigManager_1.ConfigManager.MotorMusicPlayerConfig
            .GetFavoriteAlbumId()), this.GetExtendToggle(0)
            .SetToggleStateForce(t.IsSelected ? 1 : 0), this._Oe())
    }
    OnSelect() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(1), this.GUm && this.OnSelectAlbumItem?.(this.GUm.Id)
    }
    OnUnSelect() {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0)
    }
    OnMoveItem() {
        var t = this.GetCurrentMovePercentage();
        let i = MathUtils_1.MathUtils.RangeClamp(Math.abs(this.RootItem.GetAnchorOffsetX()), ITEM_SPACING, 2 *
            ITEM_SPACING, 0, MAX_OFFSET);
        .5 < t && (i = -i);
        this.GetItem(9)
            ?.SetAnchorOffsetX(i);
        var t = this.RootItem.GetAnchorOffsetX() + i,
            e = (this.TmpRotate.Pitch = MotorcycleAlbumItemGrid.RotateCurve.GetFloatValue(t),
                MotorcycleAlbumItemGrid.AlphaCurve.GetFloatValue(t));
        this.RootItem?.SetAlpha(e), e = MotorcycleAlbumItemGrid.ScaleCurve.GetFloatValue(t), this.GetItem(9)
            .SetUIRelativeRotation(this.TmpRotate.ToUeRotator()), this.TmpVector.Set(e, e, e), this.GetItem(9)
            .SetUIItemScale(this.TmpVector.ToUeVectorOld()), t > SHADOW_START ? (this.GetItem(6)
                ?.SetUIActive(!0), this.GetItem(6)
                ?.SetAlpha(MathUtils_1.MathUtils.RangeClamp(t, SHADOW_START, SHADOW_END, 0, 1))) : this.GetItem(
                6)
            ?.SetUIActive(!1), t < -SHADOW_START ? (this.GetItem(7)
                ?.SetUIActive(!0), this.GetItem(7)
                ?.SetAlpha(MathUtils_1.MathUtils.RangeClamp(t, -SHADOW_START, -SHADOW_END, 0, 1))) : this
            .GetItem(7)
            ?.SetUIActive(!1)
    }
}
MotorcycleAlbumItemGrid.RotateCurve = void 0, MotorcycleAlbumItemGrid.ScaleCurve = void 0, MotorcycleAlbumItemGrid
    .AlphaCurve = void 0;
class MotorcycleMusicItemGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickCallback = void 0, this.OnClickLikeCallback = void 0, this.xe = -1,
            this.rWm = () => {
                -1 !== this.xe && UiManager_1.UiManager.OpenView("MotorcycleMusicDetailView", this.xe)
            }, this.jUm = () => {
                -1 !== this.xe && ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicUnlock(this
                    .xe) && this.OnClickCallback?.(this.xe)
            }, this.HUm = () => {
                -1 !== this.xe && (ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicUnlock(this
                    .xe) ? this.OnClickLikeCallback?.(this.xe) : (this.IHe(), UiManager_1.UiManager
                        .OpenView("MotorcycleMusicDetailView", this.xe)))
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
            [0, this.jUm],
            [3, this.HUm]
        ]
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(1)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0)
    }
    OnStart() {
        this.GetExtendToggle(0)
            .OnUndeterminedClicked.Add(this.rWm)
    }
    IHe() {
        this.GetExtendToggle(3)
            ?.SetToggleStateForce(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicFavorite(this
                .xe) ? 1 : 0, !1, !0)
    }
    Refresh(t, i, e) {
        this.xe = t.Id;
        var s, r, t = t.Id,
            h = ConfigManager_1.ConfigManager.PhonographConfig?.GetMusicById(t);
        h && (this.xe = t, t = (s = ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicUnlock(t)) &&
            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetCurPlayMusicId() === t, r =
            ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.GetIsPause(), this.IHe(), this.GetItem(4)
            ?.SetUIActive(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel.IsMusicNew(this.xe)), this
            .GetExtendToggle(0)
            .SetToggleStateForce(ModelManager_1.ModelManager.MotorcycleMusicPlayerModel
            .GetCurPlayMusicId() === this.xe ? 1 : 0, !1, !1, !0), s || this.GetExtendToggle(0)
            .SetToggleStateForce(2), this.GetSprite(7)
            ?.SetUIActive(!s), this.GetItem(6)
            ?.SetUIActive(t && !r), this.GetItem(5)
            ?.SetUIActive(s && !t), this.GetItem(8)
            ?.SetUIActive(t && r), this.GetText(1)
            ?.ShowTextNew(h.Title), this.GetExtendToggle(3)
            ?.RootUIComp?.SetUIActive(s), ModelManager_1.ModelManager.PhonographModel.GetMusicDuration(this
                .xe)
            .then(t => this.GetText(2)
                ?.SetText(TimeUtil_1.TimeUtil.GetTimeDataFormat(Math.trunc(t)))))
    }
}
//# sourceMappingURL=MotorcycleMusicPlayerView.js.map
