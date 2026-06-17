"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaponHandBookView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    FilterSortEntrance_1 = require("../Common/FilterSort/FilterSortEntrance"),
    WeaponSkinDefine_1 = require("../Skin/Tab/Weapon/WeaponSkinDefine"),
    UiSceneManager_1 = require("../UiComponent/UiSceneManager"),
    GridProxyAbstract_1 = require("../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    DynScrollView_1 = require("../Util/ScrollView/DynScrollView"),
    GenericScrollViewNew_1 = require("../Util/ScrollView/GenericScrollViewNew"),
    WeaponTrialData_1 = require("../Weapon/Data/WeaponTrialData"),
    WeaponController_1 = require("../Weapon/WeaponController"),
    WeaponDetailTipsComponent_1 = require("../Weapon/WeaponDetailTipsComponent"),
    HandBookDefine_1 = require("./HandBookDefine"),
    WeaponHandBookDynamicItem_1 = require("./WeaponHandBookDynamicItem"),
    WeaponHandBookItem_1 = require("./WeaponHandBookItem");
class WeaponHandBookView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Ihd = void 0, this.Thd = void 0, this.bhd = void 0, this
            .V6e = void 0, this.Rhd = [], this.whd = [], this.Lhd = void 0, this.Phd = void 0, this.BO_ = 0,
            this.N2i = void 0, this.O2i = void 0, this.ocp = void 0, this.NHe = 0, this.Vjs = !1, this.NPn = (i,
                e, t) => {
                var s = new WeaponHandBookItem_1.WeaponHandBookItem;
                return s.OnClickCallBack = this.Ahd, s
            }, this.C5e = () => {
                var i = new HandBookTab;
                return i.OnClickCallBack = this.Dhd, i
            }, this.Z6e = i => {
                if (!i || i.length <= 0) this.GetUIDynScrollViewComponent(6)
                    .RootUIComp.SetUIActive(!1);
                else {
                    this.GetUIDynScrollViewComponent(6)
                        .RootUIComp.SetUIActive(!0);
                    var e = new Map;
                    if (0 === this.BO_)
                        for (const p of i) {
                            var t = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(p);
                            if (t) {
                                let i = e.get(t.WeaponType);
                                (i = i || [])
                                .push(t.ItemId), e.set(t.WeaponType, i)
                            }
                        }
                    if (1 === this.BO_)
                        for (const l of i) {
                            var s = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponSkinConfig(l);
                            if (s) {
                                let i = e.get(s.WeaponSkinType);
                                (i = i || [])
                                .push(s.Id), e.set(s.WeaponSkinType, i)
                            }
                        }
                    var a = [],
                        n = 1 === this.BO_,
                        i = Array.from(e.keys());
                    i.sort((i, e) => i - e);
                    for (const d of i) {
                        var o = e.get(d),
                            r = new HandBookDefine_1.WeaponHandBookDynamicData,
                            r = (a.push(r), r.TitleId = ConfigManager_1.ConfigManager.WeaponConfig
                                .GetWeaponTypeName(d) ?? "", new HandBookDefine_1.WeaponHandBookDynamicData),
                            h = [];
                        for (const g of o) {
                            var _ = new HandBookDefine_1.WeaponHandBookDynamicLayoutItemData;
                            _.IsSkin = n, _.ItemId = g, h.push(_)
                        }
                        r.ItemData = h, a.push(r)
                    }
                    a.length <= 0 ? this.vhd() : (ModelManager_1.ModelManager.HandBookModel
                        .CurrentSelectWeaponHandBookId = a[1]?.ItemData?.[0].ItemId ?? 0, this.Ihd
                        ?.RefreshByData(a))
                }
            }, this.xhd = new WeaponTrialData_1.WeaponTrialData, this.Ahd = (i, e) => {
                this.Phd !== i && this.Phd?.SetToggleStateForce(0), this.Phd = i, this.NHe !== e && (this.Uhd(
                    e), ModelManager_1.ModelManager.HandBookModel.CurrentSelectWeaponHandBookId = e, this
                    .NHe = e, this.vhd(), this.Bhd(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
                    "HandBook", 5, "点击武器图鉴：" + ["WeaponId:", e])
            }, this.Dhd = (i, e) => {
                this.Lhd?.SetToggleStateForce(0), this.Lhd = i, 0 === (this.BO_ = e) && (this.V6e?.ClearData(
                    46), this.V6e?.UpdateData(45, this.Rhd)), 1 === e && (this.V6e?.ClearData(45), this.V6e
                    ?.UpdateData(46, this.whd))
            }, this.Apt = !1, this.Npt = () => {
                this.Apt ? (this.UiViewSequence?.PlaySequence("Off"), this.GetItem(15)
                    .SetUIActive(!0), this.GetItem(2)
                    .SetUIActive(!0), this.lqe?.SetUiActive(!0), this.vhd(), this.Apt = !1) : (this
                    .UiViewSequence?.PlaySequence("On"), this.GetItem(15)
                    .SetUIActive(!1), this.GetItem(2)
                    .SetUIActive(!1), this.GetItem(9)
                    .SetUIActive(!1), this.GetItem(10)
                    .SetUIActive(!1), this.lqe?.SetUiActive(!1), this.Apt = !0)
            }, this.khd = () => {
                this.Uhd(), this.vhd()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIDynScrollViewComponent],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UIExtendToggle],
            [14, UE.UIExtendToggle],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem]
        ], this.BtnBindInfo = [
            [13, this.Npt],
            [14, this.khd]
        ]
    }
    async ncp() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner()), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.lqe.SetTitleByTextIdAndArgNew("HandBookEntrance_3_Name"), this.lqe.SetHelpBtnActive(!1)
    }
    async scp() {
        this.ocp = new WeaponDetailTipsComponent_1.WeaponDetailTipsComponent, await this.ocp
            .CreateThenShowByActorAsync(this.GetItem(9)
                .GetOwner()), this.ocp.SetCanShowEquip(!1)
    }
    async acp() {
        this.Thd = new WeaponHandBookDynamicItem_1.WeaponHandBookDynamicItem, this.Ihd = new DynScrollView_1
            .DynamicScrollView(this.GetUIDynScrollViewComponent(6), this.GetItem(7), this.Thd, this.NPn),
            await this.Ihd.Init()
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.ncp(), this.scp(), this.acp()]), this.V6e = new FilterSortEntrance_1
            .FilterSortEntrance(this.GetItem(8), this.Z6e), this.bhd = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this.C5e), this.N2i = UiSceneManager_1
            .UiSceneManager.InitWeaponObserver(this.Vjs), this.O2i = UiSceneManager_1.UiSceneManager
            .InitWeaponScabbardObserver()
    }
    OnStart() {
        ModelManager_1.ModelManager.WeaponModel.SetCurSelectViewName(2), this.Rhd = ModelManager_1.ModelManager
            .HandBookModel.GetAllHandBookWeaponIdList(), this.whd = ModelManager_1.ModelManager.HandBookModel
            .GetAllHandBookWeaponSkinIdList(), this.bhd?.RefreshByData([0, 1], () => {
                this.bhd?.GetScrollItemByIndex(0)
                    ?.SelectToggle()
            })
    }
    vhd() {
        0 === this.BO_ && (this.GetItem(9)
            .SetUIActive(!0), this.GetItem(10)
            .SetUIActive(!1), this.Ohd()), 1 === this.BO_ && (this.GetItem(9)
            .SetUIActive(!1), this.GetItem(10)
            .SetUIActive(!0), this.qhd())
    }
    Ohd() {
        var i;
        this.NHe && ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(this.NHe) && (this
            .GetItem(17)
            .SetUIActive(!0), i = 0 === this.BO_ && 1 === this.GetExtendToggle(14)
            .GetToggleState() ? this.xhd.GetFullLevelWeaponData() : this.xhd, this.hcp(i), i =
            ModelManager_1.ModelManager.HandBookModel.GetAllHandBookWeaponIdList()
            .length, this.GetText(5)
            ?.SetText(i.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                "WeaponHandBook_Weapon_Name"))
    }
    hcp(i) {
        this.ocp.UpdateComponent(i)
    }
    qhd() {
        var i;
        this.NHe && (i = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponSkinConfig(this.NHe)) && (this
            .GetItem(17)
            .SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), i.Name), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(12), i.BgDescription), i = ModelManager_1.ModelManager
            .HandBookModel.GetAllHandBookWeaponSkinIdList()
            .length, this.GetText(5)
            ?.SetText(i.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                "WeaponHandBook_WeaponSkin_Name"))
    }
    Uhd(i) {
        let e = WeaponSkinDefine_1.WEAPON_SKIN_DEFAULT_ID;
        0 === this.BO_ && i && (t = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponConfigByItemId(i), this
            .xhd.SetTrialId(t.HandBookTrialId)), 1 === this.BO_ && i && (t = ConfigManager_1.ConfigManager
            .WeaponConfig.GetWeaponSkinConfig(i), this.xhd.SetTrialId(t.HandBookTrialId), e = i);
        var t = 0 === this.BO_ && 1 === this.GetExtendToggle(14)
            .GetToggleState(),
            i = t ? this.xhd.GetFullLevelWeaponData() : this.xhd;
        WeaponController_1.WeaponController.OnSelectedWeaponChange(i, this.N2i, this.O2i, e, this.Vjs)
    }
    OnBeforeDestroy() {
        UiSceneManager_1.UiSceneManager.DestroyWeaponObserver(this.N2i), this.N2i = void 0, UiSceneManager_1
            .UiSceneManager.DestroyWeaponScabbardObserver(this.O2i), this.O2i = void 0, ModelManager_1
            .ModelManager.WeaponModel.SetCurSelectViewName(0), this.V6e?.ClearData(45), this.V6e?.ClearData(46)
    }
    Bhd(i) {
        var e = ModelManager_1.ModelManager.HandBookModel.GetHandBookInfo(3, i);
        e && !e.IsRead && ControllerHolder_1.ControllerHolder.HandBookController.SendIllustratedReadRequest(3,
            i)
    }
}
exports.WeaponHandBookView = WeaponHandBookView;
class HandBookTab extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.a8e = 0, this.OnClickCallBack = void 0, this.N8e = () => {
            this.OnClickCallBack?.(this.GetExtendToggle(1), this.a8e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIExtendToggle],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.N8e]
        ]
    }
    Refresh(i, e, t) {
        var s;
        0 === i && (s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
            "WeaponHandBookTabSprite"), this.SetSpriteByPath(s, this.GetSprite(0), !1, void 0, () => {
            this.GetSprite(0)
                .GetOwner()
                .GetComponentByClass(UE.UIExtendToggleSpriteTransition.StaticClass())
                .SetAllStateSprite(this.GetSprite(0)
                    .GetSprite())
        })), 1 === i && (s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
            "WeaponSkinHandBookTabSprite"), this.SetSpriteByPath(s, this.GetSprite(0), !1, void 0,
    () => {
            this.GetSprite(0)
                .GetOwner()
                .GetComponentByClass(UE.UIExtendToggleSpriteTransition.StaticClass())
                .SetAllStateSprite(this.GetSprite(0)
                    .GetSprite())
        })), this.a8e = i
    }
    SelectToggle() {
        this.GetExtendToggle(1)
            .SetToggleState(1, !0)
    }
}
//# sourceMappingURL=WeaponHandBookView.js.map
