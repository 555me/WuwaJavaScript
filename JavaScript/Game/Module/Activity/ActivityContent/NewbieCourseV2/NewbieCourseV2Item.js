"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewbieCourseV2Item = void 0;
const UE = require("ue"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    ActivityManager_1 = require("../../ActivityManager"),
    ActivityNewbieCourseV2Config_1 = require("./ActivityNewbieCourseV2Config"),
    NewbieCourseV2Define_1 = require("./NewbieCourseV2Define");
class NewbieCourseV2Item extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Lo = void 0, this.CNe = void 0, this.G2e = 0, this.H3e = void 0, this.nU0 =
            ResourceSystem_1.ResourceSystem.InvalidId, this.sU0 = ResourceSystem_1.ResourceSystem.InvalidId,
            this.jWt = () => {
                var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return e.SetAllowClickBack(!0), e.ShowReceivedCallBack = () => !(!this.CNe || !this.Lo) && 3 ===
                    this.CNe.GetRewardState(this.Lo.TargetLevel), e
            }, this.hoc = () => {
                this.Lo && this.CNe && 2 === this.G2e && ActivityManager_1.ActivityManager
                    .GetActivityController(this.CNe.Type)
                    .RequestAllClaimableRewards(this.CNe.Id)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UISprite],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIScrollViewWithScrollbarComponent],
            [6, UE.UIItem],
            [7, UE.UITextureTransitionComponent]
        ], this.BtnBindInfo = [
            [0, this.hoc]
        ]
    }
    OnStart() {
        var e = this.GetScrollViewWithScrollbar(5),
            i = this.GetItem(6);
        e && i && (e = e.GetContent()
            .GetComponentByClass(UE.UILayoutBase.StaticClass())) && (this.H3e = new GenericLayout_1
            .GenericLayout(e, this.jWt, i.GetOwner()))
    }
    OnBeforeDestroy() {
        this.aU0();
        for (const e of this.H3e?.GetLayoutItemList() ?? []) this.AddChild(e)
    }
    SetActivityData(e) {
        this.CNe = e
    }
    Refresh(e) {
        this.Lo = e, this.hU0(e.TargetLevel), this.RefreshCurrentState()
    }
    GetKey(e) {
        return e.Id
    }
    RefreshCurrentState() {
        this.Lo && this.CNe && (this.G2e = this.CNe.GetRewardState(this.Lo.TargetLevel), this.lU0(), this._U0(),
            this.GetItem(1)
            ?.SetUIActive(2 === this.G2e), this.cU0(), this.KGt())
    }
    KGt() {
        if (this.Lo && this.H3e) {
            const t = ActivityNewbieCourseV2Config_1.activityNewbieCourseV2Config.GetRewardList(this.Lo.Reward)
                .map(e => [{
                    ItemId: e.ItemId,
                    IncId: 0
                }, e.Count]),
                s = 2 === this.G2e,
                r = 3 === this.G2e;
            this.H3e.RefreshByData(t, () => {
                for (var [e, i] of t.entries()) {
                    e = this.H3e.GetLayoutItemByIndex(e);
                    e && this.d80(e, i[0].ItemId, s, r)
                }
            })
        }
    }
    d80(e, i, t, s) {
        i = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(i);
        e.SetReceivableVisible(t), e.SetLockVisible(!1), e.SetLockBlackVisible(!1), 1 === i ? (e.SetIsBlack(s),
            e.SetIsDisable(!1)) : (e.SetIsBlack(!1), e.SetIsDisable(s))
    }
    hU0(e) {
        var i = this.GetTexture(3),
            t = this.GetTexture(4),
            e = Math.max(0, e)
            .toString()
            .padStart(2, "0"),
            s = e.charAt(0),
            e = e.charAt(1);
        i && (s = this.uU0(s, !0), i.SetUIActive(!!s), s) && this.SetTextureByPath(s, i), t && (s = this.uU0(e,
            !1), t.SetUIActive(!!s), s) && this.SetTextureByPath(s, t)
    }
    uU0(e, i) {
        return ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath((i ? "T_NumL" : "T_NumR") + e)
    }
    lU0() {
        var e, i = this.GetSprite(2);
        i && (e = NewbieCourseV2Define_1.newbieCourseV2LevelPrefixSpriteIds[this.G2e] ?? NewbieCourseV2Define_1
            .newbieCourseV2LevelPrefixSpriteIds[1], e = ConfigManager_1.ConfigManager.UiResourceConfig
            .GetResourcePath(e), i.SetUIActive(!!e), e) && this.SetSpriteByPath(e, i, !1)
    }
    _U0() {
        this.dU0()
    }
    async dU0() {
        var e, i, t = this.GetUiTextureTransitionComponent(7);
        t && (e = NewbieCourseV2Define_1.newbieCourseV2BackgroundTextureIds[this.G2e] ?? NewbieCourseV2Define_1
            .newbieCourseV2BackgroundTextureIds[1], i = NewbieCourseV2Define_1
            .newbieCourseV2BackgroundHoldTextureIds[this.G2e] ?? NewbieCourseV2Define_1
            .newbieCourseV2BackgroundHoldTextureIds[1], await this.SetTextureTransitionByPath(
                ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), t, 0), await this
            .SetTextureTransitionByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i),
                t, 1), await this.SetTextureTransitionByPath(ConfigManager_1.ConfigManager.UiResourceConfig
                .GetResourcePath(i), t, 2))
    }
    cU0() {
        var e, i, t = this.GetTexture(3),
            s = this.GetTexture(4);
        t && s && (e = NewbieCourseV2Define_1.newbieCourseV2LeftDigitMaterialIds[this.G2e] ??
            NewbieCourseV2Define_1.newbieCourseV2LeftDigitMaterialIds[1], i = NewbieCourseV2Define_1
            .newbieCourseV2RightDigitMaterialIds[this.G2e] ?? NewbieCourseV2Define_1
            .newbieCourseV2RightDigitMaterialIds[1], this.mU0(e, t, !0), this.mU0(i, s, !1))
    }
    mU0(e, i, t) {
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        e ? t ? (this.nU0 !== ResourceSystem_1.ResourceSystem.InvalidId && ResourceSystem_1.ResourceSystem
            .CancelAsyncLoad(this.nU0), this.nU0 = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE
                .MaterialInterface, e => {
                    i.SetCustomUIMaterial(e)
                }, 102, this.MemoryTag)) : (this.sU0 !== ResourceSystem_1.ResourceSystem.InvalidId &&
            ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.sU0), this.sU0 = ResourceSystem_1
            .ResourceSystem.LoadAsync(e, UE.MaterialInterface, e => {
                i.SetCustomUIMaterial(e)
            }, 102, this.MemoryTag)) : i.SetCustomUIMaterial(void 0)
    }
    aU0() {
        this.nU0 !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem
                .CancelAsyncLoad(this.nU0), this.nU0 = ResourceSystem_1.ResourceSystem.InvalidId), this.sU0 !==
            ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this
                .sU0), this.sU0 = ResourceSystem_1.ResourceSystem.InvalidId)
    }
}
exports.NewbieCourseV2Item = NewbieCourseV2Item;
//# sourceMappingURL=NewbieCourseV2Item.js.map
