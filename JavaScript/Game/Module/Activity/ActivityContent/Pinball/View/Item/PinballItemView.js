"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballItemView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    LocalStorageDefine_1 = require("../../../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LongPressButtonItem_1 = require("../../../../../Common/Button/LongPressButtonItem"),
    GameplayShopUtil_1 = require("../../../../../PayShop/GameplayShop/GameplayShopUtil"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballItemGridLockComponent_1 = require("./ItemComponent/PinballItemGridLockComponent"),
    PinballItemGridReduceBtnComponent_1 = require("./ItemComponent/PinballItemGridReduceBtnComponent"),
    PinballItemGridRoleBdComponent_1 = require("./ItemComponent/PinballItemGridRoleBdComponent"),
    PinballItemGridRoleClassComponent_1 = require("./ItemComponent/PinballItemGridRoleClassComponent"),
    PinballItemGridRoleHeadComponent_1 = require("./ItemComponent/PinballItemGridRoleHeadComponent"),
    PinballItemGridRoleNumberComponent_1 = require("./ItemComponent/PinballItemGridRoleNumberComponent"),
    PinballItemGridRoleRecommendComponent_1 = require("./ItemComponent/PinballItemGridRoleRecommendComponent"),
    PinballItemGridUnavailableWeaponComponent_1 = require("./ItemComponent/PinballItemGridUnavailableWeaponComponent"),
    PinballItemGridWeaponReplaceComponent_1 = require("./ItemComponent/PinballItemGridWeaponReplaceComponent"),
    PinballShopItemNewTagView_1 = require("./PinballShopItemNewTagView"),
    qualityColorListMap = new Map([
        [1, ["5B9D94FF", "94C5B2FF", "FFFCE7FF", "5B9D94FF"]],
        [2, ["6B8BBEFF", "8EB7DEFF", "FFFCE7FF", "6B8BBEFF"]],
        [3, ["9232F5FF", "B695D8FF", "FFFCE7FF", "9232F5FF"]],
        [4, ["E47C62FF", "F7C95AFF", "FFFCE7FF", "E47C62FF"]],
        [5, ["D80C59FF", "FF5D65FF", "FFFCE7FF", "D80C59FF"]]
    ]),
    roleColorList = ["D1AA78FF", "FEF6E1FF", "FFFFFFFF", "DCAF88FF"],
    COMMON_SPRITE_QUALITY_PATH =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/CatapultStory/ComItem/SP_ComItemBg3.SP_ComItemBg3",
    ROLE_SPRITE_QUALITY_PATH =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/CatapultStory/ComItem/SP_ComItemBg3Role.SP_ComItemBg3Role",
    MAX_QUALITY_ID = 5;
class PinballItemView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.wxC = [], this.m3p = void 0, this.g3p = 0, this
            .LongPressButton = void 0, this.swt = void 0, this.LPt = void 0, this.rEd = void 0, this.cXp =
            void 0, this.yPt = void 0, this.IPt = void 0, this.TPt = void 0, this.DPt = void 0, this.RPt =
            void 0, this.hwt = void 0, this.f3p = async t => {
                var i, e = ++this.g3p,
                    s = this.GetItem(8);
                s && (t = t.GoodsData?.GetGoodsId() ?? 0, i = ModelManager_1.ModelManager.NewFlagModel
                    .HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked, t),
                    0 < t && !i ? this.m3p || (t = new PinballShopItemNewTagView_1
                        .PinballShopItemNewTagView, await (this.m3p = t)
                        .CreateThenShowByResourceIdAsync(PinballShopItemNewTagView_1
                            .PinballShopItemNewTagView.ResourceId, s), e !== this.g3p && this.m3p ===
                        t && (await t.DestroyAsync(), this.m3p = void 0)) : await this.C3p())
            }, this.CPt = new Set, this.mPt = new Map, this.RYu = (t, i) => {
                i ? this.CPt.add(t) : this.CPt.delete(t)
            }, this.PPt = t => {
                this.OnExtendToggleStateChanged(t), this.rEd && this.rEd({
                    View: this,
                    State: t,
                    Data: this.Data
                })
            }, this.Lke = () => !this.LPt || this.LPt({
                View: this,
                State: this.GetItemToggle()
                    .GetToggleState(),
                Data: this.Data
            }), this.OnClickedReduceButton = () => {
                var t;
                this.swt && (t = {
                    View: this,
                    Data: this.Data
                }, this.swt(t))
            }, this.OnLongPressActivate = t => {
                this.DPt && this.DPt(t, this, this.Data)
            }, this.CanItemLongPressClick = () => !this.RPt || this.RPt(this, this.Data), this.UPt = () => {
                var t;
                this.yPt && (t = {
                    View: this,
                    State: this.GetItemToggle()
                        .GetToggleState(),
                    Data: this.Data
                }, this.yPt(t))
            }, this.APt = () => {
                var t;
                this.IPt && (t = {
                    View: this,
                    State: this.GetItemToggle()
                        .GetToggleState(),
                    Data: this.Data
                }, this.IPt(t)), this.TPt && (t = {
                    View: this,
                    State: this.GetItemToggle()
                        .GetToggleState(),
                    Data: this.Data
                }, this.TPt(t))
            }, this.lwt = t => {
                this.hwt && this.hwt(t, this, this.Data)
            }, this.dXp = () => {
                this.cXp?.({
                    View: this,
                    State: this.GetItemToggle()
                        .GetToggleState(),
                    Data: this.Data
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UITexture],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    OnStart() {
        this.wxC = [this.GetSprite(1), this.GetSprite(2), this.GetSprite(3), this.GetSprite(4)], this.PxC();
        var t = this.GetItemToggle();
        t && (this.LongPressButton = new LongPressButtonItem_1.LongPressButtonItem, this.LongPressButton
            .Initialize(t, this.OnLongPressActivate, this.UPt, this.APt), this.LongPressButton
            .SetTickConditionDelegate(this.CanItemLongPressClick))
    }
    OnBeforeDestroy() {
        this.m3p?.DestroyAsync(), this.m3p = void 0, this.AxC(), this.LongPressButton?.Clear(), this
            .LongPressButton = void 0
    }
    async Apply(t) {
        switch (await this.C3p(), this.oEd(), (this.Data = t)
            .Type) {
            case 0:
                await this.ApplyTypeWeapon(t);
                break;
            case 1:
                await this.ApplyTypeRole(t);
                break;
            case 2:
                this.ApplyTypeItem(t);
                break;
            case 3:
                this.ApplyTypeMonster(t)
        }
        this.RefreshComponentVisible()
    }
    RefreshByShopData(t) {
        t && (this.G2p(t), this.F3i(t), this.O2p(t), this.RefreshRainbow((t.GoodsData?.GetItemData()
            ?.Quality ?? 0) === MAX_QUALITY_ID), this.F2p(t), this.f3p(t))
    }
    G2p(t) {
        var i = this.GetTexture(6);
        i && (i.SetUIActive(t.ItemTextureVisible), t.ItemTextureVisible) && (0 < t.ItemId ? this.SetItemIcon(i,
            t.ItemId) : t.ItemTexturePath && this.SetTextureByPath(t.ItemTexturePath, i))
    }
    F3i(t) {
        var i = this.GetText(7);
        i && GameplayShopUtil_1.GameplayShopUtil.SetText(i, t.ItemNameTextData)
    }
    O2p(t) {
        var t = t.GoodsData?.GetItemData()
            ?.Quality;
        t && (t = qualityColorListMap.get(t)) && this.RefreshColor(t)
    }
    F2p(t) {
        var i, e, s = this.GetItem(8);
        s && (i = t.GoodsData?.GetGoodsId() ?? 0, e = ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(
            LocalStorageDefine_1.ELocalStoragePlayerKey.PayShopTabItemChecked, i), s.SetUIActive(t
            .BuyLimitCountTextVisible || 0 < i && !e))
    }
    async C3p() {
        this.m3p && (await this.m3p.DestroyAsync(), this.m3p = void 0)
    }
    ApplyTypeItem(t) {
        this.ApplyBase();
        var i = ConfigManager_1.ConfigManager.ItemConfig?.GetConfig(t.Item[0].ItemId);
        i && (this.TrySetTextureByPath(i.Icon, this.GetTexture(6)), this.RefreshTxt(t.Item[1].toString()), (t =
            qualityColorListMap.get(i.QualityId)) ? (this.RefreshColor(t), this.RefreshRainbow(i
            .QualityId === MAX_QUALITY_ID)) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle",
            87, "没有对应品质颜色列表", ["qualityId", i.QualityId]))
    }
    async ApplyTypeRole(t) {
        this.ApplyBase();
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(t.Id);
        if (i) {
            if (this.TrySetTextureByPath(i.Icon, this.GetTexture(6)), t.BottomPlainText) this.RefreshTxt(t
                .BottomPlainText);
            else if (t.BottomText) this.RefreshTxtByTableTextArgNew(t.BottomText);
            else {
                var e = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(i.RoleId);
                if (!e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "角色表角色配置不存在",
                    ["RoleId", i.RoleId]));
                this.RefreshTxtByTextId(e.Name)
            }
            this.TrySetSpriteByPath(ROLE_SPRITE_QUALITY_PATH, this.GetSprite(3), !1), this.RefreshColor(
                roleColorList);
            var i = t.IsRecommend ?? !1,
                e = void 0 !== t.BdId && 0 < t.BdId,
                s = void 0 !== t.ClassId && 0 < t.ClassId,
                a = t.IsLocked ?? !1,
                o = t.IsUnavailable ?? !1,
                i = [this.RefreshComponent(PinballItemGridRoleRecommendComponent_1
                        .PinballItemGridRoleRecommendComponent, i, 0, i), this.RefreshComponent(
                        PinballItemGridRoleBdComponent_1.PinballItemGridRoleBdComponent, e, 0, t.BdId), this
                    .RefreshComponent(PinballItemGridRoleClassComponent_1.PinballItemGridRoleClassComponent, s,
                        0, t.ClassId), this.RefreshComponent(PinballItemGridLockComponent_1
                        .PinballItemGridLockComponent, a, 0, t.IsLocked), this.RefreshComponent(
                        PinballItemGridUnavailableWeaponComponent_1.PinballItemGridUnavailableWeaponComponent,
                        o, 1, o)
                ];
            await Promise.all(i)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "星弹奇游角色配置不存在", ["RoleId", t.Id])
    }
    async ApplyTypeWeapon(t) {
        this.ApplyBase();
        var i, e, s, a, o = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballWeaponConfigById(t.Id);
        o ? (this.TrySetTextureByPath(o.Icon, this.GetTexture(6)), (a = qualityColorListMap.get(o.QualityId)) ?
            (this.TrySetTextureByPath(o.Icon, this.GetTexture(6)), this.RefreshColor(a), this
                .RefreshRainbow(o.QualityId === MAX_QUALITY_ID), this.RefreshTxtByTextId(o.Name), a = t
                .IsUnavailable ?? !1, i = t.IsLocked ?? !1, e = void 0 !== t.RoleId && 0 < t.RoleId, s = t
                .IsRecommendedWeapon ?? !1, a = [this.RefreshComponent(
                        PinballItemGridUnavailableWeaponComponent_1
                        .PinballItemGridUnavailableWeaponComponent, a, 1, a), this.RefreshComponent(
                        PinballItemGridLockComponent_1.PinballItemGridLockComponent, i, 0, i), this
                    .RefreshComponent(PinballItemGridRoleHeadComponent_1.PinballItemGridRoleHeadComponent,
                        e, 0, t.RoleId), this.RefreshReduceBtnComponent(t.NeedReduceBtn ?? !1), this
                    .RefreshComponent(PinballItemGridWeaponReplaceComponent_1
                        .PinballItemGridWeaponReplaceComponent, s, 0, s)
                ], await Promise.all(a)) : Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87,
                "没有对应品质颜色列表", ["qualityId", o.QualityId])) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "PinballBattle", 87, "没有对应武器配置", ["id", t.Id])
    }
    ApplyTypeMonster(t) {
        this.ApplyBase();
        var i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballMonsterTypeConfigById(t.Id);
        if (i) {
            let t = 1;
            switch (i.RiskType) {
                case 1:
                    t = 2;
                    break;
                case 2:
                    t = 3;
                    break;
                case 3:
                    t = 4
            }
            this.RefreshColor(qualityColorListMap.get(t)), this.RefreshRainbow(!1), this.RefreshTxtByTextId(i
                .Name), this.TrySetTextureByPath(i.Icon, this.GetTexture(6))
        } else Log_1.Log.CheckError() && Log_1.Log.Error("PinballBattle", 87, "没有对应怪物配置", ["id", t.Id])
    }
    ApplyBase() {
        this.TrySetSpriteByPath(COMMON_SPRITE_QUALITY_PATH, this.GetSprite(3), !1), this.RefreshRainbow(!1)
    }
    RefreshColor(i) {
        for (let t = 0; t < i.length; t++) this.wxC[t].SetColor(UE.Color.FromHex(i[t]))
    }
    RefreshRainbow(t) {
        this.GetSprite(5)
            ?.SetUIActive(t)
    }
    RefreshTxt(t) {
        this.GetText(7)
            ?.SetText(t)
    }
    RefreshTxtByTextId(t) {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(7), t)
    }
    RefreshTxtByTableTextArgNew(t) {
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(7), t.TextKey, ...t.Params)
    }
    async RefreshComponent(t, i, e, ...s) {
        let a = this.DxC(t);
        return (a = !a && i ? await this.Pqo(t, e) : a) && a.Refresh(...s), a
    }
    DxC(t) {
        t = this.mPt.get(t);
        if (t) return t
    }
    async Pqo(t, i = 0) {
        var e = this.mPt.get(t);
        return e || ((e = new t)
            .OnComponentVisibleChanged = this.RYu, this.mPt.set(t, e), await e.CreateByResourceIdAsync(e
                .GetResourceId(), this.Wo1(i))), e
    }
    Wo1(t) {
        switch (t) {
            case 0:
                return this.GetItem(8);
            case 1:
                return this.GetItem(9);
            default:
                return this.GetItem(8)
        }
    }
    oEd() {
        this.CPt.clear()
    }
    RefreshComponentVisible() {
        for (const t of this.mPt.values()) this.CPt.has(t) || t.SetActive(!1)
    }
    async RefreshReduceBtnComponent(t) {
        var i = await this.RefreshComponent(PinballItemGridReduceBtnComponent_1
            .PinballItemGridReduceBtnComponent, t, 0, t);
        i && (t ? (i.BindReduceButtonCallback(this.OnClickedReduceButton), i.BindLongPressCallback(this.lwt)) :
            (i.UnBindReduceButtonCallback(), i.UnBindLongPressCallback()))
    }
    async RefreshFormationNumberComponent(t, i = 0) {
        await this.RefreshComponent(PinballItemGridRoleNumberComponent_1.PinballItemGridRoleNumberComponent, t,
            0, i)
    }
    GetItemToggle() {
        return this.GetExtendToggle(0)
    }
    PxC() {
        var t = this.GetItemToggle();
        t && (t.OnStateChange.Add(this.PPt), t.CanExecuteChange.Bind(this.Lke), t.FocusListenerDelegate.Bind(
            this.dXp))
    }
    AxC() {
        var t = this.GetItemToggle();
        t && (t.OnStateChange.Remove(this.PPt), t.CanExecuteChange.Unbind(), t.FocusListenerDelegate.Unbind())
    }
    OnExtendToggleStateChanged(t) {}
    BindOnStateChangeCallback(t) {
        this.rEd = t
    }
    UnBindOnStateChangeCallback() {
        this.rEd = void 0
    }
    BindOnCanExecuteChangeCallback(t) {
        this.LPt = t
    }
    BindReduceButtonCallback(t) {
        this.swt = t
    }
    UnBindReduceButtonCallback() {
        this.swt = void 0
    }
    BindLongPress(t, i, e) {
        this.LongPressButton?.Deactivate(), this.LongPressButton?.Activate(t), this.DPt = i, this.RPt = e
    }
    UnBindLongPress() {
        this.DPt = void 0, this.RPt = void 0
    }
    BindReduceLongPress(t) {
        this.hwt = t
    }
    UnBindReduceLongPress() {
        this.hwt = void 0
    }
    BindOnExtendToggleClicked(t) {
        this.TPt = t
    }
    UnBindOnExtendToggleClicked() {
        this.TPt = void 0
    }
    BindFocusFocusListenerDelegate(t) {
        this.cXp = t
    }
}
exports.PinballItemView = PinballItemView;
//# sourceMappingURL=PinballItemView.js.map
