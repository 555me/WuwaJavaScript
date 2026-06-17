"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureAreaSelectView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FurnitureAreaFinishTipItem_1 = require("./FurnitureAreaFinishTipItem"),
    FurnitureAreaLockTipItem_1 = require("./FurnitureAreaLockTipItem"),
    FurnitureAreaSelectItem_1 = require("./FurnitureAreaSelectItem"),
    FurnitureAtmosphereLevelItem_1 = require("./FurnitureAtmosphereLevelItem");
class FurnitureAreaSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Peg = 0, this.fDf = 0, this.Deg = new Map, this.lqe = void 0, this.Aeg =
            void 0, this.Ueg = void 0, this.xeg = void 0, this.Beg = void 0, this.keg = new Map, this.qeg =
            new Map, this.$pt = void 0, this.Oeg = new Map([
                [5, 106],
                [6, 104],
                [7, 102],
                [8, 101],
                [9, 103],
                [10, 105],
                [12, 107]
            ]), this.DA_ = e => {
                var t, i = this.fDf;
                i !== e && (t = this.qeg.get(i), (i = this.Deg.get(i)) && (i.IsSelected = !1), t && t
                    .RefreshToggleState(), i = this.qeg.get(e), (t = this.Deg.get(e)) && (t.IsSelected = !0,
                        t.RedDotShowState) && (ControllerHolder_1.ControllerHolder.FurnitureController
                        .SetFurnitureAreaRedDotAsRead(e), t.RedDotShowState = !1), i && t && (i
                        .RefreshToggleState(), i.RefreshRedDot(), 1 === (i = t.FloorId) ? this
                        .RefreshFirstFloorRedDot() : 2 === i && this.RefreshSecondFloorRedDot()), this.Feg(
                        e), this.RefreshDetail(), this.PlayDetailSwitchAnimation())
            }, this.lPe = () => {
                this.CloseMe()
            }, this.xco = () => {
                var e;
                ModelManager_1.ModelManager.FurnitureModel.GetAreaIsUnlock(this.fDf) && (e = {
                    MapId: ModelManager_1.ModelManager.FurnitureModel.MapId,
                    ToSelectAreaId: this.fDf
                }, UiManager_1.UiManager.OpenView("FurnitureDesignView", e))
            }, this.zxl = () => {
                ControllerHolder_1.ControllerHolder.FurnitureController.OpenFurnitureShopViewAsync()
            }, this.kfg = () => {
                UiManager_1.UiManager.OpenView("FurnitureHandBookView")
            }, this.mwg = () => {
                UiManager_1.UiManager.OpenView("Spring26AtmosphereLevelView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIExtendToggle],
            [3, UE.UIExtendToggle],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UISprite],
            [14, UE.UISprite],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIText],
            [19, UE.UIText],
            [20, UE.UIText],
            [21, UE.UIButtonComponent],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIButtonComponent],
            [25, UE.UIItem],
            [26, UE.UIButtonComponent],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem]
        ], this.BtnBindInfo = [
            [21, this.xco],
            [24, this.zxl],
            [26, this.kfg]
        ]
    }
    async OnBeforeStartAsync() {
        var e, t, i = [];
        this.Ueg = new FurnitureAtmosphereLevelItem_1.FurnitureAtmosphereLevelItem, i.push(this.Ueg
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()));
        for ([e, t] of this.Oeg) {
            var r = new FurnitureAreaSelectItem_1.FurnitureAreaSelectItem;
            i.push(r.CreateThenShowByActorAsync(this.GetItem(e)
                .GetOwner())), this.qeg.set(t, r)
        }
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, i.push(this.lqe.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner())), this.xeg = new FurnitureAreaFinishTipItem_1.FurnitureAreaFinishTipItem, this
            .Beg = new FurnitureAreaLockTipItem_1.FurnitureAreaLockTipItem, i.push(this.xeg
                .CreateThenShowByActorAsync(this.GetItem(22)
                    .GetOwner())), i.push(this.Beg.CreateThenShowByActorAsync(this.GetItem(23)
                .GetOwner())), await Promise.all(i), this.Beg?.Refresh("DIY_RegionDesc_Locked_Tip", this.mwg),
            this.xeg.Refresh("DIY_DecComplete_Content"), this.$pt = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem)
    }
    OnStart() {
        let e = this.OpenParam;
        e = e || 101, this.Feg(e), ControllerHolder_1.ControllerHolder.FurnitureController
            .SetFurnitureAreaRedDotAsRead(e);
        var t = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureAreaConfig(this.fDf);
        if (t) {
            this.Neg(t.Floor), this.lqe?.SetCloseCallBack(this.lPe), this.keg.set(1, this.GetExtendToggle(2)),
                this.keg.set(2, this.GetExtendToggle(3));
            for (const [i, r] of this.keg) r.OnStateChange.Add(e => {
                1 === e && this.Veg(i)
            });
            this.RefreshFloorToggleState(), this.RefreshFloorAreaRootItemShowState()
        }
    }
    OnBeforeShow() {
        this.I$g(), this.W_g(), this.RefreshAreaItem(), this.J1l(), this.RefreshDetail(), this.RefreshButton(),
            this.RefreshFloorRedDot()
    }
    Neg(e) {
        this.Peg = e
    }
    Feg(e) {
        this.fDf = e
    }
    I$g() {
        for (const t of this.qeg.keys()) {
            var e = this.Heg(t);
            e && this.Deg.set(t, e)
        }
    }
    W_g() {
        var e = ModelManager_1.ModelManager.FurnitureModel.GetAtmosphereLevelData();
        e && (this.Aeg = e)
    }
    Heg(e) {
        var t, i, r, s, h = ModelManager_1.ModelManager.FurnitureModel,
            a = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureAreaConfig(e);
        if (a) return t = h.GetAreaIsUnlock(e), i = this.fDf === e, r = h.GetAreaPlacedSlotCount(e), s = a
            .MaxSlotCount, h = h.CheckFurnitureAreaRedDot(e), {
                AreaId: e,
                FloorId: a.Floor,
                AreaName: a.AreaName,
                LockAreaIcon: a.AreaUnFinishedBigIcon,
                UnlockAreaIcon: a.AreaFinishedBigIcon,
                IsSelected: i,
                IsUnlock: t,
                PlacedSlotCount: r,
                MaxSlotCount: s,
                RedDotShowState: h,
                OnSelected: this.DA_
            }
    }
    RefreshAreaItem() {
        for (var [e, t] of this.qeg) {
            e = this.Deg.get(e);
            e && t.Refresh(e)
        }
    }
    RefreshFloorToggleState() {
        for (var [e, t] of this.keg) t.SetToggleState(e === this.Peg ? 1 : 0)
    }
    RefreshFloorAreaRootItemShowState() {
        this.GetItem(4)
            .SetUIActive(1 === this.Peg), this.GetItem(11)
            .SetUIActive(2 === this.Peg)
    }
    RefreshDetail() {
        var e, t, i, r, s, h, a = ConfigManager_1.ConfigManager.FurnitureConfig.GetFurnitureAreaConfig(this
        .fDf);
        a && (i = (r = ModelManager_1.ModelManager.FurnitureModel)
            .GetAreaIsUnlock(this.fDf), this.GetItem(17)
            .SetUIActive(!i), this.GetItem(16)
            .SetUIActive(i), this.GetItem(23)
            .SetUIActive(!i), this.GetButton(21)
            .RootUIComp.SetUIActive(i), e = this.GetSprite(14), t = this.GetSprite(13), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(15), a.AreaName), i ? (e.SetUIActive(!0), t.SetUIActive(!1), this
                .SetSpriteByPath(a.AreaFinishedSmallIcon, e, !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(20), a.AreaDescription), i = r.GetAreaAtmosphere(this.fDf), this.GetText(18)
                .SetText(i.toString()), i = r.GetAreaPlacedSlotCount(this.fDf), s = (r = a.MaxSlotCount) <=
                i, (h = this.GetText(19))
                .SetChangeColor(s, h.changeColor), LguiUtil_1.LguiUtil.SetLocalTextNew(h,
                    "DIY_RegionAtmosphere_Content_1", i, r), this.GetItem(22)
                .SetUIActive(s)) : (e.SetUIActive(!1), t.SetUIActive(!0), this.SetSpriteByPath(a
                    .AreaUnFinishedSmallIcon, t, !1), this.GetItem(22)
                .SetUIActive(!1)))
    }
    PlayDetailSwitchAnimation() {
        this.$pt?.PlayOrReplaySequenceByName("Switch01")
    }
    J1l() {
        this.Aeg && this.Ueg?.Refresh(this.Aeg)
    }
    RefreshButton() {
        var e = ModelManager_1.ModelManager.FurnitureModel,
            t = e.GetFurnitureHandBookFunctionIsUnlocked(),
            i = e.GetFurnitureShopFunctionIsUnlocked();
        this.GetButton(24)
            .RootUIComp.SetUIActive(i), this.GetButton(26)
            .RootUIComp.SetUIActive(t), i && this.GetItem(25)
            .SetUIActive(e.CheckFurnitureShopRedDot()), t && this.GetItem(27)
            .SetUIActive(e.CheckFurnitureHandBookRedDot())
    }
    RefreshFirstFloorRedDot() {
        var e = this.GetItem(28),
            t = ModelManager_1.ModelManager.FurnitureModel;
        e.SetUIActive(t.CheckFurnitureFloorRedDot(1))
    }
    RefreshSecondFloorRedDot() {
        var e = this.GetItem(29),
            t = ModelManager_1.ModelManager.FurnitureModel;
        e.SetUIActive(t.CheckFurnitureFloorRedDot(2))
    }
    RefreshFloorRedDot() {
        this.RefreshFirstFloorRedDot(), this.RefreshSecondFloorRedDot()
    }
    Veg(e) {
        var t = this.Peg;
        t !== e && ((t = this.keg.get(t)) && t.SetToggleState(0), (t = this.keg.get(e)) && t.SetToggleState(1),
            this.Neg(e), this.RefreshFloorAreaRootItemShowState(), this.rBg())
    }
    rBg() {
        this.$pt?.PlayOrReplaySequenceByName("Switch")
    }
}
exports.FurnitureAreaSelectView = FurnitureAreaSelectView;
//# sourceMappingURL=FurnitureAreaSelectView.js.map
