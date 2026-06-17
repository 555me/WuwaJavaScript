"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsWeaponDetailTabView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    SurvivorsRogueCardBase_1 = require("../Card/SurvivorsRogueCardBase"),
    SurvivorsRogueCardDataFactory_1 = require("../Card/SurvivorsRogueCardDataFactory"),
    SurvivorsRogueModel_1 = require("../SurvivorsRogueModel"),
    SurvivorsAttributeItem_1 = require("./SurvivorsAttributeItem"),
    SurvivorsWeaponAttributeIconItem_1 = require("./SurvivorsWeaponAttributeIconItem"),
    SurvivorsWeaponDetailItem_1 = require("./SurvivorsWeaponDetailItem"),
    ATTRIBUTE_TOTAL_KILL_COUNT_ID = 267,
    SPECIAL_ATTRIBUTE_COUNT = 5;
class SurvivorsWeaponDetailTabView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.yBr = void 0, this.eVi = void 0, this.eGd = void 0, this.pNd = void 0, this
            .kuo = void 0, this.YJd = void 0, this.vNd = () => new SurvivorsAttributeItem_1
            .SurvivorsAttributeItem, this.Hqd = () => new SurvivorsWeaponDetailItem_1.SurvivorsWeaponDetailItem,
            this.zJd = () => new SurvivorsWeaponAttributeIconItem_1.SurvivorsWeaponAttributeIconItem, this.JJd =
            () => {
                UiManager_1.UiManager.OpenView("SurvivorsWeaponAttributeView", this.yBr)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem],
            [3, UE.UIVerticalLayout],
            [4, UE.UILoopScrollViewComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [9, this.JJd]
        ]
    }
    async OnBeforeStartAsync() {
        this.eVi = new SurvivorsRogueCardBase_1.SurvivorsRogueCardBase, await this.eVi
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), await this.yNd(), this.kuo = new LoopScrollView_1.LoopScrollView(this
                .GetLoopScrollViewComponent(4), this.GetItem(5)
                .GetOwner(), this.vNd)
    }
    async yNd() {
        this.pNd = new SurvivorsAttributeItem_1.SurvivorsAttributeItem;
        var e = LguiUtil_1.LguiUtil.CopyItem(this.GetItem(5), this.GetVerticalLayout(3)
            .GetRootSceneComponent());
        await this.pNd.CreateThenShowByActorAsync(e.GetOwner()), this.pNd.Refresh({
            AttrId: ATTRIBUTE_TOTAL_KILL_COUNT_ID,
            Value: 0,
            IsRecommend: !1
        }, !1, 0)
    }
    OnStart() {
        this.eGd = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1), this
            .Hqd), this.YJd = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(7), this.zJd),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SurvivorsRogueWeaponDetailTabViewShow, !0)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SurvivorsRogueWeaponDetailTabViewShow, !1)
    }
    RefreshByData(e) {
        var i = (this.yBr = e)
            .ConfigId,
            t = e.GetCurrentEvolveId();
        this.RefreshWeaponCard(i), this.RefreshEvolveInfo(i, t), this.FFd(i, e.Data.GTd), this
            .RefreshWeaponTotalList(e.Data.vDd), this.ZJd()
    }
    RefreshWeaponCard(e) {
        e = SurvivorsRogueCardDataFactory_1.SurvivorsRogueCardDataFactory.CreateGeneralWeapon(e);
        e.TagVisible = !1, this.eVi?.Apply(e)
    }
    RefreshEvolveInfo(e, i) {
        e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(e);
        const t = Array.from(e.EvolveIds.keys());
        this.eGd?.RefreshByDataAsync(t, !0)
            .then(() => {
                this.RefreshCurrentEvolve(t, t, i)
            })
    }
    RefreshCurrentEvolve(e, r, o) {
        let s = void 0;
        const a = this.eGd.GetScrollItemList();
        e.forEach((e, i) => {
                var t = a[i];
                t.SetIsLocked(!r.includes(e)), e === o ? (s = this.eGd.GetItemByIndex(i), t
                    .SetIsCurrentState(!0)) : t.SetIsCurrentState(!1)
            }), this.GetScrollViewWithScrollbar(1)
            ?.ScrollTo(s, !0)
    }
    RefreshWeaponTotalList(e) {
        this.pNd?.SetValue(e)
    }
    FFd(e, i) {
        const r = new Map;
        i.forEach(e => {
            var e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeaponLv(e),
                i = r.get(e.PropertyId) ?? 0,
                t = e.PropertyValue / SurvivorsRogueModel_1.PERMYRIAD_RATIO;
            r.set(e.PropertyId, i + t)
        });
        ModelManager_1.ModelManager.SurvivorsRogueModel.GainData.GetRoleGainData()
            ?.Data.GTd.forEach(e => {
                var i, t, e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRoleLv(e);
                2 === e.BuffCategoryType && (i = r.get(e.PropertyId) ?? 0, t = e.PropertyValue /
                    SurvivorsRogueModel_1.PERMYRIAD_RATIO, r.set(e.PropertyId, i + t))
            });
        i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsWeapon(e);
        const t = new Set(i.RecommendProperty),
            o = [];
        i.PropertyList.forEach(e => {
                var i = r.get(e);
                i && o.push({
                    AttrId: e,
                    IsRecommend: t.has(e),
                    Value: i,
                    IsAddition: !0
                })
            }), o.sort((e, i) => e.IsRecommend !== i.IsRecommend ? e.IsRecommend ? -1 : 1 : e.AttrId - i
            .AttrId), this.kuo.RefreshByData(o)
    }
    ZJd() {
        var e = this.yBr.GetWeaponSpecialAttributeList()
            .map(e => e.AttrId);
        0 < e.length && this.YJd.RefreshByData(e.slice(0, SPECIAL_ATTRIBUTE_COUNT)), this.GetItem(6)
            .SetUIActive(0 < e.length)
    }
}
exports.SurvivorsWeaponDetailTabView = SurvivorsWeaponDetailTabView;
//# sourceMappingURL=SurvivorsWeaponDetailTabView.js.map
