"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorAtmosphereView = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    GameSettingsDeviceRender_1 = require("../../../../../GameSettings/GameSettingsDeviceRender"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    AutoAttachItem_1 = require("../../../../AutoAttach/AutoAttachItem"),
    NoCircleAttachView_1 = require("../../../../AutoAttach/NoCircleAttachView"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    SpringManorDefine_1 = require("../SpringManorDefine"),
    ARROW_DISABLE_ALPHA = .3;
class SpringManorAtmosphereView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.Wnu = void 0, this.W5f = void 0, this.Q5f = void 0, this
            .bOe = void 0, this.q8g = void 0, this.r71 = -1, this.w$g = !1, this.Qnu = (t, e) => {
                if (this.r71 !== t) {
                    var i = this.Wnu?.GetItemByShowIndex(this.r71 - 1);
                    if (i) {
                        const e = i;
                        e.PlaySequence("SleToNor")
                    }
                    e.PlaySequence("NorToSle"), this.r71 = t, this.Og()
                }
            }, this.aVt = () => this.w$g, this.POg = () => {
                UiManager_1.UiManager.ResetToBattleView()
            }, this.c71 = (t, e, i) => {
                var s = new LevelItem;
                return s.CreateThenShowByActor(t), s.ClickCallback = this.Jj1, s.SelectCallback = this.Qnu, s
                    .GetIsSelectLevel = this.J6g, s
            }, this.Jj1 = t => {
                this.Wnu?.GetCurrentSelectIndex() !== t - 1 && this.Wnu.AttachToIndex(t - 1)
            }, this.J6g = t => this.r71 === t, this.hoc = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController
                    .RequestAtmosphereRewardReceive(() => {
                        this.Og(), this.WLl()
                    })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIScrollViewWithScrollbarComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIText],
            [17, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, t.push(this.Qyi.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner())), this.q8g = new ButtonItem_1.ButtonItem, this.q8g.SetFunction(this.hoc), t.push(
            this.q8g.OnlyCreateByActorAsync(this.GetItem(8)
                .GetOwner())), await Promise.all(t)
    }
    OnStart() {
        this.zDn(), this.K5f(), this.X5f(), this.Y5f(), this.Fmm(), this.q8g?.SetRedDotVisible(!0)
    }
    OnBeforeShow() {
        this.WLl(), this.z5f()
    }
    OnBeforeHide() {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelPerformanceLimit(this.Info.Name)
    }
    Og() {
        this.J5f(), this.Z5f(), this.r7d()
    }
    z5f() {
        var t, e = ModelManager_1.ModelManager.SpringManorModel,
            i = e.ActivityData.GetAtmosphereLevel(),
            i = e.IsMaxLevel(i),
            s = this.GetText(16);
        i ? s?.ShowTextNew(SpringManorDefine_1.TEXT_ID_ATMOSPHERER_MAX) : (i = e.ActivityData.GetAtmosphere(),
            t = e.GetNextLevel(), e = e.GetLevelNeedExp(t), s?.SetText(i + "/" + e))
    }
    zDn() {
        this.Qyi?.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.Qyi?.SetHelpCallBack(() => {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(SpringManorDefine_1
                .ATMOSPHERE_HELP_ID)
        })
    }
    Fmm() {
        this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6), () => {
            var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return t.ShowReceivedCallBack = this.aVt, t
        })
    }
    r7d() {
        var t, e = ModelManager_1.ModelManager.SpringManorModel,
            i = e.GetLevelConfig(this.r71);
        i && 0 !== i.DropId ? (t = e.ActivityData.IsLevelRewardClaimed(i.Id), this.w$g = t, i = ConfigManager_1
            .ConfigManager.RewardConfig.GetDropPackagePreviewItemList(i.DropId), this.bOe?.RefreshByData(i),
            t ? this.e8f(3) : e.GetAtmosphereLevel() >= this.r71 ? this.e8f(2) : this.e8f(1)) : this.e8f(0)
    }
    e8f(t) {
        var e = 0 === t;
        this.GetItem(11)
            ?.SetUIActive(!e), this.GetItem(12)
            ?.SetUIActive(e), this.q8g?.SetUiActive(2 === t), this.GetItem(9)
            ?.SetUIActive(1 === t), this.GetItem(10)
            ?.SetUIActive(3 === t)
    }
    X5f() {
        this.W5f = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), () => {
            var t = new GetWayItem;
            return t.OnTrackPositionCallback = this.POg, t
        })
    }
    Y5f() {
        this.Q5f = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(4), () => {
            var t = new UnlockItem;
            return t.OnTrackPositionCallback = this.POg, t
        })
    }
    Z5f() {
        var t = ModelManager_1.ModelManager.SpringManorModel.GetLevelConfig(this.r71);
        t && this.W5f?.RefreshByData(t.UpgradeWay)
    }
    J5f() {
        var t = ModelManager_1.ModelManager.SpringManorModel.GetLevelConfig(this.r71);
        t && (this.GetItem(17)
            ?.SetUIActive(0 === t.UnlockFunction.length), this.Q5f?.RefreshByData(t.UnlockFunction))
    }
    K5f() {
        this.Wnu = new NoCircleAttachView_1.NoCircleAttachView(this.GetItem(13)
            .GetOwner());
        var t = this.GetItem(14);
        t.SetUIActive(!1), this.Wnu.CreateItems(t.GetOwner(), 0, this.c71)
    }
    WLl() {
        var t = ModelManager_1.ModelManager.SpringManorModel.GetTotalLevelData();
        if (-1 === this.r71) {
            var e = ModelManager_1.ModelManager.SpringManorModel.GetAtmosphereLevel();
            this.Wnu.ReloadView(t.length, t, e - 1), this.Wnu.AttachToIndex(e - 1, !0)
        } else
            for (const i of this.Wnu.GetItems()) i.SetData(t), i.RefreshPerformance()
    }
}
exports.SpringManorAtmosphereView = SpringManorAtmosphereView;
class LevelItem extends AutoAttachItem_1.AutoAttachItem {
    constructor() {
        super(...arguments), this.Pe = void 0, this.ClickCallback = void 0, this.SelectCallback = void 0, this
            .GetIsSelectLevel = void 0, this.Rjt = !0, this.Hea = void 0, this.Fr = () => {
                this.ClickCallback && this.Pe && this.ClickCallback(this.Pe.Level)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UISprite],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.Fr]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnRefreshItem(t) {
        t && (this.Pe = t, this.RefreshPerformance())
    }
    RefreshPerformance() {
        var t = this.Pe,
            e = ModelManager_1.ModelManager.SpringManorModel.GetAtmosphereLevel(),
            e = t.Level > e,
            e = (this.t8f(e), this.i8f()
                ?.SetText(t.Level.toString()), this.GetItem(11)
                ?.SetUIActive(!1), t.Level >= ModelManager_1.ModelManager.SpringManorModel.GetMaxLevel()),
            i = (this.GetItem(12)
                ?.SetUIActive(!e), this.GetSprite(10)),
            i = (i?.SetUIActive(!e), e || (e = ModelManager_1.ModelManager.SpringManorModel.ActivityData
                    .GetAtmosphere(), e = MathUtils_1.MathUtils.Clamp((e - t.ExpLevel) / t.ExpNext, 0, 1), i
                    .SetFillAmount(e)), ModelManager_1.ModelManager.SpringManorModel?.ActivityData
                .IsLevelCanReceive(t.Level)),
            e = (this.GetItem(6)
                ?.SetUIActive(i ?? !1), this.GetIsSelectLevel?.(t.Level) ?? !1);
        this.Hea?.PlayOrReplaySequenceByName(e ? "NorToSle" : "SleToNor"), this.Hea?.StopCurrentSequence(!1, !0)
    }
    PlaySequence(t) {
        this.Hea?.StopPlayingSequence(), this.Hea?.PlayOrReplaySequenceByName(t)
    }
    OnSelect() {
        this.SelectCallback && this.Pe && this.SelectCallback(this.Pe.Level, this)
    }
    OnUnSelect() {}
    OnMoveItem() {}
    t8f(t) {
        this.Rjt = t, this.GetItem(2)
            .SetUIActive(!t), this.GetItem(4)
            .SetUIActive(t), this.GetText(7)
            .SetUIActive(!t), this.GetText(8)
            .SetUIActive(t), this.GetItem(3)
            .SetUIActive(!t), this.GetItem(5)
            .SetUIActive(t)
    }
    i8f() {
        return this.Rjt ? this.GetText(8) : this.GetText(7)
    }
}
class GetWayItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.AOg = 0, this.ac = 0, this.OnTrackPositionCallback = void 0, this.Fr = () => {
            0 !== this.ac || this.AOg <= 0 || ActivityControllerHolder_1.ActivityControllerHolder
                .SpringManorController?.ExecuteSkipEntry(this.AOg, this.OnTrackPositionCallback)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Fr]
        ]
    }
    Refresh(t, e, i) {
        this.AOg = t;
        var s = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSkipEntryConfigById(t);
        s && (this.GetText(2)
            ?.ShowTextNew(s.Name), ModelManager_1.ModelManager.SpringManorModel?.ActivityData
            .IsSkipEntryUnLock(t) ? ModelManager_1.ModelManager.SpringManorModel.ActivityData
            .IsSkipEntryFinish(t) ? this._Oe(3) : (t = 0 < s.JumpId, s = 0 < s.TrackPosition.length, this
                ._Oe(t || s ? 0 : 1)) : this._Oe(2))
    }
    _Oe(t) {
        this.ac = t, this.GetButton(0)
            ?.SetSelfInteractive(2 !== t && 1 !== t), this.GetItem(3)
            ?.SetUIActive(0 === t), this.GetItem(4)
            ?.SetUIActive(2 === t), this.GetItem(5)
            ?.SetUIActive(3 === t)
    }
}
class UnlockItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.AOg = 0, this.OnTrackPositionCallback = void 0, this.Fr = () => {
            this.AOg <= 0 || ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController
                ?.ExecuteSkipEntry(this.AOg, this.OnTrackPositionCallback)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Fr]
        ]
    }
    Refresh(t, e, i) {
        this.AOg = t;
        var s = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSkipEntryConfigById(t);
        s && (this.GetText(2)
            ?.ShowTextNew(s.Name), t = ModelManager_1.ModelManager.SpringManorModel?.ActivityData
            .IsSkipEntryUnLock(t), this.GetItem(1)
            ?.SetUIActive(!t), t ? (t = 0 < s.JumpId, s = 0 < s.TrackPosition.length, t = t || s, this
                .GetButton(0)
                ?.SetSelfInteractive(t), this.GetItem(3)
                ?.SetAlpha(t ? 1 : ARROW_DISABLE_ALPHA)) : this.GetButton(0)
            ?.SetSelfInteractive(!1))
    }
}
//# sourceMappingURL=SpringManorAtmosphereView.js.map
